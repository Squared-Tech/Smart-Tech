import { useId } from 'react'

const fieldBubbles = [
  { size: 380, left: '-9%', top: '-14%', opacity: 0.7, duration: 26, delay: 0 },
  { size: 150, left: '7%', top: '12%', opacity: 0.55, duration: 19, delay: 2 },
  { size: 300, left: '-12%', top: '46%', opacity: 0.5, duration: 24, delay: 4 },
  { size: 110, left: '10%', top: '64%', opacity: 0.48, duration: 21, delay: 1 },
  { size: 380, left: '1%', bottom: '-18%', opacity: 0.5, duration: 28, delay: 3 },
  { size: 340, right: '-10%', top: '-12%', opacity: 0.6, duration: 25, delay: 1.5 },
  { size: 170, right: '6%', top: '9%', opacity: 0.5, duration: 20, delay: 3 },
  { size: 260, right: '-7%', top: '42%', opacity: 0.45, duration: 27, delay: 2.4 },
  { size: 88, right: '12%', top: '58%', opacity: 0.45, duration: 18, delay: 0.8 },
  { size: 280, right: '1%', bottom: '-10%', opacity: 0.4, duration: 23, delay: 4 },
]

const innerBubbles = [
  { size: 62, left: '37%', top: '8%', opacity: 0.32, duration: 17, delay: 1 },
  { size: 30, left: '47%', top: '16%', opacity: 0.28, duration: 15, delay: 2.5 },
  { size: 92, left: '41%', bottom: '6%', opacity: 0.24, duration: 22, delay: 0.5 },
  { size: 22, left: '55%', bottom: '18%', opacity: 0.3, duration: 14, delay: 3 },
]

const panelBubbles = [
  { size: 220, left: '-12%', top: '-38%', opacity: 0.5, duration: 24, delay: 0 },
  { size: 96, right: '10%', top: '-16%', opacity: 0.42, duration: 18, delay: 1.5 },
  { size: 170, right: '-9%', bottom: '-32%', opacity: 0.38, duration: 26, delay: 2 },
  { size: 52, left: '14%', bottom: '10%', opacity: 0.35, duration: 16, delay: 0.8 },
]

const dust = [
  { left: '18%', top: '22%', size: 2, opacity: 0.5 },
  { left: '24%', top: '71%', size: 1.5, opacity: 0.4 },
  { left: '31%', top: '38%', size: 1, opacity: 0.35 },
  { left: '36%', top: '12%', size: 2, opacity: 0.4 },
  { left: '43%', top: '30%', size: 1, opacity: 0.3 },
  { left: '48%', top: '64%', size: 1.5, opacity: 0.35 },
  { left: '54%', top: '18%', size: 1, opacity: 0.3 },
  { left: '61%', top: '48%', size: 2, opacity: 0.4 },
  { left: '67%', top: '26%', size: 1, opacity: 0.3 },
  { left: '72%', top: '73%', size: 1.5, opacity: 0.4 },
  { left: '79%', top: '14%', size: 1, opacity: 0.35 },
  { left: '85%', top: '58%', size: 2, opacity: 0.45 },
  { left: '12%', top: '52%', size: 1, opacity: 0.3 },
  { left: '90%', top: '34%', size: 1.5, opacity: 0.35 },
]

const glowLayers = [
  {
    style: {
      width: '48vw',
      height: '48vw',
      left: '-14%',
      top: '30%',
      background: 'radial-gradient(circle, rgba(192,38,211,0.32) 0%, rgba(124,58,237,0.18) 38%, transparent 68%)',
    },
  },
  {
    style: {
      width: '60vw',
      height: '60vw',
      right: '-18%',
      top: '-18%',
      background: 'radial-gradient(circle, rgba(124,58,237,0.4) 0%, rgba(91,33,182,0.16) 42%, transparent 70%)',
    },
  },
  {
    style: {
      width: '34vw',
      height: '34vw',
      left: '34%',
      top: '-14%',
      background: 'radial-gradient(circle, rgba(196,181,253,0.2) 0%, rgba(139,92,246,0.08) 45%, transparent 72%)',
    },
  },
  {
    style: {
      width: '52vw',
      height: '52vw',
      left: '22%',
      bottom: '-28%',
      background: 'radial-gradient(circle, rgba(76,29,149,0.4) 0%, rgba(49,16,110,0.16) 46%, transparent 72%)',
    },
  },
]

