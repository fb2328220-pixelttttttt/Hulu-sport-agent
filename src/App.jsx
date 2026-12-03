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
  const [selectedPayments, setSelectedPayments] = useState([])
  const [currentPassword, setCurrentPassword] = useState('84dh17oq')

  const handleLogin = (userData) => {
    setUser(userData)
    setActiveTab('dashboard')
  }

  const handleLogout = () => {
    setUser(null)
    setActiveTab('dashboard')
    setSelectedPayments([])
  }

  const handlePasswordChange = (newPassword) => {
    setCurrentPassword(newPassword)
  }

  if (!user) {
    return <LoginPage onLogin={handleLogin} currentPassword={currentPassword} />
  }

  const renderPage = () => {
    switch (activeTab) {
      case 'dashboard':  return <Dashboard user={user} />
      case 'deposit':    return <Deposit user={user} selectedPayments={selectedPayments} setSelectedPayments={setSelectedPayments} />
      case 'withdrawal': return <Withdrawal />
      case 'profile':    return <Profile user={user} onLogout={handleLogout} currentPassword={currentPassword} onPasswordChange={handlePasswordChange} />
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
