import { useState } from 'react'
import { motion } from 'framer-motion'
import { HiMenu, HiX } from 'react-icons/hi'
import { personalInfo, navLinks } from './data/portfolio'

export default function Navbar() {
  const [open, setOpen] = useState(false)

  const scrollTo = (id) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' })
    setOpen(false)
  }

  return (
    <motion.nav
      initial={{ y: -80, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      className="fixed top-0 z-50 w-full border-b border-white/10 bg-[#0F172A]/80 backdrop-blur-lg"
    >
      <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-4">
        <button onClick={() => scrollTo('home')} className="text-lg font-bold text-[#38BDF8]">
          {personalInfo.name}
        </button>

        <ul className="hidden gap-6 md:flex">
          {navLinks.map((link) => (
            <li key={link.id}>
              <button
                onClick={() => scrollTo(link.id)}
                className="text-sm text-gray-300 transition hover:text-[#2563EB]"
              >
                {link.label}
              </button>
            </li>
          ))}
        </ul>

        <button className="md:hidden" onClick={() => setOpen(!open)} aria-label="Toggle menu">
          {open ? <HiX size={24} /> : <HiMenu size={24} />}
        </button>
      </div>

      {open && (
        <ul className="border-t border-white/10 px-4 py-4 md:hidden">
          {navLinks.map((link) => (
            <li key={link.id}>
              <button
                onClick={() => scrollTo(link.id)}
                className="block w-full py-2 text-left text-gray-300 hover:text-[#2563EB]"
              >
                {link.label}
              </button>
            </li>
          ))}
        </ul>
      )}
    </motion.nav>
  )
}
