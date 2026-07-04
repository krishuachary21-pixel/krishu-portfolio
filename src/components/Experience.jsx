import { motion } from 'framer-motion'
import { experience } from './data/portfolio'
import { fadeInUp } from './motionVariants'

export default function Experience() {
  return (
    <div className="mx-auto max-w-6xl px-4 py-24">
      <motion.h2
        variants={fadeInUp}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
        className="mb-12 text-center text-3xl font-bold"
      >
        Work <span className="text-[#38BDF8]">Experience</span>
      </motion.h2>
      <div className="space-y-6">
        {experience.map((job, i) => (
          <motion.div
            key={job.company}
            variants={fadeInUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            custom={i}
            className="rounded-2xl border border-white/10 bg-white/5 p-6"
          >
            <div className="mb-4 flex flex-wrap items-start justify-between gap-2">
              <div>
                <h3 className="text-xl font-semibold text-[#38BDF8]">{job.role}</h3>
                <p className="text-gray-300">{job.company}</p>
                <p className="text-sm text-gray-400">{job.location}</p>
              </div>
              <p className="text-sm text-gray-400">
                {job.start} – {job.end}
              </p>
            </div>
            <ul className="list-inside list-disc space-y-1 text-gray-400">
              {job.responsibilities.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </motion.div>
        ))}
      </div>
    </div>
  )
}
