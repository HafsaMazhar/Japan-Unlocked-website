"use client";

import { useEffect, useState } from "react";
import { ToolShell } from "@/components/tools/ToolShell";
import { FlipValue } from "@/components/FlipValue";

type Rule = {
  id: string; city: string; ruleType: "tiered" | "flat" | "flat_threshold" | "none";
  ruleConfig: any;
};

// Calculation matches each rule shape an admin can enter:
// - flat: { amountYen }
// - flat_threshold: { thresholdYen, belowAmountYen, aboveAmountYen }
// - tiered: { tiers: [{ maxPriceYen, amountYen }, ...] } sorted ascending, last has maxPriceYen: null
function calculateTax(rule: Rule | undefined, ratePerNight: number, nights: number, guests: number) {
  if (!rule || rule.ruleType === "none") return 0;
  const cfg = rule.ruleConfig ?? {};

  let perNightPerGuest = 0;
  if (rule.ruleType === "flat") {
    perNightPerGuest = cfg.amountYen ?? 0;
  } else if (rule.ruleType === "flat_threshold") {
    perNightPerGuest = ratePerNight >= (cfg.thresholdYen ?? Infinity) ? cfg.aboveAmountYen ?? 0 : cfg.belowAmountYen ?? 0;
  } else if (rule.ruleType === "tiered") {
    const tiers = cfg.tiers ?? [];
    const match = tiers.find((t: any) => t.maxPriceYen == null || ratePerNight <= t.maxPriceYen);
    perNightPerGuest = match?.amountYen ?? 0;
  }
  return perNightPerGuest * nights * guests;
}

export default function TouristTaxCalculatorPage() {
  const [rules, setRules] = useState<Rule[]>([]);
  const [city, setCity] = useState("");
  const [ratePerNight, setRatePerNight] = useState(15000);
  const [nights, setNights] = useState(3);
  const [guests, setGuests] = useState(2);

  useEffect(() => {
    fetch("/api/tourist-tax-rules").then((r) => r.json()).then((d) => {
      setRules(d.items ?? []);
      if (d.items?.[0]) setCity(d.items[0].city);
    });
  }, []);

  const rule = rules.find((r) => r.city === city);
  const total = calculateTax(rule, ratePerNight, nights, guests);

  return (
    <ToolShell eyebrow="Tool" title="Tourist Tax Calculator"
      description="Accommodation tax rules vary by city and, in some cities, by room rate. This is the site's most time-sensitive dataset.">
      <div className="tool-panel">
        <div className="tool-field">
          <label>City</label>
          <select value={city} onChange={(e) => setCity(e.target.value)}>
            {rules.map((r) => <option key={r.id} value={r.city}>{r.city}</option>)}
          </select>
        </div>
        <div className="tool-field">
          <label>Room rate per night (¥)</label>
          <input type="number" value={ratePerNight} onChange={(e) => setRatePerNight(Number(e.target.value))} />
        </div>
        <div className="tool-field">
          <label>Nights</label>
          <input type="number" value={nights} onChange={(e) => setNights(Number(e.target.value))} />
        </div>
        <div className="tool-field">
          <label>Guests</label>
          <input type="number" value={guests} onChange={(e) => setGuests(Number(e.target.value))} />
        </div>
        {rules.length === 0 && (
          <div style={{ fontSize: 13, opacity: 0.6 }}>No tax rules seeded yet — add some in Admin → Tourist Tax Rules.</div>
        )}
      </div>

      <div className="tool-output">
        <div className="tool-result-label">Total tourist tax for the stay</div>
        <div className="tool-result-num"><FlipValue value={`¥${total.toLocaleString()}`} /></div>
      </div>
    </ToolShell>
  );
}
