import { motion } from 'framer-motion'

export default function GlassCard({ children, className = '', hover = true, ...props }) {
  return (
    <motion.div
      className={`glass-card p-6 transition-all duration-300 ${hover ? 'hover:-translate-y-1' : ''} ${className}`}
      {...props}
    >
      {children}
    </motion.div>
  )
}
