'use client'

import { motion } from 'framer-motion'
import { TypeAnimation } from 'react-type-animation'
import { MapPinIcon, ArrowDownIcon } from '@heroicons/react/24/outline'
import { ArrowDownTrayIcon } from '@heroicons/react/24/solid'
import Image from 'next/image'
import { personalInfo } from '@/data/portfolio'
import { GitHubIcon, LinkedInIcon } from '@/components/ui/Icons'

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.12, delayChildren: 0.2 },
  },
}

const itemVariants = {
  hidden: { opacity: 0, y: 30 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] },
  },
}

// Floating particle dot
function Particle({ x, y, size, duration, delay }: { x: string; y: string; size: number; duration: number; delay: number }) {
  return (
    <motion.div
      className="absolute rounded-full bg-accent pointer-events-none"
      style={{ left: x, top: y, width: size, height: size }}
      animate={{ opacity: [0, 0.7, 0], y: [0, -30, -60], scale: [0.5, 1, 0.3] }}
      transition={{ duration, repeat: Infinity, delay, ease: 'easeInOut' }}
    />
  )
}

const particles = [
  { x: '8%',  y: '20%', size: 2, duration: 7,  delay: 0   },
  { x: '15%', y: '65%', size: 3, duration: 9,  delay: 1.5 },
  { x: '25%', y: '40%', size: 2, duration: 6,  delay: 3   },
  { x: '35%', y: '80%', size: 2, duration: 8,  delay: 0.5 },
  { x: '50%', y: '15%', size: 3, duration: 10, delay: 2   },
  { x: '60%', y: '55%', size: 2, duration: 7,  delay: 4   },
  { x: '72%', y: '30%', size: 3, duration: 9,  delay: 1   },
  { x: '80%', y: '70%', size: 2, duration: 6,  delay: 2.5 },
  { x: '90%', y: '45%', size: 2, duration: 8,  delay: 3.5 },
  { x: '45%', y: '90%', size: 3, duration: 11, delay: 0.8 },
  { x: '5%',  y: '85%', size: 2, duration: 7,  delay: 1.2 },
  { x: '92%', y: '10%', size: 2, duration: 9,  delay: 2.8 },
]

