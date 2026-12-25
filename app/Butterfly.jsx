// Courbes et axe du papillon de la marque. Chaque aile pivote à sa base.
export default function Butterfly({ flight = false }) {
  return (
    <svg
      className={flight ? 'butterfly flight' : 'butterfly'}
      aria-hidden="true"
      viewBox="0 0 64 64"
      width="36"
      height="36"
    >
      <g
        transform="translate(0 3) rotate(-12 32 29)"
        fill="currentColor"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinejoin="round"
      >
        {[false, true].map((right) => (
          <g key={String(right)} transform={right ? 'translate(64 0) scale(-1 1)' : undefined}>
            <g className="wing">
              <path
                d="M31 31C27 17 10 5 4 5c-1 18 2 24 19 27C9 31 8 42 13 48c7 7 15-3 18-17Z"
                fill={right ? 'var(--ballet)' : 'var(--rose)'}
              />
              <path d="M12 14Q23 19 31 31T18 43Q29 36 29 32Z" stroke="none" />
            </g>
          </g>
        ))}
        <path d="M25 14Q32 17 32 33Q32 17 39 14" fill="none" />
        <ellipse cx="32" cy="33" rx="1" ry="7" />
      </g>
    </svg>
  )
}
