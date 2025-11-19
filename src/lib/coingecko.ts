import type { Token } from "../types/token";

interface CoingeckoMarketCoin {
  id: string;
  symbol: string;
  name: string;
  image: string;
  current_price: number;
  market_cap: number;
  price_change_percentage_24h: number;
  sparkline_in_7d?: {
    price: number[];
  };
}

const API_URL =
  "https://api.coingecko.com/api/v3/coins/markets" +
  "?vs_currency=usd&order=market_cap_desc&sparkline=true" +
  "&per_page=50&page=1&price_change_percentage=24h";

export async function fetchTopTokens(): Promise<Token[]> {
  const res = await fetch(API_URL);

  if (!res.ok) {
    throw new Error(`Failed to fetch tokens: ${res.status} ${res.statusText}`);
  }

  const json: unknown = await res.json();

  if (!Array.isArray(json)) {
    throw new Error("Unexpected response format from CoinGecko");
  }

  const data = json as CoingeckoMarketCoin[];

  return data.map((item) => ({
    id: item.id,
    symbol: item.symbol,
    name: item.name,
    image: item.image,
    currentPrice: item.current_price,
    marketCap: item.market_cap,
    priceChangePercentage24h: item.price_change_percentage_24h,
    sparklineIn7d: item.sparkline_in_7d,
  }));
}
