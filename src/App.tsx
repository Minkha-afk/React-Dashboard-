import { DashboardLayout } from "@/components/dashboard-layout"
import { RevenueSection } from "@/components/revenue-section"
import { UserPerformance } from "@/components/user-performance"
import { PlatformList } from "@/components/platform-list"
import { DealsChart } from "@/components/deals-chart"
import { DataTable } from "@/components/data-table"
import { PlatformValueChart } from "@/components/platform-value-chart"
import { SalesDynamic } from "@/components/sales-dynamic"

export default function App() {
  return (
    <DashboardLayout>
      <div className="p-6 space-y-4">
        <RevenueSection />
        <UserPerformance />

        <div className="grid grid-cols-[1fr_1fr_1.5fr] gap-4 items-start">
          <PlatformList />
          <DealsChart />
          <DataTable />
        </div>

        <div className="grid grid-cols-[1.5fr_1fr] gap-4">
          <PlatformValueChart />
          <SalesDynamic />
        </div>
      </div>
    </DashboardLayout>
  )
}
