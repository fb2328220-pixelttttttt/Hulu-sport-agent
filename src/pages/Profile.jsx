import { useState } from 'react'

export default function Profile({ user, onLogout, currentPassword, onPasswordChange }) {
  const [showPasswordForm, setShowPasswordForm] = useState(false)
  const [pwForm, setPwForm] = useState({ oldPassword: '', newPassword: '', confirmPassword: '' })
  const [pwErrors, setPwErrors] = useState({})
  const [pwSuccess, setPwSuccess] = useState(false)
  const [showOld, setShowOld] = useState(false)
  const [showNew, setShowNew] = useState(false)
  const [showConfirm, setShowConfirm] = useState(false)

  const initials = user.username.replace(/[^a-zA-Z0-9]/g, '').slice(0, 2).toUpperCase()

  const fields = [
    { label: 'Username',     value: user.username,  icon: '🏷️' },
    { label: 'Password',     value: '••••••••',     icon: '🔒' },
    { label: 'Member Since', value: user.joinedDate, icon: '📅' },
  ]

  const handlePwChange = (field, value) => {
    setPwForm(prev => ({ ...prev, [field]: value }))
    if (pwErrors[field]) setPwErrors(prev => ({ ...prev, [field]: '' }))
    if (pwSuccess) setPwSuccess(false)
  }

  const validatePw = () => {
    const e = {}
    if (!pwForm.oldPassword)                              e.oldPassword     = 'Enter your current password'
    else if (pwForm.oldPassword !== currentPassword)      e.oldPassword     = 'Current password is incorrect'
    if (!pwForm.newPassword)                              e.newPassword     = 'Enter a new password'
    else if (pwForm.newPassword.length < 6)               e.newPassword     = 'Minimum 6 characters'
    else if (pwForm.newPassword === pwForm.oldPassword)   e.newPassword     = 'New password must differ from current'
    if (!pwForm.confirmPassword)                          e.confirmPassword = 'Please confirm your new password'
    else if (pwForm.confirmPassword !== pwForm.newPassword) e.confirmPassword = 'Passwords do not match'
    return e
  }

  const handleSavePassword = (e) => {
    e.preventDefault()
    const errs = validatePw()
    if (Object.keys(errs).length > 0) { setPwErrors(errs); return }
    onPasswordChange(pwForm.newPassword)
    setPwSuccess(true)
    setPwForm({ oldPassword: '', newPassword: '', confirmPassword: '' })
    setTimeout(() => { setShowPasswordForm(false); setPwSuccess(false) }, 2000)
  }

  const inputStyle = (field) => ({
    width: '100%',
    padding: '13px 46px 13px 44px',
    border: `1.5px solid ${pwErrors[field] ? '#e53935' : '#c8e6c9'}`,
    borderRadius: '12px',
    fontSize: 'clamp(13px, 3.5vw, 15px)',
    color: '#1a1a1a',
    backgroundColor: '#f9fdf9',
    outline: 'none',
    fontFamily: 'Inter, sans-serif',
    boxSizing: 'border-box',
  })

  return (
    <div style={{ minHeight: '100vh', backgroundColor: '#f9fdf9' }}>
      {/* Header */}
      <div style={{
        background: 'linear-gradient(135deg, #2e7d32 0%, #43a047 100%)',
        padding: 'clamp(28px, 7vw, 40px) 20px clamp(60px, 15vw, 80px)',
        borderBottomLeftRadius: '32px',
        borderBottomRightRadius: '32px',
        textAlign: 'center',
        position: 'relative'
      }}>
        <h2 style={{ color: 'white', fontSize: 'clamp(16px, 4.5vw, 20px)', fontWeight: '700', marginBottom: 4 }}>My Profile</h2>
        <p style={{ color: 'rgba(255,255,255,0.7)', fontSize: 'clamp(11px, 3vw, 13px)' }}>Agent Information</p>

        {/* Avatar */}
        <div style={{
          position: 'absolute', bottom: -44, left: '50%', transform: 'translateX(-50%)',
          width: 'clamp(76px, 20vw, 92px)', height: 'clamp(76px, 20vw, 92px)',
          borderRadius: '50%', background: 'linear-gradient(135deg, #1b5e20, #2e7d32)',
          border: '4px solid white', display: 'flex', alignItems: 'center',
          justifyContent: 'center', fontSize: 'clamp(22px, 6vw, 30px)',
          fontWeight: '800', color: 'white',
          boxShadow: '0 6px 20px rgba(0,0,0,0.2)', zIndex: 10
        }}>
          {initials}
        </div>
      </div>

      {/* Name & Badge */}
      <div style={{ textAlign: 'center', marginTop: 56, paddingTop: 4, marginBottom: 8 }}>
        <h3 style={{ fontSize: 'clamp(16px, 4.5vw, 22px)', fontWeight: '800', color: '#1a1a1a' }}>
          {user.username}
        </h3>
        <div style={{
          display: 'inline-block', marginTop: 10, backgroundColor: '#e8f5e9',
          border: '1px solid #a5d6a7', borderRadius: '20px', padding: '5px 16px',
          fontSize: 'clamp(11px, 3vw, 13px)', fontWeight: '600', color: '#2e7d32'
        }}>
          ✅ Verified Agent
        </div>
      </div>

      <div style={{ padding: 'clamp(14px, 4vw, 22px)' }}>
        {/* Info rows */}
        <div style={{ backgroundColor: 'white', borderRadius: '20px', overflow: 'hidden', boxShadow: '0 2px 12px rgba(0,0,0,0.06)' }}>
          {fields.map((field, i) => (
            <div key={i} style={{
              display: 'flex', alignItems: 'center',
              padding: 'clamp(14px, 4vw, 18px) clamp(14px, 4vw, 20px)',
              borderBottom: i < fields.length - 1 ? '1px solid #f0f4f0' : 'none', gap: 14
            }}>
              <div style={{
                width: 'clamp(36px, 10vw, 44px)', height: 'clamp(36px, 10vw, 44px)',
                backgroundColor: '#e8f5e9', borderRadius: '12px',
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                fontSize: 'clamp(16px, 4.5vw, 22px)', flexShrink: 0
              }}>
                {field.icon}
              </div>
              <div style={{ flex: 1, minWidth: 0 }}>
                <p style={{ fontSize: 'clamp(10px, 2.5vw, 12px)', color: '#999', fontWeight: '500', textTransform: 'uppercase', letterSpacing: '0.5px' }}>
                  {field.label}
                </p>
                <p style={{ fontSize: 'clamp(13px, 3.5vw, 15px)', fontWeight: '600', color: '#1a1a1a', marginTop: 2, whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>
                  {field.value}
                </p>
              </div>
              {/* Change password trigger */}
              {field.label === 'Password' && (
                <button
                  onClick={() => { setShowPasswordForm(v => !v); setPwErrors({}); setPwSuccess(false) }}
                  style={{
                    background: '#e8f5e9', border: '1px solid #a5d6a7',
                    borderRadius: '10px', padding: '6px 12px',
                    fontSize: 12, fontWeight: '600', color: '#2e7d32',
                    cursor: 'pointer', flexShrink: 0, fontFamily: 'Inter, sans-serif'
                  }}
                >
                  {showPasswordForm ? 'Cancel' : 'Change'}
                </button>
              )}
            </div>
          ))}
        </div>

        {/* Change Password Form */}
        {showPasswordForm && (
          <div style={{
            backgroundColor: 'white', borderRadius: '20px',
            padding: 'clamp(18px, 5vw, 24px)', marginTop: 14,
            boxShadow: '0 2px 12px rgba(0,0,0,0.06)',
            border: '1.5px solid #c8e6c9'
          }}>
            <p style={{ fontSize: 15, fontWeight: '700', color: '#2e7d32', marginBottom: 18 }}>
              🔐 Change Password
            </p>

            {/* Success banner */}
            {pwSuccess && (
              <div style={{
                backgroundColor: '#e8f5e9', border: '1px solid #a5d6a7',
                borderRadius: '12px', padding: '12px 16px', marginBottom: 18,
                display: 'flex', alignItems: 'center', gap: 8
              }}>
                <span style={{ fontSize: 18 }}>✅</span>
                <p style={{ fontSize: 13, fontWeight: '600', color: '#2e7d32', margin: 0 }}>
                  Password changed successfully!
                </p>
              </div>
            )}

            <form onSubmit={handleSavePassword}>
              {/* Old password */}
              <div style={{ marginBottom: 14 }}>
                <label style={{ fontSize: 12, fontWeight: '600', color: '#2e7d32', marginBottom: 6, display: 'block' }}>
                  Current Password
                </label>
                <div style={{ position: 'relative' }}>
                  <span style={{ position: 'absolute', left: 14, top: '50%', transform: 'translateY(-50%)', fontSize: 15 }}>🔒</span>
                  <input
                    type={showOld ? 'text' : 'password'}
                    style={inputStyle('oldPassword')}
                    placeholder="Enter current password"
                    value={pwForm.oldPassword}
                    onChange={e => handlePwChange('oldPassword', e.target.value)}
                    autoComplete="off" autoCapitalize="none" autoCorrect="off" spellCheck="false"
                  />
                  <button type="button" onClick={() => setShowOld(v => !v)} style={{ position: 'absolute', right: 12, top: '50%', transform: 'translateY(-50%)', background: 'none', border: 'none', cursor: 'pointer', color: '#2e7d32', fontSize: 11, fontWeight: '600', fontFamily: 'Inter, sans-serif' }}>
                    {showOld ? 'Hide' : 'Show'}
                  </button>
                </div>
                {pwErrors.oldPassword && <p style={{ color: '#e53935', fontSize: 11, marginTop: 4 }}>⚠ {pwErrors.oldPassword}</p>}
              </div>

              {/* New password */}
              <div style={{ marginBottom: 14 }}>
                <label style={{ fontSize: 12, fontWeight: '600', color: '#2e7d32', marginBottom: 6, display: 'block' }}>
                  New Password
                </label>
                <div style={{ position: 'relative' }}>
                  <span style={{ position: 'absolute', left: 14, top: '50%', transform: 'translateY(-50%)', fontSize: 15 }}>🔑</span>
                  <input
                    type={showNew ? 'text' : 'password'}
                    style={inputStyle('newPassword')}
                    placeholder="Enter new password (min 6 chars)"
                    value={pwForm.newPassword}
                    onChange={e => handlePwChange('newPassword', e.target.value)}
                    autoComplete="off" autoCapitalize="none" autoCorrect="off" spellCheck="false"
                  />
                  <button type="button" onClick={() => setShowNew(v => !v)} style={{ position: 'absolute', right: 12, top: '50%', transform: 'translateY(-50%)', background: 'none', border: 'none', cursor: 'pointer', color: '#2e7d32', fontSize: 11, fontWeight: '600', fontFamily: 'Inter, sans-serif' }}>
                    {showNew ? 'Hide' : 'Show'}
                  </button>
                </div>
                {pwErrors.newPassword && <p style={{ color: '#e53935', fontSize: 11, marginTop: 4 }}>⚠ {pwErrors.newPassword}</p>}
              </div>

              {/* Confirm new password */}
              <div style={{ marginBottom: 20 }}>
                <label style={{ fontSize: 12, fontWeight: '600', color: '#2e7d32', marginBottom: 6, display: 'block' }}>
                  Confirm New Password
                </label>
                <div style={{ position: 'relative' }}>
                  <span style={{ position: 'absolute', left: 14, top: '50%', transform: 'translateY(-50%)', fontSize: 15 }}>✅</span>
                  <input
                    type={showConfirm ? 'text' : 'password'}
                    style={inputStyle('confirmPassword')}
                    placeholder="Re-enter new password"
                    value={pwForm.confirmPassword}
                    onChange={e => handlePwChange('confirmPassword', e.target.value)}
                    autoComplete="off" autoCapitalize="none" autoCorrect="off" spellCheck="false"
                  />
                  <button type="button" onClick={() => setShowConfirm(v => !v)} style={{ position: 'absolute', right: 12, top: '50%', transform: 'translateY(-50%)', background: 'none', border: 'none', cursor: 'pointer', color: '#2e7d32', fontSize: 11, fontWeight: '600', fontFamily: 'Inter, sans-serif' }}>
                    {showConfirm ? 'Hide' : 'Show'}
                  </button>
                </div>
                {pwErrors.confirmPassword && <p style={{ color: '#e53935', fontSize: 11, marginTop: 4 }}>⚠ {pwErrors.confirmPassword}</p>}
              </div>

              <button
                type="submit"
                style={{
                  width: '100%', padding: '14px',
                  background: 'linear-gradient(135deg, #2e7d32 0%, #43a047 100%)',
                  color: 'white', border: 'none', borderRadius: '12px',
                  fontSize: 14, fontWeight: '700', cursor: 'pointer',
                  fontFamily: 'Inter, sans-serif', boxShadow: '0 4px 14px rgba(46,125,50,0.3)'
                }}
              >
                💾 Save New Password
              </button>
            </form>
          </div>
        )}

        {/* Account Status */}
        <div style={{
          backgroundColor: 'white', borderRadius: '16px',
          padding: 'clamp(14px, 4vw, 18px) clamp(14px, 4vw, 20px)',
          marginTop: 14, boxShadow: '0 2px 12px rgba(0,0,0,0.06)',
          display: 'flex', justifyContent: 'space-between', alignItems: 'center'
        }}>
          <div>
            <p style={{ fontSize: 'clamp(11px, 3vw, 13px)', color: '#888' }}>Account Status</p>
            <p style={{ fontSize: 'clamp(13px, 3.5vw, 15px)', fontWeight: '700', color: '#2e7d32', marginTop: 2 }}>🟢 Active</p>
          </div>
          <div style={{ textAlign: 'right' }}>
            <p style={{ fontSize: 'clamp(11px, 3vw, 13px)', color: '#888' }}>Account Type</p>
            <p style={{ fontSize: 'clamp(13px, 3.5vw, 15px)', fontWeight: '700', color: '#1a1a1a', marginTop: 2 }}>Agent</p>
          </div>
        </div>

        {/* Logout */}
        <button
          onClick={onLogout}
          style={{
            width: '100%', marginTop: 16,
            padding: 'clamp(13px, 3.5vw, 16px)',
            backgroundColor: 'white', color: '#e53935',
            border: '1.5px solid #ffcdd2', borderRadius: '14px',
            fontSize: 'clamp(13px, 3.5vw, 16px)', fontWeight: '700',
            cursor: 'pointer', display: 'flex', alignItems: 'center',
            justifyContent: 'center', gap: 8,
            fontFamily: 'Inter, sans-serif', boxShadow: '0 2px 8px rgba(0,0,0,0.05)'
          }}
        >
          🚪 Logout
        </button>

        <p style={{ textAlign: 'center', color: '#ccc', fontSize: 11, marginTop: 16, paddingBottom: 8 }}>
          © 2026 Hulusport Sport Betting
        </p>
      </div>
    </div>
  )
}
