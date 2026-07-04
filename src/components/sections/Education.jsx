import { motion } from 'framer-motion'
import { HiAcademicCap } from 'react-icons/hi'
import { education } from '../../data/portfolio'
import { fadeInUp } from '../../utils/motionVariants'
import SectionTitle from '../ui/SectionTitle'
import GlassCard from '../ui/GlassCard'

export default function EducationSection() {
  return (
    <div className="mx-auto max-w-7xl px-4 py-24 sm:px-6 lg:px-8">
      <SectionTitle
        eyebrow="Education"
        title="Academic"
        highlight="Journey"
        subtitle="My educational background and continuous learning path."
      />

      <div className="relative">
        <div className="absolute left-4 top-0 hidden h-full w-px bg-gradient-to-b from-accent/50 via-accent-light/30 to-transparent md:left-1/2 md:block md:-translate-x-1/2" />

        <div className="space-y-8">
          {education.map((item, i) => (
            <motion.div
              key={item.id}
              variants={fadeInUp}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: '-60px' }}
              custom={i}
              className={`relative flex flex-col md:flex-row ${
                i % 2 === 0 ? 'md:flex-row' : 'md:flex-row-reverse'
              }`}
            >
              <div className="hidden md:block md:w-1/2" />

              <div
                className={`md:w-1/2 ${
                  i % 2 === 0 ? 'md:pr-12 md:text-right' : 'md:pl-12 md:text-left'
                }`}
              >
                <GlassCard className="group relative">
                  <div
                    className={`absolute top-6 hidden h-4 w-4 rounded-full border-4 border-bg-primary bg-accent md:block ${
                      i % 2 === 0 ? '-right-[34px]' : '-left-[34px]'
                    }`}
                  />

                  <div className={`mb-4 flex items-center gap-3 ${i % 2 === 0 ? 'md:flex-row-reverse' : ''}`}>
                    <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-accent/15 text-accent-light">
                      <HiAcademicCap size={20} />
                    </div>
                    <div>
                      <p className="text-xs font-medium uppercase tracking-wider text-accent-light">
                        {item.completed ?? item.status}
                        {item.gpa && ` · GPA ${item.gpa}`}
                      </p>
                    </div>
                  </div>

                  <h3 className="mb-2 text-lg font-semibold text-white transition group-hover:text-accent-light">
                    {item.degree}
                  </h3>
                  <p className="mb-3 text-sm font-medium text-gray-300">{item.institution}</p>
                  <p className="text-sm leading-relaxed text-gray-400">{item.description}</p>
                </GlassCard>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  )
}
