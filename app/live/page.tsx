"use client"

import { useState } from "react"
import { TradeForm } from "@/components/live/TradeForm"
import { ActivePositions } from "@/components/live/ActivePositions"
import { TradingControls } from "@/components/live/TradingControls"
import { MarketData } from "@/components/live/MarketData"
import { useLiveTrades } from "@/hooks/useLiveTrades"
import { useStrategies } from "@/hooks/useStrategies"
import { LoadingSpinner } from "@/components/ui/LoadingSpinner"
import { ErrorMessage } from "@/components/ui/ErrorMessage"

export default function LiveTradingPage() {
  const [isTradingEnabled, setIsTradingEnabled] = useState(true)
  const { data: trades, isLoading: tradesLoading, error: tradesError } = useLiveTrades()
  const { data: strategies, isLoading: strategiesLoading } = useStrategies()

  if (tradesLoading || strategiesLoading) return <LoadingSpinner />
  if (tradesError) return <ErrorMessage message="Failed to load live trading data" />

  return (
    <div className="p-6 space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-3xl font-bold text-gray-900">Live Trading</h1>
        <div className="flex items-center space-x-4">
          <div className="flex items-center space-x-2">
            <div className={`w-3 h-3 rounded-full ${isTradingEnabled ? "bg-green-500" : "bg-red-500"}`}></div>
            <span className="text-sm text-gray-600">{isTradingEnabled ? "Trading Active" : "Trading Paused"}</span>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Trading Controls */}
        <div className="lg:col-span-1">
          <TradingControls
            isTradingEnabled={isTradingEnabled}
            onToggleTrading={setIsTradingEnabled}
            strategies={strategies || []}
          />
        </div>

        {/* Market Data */}
        <div className="lg:col-span-2">
          <MarketData />
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Manual Trade Form */}
        <TradeForm />

        {/* Active Positions */}
        <ActivePositions trades={trades || []} />
      </div>
    </div>
  )
}
