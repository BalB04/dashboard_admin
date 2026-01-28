"use client"

import * as React from "react"
import * as d3 from "d3"

type LineDatum = {
  label: string
  value: number
}

type LineChartProps = {
  data: LineDatum[]
  height?: number
}

export function LineChart({ data, height = 240 }: LineChartProps) {
  const svgRef = React.useRef<SVGSVGElement | null>(null)

  React.useEffect(() => {
    const svg = d3.select(svgRef.current)
    if (!svgRef.current) return

    const width = 520
    const margin = { top: 16, right: 20, bottom: 32, left: 36 }
    const innerWidth = width - margin.left - margin.right
    const innerHeight = height - margin.top - margin.bottom

    svg.selectAll("*").remove()

    svg
      .attr("viewBox", `0 0 ${width} ${height}`)
      .attr("width", "100%")
      .attr("height", height)

    const g = svg.append("g").attr("transform", `translate(${margin.left}, ${margin.top})`)

    const x = d3
      .scalePoint<string>()
      .domain(data.map((d) => d.label))
      .range([0, innerWidth])
      .padding(0.4)

    const yMax = d3.max(data, (d) => d.value) ?? 0
    const y = d3.scaleLinear().domain([0, yMax]).nice().range([innerHeight, 0])

    const line = d3
      .line<LineDatum>()
      .x((d) => x(d.label) ?? 0)
      .y((d) => y(d.value))
      .curve(d3.curveMonotoneX)

    g.append("g")
      .attr("transform", `translate(0, ${innerHeight})`)
      .call(d3.axisBottom(x).tickSizeOuter(0))
      .call((axis) => axis.selectAll("text").attr("font-size", 10))

    g.append("g")
      .call(d3.axisLeft(y).ticks(4).tickSizeOuter(0))
      .call((axis) => axis.selectAll("text").attr("font-size", 10))

    g.append("path")
      .datum(data)
      .attr("fill", "none")
      .attr("stroke", "currentColor")
      .attr("stroke-width", 2)
      .attr("d", line)

    g.selectAll("circle")
      .data(data)
      .join("circle")
      .attr("cx", (d) => x(d.label) ?? 0)
      .attr("cy", (d) => y(d.value))
      .attr("r", 3)
      .attr("fill", "currentColor")
  }, [data, height])

  return <svg ref={svgRef} role="img" aria-label="Line chart" />
}
