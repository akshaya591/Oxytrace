"use client"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { AlertTriangle, Bell, CheckCircle, XCircle, Search, Filter, Volume2 } from "lucide-react"
import { useState, useEffect } from "react"

interface Alert {
  id: string
  type: "critical" | "warning" | "info"
  category: "gas_leak" | "low_weight" | "oxygen_shortage" | "maintenance" | "system"
  message: string
  location: string
  timestamp: Date
  acknowledged: boolean
  resolved: boolean
}

export function AlertsManager() {
  const [alerts, setAlerts] = useState<Alert[]>([
    {
      id: "1",
      type: "critical",
      category: "gas_leak",
      message: "Gas leak detected - Immediate evacuation required",
      location: "Ward B, Room 205",
      timestamp: new Date(Date.now() - 5 * 60 * 1000),
      acknowledged: false,
      resolved: false,
    },
    {
      id: "2",
      type: "warning",
      category: "low_weight",
      message: "Cylinder weight below threshold (45%)",
      location: "ICU Unit 3",
      timestamp: new Date(Date.now() - 15 * 60 * 1000),
      acknowledged: true,
      resolved: false,
    },
    {
      id: "3",
      type: "critical",
      category: "oxygen_shortage",
      message: "Oxygen level critically low (78%)",
      location: "Emergency Room",
      timestamp: new Date(Date.now() - 25 * 60 * 1000),
      acknowledged: false,
      resolved: false,
    },
    {
      id: "4",
      type: "info",
      category: "maintenance",
      message: "Scheduled maintenance completed successfully",
      location: "Ward A, Unit 1",
      timestamp: new Date(Date.now() - 2 * 60 * 60 * 1000),
      acknowledged: true,
      resolved: true,
    },
  ])

  const [searchTerm, setSearchTerm] = useState("")
  const [filterType, setFilterType] = useState<string>("all")
  const [filterStatus, setFilterStatus] = useState<string>("all")

  // Simulate sound alert for critical alerts
  useEffect(() => {
    const criticalAlerts = alerts.filter((alert) => alert.type === "critical" && !alert.acknowledged)
    if (criticalAlerts.length > 0) {
      // In a real app, this would trigger an actual sound alert
      console.log("🚨 Critical alert sound would play here")
    }
  }, [alerts])

  const acknowledgeAlert = (id: string) => {
    setAlerts((prev) => prev.map((alert) => (alert.id === id ? { ...alert, acknowledged: true } : alert)))
  }

  const resolveAlert = (id: string) => {
    setAlerts((prev) => prev.map((alert) => (alert.id === id ? { ...alert, resolved: true } : alert)))
  }

  const filteredAlerts = alerts.filter((alert) => {
    const matchesSearch =
      alert.message.toLowerCase().includes(searchTerm.toLowerCase()) ||
      alert.location.toLowerCase().includes(searchTerm.toLowerCase())
    const matchesType = filterType === "all" || alert.type === filterType
    const matchesStatus =
      filterStatus === "all" ||
      (filterStatus === "unresolved" && !alert.resolved) ||
      (filterStatus === "unacknowledged" && !alert.acknowledged) ||
      (filterStatus === "resolved" && alert.resolved)

    return matchesSearch && matchesType && matchesStatus
  })

  const getAlertIcon = (type: Alert["type"]) => {
    switch (type) {
      case "critical":
        return <XCircle className="h-5 w-5 text-chart-3" />
      case "warning":
        return <AlertTriangle className="h-5 w-5 text-chart-1" />
      case "info":
        return <CheckCircle className="h-5 w-5 text-chart-2" />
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

  const getCategoryLabel = (category: Alert["category"]) => {
    switch (category) {
      case "gas_leak":
        return "Gas Leak"
      case "low_weight":
        return "Low Weight"
      case "oxygen_shortage":
        return "Oxygen Shortage"
      case "maintenance":
        return "Maintenance"
      case "system":
        return "System"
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
          Alert Management
        </CardTitle>
        <CardDescription>Monitor and manage all system alerts</CardDescription>
      </CardHeader>
      <CardContent className="space-y-4">
        {/* Filters */}
        <div className="flex flex-col sm:flex-row gap-4">
          <div className="relative flex-1">
            <Search className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
            <Input
              placeholder="Search alerts..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="pl-10"
            />
          </div>
          <Select value={filterType} onValueChange={setFilterType}>
            <SelectTrigger className="w-full sm:w-[140px]">
              <Filter className="h-4 w-4 mr-2" />
              <SelectValue placeholder="Type" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All Types</SelectItem>
              <SelectItem value="critical">Critical</SelectItem>
              <SelectItem value="warning">Warning</SelectItem>
              <SelectItem value="info">Info</SelectItem>
            </SelectContent>
          </Select>
          <Select value={filterStatus} onValueChange={setFilterStatus}>
            <SelectTrigger className="w-full sm:w-[160px]">
              <SelectValue placeholder="Status" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All Status</SelectItem>
              <SelectItem value="unresolved">Unresolved</SelectItem>
              <SelectItem value="unacknowledged">Unacknowledged</SelectItem>
              <SelectItem value="resolved">Resolved</SelectItem>
            </SelectContent>
          </Select>
        </div>

        {/* Alerts List */}
        <div className="space-y-3">
          {filteredAlerts.map((alert) => (
            <div
              key={alert.id}
              className={`p-4 rounded-lg border transition-all ${
                alert.resolved
                  ? "bg-muted/30 border-muted"
                  : alert.type === "critical"
                    ? "bg-destructive/5 border-destructive/20"
                    : "bg-card border-border"
              } ${alert.type === "critical" && !alert.acknowledged ? "animate-pulse" : ""}`}
            >
              <div className="flex items-start justify-between gap-4">
                <div className="flex items-start gap-3 flex-1">
                  <div className="flex items-center gap-2">
                    {getAlertIcon(alert.type)}
                    {alert.type === "critical" && !alert.acknowledged && (
                      <Volume2 className="h-4 w-4 text-chart-3 animate-bounce" />
                    )}
                  </div>
                  <div className="flex-1 space-y-2">
                    <div className="flex items-center gap-2 flex-wrap">
                      {getAlertBadge(alert.type)}
                      <Badge variant="outline">{getCategoryLabel(alert.category)}</Badge>
                      {alert.acknowledged && <Badge variant="secondary">Acknowledged</Badge>}
                      {alert.resolved && <Badge className="bg-chart-2 text-white">Resolved</Badge>}
                    </div>
                    <p className={`text-sm ${alert.resolved ? "text-muted-foreground" : "text-foreground"}`}>
                      {alert.message}
                    </p>
                    <div className="flex items-center gap-4 text-xs text-muted-foreground">
                      <span>📍 {alert.location}</span>
                      <span>🕒 {formatTime(alert.timestamp)}</span>
                    </div>
                  </div>
                </div>
                <div className="flex flex-col gap-2">
                  {!alert.acknowledged && (
                    <Button size="sm" variant="outline" onClick={() => acknowledgeAlert(alert.id)}>
                      Acknowledge
                    </Button>
                  )}
                  {alert.acknowledged && !alert.resolved && (
                    <Button size="sm" onClick={() => resolveAlert(alert.id)}>
                      Resolve
                    </Button>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>

        {filteredAlerts.length === 0 && (
          <div className="text-center py-8 text-muted-foreground">
            <Bell className="h-12 w-12 mx-auto mb-4 opacity-50" />
            <p>No alerts match your current filters</p>
          </div>
        )}
      </CardContent>
    </Card>
  )
}
