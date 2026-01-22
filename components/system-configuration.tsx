"use client"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Label } from "@/components/ui/label"
import { Input } from "@/components/ui/input"
import { Switch } from "@/components/ui/switch"
import { Button } from "@/components/ui/button"
import { Separator } from "@/components/ui/separator"
import { Cog, Wifi, Database, Clock } from "lucide-react"
import { useState } from "react"
import { useToast } from "@/hooks/use-toast"

export function SystemConfiguration() {
  const { toast } = useToast()
  const [config, setConfig] = useState({
    dataUpdateInterval: 5,
    offlineMode: true,
    autoBackup: true,
    backupInterval: 24,
    sensorTimeout: 30,
    alertRetryAttempts: 3,
    logRetentionDays: 90,
    maintenanceMode: false,
  })

  const updateConfig = (key: string, value: boolean | number) => {
    setConfig((prev) => ({ ...prev, [key]: value }))
  }

  const saveConfiguration = () => {
    toast({
      title: "Configuration Saved",
      description: "System configuration has been updated successfully.",
    })
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <Cog className="h-5 w-5" />
          System Configuration
        </CardTitle>
        <CardDescription>Configure system behavior and performance settings</CardDescription>
      </CardHeader>
      <CardContent className="space-y-6">
        {/* Data Settings */}
        <div className="space-y-4">
          <h4 className="text-sm font-medium flex items-center gap-2">
            <Database className="h-4 w-4" />
            Data Management
          </h4>
          <div className="space-y-3">
            <div className="flex items-center justify-between">
              <Label className="text-sm">Data update interval (seconds)</Label>
              <Input
                type="number"
                value={config.dataUpdateInterval}
                onChange={(e) => updateConfig("dataUpdateInterval", Number(e.target.value))}
                className="w-20"
                min="1"
                max="60"
              />
            </div>
            <div className="flex items-center justify-between">
              <Label className="text-sm">Sensor timeout (seconds)</Label>
              <Input
                type="number"
                value={config.sensorTimeout}
                onChange={(e) => updateConfig("sensorTimeout", Number(e.target.value))}
                className="w-20"
                min="10"
                max="300"
              />
            </div>
            <div className="flex items-center justify-between">
              <Label className="text-sm">Log retention (days)</Label>
              <Input
                type="number"
                value={config.logRetentionDays}
                onChange={(e) => updateConfig("logRetentionDays", Number(e.target.value))}
                className="w-20"
                min="7"
                max="365"
              />
            </div>
          </div>
        </div>

        <Separator />

        {/* Network Settings */}
        <div className="space-y-4">
          <h4 className="text-sm font-medium flex items-center gap-2">
            <Wifi className="h-4 w-4" />
            Network & Connectivity
          </h4>
          <div className="space-y-3">
            <div className="flex items-center justify-between">
              <div className="space-y-1">
                <Label className="text-sm">Offline mode support</Label>
                <p className="text-xs text-muted-foreground">Allow basic alerts when internet fails</p>
              </div>
              <Switch
                checked={config.offlineMode}
                onCheckedChange={(checked) => updateConfig("offlineMode", checked)}
              />
            </div>
            <div className="flex items-center justify-between">
              <Label className="text-sm">Alert retry attempts</Label>
              <Input
                type="number"
                value={config.alertRetryAttempts}
                onChange={(e) => updateConfig("alertRetryAttempts", Number(e.target.value))}
                className="w-20"
                min="1"
                max="10"
              />
            </div>
          </div>
        </div>

        <Separator />

        {/* Backup Settings */}
        <div className="space-y-4">
          <h4 className="text-sm font-medium flex items-center gap-2">
            <Clock className="h-4 w-4" />
            Backup & Maintenance
          </h4>
          <div className="space-y-3">
            <div className="flex items-center justify-between">
              <div className="space-y-1">
                <Label className="text-sm">Automatic backup</Label>
                <p className="text-xs text-muted-foreground">Automatically backup system data</p>
              </div>
              <Switch checked={config.autoBackup} onCheckedChange={(checked) => updateConfig("autoBackup", checked)} />
            </div>
            {config.autoBackup && (
              <div className="flex items-center justify-between">
                <Label className="text-sm">Backup interval (hours)</Label>
                <Input
                  type="number"
                  value={config.backupInterval}
                  onChange={(e) => updateConfig("backupInterval", Number(e.target.value))}
                  className="w-20"
                  min="1"
                  max="168"
                />
              </div>
            )}
            <div className="flex items-center justify-between">
              <div className="space-y-1">
                <Label className="text-sm">Maintenance mode</Label>
                <p className="text-xs text-muted-foreground">Disable alerts during maintenance</p>
              </div>
              <Switch
                checked={config.maintenanceMode}
                onCheckedChange={(checked) => updateConfig("maintenanceMode", checked)}
              />
            </div>
          </div>
        </div>

        <Button onClick={saveConfiguration} className="w-full">
          Save Configuration
        </Button>
      </CardContent>
    </Card>
  )
}
