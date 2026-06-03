import { useState } from 'react'
import ActivityList from './ActivityList'
import './App.css'

function App() {
  const [token, setToken] = useState('')
  const [activities, setActivities] = useState(null)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')

  async function fetchActivities() {
    if (!token.trim()) return
    setLoading(true)
    setError('')
    setActivities(null)
    try {
      const res = await fetch(
        'https://www.strava.com/api/v3/athlete/activities?per_page=5',
        { headers: { Authorization: `Bearer ${token}` } }
      )
      if (!res.ok) throw new Error(`Strava API error: ${res.status}`)
      const data = await res.json()
      setActivities(data)
    } catch (e) {
      setError(e.message)
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="container">
      <h1>Recent Strava Activities</h1>
      <div className="token-row">
        <input
          type="password"
          placeholder="Paste your Strava access token"
          value={token}
          onChange={e => setToken(e.target.value)}
          onKeyDown={e => e.key === 'Enter' && fetchActivities()}
        />
        <button onClick={fetchActivities} disabled={loading || !token.trim()}>
          {loading ? 'Loading…' : 'Fetch'}
        </button>
      </div>
      {error && <p className="error">{error}</p>}
      {activities && <ActivityList activities={activities} />}
    </div>
  )
}

export default App
