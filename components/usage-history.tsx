"use client"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { ChartContainer, ChartTooltip, ChartTooltipContent } from "@/components/ui/chart"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { BarChart, Bar, XAxis, YAxis, ResponsiveContainer } from "recharts"
import { BarChart3 } from "lucide-react"
import { useState } from "react"

const usageData = {
  "7d": [
    { day: "Mon", usage: 145.2, alerts: 3 },
    { day: "Tue", usage: 167.8, alerts: 5 },
    { day: "Wed", usage: 134.5, alerts: 2 },
    { day: "Thu", usage: 189.3, alerts: 8 },
    { day: "Fri", usage: 156.7, alerts: 4 },
    { day: "Sat", usage: 142.1, alerts: 1 },
    { day: "Sun", usage: 138.9, alerts: 2 },
  ],
  "30d": [
    { day: "Week 1", usage: 1024.5, alerts: 25 },
    { day: "Week 2", usage: 1156.8, alerts: 32 },
    { day: "Week 3", usage: 987.3, alerts: 18 },
    { day: "Week 4", usage: 1234.7, alerts: 28 },
  ],
}

const chartConfig = {
  usage: {
    label: "Usage (L)",
    color: "hsl(var(--chart-2))",
  },
  alerts: {
    label: "Alerts",
    color: "hsl(var(--chart-3))",
  },
}

export function UsageHistory() {
  const [timeRange, setTimeRange] = useState<"7d" | "30d">("7d")
  const data = usageData[timeRange]

  const totalUsage = data.reduce((sum, item) => sum + item.usage, 0)
  const totalAlerts = data.reduce((sum, item) => sum + item.alerts, 0)
  const avgDaily = totalUsage / data.length

  return (
    <Card>
      <CardHeader>
        <div className="flex items-center justify-between">
          <div>
            <CardTitle className="flex items-center gap-2">
              <BarChart3 className="h-5 w-5" />
              Usage History
            </CardTitle>
            <CardDescription>Oxygen consumption patterns over time</CardDescription>
          </div>
          <Select value={timeRange} onValueChange={(value: "7d" | "30d") => setTimeRange(value)}>
            <SelectTrigger className="w-[120px]">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="7d">7 Days</SelectItem>
              <SelectItem value="30d">30 Days</SelectItem>
            </SelectContent>
          </Select>
        </div>
      </CardHeader>
      <CardContent className="space-y-4">
        {/* Summary Stats */}
        <div className="grid grid-cols-3 gap-4 text-center">
          <div>
            <div className="text-2xl font-bold text-chart-2">{totalUsage.toFixed(1)}L</div>
            <div className="text-xs text-muted-foreground">Total Usage</div>
          </div>
          <div>
            <div className="text-2xl font-bold text-primary">{avgDaily.toFixed(1)}L</div>
            <div className="text-xs text-muted-foreground">Daily Average</div>
          </div>
          <div>
            <div className="text-2xl font-bold text-chart-3">{totalAlerts}</div>
            <div className="text-xs text-muted-foreground">Total Alerts</div>
          </div>
        </div>

        {/* Usage Chart */}
        <ChartContainer config={chartConfig} className="h-[200px]">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={data}>
              <XAxis dataKey="day" />
              <YAxis />
              <ChartTooltip content={<ChartTooltipContent />} />
              <Bar dataKey="usage" fill="hsl(var(--chart-2))" radius={[4, 4, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </ChartContainer>
      </CardContent>
    </Card>
  )
}
