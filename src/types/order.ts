export type OrderStatus = 'New' | 'Acknowledged' | 'In Progress' | 'Completed' | 'Cancelled'
export type PaymentStatus = 'Paid' | 'Pending' | 'Failed'
export type ServiceType = 'Room Service' | 'Housekeeping' | 'Laundry' | 'Extra Bed' | 'Spa & Massage'

export interface Order {
  id: string
  guestName: string
  roomNumber: string
  service: ServiceType
  quantity: number
  amount: number
  specialRequest: string
  orderTime: string
  status: OrderStatus
  paymentStatus: PaymentStatus
}

export const ORDER_STATUS_FLOW: OrderStatus[] = ['New', 'Acknowledged', 'In Progress', 'Completed']

export const VALID_TRANSITIONS: Record<OrderStatus, OrderStatus[]> = {
  'New': ['Acknowledged', 'Cancelled'],
  'Acknowledged': ['In Progress', 'Cancelled'],
  'In Progress': ['Completed', 'Cancelled'],
  'Completed': [],
  'Cancelled': [],
}

export function canTransitionFrom(from: OrderStatus): boolean {
  return from !== 'Completed' && from !== 'Cancelled'
}

export function getNextStatus(current: OrderStatus): OrderStatus | null {
  if (!canTransitionFrom(current)) return null
  const idx = ORDER_STATUS_FLOW.indexOf(current)
  if (idx === -1 || idx >= ORDER_STATUS_FLOW.length - 1) return null
  return ORDER_STATUS_FLOW[idx + 1]
}
