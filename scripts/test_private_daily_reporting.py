"""Offline checks for transient private-report API errors and row reconciliation."""

import sys
import unittest
from datetime import datetime
from pathlib import Path
from unittest.mock import patch

sys.path.insert(0, str(Path(__file__).parent))

import private_daily_reporting as reporting


class FakeResponse:
    def __init__(self, status_code, data=None):
        self.status_code = status_code
        self.ok = 200 <= status_code < 300
        self.data = data or {}

    def json(self):
        return self.data


class FakeSession:
    def __init__(self, responses):
        self.responses = iter(responses)
        self.calls = []

    def request(self, method, url, **kwargs):
        self.calls.append((method, url, kwargs))
        return next(self.responses)


class RequestJsonTests(unittest.TestCase):
    def test_transient_read_retries_without_logging_a_response_body(self):
        session = FakeSession([
            FakeResponse(503, {"private": "do not log"}),
            FakeResponse(200, {"values": []}),
        ])
        with patch.object(reporting.time, "sleep") as sleep:
            result = reporting.request_json(session, "GET", "https://example.test", "Read report dates")
        self.assertEqual(result, {"values": []})
        self.assertEqual(len(session.calls), 2)
        sleep.assert_called_once_with(1)

    def test_append_is_not_blindly_retried(self):
        session = FakeSession([FakeResponse(502, {"private": "do not log"})])
        with self.assertRaises(reporting.ApiHttpError) as error:
            reporting.request_json(session, "POST", "https://example.test:append", "Append daily row")
        self.assertEqual(error.exception.status_code, 502)
        self.assertNotIn("do not log", str(error.exception))
        self.assertEqual(len(session.calls), 1)


class AppendReconciliationTests(unittest.TestCase):
    def test_uncertain_append_updates_row_if_server_committed_it(self):
        calls = []

        def fake_request(_session, method, _url, _label, **_kwargs):
            calls.append(method)
            if len(calls) == 1:
                raise reporting.ApiHttpError("Append daily row", 502)
            return {}

        updated = []
        with patch.object(reporting, "request_json", side_effect=fake_request), \
             patch.object(reporting.time, "sleep"):
            action = reporting.append_with_reconciliation(
                None, "https://example.test:append", "Append daily row", ["2026-12-05"],
                lambda: 2, updated.append,
            )
        self.assertEqual(action, "updated")
        self.assertEqual(updated, [2])
        self.assertEqual(calls, ["POST"])

    def test_uncertain_append_retries_when_row_is_absent(self):
        calls = []

        def fake_request(_session, method, _url, _label, **_kwargs):
            calls.append(method)
            if len(calls) == 1:
                raise reporting.ApiHttpError("Append daily row", 503)
            return {}

        with patch.object(reporting, "request_json", side_effect=fake_request), \
             patch.object(reporting.time, "sleep"):
            action = reporting.append_with_reconciliation(
                None, "https://example.test:append", "Append daily row", ["2026-12-05"],
                lambda: None, lambda _position: self.fail("No row should be updated"),
            )
        self.assertEqual(action, "appended")
        self.assertEqual(calls, ["POST", "POST"])

    def test_transport_failure_also_checks_for_a_committed_row(self):
        with patch.object(reporting, "request_json", side_effect=reporting.ApiTransportError("Append daily row")), \
             patch.object(reporting.time, "sleep"):
            action = reporting.append_with_reconciliation(
                None, "https://example.test:append", "Append daily row", ["2026-12-05"],
                lambda: 2, lambda position: self.assertEqual(position, 2),
            )
        self.assertEqual(action, "updated")


class BackfillTests(unittest.TestCase):
    def test_missed_days_are_rechecked_with_lagged_gsc_dates(self):
        class FixedDatetime:
            @classmethod
            def now(cls, tz):
                return datetime(2026, 12, 7, 10, 0, tzinfo=tz)

        rows = []
        variables = {
            "GA4_PROPERTY_ID": "123",
            "GSC_SITE_URL": "sc-domain:repaywise.co.uk",
            "SEO_SHEET_ID": "private-sheet",
            "SEO_SHEET_TAB": "SEO Daily",
        }
        with patch.dict(reporting.os.environ, variables, clear=True), \
             patch.object(reporting, "datetime", FixedDatetime), \
             patch.object(reporting.google.auth, "default", return_value=(object(), None)), \
             patch.object(reporting, "AuthorizedSession", return_value=object()), \
             patch.object(reporting, "ga4_metrics", return_value=[1, 2, 3]), \
             patch.object(reporting, "gsc_metrics", return_value=[4, 5, 6, 7, "AVAILABLE"]), \
             patch.object(reporting, "save_daily_row", side_effect=lambda *_args: rows.append(_args[-1])):
            reporting.main()
        self.assertEqual([(row[0], row[4]) for row in rows], [
            ("2026-12-04", "2026-12-02"),
            ("2026-12-05", "2026-12-03"),
            ("2026-12-06", "2026-12-04"),
        ])


if __name__ == "__main__":
    unittest.main()
