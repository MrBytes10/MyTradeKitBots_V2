"use client"

import { useStrategies } from "@/hooks/useStrategies"
import { ToggleSwitch } from "@/components/ui/ToggleSwitch"
import { LoadingSpinner } from "@/components/ui/LoadingSpinner"

export function StrategyOverview() {
  const { data: strategies, isLoading } = useStrategies()

  return (
    <div className="bg-white rounded-lg shadow p-6">
      <h3 className="text-lg font-semibold text-gray-900 mb-4">Strategy Status</h3>

      {isLoading ? (
        <LoadingSpinner />
      ) : (
        <div className="space-y-4">
          {strategies?.map((strategy) => (
            <div key={strategy.id} className="flex items-center justify-between p-3 border rounded-lg">
              <div>
                <h4 className="font-medium text-gray-900">{strategy.name}</h4>
                <p className="text-sm text-gray-500">
                  P&L: ${strategy.pnl.toLocaleString()} | Trades: {strategy.totalTrades}
                </p>
              </div>
              <ToggleSwitch
                enabled={strategy.isActive}
                onChange={(enabled) => {
                  // TODO: Replace with real API call to toggle strategy
                  console.log(`Toggle strategy ${strategy.id}:`, enabled)
                }}
              />
            </div>
          ))}
        </div>
      )}
    </div>
  )
}
