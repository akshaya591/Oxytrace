"use client"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { ChartContainer, ChartTooltip, ChartTooltipContent } from "@/components/ui/chart"
import { Line, XAxis, YAxis, ResponsiveContainer, AreaChart, Area } from "recharts"
import { TrendingUp } from "lucide-react"

const chartData = [
  { time: "00:00", oxygen: 95, flow: 2.1 },
  { time: "04:00", oxygen: 94, flow: 2.3 },
  { time: "08:00", oxygen: 96, flow: 2.8 },
  { time: "12:00", oxygen: 93, flow: 3.2 },
  { time: "16:00", oxygen: 92, flow: 2.9 },
  { time: "20:00", oxygen: 95, flow: 2.4 },
  { time: "24:00", oxygen: 94, flow: 2.2 },
]

const chartConfig = {
  oxygen: {
    label: "Oxygen Level (%)",
    color: "hsl(var(--chart-2))",
  },
  flow: {
    label: "Flow Rate (L/min)",
    color: "hsl(var(--chart-4))",
  },
}

export function UsageTrends() {
  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <TrendingUp className="h-5 w-5" />
          Usage Trends
        </CardTitle>
        <CardDescription>24-hour oxygen level and flow rate trends</CardDescription>
      </CardHeader>
      <CardContent>
        <ChartContainer config={chartConfig} className="h-[300px]">
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart data={chartData}>
              <XAxis dataKey="time" />
              <YAxis />
              <ChartTooltip content={<ChartTooltipContent />} />
              <Area
                type="monotone"
                dataKey="oxygen"
                stroke="hsl(var(--chart-2))"
                fill="hsl(var(--chart-2))"
                fillOpacity={0.2}
                strokeWidth={2}
              />
              <Line
                type="monotone"
                dataKey="flow"
                stroke="hsl(var(--chart-4))"
                strokeWidth={2}
                dot={{ fill: "hsl(var(--chart-4))", strokeWidth: 2, r: 4 }}
              />
            </AreaChart>
          </ResponsiveContainer>
        </ChartContainer>
      </CardContent>
    </Card>
  )
}
