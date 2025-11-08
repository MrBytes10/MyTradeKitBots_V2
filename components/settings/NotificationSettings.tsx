"use client"

import { useState } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/Button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { ToggleSwitch } from "@/components/ui/ToggleSwitch"

export function NotificationSettings() {
  const [settings, setSettings] = useState({
    emailNotifications: true,
    pushNotifications: false,
    tradeAlerts: true,
    profitLossAlerts: true,
    systemAlerts: true,
    emailAddress: "user@example.com",
    webhookUrl: "",
    discordWebhook: "",
  })

  const handleSave = () => {
    // TODO: Replace with real API call to save notification settings
    console.log("Saving notification settings:", settings)
  }

  return (
    <div className="space-y-6">
      <Card>
        <CardHeader>
          <CardTitle>Notification Channels</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="flex items-center justify-between">
            <div>
              <Label>Email Notifications</Label>
              <p className="text-sm text-gray-500">Receive alerts via email</p>
            </div>
            <ToggleSwitch
              enabled={settings.emailNotifications}
              onChange={(enabled) => setSettings({ ...settings, emailNotifications: enabled })}
            />
          </div>

          {settings.emailNotifications && (
            <div>
              <Label htmlFor="emailAddress">Email Address</Label>
              <Input
                id="emailAddress"
                type="email"
                value={settings.emailAddress}
                onChange={(e) => setSettings({ ...settings, emailAddress: e.target.value })}
              />
            </div>
          )}

          <div className="flex items-center justify-between">
            <div>
              <Label>Push Notifications</Label>
              <p className="text-sm text-gray-500">Browser push notifications</p>
            </div>
            <ToggleSwitch
              enabled={settings.pushNotifications}
              onChange={(enabled) => setSettings({ ...settings, pushNotifications: enabled })}
            />
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Alert Types</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="flex items-center justify-between">
            <div>
              <Label>Trade Execution Alerts</Label>
              <p className="text-sm text-gray-500">Notify when trades are opened/closed</p>
            </div>
            <ToggleSwitch
              enabled={settings.tradeAlerts}
              onChange={(enabled) => setSettings({ ...settings, tradeAlerts: enabled })}
            />
          </div>

          <div className="flex items-center justify-between">
            <div>
              <Label>Profit/Loss Alerts</Label>
              <p className="text-sm text-gray-500">Notify on significant P&L changes</p>
            </div>
            <ToggleSwitch
              enabled={settings.profitLossAlerts}
              onChange={(enabled) => setSettings({ ...settings, profitLossAlerts: enabled })}
            />
          </div>

          <div className="flex items-center justify-between">
            <div>
              <Label>System Alerts</Label>
              <p className="text-sm text-gray-500">Notify on system errors or issues</p>
            </div>
            <ToggleSwitch
              enabled={settings.systemAlerts}
              onChange={(enabled) => setSettings({ ...settings, systemAlerts: enabled })}
            />
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Webhook Integration</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div>
            <Label htmlFor="webhookUrl">Webhook URL</Label>
            <Input
              id="webhookUrl"
              type="url"
              placeholder="https://your-webhook-url.com"
              value={settings.webhookUrl}
              onChange={(e) => setSettings({ ...settings, webhookUrl: e.target.value })}
            />
          </div>

          <div>
            <Label htmlFor="discordWebhook">Discord Webhook</Label>
            <Input
              id="discordWebhook"
              type="url"
              placeholder="https://discord.com/api/webhooks/..."
              value={settings.discordWebhook}
              onChange={(e) => setSettings({ ...settings, discordWebhook: e.target.value })}
            />
          </div>
        </CardContent>
      </Card>

      <Button onClick={handleSave}>Save Settings</Button>
    </div>
  )
}
