export default function Profile({ user, onLogout }) {
  const fields = [
    { label: 'Username',     value: user.username,   icon: '🏷️' },
    { label: 'Agent Code',   value: user.agentCode,  icon: '🔑' },
    { label: 'Member Since', value: user.joinedDate, icon: '📅' },
  ]

  const initials = user.username.replace(/[^a-zA-Z0-9]/g, '').slice(0, 2).toUpperCase()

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
          position: 'absolute',
          bottom: -44,
          left: '50%',
          transform: 'translateX(-50%)',
          width: 'clamp(76px, 20vw, 92px)',
          height: 'clamp(76px, 20vw, 92px)',
          borderRadius: '50%',
          background: 'linear-gradient(135deg, #1b5e20, #2e7d32)',
          border: '4px solid white',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          fontSize: 'clamp(22px, 6vw, 30px)',
          fontWeight: '800',
          color: 'white',
          boxShadow: '0 6px 20px rgba(0,0,0,0.2)',
          zIndex: 10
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
          display: 'inline-block',
          marginTop: 10,
          backgroundColor: '#e8f5e9',
          border: '1px solid #a5d6a7',
          borderRadius: '20px',
          padding: '5px 16px',
          fontSize: 'clamp(11px, 3vw, 13px)',
          fontWeight: '600',
          color: '#2e7d32'
        }}>
          ✅ Verified Agent
        </div>
      </div>

      {/* Info Cards */}
      <div style={{ padding: 'clamp(14px, 4vw, 22px)' }}>
        <div style={{
          backgroundColor: 'white',
          borderRadius: '20px',
          overflow: 'hidden',
          boxShadow: '0 2px 12px rgba(0,0,0,0.06)'
        }}>
          {fields.map((field, i) => (
            <div key={i} style={{
              display: 'flex',
              alignItems: 'center',
              padding: 'clamp(14px, 4vw, 18px) clamp(14px, 4vw, 20px)',
              borderBottom: i < fields.length - 1 ? '1px solid #f0f4f0' : 'none',
              gap: 14
            }}>
              <div style={{
                width: 'clamp(36px, 10vw, 44px)',
                height: 'clamp(36px, 10vw, 44px)',
                backgroundColor: '#e8f5e9',
                borderRadius: '12px',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                fontSize: 'clamp(16px, 4.5vw, 22px)',
                flexShrink: 0
              }}>
                {field.icon}
              </div>
              <div style={{ flex: 1, minWidth: 0 }}>
                <p style={{
                  fontSize: 'clamp(10px, 2.5vw, 12px)', color: '#999', fontWeight: '500',
                  textTransform: 'uppercase', letterSpacing: '0.5px'
                }}>
                  {field.label}
                </p>
                <p style={{
                  fontSize: 'clamp(13px, 3.5vw, 15px)', fontWeight: '600',
                  color: '#1a1a1a', marginTop: 2,
                  whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis'
                }}>
                  {field.value}
                </p>
              </div>
            </div>
          ))}
        </div>

        {/* Account Status */}
        <div style={{
          backgroundColor: 'white',
          borderRadius: '16px',
          padding: 'clamp(14px, 4vw, 18px) clamp(14px, 4vw, 20px)',
          marginTop: 14,
          boxShadow: '0 2px 12px rgba(0,0,0,0.06)',
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center'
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
            width: '100%',
            marginTop: 18,
            padding: 'clamp(13px, 3.5vw, 16px)',
            backgroundColor: 'white',
            color: '#e53935',
            border: '1.5px solid #ffcdd2',
            borderRadius: '14px',
            fontSize: 'clamp(13px, 3.5vw, 16px)',
            fontWeight: '700',
            cursor: 'pointer',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            gap: 8,
            fontFamily: 'Inter, sans-serif',
            boxShadow: '0 2px 8px rgba(0,0,0,0.05)'
          }}
        >
          🚪 Logout
        </button>

        <p style={{ textAlign: 'center', color: '#ccc', fontSize: 11, marginTop: 16, paddingBottom: 8 }}>
          © 2024 Hulusport Sport Betting
        </p>
      </div>
    </div>
  )
}
