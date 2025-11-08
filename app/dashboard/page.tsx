"use client"

import { SummaryPanel } from "@/components/dashboard/SummaryPanel"
import { LiveTrades } from "@/components/dashboard/LiveTrades"
import { StrategyOverview } from "@/components/dashboard/StrategyOverview"
import { useDashboardData } from "@/hooks/useDashboardData"
import { LoadingSpinner } from "@/components/ui/LoadingSpinner"
import { ErrorMessage } from "@/components/ui/ErrorMessage"

export default function DashboardPage() {
  const { data: summary, isLoading, error } = useDashboardData()

  if (isLoading) return <LoadingSpinner />
  if (error) return <ErrorMessage message="Failed to load dashboard data" />

  return (
    <div className="p-6 space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-3xl font-bold text-gray-900">Trading Dashboard</h1>
        <div className="text-sm text-gray-500">Last updated: {new Date().toLocaleTimeString()}</div>
      </div>

      <SummaryPanel data={summary} />

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <LiveTrades />
        <StrategyOverview />
      </div>
    </div>
  )
}
