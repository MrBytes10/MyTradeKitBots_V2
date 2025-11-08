// API configuration and endpoints
export const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL || "http://localhost:5000"

export const API_ENDPOINTS = {
  // Dashboard
  dashboardSummary: "/api/dashboard/summary",

  // Strategies
  strategies: "/api/strategies",
  toggleStrategy: "/api/strategies/toggle",
  updateStrategy: "/api/strategies/update",

  // Trades
  liveTrades: "/api/trades/live",
  tradesHistory: "/api/trades/history",
  tradeManual: "/api/trades/manual",

  // Settings
  settings: "/api/settings",
} as const

// TODO: Replace mock API calls with real axios instances
// Example:
// import axios from 'axios'
//
// export const apiClient = axios.create({
//   baseURL: API_BASE_URL,
//   timeout: 10000,
//   headers: {
//     'Content-Type': 'application/json',
//   },
// })
