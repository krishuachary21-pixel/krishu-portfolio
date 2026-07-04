import { motion } from 'framer-motion'
import { FaGithub, FaExternalLinkAlt } from 'react-icons/fa'
import { projects } from '../../data/portfolio'
import { fadeInUp, hoverLift } from '../../utils/motionVariants'
import SectionTitle from '../ui/SectionTitle'

export default function Projects() {
  return (
    <div className="mx-auto max-w-7xl px-4 py-24 sm:px-6 lg:px-8">
      <SectionTitle
        eyebrow="Projects"
        title="Featured"
        highlight="Work"
        subtitle="A selection of projects showcasing my development skills and design sensibility."
      />

      <div className="grid gap-8 sm:grid-cols-2">
        {projects.map((project, i) => (
          <motion.article
            key={project.id}
            variants={fadeInUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: '-60px' }}
            custom={i}
            initial="rest"
            whileHover="hover"
            variants={hoverLift}
            className="group overflow-hidden rounded-[18px] border border-white/10 bg-bg-card/50 shadow-xl shadow-black/20 transition-shadow hover:shadow-blue-500/10"
          >
            <div className={`relative h-48 overflow-hidden bg-gradient-to-br ${project.gradient}`}>
              <div className="absolute inset-0 bg-black/20 transition group-hover:bg-black/10" />
              <div className="absolute inset-0 flex items-center justify-center">
                <span className="text-4xl font-bold text-white/90 drop-shadow-lg">
                  {project.name.split(' ').map((w) => w[0]).join('').slice(0, 2)}
                </span>
              </div>
              <div className="absolute inset-0 flex items-center justify-center gap-4 opacity-0 transition-opacity duration-300 group-hover:opacity-100">
                <a
                  href={project.github}
                  className="flex h-11 w-11 items-center justify-center rounded-xl bg-white/20 text-white backdrop-blur-sm transition hover:bg-white/30"
                  aria-label={`${project.name} GitHub`}
                >
                  <FaGithub size={18} />
                </a>
                <a
                  href={project.live}
                  className="flex h-11 w-11 items-center justify-center rounded-xl bg-white/20 text-white backdrop-blur-sm transition hover:bg-white/30"
                  aria-label={`${project.name} live demo`}
                >
                  <FaExternalLinkAlt size={16} />
                </a>
              </div>
            </div>

            <div className="p-6">
              <h3 className="mb-2 text-xl font-semibold text-white transition group-hover:text-accent-light">
                {project.name}
              </h3>
              <p className="mb-4 text-sm leading-relaxed text-gray-400">{project.description}</p>
              <div className="mb-5 flex flex-wrap gap-2">
                {project.tech.map((tech) => (
                  <span
                    key={tech}
                    className="rounded-lg border border-white/5 bg-white/5 px-2.5 py-1 text-xs text-gray-400"
                  >
                    {tech}
                  </span>
                ))}
              </div>
              <div className="flex gap-3">
                <a
                  href={project.github}
                  className="inline-flex items-center gap-2 rounded-xl border border-white/10 px-4 py-2 text-sm font-medium text-gray-300 transition hover:border-accent-light/40 hover:text-accent-light"
                >
                  <FaGithub size={14} /> Code
                </a>
                <a
                  href={project.live}
                  className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-accent to-accent-light px-4 py-2 text-sm font-medium text-white transition hover:brightness-110"
                >
                  <FaExternalLinkAlt size={12} /> Live Demo
                </a>
              </div>
            </div>
          </motion.article>
        ))}
      </div>
    </div>
  )
}
