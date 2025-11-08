"use client"

import { TradeHistoryTable } from "@/components/trades/TradeHistoryTable"
import { TradeFilters } from "@/components/trades/TradeFilters"
import { useTradeHistory } from "@/hooks/useTradeHistory"
import { LoadingSpinner } from "@/components/ui/LoadingSpinner"
import { ErrorMessage } from "@/components/ui/ErrorMessage"
import { useState } from "react"
import type { TradeFilters as TradeFiltersType } from "@/types/trades"

export default function TradeHistoryPage() {
  const [filters, setFilters] = useState<TradeFiltersType>({
    strategy: "",
    asset: "",
    dateFrom: "",
    dateTo: "",
  })

  const { data: trades, isLoading, error } = useTradeHistory(filters)

  if (isLoading) return <LoadingSpinner />
  if (error) return <ErrorMessage message="Failed to load trade history" />

  return (
    <div className="p-6 space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-3xl font-bold text-gray-900">Trade History</h1>
        <div className="text-sm text-gray-500">Total trades: {trades?.length || 0}</div>
      </div>

      <TradeFilters filters={filters} onFiltersChange={setFilters} />
      <TradeHistoryTable trades={trades || []} />
    </div>
  )
}
