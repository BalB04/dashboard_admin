"use client"

import * as React from "react"
import {
  Bar,
  BarChart as RechartsBarChart,
  CartesianGrid,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts"

type BarDatum = {
  label: string
  value: number
}

type BarChartProps = {
  data: BarDatum[]
}

export function BarChart({ data }: BarChartProps) {
  return (
    <div className="h-56 w-full">
      <ResponsiveContainer>
        <RechartsBarChart data={data}>
          <CartesianGrid strokeDasharray="4 4" className="stroke-border/60" />
          <XAxis dataKey="label" tickLine={false} axisLine={false} fontSize={11} />
          <YAxis tickLine={false} axisLine={false} fontSize={11} />
          <Tooltip
            cursor={{ fill: "rgba(0, 0, 0, 0.04)" }}
            contentStyle={{ borderRadius: 8, border: "1px solid var(--border)" }}
          />
          <Bar dataKey="value" fill="var(--color-transaksi)" radius={[6, 6, 0, 0]} />
        </RechartsBarChart>
      </ResponsiveContainer>
    </div>
  )
}
