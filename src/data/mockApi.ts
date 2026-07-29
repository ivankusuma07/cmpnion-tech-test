import type { Order, OrderStatus } from '../types/order'
import { mockOrders } from './mockOrders'

let orders = [...mockOrders]
let simulatedError = false

function delay(ms: number): Promise<void> {
  return new Promise((r) => setTimeout(r, ms))
}

function clone<T>(data: T): T {
  return JSON.parse(JSON.stringify(data))
}

export async function fetchOrders(): Promise<Order[]> {
  await delay(400)
  if (simulatedError) throw new Error('Unable to load orders. Please try again.')
  return clone(orders)
}

export async function updateOrderStatus(orderId: string, newStatus: OrderStatus): Promise<Order> {
  await delay(300)
  if (simulatedError) throw new Error('Failed to update order status.')
  const index = orders.findIndex((o) => o.id === orderId)
  if (index === -1) throw new Error('Order not found.')
  orders[index] = { ...orders[index], status: newStatus }
  return clone(orders[index])
}

export function triggerSimulatedError() {
  simulatedError = !simulatedError
}

export function getSimulatedError(): boolean {
  return simulatedError
}
