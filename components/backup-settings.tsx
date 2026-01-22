"use client"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Progress } from "@/components/ui/progress"
import { Badge } from "@/components/ui/badge"
import { Database, Download, Upload, Clock, CheckCircle, AlertCircle } from "lucide-react"
import { useState } from "react"
import { useToast } from "@/hooks/use-toast"

interface BackupRecord {
  id: string
  date: Date
  size: string
  status: "completed" | "failed" | "in-progress"
  type: "automatic" | "manual"
}

export function BackupSettings() {
  const { toast } = useToast()
  const [isBackingUp, setIsBackingUp] = useState(false)
  const [backupProgress, setBackupProgress] = useState(0)
  const [backups] = useState<BackupRecord[]>([
    {
      id: "1",
      date: new Date(Date.now() - 24 * 60 * 60 * 1000),
      size: "2.4 MB",
      status: "completed",
      type: "automatic",
    },
    {
      id: "2",
      date: new Date(Date.now() - 48 * 60 * 60 * 1000),
      size: "2.3 MB",
      status: "completed",
      type: "automatic",
    },
    {
      id: "3",
      date: new Date(Date.now() - 72 * 60 * 60 * 1000),
      size: "2.1 MB",
      status: "failed",
      type: "automatic",
    },
  ])

  const startManualBackup = async () => {
    setIsBackingUp(true)
    setBackupProgress(0)

    // Simulate backup progress
    const interval = setInterval(() => {
      setBackupProgress((prev) => {
        if (prev >= 100) {
          clearInterval(interval)
          setIsBackingUp(false)
          toast({
            title: "Backup Complete",
            description: "Manual backup has been completed successfully.",
          })
          return 100
        }
        return prev + 10
      })
    }, 200)
  }

  const downloadBackup = (backupId: string) => {
    toast({
      title: "Download Started",
      description: "Backup file download has started.",
    })
  }

  const getStatusIcon = (status: BackupRecord["status"]) => {
    switch (status) {
      case "completed":
        return <CheckCircle className="h-4 w-4 text-chart-2" />
      case "failed":
        return <AlertCircle className="h-4 w-4 text-chart-3" />
      case "in-progress":
        return <Clock className="h-4 w-4 text-chart-1" />
    }
  }

  const getStatusBadge = (status: BackupRecord["status"]) => {
    switch (status) {
      case "completed":
        return <Badge className="bg-chart-2 text-white">Completed</Badge>
      case "failed":
        return <Badge className="bg-chart-3 text-white">Failed</Badge>
      case "in-progress":
        return <Badge className="bg-chart-1 text-black">In Progress</Badge>
    }
  }

  const getTypeBadge = (type: BackupRecord["type"]) => {
    return type === "automatic" ? <Badge variant="secondary">Auto</Badge> : <Badge variant="outline">Manual</Badge>
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <Database className="h-5 w-5" />
          Backup Management
        </CardTitle>
        <CardDescription>Manage system backups and data recovery</CardDescription>
      </CardHeader>
      <CardContent className="space-y-6">
        {/* Manual Backup */}
        <div className="space-y-4">
          <h4 className="text-sm font-medium">Manual Backup</h4>
          <div className="flex items-center gap-4">
            <Button onClick={startManualBackup} disabled={isBackingUp} className="flex-1">
              <Upload className="h-4 w-4 mr-2" />
              {isBackingUp ? "Creating Backup..." : "Create Backup Now"}
            </Button>
          </div>
          {isBackingUp && (
            <div className="space-y-2">
              <div className="flex items-center justify-between text-sm">
                <span>Backup Progress</span>
                <span>{backupProgress}%</span>
              </div>
              <Progress value={backupProgress} />
            </div>
          )}
        </div>

        {/* Backup History */}
        <div className="space-y-4">
          <h4 className="text-sm font-medium">Recent Backups</h4>
          <div className="space-y-3">
            {backups.map((backup) => (
              <div key={backup.id} className="flex items-center justify-between p-3 border rounded-lg">
                <div className="flex items-center gap-3">
                  {getStatusIcon(backup.status)}
                  <div>
                    <div className="flex items-center gap-2 mb-1">
                      <span className="text-sm font-medium">{backup.date.toLocaleDateString()}</span>
                      {getStatusBadge(backup.status)}
                      {getTypeBadge(backup.type)}
                    </div>
                    <div className="text-xs text-muted-foreground">
                      Size: {backup.size} • {backup.date.toLocaleTimeString()}
                    </div>
                  </div>
                </div>
                {backup.status === "completed" && (
                  <Button size="sm" variant="outline" onClick={() => downloadBackup(backup.id)}>
                    <Download className="h-4 w-4 mr-2" />
                    Download
                  </Button>
                )}
              </div>
            ))}
          </div>
        </div>

        {/* Storage Info */}
        <div className="p-3 bg-muted rounded-lg">
          <div className="flex items-center justify-between text-sm">
            <span>Storage Used</span>
            <span>7.2 MB / 100 MB</span>
          </div>
          <Progress value={7.2} className="mt-2" />
          <p className="text-xs text-muted-foreground mt-2">Automatic cleanup after 30 days</p>
        </div>
      </CardContent>
    </Card>
  )
}
