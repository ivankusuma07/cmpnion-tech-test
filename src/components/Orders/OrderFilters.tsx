import type { OrderStatus, ServiceType } from '../../types/order'

const STATUSES: OrderStatus[] = ['New', 'Acknowledged', 'In Progress', 'Completed', 'Cancelled']
const SERVICES: ServiceType[] = ['Room Service', 'Housekeeping', 'Laundry', 'Extra Bed', 'Spa & Massage']

interface OrderFiltersProps {
  search: string
  onSearchChange: (value: string) => void
  statusFilter: OrderStatus | ''
  onStatusFilterChange: (value: OrderStatus | '') => void
  serviceFilter: ServiceType | ''
  onServiceFilterChange: (value: ServiceType | '') => void
  sortOrder: 'newest' | 'oldest'
  onSortOrderChange: (value: 'newest' | 'oldest') => void
}

function OrderFilters({
  search,
  onSearchChange,
  statusFilter,
  onStatusFilterChange,
  serviceFilter,
  onServiceFilterChange,
  sortOrder,
  onSortOrderChange,
}: OrderFiltersProps) {
  return (
    <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:flex-wrap">
      <div className="relative flex-1 min-w-[200px]">
        <svg className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
        </svg>
        <input
          type="text"
          placeholder="Search by name, order ID, or room..."
          value={search}
          onChange={(e) => onSearchChange(e.target.value)}
          className="w-full pl-10 pr-3 py-2 border border-gray-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
        />
      </div>

      <select
        value={statusFilter}
        onChange={(e) => onStatusFilterChange(e.target.value as OrderStatus | '')}
        className="border border-gray-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
      >
        <option value="">All Statuses</option>
        {STATUSES.map((s) => (
          <option key={s} value={s}>{s}</option>
        ))}
      </select>

      <select
        value={serviceFilter}
        onChange={(e) => onServiceFilterChange(e.target.value as ServiceType | '')}
        className="border border-gray-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
      >
        <option value="">All Services</option>
        {SERVICES.map((s) => (
          <option key={s} value={s}>{s}</option>
        ))}
      </select>

      <button
        onClick={() => onSortOrderChange(sortOrder === 'newest' ? 'oldest' : 'newest')}
        className="flex items-center gap-1 border border-gray-300 rounded-lg px-3 py-2 text-sm hover:bg-gray-50 transition-colors"
      >
        {sortOrder === 'newest' ? 'Newest First' : 'Oldest First'}
        <svg className={`h-4 w-4 transition-transform ${sortOrder === 'oldest' ? 'rotate-180' : ''}`} fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 15l7-7 7 7" />
        </svg>
      </button>
    </div>
  )
}

export default OrderFilters
