import { useQueryClient } from '@tanstack/react-query'
import { useOrders } from '../hooks/useOrders'
import { getSimulatedError, triggerSimulatedError } from '../data/mockApi'
import LoadingSpinner from '../components/common/LoadingSpinner'
import ErrorState from '../components/common/ErrorState'
import DashboardOverview from '../components/Dashboard/DashboardOverview'

function DashboardPage() {
  const { data: orders, isLoading, error, refetch } = useOrders()
  const queryClient = useQueryClient()

  const handleRetry = () => {
    queryClient.resetQueries({ queryKey: ['orders'] })
    refetch()
  }

  if (isLoading) return <LoadingSpinner message="Loading dashboard..." />
  if (error) return <ErrorState message={error.message} onRetry={handleRetry} />
  if (!orders) return null

  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <h1 className="text-2xl font-bold text-gray-900">Dashboard Overview</h1>
        <button
          onClick={() => { triggerSimulatedError(); handleRetry() }}
          className="text-xs text-gray-400 hover:text-gray-600 underline"
        >
          {getSimulatedError() ? 'Disable error simulation' : 'Simulate API error'}
        </button>
      </div>
      <DashboardOverview orders={orders} />
    </div>
  )
}

export default DashboardPage
