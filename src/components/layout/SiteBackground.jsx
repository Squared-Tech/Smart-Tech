import Bubbles from '../ui/Bubbles.jsx'

export default function SiteBackground() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 -z-10 overflow-hidden bg-night"
    >
      <div
        className="absolute inset-0"
        style={{
          background:
            'linear-gradient(152deg, #1C093C 0%, #260D52 36%, #1A0838 62%, #100421 100%)',
        }}
      />
      <Bubbles dense />
      <div
        className="absolute inset-0"
        style={{
          background:
            'radial-gradient(85% 65% at 50% 42%, rgba(9,2,24,0.5) 0%, rgba(9,2,24,0.18) 46%, rgba(9,2,24,0.72) 100%)',
        }}
      />
      <div
        className="absolute inset-x-0 top-0 h-40"
        style={{
          background: 'linear-gradient(180deg, rgba(9,2,24,0.6), transparent)',
        }}
      />
    </div>
  )
}
