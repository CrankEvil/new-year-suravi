export default function Celebration({ active = true, small = false }) {
  if (!active) return null
  const hearts = Array.from({ length: small ? 10 : 26 }, (_, i) => ({
    left: `${(i * 37 + 11) % 100}%`,
    delay: `${(i % 8) * 0.18}s`,
    duration: `${3.2 + (i % 5) * 0.35}s`,
    size: `${12 + (i % 4) * 5}px`,
  }))
  const balloons = Array.from({ length: small ? 4 : 9 }, (_, i) => ({
    left: `${(i * 29 + 7) % 96}%`,
    delay: `${(i % 5) * 0.35}s`,
    duration: `${5.5 + (i % 4) * 0.7}s`,
    color: i % 2 === 0 ? '#e63946' : '#d91e3c',
  }))
  const confetti = Array.from({ length: small ? 8 : 18 }, (_, i) => ({
    left: `${(i * 43 + 5) % 100}%`,
    delay: `${(i % 6) * 0.22}s`,
    color: i % 3 === 0 ? '#e63946' : i % 3 === 1 ? '#ff8fab' : '#cdb4db',
  }))

  return (
    <div className={`celebration ${small ? 'celebration-small' : ''}`} aria-hidden="true">
      {confetti.map((piece, i) => (
        <span
          key={`confetti-${i}`}
          className="confetti-piece"
          style={{ left: piece.left, animationDelay: piece.delay, '--confetti-color': piece.color }}
        />
      ))}
      {hearts.map((h, i) => (
        <span
          key={`heart-${i}`}
          className="floating-heart"
          style={{ left: h.left, animationDelay: h.delay, animationDuration: h.duration, fontSize: h.size }}
        >♥</span>
      ))}
      {balloons.map((b, i) => (
        <span
          key={`balloon-${i}`}
          className="floating-balloon"
          style={{
            left: b.left,
            animationDelay: b.delay,
            animationDuration: b.duration,
            '--balloon-color': b.color,
          }}
        >
          <svg viewBox="0 0 60 70" focusable="false">
            <path d="M30 3 C12 3 3 16 5 30 C7 44 20 53 30 57 C40 53 53 44 55 30 C57 16 48 3 30 3 Z" />
            <path className="balloon-shine" d="M17 13 C12 18 12 25 15 29" />
          </svg>
        </span>
      ))}
    </div>
  )
}
