import { motion, useReducedMotion } from 'framer-motion'

const tags = {
  div: motion.div,
  section: motion.section,
  article: motion.article,
  li: motion.li,
}

export default function Reveal({
  as = 'div',
  delay = 0,
  y = 24,
  className = '',
  children,
  ...props
}) {
  const reduceMotion = useReducedMotion()
  const Component = tags[as] || motion.div

  return (
    <Component
      initial={reduceMotion ? false : { opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-80px' }}
      transition={{ duration: 0.65, delay, ease: [0.22, 1, 0.36, 1] }}
      className={className}
      {...props}
    >
      {children}
    </Component>
  )
}
