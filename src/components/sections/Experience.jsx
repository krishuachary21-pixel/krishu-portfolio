import { motion } from 'framer-motion'
import { HiBriefcase, HiLocationMarker } from 'react-icons/hi'
import { experience } from '../../data/portfolio'
import { fadeInUp } from '../../utils/motionVariants'
import SectionTitle from '../ui/SectionTitle'
import GlassCard from '../ui/GlassCard'

export default function ExperienceSection() {
  return (
    <div className="mx-auto max-w-7xl px-4 py-24 sm:px-6 lg:px-8">
      <SectionTitle
        eyebrow="Experience"
        title="Professional"
        highlight="Journey"
        subtitle="Real-world experience building production-ready web interfaces."
      />

      <div className="relative">
        <div className="absolute left-6 top-0 hidden h-full w-px bg-gradient-to-b from-accent via-accent-light/50 to-transparent md:block" />

        <div className="space-y-8">
          {experience.map((job, i) => (
            <motion.div
              key={job.company}
              variants={fadeInUp}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: '-60px' }}
              custom={i}
              className="relative md:pl-16"
            >
              <div className="absolute left-4 top-8 hidden h-4 w-4 rounded-full border-4 border-bg-primary bg-accent md:block" />

              <GlassCard className="group">
                <div className="mb-4 flex flex-wrap items-start justify-between gap-4">
                  <div className="flex items-start gap-4">
                    <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-accent/15 text-accent-light">
                      <HiBriefcase size={22} />
                    </div>
                    <div>
                      <h3 className="text-xl font-semibold text-white group-hover:text-accent-light transition">
                        {job.role}
                      </h3>
                      <p className="text-gray-300">{job.company}</p>
                      <p className="mt-1 flex items-center gap-1 text-sm text-gray-500">
                        <HiLocationMarker size={14} />
                        {job.location}
                      </p>
                    </div>
                  </div>
                  <span className="rounded-full border border-white/10 bg-white/5 px-4 py-1.5 text-xs font-medium text-gray-400">
                    {job.start} – {job.end}
                  </span>
                </div>

                <ul className="mb-6 space-y-2">
                  {job.responsibilities.map((item) => (
                    <li key={item} className="flex items-start gap-3 text-sm text-gray-400">
                      <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-accent-light" />
                      {item}
                    </li>
                  ))}
                </ul>

                {job.technologies && (
                  <div className="flex flex-wrap gap-2 border-t border-white/5 pt-4">
                    {job.technologies.map((tech) => (
                      <span
                        key={tech}
                        className="rounded-lg bg-accent/10 px-3 py-1 text-xs font-medium text-accent-light"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                )}
              </GlassCard>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  )
}
