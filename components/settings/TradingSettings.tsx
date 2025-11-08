"use client"

import { useState } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/Button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { ToggleSwitch } from "@/components/ui/ToggleSwitch"

export function TradingSettings() {
  const [settings, setSettings] = useState({
    maxPositions: "10",
    maxRiskPerTrade: "2",
    defaultTakeProfit: "3",
    defaultStopLoss: "1.5",
    enableSlippage: true,
    maxSlippage: "0.5",
    enableTrailingStop: false,
    trailingStopDistance: "1",
  })

  const handleSave = () => {
    // TODO: Replace with real API call to save trading settings
    console.log("Saving trading settings:", settings)
  }

  return (
    <div className="space-y-6">
      <Card>
        <CardHeader>
          <CardTitle>Risk Management</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="grid grid-cols-2 gap-4">
            <div>
              <Label htmlFor="maxPositions">Max Concurrent Positions</Label>
              <Input
                id="maxPositions"
                type="number"
                value={settings.maxPositions}
                onChange={(e) => setSettings({ ...settings, maxPositions: e.target.value })}
              />
            </div>

            <div>
              <Label htmlFor="maxRiskPerTrade">Max Risk Per Trade (%)</Label>
              <Input
                id="maxRiskPerTrade"
                type="number"
                step="0.1"
                value={settings.maxRiskPerTrade}
                onChange={(e) => setSettings({ ...settings, maxRiskPerTrade: e.target.value })}
              />
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <Label htmlFor="defaultTakeProfit">Default Take Profit (%)</Label>
              <Input
                id="defaultTakeProfit"
                type="number"
                step="0.1"
                value={settings.defaultTakeProfit}
                onChange={(e) => setSettings({ ...settings, defaultTakeProfit: e.target.value })}
              />
            </div>

            <div>
              <Label htmlFor="defaultStopLoss">Default Stop Loss (%)</Label>
              <Input
                id="defaultStopLoss"
                type="number"
                step="0.1"
                value={settings.defaultStopLoss}
                onChange={(e) => setSettings({ ...settings, defaultStopLoss: e.target.value })}
              />
            </div>
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Order Execution</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="flex items-center justify-between">
            <div>
              <Label>Enable Slippage Protection</Label>
              <p className="text-sm text-gray-500">Protect against excessive slippage</p>
            </div>
            <ToggleSwitch
              enabled={settings.enableSlippage}
              onChange={(enabled) => setSettings({ ...settings, enableSlippage: enabled })}
            />
          </div>

          {settings.enableSlippage && (
            <div>
              <Label htmlFor="maxSlippage">Max Slippage (%)</Label>
              <Input
                id="maxSlippage"
                type="number"
                step="0.1"
                value={settings.maxSlippage}
                onChange={(e) => setSettings({ ...settings, maxSlippage: e.target.value })}
              />
            </div>
          )}

          <div className="flex items-center justify-between">
            <div>
              <Label>Enable Trailing Stop</Label>
              <p className="text-sm text-gray-500">Automatically adjust stop loss</p>
            </div>
            <ToggleSwitch
              enabled={settings.enableTrailingStop}
              onChange={(enabled) => setSettings({ ...settings, enableTrailingStop: enabled })}
            />
          </div>

          {settings.enableTrailingStop && (
            <div>
              <Label htmlFor="trailingStopDistance">Trailing Stop Distance (%)</Label>
              <Input
                id="trailingStopDistance"
                type="number"
                step="0.1"
                value={settings.trailingStopDistance}
                onChange={(e) => setSettings({ ...settings, trailingStopDistance: e.target.value })}
              />
            </div>
          )}
        </CardContent>
      </Card>

      <Button onClick={handleSave}>Save Settings</Button>
    </div>
  )
}
