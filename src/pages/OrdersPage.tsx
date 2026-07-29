import { useState } from 'react'
import { useQueryClient } from '@tanstack/react-query'
import { useOrders, useUpdateOrderStatus } from '../hooks/useOrders'
import { getSimulatedError, triggerSimulatedError } from '../data/mockApi'
import { isOverSLA } from '../components/Orders/OrderTable'
import LoadingSpinner from '../components/common/LoadingSpinner'
import ErrorState from '../components/common/ErrorState'
import EmptyState from '../components/common/EmptyState'
import OrderFilters from '../components/Orders/OrderFilters'
import OrderTable from '../components/Orders/OrderTable'
import OrderDetailModal from '../components/Orders/OrderDetailModal'
import ConfirmDialog from '../components/Orders/ConfirmDialog'
import type { Order, OrderStatus, ServiceType } from '../types/order'

const SLA_MINUTES = 15

function OrdersPage() {
  const { data: orders, isLoading, error, refetch } = useOrders()
  const queryClient = useQueryClient()
  const updateMutation = useUpdateOrderStatus()

  const [search, setSearch] = useState('')
  const [statusFilter, setStatusFilter] = useState<OrderStatus | ''>('')
  const [serviceFilter, setServiceFilter] = useState<ServiceType | ''>('')
  const [sortOrder, setSortOrder] = useState<'newest' | 'oldest'>('newest')

  const [selectedOrder, setSelectedOrder] = useState<Order | null>(null)
  const [pendingAction, setPendingAction] = useState<{ orderId: string; newStatus: OrderStatus } | null>(null)
  const [toast, setToast] = useState<string | null>(null)

  const handleRetry = () => {
    queryClient.resetQueries({ queryKey: ['orders'] })
    refetch()
  }

  const filtered = (orders ?? [])
    .filter((o) => {
      if (search) {
        const q = search.toLowerCase()
        const matchName = o.guestName.toLowerCase().includes(q)
        const matchId = o.id.toLowerCase().includes(q)
        const matchRoom = o.roomNumber.includes(q)
        if (!matchName && !matchId && !matchRoom) return false
      }
      if (statusFilter && o.status !== statusFilter) return false
      if (serviceFilter && o.service !== serviceFilter) return false
      return true
    })
    .sort((a, b) => {
      const diff = new Date(a.orderTime).getTime() - new Date(b.orderTime).getTime()
      return sortOrder === 'newest' ? -diff : diff
    })

  const handleAction = (orderId: string, newStatus: OrderStatus) => {
    if (newStatus === 'Cancelled') {
      setPendingAction({ orderId, newStatus })
    } else {
      executeAction(orderId, newStatus)
    }
  }

  const executeAction = async (orderId: string, newStatus: OrderStatus) => {
    try {
      await updateMutation.mutateAsync({ orderId, newStatus })
      setSelectedOrder(null)
      setToast(`Order ${orderId} ${newStatus === 'Cancelled' ? 'cancelled' : `moved to ${newStatus}`}`)
      setTimeout(() => setToast(null), 3000)
    } catch {
      setToast('Failed to update order. Please try again.')
      setTimeout(() => setToast(null), 3000)
    }
    setPendingAction(null)
  }

  const slaCount = (orders ?? []).filter((o) => o.status === 'New' && isOverSLA(o.orderTime)).length

  if (isLoading) return <LoadingSpinner message="Loading orders..." />
  if (error) return <ErrorState message={error.message} onRetry={handleRetry} />
  if (!orders) return null

  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <h1 className="text-2xl font-bold text-gray-900">Order Management</h1>
        <button
          onClick={() => { triggerSimulatedError(); handleRetry() }}
          className="text-xs text-gray-400 hover:text-gray-600 underline"
        >
          {getSimulatedError() ? 'Disable error simulation' : 'Simulate API error'}
        </button>
      </div>

      {slaCount > 0 && (
        <div className="mb-4 rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">
          <span className="font-semibold">{slaCount} order{slaCount > 1 ? 's' : ''}</span> past SLA (New &gt; {SLA_MINUTES} min) — please review.
        </div>
      )}

      <OrderFilters
        search={search}
        onSearchChange={setSearch}
        statusFilter={statusFilter}
        onStatusFilterChange={setStatusFilter}
        serviceFilter={serviceFilter}
        onServiceFilterChange={setServiceFilter}
        sortOrder={sortOrder}
        onSortOrderChange={setSortOrder}
      />

      <div className="mt-4">
        {filtered.length === 0 ? (
          <EmptyState message={search || statusFilter || serviceFilter ? 'No orders match your search or filters.' : 'No orders yet.'} />
        ) : (
          <OrderTable orders={filtered} onSelect={setSelectedOrder} />
        )}
      </div>

      {selectedOrder && (
        <OrderDetailModal order={selectedOrder} onClose={() => setSelectedOrder(null)} onAction={handleAction} />
      )}

      <ConfirmDialog
        open={pendingAction !== null}
        title="Cancel Order"
        message="Are you sure you want to cancel this order? This action cannot be undone."
        confirmLabel="Yes, Cancel Order"
        destructive
        onConfirm={() => pendingAction && executeAction(pendingAction.orderId, pendingAction.newStatus)}
        onCancel={() => setPendingAction(null)}
      />

      {toast && (
        <div className="fixed bottom-4 right-4 z-50 rounded-lg bg-gray-900 text-white px-4 py-3 text-sm shadow-lg">
          {toast}
        </div>
      )}
    </div>
  )
}

export default OrdersPage
