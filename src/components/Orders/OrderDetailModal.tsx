import type { Order } from '../../types/order'
import { OrderStatusBadge, PaymentStatusBadge } from './OrderStatusBadge'
import { getAvailableActions } from '../../hooks/useOrders'

interface OrderDetailModalProps {
  order: Order
  onClose: () => void
  onAction: (orderId: string, newStatus: Order['status']) => void
}

function OrderDetailModal({ order, onClose, onAction }: OrderDetailModalProps) {
  const actions = getAvailableActions(order.status)

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 p-4" onClick={onClose}>
      <div className="w-full max-w-lg rounded-xl bg-white shadow-xl" onClick={(e) => e.stopPropagation()}>
        <div className="flex items-center justify-between border-b border-gray-200 px-6 py-4">
          <h2 className="text-lg font-semibold text-gray-900">{order.id}</h2>
          <button onClick={onClose} className="text-gray-400 hover:text-gray-600 transition-colors">
            <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        </div>

        <div className="px-6 py-4 space-y-3">
          <DetailRow label="Guest" value={order.guestName} />
          <DetailRow label="Room" value={order.roomNumber} />
          <DetailRow label="Service" value={order.service} />
          <DetailRow label="Quantity" value={String(order.quantity)} />
          <DetailRow label="Amount" value={order.amount > 0 ? `$${order.amount}` : 'Free'} />
          <DetailRow label="Order Time" value={new Date(order.orderTime).toLocaleString()} />
          <DetailRow label="Status" value={<OrderStatusBadge status={order.status} />} />
          <DetailRow label="Payment" value={<PaymentStatusBadge status={order.paymentStatus} />} />
          {order.specialRequest && (
            <DetailRow label="Special Request" value={order.specialRequest} />
          )}
        </div>

        {actions.length > 0 && (
          <div className="flex flex-wrap gap-2 border-t border-gray-200 px-6 py-4">
            {actions.map((action) => (
              <button
                key={action.nextStatus}
                onClick={() => onAction(order.id, action.nextStatus)}
                className={`px-4 py-2 text-sm rounded-lg transition-colors ${
                  action.nextStatus === 'Cancelled'
                    ? 'bg-red-600 text-white hover:bg-red-700'
                    : 'bg-blue-600 text-white hover:bg-blue-700'
                }`}
              >
                {action.label}
              </button>
            ))}
          </div>
        )}
      </div>
    </div>
  )
}

function DetailRow({ label, value }: { label: string; value: React.ReactNode }) {
  return (
    <div className="flex justify-between">
      <span className="text-sm text-gray-500">{label}</span>
      <span className="text-sm text-gray-900 font-medium">{value}</span>
    </div>
  )
}

export default OrderDetailModal
