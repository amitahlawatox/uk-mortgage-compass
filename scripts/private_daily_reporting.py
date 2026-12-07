#!/usr/bin/env python3
"""Daily aggregate GA4/GSC metrics -> private Google Sheet. No user-level data."""
import os
import sys
import time
from datetime import datetime, timedelta
from urllib.parse import quote
from zoneinfo import ZoneInfo

import google.auth
from google.auth.transport.requests import AuthorizedSession
from requests.exceptions import RequestException

SCOPES = [
    "https://www.googleapis.com/auth/analytics.readonly",
    "https://www.googleapis.com/auth/webmasters.readonly",
    "https://www.googleapis.com/auth/spreadsheets",
]
HEADER = [
    "GA4 date (UK)", "Active users", "Sessions", "Page views",
    "GSC date (UK)", "Google clicks", "Impressions", "CTR (%)",
    "Average position", "GSC status", "Updated at (UK)",
]
TRANSIENT_STATUSES = {429, 500, 502, 503, 504}
READ_ONLY_POST_LABELS = {"GA4 report", "GSC report", "Search Console URL inspection"}


class ApiHttpError(RuntimeError):
    def __init__(self, label, status_code):
        self.status_code = status_code
        super().__init__(f"{label}: HTTP {status_code}; check API access and configuration")


class ApiTransportError(RuntimeError):
    def __init__(self, label):
        super().__init__(f"{label}: request failed; check API access and configuration")


def required(name):
    value = os.getenv(name, "").strip()
    if not value:
        raise RuntimeError(f"Missing configuration variable: {name}")
    return value


def request_json(session, method, url, label, *, json_body=None, params=None):
    # Sheets append and batchUpdate POSTs are not safe to repeat: a server may
    # commit the write before returning a 5xx. Callers reconcile those by key.
    retryable = method in {"GET", "PUT"} or (
        method == "POST" and label in READ_ONLY_POST_LABELS
    )
    attempts = 4 if retryable else 1
    for attempt in range(attempts):
        try:
            response = session.request(
                method, url, json=json_body, params=params, timeout=40,
            )
        except RequestException as exc:
            if attempt + 1 < attempts:
                time.sleep(2 ** attempt)
                continue
            raise ApiTransportError(label) from exc
        if response.ok:
            return response.json()
        if response.status_code in TRANSIENT_STATUSES and attempt + 1 < attempts:
            time.sleep(2 ** attempt)
            continue
        # Never copy private API response bodies into a public Actions log.
        raise ApiHttpError(label, response.status_code)


def append_with_reconciliation(session, url, label, row, find_existing, update_existing):
    """Retry an uncertain Sheets append only after looking up its unique row key."""
    for attempt in range(3):
        try:
            request_json(
                session, "POST", url, label,
                params={"valueInputOption": "RAW", "insertDataOption": "INSERT_ROWS"},
                json_body={"values": [row]},
            )
            return "appended"
        except (ApiHttpError, ApiTransportError) as exc:
            if isinstance(exc, ApiHttpError) and exc.status_code not in TRANSIENT_STATUSES:
                raise
            time.sleep(2 ** attempt)
            position = find_existing()
            if position:
                update_existing(position)
                return "updated"
            if attempt == 2:
                raise


def ga4_metrics(session, property_id, day):
    url = f"https://analyticsdata.googleapis.com/v1beta/properties/{quote(property_id, safe='')}:runReport"
    data = request_json(session, "POST", url, "GA4 report", json_body={
        "dateRanges": [{"startDate": day, "endDate": day}],
        "metrics": [
            {"name": "activeUsers"}, {"name": "sessions"},
            {"name": "screenPageViews"},
        ],
    })
    rows = data.get("rows", [])
    if not rows:
        return ["", "", ""]
    return [int(float(x["value"])) for x in rows[0]["metricValues"]]


def gsc_metrics(session, site_url, day):
    url = (
        "https://searchconsole.googleapis.com/webmasters/v3/sites/"
        f"{quote(site_url, safe='')}/searchAnalytics/query"
    )
    data = request_json(session, "POST", url, "GSC report", json_body={
        "startDate": day,
        "endDate": day,
        "type": "web",
        "rowLimit": 1,
    })
    rows = data.get("rows", [])
    if not rows:
        return ["", "", "", "", "PENDING_OR_NO_DATA"]
    row = rows[0]
    return [
        row.get("clicks", ""), row.get("impressions", ""),
        round(100 * row.get("ctr", 0), 3),
        round(row.get("position", 0), 2),
        "AVAILABLE",
    ]


