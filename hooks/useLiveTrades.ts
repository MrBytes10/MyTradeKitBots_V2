"use client"

import { useQuery } from "@tanstack/react-query"
import { mockApiCall } from "@/lib/mockApi"
import type { Trade } from "@/types/trades"

export function useLiveTrades() {
  return useQuery({
    queryKey: ["live-trades"],
    queryFn: async (): Promise<Trade[]> => {
      // TODO: Replace with real API call to /api/trades/live
      return mockApiCall("/api/trades/live", [
        {
          id: "1",
          asset: "BTC/USDT",
          direction: "LONG",
          entryPrice: 43250.0,
          exitPrice: null,
          takeProfit: 44500.0,
          stopLoss: 42000.0,
          pnl: 125.5,
          strategy: "RSI Scalper",
          timestamp: new Date().toISOString(),
          status: "OPEN",
        },
        {
          id: "2",
          asset: "ETH/USDT",
          direction: "SHORT",
          entryPrice: 2650.0,
          exitPrice: null,
          takeProfit: 2550.0,
          stopLoss: 2750.0,
          pnl: -45.25,
          strategy: "MA Crossover",
          timestamp: new Date(Date.now() - 300000).toISOString(),
          status: "OPEN",
        },
      ])
    },
    refetchInterval: 5000, // Refetch every 5 seconds for live data
  })
}
