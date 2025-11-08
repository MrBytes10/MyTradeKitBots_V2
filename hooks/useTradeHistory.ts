"use client"

import { useQuery } from "@tanstack/react-query"
import { mockApiCall } from "@/lib/mockApi"
import type { Trade, TradeFilters } from "@/types/trades"

export function useTradeHistory(filters: TradeFilters) {
  return useQuery({
    queryKey: ["trade-history", filters],
    queryFn: async (): Promise<Trade[]> => {
      // TODO: Replace with real API call to /api/trades/history
      const allTrades: Trade[] = [
        {
          id: "1",
          asset: "BTC/USDT",
          direction: "LONG",
          entryPrice: 42000.0,
          exitPrice: 43500.0,
          takeProfit: 44000.0,
          stopLoss: 41000.0,
          pnl: 1500.0,
          strategy: "RSI Scalper",
          timestamp: new Date(Date.now() - 86400000).toISOString(),
          status: "CLOSED",
        },
        {
          id: "2",
          asset: "ETH/USDT",
          direction: "SHORT",
          entryPrice: 2700.0,
          exitPrice: 2650.0,
          takeProfit: 2600.0,
          stopLoss: 2800.0,
          pnl: 250.0,
          strategy: "MA Crossover",
          timestamp: new Date(Date.now() - 172800000).toISOString(),
          status: "CLOSED",
        },
        // Add more mock trades...
      ]

      // Apply filters (mock filtering logic)
      let filteredTrades = allTrades

      if (filters.strategy) {
        filteredTrades = filteredTrades.filter((trade) => trade.strategy === filters.strategy)
      }
      if (filters.asset) {
        filteredTrades = filteredTrades.filter((trade) => trade.asset === filters.asset)
      }
      if (filters.dateFrom) {
        filteredTrades = filteredTrades.filter((trade) => new Date(trade.timestamp) >= new Date(filters.dateFrom))
      }
      if (filters.dateTo) {
        filteredTrades = filteredTrades.filter((trade) => new Date(trade.timestamp) <= new Date(filters.dateTo))
      }

      return mockApiCall("/api/trades/history", filteredTrades)
    },
  })
}
