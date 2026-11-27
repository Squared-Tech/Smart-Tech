import { Link } from 'react-router-dom'

const base =
  'inline-flex items-center justify-center gap-2 rounded-full px-6 py-3 text-sm font-semibold transition duration-300 focus-visible:outline-none focus-visible:ring-4'

const variants = {
  primary:
    'border border-white/15 bg-gradient-to-r from-[#9B6BFF] via-[#7C3AED] to-[#6D28D9] text-white shadow-lg shadow-[#7C3AED]/30 hover:-translate-y-0.5 hover:shadow-xl hover:shadow-[#8B5CF6]/40 focus-visible:ring-[#C4B5FD]/30',
  secondary:
    'border border-white/15 bg-white/[0.06] text-white shadow-sm backdrop-blur-md hover:-translate-y-0.5 hover:border-white/30 hover:bg-white/[0.1] focus-visible:ring-white/20',
  dark: 'border border-white/20 bg-white text-[#2A0F55] shadow-lg shadow-black/25 hover:-translate-y-0.5 hover:bg-[#F3E8FF] focus-visible:ring-white/30',
  light:
    'border border-white/25 bg-white/10 text-white backdrop-blur-md hover:-translate-y-0.5 hover:border-white/45 hover:bg-white/15 focus-visible:ring-white/25',
  whatsapp:
    'bg-[#25D366] text-[#04210F] shadow-lg shadow-[#25D366]/25 hover:-translate-y-0.5 hover:bg-[#1fbe5b] hover:shadow-xl hover:shadow-[#25D366]/30 focus-visible:ring-[#25D366]/30',
  ghost:
    'text-white/70 hover:bg-white/10 hover:text-white focus-visible:ring-white/20',
}

export default function Button({ to, href, variant = 'primary', className = '', children, ...props }) {
  const classes = `${base} ${variants[variant] || variants.primary} ${className}`

  if (to) {
    return (
      <Link to={to} className={classes} {...props}>
        {children}
      </Link>
    )
  }

  if (href) {
    const external = href.startsWith('http')
    return (
      <a
        href={href}
        className={classes}
        target={external ? '_blank' : undefined}
        rel={external ? 'noreferrer noopener' : undefined}
        {...props}
      >
        {children}
      </a>
    )
  }

  return (
    <button type="button" className={classes} {...props}>
      {children}
    </button>
  )
}
