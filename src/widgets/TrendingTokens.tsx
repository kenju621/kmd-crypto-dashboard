import React, { useMemo } from "react";
import { useMarketStore } from "../store/marketStore";

export const TrendingTokens: React.FC = () => {
  const { tokens, loading } = useMarketStore();

  const trending = useMemo(() => {
    if (!tokens.length) return [];
    return [...tokens]
      .sort(
        (a, b) =>
          Math.abs(b.priceChangePercentage24h || 0) -
          Math.abs(a.priceChangePercentage24h || 0)
      )
      .slice(0, 5);
  }, [tokens]);

  return (
    <div className="card">
      <div className="card-header">
        <div className="card-title">Momentum Board</div>
        <span className="badge">Top 5 volatility</span>
      </div>
      {loading && <div>Loading…</div>}
      {!loading && !trending.length && <div>No data yet.</div>}
      {!loading && trending.length > 0 && (
        <div className="stack">
          {trending.map((t) => {
            const pct = t.priceChangePercentage24h;
            const up = pct >= 0;
            return (
              <div
                key={t.id}
                className="row"
                style={{
                  padding: "8px 10px",
                  borderRadius: 10,
                  background: "var(--bg-card-soft)",
                  border: "1px solid var(--border)",
                }}
              >
                <div className="row">
                  <img
                    src={t.image}
                    alt={t.name}
                    style={{
                      width: 22,
                      height: 22,
                      borderRadius: "999px",
                      objectFit: "cover",
                    }}
                  />
                  <div>
                    <div style={{ fontSize: "0.9rem", fontWeight: 600 }}>
                      {t.name}
                    </div>
                    <div
                      style={{ fontSize: "0.75rem", color: "var(--muted)" }}
                    >
                      {t.symbol.toUpperCase()}
                    </div>
                  </div>
                </div>
                <div style={{ textAlign: "right" }}>
                  <div
                    className={up ? "text-up" : "text-down"}
                    style={{ fontSize: "0.9rem", fontWeight: 600 }}
                  >
                    {up ? "▲" : "▼"} {pct.toFixed(2)}%
                  </div>
                  <div style={{ fontSize: "0.75rem", color: "var(--muted)" }}>
                    ${t.currentPrice.toLocaleString(undefined, {
                      maximumFractionDigits: 4,
                    })}
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
};
