"use client"

import type { TradeFilters as TradeFiltersType } from "@/types/trades"
import { Button } from "@/components/ui/Button"

interface TradeFiltersProps {
  filters: TradeFiltersType
  onFiltersChange: (filters: TradeFiltersType) => void
}

export function TradeFilters({ filters, onFiltersChange }: TradeFiltersProps) {
  const handleFilterChange = (key: keyof TradeFiltersType, value: string) => {
    onFiltersChange({ ...filters, [key]: value })
  }

  const clearFilters = () => {
    onFiltersChange({
      strategy: "",
      asset: "",
      dateFrom: "",
      dateTo: "",
    })
  }

  return (
    <div className="bg-white rounded-lg shadow p-6">
      <h3 className="text-lg font-semibold text-gray-900 mb-4">Filters</h3>

      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">Strategy</label>
          <select
            value={filters.strategy}
            onChange={(e) => handleFilterChange("strategy", e.target.value)}
            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
          >
            <option value="">All Strategies</option>
            <option value="RSI Scalper">RSI Scalper</option>
            <option value="MA Crossover">MA Crossover</option>
            <option value="Breakout Hunter">Breakout Hunter</option>
          </select>
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">Asset</label>
          <select
            value={filters.asset}
            onChange={(e) => handleFilterChange("asset", e.target.value)}
            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
          >
            <option value="">All Assets</option>
            <option value="BTC/USDT">BTC/USDT</option>
            <option value="ETH/USDT">ETH/USDT</option>
            <option value="ADA/USDT">ADA/USDT</option>
          </select>
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">From Date</label>
          <input
            type="date"
            value={filters.dateFrom}
            onChange={(e) => handleFilterChange("dateFrom", e.target.value)}
            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">To Date</label>
          <input
            type="date"
            value={filters.dateTo}
            onChange={(e) => handleFilterChange("dateTo", e.target.value)}
            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
        </div>
      </div>

      <div className="mt-4 flex justify-end">
        <Button variant="outline" onClick={clearFilters}>
          Clear Filters
        </Button>
      </div>
    </div>
  )
}
