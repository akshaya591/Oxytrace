import { DashboardLayout } from "@/components/dashboard-layout"
import { HistoryOverview } from "@/components/history-overview"
import { AlertHistory } from "@/components/alert-history"
import { UsageHistory } from "@/components/usage-history"
import { SystemLogs } from "@/components/system-logs"

export default function HistoryPage() {
  return (
    <DashboardLayout>
      <div className="space-y-6">
        <div className="flex items-center justify-between">
          <h1 className="text-3xl font-bold text-primary">History & Logs</h1>
          <p className="text-sm text-muted-foreground">View historical data and system activity</p>
        </div>

        <HistoryOverview />

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <AlertHistory />
          <UsageHistory />
        </div>

        <SystemLogs />
      </div>
    </DashboardLayout>
  )
}
