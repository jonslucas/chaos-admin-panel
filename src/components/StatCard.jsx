export default function StatCard({ title, value, change }) {
  const isPositive = change >= 0
  return (
    <div className="card">
      <h3>{title}</h3>
      <p style={{ fontSize: '2rem', fontWeight: 'bold' }}>{value}</p>
      <span style={{ color: isPositive ? 'green' : 'red' }}>
        {isPositive ? '↑' : '↓'} {Math.abs(change)}%
      </span>
    </div>
  )
}
