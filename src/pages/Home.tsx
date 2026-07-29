import { useQuery } from '@tanstack/react-query'
import { fetchUsers } from '../lib/api'

function Home() {
  const { data, isLoading, error } = useQuery({
    queryKey: ['users'],
    queryFn: fetchUsers,
  })

  return (
    <div>
      <h1 className="text-3xl font-bold text-gray-900 mb-6">Home</h1>

      <section className="mb-8">
        <h2 className="text-xl font-semibold text-gray-800 mb-3">Users (TanStack Query)</h2>
        {isLoading && <p className="text-gray-500">Loading...</p>}
        {error && <p className="text-red-500">Error: {error.message}</p>}
        {data && (
          <ul className="space-y-2">
            {data.map((user) => (
              <li key={user.id} className="bg-white p-3 rounded-lg shadow-sm border border-gray-200">
                <span className="font-medium text-gray-900">{user.name}</span>
                <span className="text-gray-500 ml-2">({user.email})</span>
              </li>
            ))}
          </ul>
        )}
      </section>
    </div>
  )
}

export default Home
