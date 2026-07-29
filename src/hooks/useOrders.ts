import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query'
import { fetchOrders, updateOrderStatus } from '../data/mockApi'
import type { OrderStatus } from '../types/order'
import { canTransitionFrom, VALID_TRANSITIONS } from '../types/order'

export function useOrders() {
  return useQuery({
    queryKey: ['orders'],
    queryFn: fetchOrders,
    refetchInterval: 30_000,
  })
}

export function useOrder(id: string | null) {
  const { data: orders } = useOrders()
  if (!id || !orders) return { data: null }
  return { data: orders.find((o) => o.id === id) ?? null }
}

export function useUpdateOrderStatus() {
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: ({ orderId, newStatus }: { orderId: string; newStatus: OrderStatus }) =>
      updateOrderStatus(orderId, newStatus),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['orders'] })
    },
  })
}

export function getAvailableActions(status: OrderStatus): { label: string; nextStatus: OrderStatus }[] {
  if (!canTransitionFrom(status)) return []
  return VALID_TRANSITIONS[status].map((nextStatus) => ({
    label: nextStatus === 'Cancelled' ? 'Cancel Order' : `Mark ${nextStatus}`,
    nextStatus,
  }))
}
