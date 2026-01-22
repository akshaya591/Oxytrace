import { DashboardLayout } from "@/components/dashboard-layout"
import { ThresholdSettings } from "@/components/threshold-settings"
import { SystemConfiguration } from "@/components/system-configuration"
import { UserManagement } from "@/components/user-management"
import { BackupSettings } from "@/components/backup-settings"

export default function SettingsPage() {
  return (
    <DashboardLayout>
      <div className="space-y-6">
        <div className="flex items-center justify-between">
          <h1 className="text-3xl font-bold text-primary">System Settings</h1>
          <p className="text-sm text-muted-foreground">Configure system parameters and thresholds</p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <div className="space-y-6">
            <ThresholdSettings />
            <SystemConfiguration />
          </div>
          <div className="space-y-6">
            <UserManagement />
            <BackupSettings />
          </div>
        </div>
      </div>
    </DashboardLayout>
  )
}
