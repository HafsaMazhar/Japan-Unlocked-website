"use client";

import { useEffect, useState } from "react";
import { ToolShell } from "@/components/tools/ToolShell";
import { FlipValue } from "@/components/FlipValue";

type Rate = { id: string; currencyCode: string; jpyRate: number };
type Historical = { currencyCode: string; year: number; rate: number };

export default function CurrencyConverterPage() {
  const [rates, setRates] = useState<Rate[]>([]);
  const [historical, setHistorical] = useState<Historical[]>([]);
  const [currency, setCurrency] = useState("USD");
  const [amount, setAmount] = useState(100);

  useEffect(() => {
    fetch("/api/currency-rates").then((r) => r.json()).then((d) => setRates(d.items ?? []));
    fetch("/api/currency-rates/historical").then((r) => r.json()).then((d) => setHistorical(d.items ?? []));
  }, []);

  const rate = rates.find((r) => r.currencyCode === currency);
  const converted = (rate?.jpyRate ?? 0) * amount;
  const yearAgo = historical.find((h) => h.currencyCode === currency && h.year === new Date().getFullYear() - 1);

  return (
    <ToolShell eyebrow="Tool" title="Currency Converter"
      description="Convert to yen using admin-managed rates. Gaps §5.4 flags this as a candidate for a live FX API instead of manual entry.">
      <div className="tool-panel">
        <div className="tool-field">
          <label>Currency</label>
          <select value={currency} onChange={(e) => setCurrency(e.target.value)}>
            {rates.map((r) => <option key={r.id} value={r.currencyCode}>{r.currencyCode}</option>)}
            {rates.length === 0 && <option value="USD">USD</option>}
          </select>
        </div>
        <div className="tool-field">
          <label>Amount</label>
          <input type="number" value={amount} onChange={(e) => setAmount(Number(e.target.value))} />
        </div>
        {rates.length === 0 && <div style={{ fontSize: 13, opacity: 0.6 }}>No rates seeded yet — add some in Admin → Currency Rates.</div>}
      </div>

      <div className="tool-output">
        <div className="tool-result-label">≈ in yen</div>
        <div className="tool-result-num"><FlipValue value={`¥${converted.toLocaleString(undefined, { maximumFractionDigits: 0 })}`} /></div>
        {yearAgo && (
          <div style={{ marginTop: 20, fontSize: 13, opacity: 0.75 }}>
            A year ago, ¥{(yearAgo.rate * amount).toLocaleString(undefined, { maximumFractionDigits: 0 })} for the same amount.
          </div>
        )}
      </div>
    </ToolShell>
  );
}
