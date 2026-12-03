import { useState } from 'react'

const VALID_USERNAME = 'AGT-5754'
const VALID_PASSWORD = '84dh17oq'

export default function LoginPage({ onLogin }) {
  const [form, setForm] = useState({ username: '', password: '' })
  const [error, setError] = useState('')
  const [showPassword, setShowPassword] = useState(false)
  const [loading, setLoading] = useState(false)

  const handleSubmit = (e) => {
    e.preventDefault()
    setError('')

    const typedUsername = form.username.trim()
    const typedPassword = form.password.trim()

    if (!typedUsername || !typedPassword) {
      setError('Please enter both username and password.')
      return
    }
    if (typedUsername !== VALID_USERNAME || typedPassword !== VALID_PASSWORD) {
      setError('Invalid username or password.')
      return
    }
    setLoading(true)
    setTimeout(() => {
      setLoading(false)
      onLogin({
        username: form.username,
        agentCode: form.username,
        joinedDate: new Date().toLocaleDateString('en-GB'),
      })
    }, 1200)
  }

  const handleChange = (field, value) => {
    setForm(prev => ({ ...prev, [field]: value }))
    if (error) setError('')
  }

  return (
    <div style={{
      minHeight: '100vh',
      width: '100%',
      background: 'linear-gradient(160deg, #e8f5e9 0%, #ffffff 55%)',
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center',
    }}>
      {/* Green header */}
      <div style={{
        width: '100%',
        background: 'linear-gradient(135deg, #2e7d32 0%, #43a047 100%)',
        padding: 'clamp(32px, 8vw, 56px) 20px clamp(40px, 10vw, 64px)',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        borderBottomLeftRadius: '36px',
        borderBottomRightRadius: '36px',
        boxShadow: '0 6px 24px rgba(46,125,50,0.35)'
      }}>
        {/* Logo */}
        <div style={{
          width: 'clamp(72px, 20vw, 96px)',
          height: 'clamp(72px, 20vw, 96px)',
          backgroundColor: 'white',
          borderRadius: '50%',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          marginBottom: 14,
          boxShadow: '0 4px 16px rgba(0,0,0,0.18)'
        }}>
          <svg width="60%" height="60%" viewBox="0 0 100 100" fill="none">
            <circle cx="50" cy="50" r="44" stroke="#2e7d32" strokeWidth="5" fill="none"/>
            <path d="M 50 10 C 72 10, 88 28, 88 50" stroke="#4caf50" strokeWidth="4" fill="none" strokeLinecap="round"/>
            <path d="M 50 90 C 28 90, 12 72, 12 50" stroke="#4caf50" strokeWidth="4" fill="none" strokeLinecap="round"/>
            <circle cx="50" cy="50" r="30" stroke="#2e7d32" strokeWidth="3.5" fill="white"/>
            <text x="50" y="58" textAnchor="middle" fontSize="30" fontWeight="bold" fill="#2e7d32" fontFamily="Inter, Arial, sans-serif">H</text>
          </svg>
        </div>
        <div style={{ color: 'white', fontSize: 'clamp(20px, 5vw, 28px)', fontWeight: '800', letterSpacing: '1px' }}>
          hulusport
        </div>
        <div style={{ color: 'rgba(255,255,255,0.75)', fontSize: 'clamp(10px, 2.5vw, 13px)', letterSpacing: '3px', marginTop: 3 }}>
          SPORT BETTING
        </div>
        <div style={{
          marginTop: 14,
          backgroundColor: 'rgba(255,255,255,0.18)',
          borderRadius: '20px',
          padding: '5px 20px',
          color: 'white',
          fontSize: 'clamp(11px, 3vw, 14px)',
          fontWeight: '500',
          letterSpacing: '0.5px'
        }}>
          Agent Terminal
        </div>
      </div>

      {/* Login card */}
      <div style={{
        width: '90%',
        maxWidth: '420px',
        backgroundColor: 'white',
        borderRadius: '24px',
        padding: 'clamp(24px, 6vw, 36px) clamp(20px, 5vw, 28px)',
        marginTop: '28px',
        boxShadow: '0 8px 32px rgba(0,0,0,0.09)',
        boxSizing: 'border-box'
      }}>
        <h2 style={{ color: '#1a1a1a', fontSize: 'clamp(17px, 4.5vw, 22px)', fontWeight: '800', marginBottom: 4 }}>
          Welcome 👋
        </h2>
        <p style={{ color: '#999', fontSize: 'clamp(12px, 3vw, 14px)', marginBottom: 28 }}>
          Sign in to your agent account
        </p>

        <form onSubmit={handleSubmit}>
          {/* Username */}
          <div style={{ marginBottom: 18 }}>
            <label style={{ fontSize: 13, fontWeight: '600', color: '#2e7d32', marginBottom: 7, display: 'block' }}>
              Username
            </label>
            <div style={{ position: 'relative' }}>
              <span style={{ position: 'absolute', left: 14, top: '50%', transform: 'translateY(-50%)', fontSize: 16 }}>👤</span>
              <input
                style={{
                  width: '100%',
                  padding: '14px 16px 14px 44px',
                  border: `1.5px solid ${error ? '#e53935' : '#c8e6c9'}`,
                  borderRadius: '14px',
                  fontSize: 'clamp(13px, 3.5vw, 15px)',
                  color: '#1a1a1a',
                  backgroundColor: '#f9fdf9',
                  outline: 'none',
                  fontFamily: 'Inter, sans-serif',
                  boxSizing: 'border-box'
                }}
                placeholder="Enter your username"
                value={form.username}
                onChange={e => handleChange('username', e.target.value)}
                autoComplete="off"
                autoCapitalize="none"
                autoCorrect="off"
                spellCheck="false"
              />
            </div>
          </div>

          {/* Password */}
          <div style={{ marginBottom: 20 }}>
            <label style={{ fontSize: 13, fontWeight: '600', color: '#2e7d32', marginBottom: 7, display: 'block' }}>
              Password
            </label>
            <div style={{ position: 'relative' }}>
              <span style={{ position: 'absolute', left: 14, top: '50%', transform: 'translateY(-50%)', fontSize: 16 }}>🔒</span>
              <input
                type={showPassword ? 'text' : 'password'}
                style={{
                  width: '100%',
                  padding: '14px 56px 14px 44px',
                  border: `1.5px solid ${error ? '#e53935' : '#c8e6c9'}`,
                  borderRadius: '14px',
                  fontSize: 'clamp(13px, 3.5vw, 15px)',
                  color: '#1a1a1a',
                  backgroundColor: '#f9fdf9',
                  outline: 'none',
                  fontFamily: 'Inter, sans-serif',
                  boxSizing: 'border-box'
                }}
                placeholder="Enter your password"
                value={form.password}
                onChange={e => handleChange('password', e.target.value)}
                autoComplete="off"
                autoCapitalize="none"
                autoCorrect="off"
                spellCheck="false"
              />
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                style={{
                  position: 'absolute', right: 14, top: '50%',
                  transform: 'translateY(-50%)',
                  background: 'none', border: 'none', cursor: 'pointer',
                  color: '#2e7d32', fontSize: 12, fontWeight: '600',
                  fontFamily: 'Inter, sans-serif', padding: '4px 6px'
                }}
              >
                {showPassword ? 'Hide' : 'Show'}
              </button>
            </div>
          </div>

          {/* Error message */}
          {error && (
            <div style={{
              backgroundColor: '#fdecea',
              border: '1px solid #f5c6cb',
              borderRadius: '10px',
              padding: '10px 14px',
              marginBottom: 18,
              display: 'flex',
              alignItems: 'center',
              gap: 8
            }}>
              <span style={{ fontSize: 16 }}>⚠️</span>
              <p style={{ color: '#c62828', fontSize: 13, fontWeight: '500', margin: 0 }}>{error}</p>
            </div>
          )}

          {/* Submit */}
          <button
            type="submit"
            disabled={loading}
            style={{
              width: '100%',
              padding: 'clamp(13px, 3.5vw, 16px)',
              background: loading ? '#a5d6a7' : 'linear-gradient(135deg, #2e7d32 0%, #43a047 100%)',
              color: 'white',
              border: 'none',
              borderRadius: '14px',
              fontSize: 'clamp(14px, 3.5vw, 16px)',
              fontWeight: '700',
              cursor: loading ? 'not-allowed' : 'pointer',
              letterSpacing: '0.5px',
              boxShadow: '0 4px 16px rgba(46,125,50,0.35)',
              fontFamily: 'Inter, sans-serif',
              transition: 'opacity 0.2s',
              marginTop: 4
            }}
          >
            {loading ? '⏳ Signing in...' : '🔑 Login'}
          </button>
        </form>
      </div>

      <p style={{ marginTop: 24, color: '#bbb', fontSize: 12, paddingBottom: 24 }}>
        © 2024 Hulusport Sport Betting
      </p>
    </div>
  )
}
