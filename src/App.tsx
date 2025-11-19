import React, { useEffect, useMemo, useState } from "react";
import { useMarketStore } from "./store/marketStore";
import { SearchBar } from "./components/SearchBar";
import { TokenTable } from "./components/TokenTable";
import { PriceChart } from "./components/PriceChart";
import { MarketOverview } from "./widgets/MarketOverview";
import { TrendingTokens } from "./widgets/TrendingTokens";
import type { Token } from "./types/token";

const App: React.FC = () => {
  const {
    tokens,
    loading,
    error,
    selectedTokenId,
    fetchTokens,
    setSelectedToken,
  } = useMarketStore();

  const [search, setSearch] = useState("");

  useEffect(() => {
    fetchTokens();
  }, [fetchTokens]);

  const filteredTokens = useMemo(
    () =>
      tokens.filter((token) => {
        const q = search.trim().toLowerCase();
        if (!q) return true;
        return (
          token.name.toLowerCase().includes(q) ||
          token.symbol.toLowerCase().includes(q)
        );
      }),
    [tokens, search]
  );

  const selectedToken: Token | undefined = useMemo(
    () => tokens.find((t) => t.id === selectedTokenId),
    [tokens, selectedTokenId]
  );

  return (
    <div className="app-shell" data-testid="app-shell">
      <div className="app-container">
        {/* Header */}
        <div className="row" style={{ marginBottom: 16 }}>
          <div>
            <div className="header-title" data-testid="app-title">
              KMD Crypto Radar
            </div>
            <div className="header-sub">
              Senior-front-end style dashboard for Block Labs — React + TypeScript
            </div>
          </div>
          <div className="chip">v0.1 · Demo</div>
        </div>

        {/* Row: Market overview + trending */}
        <div className="app-grid" style={{ marginBottom: 16 }}>
          <MarketOverview />
          <TrendingTokens />
        </div>

        {/* Main row: table + chart */}
        <div className="app-grid">
          <div className="card" data-testid="market-card">
            <div className="card-header">
              <div className="card-title">Market</div>
              <span className="badge">Top 50 · CoinGecko</span>
            </div>

            <div className="stack">
              <SearchBar value={search} onChange={setSearch} />
              {loading && (
                <div data-testid="market-loading">Loading market data…</div>
              )}
              {error && (
                <div
                  data-testid="market-error"
                  style={{ color: "var(--danger)" }}
                >
                  {error}
                </div>
              )}
              {!loading && !error && (
                <TokenTable
                  tokens={filteredTokens}
                  selectedId={selectedTokenId}
                  onSelect={setSelectedToken}
                />
              )}
            </div>
          </div>

          <div className="card" data-testid="detail-card">
            <div className="card-header">
              <div className="card-title">Token detail</div>
              {selectedToken && (
                <span className="badge" data-testid="selected-token-badge">
                  {selectedToken.name} · {selectedToken.symbol.toUpperCase()}
                </span>
              )}
            </div>
            <PriceChart token={selectedToken} />
          </div>
        </div>
      </div>
    </div>
  );
};

export default App;
