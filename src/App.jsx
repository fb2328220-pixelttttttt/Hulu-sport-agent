import { useState } from 'react'
import LoginPage from './pages/LoginPage'
import Dashboard from './pages/Dashboard'
import Deposit from './pages/Deposit'
import Withdrawal from './pages/Withdrawal'
import Profile from './pages/Profile'
import BottomNav from './components/BottomNav'

export default function App() {
  const [user, setUser] = useState(null)
  const [activeTab, setActiveTab] = useState('dashboard')

  const handleLogin = (userData) => {
    setUser(userData)
    setActiveTab('dashboard')
  }

  const handleLogout = () => {
    setUser(null)
    setActiveTab('dashboard')
  }

  if (!user) {
    return <LoginPage onLogin={handleLogin} />
  }

  const renderPage = () => {
    switch (activeTab) {
      case 'dashboard':  return <Dashboard user={user} />
      case 'deposit':    return <Deposit user={user} />
      case 'withdrawal': return <Withdrawal />
      case 'profile':    return <Profile user={user} onLogout={handleLogout} />
      default:           return <Dashboard user={user} />
    }
  }

  return (
    <div style={{ display: 'flex', flexDirection: 'column', minHeight: '100vh', minHeight: '100dvh' }}>
      <div style={{ flex: 1, paddingBottom: '70px' }}>
        {renderPage()}
      </div>
      <BottomNav activeTab={activeTab} setActiveTab={setActiveTab} />
    </div>
  )
}
