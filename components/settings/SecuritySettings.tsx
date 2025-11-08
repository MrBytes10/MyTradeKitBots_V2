"use client"

import { useState } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/Button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { ToggleSwitch } from "@/components/ui/ToggleSwitch"

export function SecuritySettings() {
  const [settings, setSettings] = useState({
    twoFactorAuth: false,
    sessionTimeout: "30",
    ipWhitelist: "",
    requirePasswordForTrades: true,
    loginNotifications: true,
  })

  const [passwordForm, setPasswordForm] = useState({
    currentPassword: "",
    newPassword: "",
    confirmPassword: "",
  })

  const handleSave = () => {
    // TODO: Replace with real API call to save security settings
    console.log("Saving security settings:", settings)
  }

  const handlePasswordChange = () => {
    // TODO: Replace with real API call to change password
    console.log("Changing password")
  }

  return (
    <div className="space-y-6">
      <Card>
        <CardHeader>
          <CardTitle>Authentication</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="flex items-center justify-between">
            <div>
              <Label>Two-Factor Authentication</Label>
              <p className="text-sm text-gray-500">Add extra security to your account</p>
            </div>
            <ToggleSwitch
              enabled={settings.twoFactorAuth}
              onChange={(enabled) => setSettings({ ...settings, twoFactorAuth: enabled })}
            />
          </div>

          <div>
            <Label htmlFor="sessionTimeout">Session Timeout (minutes)</Label>
            <Input
              id="sessionTimeout"
              type="number"
              value={settings.sessionTimeout}
              onChange={(e) => setSettings({ ...settings, sessionTimeout: e.target.value })}
            />
          </div>

          <div className="flex items-center justify-between">
            <div>
              <Label>Login Notifications</Label>
              <p className="text-sm text-gray-500">Get notified of new logins</p>
            </div>
            <ToggleSwitch
              enabled={settings.loginNotifications}
              onChange={(enabled) => setSettings({ ...settings, loginNotifications: enabled })}
            />
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Trading Security</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="flex items-center justify-between">
            <div>
              <Label>Require Password for Trades</Label>
              <p className="text-sm text-gray-500">Require password confirmation for manual trades</p>
            </div>
            <ToggleSwitch
              enabled={settings.requirePasswordForTrades}
              onChange={(enabled) => setSettings({ ...settings, requirePasswordForTrades: enabled })}
            />
          </div>

          <div>
            <Label htmlFor="ipWhitelist">IP Whitelist</Label>
            <Input
              id="ipWhitelist"
              placeholder="192.168.1.1, 10.0.0.1 (comma separated)"
              value={settings.ipWhitelist}
              onChange={(e) => setSettings({ ...settings, ipWhitelist: e.target.value })}
            />
            <p className="text-sm text-gray-500 mt-1">Leave empty to allow all IPs</p>
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Change Password</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div>
            <Label htmlFor="currentPassword">Current Password</Label>
            <Input
              id="currentPassword"
              type="password"
              value={passwordForm.currentPassword}
              onChange={(e) => setPasswordForm({ ...passwordForm, currentPassword: e.target.value })}
            />
          </div>

          <div>
            <Label htmlFor="newPassword">New Password</Label>
            <Input
              id="newPassword"
              type="password"
              value={passwordForm.newPassword}
              onChange={(e) => setPasswordForm({ ...passwordForm, newPassword: e.target.value })}
            />
          </div>

          <div>
            <Label htmlFor="confirmPassword">Confirm New Password</Label>
            <Input
              id="confirmPassword"
              type="password"
              value={passwordForm.confirmPassword}
              onChange={(e) => setPasswordForm({ ...passwordForm, confirmPassword: e.target.value })}
            />
          </div>

          <Button onClick={handlePasswordChange} variant="outline">
            Change Password
          </Button>
        </CardContent>
      </Card>

      <Button onClick={handleSave}>Save Security Settings</Button>
    </div>
  )
}
