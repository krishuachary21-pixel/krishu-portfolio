import { useEffect, useState } from 'react'
import { motion } from 'framer-motion'
import { FaGithub, FaLinkedin, FaEnvelope } from 'react-icons/fa'
import { personalInfo } from './data/portfolio'

export default function Hero() {
  const [subtitleIndex, setSubtitleIndex] = useState(0)

  useEffect(() => {
    const interval = setInterval(() => {
      setSubtitleIndex((i) => (i + 1) % personalInfo.subtitles.length)
    }, 3000)
    return () => clearInterval(interval)
  }, [])

  return (
    <div className="flex min-h-screen items-center justify-center px-4 pt-20">
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7 }}
        className="mx-auto max-w-3xl text-center"
      >
        <p className="mb-4 text-sm font-medium uppercase tracking-widest text-[#38BDF8]">
          Hello, I&apos;m
        </p>
        <h1 className="mb-4 text-4xl font-bold sm:text-5xl md:text-6xl">
          {personalInfo.name}
        </h1>
        <motion.p
          key={subtitleIndex}
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-6 text-xl text-[#38BDF8] sm:text-2xl"
        >
          {personalInfo.subtitles[subtitleIndex]}
        </motion.p>
        <p className="mb-8 text-gray-400">{personalInfo.location}</p>
        <div className="flex flex-wrap items-center justify-center gap-4">
          <a
            href={`mailto:${personalInfo.email}`}
            className="rounded-lg bg-[#2563EB] px-6 py-3 text-sm font-semibold transition hover:bg-[#1d4ed8]"
          >
            Contact Me
          </a>
          <a
            href="#projects"
            className="rounded-lg border border-white/20 px-6 py-3 text-sm font-semibold transition hover:border-[#38BDF8] hover:text-[#38BDF8]"
          >
            View Projects
          </a>
        </div>
        <div className="mt-10 flex justify-center gap-6">
          <a href={personalInfo.linkedin} target="_blank" rel="noreferrer" className="text-gray-400 transition hover:text-[#38BDF8]">
            <FaLinkedin size={24} />
          </a>
          <a href={personalInfo.github} className="text-gray-400 transition hover:text-[#38BDF8]">
            <FaGithub size={24} />
          </a>
          <a href={`mailto:${personalInfo.email}`} className="text-gray-400 transition hover:text-[#38BDF8]">
            <FaEnvelope size={24} />
          </a>
        </div>
      </motion.div>
    </div>
  )
}
