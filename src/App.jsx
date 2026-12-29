import { useState } from 'react'
import Login from './pages/Login'
import Dashboard from './pages/Dashboard'
import Sum from './pages/Sum'
import Calculator from './pages/Calculator'
import ApiSearch from './pages/ApiSearch'
import FormScreen from './pages/FormScreen'

// No React Navigation: "navigation" is just state + conditional rendering.
export default function App() {
  const [user, setUser] = useState(null)
  const [screen, setScreen] = useState('dashboard')
  const [visits, setVisits] = useState({}) // times each screen was opened this session

  const goDashboard = () => setScreen('dashboard')
  const openScreen = (id) => {
    setVisits((prev) => ({ ...prev, [id]: (prev[id] ?? 0) + 1 }))
    setScreen(id)
  }
  const logout = () => {
    setUser(null)
    setScreen('dashboard')
    setVisits({})
  }

  if (!user) return <Login onLogin={setUser} />

  return (
    <div className="min-h-screen bg-slate-100">
      {screen === 'dashboard' && (
        <Dashboard user={user} visits={visits} onSelect={openScreen} onLogout={logout} />
      )}
      {screen === 'sum' && <Sum onBack={goDashboard} />}
      {screen === 'calculator' && <Calculator onBack={goDashboard} />}
      {screen === 'api' && <ApiSearch onBack={goDashboard} />}
      {screen === 'form' && <FormScreen onBack={goDashboard} />}
    </div>
  )
}
