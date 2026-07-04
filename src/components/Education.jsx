import { motion } from 'framer-motion'
import { education } from './data/portfolio'
import { fadeInUp } from './motionVariants'

export default function Education() {
  return (
    <div className="mx-auto max-w-6xl px-4 py-24">
      <motion.h2
        variants={fadeInUp}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
        className="mb-12 text-center text-3xl font-bold"
      >
        <span className="text-[#38BDF8]">Education</span>
      </motion.h2>
      <div className="grid gap-6 md:grid-cols-2">
        {education.map((item, i) => (
          <motion.div
            key={item.id}
            variants={fadeInUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            custom={i}
            className="rounded-2xl border border-white/10 bg-white/5 p-6"
          >
            <h3 className="mb-2 text-lg font-semibold text-[#38BDF8]">{item.degree}</h3>
            <p className="mb-1 text-gray-300">{item.institution}</p>
            {item.completed && (
              <p className="text-sm text-gray-400">Completed: {item.completed} · GPA: {item.gpa}</p>
            )}
            {item.status && (
              <p className="text-sm text-gray-400">Status: {item.status}</p>
            )}
          </motion.div>
        ))}
      </div>
    </div>
  )
}
