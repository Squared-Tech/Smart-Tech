import { useId } from 'react'

export default function ProjectPreview({ variant = 'website', className = '' }) {
  const rawId = useId()
  const p = rawId.replace(/[^a-zA-Z0-9]/g, '')

  return (
    <svg
      viewBox="0 0 800 500"
      preserveAspectRatio="xMidYMid slice"
      className={className}
      aria-hidden="true"
      focusable="false"
    >
      <defs>
        <linearGradient id={`${p}-bg`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#2C1258" />
          <stop offset="55%" stopColor="#1E0B3F" />
          <stop offset="100%" stopColor="#150629" />
        </linearGradient>
        <linearGradient id={`${p}-brand`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#A78BFA" />
          <stop offset="50%" stopColor="#8B5CF6" />
          <stop offset="100%" stopColor="#5B21B6" />
        </linearGradient>
        <linearGradient id={`${p}-soft`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#2E1858" />
          <stop offset="100%" stopColor="#241043" />
        </linearGradient>
      </defs>

      <rect width="800" height="500" fill={`url(#${p}-bg)`} />
      <circle cx="712" cy="64" r="168" fill="#8B5CF6" opacity="0.2" />
      <circle cx="66" cy="446" r="150" fill="#E879F9" opacity="0.1" />
      <circle cx="688" cy="430" r="26" fill="#FFFFFF" opacity="0.18" />

      {variant === 'website' && <WebsiteMock p={p} />}
      {variant === 'dashboard' && <DashboardMock p={p} />}
      {variant === 'mobile' && <MobileMock p={p} />}
      {variant === 'document' && <DocumentMock p={p} />}
      {variant === 'brand' && <BrandMock p={p} />}
      {variant === 'data' && <DataMock p={p} />}
    </svg>
  )
}

function BrowserBar({ p, x = 90, y = 60, width = 620 }) {
  return (
    <g>
      <rect x={x} y={y} width={width} height="34" rx="14" fill="#2A1450" />
      <rect x={x} y={y + 17} width={width} height="17" fill="#2A1450" />
      <circle cx={x + 22} cy={y + 17} r="4.5" fill="#A78BFA" opacity="0.55" />
      <circle cx={x + 38} cy={y + 17} r="4.5" fill="#A78BFA" opacity="0.4" />
      <circle cx={x + 54} cy={y + 17} r="4.5" fill="#A78BFA" opacity="0.28" />
      <rect x={x + 232} y={y + 9} width="156" height="16" rx="8" fill="#FFFFFF" opacity="0.08" />
    </g>
  )
}

function WebsiteMock({ p }) {
  return (
    <g>
      <rect x="90" y="60" width="620" height="380" rx="18" fill="#1A0938" stroke="#FFFFFF" strokeOpacity="0.1" />
      <BrowserBar p={p} />
      <rect x="90" y="94" width="620" height="1" fill="#FFFFFF" opacity="0.08" />

      <rect x="118" y="122" width="250" height="16" rx="8" fill="#FFFFFF" opacity="0.85" />
      <rect x="118" y="150" width="188" height="11" rx="5.5" fill="#FFFFFF" opacity="0.42" />
      <rect x="118" y="169" width="214" height="11" rx="5.5" fill="#FFFFFF" opacity="0.28" />
      <rect x="118" y="198" width="98" height="30" rx="15" fill={`url(#${p}-brand)`} />
      <rect x="228" y="198" width="86" height="30" rx="15" fill="#FFFFFF" opacity="0.08" stroke="#FFFFFF" strokeOpacity="0.16" />
      <rect x="118" y="252" width="66" height="9" rx="4.5" fill="#C4B5FD" opacity="0.8" />
      <rect x="194" y="252" width="52" height="9" rx="4.5" fill="#FFFFFF" opacity="0.2" />

      <rect x="420" y="110" width="252" height="156" rx="14" fill={`url(#${p}-brand)`} />
      <circle cx="472" cy="150" r="17" fill="#FFFFFF" opacity="0.3" />
      <circle cx="536" cy="128" r="11" fill="#FFFFFF" opacity="0.2" />
      <circle cx="630" cy="188" r="22" fill="#FFFFFF" opacity="0.16" />
      <rect x="444" y="196" width="130" height="10" rx="5" fill="#FFFFFF" opacity="0.8" />
      <rect x="444" y="216" width="86" height="10" rx="5" fill="#FFFFFF" opacity="0.5" />

      <rect x="118" y="288" width="176" height="118" rx="12" fill={`url(#${p}-soft)`} stroke="#FFFFFF" strokeOpacity="0.07" />
      <rect x="312" y="288" width="176" height="118" rx="12" fill={`url(#${p}-soft)`} stroke="#FFFFFF" strokeOpacity="0.07" />
      <rect x="506" y="288" width="176" height="118" rx="12" fill={`url(#${p}-soft)`} stroke="#FFFFFF" strokeOpacity="0.07" />

      <circle cx="144" cy="316" r="10" fill="#C4B5FD" />
      <circle cx="338" cy="316" r="10" fill="#A78BFA" />
      <circle cx="532" cy="316" r="10" fill="#8B5CF6" />
      <rect x="134" y="340" width="108" height="9" rx="4.5" fill="#FFFFFF" opacity="0.55" />
      <rect x="134" y="358" width="132" height="8" rx="4" fill="#FFFFFF" opacity="0.28" />
      <rect x="328" y="340" width="92" height="9" rx="4.5" fill="#FFFFFF" opacity="0.55" />
      <rect x="328" y="358" width="124" height="8" rx="4" fill="#FFFFFF" opacity="0.28" />
      <rect x="522" y="340" width="112" height="9" rx="4.5" fill="#FFFFFF" opacity="0.55" />
      <rect x="522" y="358" width="100" height="8" rx="4" fill="#FFFFFF" opacity="0.28" />
    </g>
  )
}

function DashboardMock({ p }) {
  return (
    <g>
      <rect x="70" y="50" width="660" height="400" rx="18" fill="#1A0938" stroke="#FFFFFF" strokeOpacity="0.1" />

      <rect x="70" y="50" width="150" height="400" rx="18" fill={`url(#${p}-brand)`} />
      <rect x="200" y="50" width="20" height="400" fill={`url(#${p}-brand)`} />
      <circle cx="100" cy="88" r="10" fill="#FFFFFF" opacity="0.9" />
      <rect x="118" y="83" width="62" height="10" rx="5" fill="#FFFFFF" opacity="0.85" />
      <rect x="92" y="126" width="104" height="24" rx="8" fill="#FFFFFF" opacity="0.22" />
      <rect x="92" y="160" width="88" height="10" rx="5" fill="#FFFFFF" opacity="0.45" />
      <rect x="92" y="186" width="96" height="10" rx="5" fill="#FFFFFF" opacity="0.35" />
      <rect x="92" y="212" width="76" height="10" rx="5" fill="#FFFFFF" opacity="0.35" />
      <rect x="92" y="238" width="92" height="10" rx="5" fill="#FFFFFF" opacity="0.35" />
      <rect x="92" y="392" width="104" height="32" rx="10" fill="#FFFFFF" opacity="0.18" />

      <rect x="244" y="76" width="150" height="11" rx="5.5" fill="#FFFFFF" opacity="0.8" />
      <rect x="244" y="95" width="94" height="8" rx="4" fill="#FFFFFF" opacity="0.35" />

      <rect x="244" y="120" width="140" height="82" rx="12" fill={`url(#${p}-soft)`} stroke="#FFFFFF" strokeOpacity="0.07" />
      <rect x="402" y="120" width="140" height="82" rx="12" fill={`url(#${p}-soft)`} stroke="#FFFFFF" strokeOpacity="0.07" />
      <rect x="560" y="120" width="140" height="82" rx="12" fill={`url(#${p}-soft)`} stroke="#FFFFFF" strokeOpacity="0.07" />
      <rect x="260" y="136" width="46" height="8" rx="4" fill="#FFFFFF" opacity="0.35" />
      <rect x="260" y="154" width="74" height="16" rx="8" fill="#C4B5FD" opacity="0.9" />
      <rect x="260" y="180" width="58" height="7" rx="3.5" fill="#A78BFA" opacity="0.55" />
      <rect x="418" y="136" width="52" height="8" rx="4" fill="#FFFFFF" opacity="0.35" />
      <rect x="418" y="154" width="64" height="16" rx="8" fill="#C4B5FD" opacity="0.9" />
      <rect x="418" y="180" width="44" height="7" rx="3.5" fill="#A78BFA" opacity="0.55" />
      <rect x="576" y="136" width="44" height="8" rx="4" fill="#FFFFFF" opacity="0.35" />
      <rect x="576" y="154" width="80" height="16" rx="8" fill="#C4B5FD" opacity="0.9" />
      <rect x="576" y="180" width="52" height="7" rx="3.5" fill="#A78BFA" opacity="0.55" />

      <rect x="244" y="218" width="298" height="158" rx="12" fill="#241043" stroke="#FFFFFF" strokeOpacity="0.07" />
      <rect x="260" y="234" width="76" height="9" rx="4.5" fill="#FFFFFF" opacity="0.45" />
      <path
        d="M260 340 L296 316 L332 328 L368 292 L404 304 L440 268 L476 282 L512 250 L512 356 L260 356 Z"
        fill="#8B5CF6"
        opacity="0.22"
      />
      <path
        d="M260 340 L296 316 L332 328 L368 292 L404 304 L440 268 L476 282 L512 250"
        fill="none"
        stroke="#C4B5FD"
        strokeWidth="3"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <circle cx="512" cy="250" r="4.5" fill="#DDD6FE" />

      <rect x="560" y="218" width="140" height="158" rx="12" fill="#241043" stroke="#FFFFFF" strokeOpacity="0.07" />
      <rect x="574" y="234" width="58" height="9" rx="4.5" fill="#FFFFFF" opacity="0.45" />
      <rect x="574" y="262" width="18" height="76" rx="6" fill="#4C1D95" />
      <rect x="600" y="282" width="18" height="56" rx="6" fill="#6D28D9" />
      <rect x="626" y="248" width="18" height="90" rx="6" fill="#8B5CF6" />
      <rect x="652" y="270" width="18" height="68" rx="6" fill="#C4B5FD" />
      <rect x="574" y="350" width="96" height="7" rx="3.5" fill="#FFFFFF" opacity="0.25" />

      <rect x="244" y="392" width="456" height="1" fill="#FFFFFF" opacity="0.08" />
      <rect x="244" y="406" width="120" height="8" rx="4" fill="#FFFFFF" opacity="0.22" />
      <rect x="380" y="406" width="70" height="8" rx="4" fill="#FFFFFF" opacity="0.22" />
      <rect x="470" y="406" width="94" height="8" rx="4" fill="#FFFFFF" opacity="0.22" />
      <rect x="580" y="406" width="50" height="8" rx="4" fill="#FFFFFF" opacity="0.22" />
    </g>
  )
}

function MobileMock({ p }) {
  return (
    <g>
      <rect x="300" y="42" width="200" height="416" rx="30" fill="#12061F" stroke="#FFFFFF" strokeOpacity="0.16" />
      <rect x="308" y="50" width="184" height="400" rx="24" fill="#1A0938" />
      <rect x="372" y="58" width="56" height="8" rx="4" fill="#0B0318" />

      <rect x="308" y="74" width="184" height="126" rx="0" fill={`url(#${p}-brand)`} />
      <rect x="308" y="74" width="184" height="126" fill={`url(#${p}-brand)`} />
      <rect x="324" y="92" width="58" height="8" rx="4" fill="#FFFFFF" opacity="0.6" />
      <rect x="324" y="108" width="94" height="16" rx="8" fill="#FFFFFF" opacity="0.95" />

      <rect x="322" y="162" width="156" height="78" rx="14" fill="#2A1450" stroke="#FFFFFF" strokeOpacity="0.14" />
      <rect x="338" y="178" width="44" height="7" rx="3.5" fill="#FFFFFF" opacity="0.45" />
      <rect x="338" y="192" width="72" height="14" rx="7" fill="#C4B5FD" />
      <rect x="338" y="214" width="52" height="7" rx="3.5" fill="#A78BFA" opacity="0.7" />
      <circle cx="452" cy="198" r="15" fill="#3B1F72" />
      <circle cx="452" cy="198" r="6" fill="#C4B5FD" />

      <rect x="324" y="256" width="64" height="8" rx="4" fill="#FFFFFF" opacity="0.5" />
      {[0, 1, 2].map((row) => (
        <g key={row}>
          <rect x="322" y={274 + row * 44} width="156" height="36" rx="10" fill="#FFFFFF" opacity="0.05" stroke="#FFFFFF" strokeOpacity="0.07" />
          <circle cx="342" cy={292 + row * 44} r="9" fill={row === 1 ? '#8B5CF6' : '#A78BFA'} />
          <rect x="358" y={284 + row * 44} width="64" height="7" rx="3.5" fill="#FFFFFF" opacity="0.42" />
          <rect x="358" y={297 + row * 44} width="40" height="6" rx="3" fill="#FFFFFF" opacity="0.25" />
          <rect x="440" y={286 + row * 44} width="26" height="8" rx="4" fill="#C4B5FD" opacity="0.7" />
        </g>
      ))}

      <rect x="308" y="404" width="184" height="46" rx="0" fill="#17082F" />
      <circle cx="348" cy="426" r="7" fill="#C4B5FD" />
      <circle cx="392" cy="426" r="6" fill="#FFFFFF" opacity="0.25" />
      <circle cx="436" cy="426" r="6" fill="#FFFFFF" opacity="0.25" />
      <circle cx="480" cy="426" r="6" fill="#FFFFFF" opacity="0.25" />

      <rect x="526" y="118" width="170" height="92" rx="16" fill="#241043" stroke="#FFFFFF" strokeOpacity="0.12" />
      <circle cx="554" cy="146" r="12" fill="#3B1F72" />
      <circle cx="554" cy="146" r="5" fill="#C4B5FD" />
      <rect x="576" y="138" width="76" height="9" rx="4.5" fill="#FFFFFF" opacity="0.55" />
      <rect x="576" y="154" width="52" height="7" rx="3.5" fill="#FFFFFF" opacity="0.3" />
      <rect x="544" y="176" width="134" height="16" rx="8" fill="#FFFFFF" opacity="0.08" />

      <rect x="108" y="288" width="168" height="84" rx="16" fill="#241043" stroke="#FFFFFF" strokeOpacity="0.12" />
      <rect x="126" y="306" width="56" height="8" rx="4" fill="#FFFFFF" opacity="0.4" />
      <rect x="126" y="322" width="84" height="13" rx="6.5" fill="#C4B5FD" />
      <rect x="126" y="346" width="112" height="7" rx="3.5" fill="#A78BFA" opacity="0.55" />
    </g>
  )
}

function DocumentMock({ p }) {
  return (
    <g>
      <rect x="172" y="62" width="486" height="392" rx="14" fill="#FFFFFF" opacity="0.05" transform="rotate(-4 415 258)" />
      <rect x="152" y="48" width="496" height="406" rx="14" fill="#1A0938" stroke="#FFFFFF" strokeOpacity="0.1" />
      <rect x="152" y="48" width="496" height="12" rx="6" fill={`url(#${p}-brand)`} />

      <circle cx="186" cy="92" r="10" fill="#C4B5FD" opacity="0.2" />
      <circle cx="186" cy="92" r="4" fill="#C4B5FD" />
      <rect x="204" y="87" width="84" height="9" rx="4.5" fill="#FFFFFF" opacity="0.5" />
      <rect x="560" y="84" width="60" height="18" rx="9" fill="#FFFFFF" opacity="0.08" />

      <rect x="184" y="130" width="228" height="18" rx="9" fill="#FFFFFF" opacity="0.85" />
      <rect x="184" y="158" width="154" height="9" rx="4.5" fill="#FFFFFF" opacity="0.38" />

      <rect x="184" y="192" width="432" height="7" rx="3.5" fill="#FFFFFF" opacity="0.26" />
      <rect x="184" y="208" width="408" height="7" rx="3.5" fill="#FFFFFF" opacity="0.26" />
      <rect x="184" y="224" width="424" height="7" rx="3.5" fill="#FFFFFF" opacity="0.26" />
      <rect x="184" y="240" width="286" height="7" rx="3.5" fill="#FFFFFF" opacity="0.26" />

      <rect x="184" y="272" width="432" height="28" rx="8" fill="#2A1450" />
      <rect x="200" y="282" width="92" height="8" rx="4" fill="#C4B5FD" opacity="0.8" />
      <rect x="352" y="282" width="70" height="8" rx="4" fill="#C4B5FD" opacity="0.6" />
      <rect x="500" y="282" width="86" height="8" rx="4" fill="#C4B5FD" opacity="0.6" />
      {[0, 1, 2, 3].map((row) => (
        <g key={row}>
          <rect x="184" y={312 + row * 26} width="432" height="1" fill="#FFFFFF" opacity="0.08" />
          <rect x="200" y={320 + row * 26} width="88" height="7" rx="3.5" fill="#FFFFFF" opacity="0.28" />
          <rect x="352" y={320 + row * 26} width="64" height="7" rx="3.5" fill="#FFFFFF" opacity="0.28" />
          <rect x="500" y={320 + row * 26} width="74" height="7" rx="3.5" fill="#FFFFFF" opacity="0.28" />
        </g>
      ))}

      <rect x="184" y="424" width="120" height="8" rx="4" fill="#FFFFFF" opacity="0.22" />
      <path d="M364 430 q14 -10 28 0 t28 0" fill="none" stroke="#C4B5FD" strokeWidth="2.5" strokeLinecap="round" />
      <circle cx="556" cy="404" r="26" fill="none" stroke="#C4B5FD" opacity="0.4" strokeWidth="2" strokeDasharray="4 4" />
      <path d="M546 404 l7 8 l14 -16" fill="none" stroke="#C4B5FD" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
    </g>
  )
}

function BrandMock({ p }) {
  return (
    <g>
      <rect width="800" height="500" fill={`url(#${p}-brand)`} />
      <circle cx="720" cy="80" r="130" fill="#FFFFFF" opacity="0.06" />
      <circle cx="90" cy="440" r="110" fill="#FFFFFF" opacity="0.05" />

      <rect x="80" y="80" width="240" height="340" rx="22" fill="#FFFFFF" opacity="0.08" stroke="#FFFFFF" strokeOpacity="0.25" />
      <circle cx="148" cy="168" r="30" fill="#FFFFFF" opacity="0.95" />
      <circle cx="200" cy="140" r="18" fill="#FFFFFF" opacity="0.7" />
      <circle cx="208" cy="196" r="10" fill="#FFFFFF" opacity="0.5" />
      <rect x="112" y="236" width="144" height="14" rx="7" fill="#FFFFFF" opacity="0.9" />
      <rect x="112" y="260" width="94" height="9" rx="4.5" fill="#FFFFFF" opacity="0.55" />
      <rect x="112" y="320" width="120" height="30" rx="15" fill="#FFFFFF" />
      <rect x="112" y="362" width="84" height="9" rx="4.5" fill="#FFFFFF" opacity="0.4" />

      <rect x="348" y="80" width="376" height="150" rx="22" fill="#FFFFFF" opacity="0.08" stroke="#FFFFFF" strokeOpacity="0.2" />
      <rect x="372" y="104" width="82" height="9" rx="4.5" fill="#FFFFFF" opacity="0.4" />
      <circle cx="404" cy="166" r="26" fill="#8B5CF6" />
      <circle cx="466" cy="166" r="26" fill="#5B21B6" />
      <circle cx="528" cy="166" r="26" fill="#C4B5FD" />
      <circle cx="590" cy="166" r="26" fill="#EDE9FE" />
      <circle cx="652" cy="166" r="26" fill="#1B1035" stroke="#FFFFFF" strokeOpacity="0.25" />
      <rect x="378" y="204" width="54" height="6" rx="3" fill="#FFFFFF" opacity="0.3" />
      <rect x="440" y="204" width="54" height="6" rx="3" fill="#FFFFFF" opacity="0.3" />
      <rect x="502" y="204" width="54" height="6" rx="3" fill="#FFFFFF" opacity="0.3" />
      <rect x="564" y="204" width="54" height="6" rx="3" fill="#FFFFFF" opacity="0.3" />
      <rect x="626" y="204" width="54" height="6" rx="3" fill="#FFFFFF" opacity="0.3" />

      <rect x="348" y="258" width="376" height="162" rx="22" fill="#FFFFFF" opacity="0.12" stroke="#FFFFFF" strokeOpacity="0.25" />
      <text x="384" y="372" fill="#FFFFFF" fontFamily="'Plus Jakarta Sans', Inter, sans-serif" fontSize="92" fontWeight="800">
        Aa
      </text>
      <rect x="384" y="392" width="180" height="7" rx="3.5" fill="#FFFFFF" opacity="0.5" />
      <rect x="384" y="406" width="128" height="7" rx="3.5" fill="#FFFFFF" opacity="0.3" />
      <rect x="560" y="300" width="120" height="26" rx="13" fill="#FFFFFF" opacity="0.9" />
      <rect x="576" y="310" width="88" height="6" rx="3" fill="#3B176F" opacity="0.55" />
    </g>
  )
}

function DataMock({ p }) {
  return (
    <g>
      <rect x="80" y="66" width="640" height="372" rx="18" fill="#1A0938" stroke="#FFFFFF" strokeOpacity="0.1" />

      <rect x="104" y="92" width="128" height="12" rx="6" fill="#FFFFFF" opacity="0.8" />
      <rect x="104" y="114" width="86" height="8" rx="4" fill="#FFFFFF" opacity="0.32" />
      <rect x="586" y="92" width="110" height="28" rx="14" fill={`url(#${p}-brand)`} />
      <rect x="602" y="102" width="78" height="8" rx="4" fill="#FFFFFF" opacity="0.85" />

      <rect x="104" y="142" width="592" height="36" rx="8" fill="#2A1450" />
      <rect x="122" y="155" width="14" height="10" rx="3" fill="#8B5CF6" />
      <rect x="152" y="156" width="92" height="8" rx="4" fill="#C4B5FD" opacity="0.75" />
      <rect x="330" y="156" width="76" height="8" rx="4" fill="#C4B5FD" opacity="0.6" />
      <rect x="470" y="156" width="60" height="8" rx="4" fill="#C4B5FD" opacity="0.6" />
      <rect x="600" y="156" width="76" height="8" rx="4" fill="#C4B5FD" opacity="0.6" />

      {[0, 1, 2, 3, 4, 5].map((row) => (
        <g key={row}>
          <rect x="104" y={190 + row * 38} width="592" height="1" fill="#FFFFFF" opacity="0.07" />
          <rect x="122" y={204 + row * 38} width="12" height="12" rx="3" fill="#3B1F72" stroke="#8B5CF6" strokeWidth="1" />
          <rect x="152" y={205 + row * 38} width={row % 2 ? 128 : 104} height="9" rx="4.5" fill="#FFFFFF" opacity="0.42" />
          <rect x="330" y={205 + row * 38} width={row % 3 === 0 ? 88 : 72} height="9" rx="4.5" fill="#FFFFFF" opacity="0.28" />
          <rect x="470" y={205 + row * 38} width="56" height="9" rx="4.5" fill="#FFFFFF" opacity="0.28" />
          <rect
            x="600"
            y={200 + row * 38}
            width="78"
            height="20"
            rx="10"
            fill={
              row % 3 === 0
                ? 'rgba(16,185,129,0.22)'
                : row % 3 === 1
                  ? 'rgba(139,92,246,0.25)'
                  : 'rgba(245,158,11,0.22)'
            }
          />
          <rect
            x="614"
            y={206 + row * 38}
            width="50"
            height="8"
            rx="4"
            fill={row % 3 === 0 ? '#6EE7B7' : row % 3 === 1 ? '#DDD6FE' : '#FCD34D'}
            opacity="0.75"
          />
        </g>
      ))}

      <rect x="104" y="404" width="592" height="1" fill="#FFFFFF" opacity="0.07" />
      <rect x="104" y="416" width="64" height="7" rx="3.5" fill="#FFFFFF" opacity="0.22" />
      <rect x="560" y="414" width="64" height="9" rx="4.5" fill="#C4B5FD" opacity="0.35" />
      <rect x="640" y="414" width="56" height="9" rx="4.5" fill="#C4B5FD" opacity="0.2" />
    </g>
  )
}