export default function Hero() {
  const handleScrollToProjects = () => {
    document.getElementById('projects')?.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <section
      id="hero"
      className="relative min-h-screen flex items-center justify-center overflow-hidden bg-background"
    >
      {/* Deep base gradient — adds subtle blue-to-black depth */}
      <div className="absolute inset-0" style={{ background: 'radial-gradient(ellipse 120% 100% at 50% 0%, #0d1f2d 0%, #09090b 55%)' }} />

      {/* Animated grid background */}
      <div className="absolute inset-0 bg-grid opacity-100" />

      {/* Primary hero glow — large emerald bloom centred on content */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{ background: 'radial-gradient(ellipse 70% 55% at 30% 50%, rgba(16,185,129,0.10) 0%, transparent 65%)' }}
      />

      {/* Secondary glow — right side, cooler teal */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{ background: 'radial-gradient(ellipse 50% 40% at 75% 55%, rgba(6,182,212,0.06) 0%, transparent 60%)' }}
      />

      {/* Diagonal light streak — top-left to mid */}
      <div
        className="absolute pointer-events-none"
        style={{
          top: '-10%', left: '-5%',
          width: '55%', height: '70%',
          background: 'linear-gradient(135deg, rgba(16,185,129,0.04) 0%, transparent 60%)',
          transform: 'rotate(-10deg)',
        }}
      />

      {/* Diagonal light streak — bottom-right */}
      <div
        className="absolute pointer-events-none"
        style={{
          bottom: '-10%', right: '-5%',
          width: '45%', height: '60%',
          background: 'linear-gradient(315deg, rgba(6,182,212,0.04) 0%, transparent 60%)',
          transform: 'rotate(-10deg)',
        }}
      />

      {/* Floating orbs */}
      <motion.div
        animate={{ y: [0, -24, 0], opacity: [0.4, 0.8, 0.4], scale: [1, 1.1, 1] }}
        transition={{ duration: 8, repeat: Infinity, ease: 'easeInOut' }}
        className="absolute top-1/4 left-1/5 w-80 h-80 rounded-full bg-accent/8 blur-3xl pointer-events-none"
      />
      <motion.div
        animate={{ y: [0, 24, 0], opacity: [0.3, 0.6, 0.3], scale: [1, 1.15, 1] }}
        transition={{ duration: 11, repeat: Infinity, ease: 'easeInOut', delay: 2 }}
        className="absolute bottom-1/4 right-1/5 w-[28rem] h-[28rem] rounded-full bg-emerald-600/7 blur-3xl pointer-events-none"
      />
      <motion.div
        animate={{ y: [0, -16, 0], opacity: [0.2, 0.45, 0.2] }}
        transition={{ duration: 13, repeat: Infinity, ease: 'easeInOut', delay: 5 }}
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[36rem] h-[36rem] rounded-full bg-cyan-500/4 blur-3xl pointer-events-none"
      />

      {/* Floating particles */}
      {particles.map((p, i) => (
        <Particle key={i} {...p} />
      ))}

      {/* Horizontal scan line — subtle */}
      <motion.div
        className="absolute left-0 right-0 h-px pointer-events-none"
        style={{ background: 'linear-gradient(90deg, transparent, rgba(16,185,129,0.15), transparent)' }}
        animate={{ top: ['10%', '90%', '10%'] }}
        transition={{ duration: 18, repeat: Infinity, ease: 'linear' }}
      />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24 md:py-32">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          {/* Left: Text content */}
          <motion.div
            variants={containerVariants}
            initial="hidden"
            animate="visible"
            className="flex flex-col gap-6"
          >
            {/* Location badge */}
            <motion.div variants={itemVariants}>
              <span className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-accent/10 border border-accent/20 text-accent text-sm font-mono">
                <MapPinIcon className="w-3.5 h-3.5" />
                {personalInfo.location}
              </span>
            </motion.div>

            {/* Name */}
            <motion.div variants={itemVariants}>
              <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-black text-text-primary leading-none tracking-tight">
                {personalInfo.firstName}{' '}
                <span className="text-text-secondary">S.</span>{' '}
                <span className="gradient-text">{personalInfo.lastName}</span>
              </h1>
            </motion.div>

            {/* Type animation */}
            <motion.div variants={itemVariants} className="h-8 md:h-10">
              <div className="flex items-center gap-2">
                <span className="text-accent font-mono text-sm md:text-base">{'>'}</span>
                <TypeAnimation
                  sequence={[
                    'Full-Stack Developer', 2000,
                    'Automation Engineer', 2000,
                    'Systems Architect', 2000,
                    'IT Infrastructure Specialist', 2000,
                  ]}
                  wrapper="span"
                  speed={50}
                  deletionSpeed={60}
                  repeat={Infinity}
                  className="text-accent font-mono text-base md:text-lg font-semibold"
                />
                <span className="w-0.5 h-5 bg-accent animate-pulse" />
              </div>
            </motion.div>

            {/* Headline */}
            <motion.div variants={itemVariants}>
              <h2 className="text-2xl md:text-3xl lg:text-4xl font-bold text-text-primary leading-tight">
                Engineering Systems.{' '}
                <span className="gradient-text-animated">Automating Futures.</span>
              </h2>
            </motion.div>

            {/* Subheadline */}
            <motion.p
              variants={itemVariants}
              className="text-text-secondary text-base md:text-lg leading-relaxed max-w-xl"
            >
              I build performant full-stack applications, intelligent automation pipelines, and
              diagnose complex IT infrastructure — from Windhoek, Namibia, for the world.
            </motion.p>

            {/* CTA Buttons */}
            <motion.div variants={itemVariants} className="flex flex-col sm:flex-row gap-4 pt-2">
              <motion.button
                onClick={handleScrollToProjects}
                whileHover={{ scale: 1.03, boxShadow: '0 0 30px rgba(16,185,129,0.3)' }}
                whileTap={{ scale: 0.97 }}
                className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl bg-accent text-background font-semibold text-sm md:text-base hover:bg-accent-hover transition-colors duration-200 shadow-glow"
              >
                Explore Engineering Projects
                <ArrowDownIcon className="w-4 h-4" />
              </motion.button>

              <motion.a
                href="/api/resume"
                download="Josef_S_Muronga_Resume.pdf"
                whileHover={{ scale: 1.03 }}
                whileTap={{ scale: 0.97 }}
                className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl bg-transparent border border-border text-text-primary font-semibold text-sm md:text-base hover:border-accent/50 hover:bg-accent/5 transition-all duration-200"
              >
                <ArrowDownTrayIcon className="w-4 h-4 text-accent" />
                Download Resume
              </motion.a>
            </motion.div>

            {/* Social links */}
            <motion.div variants={itemVariants} className="flex items-center gap-4 pt-2">
              <span className="text-text-muted text-xs font-mono">Find me on</span>
              <div className="flex items-center gap-3">
                <motion.a
                  href={personalInfo.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  whileHover={{ scale: 1.1, color: '#10b981' }}
                  whileTap={{ scale: 0.9 }}
                  className="p-2 rounded-lg bg-card border border-border text-text-muted hover:text-accent hover:border-accent/40 transition-all duration-200"
                  aria-label="GitHub"
                >
                  <GitHubIcon className="w-4 h-4" />
                </motion.a>
                <motion.a
                  href={personalInfo.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  whileHover={{ scale: 1.1 }}
                  whileTap={{ scale: 0.9 }}
                  className="p-2 rounded-lg bg-card border border-border text-text-muted hover:text-accent hover:border-accent/40 transition-all duration-200"
                  aria-label="LinkedIn"
                >
                  <LinkedInIcon className="w-4 h-4" />
                </motion.a>
              </div>
            </motion.div>
          </motion.div>

          {/* Right: Profile image */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9, x: 30 }}
            animate={{ opacity: 1, scale: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.4, ease: [0.22, 1, 0.36, 1] }}
            className="flex justify-center lg:justify-end"
          >
            <div className="relative">
              {/* Outer ring */}
              <div className="absolute -inset-4 rounded-3xl bg-gradient-to-br from-accent/20 via-transparent to-emerald-600/10 blur-xl" />

              {/* Stacked second image (behind) */}
              <div className="absolute top-4 -right-4 w-72 h-80 sm:w-80 sm:h-96 md:w-96 md:h-[28rem] rounded-2xl overflow-hidden border border-accent/10 opacity-40 rotate-3">
                <Image
                  src="/images/hero-2.jpg"
                  alt="Josef S. Muronga"
                  fill
                  className="object-cover object-top"
                  sizes="384px"
                />
              </div>

              {/* Main image container */}
              <motion.div
                animate={{ y: [0, -8, 0] }}
                transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut' }}
                className="relative w-72 h-80 sm:w-80 sm:h-96 md:w-96 md:h-[28rem] rounded-2xl overflow-hidden border-2 border-accent/20 shadow-glow-lg"
              >
                {/* Profile photo */}
                <Image
                  src="/images/hero-1.jpg"
                  alt="Josef S. Muronga — Full-Stack Developer"
                  fill
                  className="object-cover object-top"
                  priority
                  sizes="(max-width: 640px) 288px, (max-width: 768px) 320px, 384px"
                />

                {/* Dark vignette — crushes the bright metal wall on all edges */}
                <div
                  className="absolute inset-0"
                  style={{
                    background: 'radial-gradient(ellipse 65% 70% at 50% 38%, transparent 30%, rgba(9,9,11,0.55) 65%, rgba(9,9,11,0.92) 100%)',
                  }}
                />

                {/* Left edge fade — kills the wall on the left */}
                <div
                  className="absolute inset-0"
                  style={{
                    background: 'linear-gradient(90deg, rgba(9,9,11,0.75) 0%, transparent 35%, transparent 65%, rgba(9,9,11,0.75) 100%)',
                  }}
                />

                {/* Top fade — softens the top of the wall */}
                <div
                  className="absolute inset-0"
                  style={{
                    background: 'linear-gradient(180deg, rgba(9,9,11,0.6) 0%, transparent 25%, transparent 60%, rgba(9,9,11,0.85) 100%)',
                  }}
                />

                {/* Colour tint — shifts the grey wall toward the site's dark palette */}
                <div
                  className="absolute inset-0"
                  style={{
                    background: 'rgba(9,9,11,0.18)',
                    mixBlendMode: 'multiply',
                  }}
                />

                {/* Subtle emerald rim light on the right edge — ties him to the site accent */}
                <div
                  className="absolute inset-0"
                  style={{
                    background: 'linear-gradient(270deg, rgba(16,185,129,0.08) 0%, transparent 30%)',
                  }}
                />
              </motion.div>

              {/* Floating badge: Available */}
              {personalInfo.availableForWork && (
                <motion.div
                  initial={{ opacity: 0, scale: 0 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: 1, type: 'spring', stiffness: 300 }}
                  className="absolute -bottom-4 -left-4 bg-card border border-border rounded-xl px-4 py-2.5 shadow-card"
                >
                  <div className="flex items-center gap-2">
                    <div className="w-2 h-2 rounded-full bg-accent animate-pulse-ring" />
                    <span className="text-text-primary text-xs font-semibold">Available for work</span>
                  </div>
                </motion.div>
              )}

              {/* Floating badge: Location */}
              <motion.div
                initial={{ opacity: 0, scale: 0 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 1.2, type: 'spring', stiffness: 300 }}
                className="absolute -top-4 -right-4 bg-card border border-border rounded-xl px-4 py-2.5 shadow-card"
              >
                <div className="flex items-center gap-2">
                  <MapPinIcon className="w-3.5 h-3.5 text-accent" />
                  <span className="text-text-primary text-xs font-semibold">Windhoek, NA</span>
                </div>
              </motion.div>
            </div>
          </motion.div>
        </div>

        {/* Scroll indicator */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.5 }}
          className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
        >
          <span className="text-text-muted text-xs font-mono">scroll</span>
          <motion.div
            animate={{ y: [0, 8, 0] }}
            transition={{ duration: 1.5, repeat: Infinity, ease: 'easeInOut' }}
          >
            <ArrowDownIcon className="w-4 h-4 text-accent" />
          </motion.div>
        </motion.div>
      </div>
    </section>
  )
}
