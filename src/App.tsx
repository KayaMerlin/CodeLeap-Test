import { useEffect, useState } from 'react'
import { Signup } from './pages/Signup'
import { Main } from './pages/Main'

function App() {
  const [username, setUsername] = useState<string | null>(null)

  useEffect(() => {
    const saved = localStorage.getItem('codeleap-username')
    if (saved) setUsername(saved)
  }, [])

  const handleSetUsername = (name: string) => {
    const trimmed = name.trim()
    if (!trimmed) return
    localStorage.setItem('codeleap-username', trimmed)
    setUsername(trimmed)
  }

  const handleLogout = () => {
    localStorage.removeItem('codeleap-username')
    setUsername(null)
  }

  if (!username) {
    return <Signup onSubmit={handleSetUsername} />
  }

  return <Main username={username} onLogout={handleLogout} />
}

export default App
