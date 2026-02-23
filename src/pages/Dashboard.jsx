import StatCard from '../components/StatCard'
import { getStats } from '../utils/api'

export default function Dashboard() {
  const stats = getStats()
  
  return (
    <div>
      <h1>Dashboard</h1>
      <div className="grid">
        <StatCard title="Total Users" value={stats.users} change={12} />
        <StatCard title="Revenue" value={`$${stats.revenue}`} change={8} />
        <StatCard title="Orders" value={stats.orders} change={-3} />
        <StatCard title="Conversion" value={`${stats.conversion}%`} change={5} />
      </div>
    </div>
  )
}
