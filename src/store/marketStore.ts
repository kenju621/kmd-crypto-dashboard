import { create } from "zustand";
import type { Token } from "../types/token";
import { fetchTopTokens } from "../lib/coingecko";

interface MarketState {
  tokens: Token[];
  loading: boolean;
  error: string | null;
  selectedTokenId: string | null;
  fetchTokens: () => Promise<void>;
  setSelectedToken: (id: string | null) => void;
}

export const useMarketStore = create<MarketState>((set, get) => ({
  tokens: [],
  loading: false,
  error: null,
  selectedTokenId: null,

  fetchTokens: async () => {
    const { loading } = get();
    if (loading) return;

    set({ loading: true, error: null });

    try {
      const tokens = await fetchTopTokens();
      set({
        tokens,
        loading: false,
        error: null,
        selectedTokenId: tokens[0]?.id ?? null,
      });
    } catch (err: unknown) {
      const message =
        err instanceof Error ? err.message : "Failed to load market data";
      set({
        loading: false,
        error: message,
      });
    }
  },

  setSelectedToken: (id: string | null) => set({ selectedTokenId: id }),
}));
