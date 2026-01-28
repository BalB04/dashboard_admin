import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import { PieChart } from "@/components/charts/pie-chart"
import { BarChart } from "@/components/charts/bar-chart"
import { ChartContainer } from "@/components/ui/chart"
import { Sparkline } from "@/components/charts/sparkline"

const stats = [
  {
    label: "Total Poin Pelanggan",
    current: "89.000.000.000",
    last: "78.000.000.000",
    trend: [
      { label: "1", value: 12 },
      { label: "5", value: 18 },
      { label: "10", value: 16 },
      { label: "15", value: 22 },
      { label: "20", value: 19 },
      { label: "25", value: 26 },
      { label: "30", value: 24 },
    ],
  },
  {
    label: "Total Transaksi",
    current: "42.500.000.000",
    last: "39.000.000.000",
    trend: [
      { label: "1", value: 10 },
      { label: "5", value: 12 },
      { label: "10", value: 14 },
      { label: "15", value: 18 },
      { label: "20", value: 17 },
      { label: "25", value: 21 },
      { label: "30", value: 20 },
    ],
  },
  {
    label: "Total Poin",
    current: "21.700.000.000",
    last: "19.600.000.000",
    trend: [
      { label: "1", value: 8 },
      { label: "5", value: 11 },
      { label: "10", value: 9 },
      { label: "15", value: 13 },
      { label: "20", value: 12 },
      { label: "25", value: 15 },
      { label: "30", value: 14 },
    ],
  },
  {
    label: "Total Redeemer",
    current: "9.200.000.000",
    last: "8.100.000.000",
    trend: [
      { label: "1", value: 6 },
      { label: "5", value: 8 },
      { label: "10", value: 7 },
      { label: "15", value: 9 },
      { label: "20", value: 8 },
      { label: "25", value: 10 },
      { label: "30", value: 9 },
    ],
  },
]

const tableColumns = [
  "ID",
  "Nama",
  "Kategori",
  "Status",
  "Poin",
  "Transaksi",
  "Tanggal",
  "Catatan",
]

const tableRowsA = [
  ["TRX-001", "Andi", "Retail", "Sukses", "120", "4", "2026-01-10", "Baru"],
  ["TRX-002", "Sari", "Grosir", "Sukses", "98", "3", "2026-01-11", "Aktif"],
  ["TRX-003", "Budi", "Retail", "Pending", "76", "2", "2026-01-12", "Review"],
  ["TRX-004", "Lina", "Grosir", "Sukses", "140", "5", "2026-01-13", "VIP"],
  ["TRX-005", "Rico", "Retail", "Gagal", "0", "1", "2026-01-14", "Cek ulang"],
]

const tableRowsB = [
  ["RD-101", "Citra", "Voucher", "Sukses", "55", "1", "2026-01-15", "Redeem"],
  ["RD-102", "Dian", "Hadiah", "Sukses", "80", "1", "2026-01-16", "Redeem"],
  ["RD-103", "Fajar", "Voucher", "Pending", "35", "1", "2026-01-17", "Validasi"],
  ["RD-104", "Hana", "Hadiah", "Sukses", "120", "2", "2026-01-18", "Redeem"],
  ["RD-105", "Ivan", "Voucher", "Gagal", "0", "1", "2026-01-19", "Cek ulang"],
]

const pieData = [
  { label: "Retail", value: 45, colorVar: "retail" },
  { label: "Grosir", value: 25, colorVar: "grosir" },
  { label: "Online", value: 20, colorVar: "online" },
  { label: "Kemitraan", value: 10, colorVar: "kemitraan" },
]

const pieConfig = {
  retail: { label: "Retail", color: "var(--chart-1)" },
  grosir: { label: "Grosir", color: "var(--chart-2)" },
  online: { label: "Online", color: "var(--chart-3)" },
  kemitraan: { label: "Kemitraan", color: "var(--chart-4)" },
}

const barData = [
  { label: "W1", value: 12 },
  { label: "W2", value: 18 },
  { label: "W3", value: 10 },
  { label: "W4", value: 22 },
  { label: "W5", value: 16 },
  { label: "W6", value: 24 },
]