export default function Bubbles({ variant = 'light', dense = false, className = '' }) {
  const rawId = useId()
  const id = rawId.replace(/[^a-zA-Z0-9]/g, '')
  const panel = variant === 'dark'
  const bubbles = panel ? panelBubbles : dense ? [...fieldBubbles, ...innerBubbles] : fieldBubbles

  return (
    <div
      aria-hidden="true"
      className={`pointer-events-none absolute inset-0 overflow-hidden ${className}`}
    >
      {!panel &&
        glowLayers.map((glow, index) => (
          <div
            key={`glow-${index}`}
            className="absolute rounded-full"
            style={glow.style}
          />
        ))}

      {!panel && (
        <svg
          className="absolute inset-0 h-full w-full"
          viewBox="0 0 1440 900"
          preserveAspectRatio="none"
          fill="none"
        >
          <defs>
            <linearGradient id={`${id}-arc`} x1="0" y1="0" x2="1" y2="0">
              <stop offset="0%" stopColor="#A78BFA" stopOpacity="0" />
              <stop offset="32%" stopColor="#DDD6FE" stopOpacity="0.65" />
              <stop offset="62%" stopColor="#8B5CF6" stopOpacity="0.5" />
              <stop offset="100%" stopColor="#A78BFA" stopOpacity="0" />
            </linearGradient>
            <linearGradient id={`${id}-arc-soft`} x1="0" y1="0" x2="1" y2="0">
              <stop offset="0%" stopColor="#7C3AED" stopOpacity="0" />
              <stop offset="50%" stopColor="#C4B5FD" stopOpacity="0.35" />
              <stop offset="100%" stopColor="#7C3AED" stopOpacity="0" />
            </linearGradient>
            <filter id={`${id}-blur`} x="-20%" y="-50%" width="140%" height="200%">
              <feGaussianBlur stdDeviation="1.4" />
            </filter>
          </defs>
          <g filter={`url(#${id}-blur)`}>
            <path
              d="M-80 430 C 240 560 430 190 760 300 S 1250 690 1520 420"
              stroke={`url(#${id}-arc)`}
              strokeWidth="1.4"
              opacity="0.6"
            />
            <path
              d="M-60 300 C 300 420 520 80 900 210 S 1300 480 1500 300"
              stroke={`url(#${id}-arc-soft)`}
              strokeWidth="1"
              opacity="0.5"
            />
            <path
              d="M180 910 C 360 700 620 770 790 540"
              stroke={`url(#${id}-arc)`}
              strokeWidth="1"
              opacity="0.3"
            />
          </g>
        </svg>
      )}

      {bubbles.map((bubble, index) => (
        <span
          key={`bubble-${index}`}
          className="glass-bubble bubble-drift"
          style={{
            width: bubble.size,
            height: bubble.size,
            left: bubble.left,
            right: bubble.right,
            top: bubble.top,
            bottom: bubble.bottom,
            opacity: bubble.opacity,
            animationDuration: `${bubble.duration}s`,
            animationDelay: `${bubble.delay}s`,
          }}
        />
      ))}

      {!panel &&
        dust.map((dot, index) => (
          <span
            key={`dust-${index}`}
            className="absolute rounded-full bg-white"
            style={{
              left: dot.left,
              top: dot.top,
              width: dot.size,
              height: dot.size,
              opacity: dot.opacity,
              boxShadow: '0 0 6px rgba(221,214,254,0.8)',
            }}
          />
        ))}
    </div>
  )
}
