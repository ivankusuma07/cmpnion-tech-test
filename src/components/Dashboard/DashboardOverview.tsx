import type { Order, ServiceType } from '../../types/order'
import MetricCard from './MetricCard'

interface DashboardMetrics {
  activeGuests: number
  pendingOrders: number
  revenueToday: number
  completedOrders: number
  avgOrderValue: number
  topServices: { service: ServiceType; count: number }[]
}

function computeMetrics(orders: Order[]): DashboardMetrics {
  const active = new Set(
    orders
      .filter((o) => o.status !== 'Completed' && o.status !== 'Cancelled')
      .map((o) => o.guestName)
  )

  const pending = orders.filter((o) => o.status === 'New' || o.status === 'Acknowledged').length
  const completed = orders.filter((o) => o.status === 'Completed').length
  const paid = orders.filter((o) => o.amount > 0)
  const totalRevenue = paid.reduce((sum, o) => sum + o.amount, 0)
  const avgValue = paid.length > 0 ? Math.round(totalRevenue / paid.length) : 0

  const serviceCount = new Map<ServiceType, number>()
  for (const o of orders) {
    serviceCount.set(o.service, (serviceCount.get(o.service) ?? 0) + 1)
  }
  const topServices = [...serviceCount.entries()]
    .sort((a, b) => b[1] - a[1])
    .slice(0, 3)
    .map(([service, count]) => ({ service, count }))

  return {
    activeGuests: active.size,
    pendingOrders: pending,
    revenueToday: totalRevenue,
    completedOrders: completed,
    avgOrderValue: avgValue,
    topServices,
  }
}

const icons = {
  users: (
    <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0z" />
    </svg>
  ),
  clock: (
    <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
    </svg>
  ),
  revenue: (
    <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
    </svg>
  ),
  check: (
    <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
    </svg>
  ),
  chart: (
    <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
    </svg>
  ),
}

interface DashboardOverviewProps {
  orders: Order[]
}

function DashboardOverview({ orders }: DashboardOverviewProps) {
  const metrics = computeMetrics(orders)

  return (
    <div>
      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4">
        <MetricCard label="Active Guests" value={metrics.activeGuests} icon={icons.users} />
        <MetricCard label="Pending Orders" value={metrics.pendingOrders} icon={icons.clock} />
        <MetricCard label="Revenue Today" value={`$${metrics.revenueToday}`} icon={icons.revenue} />
        <MetricCard label="Completed" value={metrics.completedOrders} icon={icons.check} />
        <MetricCard label="Avg Order Value" value={`$${metrics.avgOrderValue}`} icon={icons.chart} />
      </div>

      {metrics.topServices.length > 0 && (
        <div className="mt-6 rounded-xl border border-gray-200 bg-white p-5 shadow-sm">
          <h3 className="text-sm font-medium text-gray-500 mb-3">Top Selling Services</h3>
          <div className="flex flex-wrap gap-3">
            {metrics.topServices.map(({ service, count }) => (
              <div key={service} className="flex items-center gap-2 bg-blue-50 text-blue-700 rounded-full px-3 py-1.5 text-sm font-medium">
                <span>{service}</span>
                <span className="bg-blue-200 text-blue-800 rounded-full px-2 py-0.5 text-xs">{count}</span>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  )
}

export default DashboardOverview
