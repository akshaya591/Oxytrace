"use client"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { AlertTriangle, Bell, CheckCircle, XCircle } from "lucide-react"
import { useState } from "react"

interface Alert {
  id: string
  type: "critical" | "warning" | "info"
  message: string
  timestamp: Date
  acknowledged: boolean
}

export function AlertsPanel() {
  const [alerts, setAlerts] = useState<Alert[]>([
    {
      id: "1",
      type: "warning",
      message: "Cylinder weight below 60% - Schedule replacement",
      timestamp: new Date(Date.now() - 5 * 60 * 1000),
      acknowledged: false,
    },
    {
      id: "2",
      type: "critical",
      message: "Gas leak detected in Ward B - Immediate attention required",
      timestamp: new Date(Date.now() - 15 * 60 * 1000),
      acknowledged: false,
    },
    {
      id: "3",
      type: "info",
      message: "Routine maintenance completed for Unit 3",
      timestamp: new Date(Date.now() - 30 * 60 * 1000),
      acknowledged: true,
    },
  ])

  const acknowledgeAlert = (id: string) => {
    setAlerts((prev) => prev.map((alert) => (alert.id === id ? { ...alert, acknowledged: true } : alert)))
  }

  const getAlertIcon = (type: Alert["type"]) => {
    switch (type) {
      case "critical":
        return <XCircle className="h-4 w-4 text-chart-3" />
      case "warning":
        return <AlertTriangle className="h-4 w-4 text-chart-1" />
      case "info":
        return <CheckCircle className="h-4 w-4 text-chart-2" />
    }
  }

  const getAlertBadge = (type: Alert["type"]) => {
    switch (type) {
      case "critical":
        return <Badge className="bg-chart-3 text-white">Critical</Badge>
      case "warning":
        return <Badge className="bg-chart-1 text-black">Warning</Badge>
      case "info":
        return <Badge className="bg-chart-2 text-white">Info</Badge>
    }
  }

  const formatTime = (date: Date) => {
    const now = new Date()
    const diff = now.getTime() - date.getTime()
    const minutes = Math.floor(diff / 60000)

    if (minutes < 1) return "Just now"
    if (minutes < 60) return `${minutes}m ago`
    const hours = Math.floor(minutes / 60)
    if (hours < 24) return `${hours}h ago`
    return date.toLocaleDateString()
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <Bell className="h-5 w-5" />
          Active Alerts
        </CardTitle>
        <CardDescription>Recent system alerts and notifications</CardDescription>
      </CardHeader>
      <CardContent>
        <div className="space-y-4">
          {alerts.map((alert) => (
            <div key={alert.id} className={`p-3 rounded-lg border ${alert.acknowledged ? "bg-muted/50" : "bg-card"}`}>
              <div className="flex items-start justify-between gap-3">
                <div className="flex items-start gap-3 flex-1">
                  {getAlertIcon(alert.type)}
                  <div className="flex-1 space-y-1">
                    <p className={`text-sm ${alert.acknowledged ? "text-muted-foreground" : "text-foreground"}`}>
                      {alert.message}
                    </p>
                    <div className="flex items-center gap-2">
                      {getAlertBadge(alert.type)}
                      <span className="text-xs text-muted-foreground">{formatTime(alert.timestamp)}</span>
                    </div>
                  </div>
                </div>
                {!alert.acknowledged && (
                  <Button size="sm" variant="outline" onClick={() => acknowledgeAlert(alert.id)}>
                    Acknowledge
                  </Button>
                )}
              </div>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  )
}
