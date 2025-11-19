# KMD Crypto Radar

A high-performance, modular crypto market dashboard built with **React**, **TypeScript**, and **Vite** — designed as a senior-level frontend demo for fintech / Web3 companies like **Block Labs**.

It consumes live market data from the CoinGecko API, visualizes it with charts, and demonstrates clean state management, UI composition, and end-to-end testing with Cypress.

---

## 🎯 Goals

- Showcase **senior frontend engineering** skills:
  - Strong React + TypeScript fundamentals
  - Modular, reusable component architecture
  - Dashboard-style layout & visual hierarchy
  - Real-time data integration and error handling
  - Automated E2E testing with Cypress
- Align with **fintech / Web3** and **iGaming** style interfaces:
  - Focus on clarity, performance, and responsiveness
  - Dark, trading-terminal inspired aesthetic

---

## ✨ Features

- **Live Top 50 Crypto Market Feed**
  - Fetched from the CoinGecko markets API
  - Normalized into typed `Token` models

- **Search & Filter**
  - Search by token **name or symbol**
  - Instant, client-side filtering with memoization

- **Token Table**
  - Sort-like view by market cap
  - Price, 24h change, and market cap columns
  - Clickable rows highlight the selected token
  - Subtle hover and active states

- **Market Overview Widget**
  - Aggregated total market cap (top 50)
  - Average 24h change
  - Top movers by 24h performance

- **Trending / Volatility Widget**
  - “Momentum board” for top 5 volatile tokens
  - Shows current price and 24h percent change

- **Token Detail Sparkline**
  - 7-day sparkline chart using Recharts
  - Bullish/bearish week summary chip
  - Handles missing sparkline data gracefully

- **Responsive Layout**
  - Grid-based layout that collapses cleanly on smaller viewports
  - Mobile-friendly cards and spacing

- **End-to-End Tests (Cypress)**
  - Verifies dashboard load & market data render
  - Verifies token selection and chart rendering

---

## 🧱 Tech Stack

- **Frontend**
  - [React](https://react.dev/)
  - [TypeScript](https://www.typescriptlang.org/)
  - [Vite](https://vitejs.dev/)

- **State Management**
  - [Zustand](https://zustand-demo.pmnd.rs/)

- **Charts**
  - [Recharts](https://recharts.org/en-US/)

- **Testing**
  - [Cypress](https://www.cypress.io/) (E2E)

---

## 🏗 Architecture

```txt
src/
  components/
    SearchBar.tsx       # Stateless search input
    TokenTable.tsx      # Main market table (selectable rows)
    PriceChart.tsx      # 7d sparkline chart for selected token
  widgets/
    MarketOverview.tsx  # Aggregated stats + top movers
    TrendingTokens.tsx  # Volatility "momentum" board
  store/
    marketStore.ts      # Zustand store for tokens, loading, error, selection
  lib/
    coingecko.ts        # Typed API client for CoinGecko markets endpoint
  types/
    token.ts            # Token interface shared across app
  styles.css            # Dashboard layout and theme
  App.tsx               # Composition of widgets, table, and chart
  main.tsx              # React entrypoint
