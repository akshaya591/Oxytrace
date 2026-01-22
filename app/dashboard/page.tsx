import { DashboardLayout } from "@/components/dashboard-layout"
import { OxygenMonitor } from "@/components/oxygen-monitor"
import { AlertsPanel } from "@/components/alerts-panel"
import { UsageTrends } from "@/components/usage-trends"
import { StatusOverview } from "@/components/status-overview"

export default function DashboardPage() {
  return (
    <DashboardLayout>
      <div className="min-h-screen bg-gradient-to-br from-background via-background to-muted/20">
        <div className="space-y-8 p-6">
          {/* Enhanced Header Section */}
          <div className="relative">
            <div className="absolute inset-0 bg-gradient-to-r from-primary/5 via-accent/5 to-primary/5 rounded-2xl blur-3xl" />
            <div className="relative glass-card rounded-2xl p-8">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div className="space-y-2">
                  <h1 className="text-4xl font-bold bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
                    Oxygen Monitoring Dashboard
                  </h1>
                  <p className="text-lg text-muted-foreground">
                    Real-time monitoring and management system
                  </p>
                </div>
                <div className="flex items-center gap-4">
                  <div className="text-right">
                    <div className="text-sm text-muted-foreground">Last updated</div>
                    <div className="text-lg font-semibold text-primary animate-pulse-slow">
                      {new Date().toLocaleTimeString()}
                    </div>
                  </div>
                  <div className="w-3 h-3 bg-chart-2 rounded-full animate-pulse" />
                </div>
              </div>
            </div>
          </div>

          {/* Status Overview with enhanced styling */}
          <div className="space-y-4">
            <h2 className="text-2xl font-semibold text-foreground">System Status</h2>
            <StatusOverview />
          </div>

          {/* Main Content Grid */}
          <div className="grid grid-cols-1 xl:grid-cols-2 gap-8">
            <div className="space-y-6">
              <OxygenMonitor />
            </div>
            <div className="space-y-6">
              <AlertsPanel />
            </div>
          </div>

          {/* Usage Trends with enhanced styling */}
          <div className="space-y-4">
            <h2 className="text-2xl font-semibold text-foreground">Analytics & Trends</h2>
            <UsageTrends />
          </div>
        </div>
      </div>
    </DashboardLayout>
  )
}
