import { motion } from 'framer-motion'
import { FaGithub, FaExternalLinkAlt } from 'react-icons/fa'
import { projects } from './data/portfolio'
import { fadeInUp } from './motionVariants'

export default function Projects() {
  return (
    <div className="mx-auto max-w-6xl px-4 py-24">
      <motion.h2
        variants={fadeInUp}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
        className="mb-12 text-center text-3xl font-bold"
      >
        My <span className="text-[#38BDF8]">Projects</span>
      </motion.h2>
      <div className="grid gap-6 sm:grid-cols-2">
        {projects.map((project, i) => (
          <motion.div
            key={project.id}
            variants={fadeInUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            custom={i}
            className="flex flex-col rounded-2xl border border-white/10 bg-white/5 p-6 transition hover:border-[#38BDF8]/50"
          >
            <h3 className="mb-2 text-xl font-semibold text-[#38BDF8]">{project.name}</h3>
            <p className="mb-4 flex-1 text-gray-400">{project.description}</p>
            <div className="mb-4 flex flex-wrap gap-2">
              {project.tech.map((tech) => (
                <span
                  key={tech}
                  className="rounded-full bg-[#2563EB]/20 px-3 py-1 text-xs text-gray-300"
                >
                  {tech}
                </span>
              ))}
            </div>
            <div className="flex gap-4">
              <a href={project.github} className="flex items-center gap-1 text-sm text-gray-400 transition hover:text-[#38BDF8]">
                <FaGithub /> Code
              </a>
              <a href={project.live} className="flex items-center gap-1 text-sm text-gray-400 transition hover:text-[#38BDF8]">
                <FaExternalLinkAlt /> Live
              </a>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  )
}
