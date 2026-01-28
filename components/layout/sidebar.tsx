"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"
import { useState } from "react"
import { Button } from "@/components/ui/button"

const navItems = [
  { label: "Overview", href: "/" },
  { label: "Operational", href: "/operational" },
]

export function Sidebar() {
  const pathname = usePathname()
  const [collapsed, setCollapsed] = useState(false)

  return (
    <>
      <aside
        className={`sticky top-0 hidden h-screen flex-col border-r bg-card px-4 py-6 lg:flex ${
          collapsed ? "w-20" : "w-64"
        }`}
      >
        <div className="flex items-center justify-between gap-2 px-2">
          {collapsed ? (
            <div className="group relative">
              <div className="h-8 w-8 rounded-lg bg-muted transition-opacity group-hover:opacity-0" />
              <Button
                variant="ghost"
                size="icon"
                aria-label="Expand sidebar"
                onClick={() => setCollapsed(false)}
                className="absolute inset-0 opacity-0 transition-opacity group-hover:opacity-100"
              >
                <span className="text-xs">|||</span>
              </Button>
            </div>
          ) : (
            <>
              <div className="flex items-center gap-3 text-lg font-semibold tracking-tight">
                <div className="h-8 w-8 rounded-lg bg-muted" />
                <span>Dashboard</span>
              </div>
              <Button
                variant="ghost"
                size="icon"
                aria-label="Collapse sidebar"
                onClick={() => setCollapsed(true)}
              >
                <span className="text-xs">|||</span>
              </Button>
            </>
          )}
        </div>
        <nav className={`mt-6 flex flex-col gap-2 text-sm ${collapsed ? "items-center" : ""}`}>
          {navItems.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className={`rounded-lg px-3 py-2 transition ${
                pathname === item.href
                  ? "bg-muted text-foreground"
                  : "text-muted-foreground hover:bg-muted/60 hover:text-foreground"
              } ${collapsed ? "w-12 text-center" : "w-full"}`}
              aria-label={item.label}
            >
              {collapsed ? (
                <span className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-muted text-xs font-semibold">
                  {item.label === "Overview" ? "OV" : "OP"}
                </span>
              ) : (
                item.label
              )}
            </Link>
          ))}
        </nav>
        {!collapsed && (
          <div className="mt-auto rounded-lg bg-muted/40 px-3 py-3 text-xs text-muted-foreground">
            <div className="font-medium text-foreground">Ringkasan Bulan Ini</div>
            <div className="mt-1">120 poin pelanggan</div>
            <div>95 poin bulan lalu</div>
          </div>
        )}
      </aside>
      <aside className="fixed inset-x-0 bottom-0 z-30 flex items-center justify-between border-t bg-background px-4 py-3 lg:hidden">
        {navItems.map((item) => (
          <Link
            key={item.href}
            href={item.href}
            className={`rounded-lg px-3 py-2 text-sm transition ${
              pathname === item.href
                ? "bg-muted text-foreground"
                : "text-muted-foreground hover:bg-muted/60 hover:text-foreground"
            }`}
          >
            {item.label}
          </Link>
        ))}
      </aside>
    </>
  )
}
