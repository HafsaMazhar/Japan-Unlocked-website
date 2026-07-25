import { PrismaClient } from "@prisma/client";
import bcrypt from "bcryptjs";

const prisma = new PrismaClient();

async function main() {
  // ---- Admin user ----
  const passwordHash = await bcrypt.hash("changeme123", 12);
  await prisma.user.upsert({
    where: { email: "admin@japanunlocked.com" },
    update: {},
    create: { email: "admin@japanunlocked.com", passwordHash, role: "admin" },
  });

  // ---- Destinations + neighbourhoods + highlights ----
  const tokyo = await prisma.destination.upsert({
    where: { slug: "tokyo" },
    update: {},
    create: {
      slug: "tokyo",
      name: "Tokyo",
      region: "Kanto",
      isGoldenRoute: true,
      shortDescription: "Japan's capital — endless neighbourhoods, each with its own personality.",
      guideStatus: "published",
    },
  });
  await prisma.destinationNeighbourhood.createMany({
    data: [
      { destinationId: tokyo.id, name: "Shimokitazawa", tag: "indie", description: "Vintage shops, live music, low-key cafes.", orderIndex: 1 },
      { destinationId: tokyo.id, name: "Ginza", tag: "upscale", description: "Department stores, fine dining, polished streets.", orderIndex: 2 },
      { destinationId: tokyo.id, name: "Asakusa", tag: "traditional", description: "Senso-ji temple, old Tokyo atmosphere.", orderIndex: 3 },
    ],
    skipDuplicates: true,
  });
  await prisma.destinationHighlight.createMany({
    data: [
      { destinationId: tokyo.id, title: "Senso-ji Temple", description: "Tokyo's oldest temple, in Asakusa.", orderIndex: 1 },
      { destinationId: tokyo.id, title: "Shibuya Crossing", description: "The world's busiest pedestrian crossing.", orderIndex: 2 },
    ],
    skipDuplicates: true,
  });

  const kyoto = await prisma.destination.upsert({
    where: { slug: "kyoto" },
    update: {},
    create: {
      slug: "kyoto",
      name: "Kyoto",
      region: "Kansai",
      isGoldenRoute: true,
      shortDescription: "A thousand years as the capital, and it shows.",
      guideStatus: "published",
    },
  });
  await prisma.destinationNeighbourhood.createMany({
    data: [
      { destinationId: kyoto.id, name: "Gion", tag: "traditional", description: "Geisha district, narrow historic streets.", orderIndex: 1 },
      { destinationId: kyoto.id, name: "Arashiyama", tag: "nature", description: "Bamboo grove, river, mountain views.", orderIndex: 2 },
    ],
    skipDuplicates: true,
  });

  // ---- Rail data ----
  await prisma.railRoute.createMany({
    data: [
      { cityFrom: "Tokyo", cityTo: "Kyoto", unreservedFare: 13320, greenCarSurcharge: 4940, nozomiMinutes: 138, hikariMinutes: 158, kodamaMinutes: 240 },
      { cityFrom: "Tokyo", cityTo: "Osaka", unreservedFare: 13870, greenCarSurcharge: 4940, nozomiMinutes: 150, hikariMinutes: 180, kodamaMinutes: 255 },
      { cityFrom: "Kyoto", cityTo: "Hiroshima", unreservedFare: 10970, greenCarSurcharge: 3800, nozomiMinutes: 95, hikariMinutes: 120, kodamaMinutes: null },
    ],
    skipDuplicates: true,
  });

  await prisma.jrPassTier.createMany({
    data: [
      { durationDays: 7, class: "ordinary", priceYen: 50000 },
      { durationDays: 7, class: "green", priceYen: 70000 },
      { durationDays: 14, class: "ordinary", priceYen: 80000 },
      { durationDays: 21, class: "ordinary", priceYen: 100000 },
    ],
    skipDuplicates: true,
  });

  await prisma.regionalRailPass.createMany({
    data: [
      {
        name: "Kansai Area Pass",
        region: "Kansai",
        coverageDescription: "Unlimited JR trains in the Osaka-Kyoto-Kobe-Nara area.",
        priceByDuration: { "1": 2800, "3": 4800 },
        typicalTicketCostByDuration: { "1": 3200, "3": 6500 },
      },
    ],
    skipDuplicates: true,
  });

  // ---- Tourist tax (Kyoto's real-world tiered structure as an example) ----
  await prisma.touristTaxRule.createMany({
    data: [
      {
        city: "Kyoto",
        ruleType: "tiered",
        ruleConfig: {
          tiers: [
            { maxPriceYen: 20000, amountYen: 200 },
            { maxPriceYen: 50000, amountYen: 400 },
            { maxPriceYen: null, amountYen: 1000 },
          ],
        },
      },
      { city: "Tokyo", ruleType: "flat_threshold", ruleConfig: { thresholdYen: 15000, belowAmountYen: 0, aboveAmountYen: 200 } },
      { city: "Osaka", ruleType: "flat", ruleConfig: { amountYen: 300 } },
    ],
    skipDuplicates: true,
  });

  // ---- Ryokan ----
  await prisma.ryokanProperty.createMany({
    data: [
      { name: "Gora Kadan", region: "Kanto", tier: "luxury", pricePerPersonPerNight: 60000, tattooFriendly: false, description: "Hakone luxury ryokan, private onsen rooms." },
      { name: "Yufuin Tamanoyu", region: "Kyushu", tier: "mid", pricePerPersonPerNight: 25000, tattooFriendly: true, description: "Countryside ryokan with tattoo-friendly baths." },
    ],
    skipDuplicates: true,
  });

  // ---- Seasonal forecasts ----
  await prisma.seasonalForecast.createMany({
    data: [
      { type: "sakura", city: "Tokyo", startDate: new Date("2027-03-20"), peakDate: new Date("2027-03-28"), year: 2027 },
      { type: "sakura", city: "Kyoto", startDate: new Date("2027-03-25"), peakDate: new Date("2027-04-03"), year: 2027 },
      { type: "koyo", city: "Kyoto", startDate: new Date("2026-11-10"), peakDate: new Date("2026-11-20"), year: 2026 },
    ],
    skipDuplicates: true,
  });

  // ---- Holidays ----
  await prisma.holidayPeriod.createMany({
    data: [
      { name: "Golden Week", startDate: new Date("2027-04-29"), endDate: new Date("2027-05-05"), impactLevel: "severe", year: 2027 },
      { name: "Obon", startDate: new Date("2026-08-13"), endDate: new Date("2026-08-16"), impactLevel: "moderate", year: 2026 },
    ],
    skipDuplicates: true,
  });

  // ---- Festivals ----
  await prisma.festivalEvent.createMany({
    data: [
      { name: "Gion Matsuri", month: 7, location: "Kyoto", category: "matsuri", description: "Kyoto's most famous festival, a month of events." },
      { name: "Sumidagawa Fireworks", month: 7, location: "Tokyo", category: "fireworks", description: "One of Tokyo's biggest fireworks displays." },
    ],
    skipDuplicates: true,
  });

  // ---- Currency ----
  await prisma.currencyRate.createMany({
    data: [
      { currencyCode: "USD", jpyRate: 155.2 },
      { currencyCode: "EUR", jpyRate: 168.4 },
      { currencyCode: "GBP", jpyRate: 196.8 },
    ],
    skipDuplicates: true,
  });
  await prisma.currencyRateHistorical.createMany({
    data: [
      { currencyCode: "USD", year: 2025, rate: 148.5 },
      { currencyCode: "EUR", year: 2025, rate: 160.1 },
    ],
    skipDuplicates: true,
  });

  // ---- Day trips ----
  await prisma.dayTrip.createMany({
    data: [
      { baseCity: "Tokyo", destinationName: "Nikko", travelTimeMinutes: 120, interestCategory: "temples & nature", description: "UNESCO shrines and waterfalls." },
      { baseCity: "Tokyo", destinationName: "Kamakura", travelTimeMinutes: 60, interestCategory: "temples & beach", description: "Great Buddha and coastal temples." },
      { baseCity: "Kyoto", destinationName: "Nara", travelTimeMinutes: 45, interestCategory: "temples & wildlife", description: "Free-roaming deer and Todai-ji." },
      { baseCity: "Osaka", destinationName: "Himeji", travelTimeMinutes: 60, interestCategory: "castle", description: "Japan's best-preserved feudal castle." },
    ],
    skipDuplicates: true,
  });

  // ---- Cost of living ----
  await prisma.costOfLivingData.createMany({
    data: [
      {
        city: "Tokyo", housingType: "studio", rentYen: 130000, utilitiesYen: 12000, transportYen: 10000, coworkingYen: 25000,
        foodYenByTier: { budget: 40000, mid: 65000, comfortable: 100000 },
        miscYenByTier: { budget: 15000, mid: 30000, comfortable: 60000 },
      },
      {
        city: "Osaka", housingType: "studio", rentYen: 90000, utilitiesYen: 11000, transportYen: 8000, coworkingYen: 20000,
        foodYenByTier: { budget: 35000, mid: 55000, comfortable: 85000 },
        miscYenByTier: { budget: 12000, mid: 25000, comfortable: 50000 },
      },
    ],
    skipDuplicates: true,
  });

  // ---- Packing lists ----
  await prisma.packingListItem.createMany({
    data: [
      { categoryKey: "spring-sakura", itemText: "Light jacket", orderIndex: 1 },
      { categoryKey: "spring-sakura", itemText: "Portable picnic mat", orderIndex: 2 },
      { categoryKey: "summer-city", itemText: "Portable fan", orderIndex: 1 },
      { categoryKey: "summer-city", itemText: "Sweat towel", orderIndex: 2 },
    ],
    skipDuplicates: true,
  });

  // ---- Itinerary + route templates ----
  await prisma.itineraryStyleTemplate.createMany({
    data: [
      { styleKey: "relaxed", label: "Relaxed", cityRoute: "Tokyo → Kyoto (7 days)", activityPool: ["Half-day temple visit", "Long lunch", "One museum per day"] },
      { styleKey: "packed", label: "Packed", cityRoute: "Tokyo → Kyoto → Osaka (7 days)", activityPool: ["3 sights per day", "Early starts", "Night markets"] },
    ],
    skipDuplicates: true,
  });
  await prisma.routeSplitterTemplate.createMany({
    data: [
      {
        visitorType: "firsttimer",
        title: "Golden Route",
        tagline: "Tokyo, Kyoto, Osaka — the classic first trip",
        whyNote: "Covers the highlights without overreaching on a first visit.",
        stops: [
          { name: "Tokyo", note: "Arrival, city sights", pct: 45, order: 1 },
          { name: "Kyoto", note: "Temples, day trip to Nara", pct: 35, order: 2 },
          { name: "Osaka", note: "Food, departure", pct: 20, order: 3 },
        ],
      },
    ],
    skipDuplicates: true,
  });

  // ---- Affiliate partners ----
  await prisma.affiliatePartner.createMany({
    data: [
      { name: "Klook", url: "https://klook.com", active: true, orderIndex: 1 },
      { name: "Rakuten Travel", url: "https://travel.rakuten.com", active: true, orderIndex: 2 },
      { name: "Wise", url: "https://wise.com", active: true, orderIndex: 3 },
    ],
    skipDuplicates: true,
  });

  // ---- About page ----
  await prisma.teamMember.createMany({
    data: [{ name: "Founding team", role: "Editors", bio: "Built this after one too many outdated blog posts ruined a trip.", orderIndex: 1 }],
    skipDuplicates: true,
  });
  await prisma.companyValue.createMany({
    data: [
      { title: "Accuracy over evergreen content", description: "We'd rather say 'this changed' than leave something quietly wrong.", icon: "🎯", orderIndex: 1 },
      { title: "Tools, not just articles", description: "A calculator with your numbers beats a paragraph with someone else's.", icon: "🧮", orderIndex: 2 },
    ],
    skipDuplicates: true,
  });
  await prisma.companyTimelineEntry.createMany({
    data: [{ year: 2026, text: "JapanUnlocked launches with 22 tools.", orderIndex: 1 }],
    skipDuplicates: true,
  });
  await prisma.companyStat.createMany({
    data: [
      { statNumber: "22", statLabel: "Tools live", orderIndex: 1, isAutoComputed: false },
      { statNumber: "6", statLabel: "Data categories tracked for freshness", orderIndex: 2, isAutoComputed: false },
    ],
    skipDuplicates: true,
  });

  console.log("Seed complete.");
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(() => prisma.$disconnect());
