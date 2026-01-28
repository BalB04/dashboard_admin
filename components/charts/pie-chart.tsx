"use client"

import * as React from "react"
import {
  Pie,
  PieChart as RechartsPieChart,
  ResponsiveContainer,
  Tooltip,
  Cell,
  Sector,
} from "recharts"

type PieDatum = {
  label: string
  value: number
  colorVar: string
}

type PieChartProps = {
  data: PieDatum[]
}

export function PieChart({ data }: PieChartProps) {
  const [activeIndex, setActiveIndex] = React.useState<number | null>(null)

  return (
    <div className="h-56 w-full">
      <ResponsiveContainer>
        <RechartsPieChart>
          <Tooltip
            cursor={{ fill: "rgba(0, 0, 0, 0.04)" }}
            contentStyle={{ borderRadius: 8, border: "1px solid var(--border)" }}
          />
          <Pie
            data={data}
            dataKey="value"
            nameKey="label"
            innerRadius={52}
            outerRadius={80}
            stroke="var(--card)"
            activeIndex={activeIndex ?? undefined}
            activeShape={(props) => (
              <Sector
                {...props}
                outerRadius={(props.outerRadius ?? 0) + 6}
              />
            )}
            onMouseLeave={() => setActiveIndex(null)}
          >
            {data.map((entry, index) => (
              <Cell
                key={entry.label}
                fill={`var(--color-${entry.colorVar})`}
                onMouseEnter={() => setActiveIndex(index)}
              />
            ))}
          </Pie>
        </RechartsPieChart>
      </ResponsiveContainer>
    </div>
  )
}
