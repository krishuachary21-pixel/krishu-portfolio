import { motion } from 'framer-motion'
import { HiBriefcase, HiCode, HiAcademicCap, HiLightningBolt } from 'react-icons/hi'
import { personalInfo, highlights, education, projects, experience } from '../../data/portfolio'
import { fadeInUp, slideInLeft, slideInRight } from '../../utils/motionVariants'
import SectionTitle from '../ui/SectionTitle'
import GlassCard from '../ui/GlassCard'

const summaryCards = [
  {
    icon: HiBriefcase,
    label: 'Experience',
    value: `${experience.length} Role`,
    detail: experience[0]?.company ?? '—',
  },
  {
    icon: HiCode,
    label: 'Projects',
    value: `${projects.length} Built`,
    detail: 'Web Applications',
  },
  {
    icon: HiAcademicCap,
    label: 'Education',
    value: `${education.length} Levels`,
    detail: 'BIT Graduate',
  },
  {
    icon: HiLightningBolt,
    label: 'Technologies',
    value: '15+',
    detail: 'Modern Stack',
  },
]

export default function About() {
  return (
    <div className="mx-auto max-w-7xl px-4 py-24 sm:px-6 lg:px-8">
      <SectionTitle
        eyebrow="About Me"
        title="Crafting Digital"
        highlight="Experiences"
        subtitle="Passionate about building clean, performant, and user-centered web applications."
      />

      <div className="grid items-start gap-10 lg:grid-cols-5 lg:gap-12">
        <motion.div
          variants={slideInLeft}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-80px' }}
          className="lg:col-span-2"
        >
          <GlassCard className="relative overflow-hidden p-8">
            <div className="absolute -right-8 -top-8 h-32 w-32 rounded-full bg-accent/10 blur-2xl" />
            <div className="gradient-border mx-auto mb-6 flex h-36 w-36 items-center justify-center rounded-2xl">
              <div className="flex h-[calc(100%-4px)] w-[calc(100%-4px)] items-center justify-center rounded-[14px] bg-bg-card">
                <span className="text-4xl font-bold gradient-text">KA</span>
              </div>
            </div>
            <h3 className="text-center text-xl font-bold">{personalInfo.name}</h3>
            <p className="mt-1 text-center text-sm text-accent-light">{personalInfo.title}</p>
            <p className="mt-4 text-center text-sm text-gray-400">{personalInfo.location}</p>
          </GlassCard>
        </motion.div>

        <motion.div
          variants={slideInRight}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-80px' }}
          className="space-y-6 lg:col-span-3"
        >
          <GlassCard>
            <h3 className="mb-3 text-lg font-semibold text-white">Introduction</h3>
            <p className="leading-relaxed text-gray-400">{personalInfo.intro}</p>
          </GlassCard>

          <GlassCard>
            <h3 className="mb-3 text-lg font-semibold text-white">Career Objective</h3>
            <p className="leading-relaxed text-gray-400">{personalInfo.careerGoal}</p>
          </GlassCard>

          <GlassCard>
            <h3 className="mb-4 text-lg font-semibold text-white">Highlights</h3>
            <ul className="space-y-3">
              {highlights.map((item, i) => (
                <motion.li
                  key={item}
                  variants={fadeInUp}
                  initial="hidden"
                  whileInView="visible"
                  viewport={{ once: true }}
                  custom={i}
                  className="flex items-start gap-3 text-sm text-gray-400"
                >
                  <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-accent-light" />
                  {item}
                </motion.li>
              ))}
            </ul>
          </GlassCard>
        </motion.div>
      </div>

      <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {summaryCards.map((card, i) => (
          <motion.div
            key={card.label}
            variants={fadeInUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            custom={i}
          >
            <GlassCard className="group p-5">
              <card.icon className="mb-3 text-2xl text-accent-light transition group-hover:scale-110" />
              <p className="text-xs uppercase tracking-wider text-gray-500">{card.label}</p>
              <p className="mt-1 text-xl font-bold text-white">{card.value}</p>
              <p className="mt-1 text-sm text-gray-400">{card.detail}</p>
            </GlassCard>
          </motion.div>
        ))}
      </div>
    </div>
  )
}
