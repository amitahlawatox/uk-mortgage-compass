export type SDLTRegion = "england" | "scotland" | "wales" | "northern_ireland";

export interface CityData {
  name: string;
  slug: string;
  sdltRegion: SDLTRegion;
  taxName: string;
}

// Legacy city routes retain only their names and property tax jurisdictions.
// Unverified local prices, rents and neighbourhood claims were removed.
export const cities: CityData[] = [
  { name: "London", slug: "london", sdltRegion: "england", taxName: "SDLT" },
  { name: "Manchester", slug: "manchester", sdltRegion: "england", taxName: "SDLT" },
  { name: "Birmingham", slug: "birmingham", sdltRegion: "england", taxName: "SDLT" },
  { name: "Bristol", slug: "bristol", sdltRegion: "england", taxName: "SDLT" },
  { name: "Leeds", slug: "leeds-city", sdltRegion: "england", taxName: "SDLT" },
  { name: "Edinburgh", slug: "edinburgh", sdltRegion: "scotland", taxName: "LBTT" },
  { name: "Sheffield", slug: "sheffield", sdltRegion: "england", taxName: "SDLT" },
  { name: "Liverpool", slug: "liverpool", sdltRegion: "england", taxName: "SDLT" },
  { name: "Newcastle", slug: "newcastle-city", sdltRegion: "england", taxName: "SDLT" },
  { name: "Glasgow", slug: "glasgow", sdltRegion: "scotland", taxName: "LBTT" },
  { name: "Cardiff", slug: "cardiff", sdltRegion: "wales", taxName: "LTT" },
  { name: "Nottingham", slug: "nottingham-city", sdltRegion: "england", taxName: "SDLT" },
  { name: "Leicester", slug: "leicester", sdltRegion: "england", taxName: "SDLT" },
  { name: "Bradford", slug: "bradford", sdltRegion: "england", taxName: "SDLT" },
  { name: "Southampton", slug: "southampton", sdltRegion: "england", taxName: "SDLT" },
  { name: "Portsmouth", slug: "portsmouth", sdltRegion: "england", taxName: "SDLT" },
  { name: "Oxford", slug: "oxford", sdltRegion: "england", taxName: "SDLT" },
  { name: "Cambridge", slug: "cambridge-city", sdltRegion: "england", taxName: "SDLT" },
  { name: "Brighton", slug: "brighton", sdltRegion: "england", taxName: "SDLT" },
  { name: "Reading", slug: "reading", sdltRegion: "england", taxName: "SDLT" },
  { name: "Milton Keynes", slug: "milton-keynes", sdltRegion: "england", taxName: "SDLT" },
  { name: "Derby", slug: "derby", sdltRegion: "england", taxName: "SDLT" },
  { name: "Stoke-on-Trent", slug: "stoke", sdltRegion: "england", taxName: "SDLT" },
  { name: "Plymouth", slug: "plymouth", sdltRegion: "england", taxName: "SDLT" },
  { name: "Sunderland", slug: "sunderland", sdltRegion: "england", taxName: "SDLT" },
  { name: "Exeter", slug: "exeter", sdltRegion: "england", taxName: "SDLT" },
  { name: "York", slug: "york", sdltRegion: "england", taxName: "SDLT" },
  { name: "Bournemouth", slug: "bournemouth", sdltRegion: "england", taxName: "SDLT" },
  { name: "Aberdeen", slug: "aberdeen", sdltRegion: "scotland", taxName: "LBTT" },
  { name: "Belfast", slug: "belfast", sdltRegion: "northern_ireland", taxName: "SDLT" },
  { name: "Bath", slug: "bath-city", sdltRegion: "england", taxName: "SDLT" },
  { name: "Guildford", slug: "guildford", sdltRegion: "england", taxName: "SDLT" },
  { name: "Cheltenham", slug: "cheltenham", sdltRegion: "england", taxName: "SDLT" },
  { name: "Peterborough", slug: "peterborough", sdltRegion: "england", taxName: "SDLT" },
  { name: "Norwich", slug: "norwich", sdltRegion: "england", taxName: "SDLT" },
  { name: "Swansea", slug: "swansea", sdltRegion: "wales", taxName: "LTT" },
  { name: "Wolverhampton", slug: "wolverhampton", sdltRegion: "england", taxName: "SDLT" },
  { name: "Dundee", slug: "dundee", sdltRegion: "scotland", taxName: "LBTT" },
  { name: "Luton", slug: "luton", sdltRegion: "england", taxName: "SDLT" },
  { name: "Northampton", slug: "northampton", sdltRegion: "england", taxName: "SDLT" },
];

export function getCityBySlug(slug: string): CityData | undefined {
  return cities.find((city) => city.slug === slug);
}
