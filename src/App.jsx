import { useEffect, useState } from 'react'
import './App.css'

function App() {
  const [users, setUsers] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  useEffect(() => {
    const controller = new AbortController()

    async function fetchUsers() {
      try {
        const response = await fetch(
          'https://jsonplaceholder.typicode.com/users',
          { signal: controller.signal },
        )

        if (!response.ok) {
          throw new Error('Unable to load the directory right now.')
        }

        const data = await response.json()
        setUsers(data)
      } catch (fetchError) {
        if (fetchError.name !== 'AbortError') {
          setError('Unable to load the directory right now. Please try again.')
        }
      } finally {
        if (!controller.signal.aborted) {
          setLoading(false)
        }
      }
    }

    fetchUsers()
    return () => controller.abort()
  }, [])

  return (
    <main className="app-shell">
      <header className="topbar">
        <div className="brand-mark">UD</div>
        <span className="brand-name">User Directory</span>
        <span className="status-dot" aria-label="Live data" />
      </header>

      <section className="intro">
        <p className="eyebrow">React Task 06 / API Integration</p>
        <h1>People worth knowing.</h1>
        <p className="subtitle">A live directory of users fetched from JSONPlaceholder.</p>
      </section>

      <section className="directory-panel" aria-labelledby="directory-title">
        <div className="panel-heading">
          <div>
            <p className="eyebrow">Directory overview</p>
            <h2 id="directory-title">Community contacts</h2>
          </div>
          {!loading && !error && <span className="count-label">{users.length} members</span>}
        </div>

        {loading && <p className="message">Loading...</p>}
        {error && <p className="message error-message">{error}</p>}
        {!loading && !error && (
          <div className="table-wrap">
            <table>
              <thead>
                <tr>
                  <th>Name</th>
                  <th>Username</th>
                  <th>Email</th>
                  <th>Phone number</th>
                  <th>Website</th>
                </tr>
              </thead>
              <tbody>
                {users.map((user) => (
                  <tr key={user.id}>
                    <td className="name-cell"><span className="avatar">{user.name.charAt(0)}</span>{user.name}</td>
                    <td><span className="username">@{user.username}</span></td>
                    <td><a href={`mailto:${user.email}`}>{user.email}</a></td>
                    <td>{user.phone}</td>
                    <td><a href={`https://${user.website}`} target="_blank" rel="noreferrer">{user.website}</a></td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </section>
      <footer>Data source: JSONPlaceholder API <span>•</span> Built with React hooks</footer>
    </main>
  )
}

export default App
