// Single source of truth for the 24 tool routes. Referenced by the sitemap
// and the homepage/tools-index grid so both stay in sync automatically.
export const TOOL_ROUTES = [
  "/tools/jr-pass-calculator",
  "/tools/shinkansen-fare-comparison",
  "/tools/regional-pass-comparison",
  "/tools/tourist-tax-calculator",
  "/tools/ryokan-finder",
  "/tools/ryokan-cost-calculator",
  "/tools/sakura-forecast",
  "/tools/koyo-tracker",
  "/tools/holiday-avoidance-checker",
  "/tools/festivals-calendar",
  "/tools/currency-converter",
  "/tools/tokyo-day-trips",
  "/tools/kansai-day-trips",
  "/tools/cost-of-living-calculator",
  "/tools/packing-list-generator",
  "/tools/itinerary-builder",
  "/tools/route-splitter",
  "/tools/neighbourhood-matcher",
  "/tools/trip-budget-calculator",
  "/tools/best-time-to-visit",
  "/tools/price-surge-calculator",
  "/tools/region-cost-comparison",
] as const;

export type ToolRoute = (typeof TOOL_ROUTES)[number];

// Human-readable metadata for the homepage grid / tools index.
// NOTE: 22 confirmed from the spec's entity table + filenames seen so far.
// The guide's "24 tools" count implies 2 more mockups not yet supplied —
// add them here once you upload the remaining tool files.
export const TOOL_META: Record<ToolRoute, { title: string; description: string }> = {
  "/tools/jr-pass-calculator": {
    title: "JR Pass Calculator",
    description: "Work out if a Japan Rail Pass actually saves you money on your route.",
  },
  "/tools/shinkansen-fare-comparison": {
    title: "Shinkansen Fare Comparison",
    description: "Compare Nozomi, Hikari, and Kodama fares and journey times.",
  },
  "/tools/regional-pass-comparison": {
    title: "Regional Pass Comparison",
    description: "See which regional rail pass beats buying individual tickets.",
  },
  "/tools/tourist-tax-calculator": {
    title: "Tourist Tax Calculator",
    description: "Current accommodation tax rules by city, including Kyoto's 2026 rates.",
  },
  "/tools/ryokan-finder": {
    title: "Ryokan Finder",
    description: "Browse ryokan by region, tier, and tattoo-friendly policy.",
  },
  "/tools/ryokan-cost-calculator": {
    title: "Ryokan Cost Calculator",
    description: "Estimate a multi-night ryokan stay including meals.",
  },
  "/tools/sakura-forecast": {
    title: "Sakura Forecast",
    description: "Cherry blossom bloom and peak dates by city, updated yearly.",
  },
  "/tools/koyo-tracker": {
    title: "Koyo Tracker",
    description: "Autumn foliage peak dates by city.",
  },
  "/tools/holiday-avoidance-checker": {
    title: "Holiday Avoidance Checker",
    description: "See which Japanese national holidays overlap with your trip dates.",
  },
  "/tools/festivals-calendar": {
    title: "Festivals Calendar",
    description: "Matsuri, fireworks, and seasonal festivals by month and region.",
  },
  "/tools/currency-converter": {
    title: "Currency Converter",
    description: "Convert to yen and see how the exchange rate has moved.",
  },
  "/tools/tokyo-day-trips": {
    title: "Tokyo Day Trips",
    description: "Day trips from Tokyo by travel time and interest.",
  },
  "/tools/kansai-day-trips": {
    title: "Kansai Day Trips",
    description: "Day trips from Kyoto and Osaka by travel time and interest.",
  },
  "/tools/cost-of-living-calculator": {
    title: "Cost of Living Calculator",
    description: "Estimate monthly costs for an extended stay, by city and housing type.",
  },
  "/tools/packing-list-generator": {
    title: "Packing List Generator",
    description: "A packing list generated from your season and planned activities.",
  },
  "/tools/itinerary-builder": {
    title: "Itinerary Builder",
    description: "A starting itinerary built from your travel style and route.",
  },
  "/tools/route-splitter": {
    title: "Route Splitter",
    description: "How to split your time across a route, based on visitor type.",
  },
  "/tools/neighbourhood-matcher": {
    title: "Neighbourhood Matcher",
    description: "Find the right neighbourhood to base yourself in, by city.",
  },
  "/tools/trip-budget-calculator": {
    title: "Trip Budget Calculator",
    description: "A rough total trip budget across lodging, transport, food, and activities.",
  },
  "/tools/best-time-to-visit": {
    title: "Best Time to Visit",
    description: "Cross-references seasonal, holiday, and festival data to suggest good windows.",
  },
  "/tools/price-surge-calculator": {
    title: "Price Surge Calculator",
    description: "See how much accommodation prices rise around peak dates.",
  },
  "/tools/region-cost-comparison": {
    title: "Region Cost Comparison",
    description: "Compare cost of living across multiple Japanese cities side by side.",
  },
};
