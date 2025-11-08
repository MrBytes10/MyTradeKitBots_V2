"use client"

import { useQuery } from "@tanstack/react-query"
import { mockApiCall } from "@/lib/mockApi"
import type { Strategy } from "@/types/strategy"

export function useStrategies() {
  return useQuery({
    queryKey: ["strategies"],
    queryFn: async (): Promise<Strategy[]> => {
      // TODO: Replace with real API call to /api/strategies
      return mockApiCall("/api/strategies", [
        {
          id: "1",
          name: "RSI Scalper",
          asset: "BTC/USDT",
          isActive: true,
          takeProfit: 2.5,
          stopLoss: 1.5,
          pnl: 2450.75,
          totalTrades: 45,
          winRate: 72.5,
        },
        {
          id: "2",
          name: "MA Crossover",
          asset: "ETH/USDT",
          isActive: false,
          takeProfit: 3.0,
          stopLoss: 2.0,
          pnl: -320.25,
          totalTrades: 28,
          winRate: 64.3,
        },
        {
          id: "3",
          name: "Breakout Hunter",
          asset: "ADA/USDT",
          isActive: true,
          takeProfit: 4.0,
          stopLoss: 2.5,
          pnl: 1250.0,
          totalTrades: 32,
          winRate: 68.8,
        },
      ])
    },
  })
}
