import React from "react";
import type { Token } from "../types/token";

interface TokenTableProps {
  tokens: Token[];
  selectedId: string | null;
  onSelect: (id: string | null) => void;
}

export const TokenTable: React.FC<TokenTableProps> = ({
  tokens,
  selectedId,
  onSelect,
}) => {
  const handleRowClick = (id: string) => () => onSelect(id);

  return (
    <div style={{ overflowX: "auto" }}>
      <table className="token-table" data-testid="token-table">
        <thead>
          <tr>
            <th align="left">Name</th>
            <th align="left">Symbol</th>
            <th align="right">Price (USD)</th>
            <th align="right">24h %</th>
            <th align="right">Market Cap</th>
          </tr>
        </thead>
        <tbody>
          {tokens.map((token) => {
            const isActive = token.id === selectedId;
            const pct = token.priceChangePercentage24h;
            const up = pct >= 0;

            return (
              <tr
                key={token.id}
                className={isActive ? "token-row--active" : undefined}
                data-testid="token-row"
                onClick={handleRowClick(token.id)}
              >
                <td>
                  <div className="row">
                    <img
                      src={token.image}
                      alt={token.name}
                      style={{
                        width: 22,
                        height: 22,
                        borderRadius: "999px",
                        objectFit: "cover",
                      }}
                    />
                    <span>{token.name}</span>
                  </div>
                </td>
                <td className="token-symbol">{token.symbol}</td>
                <td align="right">
                  $
                  {token.currentPrice.toLocaleString(undefined, {
                    maximumFractionDigits: 4,
                  })}
                </td>
                <td align="right">
                  <span className={up ? "text-up" : "text-down"}>
                    {up ? "▲" : "▼"} {pct.toFixed(2)}%
                  </span>
                </td>
                <td align="right">
                  ${token.marketCap.toLocaleString(undefined, {
                    maximumFractionDigits: 0,
                  })}
                </td>
              </tr>
            );
          })}
        </tbody>
      </table>
      {tokens.length === 0 && <div>No tokens match this search.</div>}
    </div>
  );
};
