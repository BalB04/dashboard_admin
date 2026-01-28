"use client"

import * as React from "react"
import {
  Line,
  LineChart,
  ResponsiveContainer,
  Tooltip,
} from "recharts"

type SparkDatum = {
  label: string
  value: number
}

type SparklineProps = {
  data: SparkDatum[]
  color?: string
}

export function Sparkline({ data, color = "var(--color-primary)" }: SparklineProps) {
  return (
    <div className="h-16 w-full">
      <ResponsiveContainer>
        <LineChart data={data}>
          <Tooltip
            cursor={{ stroke: "var(--border)" }}
            contentStyle={{ borderRadius: 8, border: "1px solid var(--border)" }}
            labelStyle={{ fontSize: 10 }}
            itemStyle={{ fontSize: 10 }}
          />
          <Line
            type="monotone"
            dataKey="value"
            stroke={color}
            strokeWidth={2}
            dot={false}
          />
        </LineChart>
      </ResponsiveContainer>
    </div>
  )
}
