"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Button } from "@/components/ui/button"
import { Calendar, Download, BarChart3, AlertTriangle, Activity } from "lucide-react"
import { useState } from "react"

export function HistoryOverview() {
  const [timeRange, setTimeRange] = useState("7d")

  const stats = {
    "24h": {
      totalAlerts: 8,
      criticalAlerts: 2,
      avgOxygenLevel: 94.2,
      totalUsage: 156.8,
    },
    "7d": {
      totalAlerts: 45,
      criticalAlerts: 12,
      avgOxygenLevel: 93.8,
      totalUsage: 1024.5,
    },
    "30d": {
      totalAlerts: 187,
      criticalAlerts: 38,
      avgOxygenLevel: 94.1,
      totalUsage: 4521.2,
    },
  }

  const currentStats = stats[timeRange as keyof typeof stats]

  const exportData = () => {
    // In a real app, this would generate and download a report
    alert(`Exporting ${timeRange} data...`)
  }

  return (
    <div className="space-y-4">
      {/* Controls */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-4">
          <Select value={timeRange} onValueChange={setTimeRange}>
            <SelectTrigger className="w-[140px]">
              <Calendar className="h-4 w-4 mr-2" />
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="24h">Last 24 Hours</SelectItem>
              <SelectItem value="7d">Last 7 Days</SelectItem>
              <SelectItem value="30d">Last 30 Days</SelectItem>
            </SelectContent>
          </Select>
        </div>
        <Button variant="outline" onClick={exportData}>
          <Download className="h-4 w-4 mr-2" />
          Export Report
        </Button>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total Alerts</CardTitle>
            <AlertTriangle className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{currentStats.totalAlerts}</div>
            <p className="text-xs text-muted-foreground">
              {timeRange === "24h" ? "in last 24 hours" : timeRange === "7d" ? "in last 7 days" : "in last 30 days"}
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Critical Alerts</CardTitle>
            <div className="h-4 w-4 rounded-full bg-chart-3" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-chart-3">{currentStats.criticalAlerts}</div>
            <p className="text-xs text-muted-foreground">
              {((currentStats.criticalAlerts / currentStats.totalAlerts) * 100).toFixed(1)}% of total alerts
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Avg Oxygen Level</CardTitle>
            <Activity className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-chart-2">{currentStats.avgOxygenLevel}%</div>
            <p className="text-xs text-muted-foreground">Average across all sensors</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total Usage</CardTitle>
            <BarChart3 className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{currentStats.totalUsage.toFixed(1)} L</div>
            <p className="text-xs text-muted-foreground">Oxygen consumed</p>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
