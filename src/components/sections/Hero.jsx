import { motion } from 'framer-motion'
import { HiArrowDown, HiDownload } from 'react-icons/hi'
import { FaGithub, FaLinkedin } from 'react-icons/fa'
import { personalInfo, stats, floatingTech } from '../../data/portfolio'
import { fadeInUp, slideInLeft, slideInRight } from '../../utils/motionVariants'
import Button from '../ui/Button'
import TypingEffect from '../ui/TypingEffect'
import AnimatedCounter from '../ui/AnimatedCounter'
import GlassCard from '../ui/GlassCard'

function FloatingBadge({ label, className, delay = 0 }) {
  return (
    <motion.span
      initial={{ opacity: 0, scale: 0.8 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ delay, duration: 0.5 }}
      className={`animate-float absolute rounded-xl border border-white/10 bg-white/5 px-3 py-1.5 text-xs font-semibold text-gray-300 backdrop-blur-sm ${className}`}
      style={{ animationDelay: `${delay}s` }}
    >
      {label}
    </motion.span>
  )
}

export default function Hero() {
  const scrollTo = (id) => document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' })

  return (
    <div className="relative flex min-h-screen items-center overflow-hidden px-4 pt-24 pb-16 sm:px-6 lg:px-8">
      {/* Background blobs */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        <div className="absolute -left-32 top-20 h-96 w-96 rounded-full bg-accent/20 blur-[120px]" />
        <div className="absolute -right-32 bottom-20 h-96 w-96 rounded-full bg-accent-light/15 blur-[120px]" />
        <div className="absolute left-1/2 top-1/2 h-64 w-64 -translate-x-1/2 -translate-y-1/2 rounded-full bg-indigo-500/10 blur-[100px]" />
      </div>

      <div className="relative mx-auto grid w-full max-w-7xl items-center gap-12 lg:grid-cols-2 lg:gap-16">
        <motion.div
          variants={slideInLeft}
          initial="hidden"
          animate="visible"
          className="text-center lg:text-left"
        >
          <motion.p
            variants={fadeInUp}
            initial="hidden"
            animate="visible"
            className="mb-4 text-sm font-medium uppercase tracking-[0.25em] text-accent-light"
          >
            Hello, I&apos;m
          </motion.p>

          <motion.h1
            variants={fadeInUp}
            initial="hidden"
            animate="visible"
            custom={1}
            className="mb-4 text-4xl font-bold leading-tight sm:text-5xl lg:text-6xl xl:text-7xl"
          >
            <span className="gradient-text">{personalInfo.name}</span>
          </motion.h1>

          <motion.div
            variants={fadeInUp}
            initial="hidden"
            animate="visible"
            custom={2}
            className="mb-6 text-xl font-medium sm:text-2xl"
          >
            <TypingEffect words={personalInfo.subtitles} />
          </motion.div>

          <motion.p
            variants={fadeInUp}
            initial="hidden"
            animate="visible"
            custom={3}
            className="mx-auto mb-8 max-w-xl text-base leading-relaxed text-gray-400 lg:mx-0 lg:text-lg"
          >
            {personalInfo.intro}
          </motion.p>

          <motion.div
            variants={fadeInUp}
            initial="hidden"
            animate="visible"
            custom={4}
            className="mb-10 flex flex-wrap items-center justify-center gap-4 lg:justify-start"
          >
            <Button onClick={() => scrollTo('projects')}>View Projects</Button>
            <Button variant="secondary" onClick={() => scrollTo('contact')}>
              Contact Me
            </Button>
            <Button href={personalInfo.resumeUrl} download variant="ghost">
              <HiDownload size={18} />
              Resume
            </Button>
          </motion.div>

          <motion.div
            variants={fadeInUp}
            initial="hidden"
            animate="visible"
            custom={5}
            className="flex justify-center gap-4 lg:justify-start"
          >
            <a
              href={personalInfo.linkedin}
              target="_blank"
              rel="noreferrer"
              className="text-gray-400 transition hover:text-accent-light"
              aria-label="LinkedIn"
            >
              <FaLinkedin size={22} />
            </a>
            <a href={personalInfo.github} className="text-gray-400 transition hover:text-accent-light" aria-label="GitHub">
              <FaGithub size={22} />
            </a>
          </motion.div>
        </motion.div>

        <motion.div
          variants={slideInRight}
          initial="hidden"
          animate="visible"
          className="relative mx-auto flex w-full max-w-md flex-col items-center"
        >
          <div className="relative mb-10">
            {floatingTech.map((tech, i) => (
              <FloatingBadge
                key={tech}
                label={tech}
                delay={i * 0.3}
                className={
                  [
                    'left-0 top-4',
                    'right-0 top-16',
                    '-left-8 bottom-24',
                    '-right-6 bottom-16',
                    'left-4 bottom-4',
                  ][i]
                }
              />
            ))}

            <div className="gradient-border animate-pulse-glow relative mx-auto flex h-56 w-56 items-center justify-center rounded-full sm:h-72 sm:w-72">
              <div className="flex h-[calc(100%-8px)] w-[calc(100%-8px)] items-center justify-center rounded-full bg-gradient-to-br from-bg-card to-bg-primary">
                <span className="text-5xl font-bold gradient-text sm:text-6xl">KA</span>
              </div>
            </div>
          </div>

          <div className="grid w-full grid-cols-2 gap-4 sm:grid-cols-4">
            {stats.map((stat, i) => (
              <GlassCard key={stat.label} hover className="p-4 text-center" custom={i}>
                <p className="text-2xl font-bold text-white">
                  <AnimatedCounter value={stat.value} suffix={stat.suffix ?? ''} />
                </p>
                <p className="mt-1 text-xs text-gray-400">{stat.label}</p>
              </GlassCard>
            ))}
          </div>
        </motion.div>
      </div>

      <motion.button
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.2 }}
        onClick={() => scrollTo('about')}
        aria-label="Scroll to about section"
        className="absolute bottom-8 left-1/2 -translate-x-1/2 text-gray-500 transition hover:text-accent-light"
      >
        <HiArrowDown size={24} className="animate-scroll-bounce" />
      </motion.button>
    </div>
  )
}
