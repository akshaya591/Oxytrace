"use client"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Input } from "@/components/ui/input"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Button } from "@/components/ui/button"
import { FileText, Search, Filter, Download, RefreshCw } from "lucide-react"
import { useState } from "react"

interface SystemLog {
  id: string
  timestamp: Date
  level: "info" | "warning" | "error" | "debug"
  category: "system" | "sensor" | "user" | "backup" | "alert"
  message: string
  user?: string
  details?: string
}

export function SystemLogs() {
  const [searchTerm, setSearchTerm] = useState("")
  const [filterLevel, setFilterLevel] = useState("all")
  const [filterCategory, setFilterCategory] = useState("all")

  const [logs] = useState<SystemLog[]>([
    {
      id: "1",
      timestamp: new Date(Date.now() - 5 * 60 * 1000),
      level: "error",
      category: "sensor",
      message: "Sensor connection timeout for Ward B Unit 2",
      details: "Connection timeout after 30 seconds",
    },
    {
      id: "2",
      timestamp: new Date(Date.now() - 15 * 60 * 1000),
      level: "warning",
      category: "alert",
      message: "Alert acknowledgment timeout",
      user: "Dr. Sarah Johnson",
      details: "Critical alert not acknowledged within 5 minutes",
    },
    {
      id: "3",
      timestamp: new Date(Date.now() - 30 * 60 * 1000),
      level: "info",
      category: "user",
      message: "User login successful",
      user: "Nurse Mike Chen",
      details: "Login from IP: 192.168.1.45",
    },
    {
      id: "4",
      timestamp: new Date(Date.now() - 45 * 60 * 1000),
      level: "info",
      category: "backup",
      message: "Automatic backup completed successfully",
      details: "Backup size: 2.4 MB, Duration: 12 seconds",
    },
    {
      id: "5",
      timestamp: new Date(Date.now() - 60 * 60 * 1000),
      level: "debug",
      category: "system",
      message: "System health check completed",
      details: "All systems operational, Memory usage: 45%, CPU: 23%",
    },
    {
      id: "6",
      timestamp: new Date(Date.now() - 90 * 60 * 1000),
      level: "error",
      category: "sensor",
      message: "Calibration failed for oxygen sensor OS-001",
      details: "Sensor requires manual recalibration",
    },
  ])

  const filteredLogs = logs.filter((log) => {
    const matchesSearch =
      log.message.toLowerCase().includes(searchTerm.toLowerCase()) ||
      (log.user && log.user.toLowerCase().includes(searchTerm.toLowerCase())) ||
      (log.details && log.details.toLowerCase().includes(searchTerm.toLowerCase()))
    const matchesLevel = filterLevel === "all" || log.level === filterLevel
    const matchesCategory = filterCategory === "all" || log.category === filterCategory
    return matchesSearch && matchesLevel && matchesCategory
  })

  const getLevelBadge = (level: SystemLog["level"]) => {
    switch (level) {
      case "error":
        return <Badge className="bg-chart-3 text-white">Error</Badge>
      case "warning":
        return <Badge className="bg-chart-1 text-black">Warning</Badge>
      case "info":
        return <Badge className="bg-chart-2 text-white">Info</Badge>
      case "debug":
        return <Badge variant="secondary">Debug</Badge>
    }
  }

  const getCategoryBadge = (category: SystemLog["category"]) => {
    const categoryLabels = {
      system: "System",
      sensor: "Sensor",
      user: "User",
      backup: "Backup",
      alert: "Alert",
    }
    return <Badge variant="outline">{categoryLabels[category]}</Badge>
  }

  const exportLogs = () => {
    // In a real app, this would export the filtered logs
    alert("Exporting system logs...")
  }

  const refreshLogs = () => {
    // In a real app, this would fetch fresh logs
    alert("Refreshing system logs...")
  }

  return (
    <Card>
      <CardHeader>
        <div className="flex items-center justify-between">
          <div>
            <CardTitle className="flex items-center gap-2">
              <FileText className="h-5 w-5" />
              System Logs
            </CardTitle>
            <CardDescription>Detailed system activity and error logs</CardDescription>
          </div>
          <div className="flex items-center gap-2">
            <Button variant="outline" size="sm" onClick={refreshLogs}>
              <RefreshCw className="h-4 w-4 mr-2" />
              Refresh
            </Button>
            <Button variant="outline" size="sm" onClick={exportLogs}>
              <Download className="h-4 w-4 mr-2" />
              Export
            </Button>
          </div>
        </div>
      </CardHeader>
      <CardContent className="space-y-4">
        {/* Filters */}
        <div className="flex flex-col sm:flex-row gap-4">
          <div className="relative flex-1">
            <Search className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
            <Input
              placeholder="Search logs..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="pl-10"
            />
          </div>
          <Select value={filterLevel} onValueChange={setFilterLevel}>
            <SelectTrigger className="w-full sm:w-[120px]">
              <Filter className="h-4 w-4 mr-2" />
              <SelectValue placeholder="Level" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All Levels</SelectItem>
              <SelectItem value="error">Error</SelectItem>
              <SelectItem value="warning">Warning</SelectItem>
              <SelectItem value="info">Info</SelectItem>
              <SelectItem value="debug">Debug</SelectItem>
            </SelectContent>
          </Select>
          <Select value={filterCategory} onValueChange={setFilterCategory}>
            <SelectTrigger className="w-full sm:w-[120px]">
              <SelectValue placeholder="Category" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All Categories</SelectItem>
              <SelectItem value="system">System</SelectItem>
              <SelectItem value="sensor">Sensor</SelectItem>
              <SelectItem value="user">User</SelectItem>
              <SelectItem value="backup">Backup</SelectItem>
              <SelectItem value="alert">Alert</SelectItem>
            </SelectContent>
          </Select>
        </div>

        {/* Logs List */}
        <div className="space-y-2 max-h-96 overflow-y-auto">
          {filteredLogs.map((log) => (
            <div key={log.id} className="p-3 border rounded-lg text-sm">
              <div className="flex items-center justify-between gap-3 mb-2">
                <div className="flex items-center gap-2">
                  {getLevelBadge(log.level)}
                  {getCategoryBadge(log.category)}
                </div>
                <div className="text-xs text-muted-foreground">{log.timestamp.toLocaleString()}</div>
              </div>
              <p className="mb-1">{log.message}</p>
              {log.user && <p className="text-xs text-muted-foreground mb-1">User: {log.user}</p>}
              {log.details && <p className="text-xs text-muted-foreground">{log.details}</p>}
            </div>
          ))}
        </div>

        {filteredLogs.length === 0 && (
          <div className="text-center py-8 text-muted-foreground">
            <FileText className="h-12 w-12 mx-auto mb-4 opacity-50" />
            <p>No logs match your search criteria</p>
          </div>
        )}
      </CardContent>
    </Card>
  )
}
