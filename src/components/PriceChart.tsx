import React from "react";
import {
  LineChart,
  Line,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import type { Token } from "../types/token";

interface PriceChartProps {
  token?: Token;
}

export const PriceChart: React.FC<PriceChartProps> = ({ token }) => {
  if (!token) {
    return (
      <div data-testid="price-chart-empty">
        Select a token from the table to see 7-day action.
      </div>
    );
  }

  const sparkline = token.sparklineIn7d?.price ?? [];

  if (!sparkline.length) {
    return (
      <div data-testid="price-chart-no-data">
        No sparkline data available for this token.
      </div>
    );
  }

  const data = sparkline.map((price, idx) => ({
    idx,
    price,
  }));

  const isUp =
    sparkline.length > 1
      ? sparkline[sparkline.length - 1] - sparkline[0] >= 0
      : true;

  return (
    <div style={{ height: 260 }} data-testid="price-chart">
      <div className="row" style={{ marginBottom: 8 }}>
        <div>
          <div style={{ fontSize: "0.95rem", fontWeight: 600 }}>
            {token.name} — 7d sparkline
          </div>
          <div style={{ fontSize: "0.8rem", color: "var(--muted)" }}>
            Quick-glance performance trend · demo
          </div>
        </div>
        <span className={isUp ? "text-up" : "text-down"}>
          {isUp ? "Bullish week" : "Bearish week"}
        </span>
      </div>
      <ResponsiveContainer width="100%" height="100%">
        <LineChart
          data={data}
          margin={{ top: 16, left: 0, right: 0, bottom: 0 }}
        >
          <XAxis dataKey="idx" hide />
          <YAxis
            domain={["auto", "auto"]}
            tick={{ fontSize: 10, fill: "#6b7280" }}
          />
          <Tooltip />
          <Line type="monotone" dataKey="price" stroke="#4ade80" strokeWidth={2} dot={false} />
        </LineChart>
      </ResponsiveContainer>
    </div>
  );
};
