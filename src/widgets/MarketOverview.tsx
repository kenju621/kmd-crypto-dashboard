import React, { useMemo } from "react";
import { useMarketStore } from "../store/marketStore";

export const MarketOverview: React.FC = () => {
  const { tokens, loading } = useMarketStore();

  const stats = useMemo(() => {
    if (!tokens.length) return null;

    const totalMarketCap = tokens.reduce(
      (sum, t) => sum + (t.marketCap || 0),
      0
    );

    const avgChange =
      tokens.reduce(
        (sum, t) => sum + (t.priceChangePercentage24h || 0),
        0
      ) / tokens.length;

    const leaders = [...tokens]
      .sort((a, b) => (b.priceChangePercentage24h || 0) - (a.priceChangePercentage24h || 0))
      .slice(0, 3);

    return {
      totalMarketCap,
      avgChange,
      leaders,
    };
  }, [tokens]);

  return (
    <div className="card">
      <div className="card-header">
        <div className="card-title">Market Overview</div>
        <span className="badge">Snapshot</span>
      </div>
      {loading && <div>Loading…</div>}
      {!loading && !stats && <div>No data yet.</div>}
      {!loading && stats && (
        <>
          <div className="market-stats">
            <div className="market-stat">
              <div className="market-stat-label">Total Market Cap (top 50)</div>
              <div className="market-stat-value">
                ${stats.totalMarketCap.toLocaleString(undefined, { maximumFractionDigits: 0 })}
              </div>
            </div>
            <div className="market-stat">
              <div className="market-stat-label">Avg 24h Change</div>
              <div className="market-stat-value">
                <span className={stats.avgChange >= 0 ? "text-up" : "text-down"}>
                  {stats.avgChange >= 0 ? "▲ " : "▼ "}
                  {stats.avgChange.toFixed(2)}%
                </span>
              </div>
            </div>
          </div>
          <div style={{ marginTop: 14 }}>
            <div className="market-stat-label">Top Movers (24h)</div>
            <div className="market-stats">
              {stats.leaders.map((t) => (
                <div key={t.id} className="market-stat">
                  <div style={{ fontSize: "0.85rem", fontWeight: 600 }}>
                    {t.name}
                  </div>
                  <div className="market-stat-label">
                    {t.symbol.toUpperCase()}
                  </div>
                  <div className="market-stat-value text-up">
                    +{t.priceChangePercentage24h.toFixed(2)}%
                  </div>
                </div>
              ))}
            </div>
          </div>
        </>
      )}
    </div>
  );
};
