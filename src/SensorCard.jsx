import React from "react";
import "./SensorCard.css"; // 👈 This line hooks up the styling safely!

function SensorCard({ title, value, unit, tone = "neutral" }) {
  const numeric = value == null ? null : Number(value);
  const display = numeric == null || Number.isNaN(numeric) 
    ? "--" 
    : numeric.toLocaleString(undefined, { maximumFractionDigits: 1 });

  return (
    <article className={`sensor-card ${tone}`}>
      <h4>{title}</h4>
      <div className="sensor-value-group">
        <span className="sensor-value">{display}</span>
        <span className="sensor-unit">{unit}</span>
      </div>
    </article>
  );
}

export default SensorCard;