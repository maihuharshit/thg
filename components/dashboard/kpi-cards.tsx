"use client"

import { IndianRupee, Percent, TrendingUp, PackageX, ArrowUpRight, ArrowDownRight } from "lucide-react"
import { cn } from "@/lib/utils"
import { Area, AreaChart, ResponsiveContainer } from "recharts"

const sparkData = [
  { v: 32 }, { v: 40 }, { v: 35 }, { v: 50 }, { v: 49 }, { v: 60 },
  { v: 55 }, { v: 68 }, { v: 72 }, { v: 65 }, { v: 80 }, { v: 78 },
]

interface KPICardProps {
  title: string
  value: string
  change: string
  changeType: "up" | "down"
  icon: React.ElementType
  variant?: "default" | "success" | "warning"
  showSparkline?: boolean
}

function KPICard({ title, value, change, changeType, icon: Icon, variant = "default", showSparkline }: KPICardProps) {
  const colorMap = {
    default: {
      icon: "bg-primary/10 text-primary",
      badge: changeType === "up" ? "text-emerald-500" : "text-red-500",
    },
    success: {
      icon: "bg-emerald-500/10 text-emerald-500",
      badge: "text-emerald-500",
    },
    warning: {
      icon: "bg-amber-500/10 text-amber-500",
      badge: "text-amber-500",
    },
  }

  const colors = colorMap[variant]

  return (
    <div className="group relative overflow-hidden rounded-xl border border-[hsl(var(--glass-border))] bg-[hsl(var(--glass))] p-5 backdrop-blur-xl transition-all hover:border-primary/20 hover:shadow-lg hover:shadow-primary/5">
      {/* Subtle shimmer on hover */}
      <div className="absolute inset-0 opacity-0 transition-opacity group-hover:opacity-100 animate-shimmer" />

      <div className="relative flex items-start justify-between">
        <div className="space-y-3">
          <p className="text-xs font-medium uppercase tracking-wider text-muted-foreground">{title}</p>
          <p className="text-2xl font-bold tracking-tight text-foreground lg:text-3xl">{value}</p>
          <div className={cn("flex items-center gap-1 text-sm font-medium", colors.badge)}>
            {changeType === "up" ? (
              <ArrowUpRight className="h-4 w-4" />
            ) : (
              <ArrowDownRight className="h-4 w-4" />
            )}
            <span>{change}</span>
            <span className="text-muted-foreground">vs last month</span>
          </div>
        </div>

        <div className={cn("flex h-11 w-11 shrink-0 items-center justify-center rounded-xl", colors.icon)}>
          <Icon className="h-5 w-5" />
        </div>
      </div>

      {showSparkline && (
        <div className="mt-3 h-12 w-full">
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart data={sparkData}>
              <defs>
                <linearGradient id="sparkGradient" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="hsl(var(--primary))" stopOpacity={0.3} />
                  <stop offset="100%" stopColor="hsl(var(--primary))" stopOpacity={0} />
                </linearGradient>
              </defs>
              <Area
                type="monotone"
                dataKey="v"
                stroke="hsl(var(--primary))"
                strokeWidth={2}
                fill="url(#sparkGradient)"
                dot={false}
              />
            </AreaChart>
          </ResponsiveContainer>
        </div>
      )}
    </div>
  )
}

export function KPICards() {
  return (
    <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
      <KPICard
        title="Total Revenue"
        value={"\u20B924,84,520"}
        change="+12.5%"
        changeType="up"
        icon={IndianRupee}
        showSparkline
      />
      <KPICard
        title="Average Margin"
        value="34.8%"
        change="+2.4%"
        changeType="up"
        icon={Percent}
      />
      <KPICard
        title="Profit Uplift"
        value={"\u20B91,82,300"}
        change="+8.7%"
        changeType="up"
        icon={TrendingUp}
        variant="success"
      />
      <KPICard
        title="Slow-Moving Stock"
        value="42 SKUs"
        change="-5.2%"
        changeType="down"
        icon={PackageX}
        variant="warning"
      />
    </div>
  )
}
