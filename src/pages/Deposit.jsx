import { useState } from 'react'

const PAYMENT_METHODS = [
  { id: 'cbebirr',    name: 'CBE Birr',    logo: '/logos/cbebirr.png',    color: '#1565c0', bg: '#e3f2fd', border: '#90caf9' },
  { id: 'telebirr',   name: 'Telebirr',    logo: '/logos/telebirr.png',   color: '#e65100', bg: '#fff3e0', border: '#ffcc80' },
  { id: 'mpesa',      name: 'M-Pesa',      logo: '/logos/mpesa.png',      color: '#1b5e20', bg: '#e8f5e9', border: '#a5d6a7' },
  { id: 'awash',      name: 'Awash Bank',  logo: '/logos/awash.png',      color: '#6a1b9a', bg: '#f3e5f5', border: '#ce93d8' },
  { id: 'abyssinia',  name: 'Abyssinia',   logo: '/logos/abyssinia.png',  color: '#bf360c', bg: '#fbe9e7', border: '#ffab91' },
  { id: 'abay',       name: 'Abay Bank',   logo: '/logos/abay.png',       color: '#004d40', bg: '#e0f2f1', border: '#80cbc4' },
]

export default function Deposit({ user }) {
  const [selected, setSelected] = useState([])
  const [submitted, setSubmitted] = useState(false)
  const [loading, setLoading] = useState(false)

  const toggle = (id) => {
    setSelected(prev =>
      prev.includes(id) ? prev.filter(x => x !== id) : [...prev, id]
    )
  }

  const handleSubmit = () => {
    if (selected.length === 0) return
    setLoading(true)
    setTimeout(() => { setLoading(false); setSubmitted(true) }, 1400)
  }

  const selectedMethods = PAYMENT_METHODS.filter(m => selected.includes(m.id))

  // ── After submission: show only selected methods ──
  if (submitted) return (
    <div style={{ minHeight: '100vh', backgroundColor: '#f9fdf9' }}>
      {/* Header */}
      <div style={{
        background: 'linear-gradient(135deg, #2e7d32 0%, #43a047 100%)',
        padding: '24px 20px 28px',
        borderBottomLeftRadius: '28px',
        borderBottomRightRadius: '28px'
      }}>
        <h2 style={{ color: 'white', fontSize: 20, fontWeight: '700' }}>💰 Deposit</h2>
        <p style={{ color: 'rgba(255,255,255,0.75)', fontSize: 13, marginTop: 4 }}>
          Active payment methods
        </p>
      </div>

      <div style={{ padding: '24px 20px' }}>
        <p style={{ fontSize: 14, fontWeight: '700', color: '#2e7d32', marginBottom: 16 }}>
          ✅ Selected Payment Methods
        </p>

        <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
          {selectedMethods.map(m => (
            <div key={m.id} style={{
              display: 'flex',
              alignItems: 'center',
              gap: 14,
              padding: '14px 16px',
              backgroundColor: 'white',
              borderRadius: '16px',
              border: `1.5px solid ${m.border}`,
              boxShadow: '0 2px 10px rgba(0,0,0,0.05)'
            }}>
              <img
                src={m.logo}
                alt={m.name}
                style={{
                  width: 48, height: 48,
                  objectFit: 'contain',
                  borderRadius: '10px',
                  flexShrink: 0
                }}
              />
              <span style={{
                fontSize: 15,
                fontWeight: '700',
                color: m.color
              }}>
                {m.name}
              </span>
            </div>
          ))}
        </div>

        <button
          onClick={() => { setSubmitted(false); setSelected([]) }}
          style={{
            width: '100%',
            marginTop: 28,
            padding: '15px',
            background: 'linear-gradient(135deg, #2e7d32, #43a047)',
            color: 'white', border: 'none', borderRadius: '14px',
            fontSize: 15, fontWeight: '700', cursor: 'pointer',
            fontFamily: 'Inter, sans-serif',
            boxShadow: '0 4px 15px rgba(46,125,50,0.35)'
          }}
        >
          ← New Deposit
        </button>
      </div>
    </div>
  )

  // ── Main deposit page ──
  return (
    <div style={{ minHeight: '100vh', backgroundColor: '#f9fdf9', paddingBottom: 32 }}>
      {/* Header */}
      <div style={{
        background: 'linear-gradient(135deg, #2e7d32 0%, #43a047 100%)',
        padding: '24px 20px 28px',
        borderBottomLeftRadius: '28px',
        borderBottomRightRadius: '28px'
      }}>
        <h2 style={{ color: 'white', fontSize: 20, fontWeight: '700' }}>💰 Deposit</h2>
        <p style={{ color: 'rgba(255,255,255,0.75)', fontSize: 13, marginTop: 4 }}>
          Select payment methods to activate
        </p>
      </div>

      <div style={{ padding: '20px' }}>
        {/* Agent bar */}
        <div style={{
          backgroundColor: '#e8f5e9',
          borderRadius: '14px',
          padding: '12px 18px',
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          marginBottom: 22,
          border: '1px solid #c8e6c9'
        }}>
          <div>
            <p style={{ fontSize: 11, color: '#666' }}>Agent</p>
            <p style={{ fontSize: 13, fontWeight: '600', color: '#2e7d32' }}>{user.username}</p>
          </div>
          <div>
            <p style={{ fontSize: 11, color: '#666' }}>Code</p>
            <p style={{ fontSize: 13, fontWeight: '600', color: '#2e7d32' }}>{user.agentCode}</p>
          </div>
        </div>

        <p style={{ fontSize: 14, fontWeight: '700', color: '#1a1a1a', marginBottom: 14 }}>
          Choose Payment Methods
        </p>

        {/* 3×2 Grid */}
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(3, 1fr)',
          gap: '12px',
          marginBottom: 24
        }}>
          {PAYMENT_METHODS.map(method => {
            const isSelected = selected.includes(method.id)
            return (
              <button
                key={method.id}
                type="button"
                onClick={() => toggle(method.id)}
                style={{
                  display: 'flex',
                  flexDirection: 'column',
                  alignItems: 'center',
                  justifyContent: 'center',
                  gap: 8,
                  padding: '14px 8px',
                  backgroundColor: isSelected ? method.bg : 'white',
                  border: `2px solid ${isSelected ? method.color : '#e0e0e0'}`,
                  borderRadius: '16px',
                  cursor: 'pointer',
                  transition: 'all 0.18s',
                  boxShadow: isSelected
                    ? `0 4px 14px ${method.color}30`
                    : '0 2px 8px rgba(0,0,0,0.05)',
                  position: 'relative',
                  outline: 'none'
                }}
              >
                {/* Checkmark badge */}
                {isSelected && (
                  <div style={{
                    position: 'absolute', top: 7, right: 7,
                    width: 18, height: 18,
                    backgroundColor: method.color,
                    borderRadius: '50%',
                    display: 'flex', alignItems: 'center', justifyContent: 'center',
                    fontSize: 10, color: 'white', fontWeight: '800'
                  }}>✓</div>
                )}

                <img
                  src={method.logo}
                  alt={method.name}
                  style={{
                    width: 44, height: 44,
                    objectFit: 'contain',
                    borderRadius: '8px'
                  }}
                />

                <span style={{
                  fontSize: 11,
                  fontWeight: '600',
                  color: isSelected ? method.color : '#555',
                  textAlign: 'center',
                  lineHeight: 1.2
                }}>
                  {method.name}
                </span>
              </button>
            )
          })}
        </div>

        {/* Selected list preview */}
        {selectedMethods.length > 0 ? (
          <div style={{
            backgroundColor: 'white',
            borderRadius: '18px',
            padding: '16px',
            marginBottom: 20,
            boxShadow: '0 2px 12px rgba(0,0,0,0.06)',
            border: '1px solid #e8f5e9'
          }}>
            <p style={{ fontSize: 13, fontWeight: '700', color: '#2e7d32', marginBottom: 12 }}>
              Selected ({selectedMethods.length})
            </p>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }}>
              {selectedMethods.map(m => (
                <div key={m.id} style={{
                  display: 'flex', alignItems: 'center', gap: 6,
                  backgroundColor: m.bg,
                  border: `1px solid ${m.border}`,
                  borderRadius: '20px',
                  padding: '5px 12px 5px 6px'
                }}>
                  <img src={m.logo} alt={m.name} style={{ width: 20, height: 20, objectFit: 'contain', borderRadius: '4px' }} />
                  <span style={{ fontSize: 12, fontWeight: '600', color: m.color }}>{m.name}</span>
                  <span
                    onClick={() => toggle(m.id)}
                    style={{ fontSize: 12, color: '#aaa', cursor: 'pointer', marginLeft: 2 }}
                  >✕</span>
                </div>
              ))}
            </div>
          </div>
        ) : (
          <div style={{
            backgroundColor: 'white',
            borderRadius: '16px',
            padding: '20px',
            textAlign: 'center',
            marginBottom: 20,
            border: '1.5px dashed #e0e0e0'
          }}>
            <div style={{ fontSize: 30, marginBottom: 6 }}>💳</div>
            <p style={{ fontSize: 13, color: '#aaa' }}>Tap a method above to select it</p>
          </div>
        )}

        {/* Submit */}
        <button
          onClick={handleSubmit}
          disabled={selected.length === 0 || loading}
          style={{
            width: '100%',
            padding: '15px',
            background: selected.length === 0
              ? '#e0e0e0'
              : loading ? '#a5d6a7'
              : 'linear-gradient(135deg, #2e7d32 0%, #43a047 100%)',
            color: selected.length === 0 ? '#aaa' : 'white',
            border: 'none',
            borderRadius: '14px',
            fontSize: 15,
            fontWeight: '700',
            cursor: selected.length === 0 || loading ? 'not-allowed' : 'pointer',
            boxShadow: selected.length > 0 ? '0 4px 15px rgba(46,125,50,0.35)' : 'none',
            fontFamily: 'Inter, sans-serif',
            transition: 'all 0.2s'
          }}
        >
          {loading
            ? '⏳ Processing...'
            : selected.length === 0
              ? 'Select at least one method'
              : `📥 Submit (${selected.length} method${selected.length > 1 ? 's' : ''})`
          }
        </button>
      </div>
    </div>
  )
}
