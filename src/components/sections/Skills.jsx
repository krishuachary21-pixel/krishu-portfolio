import { motion } from 'framer-motion'
import {
  SiHtml5,
  SiCss3,
  SiJavascript,
  SiReact,
  SiTailwindcss,
  SiFirebase,
  SiFlutter,
  SiGit,
  SiGithub,
  SiVisualstudiocode,
} from 'react-icons/si'
import { skills } from '../../data/portfolio'
import { fadeInUp } from '../../utils/motionVariants'
import SectionTitle from '../ui/SectionTitle'
import GlassCard from '../ui/GlassCard'
import SkillBar from '../ui/SkillBar'

const iconMap = {
  HTML: SiHtml5,
  CSS: SiCss3,
  JavaScript: SiJavascript,
  'React.js': SiReact,
  'Tailwind CSS': SiTailwindcss,
  Firebase: SiFirebase,
  Flutter: SiFlutter,
  Git: SiGit,
  GitHub: SiGithub,
  'Visual Studio Code': SiVisualstudiocode,
}

function SkillIcon({ name }) {
  const Icon = iconMap[name]
  if (!Icon) {
    return (
      <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-accent/15 text-xs font-bold text-accent-light">
        {name.slice(0, 2)}
      </span>
    )
  }
  return <Icon className="text-xl text-accent-light" />
}

export default function Skills() {
  return (
    <div className="mx-auto max-w-7xl px-4 py-24 sm:px-6 lg:px-8">
      <SectionTitle
        eyebrow="Skills"
        title="Technical"
        highlight="Expertise"
        subtitle="Technologies and tools I use to bring ideas to life."
      />

      <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
        {skills.map((group, gi) => (
          <motion.div
            key={group.category}
            variants={fadeInUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            custom={gi}
          >
            <GlassCard className="h-full">
              <h3 className="mb-6 flex items-center gap-2 text-lg font-semibold text-white">
                <span className="h-2 w-2 rounded-full bg-accent-light" />
                {group.category}
              </h3>

              <div className="mb-6 flex flex-wrap gap-3">
                {group.items.map((skill) => (
                  <div
                    key={skill.name}
                    className="flex items-center gap-2 rounded-xl border border-white/5 bg-white/5 px-3 py-2 transition hover:border-accent-light/30 hover:bg-accent/10"
                  >
                    <SkillIcon name={skill.name} />
                    <span className="text-xs font-medium text-gray-300">{skill.name}</span>
                  </div>
                ))}
              </div>

              <div className="space-y-4">
                {group.items.map((skill, si) => (
                  <SkillBar key={skill.name} name={skill.name} level={skill.level} index={si} />
                ))}
              </div>
            </GlassCard>
          </motion.div>
        ))}
      </div>
    </div>
  )
}
