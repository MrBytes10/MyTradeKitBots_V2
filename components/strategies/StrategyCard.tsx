"use client"

import type { Strategy } from "@/types/strategy"
import { ToggleSwitch } from "@/components/ui/ToggleSwitch"
import { Button } from "@/components/ui/Button"
import { Edit, TrendingUp, TrendingDown } from "lucide-react"

interface StrategyCardProps {
  strategy: Strategy
}

export function StrategyCard({ strategy }: StrategyCardProps) {
  const handleToggle = (enabled: boolean) => {
    // TODO: Replace with real API call to /api/strategies/toggle
    console.log(`Toggle strategy ${strategy.id}:`, enabled)
  }

  const handleEdit = () => {
    // TODO: Replace with real API call to update strategy
    console.log(`Edit strategy ${strategy.id}`)
  }

  return (
    <div className="bg-white rounded-lg shadow-md p-6 hover:shadow-lg transition-shadow">
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-lg font-semibold text-gray-900">{strategy.name}</h3>
        <ToggleSwitch enabled={strategy.isActive} onChange={handleToggle} />
      </div>

      <div className="space-y-3 mb-4">
        <div className="flex justify-between text-sm">
          <span className="text-gray-600">Asset:</span>
          <span className="font-medium">{strategy.asset}</span>
        </div>
        <div className="flex justify-between text-sm">
          <span className="text-gray-600">Take Profit:</span>
          <span className="font-medium">{strategy.takeProfit}%</span>
        </div>
        <div className="flex justify-between text-sm">
          <span className="text-gray-600">Stop Loss:</span>
          <span className="font-medium">{strategy.stopLoss}%</span>
        </div>
        <div className="flex justify-between text-sm">
          <span className="text-gray-600">P&L:</span>
          <span className={`font-medium flex items-center ${strategy.pnl >= 0 ? "text-green-600" : "text-red-600"}`}>
            {strategy.pnl >= 0 ? <TrendingUp className="w-4 h-4 mr-1" /> : <TrendingDown className="w-4 h-4 mr-1" />}$
            {strategy.pnl.toLocaleString()}
          </span>
        </div>
      </div>

      <div className="flex items-center justify-between pt-4 border-t">
        <div className="text-sm text-gray-500">{strategy.totalTrades} trades</div>
        <Button variant="outline" size="sm" onClick={handleEdit}>
          <Edit className="w-4 h-4 mr-2" />
          Edit
        </Button>
      </div>
    </div>
  )
}
