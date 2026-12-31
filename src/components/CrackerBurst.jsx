export default function CrackerBurst({ small = false }) {
  const particles = Array.from({ length: small ? 14 : 28 }, (_, i) => ({
    x: `${((i * 47) % 180) - 90}px`,
    y: `${-70 - ((i * 31) % 150)}px`,
    delay: `${(i % 7) * 0.12}s`,
    color: i % 3 === 0 ? '#e63946' : i % 3 === 1 ? '#ff8fab' : '#cdb4db',
    rotate: `${(i % 2 ? 1 : -1) * (90 + i * 17)}deg`,
  }))

  return (
    <div className={`cracker-burst ${small ? 'cracker-burst-small' : ''}`} aria-hidden="true">
      <span className="cracker-stick cracker-stick-left" />
      <span className="cracker-stick cracker-stick-right" />
      <span className="cracker-flash" />
      {particles.map((particle, index) => (
        <span
          key={index}
          className="cracker-particle"
          style={{
            '--cracker-x': particle.x,
            '--cracker-y': particle.y,
            '--cracker-delay': particle.delay,
            '--cracker-color': particle.color,
            '--cracker-rotate': particle.rotate,
          }}
        />
      ))}
    </div>
  )
}
