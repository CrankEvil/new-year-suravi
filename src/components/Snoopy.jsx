
// Snoopy artwork is cropped from the reference image supplied by the user.
// The same real character appears throughout the experience; no fake beagle.
export default function Snoopy({ pose = 'sitting', size = 140, className = '' }) {
  const dancing = pose === 'celebrate' || pose === 'dancing'
  const src = dancing
    ? `${import.meta.env.BASE_URL}images/snoopy_dancing.png`
    : `${import.meta.env.BASE_URL}images/snoopy.png`

  return (
    <span
      className={`snoopy snoopy-${pose} ${className}`}
      style={{ width: size, height: size * 1.18 }}
      role="img"
      aria-label="Snoopy"
      data-artwork={dancing ? 'dancing' : 'standing'}
    >
      <img src={src} alt="" draggable="false" />
      {pose === 'flowers' && <span className="snoopy-flower" aria-hidden="true">✿</span>}
      {pose === 'sleeping' && <span className="snoopy-zz" aria-hidden="true">z z</span>}
      {dancing && (
        <span className="snoopy-stars" aria-hidden="true">♥  ✦  ♥</span>
      )}
    </span>
  )
}
