import WhatsAppIcon from '../ui/WhatsAppIcon.jsx'
import { representativeWhatsappLabel, whatsappLink } from '../../data/site.js'

export default function WhatsAppFloat() {
  return (
    <a
      href={whatsappLink()}
      target="_blank"
      rel="noreferrer noopener"
      aria-label={representativeWhatsappLabel}
      className="group fixed bottom-5 right-5 z-50 flex items-center gap-3 sm:bottom-6 sm:right-6"
    >
      <span className="pointer-events-none hidden translate-x-2 rounded-full border border-white/15 bg-[#1A0938]/90 px-4 py-2 text-xs font-semibold text-white opacity-0 shadow-lg shadow-black/30 backdrop-blur-md transition duration-300 group-hover:translate-x-0 group-hover:opacity-100 sm:block">
        {representativeWhatsappLabel}
      </span>
      <span className="relative grid h-14 w-14 place-items-center rounded-full bg-[#25D366] text-white shadow-xl shadow-[#25D366]/35 transition duration-300 group-hover:scale-105 group-hover:bg-[#1fbe5b]">
        <span aria-hidden="true" className="wa-pulse absolute inset-0 rounded-full bg-[#25D366]/50" />
        <WhatsAppIcon className="relative h-7 w-7" />
      </span>
    </a>
  )
}