"use client"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Switch } from "@/components/ui/switch"
import { Label } from "@/components/ui/label"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Settings, Smartphone, Mail, Volume2 } from "lucide-react"
import { useState } from "react"

export function NotificationSettings() {
  const [settings, setSettings] = useState({
    soundAlerts: true,
    pushNotifications: true,
    emailAlerts: false,
    smsAlerts: true,
    criticalOnly: false,
    alertVolume: "high",
    phoneNumber: "+1234567890",
    email: "staff@hospital.com",
  })

  const updateSetting = (key: string, value: boolean | string) => {
    setSettings((prev) => ({ ...prev, [key]: value }))
  }

  const testAlert = () => {
    // Simulate test alert
    alert("🚨 Test Alert: This is how critical alerts will appear!")
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <Settings className="h-5 w-5" />
          Notification Settings
        </CardTitle>
        <CardDescription>Configure how you receive alerts</CardDescription>
      </CardHeader>
      <CardContent className="space-y-6">
        {/* Sound Settings */}
        <div className="space-y-4">
          <h4 className="text-sm font-medium flex items-center gap-2">
            <Volume2 className="h-4 w-4" />
            Sound Alerts
          </h4>
          <div className="space-y-3">
            <div className="flex items-center justify-between">
              <Label htmlFor="sound-alerts" className="text-sm">
                Enable sound alerts
              </Label>
              <Switch
                id="sound-alerts"
                checked={settings.soundAlerts}
                onCheckedChange={(checked) => updateSetting("soundAlerts", checked)}
              />
            </div>
            <div className="space-y-2">
              <Label className="text-sm">Alert Volume</Label>
              <Select value={settings.alertVolume} onValueChange={(value) => updateSetting("alertVolume", value)}>
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="low">Low</SelectItem>
                  <SelectItem value="medium">Medium</SelectItem>
                  <SelectItem value="high">High</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>
        </div>

        {/* Mobile Notifications */}
        <div className="space-y-4">
          <h4 className="text-sm font-medium flex items-center gap-2">
            <Smartphone className="h-4 w-4" />
            Mobile Notifications
          </h4>
          <div className="space-y-3">
            <div className="flex items-center justify-between">
              <Label htmlFor="push-notifications" className="text-sm">
                Push notifications
              </Label>
              <Switch
                id="push-notifications"
                checked={settings.pushNotifications}
                onCheckedChange={(checked) => updateSetting("pushNotifications", checked)}
              />
            </div>
            <div className="flex items-center justify-between">
              <Label htmlFor="sms-alerts" className="text-sm">
                SMS alerts
              </Label>
              <Switch
                id="sms-alerts"
                checked={settings.smsAlerts}
                onCheckedChange={(checked) => updateSetting("smsAlerts", checked)}
              />
            </div>
            {settings.smsAlerts && (
              <div className="space-y-2">
                <Label className="text-sm">Phone Number</Label>
                <Input
                  value={settings.phoneNumber}
                  onChange={(e) => updateSetting("phoneNumber", e.target.value)}
                  placeholder="+1234567890"
                />
              </div>
            )}
          </div>
        </div>

        {/* Email Notifications */}
        <div className="space-y-4">
          <h4 className="text-sm font-medium flex items-center gap-2">
            <Mail className="h-4 w-4" />
            Email Notifications
          </h4>
          <div className="space-y-3">
            <div className="flex items-center justify-between">
              <Label htmlFor="email-alerts" className="text-sm">
                Email alerts
              </Label>
              <Switch
                id="email-alerts"
                checked={settings.emailAlerts}
                onCheckedChange={(checked) => updateSetting("emailAlerts", checked)}
              />
            </div>
            {settings.emailAlerts && (
              <div className="space-y-2">
                <Label className="text-sm">Email Address</Label>
                <Input
                  value={settings.email}
                  onChange={(e) => updateSetting("email", e.target.value)}
                  placeholder="staff@hospital.com"
                />
              </div>
            )}
          </div>
        </div>

        {/* Alert Filtering */}
        <div className="space-y-4">
          <h4 className="text-sm font-medium">Alert Filtering</h4>
          <div className="flex items-center justify-between">
            <Label htmlFor="critical-only" className="text-sm">
              Critical alerts only
            </Label>
            <Switch
              id="critical-only"
              checked={settings.criticalOnly}
              onCheckedChange={(checked) => updateSetting("criticalOnly", checked)}
            />
          </div>
        </div>

        {/* Test Button */}
        <Button onClick={testAlert} className="w-full bg-transparent" variant="outline">
          Test Alert System
        </Button>
      </CardContent>
    </Card>
  )
}
