"use client"

import {
  ResponsiveContainer,
  ComposedChart,
  Area,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
} from "recharts"

const data = [
  { month: "Jan", price: 65, demand: 820 },
  { month: "Feb", price: 59, demand: 920 },
  { month: "Mar", price: 72, demand: 780 },
  { month: "Apr", price: 68, demand: 860 },
  { month: "May", price: 54, demand: 1050 },
  { month: "Jun", price: 62, demand: 940 },
  { month: "Jul", price: 78, demand: 720 },
  { month: "Aug", price: 71, demand: 810 },
  { month: "Sep", price: 56, demand: 990 },
  { month: "Oct", price: 63, demand: 880 },
  { month: "Nov", price: 49, demand: 1120 },
  { month: "Dec", price: 58, demand: 1010 },
]

function CustomTooltip({ active, payload, label }: { active?: boolean; payload?: Array<{ value: number; dataKey: string; color: string }>; label?: string }) {
  if (!active || !payload) return null

  return (
    <div className="rounded-lg border border-border bg-card/95 px-4 py-3 shadow-xl backdrop-blur-sm">
      <p className="mb-2 text-xs font-semibold text-foreground">{label}</p>
      {payload.map((entry, i) => (
        <div key={i} className="flex items-center gap-2 text-xs">
          <span
            className="h-2 w-2 rounded-full"
            style={{ backgroundColor: entry.color }}
          />
          <span className="text-muted-foreground">
            {entry.dataKey === "price" ? "Avg Price" : "Demand Units"}:
          </span>
          <span className="font-semibold text-foreground">
            {entry.dataKey === "price" ? `\u20B9${entry.value}` : entry.value.toLocaleString()}
          </span>
        </div>
      ))}
    </div>
  )
}

export function PriceDemandChart() {
  return (
    <div className="overflow-hidden rounded-xl border border-[hsl(var(--glass-border))] bg-[hsl(var(--glass))] p-5 backdrop-blur-xl">
      <div className="mb-4">
        <h2 className="text-base font-semibold text-foreground">Price vs Demand Correlation</h2>
        <p className="mt-0.5 text-sm text-muted-foreground">12-month analysis of pricing impact on demand volume</p>
      </div>

      <div className="h-[320px] w-full">
        <ResponsiveContainer width="100%" height="100%">
          <ComposedChart data={data} margin={{ top: 10, right: 10, left: -10, bottom: 0 }}>
            <defs>
              <linearGradient id="demandFill" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="hsl(var(--chart-2))" stopOpacity={0.3} />
                <stop offset="100%" stopColor="hsl(var(--chart-2))" stopOpacity={0.02} />
              </linearGradient>
            </defs>
            <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" opacity={0.5} />
            <XAxis
              dataKey="month"
              tick={{ fontSize: 12, fill: "hsl(var(--muted-foreground))" }}
              tickLine={false}
              axisLine={false}
            />
            <YAxis
              yAxisId="left"
              tick={{ fontSize: 12, fill: "hsl(var(--muted-foreground))" }}
              tickLine={false}
              axisLine={false}
              tickFormatter={(v: number) => `\u20B9${v}`}
            />
            <YAxis
              yAxisId="right"
              orientation="right"
              tick={{ fontSize: 12, fill: "hsl(var(--muted-foreground))" }}
              tickLine={false}
              axisLine={false}
            />
            <Tooltip content={<CustomTooltip />} />
            <Legend
              iconType="circle"
              iconSize={8}
              wrapperStyle={{ fontSize: 12, paddingTop: 12 }}
              formatter={(value: string) => (
                <span style={{ color: "hsl(var(--muted-foreground))" }}>
                  {value === "price" ? "Avg Price (\u20B9)" : "Demand (units)"}
                </span>
              )}
            />
            <Area
              yAxisId="right"
              type="monotone"
              dataKey="demand"
              stroke="hsl(var(--chart-2))"
              strokeWidth={2}
              fill="url(#demandFill)"
              dot={false}
              activeDot={{ r: 4, strokeWidth: 2 }}
            />
            <Bar
              yAxisId="left"
              dataKey="price"
              fill="hsl(var(--chart-1))"
              opacity={0.8}
              radius={[4, 4, 0, 0]}
              barSize={24}
            />
          </ComposedChart>
        </ResponsiveContainer>
      </div>
    </div>
  )
}
