"use client"

import { useQuery } from "@tanstack/react-query"
import { mockApiCall } from "@/lib/mockApi"
import type { DashboardSummary } from "@/types/dashboard"

export function useDashboardData() {
  return useQuery({
    queryKey: ["dashboard-summary"],
    queryFn: async (): Promise<DashboardSummary> => {
      // TODO: Replace with real API call to /api/dashboard/summary
      return mockApiCall("/api/dashboard/summary", {
        totalPnL: 15420.5,
        pnlChange: 12.5,
        activeTrades: 8,
        activeTradesChange: -2,
        totalTrades: 156,
        totalTradesChange: 8,
        winRate: 68.5,
        winRateChange: 3.2,
      })
    },
    refetchInterval: 30000, // Refetch every 30 seconds
  })
}
