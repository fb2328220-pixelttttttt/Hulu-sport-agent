export default function Dashboard({ user }) {
  const stats = [
    { label: 'Total Balance',   value: 'ETB 0.00', icon: '💰', color: '#e8f5e9' },
    { label: 'Total Deposits',  value: 'ETB 0.00', icon: '📥', color: '#e3f2fd' },
    { label: 'Total Withdrawn', value: 'ETB 0.00', icon: '📤', color: '#fff3e0' },
    { label: 'Total Commission', value: 'ETB 0.00', icon: '💎', color: '#f3e5f5' },
  ]

  return (
    <div style={{ backgroundColor: '#f9fdf9', minHeight: '100vh' }}>
      {/* Header */}
      <div style={{
        background: 'linear-gradient(135deg, #2e7d32 0%, #43a047 100%)',
        padding: 'clamp(20px, 5vw, 28px) clamp(16px, 4vw, 24px) clamp(50px, 12vw, 68px)',
        borderBottomLeftRadius: '28px',
        borderBottomRightRadius: '28px'
      }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <div>
            <p style={{ color: 'rgba(255,255,255,0.75)', fontSize: 'clamp(11px, 3vw, 13px)' }}>Welcome,</p>
            <h2 style={{ color: 'white', fontSize: 'clamp(16px, 4.5vw, 22px)', fontWeight: '700', marginTop: 2 }}>
              {user.username} 👋
            </h2>
          </div>
          <div style={{
            backgroundColor: 'rgba(255,255,255,0.2)',
            borderRadius: '12px',
            padding: '8px 12px',
            color: 'white',
            fontSize: 'clamp(10px, 2.5vw, 13px)',
            fontWeight: '600',
          }}>
            🔑 {user.agentCode}
          </div>
        </div>

        {/* Balance Card */}
        <div style={{
          marginTop: 18,
          backgroundColor: 'rgba(255,255,255,0.15)',
          borderRadius: '18px',
          padding: 'clamp(14px, 4vw, 22px)',
          border: '1px solid rgba(255,255,255,0.3)'
        }}>
          <p style={{ color: 'rgba(255,255,255,0.8)', fontSize: 'clamp(11px, 3vw, 13px)' }}>Account Balance</p>
          <p style={{ color: 'white', fontSize: 'clamp(26px, 7vw, 36px)', fontWeight: '800', marginTop: 4 }}>ETB 0.00</p>
          <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: 14 }}>
            <div>
              <p style={{ color: 'rgba(255,255,255,0.7)', fontSize: 'clamp(10px, 2.5vw, 12px)' }}>Agent Code</p>
              <p style={{ color: 'white', fontWeight: '600', fontSize: 'clamp(11px, 3vw, 14px)' }}>{user.agentCode}</p>
            </div>
            <div>
              <p style={{ color: 'rgba(255,255,255,0.7)', fontSize: 'clamp(10px, 2.5vw, 12px)' }}>Joined</p>
              <p style={{ color: 'white', fontWeight: '600', fontSize: 'clamp(11px, 3vw, 14px)' }}>{user.joinedDate}</p>
            </div>
          </div>
        </div>
      </div>

      <div style={{ padding: 'clamp(14px, 4vw, 22px)', marginTop: '-20px' }}>
        {/* Stats Grid */}
        <div style={{
          display: 'grid',
          gridTemplateColumns: '1fr 1fr',
          gap: 'clamp(10px, 3vw, 14px)',
          marginBottom: 22
        }}>
          {stats.map((stat, i) => (
            <div key={i} style={{
              backgroundColor: 'white',
              borderRadius: '16px',
              padding: 'clamp(12px, 3.5vw, 18px)',
              boxShadow: '0 2px 10px rgba(0,0,0,0.06)',
              display: 'flex',
              alignItems: 'center',
              gap: 10
            }}>
              <div style={{
                width: 'clamp(36px, 9vw, 44px)',
                height: 'clamp(36px, 9vw, 44px)',
                backgroundColor: stat.color,
                borderRadius: '12px',
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                fontSize: 'clamp(16px, 4.5vw, 22px)',
                flexShrink: 0
              }}>
                {stat.icon}
              </div>
              <div style={{ overflow: 'hidden' }}>
                <p style={{ fontSize: 'clamp(10px, 2.5vw, 12px)', color: '#888', fontWeight: '500' }}>{stat.label}</p>
                <p style={{ fontSize: 'clamp(12px, 3.5vw, 15px)', fontWeight: '700', color: '#1a1a1a', marginTop: 2 }}>{stat.value}</p>
              </div>
            </div>
          ))}
        </div>

        {/* Quick Actions */}
        <div style={{ marginBottom: 22 }}>
          <h3 style={{ fontSize: 'clamp(13px, 3.5vw, 16px)', fontWeight: '700', color: '#1a1a1a', marginBottom: 12 }}>Quick Actions</h3>
          <div style={{ display: 'flex', gap: 'clamp(8px, 2.5vw, 14px)' }}>
            {[
              { icon: '📥', label: 'Deposit',  bg: 'linear-gradient(135deg, #2e7d32, #43a047)', shadow: 'rgba(46,125,50,0.3)' },
              { icon: '📤', label: 'Withdraw', bg: 'linear-gradient(135deg, #1565c0, #1976d2)', shadow: 'rgba(21,101,192,0.3)' },
              { icon: '📊', label: 'Reports',  bg: 'linear-gradient(135deg, #6a1b9a, #8e24aa)', shadow: 'rgba(106,27,154,0.3)' },
            ].map(a => (
              <div key={a.label} style={{
                flex: 1,
                background: a.bg,
                borderRadius: '14px',
                padding: 'clamp(12px, 3.5vw, 18px) 8px',
                color: 'white',
                textAlign: 'center',
                cursor: 'pointer',
                boxShadow: `0 4px 12px ${a.shadow}`
              }}>
                <div style={{ fontSize: 'clamp(20px, 5.5vw, 26px)', marginBottom: 4 }}>{a.icon}</div>
                <div style={{ fontSize: 'clamp(11px, 3vw, 14px)', fontWeight: '600' }}>{a.label}</div>
              </div>
            ))}
          </div>
        </div>

        {/* Recent Activity */}
        <div>
          <h3 style={{ fontSize: 'clamp(13px, 3.5vw, 16px)', fontWeight: '700', color: '#1a1a1a', marginBottom: 12 }}>Recent Activity</h3>
          <div style={{
            backgroundColor: 'white',
            borderRadius: '16px',
            padding: '24px 20px',
            boxShadow: '0 2px 10px rgba(0,0,0,0.06)',
            textAlign: 'center',
            color: '#aaa'
          }}>
            <div style={{ fontSize: 36, marginBottom: 8 }}>📋</div>
            <p style={{ fontSize: 14, fontWeight: '500' }}>No recent activity</p>
            <p style={{ fontSize: 12, marginTop: 4 }}>Your transactions will appear here</p>
          </div>
        </div>
      </div>
    </div>
  )
}
