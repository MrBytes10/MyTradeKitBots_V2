"use client"

import { useState } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/Button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { ToggleSwitch } from "@/components/ui/ToggleSwitch"
import { Eye, EyeOff } from "lucide-react"

export function ApiSettings() {
  const [settings, setSettings] = useState({
    exchange: "binance",
    apiKey: "••••••••••••••••••••••••••••••••",
    apiSecret: "••••••••••••••••••••••••••••••••",
    testMode: true,
    rateLimitEnabled: true,
    maxRequestsPerMinute: "1200",
  })

  const [showSecrets, setShowSecrets] = useState(false)
  const [apiKeys] = useState([
    { id: "1", name: "Binance Main", exchange: "binance", status: "active" },
    { id: "2", name: "Coinbase Pro", exchange: "coinbase", status: "inactive" },
  ])

  const handleSave = () => {
    // TODO: Replace with real API call to save API settings
    console.log("Saving API settings:", settings)
  }

  const handleTestConnection = () => {
    // TODO: Replace with real API call to test connection
    console.log("Testing API connection")
  }

  return (
    <div className="space-y-6">
      <Card>
        <CardHeader>
          <CardTitle>Exchange Configuration</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div>
            <Label htmlFor="exchange">Primary Exchange</Label>
            <Select value={settings.exchange} onValueChange={(value) => setSettings({ ...settings, exchange: value })}>
              <SelectTrigger>
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="binance">Binance</SelectItem>
                <SelectItem value="coinbase">Coinbase Pro</SelectItem>
                <SelectItem value="kraken">Kraken</SelectItem>
                <SelectItem value="bybit">Bybit</SelectItem>
              </SelectContent>
            </Select>
          </div>

          <div className="flex items-center justify-between">
            <div>
              <Label>Test Mode</Label>
              <p className="text-sm text-gray-500">Use sandbox/testnet for trading</p>
            </div>
            <ToggleSwitch
              enabled={settings.testMode}
              onChange={(enabled) => setSettings({ ...settings, testMode: enabled })}
            />
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>API Credentials</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div>
            <Label htmlFor="apiKey">API Key</Label>
            <div className="flex space-x-2">
              <Input
                id="apiKey"
                type={showSecrets ? "text" : "password"}
                value={settings.apiKey}
                onChange={(e) => setSettings({ ...settings, apiKey: e.target.value })}
              />
              <Button variant="outline" size="sm" onClick={() => setShowSecrets(!showSecrets)}>
                {showSecrets ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
              </Button>
            </div>
          </div>

          <div>
            <Label htmlFor="apiSecret">API Secret</Label>
            <div className="flex space-x-2">
              <Input
                id="apiSecret"
                type={showSecrets ? "text" : "password"}
                value={settings.apiSecret}
                onChange={(e) => setSettings({ ...settings, apiSecret: e.target.value })}
              />
              <Button variant="outline" size="sm" onClick={() => setShowSecrets(!showSecrets)}>
                {showSecrets ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
              </Button>
            </div>
          </div>

          <Button onClick={handleTestConnection} variant="outline">
            Test Connection
          </Button>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Rate Limiting</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="flex items-center justify-between">
            <div>
              <Label>Enable Rate Limiting</Label>
              <p className="text-sm text-gray-500">Prevent API rate limit violations</p>
            </div>
            <ToggleSwitch
              enabled={settings.rateLimitEnabled}
              onChange={(enabled) => setSettings({ ...settings, rateLimitEnabled: enabled })}
            />
          </div>

          {settings.rateLimitEnabled && (
            <div>
              <Label htmlFor="maxRequestsPerMinute">Max Requests Per Minute</Label>
              <Input
                id="maxRequestsPerMinute"
                type="number"
                value={settings.maxRequestsPerMinute}
                onChange={(e) => setSettings({ ...settings, maxRequestsPerMinute: e.target.value })}
              />
            </div>
          )}
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Saved API Keys</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-3">
            {apiKeys.map((key) => (
              <div key={key.id} className="flex items-center justify-between p-3 border rounded-lg">
                <div>
                  <h4 className="font-medium">{key.name}</h4>
                  <p className="text-sm text-gray-500 capitalize">
                    {key.exchange} • {key.status}
                  </p>
                </div>
                <div className="flex space-x-2">
                  <Button variant="outline" size="sm">
                    Edit
                  </Button>
                  <Button variant="outline" size="sm">
                    Delete
                  </Button>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      <Button onClick={handleSave}>Save API Settings</Button>
    </div>
  )
}
