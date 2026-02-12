"use client"

import { Sparkles, ArrowUpRight, ArrowDownRight, Check } from "lucide-react"
import { ConfidenceScore } from "./confidence-score"
import { Button } from "@/components/ui/button"
import { cn } from "@/lib/utils"
import { useState } from "react"

const products = [
  {
    id: 1,
    name: "Wireless Noise-Cancelling Headphones",
    sku: "WNC-4420",
    image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=80&h=80&fit=crop",
    currentPrice: 89.99,
    competitorPrice: 84.99,
    aiPrice: 82.49,
    confidence: 94,
    direction: "down" as const,
  },
  {
    id: 2,
    name: "Premium Yoga Mat Pro",
    sku: "YMP-1105",
    image: "https://images.unsplash.com/photo-1592432678016-e910b452f9a2?w=80&h=80&fit=crop",
    currentPrice: 45.00,
    competitorPrice: 49.99,
    aiPrice: 47.99,
    confidence: 87,
    direction: "up" as const,
  },
  {
    id: 3,
    name: "Smart Fitness Tracker Band",
    sku: "SFT-3302",
    image: "https://images.unsplash.com/photo-1575311373937-040b8e1fd5b6?w=80&h=80&fit=crop",
    currentPrice: 129.99,
    competitorPrice: 119.99,
    aiPrice: 117.49,
    confidence: 91,
    direction: "down" as const,
  },
  {
    id: 4,
    name: "Organic Coffee Beans 1kg",
    sku: "OCB-7789",
    image: "https://images.unsplash.com/photo-1559056199-641a0ac8b55e?w=80&h=80&fit=crop",
    currentPrice: 24.99,
    competitorPrice: 27.50,
    aiPrice: 26.49,
    confidence: 78,
    direction: "up" as const,
  },
  {
    id: 5,
    name: "Ergonomic Office Chair",
    sku: "EOC-5518",
    image: "https://images.unsplash.com/photo-1580480055273-228ff5388ef8?w=80&h=80&fit=crop",
    currentPrice: 349.00,
    competitorPrice: 329.99,
    aiPrice: 319.99,
    confidence: 85,
    direction: "down" as const,
  },
  {
    id: 6,
    name: "Portable Bluetooth Speaker",
    sku: "PBS-9921",
    image: "https://images.unsplash.com/photo-1608043152269-423dbba4e7e1?w=80&h=80&fit=crop",
    currentPrice: 59.99,
    competitorPrice: 54.99,
    aiPrice: 52.99,
    confidence: 92,
    direction: "down" as const,
  },
]

export function PricingTable() {
  const [applied, setApplied] = useState<Set<number>>(new Set())

  const handleApply = (id: number) => {
    setApplied((prev) => new Set(prev).add(id))
  }

  return (
    <div className="overflow-hidden rounded-xl border border-[hsl(var(--glass-border))] bg-[hsl(var(--glass))] backdrop-blur-xl">
      <div className="flex items-center justify-between border-b border-border px-5 py-4">
        <div>
          <h2 className="text-base font-semibold text-foreground">Pricing Strategy Console</h2>
          <p className="mt-0.5 text-sm text-muted-foreground">
            AI-optimized pricing suggestions across {products.length} products
          </p>
        </div>
        <div className="flex items-center gap-2">
          <span className="hidden items-center gap-1.5 rounded-full bg-primary/10 px-3 py-1 text-xs font-medium text-primary sm:flex">
            <Sparkles className="h-3 w-3" />
            Live Analysis
          </span>
        </div>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full min-w-[800px]">
          <thead>
            <tr className="border-b border-border">
              <th className="px-5 py-3 text-left text-xs font-semibold uppercase tracking-wider text-muted-foreground">Product</th>
              <th className="px-5 py-3 text-right text-xs font-semibold uppercase tracking-wider text-muted-foreground">Current Price</th>
              <th className="px-5 py-3 text-right text-xs font-semibold uppercase tracking-wider text-muted-foreground">Competitor</th>
              <th className="px-5 py-3 text-right text-xs font-semibold uppercase tracking-wider text-muted-foreground">AI Suggested</th>
              <th className="px-5 py-3 text-center text-xs font-semibold uppercase tracking-wider text-muted-foreground">Confidence</th>
              <th className="px-5 py-3 text-right text-xs font-semibold uppercase tracking-wider text-muted-foreground">Action</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-border">
            {products.map((product) => (
              <tr
                key={product.id}
                className="group transition-colors hover:bg-muted/30"
              >
                {/* Product Name + Thumbnail */}
                <td className="px-5 py-4">
                  <div className="flex items-center gap-3">
                    <img
                      src={product.image}
                      alt={product.name}
                      crossOrigin="anonymous"
                      className="h-10 w-10 rounded-lg object-cover"
                    />
                    <div>
                      <p className="text-sm font-medium text-foreground">{product.name}</p>
                      <p className="text-xs text-muted-foreground font-mono">{product.sku}</p>
                    </div>
                  </div>
                </td>

                {/* Current Price */}
                <td className="px-5 py-4 text-right">
                  <span className="text-sm font-medium text-foreground font-mono">
                    {'\u20B9'}{product.currentPrice.toFixed(2)}
                  </span>
                </td>

                {/* Competitor Price */}
                <td className="px-5 py-4 text-right">
                  <span className="text-sm text-muted-foreground font-mono">
                    {'\u20B9'}{product.competitorPrice.toFixed(2)}
                  </span>
                </td>

                {/* AI Suggested Price */}
                <td className="px-5 py-4 text-right">
                  <div className="flex items-center justify-end gap-2">
                    <span className={cn(
                      "text-sm font-semibold font-mono",
                      product.direction === "up" ? "text-emerald-500" : "text-primary"
                    )}>
                      {'\u20B9'}{product.aiPrice.toFixed(2)}
                    </span>
                    <span className="animate-pulse-ai inline-flex items-center gap-1 rounded-full bg-primary/15 px-2 py-0.5 text-[10px] font-bold uppercase tracking-wider text-primary">
                      <Sparkles className="h-2.5 w-2.5" />
                      AI
                    </span>
                    {product.direction === "up" ? (
                      <ArrowUpRight className="h-3.5 w-3.5 text-emerald-500" />
                    ) : (
                      <ArrowDownRight className="h-3.5 w-3.5 text-primary" />
                    )}
                  </div>
                </td>

                {/* Confidence Score */}
                <td className="px-5 py-4">
                  <div className="flex justify-center">
                    <ConfidenceScore score={product.confidence} />
                  </div>
                </td>

                {/* Action */}
                <td className="px-5 py-4 text-right">
                  {applied.has(product.id) ? (
                    <span className="inline-flex items-center gap-1.5 rounded-lg bg-emerald-500/10 px-3 py-1.5 text-xs font-medium text-emerald-500">
                      <Check className="h-3.5 w-3.5" />
                      Applied
                    </span>
                  ) : (
                    <Button
                      size="sm"
                      onClick={() => handleApply(product.id)}
                      className="bg-primary text-primary-foreground hover:bg-primary/90"
                    >
                      Review & Apply
                    </Button>
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  )
}
