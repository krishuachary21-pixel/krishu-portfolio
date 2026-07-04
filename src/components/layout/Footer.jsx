import { motion } from 'framer-motion'
import { FaGithub, FaLinkedin, FaEnvelope } from 'react-icons/fa'
import { HiArrowUp } from 'react-icons/hi'
import { personalInfo, navLinks } from '../../data/portfolio'
import { fadeInUp } from '../../utils/motionVariants'

export default function Footer() {
  const scrollTo = (id) => document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' })

  const socials = [
    { icon: FaLinkedin, href: personalInfo.linkedin, label: 'LinkedIn' },
    { icon: FaGithub, href: personalInfo.github, label: 'GitHub' },
    { icon: FaEnvelope, href: `mailto:${personalInfo.email}`, label: 'Email' },
  ]

  return (
    <footer className="relative border-t border-white/10 bg-[#111827]/80 backdrop-blur-sm">
      <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <motion.div
          variants={fadeInUp}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="grid gap-12 md:grid-cols-3"
        >
          <div>
            <h3 className="mb-4 text-xl font-bold">
              {personalInfo.shortName}
              <span className="text-accent-light">.</span>
            </h3>
            <p className="max-w-xs text-sm leading-relaxed text-gray-400">
              {personalInfo.title} based in {personalInfo.location}. Building modern web experiences.
            </p>
            <div className="mt-6 flex gap-3">
              {socials.map(({ icon: Icon, href, label }) => (
                <a
                  key={label}
                  href={href}
                  target={href.startsWith('mailto') ? undefined : '_blank'}
                  rel="noreferrer"
                  aria-label={label}
                  className="flex h-10 w-10 items-center justify-center rounded-xl border border-white/10 bg-white/5 text-gray-400 transition hover:border-accent-light/40 hover:text-accent-light hover:shadow-lg hover:shadow-blue-500/10"
                >
                  <Icon size={18} />
                </a>
              ))}
            </div>
          </div>

          <div>
            <h4 className="mb-4 text-sm font-semibold uppercase tracking-wider text-gray-300">
              Quick Links
            </h4>
            <ul className="space-y-2">
              {navLinks.map((link) => (
                <li key={link.id}>
                  <button
                    onClick={() => scrollTo(link.id)}
                    className="text-sm text-gray-400 transition hover:text-accent-light"
                  >
                    {link.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="mb-4 text-sm font-semibold uppercase tracking-wider text-gray-300">
              Contact
            </h4>
            <ul className="space-y-2 text-sm text-gray-400">
              <li>{personalInfo.email}</li>
              <li>{personalInfo.phones[0]}</li>
              <li>{personalInfo.location}</li>
            </ul>
          </div>
        </motion.div>

        <div className="section-divider my-10" />

        <div className="flex flex-col items-center justify-between gap-4 sm:flex-row">
          <p className="text-sm text-gray-500">
            &copy; {new Date().getFullYear()} {personalInfo.name}. All rights reserved.
          </p>
          <button
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
            className="flex items-center gap-2 text-sm text-gray-400 transition hover:text-accent-light"
          >
            <HiArrowUp size={16} />
            Back to top
          </button>
        </div>
      </div>
    </footer>
  )
}
