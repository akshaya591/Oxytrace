"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Gauge, Droplets, Weight, AlertTriangle } from "lucide-react"

export function StatusOverview() {
  // Mock real-time data
  const oxygenLevel = 95
  const cylinderWeight = 78
  const flowRate = 2.5
  const activeAlerts = 2

  const getStatusColor = (value: number, type: "oxygen" | "weight") => {
    if (type === "oxygen") {
      if (value >= 90) return "bg-chart-2 text-white" // Green
      if (value >= 80) return "bg-chart-1 text-black" // Yellow
      return "bg-chart-3 text-white" // Red
    } else {
      if (value >= 70) return "bg-chart-2 text-white" // Green
      if (value >= 50) return "bg-chart-1 text-black" // Yellow
      return "bg-chart-3 text-white" // Red
    }
  }

  const getStatusIcon = (value: number, type: "oxygen" | "weight") => {
    if (type === "oxygen") {
      if (value >= 90) return "text-chart-2"
      if (value >= 80) return "text-chart-1"
      return "text-chart-3"
    } else {
      if (value >= 70) return "text-chart-2"
      if (value >= 50) return "text-chart-1"
      return "text-chart-3"
    }
  }

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
      <Card className="glass-card card-hover group">
        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-3">
          <CardTitle className="text-sm font-medium text-muted-foreground">Oxygen Level</CardTitle>
          <div className={`p-2 rounded-full bg-muted/50 group-hover:bg-muted transition-colors`}>
            <Gauge className={`h-4 w-4 ${getStatusIcon(oxygenLevel, "oxygen")} animate-pulse-slow`} />
          </div>
        </CardHeader>
        <CardContent className="space-y-3">
          <div className="flex items-baseline gap-2">
            <span className="text-3xl font-bold text-foreground">{oxygenLevel}</span>
            <span className="text-lg text-muted-foreground">%</span>
          </div>
          <Badge className={`${getStatusColor(oxygenLevel, "oxygen")} animate-bounce-gentle`}>
            {oxygenLevel >= 90 ? "Normal" : oxygenLevel >= 80 ? "Warning" : "Critical"}
          </Badge>
        </CardContent>
      </Card>

      <Card className="glass-card card-hover group">
        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-3">
          <CardTitle className="text-sm font-medium text-muted-foreground">Cylinder Weight</CardTitle>
          <div className={`p-2 rounded-full bg-muted/50 group-hover:bg-muted transition-colors`}>
            <Weight className={`h-4 w-4 ${getStatusIcon(cylinderWeight, "weight")} animate-float`} />
          </div>
        </CardHeader>
        <CardContent className="space-y-3">
          <div className="flex items-baseline gap-2">
            <span className="text-3xl font-bold text-foreground">{cylinderWeight}</span>
            <span className="text-lg text-muted-foreground">%</span>
          </div>
          <Badge className={`${getStatusColor(cylinderWeight, "weight")} animate-bounce-gentle`}>
            {cylinderWeight >= 70 ? "Normal" : cylinderWeight >= 50 ? "Low" : "Critical"}
          </Badge>
        </CardContent>
      </Card>

      <Card className="glass-card card-hover group">
        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-3">
          <CardTitle className="text-sm font-medium text-muted-foreground">Flow Rate</CardTitle>
          <div className="p-2 rounded-full bg-muted/50 group-hover:bg-muted transition-colors">
            <Droplets className="h-4 w-4 text-chart-4 animate-pulse-slow" />
          </div>
        </CardHeader>
        <CardContent className="space-y-3">
          <div className="flex items-baseline gap-2">
            <span className="text-3xl font-bold text-foreground">{flowRate}</span>
            <span className="text-lg text-muted-foreground">L/min</span>
          </div>
          <p className="text-xs text-muted-foreground">Normal range: 1-5 L/min</p>
        </CardContent>
      </Card>

      <Card className="glass-card card-hover group">
        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-3">
          <CardTitle className="text-sm font-medium text-muted-foreground">Active Alerts</CardTitle>
          <div className={`p-2 rounded-full bg-muted/50 group-hover:bg-muted transition-colors ${activeAlerts > 0 ? 'animate-glow' : ''}`}>
            <AlertTriangle className={`h-4 w-4 ${activeAlerts > 0 ? 'text-chart-3' : 'text-muted-foreground'}`} />
          </div>
        </CardHeader>
        <CardContent className="space-y-3">
          <div className="flex items-baseline gap-2">
            <span className={`text-3xl font-bold ${activeAlerts > 0 ? 'text-chart-3' : 'text-foreground'}`}>
              {activeAlerts}
            </span>
          </div>
          <p className="text-xs text-muted-foreground">
            {activeAlerts === 0 ? "All systems normal" : "Requires attention"}
          </p>
        </CardContent>
      </Card>
    </div>
  )
}
