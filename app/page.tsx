"use client"

import { useState } from "react"
import { SidebarNav } from "@/components/dashboard/sidebar-nav"
import { Header } from "@/components/dashboard/header"
import { KPICards } from "@/components/dashboard/kpi-cards"
import { PricingTable } from "@/components/dashboard/pricing-table"
import { PriceDemandChart } from "@/components/dashboard/price-demand-chart"
import { MobileSidebar } from "@/components/dashboard/mobile-sidebar"
import { ProfilePanel } from "@/components/dashboard/profile-panel"
import { Activity, Clock, Zap } from "lucide-react"

export default function DashboardPage() {
  const [mobileOpen, setMobileOpen] = useState(false)
  const [profileOpen, setProfileOpen] = useState(false)

  return (
    <div className="flex h-screen overflow-hidden bg-background">
      {/* Desktop Sidebar */}
      <SidebarNav />

      {/* Mobile Sidebar */}
      <MobileSidebar open={mobileOpen} onClose={() => setMobileOpen(false)} />

      {/* Main Content */}
      <div className="flex flex-1 flex-col overflow-hidden">
        <Header onMenuToggle={() => setMobileOpen(true)} onProfileOpen={() => setProfileOpen(true)} />

        <main className="flex-1 overflow-y-auto">
          <div className="mx-auto max-w-7xl space-y-6 p-4 lg:p-6">
            {/* Page Title */}
            <div className="flex flex-col gap-1 sm:flex-row sm:items-center sm:justify-between">
              <div>
                <h1 className="text-xl font-bold tracking-tight text-foreground lg:text-2xl text-balance">
                  Dynamic Pricing Dashboard
                </h1>
                <p className="text-sm text-muted-foreground">
                  Real-time AI pricing intelligence across your catalog
                </p>
              </div>
              <div className="flex items-center gap-3 text-xs text-muted-foreground">
                <span className="flex items-center gap-1.5">
                  <span className="relative flex h-2 w-2">
                    <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
                    <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-500" />
                  </span>
                  All systems operational
                </span>
                <span className="flex items-center gap-1">
                  <Clock className="h-3.5 w-3.5" />
                  Updated 2m ago
                </span>
              </div>
            </div>

            {/* KPI Cards */}
            <KPICards />

            {/* Quick Stats Row */}
            <div className="grid gap-4 sm:grid-cols-3">
              <QuickStat
                icon={Zap}
                label="AI Recommendations"
                value="142"
                sub="pending review"
              />
              <QuickStat
                icon={Activity}
                label="Price Changes Today"
                value="38"
                sub="auto-applied"
              />
              <QuickStat
                icon={Clock}
                label="Avg Response Time"
                value="1.2s"
                sub="competitor scan"
              />
            </div>

            {/* Chart */}
            <PriceDemandChart />

            {/* Pricing Table */}
            <PricingTable />
          </div>
        </main>
      </div>
    </div>
  )
}

function QuickStat({
  icon: Icon,
  label,
  value,
  sub,
}: {
  icon: React.ElementType
  label: string
  value: string
  sub: string
}) {
  return (
    <div className="flex items-center gap-4 rounded-xl border border-[hsl(var(--glass-border))] bg-[hsl(var(--glass))] px-5 py-4 backdrop-blur-xl">
      <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-primary/10 text-primary">
        <Icon className="h-5 w-5" />
      </div>
      <div>
        <p className="text-xs font-medium text-muted-foreground">{label}</p>
        <div className="flex items-baseline gap-1.5">
          <span className="text-lg font-bold text-foreground">{value}</span>
          <span className="text-xs text-muted-foreground">{sub}</span>
        </div>
      </div>
    </div>
  )
}