def sheet_url(sheet_id, cell_range):
    return (
        f"https://sheets.googleapis.com/v4/spreadsheets/{quote(sheet_id, safe='')}"
        f"/values/{quote(cell_range, safe='')}"
    )


def save_daily_row(session, sheet_id, tab, row):
    column = f"'{tab}'!A:A"
    data = request_json(
        session, "GET", sheet_url(sheet_id, column),
        "Read report dates", params={"valueRenderOption": "FORMATTED_VALUE"},
    )
    dates = [x[0] if x else "" for x in data.get("values", [])]
    if not dates:
        request_json(
            session, "PUT", sheet_url(sheet_id, f"'{tab}'!A1:K1"),
            "Create report header",
            params={"valueInputOption": "RAW"},
            json_body={"values": [HEADER]},
        )
        dates = [HEADER[0]]

    if row[0] in dates:
        idx = dates.index(row[0]) + 1
        request_json(
            session, "PUT",
            sheet_url(sheet_id, f"'{tab}'!A{idx}:K{idx}"),
            "Update daily row",
            params={"valueInputOption": "RAW"},
            json_body={"values": [row]},
        )
        return "updated"

    def find_existing():
        current = request_json(
            session, "GET", sheet_url(sheet_id, column),
            "Read report dates", params={"valueRenderOption": "FORMATTED_VALUE"},
        )
        current_dates = [x[0] if x else "" for x in current.get("values", [])]
        return current_dates.index(row[0]) + 1 if row[0] in current_dates else None

    def update_existing(position):
        request_json(
            session, "PUT", sheet_url(sheet_id, f"'{tab}'!A{position}:K{position}"),
            "Update daily row", params={"valueInputOption": "RAW"},
            json_body={"values": [row]},
        )

    return append_with_reconciliation(
        session, sheet_url(sheet_id, f"'{tab}'!A:K") + ":append",
        "Append daily row", row, find_existing, update_existing,
    )


def main():
    ga4_property = required("GA4_PROPERTY_ID")
    if not ga4_property.isdigit():
        raise RuntimeError("GA4_PROPERTY_ID should be a numeric GA4 property ID")
    site_url = required("GSC_SITE_URL")
    if not (site_url.startswith("sc-domain:") or site_url.startswith("https://")):
        raise RuntimeError("GSC_SITE_URL must match the exact verified property")
    sheet_id = required("SEO_SHEET_ID")
    tab = os.getenv("SEO_SHEET_TAB", "SEO Daily").strip()
    if "'" in tab:
        raise RuntimeError("SEO_SHEET_TAB must not contain an apostrophe")

    now = datetime.now(ZoneInfo("Europe/London"))
    credentials, _ = google.auth.default(scopes=SCOPES)
    session = AuthorizedSession(credentials)
    # Recheck the previous three GA4 dates so a missed run is backfilled.
    # Pair each with GSC data two days older; the newest GSC date is still
    # three days before today to account for Search Console reporting lag.
    for days_ago in (3, 2, 1):
        ga4_day = (now.date() - timedelta(days=days_ago)).isoformat()
        gsc_day = (now.date() - timedelta(days=days_ago + 2)).isoformat()
        ga4 = ga4_metrics(session, ga4_property, ga4_day)
        gsc = gsc_metrics(session, site_url, gsc_day)
        row = [ga4_day, *ga4, gsc_day, *gsc, now.isoformat(timespec="seconds")]
        save_daily_row(session, sheet_id, tab, row)

    # Public Actions repository: print operational status ONLY, not metrics.
    print("Private daily GA4/GSC sheet report updated for three days; no metrics logged.")
    if os.getenv("GITHUB_STEP_SUMMARY"):
        with open(os.environ["GITHUB_STEP_SUMMARY"], "a", encoding="utf-8") as f:
            f.write("## Private RepayWise daily report\n\n")
            f.write("Recent daily aggregate metrics reconciled to the private spreadsheet.\n")
            f.write("Numbers intentionally omitted from this public GitHub repository.\n")


if __name__ == "__main__":
    try:
        main()
    except Exception as exc:
        print(f"SEO reporting failed: {exc}", file=sys.stderr)
        sys.exit(1)
