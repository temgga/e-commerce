export default function StarRating({ value, className = '' }) {
  const full = Math.floor(value)
  const hasHalf = value - full >= 0.5
  const stars = Array.from({ length: 5 }, (_, i) => {
    if (i < full) return 'full'
    if (i === full && hasHalf) return 'half'
    return 'empty'
  })

  return (
    <div
      className={`flex items-center gap-0.5 ${className}`}
      aria-label={`Рейтинг ${value.toFixed(1)} из 5`}
      role="img"
    >
      {stars.map((k, i) => (
        <span
          key={i}
          className={
            k === 'full'
              ? 'text-amber-400'
              : k === 'half'
                ? 'text-amber-400 opacity-80'
                : 'text-slate-200'
          }
        >
          ★
        </span>
      ))}
    </div>
  )
}
