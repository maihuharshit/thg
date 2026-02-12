"use client"

import { Button } from "@/components/ui/button"
import { cn } from "@/lib/utils"
import {
  X,
  Mail,
  Phone,
  MapPin,
  Building2,
  Calendar,
  Shield,
  CreditCard,
  LogOut,
  ChevronRight,
  Camera,
  Edit3,
} from "lucide-react"
import { useEffect, useState } from "react"

const profileData = {
  name: "Sahil Patel",
  initials: "SP",
  role: "Senior Pricing Analyst",
  email: "sahil.patel@smarterprice.ai",
  phone: "+91 98765 43210",
  location: "Mumbai, India",
  company: "SmarterPrice AI",
  joined: "March 2024",
  plan: "Enterprise",
  productsManaged: 1248,
  pricingRulesActive: 36,
  revenueOptimized: "42,80,000",
}

const menuItems = [
  { icon: Edit3, label: "Edit Profile", desc: "Update your personal details" },
  { icon: Shield, label: "Security", desc: "Password & two-factor auth" },
  { icon: CreditCard, label: "Billing", desc: "Manage subscription & invoices" },
]

export function ProfilePanel({ open, onClose }: { open: boolean; onClose: () => void }) {
  const [animateIn, setAnimateIn] = useState(false)

  useEffect(() => {
    if (open) {
      requestAnimationFrame(() => setAnimateIn(true))
    } else {
      setAnimateIn(false)
    }
  }, [open])

  useEffect(() => {
    if (!open) return
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose()
    }
    document.addEventListener("keydown", handleKey)
    return () => document.removeEventListener("keydown", handleKey)
  }, [open, onClose])

  if (!open) return null

  return (
    <div className="fixed inset-0 z-50 flex justify-end">
      <div
        className={cn(
          "fixed inset-0 bg-background/60 backdrop-blur-sm transition-opacity duration-300",
          animateIn ? "opacity-100" : "opacity-0"
        )}
        onClick={onClose}
      />

      <aside
        className={cn(
          "relative z-10 flex h-full w-full max-w-md flex-col border-l border-border bg-card shadow-2xl transition-transform duration-300 ease-out",
          animateIn ? "translate-x-0" : "translate-x-full"
        )}
      >
        {/* Header */}
        <div className="flex items-center justify-between border-b border-border px-6 py-4">
          <h2 className="text-base font-semibold text-foreground">Profile</h2>
          <button
            onClick={onClose}
            className="flex h-8 w-8 items-center justify-center rounded-lg text-muted-foreground transition-colors hover:bg-muted hover:text-foreground"
            aria-label="Close profile"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto">
          {/* Avatar + Name */}
          <div className="flex flex-col items-center gap-3 px-6 pb-6 pt-8">
            <div className="group relative">
              <div className="flex h-20 w-20 items-center justify-center rounded-full bg-primary/10 text-2xl font-bold text-primary ring-4 ring-primary/20">
                {profileData.initials}
              </div>
              <button
                className="absolute -bottom-1 -right-1 flex h-8 w-8 items-center justify-center rounded-full bg-primary text-primary-foreground shadow-lg transition-transform hover:scale-110"
                aria-label="Change photo"
              >
                <Camera className="h-3.5 w-3.5" />
              </button>
            </div>
            <div className="text-center">
              <h3 className="text-lg font-semibold text-foreground">{profileData.name}</h3>
              <p className="text-sm text-muted-foreground">{profileData.role}</p>
            </div>
            <span className="inline-flex items-center rounded-full bg-primary/10 px-3 py-1 text-xs font-medium text-primary">
              {profileData.plan} Plan
            </span>
          </div>

          {/* Stats */}
          <div className="mx-6 grid grid-cols-3 gap-3 rounded-xl border border-border bg-muted/50 p-4">
            <div className="text-center">
              <p className="text-lg font-bold text-foreground">{profileData.productsManaged.toLocaleString("en-IN")}</p>
              <p className="text-[11px] text-muted-foreground">Products</p>
            </div>
            <div className="border-x border-border text-center">
              <p className="text-lg font-bold text-foreground">{profileData.pricingRulesActive}</p>
              <p className="text-[11px] text-muted-foreground">Active Rules</p>
            </div>
            <div className="text-center">
              <p className="text-lg font-bold text-emerald-500">{"\u20B9"}{profileData.revenueOptimized}</p>
              <p className="text-[11px] text-muted-foreground">Optimized</p>
            </div>
          </div>

          {/* Contact Info */}
          <div className="mx-6 mt-6 space-y-1">
            <p className="mb-2 text-[11px] font-semibold uppercase tracking-wider text-muted-foreground">Contact Info</p>
            <InfoRow icon={Mail} label={profileData.email} />
            <InfoRow icon={Phone} label={profileData.phone} />
            <InfoRow icon={MapPin} label={profileData.location} />
            <InfoRow icon={Building2} label={profileData.company} />
            <InfoRow icon={Calendar} label={`Joined ${profileData.joined}`} />
          </div>

          {/* Quick Actions */}
          <div className="mx-6 mt-6 space-y-1">
            <p className="mb-2 text-[11px] font-semibold uppercase tracking-wider text-muted-foreground">Settings</p>
            {menuItems.map((item) => (
              <button
                key={item.label}
                className="flex w-full items-center gap-3 rounded-lg px-3 py-3 text-left transition-colors hover:bg-muted"
              >
                <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-muted text-muted-foreground">
                  <item.icon className="h-4 w-4" />
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-medium text-foreground">{item.label}</p>
                  <p className="text-xs text-muted-foreground">{item.desc}</p>
                </div>
                <ChevronRight className="h-4 w-4 shrink-0 text-muted-foreground" />
              </button>
            ))}
          </div>
        </div>

        {/* Footer */}
        <div className="border-t border-border px-6 py-4">
          <Button
            variant="outline"
            className="w-full gap-2 border-destructive/30 text-destructive hover:bg-destructive/10 hover:text-destructive"
          >
            <LogOut className="h-4 w-4" />
            Sign Out
          </Button>
        </div>
      </aside>
    </div>
  )
}

function InfoRow({ icon: Icon, label }: { icon: React.ElementType; label: string }) {
  return (
    <div className="flex items-center gap-3 rounded-lg px-3 py-2">
      <Icon className="h-4 w-4 shrink-0 text-muted-foreground" />
      <span className="text-sm text-foreground">{label}</span>
    </div>
  )
}
