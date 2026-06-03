const TYPE_EMOJI = {
  Run: '🏃',
  Ride: '🚴',
  Swim: '🏊',
  Walk: '🚶',
  Hike: '🥾',
}

function formatDate(iso) {
  return new Date(iso).toLocaleDateString(undefined, {
    year: 'numeric', month: 'short', day: 'numeric',
  })
}

function formatKm(meters) {
  return (meters / 1000).toFixed(2) + ' km'
}

export default function ActivityList({ activities }) {
  if (!activities.length) return <p className="empty">No activities found.</p>

  return (
    <ul className="activity-list">
      {activities.map(a => (
        <li key={a.id} className="activity-card">
          <div className="activity-name">
            {TYPE_EMOJI[a.type] ?? '🏅'} {a.name}
          </div>
          <div className="activity-meta">
            <span className="tag">{a.type}</span>
            <span>{formatKm(a.distance)}</span>
            <span>{formatDate(a.start_date_local)}</span>
          </div>
        </li>
      ))}
    </ul>
  )
}
