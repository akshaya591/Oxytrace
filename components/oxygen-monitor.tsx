"use client"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Progress } from "@/components/ui/progress"
import { Badge } from "@/components/ui/badge"
import { Gauge, TrendingUp, TrendingDown, Activity } from "lucide-react"
import { useEffect, useState } from "react"

export function OxygenMonitor() {
  const [oxygenData, setOxygenData] = useState({
    level: 95,
    pressure: 2100,
    flow: 2.5,
    trend: "stable" as "up" | "down" | "stable",
  })

  // Simulate real-time data updates
  useEffect(() => {
    const interval = setInterval(() => {
      setOxygenData((prev) => ({
        level: Math.max(80, Math.min(100, prev.level + (Math.random() - 0.5) * 2)),
        pressure: Math.max(1800, Math.min(2200, prev.pressure + (Math.random() - 0.5) * 50)),
        flow: Math.max(1, Math.min(5, prev.flow + (Math.random() - 0.5) * 0.2)),
        trend: Math.random() > 0.7 ? (Math.random() > 0.5 ? "up" : "down") : "stable",
      }))
    }, 3000)

    return () => clearInterval(interval)
  }, [])

  const getStatusColor = (level: number) => {
    if (level >= 90) return "text-chart-2"
    if (level >= 80) return "text-chart-1"
    return "text-chart-3"
  }

  const getStatusBadge = (level: number) => {
    if (level >= 90) return <Badge className="bg-chart-2 text-white animate-bounce-gentle">Normal</Badge>
    if (level >= 80) return <Badge className="bg-chart-1 text-black animate-bounce-gentle">Warning</Badge>
    return <Badge className="bg-chart-3 text-white animate-bounce-gentle">Critical</Badge>
  }

  const getGaugeColor = (level: number) => {
    if (level >= 90) return "stroke-chart-2"
    if (level >= 80) return "stroke-chart-1"
    return "stroke-chart-3"
  }

  const getGaugeBgColor = (level: number) => {
    if (level >= 90) return "fill-chart-2/10"
    if (level >= 80) return "fill-chart-1/10"
    return "fill-chart-3/10"
  }

  // Calculate circular gauge values
  const radius = 60
  const circumference = 2 * Math.PI * radius
  const strokeDasharray = circumference
  const strokeDashoffset = circumference - (oxygenData.level / 100) * circumference

  return (
    <Card className="glass-card card-hover">
      <CardHeader>
        <div className="flex items-center justify-between">
          <div className="space-y-1">
            <CardTitle className="flex items-center gap-2 text-xl">
              <div className="p-2 rounded-full bg-primary/10">
                <Gauge className="h-5 w-5 text-primary" />
              </div>
              Oxygen Monitor
            </CardTitle>
            <CardDescription className="text-base">Real-time oxygen supply monitoring</CardDescription>
          </div>
          {getStatusBadge(oxygenData.level)}
        </div>
      </CardHeader>
      <CardContent className="space-y-8">
        {/* Circular Gauge */}
        <div className="flex justify-center">
          <div className="relative">
            <svg width="160" height="160" className="transform -rotate-90">
              {/* Background circle */}
              <circle
                cx="80"
                cy="80"
                r={radius}
                stroke="currentColor"
                strokeWidth="8"
                fill="none"
                className="text-muted/30"
              />
              {/* Progress circle */}
              <circle
                cx="80"
                cy="80"
                r={radius}
                stroke="currentColor"
                strokeWidth="8"
                fill="none"
                strokeDasharray={strokeDasharray}
                strokeDashoffset={strokeDashoffset}
                strokeLinecap="round"
                className={`${getGaugeColor(oxygenData.level)} transition-all duration-1000 ease-out`}
              />
              {/* Center circle */}
              <circle
                cx="80"
                cy="80"
                r="45"
                className={`${getGaugeBgColor(oxygenData.level)} transition-all duration-1000`}
              />
            </svg>
            {/* Center content */}
            <div className="absolute inset-0 flex flex-col items-center justify-center">
              <div className="text-center">
                <div className={`text-3xl font-bold ${getStatusColor(oxygenData.level)}`}>
                  {oxygenData.level.toFixed(1)}%
                </div>
                <div className="text-sm text-muted-foreground">Oxygen Level</div>
                <div className="flex items-center justify-center gap-1 mt-1">
                  {oxygenData.trend === "up" && <TrendingUp className="h-3 w-3 text-chart-2" />}
                  {oxygenData.trend === "down" && <TrendingDown className="h-3 w-3 text-chart-3" />}
                  {oxygenData.trend === "stable" && <Activity className="h-3 w-3 text-muted-foreground" />}
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Linear Progress Bar */}
        <div className="space-y-3">
          <div className="flex items-center justify-between">
            <span className="text-sm font-medium text-muted-foreground">System Status</span>
            <div className="flex items-center gap-2">
              <div className={`w-2 h-2 rounded-full ${getStatusColor(oxygenData.level)} animate-pulse`} />
              <span className="text-sm font-medium">Live</span>
            </div>
          </div>
          <Progress value={oxygenData.level} className="h-2" />
        </div>

        {/* Metrics Grid */}
        <div className="grid grid-cols-2 gap-6">
          <div className="space-y-2 p-4 rounded-lg bg-muted/30 border border-border/50">
            <div className="flex items-center gap-2">
              <div className="w-2 h-2 rounded-full bg-chart-4 animate-pulse" />
              <p className="text-sm font-medium text-muted-foreground">Pressure</p>
            </div>
            <p className="text-2xl font-bold text-foreground">{oxygenData.pressure.toFixed(0)}</p>
            <p className="text-xs text-muted-foreground">PSI</p>
          </div>
          <div className="space-y-2 p-4 rounded-lg bg-muted/30 border border-border/50">
            <div className="flex items-center gap-2">
              <div className="w-2 h-2 rounded-full bg-chart-4 animate-pulse" />
              <p className="text-sm font-medium text-muted-foreground">Flow Rate</p>
            </div>
            <p className="text-2xl font-bold text-foreground">{oxygenData.flow.toFixed(1)}</p>
            <p className="text-xs text-muted-foreground">L/min</p>
          </div>
        </div>

        {/* Last Updated */}
        <div className="flex items-center justify-between text-xs text-muted-foreground pt-2 border-t border-border/50">
          <span>Last updated: {new Date().toLocaleTimeString()}</span>
          <div className="flex items-center gap-1">
            <div className="w-1.5 h-1.5 rounded-full bg-chart-2 animate-pulse" />
            <span>Connected</span>
          </div>
        </div>
      </CardContent>
    </Card>
  )
}
