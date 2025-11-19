export interface Token {
  id: string;
  symbol: string;
  name: string;
  image: string;
  currentPrice: number;
  marketCap: number;
  priceChangePercentage24h: number;
  sparklineIn7d?: {
    price: number[];
  };
}
