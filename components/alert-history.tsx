"use client"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Input } from "@/components/ui/input"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { AlertTriangle, Search, Filter, Clock } from "lucide-react"
import { useState } from "react"

interface HistoricalAlert {
  id: string
  type: "critical" | "warning" | "info"
  message: string
  location: string
  timestamp: Date
  resolvedAt?: Date
  resolvedBy?: string
  duration?: number
}

export function AlertHistory() {
  const [searchTerm, setSearchTerm] = useState("")
  const [filterType, setFilterType] = useState("all")

  const [alerts] = useState<HistoricalAlert[]>([
    {
      id: "1",
      type: "critical",
      message: "Gas leak detected - Emergency response activated",
      location: "Ward B, Room 205",
      timestamp: new Date(Date.now() - 6 * 60 * 60 * 1000),
      resolvedAt: new Date(Date.now() - 5.5 * 60 * 60 * 1000),
      resolvedBy: "Dr. Sarah Johnson",
      duration: 30,
    },
    {
      id: "2",
      type: "warning",
      message: "Cylinder weight below 50% threshold",
      location: "ICU Unit 3",
      timestamp: new Date(Date.now() - 12 * 60 * 60 * 1000),
      resolvedAt: new Date(Date.now() - 10 * 60 * 60 * 1000),
      resolvedBy: "Nurse Mike Chen",
      duration: 120,
    },
    {
      id: "3",
      type: "critical",
      message: "Oxygen level critically low (75%)",
      location: "Emergency Room",
      timestamp: new Date(Date.now() - 18 * 60 * 60 * 1000),
      resolvedAt: new Date(Date.now() - 17.5 * 60 * 60 * 1000),
      resolvedBy: "Dr. Emily Rodriguez",
      duration: 30,
    },
    {
      id: "4",
      type: "info",
      message: "Scheduled maintenance completed",
      location: "Ward A, Unit 1",
      timestamp: new Date(Date.now() - 24 * 60 * 60 * 1000),
      resolvedAt: new Date(Date.now() - 23 * 60 * 60 * 1000),
      resolvedBy: "System",
      duration: 60,
    },
  ])

  const filteredAlerts = alerts.filter((alert) => {
    const matchesSearch =
      alert.message.toLowerCase().includes(searchTerm.toLowerCase()) ||
      alert.location.toLowerCase().includes(searchTerm.toLowerCase())
    const matchesType = filterType === "all" || alert.type === filterType
    return matchesSearch && matchesType
  })

  const getAlertBadge = (type: HistoricalAlert["type"]) => {
    switch (type) {
      case "critical":
        return <Badge className="bg-chart-3 text-white">Critical</Badge>
      case "warning":
        return <Badge className="bg-chart-1 text-black">Warning</Badge>
      case "info":
        return <Badge className="bg-chart-2 text-white">Info</Badge>
    }
  }

  const formatDuration = (minutes: number) => {
    if (minutes < 60) return `${minutes}m`
    const hours = Math.floor(minutes / 60)
    const remainingMinutes = minutes % 60
    return remainingMinutes > 0 ? `${hours}h ${remainingMinutes}m` : `${hours}h`
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <AlertTriangle className="h-5 w-5" />
          Alert History
        </CardTitle>
        <CardDescription>Historical alert data and resolution times</CardDescription>
      </CardHeader>
      <CardContent className="space-y-4">
        {/* Filters */}
        <div className="flex flex-col sm:flex-row gap-4">
          <div className="relative flex-1">
            <Search className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
            <Input
              placeholder="Search alert history..."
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
        </div>

        {/* Alert List */}
        <div className="space-y-3 max-h-96 overflow-y-auto">
          {filteredAlerts.map((alert) => (
            <div key={alert.id} className="p-3 border rounded-lg">
              <div className="flex items-start justify-between gap-3 mb-2">
                <div className="flex items-center gap-2">
                  {getAlertBadge(alert.type)}
                  {alert.duration && (
                    <Badge variant="outline" className="text-xs">
                      <Clock className="h-3 w-3 mr-1" />
                      {formatDuration(alert.duration)}
                    </Badge>
                  )}
                </div>
                <div className="text-xs text-muted-foreground">{alert.timestamp.toLocaleString()}</div>
              </div>
              <p className="text-sm mb-2">{alert.message}</p>
              <div className="text-xs text-muted-foreground space-y-1">
                <p>📍 {alert.location}</p>
                {alert.resolvedAt && alert.resolvedBy && (
                  <p>
                    ✅ Resolved by {alert.resolvedBy} at {alert.resolvedAt.toLocaleString()}
                  </p>
                )}
              </div>
            </div>
          ))}
        </div>

        {filteredAlerts.length === 0 && (
          <div className="text-center py-8 text-muted-foreground">
            <AlertTriangle className="h-12 w-12 mx-auto mb-4 opacity-50" />
            <p>No alerts match your search criteria</p>
          </div>
        )}
      </CardContent>
    </Card>
  )
}