const barConfig = {
  transaksi: { label: "Transaksi", color: "var(--chart-5)" },
}

export function OverviewPage() {
  return (
    <main className="mx-auto flex w-full max-w-6xl flex-col gap-8 p-6">
      <header className="space-y-1">
        <h1 className="text-2xl font-semibold tracking-tight">Dashboard</h1>
        <p className="text-muted-foreground text-sm">
          Ringkasan performa bulan ini vs bulan lalu.
        </p>
      </header>

      <section className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {stats.map((stat) => (
          <Card key={stat.label}>
            <CardHeader className="pb-2">
              <CardDescription>{stat.label}</CardDescription>
            </CardHeader>
            <CardContent className="space-y-3">
              <div>
                <div className="text-xs text-muted-foreground">Bulan ini</div>
                <div className="text-2xl font-semibold text-foreground">
                  {stat.current}
                </div>
                <div className="text-xs text-muted-foreground">
                  Bulan lalu {stat.last}
                </div>
              </div>
              <div className="border-t pt-3">
                <Sparkline data={stat.trend} color="var(--chart-2)" />
              </div>
            </CardContent>
          </Card>
        ))}
      </section>

      <section className="grid gap-4 lg:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle>Distribusi Poin</CardTitle>
            <CardDescription>Pie chart kategori bulan ini</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="bg-muted/30 rounded-lg border border-dashed p-4">
              <ChartContainer config={pieConfig}>
                <div className="flex flex-col gap-6 md:flex-row">
                  <div className="min-w-[160px] space-y-3">
                    {pieData.map((item) => (
                      <div key={item.label} className="flex items-center gap-2 text-sm">
                        <span
                          className="h-2.5 w-2.5 rounded-full"
                          style={{ backgroundColor: `var(--color-${item.colorVar})` }}
                        />
                        <span className="text-muted-foreground">{item.label}</span>
                        <span className="ml-auto font-medium text-foreground">{item.value}</span>
                      </div>
                    ))}
                  </div>
                  <div className="flex-1">
                    <PieChart data={pieData} />
                  </div>
                </div>
              </ChartContainer>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardHeader>
            <CardTitle>Tren Transaksi</CardTitle>
            <CardDescription>Bar chart 30 hari terakhir</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="bg-muted/30 rounded-lg border border-dashed p-4">
              <ChartContainer config={barConfig}>
                <BarChart data={barData} />
              </ChartContainer>
            </div>
          </CardContent>
        </Card>
      </section>

      <section className="grid gap-6">
        <Card>
          <CardHeader>
            <CardTitle>Daftar Transaksi</CardTitle>
            <CardDescription>Contoh tabel 8 kolom</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="overflow-x-auto">
              <table className="w-full min-w-[800px] border-collapse text-sm">
                <thead className="bg-muted/40 text-muted-foreground">
                  <tr>
                    {tableColumns.map((col) => (
                      <th
                        key={col}
                        className="border-b px-3 py-2 text-left font-medium"
                      >
                        {col}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {tableRowsA.map((row) => (
                    <tr key={row[0]} className="hover:bg-muted/30">
                      {row.map((cell, index) => (
                        <td key={`${row[0]}-${index}`} className="border-b px-3 py-2">
                          {cell}
                        </td>
                      ))}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Daftar Redeemer</CardTitle>
            <CardDescription>Contoh tabel 8 kolom</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="overflow-x-auto">
              <table className="w-full min-w-[800px] border-collapse text-sm">
                <thead className="bg-muted/40 text-muted-foreground">
                  <tr>
                    {tableColumns.map((col) => (
                      <th
                        key={`b-${col}`}
                        className="border-b px-3 py-2 text-left font-medium"
                      >
                        {col}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {tableRowsB.map((row) => (
                    <tr key={row[0]} className="hover:bg-muted/30">
                      {row.map((cell, index) => (
                        <td key={`${row[0]}-${index}`} className="border-b px-3 py-2">
                          {cell}
                        </td>
                      ))}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </CardContent>
        </Card>
      </section>
    </main>
  )
}
