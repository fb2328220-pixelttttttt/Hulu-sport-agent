export default function Withdrawal() {
  return (
    <div style={{
      minHeight: '100vh',
      backgroundColor: '#f9fdf9',
      display: 'flex',
      flexDirection: 'column',
    }}>
      {/* Header */}
      <div style={{
        background: 'linear-gradient(135deg, #1b5e20 0%, #2e7d32 100%)',
        padding: '24px 20px 28px',
        borderBottomLeftRadius: '28px',
        borderBottomRightRadius: '28px'
      }}>
        <h2 style={{ color: 'white', fontSize: 20, fontWeight: '700' }}>📤 Withdrawal</h2>
        <p style={{ color: 'rgba(255,255,255,0.75)', fontSize: 13, marginTop: 4 }}>
          Withdrawal requests
        </p>
      </div>

      {/* Empty state */}
      <div style={{
        flex: 1,
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        padding: '40px 24px',
        textAlign: 'center'
      }}>
        <div style={{
          width: 100, height: 100,
          backgroundColor: '#e8f5e9',
          borderRadius: '50%',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          fontSize: 44,
          marginBottom: 24,
          boxShadow: '0 4px 16px rgba(46,125,50,0.15)'
        }}>
          📋
        </div>

        <h3 style={{
          fontSize: 20,
          fontWeight: '800',
          color: '#2e7d32',
          marginBottom: 10
        }}>
          No Withdraw Request
        </h3>

        <p style={{
          fontSize: 14,
          color: '#aaa',
          lineHeight: 1.6,
          maxWidth: 260
        }}>
          There are currently no withdrawal requests to display.
        </p>
      </div>
    </div>
  )
}
