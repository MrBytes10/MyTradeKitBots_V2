"use client"

import { useLiveTrades } from "@/hooks/useLiveTrades"
import { TradeCard } from "@/components/trades/TradeCard"
import { LoadingSpinner } from "@/components/ui/LoadingSpinner"

export function LiveTrades() {
  const { data: trades, isLoading } = useLiveTrades()

  return (
    <div className="bg-white rounded-lg shadow p-6">
      <h3 className="text-lg font-semibold text-gray-900 mb-4">Live Trades</h3>

      {isLoading ? (
        <LoadingSpinner />
      ) : (
        <div className="space-y-4">
          {trades?.slice(0, 5).map((trade) => (
            <TradeCard key={trade.id} trade={trade} compact />
          ))}
          {(!trades || trades.length === 0) && <p className="text-gray-500 text-center py-8">No active trades</p>}
        </div>
      )}
    </div>
  )
}
