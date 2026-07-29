import type { OrderStatus, PaymentStatus } from '../../types/order'

const statusStyles: Record<OrderStatus, string> = {
  'New': 'bg-blue-100 text-blue-700',
  'Acknowledged': 'bg-yellow-100 text-yellow-700',
  'In Progress': 'bg-indigo-100 text-indigo-700',
  'Completed': 'bg-green-100 text-green-700',
  'Cancelled': 'bg-gray-100 text-gray-500',
}

const paymentStyles: Record<PaymentStatus, string> = {
  'Paid': 'bg-green-100 text-green-700',
  'Pending': 'bg-yellow-100 text-yellow-700',
  'Failed': 'bg-red-100 text-red-700',
}

function Badge({ label, className }: { label: string; className: string }) {
  return <span className={`inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-medium ${className}`}>{label}</span>
}

export function OrderStatusBadge({ status }: { status: OrderStatus }) {
  return <Badge label={status} className={statusStyles[status]} />
}

export function PaymentStatusBadge({ status }: { status: PaymentStatus }) {
  return <Badge label={status} className={paymentStyles[status]} />
}
