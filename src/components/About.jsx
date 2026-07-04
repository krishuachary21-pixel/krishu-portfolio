import { motion } from 'framer-motion'
import { personalInfo } from './data/portfolio'
import { fadeInUp } from './motionVariants'

export default function About() {
  return (
    <div className="mx-auto max-w-6xl px-4 py-24">
      <motion.h2
        variants={fadeInUp}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
        className="mb-12 text-center text-3xl font-bold"
      >
        About <span className="text-[#38BDF8]">Me</span>
      </motion.h2>
      <motion.div
        variants={fadeInUp}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
        custom={1}
        className="mx-auto max-w-3xl rounded-2xl border border-white/10 bg-white/5 p-8"
      >
        <p className="mb-6 leading-relaxed text-gray-300">{personalInfo.intro}</p>
        <p className="leading-relaxed text-gray-400">{personalInfo.careerGoal}</p>
      </motion.div>
    </div>
  )
}
