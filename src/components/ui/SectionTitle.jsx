import { motion } from 'framer-motion'
import { fadeInUp } from '../../utils/motionVariants'

export default function SectionTitle({ eyebrow, title, highlight, subtitle, align = 'center' }) {
  const alignClass = align === 'left' ? 'text-left' : 'text-center'

  return (
    <motion.div
      variants={fadeInUp}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, margin: '-80px' }}
      className={`mb-14 ${alignClass}`}
    >
      {eyebrow && (
        <p className="mb-3 text-sm font-medium uppercase tracking-[0.2em] text-accent-light">
          {eyebrow}
        </p>
      )}
      <h2 className="text-3xl font-bold sm:text-4xl lg:text-[2.75rem]">
        {title}{' '}
        {highlight && <span className="gradient-text">{highlight}</span>}
      </h2>
      {subtitle && (
        <p className="mx-auto mt-4 max-w-2xl text-base text-gray-400 sm:text-lg">
          {subtitle}
        </p>
      )}
      <div className={`section-divider mt-8 ${align === 'center' ? 'mx-auto max-w-xs' : 'max-w-xs'}`} />
    </motion.div>
  )
}
