export default function HulusportLogo({ size = 90 }) {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '6px' }}>
      {/* SVG Logo Icon */}
      <svg width={size} height={size} viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg">
        {/* Outer swirl circle */}
        <circle cx="50" cy="50" r="44" stroke="#2e7d32" strokeWidth="5" fill="none" />
        {/* Inner swirl arc top-right */}
        <path
          d="M 50 10 C 72 10, 88 28, 88 50"
          stroke="#4caf50"
          strokeWidth="4"
          fill="none"
          strokeLinecap="round"
        />
        {/* Inner swirl arc bottom-left */}
        <path
          d="M 50 90 C 28 90, 12 72, 12 50"
          stroke="#4caf50"
          strokeWidth="4"
          fill="none"
          strokeLinecap="round"
        />
        {/* Inner circle */}
        <circle cx="50" cy="50" r="30" stroke="#2e7d32" strokeWidth="3.5" fill="white" />
        {/* Letter H */}
        <text
          x="50"
          y="58"
          textAnchor="middle"
          fontSize="30"
          fontWeight="bold"
          fill="#2e7d32"
          fontFamily="Inter, Arial, sans-serif"
        >
          H
        </text>
      </svg>

      {/* Brand name */}
      <div style={{ textAlign: 'center', lineHeight: 1.2 }}>
        <div style={{
          fontSize: size * 0.28,
          fontWeight: '600',
          color: '#2e7d32',
          letterSpacing: '0.5px',
          fontFamily: 'Inter, sans-serif'
        }}>
          hulusport
        </div>
        <div style={{
          fontSize: size * 0.14,
          color: '#555',
          letterSpacing: '1px',
          fontFamily: 'Inter, sans-serif'
        }}>
          Sport Betting
        </div>
      </div>
    </div>
  )
}
