"use client"

import * as React from "react"

import { cn } from "@/lib/utils"

export type ChartConfig = Record<
  string,
  {
    label: string
    color: string
  }
>

type ChartContainerProps = {
  config: ChartConfig
  className?: string
  children: React.ReactNode
}

export function ChartContainer({ config, className, children }: ChartContainerProps) {
  const id = React.useId()
  const cssVars = Object.entries(config)
    .map(([key, item]) => `--color-${key}: ${item.color};`)
    .join("")

  return (
    <div data-chart={id} className={cn("w-full", className)}>
      <style>{`[data-chart="${id}"]{${cssVars}}`}</style>
      {children}
    </div>
  )
}
