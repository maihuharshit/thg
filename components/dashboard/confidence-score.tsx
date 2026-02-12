"use client"

import { cn } from "@/lib/utils"

export function ConfidenceScore({ score }: { score: number }) {
  const radius = 18
  const circumference = 2 * Math.PI * radius
  const offset = circumference - (score / 100) * circumference

  const color =
    score >= 80
      ? "text-emerald-500"
      : score >= 60
        ? "text-primary"
        : "text-amber-500"

  const strokeColor =
    score >= 80
      ? "stroke-emerald-500"
      : score >= 60
        ? "stroke-[hsl(var(--primary))]"
        : "stroke-amber-500"

  return (
    <div className="relative flex h-12 w-12 items-center justify-center">
      <svg className="h-12 w-12 -rotate-90" viewBox="0 0 44 44">
        <circle
          cx="22"
          cy="22"
          r={radius}
          fill="none"
          strokeWidth="3"
          className="stroke-muted"
        />
        <circle
          cx="22"
          cy="22"
          r={radius}
          fill="none"
          strokeWidth="3"
          strokeLinecap="round"
          strokeDasharray={circumference}
          strokeDashoffset={offset}
          className={cn("transition-all duration-700", strokeColor)}
        />
      </svg>
      <span className={cn("absolute text-xs font-bold", color)}>
        {score}
      </span>
    </div>
  )
}
