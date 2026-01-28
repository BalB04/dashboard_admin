"use client"

import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import { Button } from "@/components/ui/button"

export function Navbar() {
  return (
    <header className="sticky top-0 z-20 w-full border-b bg-background/80 backdrop-blur">
      <div className="mx-auto flex h-16 w-full max-w-6xl items-center gap-4 px-6">
        <div className="flex items-center gap-2 lg:hidden">
          <span className="text-sm font-semibold">Dashboard</span>
        </div>
        <div className="hidden text-sm font-semibold lg:block">Overview</div>
        <div className="ml-auto flex items-center gap-3">
          <div className="flex items-center gap-2 rounded-full border px-2 py-1">
            <span className="h-7 w-7 rounded-full bg-muted" />
            <div className="text-xs">
              <div className="font-medium">Admin</div>
              <div className="text-muted-foreground">admin@demo.id</div>
            </div>
          </div>
          <Button variant="outline" size="sm">
            Import CSV
          </Button>
          <DropdownMenu>
            <DropdownMenuTrigger
              render={<Button variant="outline" size="sm" />}
            >
              Export
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end">
              <DropdownMenuItem>Export to CSV</DropdownMenuItem>
              <DropdownMenuItem>Export to XLSX</DropdownMenuItem>
              <DropdownMenuItem>Export to PDF</DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
          <div className="rounded-full border px-3 py-1 text-xs text-muted-foreground">
            28/01/2026
          </div>
        </div>
      </div>
    </header>
  )
}
