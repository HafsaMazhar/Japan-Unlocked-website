"use client";

import { useState } from "react";
import { ToolShell } from "@/components/tools/ToolShell";
import { FlipValue } from "@/components/FlipValue";

export default function TripBudgetCalculatorPage() {
  const [nights, setNights] = useState(7);
  const [travelers, setTravelers] = useState(2);
  const [lodgingPerNight, setLodgingPerNight] = useState(15000);
  const [foodPerDay, setFoodPerDay] = useState(6000);
  const [transportTotal, setTransportTotal] = useState(50000);
  const [activitiesPerDay, setActivitiesPerDay] = useState(3000);

  const lodging = lodgingPerNight * nights;
  const food = foodPerDay * nights * travelers;
  const activities = activitiesPerDay * nights * travelers;
  const total = lodging + food + transportTotal + activities;

  return (
    <ToolShell eyebrow="Tool" title="Trip Budget Calculator"
      description="The simplest tool on the site — a rough total across lodging, food, transport, and activities.">
      <div className="tool-panel">
        <div className="tool-field"><label>Nights</label><input type="number" value={nights} onChange={(e) => setNights(Number(e.target.value))} /></div>
        <div className="tool-field"><label>Travelers</label><input type="number" value={travelers} onChange={(e) => setTravelers(Number(e.target.value))} /></div>
        <div className="tool-field"><label>Lodging per night (¥, total for group)</label><input type="number" value={lodgingPerNight} onChange={(e) => setLodgingPerNight(Number(e.target.value))} /></div>
        <div className="tool-field"><label>Food per person per day (¥)</label><input type="number" value={foodPerDay} onChange={(e) => setFoodPerDay(Number(e.target.value))} /></div>
        <div className="tool-field"><label>Transport, total (¥)</label><input type="number" value={transportTotal} onChange={(e) => setTransportTotal(Number(e.target.value))} /></div>
        <div className="tool-field"><label>Activities per person per day (¥)</label><input type="number" value={activitiesPerDay} onChange={(e) => setActivitiesPerDay(Number(e.target.value))} /></div>
      </div>

      <div className="tool-output">
        <div className="tool-result-label">Estimated trip total</div>
        <div className="tool-result-num"><FlipValue value={`¥${total.toLocaleString()}`} /></div>
        <div style={{ marginTop: 20, fontSize: 13, opacity: 0.8, lineHeight: 2 }}>
          <div>Lodging: ¥{lodging.toLocaleString()}</div>
          <div>Food: ¥{food.toLocaleString()}</div>
          <div>Transport: ¥{transportTotal.toLocaleString()}</div>
          <div>Activities: ¥{activities.toLocaleString()}</div>
        </div>
      </div>
    </ToolShell>
  );
}
