"use client"

import type { Strategy } from "@/types/strategy"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/Button"
import { ToggleSwitch } from "@/components/ui/ToggleSwitch"
import { Play, Pause, Square } from "lucide-react"

interface TradingControlsProps {
  isTradingEnabled: boolean
  onToggleTrading: (enabled: boolean) => void
  strategies: Strategy[]
}

export function TradingControls({ isTradingEnabled, onToggleTrading, strategies }: TradingControlsProps) {
  const handleEmergencyStop = () => {
    // TODO: Replace with real API call to emergency stop all trading
    console.log("Emergency stop triggered")
    onToggleTrading(false)
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle>Trading Controls</CardTitle>
      </CardHeader>
      <CardContent className="space-y-6">
        {/* Master Trading Toggle */}
        <div className="flex items-center justify-between p-4 border rounded-lg">
          <div>
            <h3 className="font-medium">Master Trading</h3>
            <p className="text-sm text-gray-500">Enable/disable all automated trading</p>
          </div>
          <ToggleSwitch enabled={isTradingEnabled} onChange={onToggleTrading} />
        </div>

        {/* Quick Actions */}
        <div className="space-y-3">
          <h3 className="font-medium">Quick Actions</h3>
          <div className="grid grid-cols-1 gap-2">
            <Button
              variant={isTradingEnabled ? "secondary" : "primary"}
              onClick={() => onToggleTrading(!isTradingEnabled)}
              className="flex items-center gap-2"
            >
              {isTradingEnabled ? <Pause className="w-4 h-4" /> : <Play className="w-4 h-4" />}
              {isTradingEnabled ? "Pause Trading" : "Start Trading"}
            </Button>

            <Button
              variant="outline"
              onClick={handleEmergencyStop}
              className="flex items-center gap-2 text-red-600 border-red-200 hover:bg-red-50 bg-transparent"
            >
              <Square className="w-4 h-4" />
              Emergency Stop
            </Button>
          </div>
        </div>

        {/* Active Strategies */}
        <div className="space-y-3">
          <h3 className="font-medium">Active Strategies</h3>
          <div className="space-y-2">
            {strategies
              .filter((s) => s.isActive)
              .map((strategy) => (
                <div key={strategy.id} className="flex items-center justify-between p-2 bg-green-50 rounded">
                  <span className="text-sm font-medium">{strategy.name}</span>
                  <span className="text-xs text-green-600">Running</span>
                </div>
              ))}
            {strategies.filter((s) => s.isActive).length === 0 && (
              <p className="text-sm text-gray-500">No active strategies</p>
            )}
          </div>
        </div>
      </CardContent>
    </Card>
  )
}
