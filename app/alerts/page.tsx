import { DashboardLayout } from "@/components/dashboard-layout"
import { AlertsManager } from "@/components/alerts-manager"
import { AlertsStats } from "@/components/alerts-stats"
import { NotificationSettings } from "@/components/notification-settings"

export default function AlertsPage() {
  return (
    <DashboardLayout>
      <div className="space-y-6">
        <div className="flex items-center justify-between">
          <h1 className="text-3xl font-bold text-primary">Alert Management</h1>
        </div>

        <AlertsStats />

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <div className="lg:col-span-2">
            <AlertsManager />
          </div>
          <div>
            <NotificationSettings />
          </div>
        </div>
      </div>
    </DashboardLayout>
  )
}
