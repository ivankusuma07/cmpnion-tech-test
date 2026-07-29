import type { Order } from '../../types/order'
import { OrderStatusBadge, PaymentStatusBadge } from './OrderStatusBadge'

const SLA_MINUTES = 15

function isOverSLA(orderTime: string): boolean {
  const diff = Date.now() - new Date(orderTime).getTime()
  return diff > SLA_MINUTES * 60 * 1000
}

interface OrderTableProps {
  orders: Order[]
  onSelect: (order: Order) => void
}

function OrderTable({ orders, onSelect }: OrderTableProps) {
  if (orders.length === 0) return null

  return (
    <div className="overflow-x-auto rounded-lg border border-gray-200">
      <table className="min-w-full divide-y divide-gray-200 text-sm">
        <thead className="bg-gray-50">
          <tr>
            <th className="px-4 py-3 text-left font-medium text-gray-500">Order ID</th>
            <th className="px-4 py-3 text-left font-medium text-gray-500">Guest</th>
            <th className="px-4 py-3 text-left font-medium text-gray-500">Room</th>
            <th className="px-4 py-3 text-left font-medium text-gray-500">Service</th>
            <th className="px-4 py-3 text-left font-medium text-gray-500">Amount</th>
            <th className="px-4 py-3 text-left font-medium text-gray-500">Status</th>
            <th className="px-4 py-3 text-left font-medium text-gray-500">Payment</th>
            <th className="px-4 py-3 text-left font-medium text-gray-500">Time</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-gray-100 bg-white">
          {orders.map((order) => {
            const overSLA = order.status === 'New' && isOverSLA(order.orderTime)
            return (
              <tr
                key={order.id}
                onClick={() => onSelect(order)}
                className={`cursor-pointer transition-colors hover:bg-blue-50 ${
                  overSLA ? 'bg-red-50 border-l-4 border-l-red-500' : ''
                }`}
              >
                <td className="px-4 py-3 font-mono text-xs text-gray-900">{order.id}</td>
                <td className="px-4 py-3 font-medium text-gray-900">{order.guestName}</td>
                <td className="px-4 py-3 text-gray-600">{order.roomNumber}</td>
                <td className="px-4 py-3 text-gray-600">{order.service}</td>
                <td className="px-4 py-3 text-gray-900">{order.amount > 0 ? `$${order.amount}` : '-'}</td>
                <td className="px-4 py-3"><OrderStatusBadge status={order.status} /></td>
                <td className="px-4 py-3"><PaymentStatusBadge status={order.paymentStatus} /></td>
                <td className="px-4 py-3 text-gray-500 text-xs">{new Date(order.orderTime).toLocaleTimeString()}</td>
              </tr>
            )
          })}
        </tbody>
      </table>
    </div>
  )
}

export { isOverSLA }
export default OrderTable
