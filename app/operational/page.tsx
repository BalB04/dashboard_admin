import { Navbar } from "@/components/layout/navbar"
import { Sidebar } from "@/components/layout/sidebar"
import { OverviewPage } from "@/components/dashboard/overview"

export default function OperationalPage() {
  return (
    <div className="bg-muted/10 min-h-screen">
      <div className="flex flex-col lg:flex-row">
        <Sidebar />
        <div className="flex min-h-screen flex-1 flex-col pb-16 lg:pb-0">
          <Navbar />
          <OverviewPage />
        </div>
      </div>
    </div>
  )
}
