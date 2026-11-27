import { useId } from 'react'

const OUTLINE =
  'M187 218 L261 211 L357 239 L417 295 L490 358 L557 309 L557 253 L594 127 L661 36 L728 85 L831 99 L861 211 L824 302 L816 372 L868 435 L661 491 L594 575 L439 645 L306 691 L254 687 L173 666 L114 652 L47 526 L25 407 L32 351 L99 281 L158 225 Z'

export const mapCities = [
  { name: 'Chibombo', note: 'Office', x: 445, y: 467 },
  { name: 'Kabwe', x: 502, y: 452 },
  { name: 'Lusaka', note: 'Office', x: 489, y: 520 },
  { name: 'Ndola', x: 515, y: 349 },
]

const routes = [
  { d: 'M445 467 Q474 456 502 452' },
  { d: 'M445 467 Q470 494 489 520' },
  { d: 'M445 467 Q472 405 515 349' },
]

export default function ZambiaMap({ tone = 'dark', className = '' }) {
  const rawId = useId()
  const id = rawId.replace(/[^a-zA-Z0-9]/g, '')
  const dark = tone === 'dark'
  const labelStroke = dark ? '#3B176F' : '#F1EAFF'
  const labelFill = dark ? '#FFFFFF' : '#3B176F'

  return (
    <svg
      viewBox="0 0 900 740"
      className={className}
      role="img"
      aria-labelledby={`${id}-title ${id}-desc`}
    >
      <title id={`${id}-title`}>SmartTech Digital Centre service coverage across Zambia</title>
      <desc id={`${id}-desc`}>
        Map illustration of Zambia marking the SmartTech locations in Chibombo, Kabwe, Lusaka,
        and Ndola.
      </desc>

      <defs>
        <linearGradient id={`${id}-fill`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor={dark ? '#7C4BE0' : '#F1EAFF'} />
          <stop offset="100%" stopColor={dark ? '#40198A' : '#D9C6FB'} />
        </linearGradient>
        <linearGradient id={`${id}-edge`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor={dark ? '#C9B3FF' : '#9A6FF0'} />
          <stop offset="100%" stopColor={dark ? '#8A5BE8' : '#6C2BD9'} />
        </linearGradient>
        <filter id={`${id}-glow`} x="-30%" y="-30%" width="160%" height="160%">
          <feDropShadow dx="0" dy="14" stdDeviation="18" floodColor={dark ? '#1E0B45' : '#6C2BD9'} floodOpacity={dark ? 0.55 : 0.25} />
        </filter>
        <filter id={`${id}-label`} x="-40%" y="-40%" width="180%" height="180%">
          <feDropShadow dx="0" dy="2" stdDeviation="3" floodColor={dark ? '#2A0F5E' : '#FFFFFF'} floodOpacity="0.9" />
        </filter>
      </defs>

      <g filter={`url(#${id}-glow)`}>
        <path
          d={OUTLINE}
          fill={`url(#${id}-fill)`}
          stroke={dark ? 'rgba(226,212,255,0.55)' : 'rgba(108,43,217,0.35)'}
          strokeWidth="2.5"
          strokeLinejoin="round"
        />
        <path
          d={OUTLINE}
          fill="none"
          stroke={dark ? 'rgba(255,255,255,0.10)' : 'rgba(255,255,255,0.65)'}
          strokeWidth="10"
          strokeLinejoin="round"
        />
      </g>

      <text
        x="560"
        y="620"
        textAnchor="middle"
        fill={dark ? '#FFFFFF' : '#6C2BD9'}
        opacity={dark ? 0.12 : 0.14}
        fontSize="40"
        fontWeight="800"
        letterSpacing="14"
        fontFamily="'Plus Jakarta Sans', Inter, sans-serif"
      >
        ZAMBIA
      </text>

      <g stroke={dark ? 'rgba(255,255,255,0.45)' : 'rgba(108,43,217,0.35)'} strokeWidth="2.2" strokeDasharray="5 8" fill="none" strokeLinecap="round">
        {routes.map((route) => (
          <path key={route.d} d={route.d} />
        ))}
      </g>

      <g>
        <circle cx="445" cy="467" r="70" fill="none" stroke={dark ? 'rgba(255,255,255,0.18)' : 'rgba(108,43,217,0.16)'} strokeWidth="1.5" strokeDasharray="4 10" />
        <circle cx="445" cy="467" r="100" fill="none" stroke={dark ? 'rgba(255,255,255,0.10)' : 'rgba(108,43,217,0.09)'} strokeWidth="1.5" strokeDasharray="4 12" />
      </g>

      {mapCities.map((city) => (
        <g key={city.name}>
          <circle
            cx={city.x}
            cy={city.y}
            r={11}
            fill={dark ? 'rgba(255,255,255,0.35)' : 'rgba(108,43,217,0.28)'}
            className="map-ring"
          />
          <circle
            cx={city.x}
            cy={city.y}
            r={8}
            fill="#FFFFFF"
            stroke={`url(#${id}-edge)`}
            strokeWidth="3.5"
          />
          <circle cx={city.x} cy={city.y} r={3} fill={dark ? '#6C2BD9' : '#3B176F'} />

          {city.name === 'Chibombo' && (
            <g
              fill={labelFill}
              fontFamily="'Plus Jakarta Sans', Inter, sans-serif"
              textAnchor="end"
              filter={`url(#${id}-label)`}
              paintOrder="stroke"
              stroke={labelStroke}
              strokeWidth="5"
            >
              <text x={city.x - 22} y={city.y + 2} fontSize="18" fontWeight="800">
                {city.name}
              </text>
              <text x={city.x - 22} y={city.y + 20} fontSize="11.5" fontWeight="600" opacity="0.75">
                {city.note}
              </text>
            </g>
          )}

          {city.name === 'Kabwe' && (
            <text
              x={city.x + 20}
              y={city.y + 2}
              fill={labelFill}
              fontSize="16.5"
              fontWeight="700"
              fontFamily="'Plus Jakarta Sans', Inter, sans-serif"
              filter={`url(#${id}-label)`}
              paintOrder="stroke"
              stroke={labelStroke}
              strokeWidth="5"
            >
              {city.name}
            </text>
          )}

          {city.name === 'Lusaka' && (
            <g
              fill={labelFill}
              fontFamily="'Plus Jakarta Sans', Inter, sans-serif"
              filter={`url(#${id}-label)`}
              paintOrder="stroke"
              stroke={labelStroke}
              strokeWidth="5"
            >
              <text x={city.x + 20} y={city.y + 14} fontSize="16.5" fontWeight="700">
                {city.name}
              </text>
              <text x={city.x + 20} y={city.y + 32} fontSize="11.5" fontWeight="600" opacity="0.75">
                {city.note}
              </text>
            </g>
          )}

          {city.name === 'Ndola' && (
            <text
              x={city.x + 20}
              y={city.y - 8}
              fill={labelFill}
              fontSize="16.5"
              fontWeight="700"
              fontFamily="'Plus Jakarta Sans', Inter, sans-serif"
              filter={`url(#${id}-label)`}
              paintOrder="stroke"
              stroke={labelStroke}
              strokeWidth="5"
            >
              {city.name}
            </text>
          )}
        </g>
      ))}

      <g transform="translate(770 640)" opacity={dark ? 0.8 : 0.65}>
        <circle r="26" fill={dark ? 'rgba(255,255,255,0.08)' : 'rgba(108,43,217,0.08)'} stroke={dark ? 'rgba(255,255,255,0.25)' : 'rgba(108,43,217,0.2)'} />
        <path d="M0 -14 L7 8 L0 3 L-7 8 Z" fill={dark ? '#E2D4FF' : '#6C2BD9'} />
        <text y="-31" textAnchor="middle" fontSize="10" fontWeight="700" fill={dark ? 'rgba(255,255,255,0.6)' : 'rgba(34,34,34,0.55)'}>
          N
        </text>
      </g>
    </svg>
  )
}
