'use client'

import { motion } from 'framer-motion'
import { ArrowDownTrayIcon, CheckCircleIcon, SparklesIcon } from '@heroicons/react/24/outline'
import Image from 'next/image'
import { personalInfo } from '@/data/portfolio'

const highlights = [
  'Full-Stack Development (React, Next.js, Supabase)',
  'Python Automation & AI Agent Engineering',
  'J.A.R.V.I.S. AI Assistant — System-Level Automation',
  'Project Management & Agile Leadership',
  'Data Analytics & Business Intelligence',
  'IT Diagnostics & Systems Architecture',
]

export default function ResumeDownload() {
  return (
    <section id="resume" className="section-padding bg-surface relative overflow-hidden">
      {/* Background decoration */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{ background: 'radial-gradient(ellipse 60% 50% at 50% 50%, rgba(16,185,129,0.05) 0%, transparent 70%)' }}
      />

      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-16 items-center">
          {/* Left: Copy + CTA */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-50px' }}
            transition={{ duration: 0.7, ease: 'easeOut' }}
            className="space-y-6"
          >
            {/* Label */}
            <div className="flex items-center gap-3">
              <div className="h-px w-8 bg-accent" />
              <span className="text-accent font-mono text-sm font-medium tracking-widest uppercase">Resume</span>
              <div className="h-px w-8 bg-accent" />
            </div>

            <h2 className="text-3xl md:text-4xl font-bold text-text-primary leading-tight">
              The Full Picture,{' '}
              <span className="gradient-text">One Document</span>
            </h2>

            <p className="text-text-secondary leading-relaxed">
              My resume distills years of engineering, leadership, and automation work into a
              concise, results-driven document. Every bullet is backed by measurable outcomes.
            </p>

            <p className="text-text-secondary leading-relaxed">
              From shipping production React applications to engineering AI systems and leading
              university project teams — it&apos;s all in there.
            </p>

            {/* Direct anchor download — most reliable cross-browser method */}
            <motion.a
              href="/api/resume"
              download="Josef_S_Muronga_Resume.pdf"
              whileHover={{ scale: 1.03, boxShadow: '0 0 30px rgba(16,185,129,0.3)' }}
              whileTap={{ scale: 0.97 }}
              className="inline-flex items-center gap-3 px-7 py-4 rounded-xl font-semibold text-base bg-accent text-background hover:bg-accent-hover shadow-glow transition-all duration-300"
            >
              <ArrowDownTrayIcon className="w-5 h-5" />
              Download Resume (PDF)
            </motion.a>

            <p className="text-text-muted text-xs font-mono">
              {'//'} PDF format · Updated {new Date().getFullYear()}
            </p>
          </motion.div>

          {/* Right: Resume preview card */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-50px' }}
            transition={{ duration: 0.7, ease: 'easeOut' }}
          >
            <div className="bg-card border border-border rounded-2xl overflow-hidden shadow-card-hover">
              {/* Card header */}
              <div className="bg-gradient-to-r from-accent/10 to-emerald-600/5 border-b border-border px-6 py-4 flex items-center gap-3">
                <div className="relative w-10 h-10 rounded-full overflow-hidden border-2 border-accent/40 shrink-0">
                  <Image
                    src="/images/hero-2.jpg"
                    alt="Josef S. Muronga"
                    fill
                    className="object-cover object-top"
                    sizes="40px"
                  />
                </div>
                <div>
                  <p className="text-text-primary font-semibold text-sm">Josef S. Muronga</p>
                  <p className="text-text-muted text-xs font-mono">resume.pdf</p>
                </div>
                <div className="ml-auto flex gap-1.5">
                  <div className="w-3 h-3 rounded-full bg-red-500/60" />
                  <div className="w-3 h-3 rounded-full bg-amber-500/60" />
                  <div className="w-3 h-3 rounded-full bg-emerald-500/60" />
                </div>
              </div>

              {/* Card body */}
              <div className="p-6 space-y-4">
                <div className="flex items-center gap-2 mb-5">
                  <SparklesIcon className="w-4 h-4 text-accent" />
                  <p className="text-text-primary font-semibold text-sm">Key Highlights</p>
                </div>

                <ul className="space-y-3">
                  {highlights.map((highlight, i) => (
                    <motion.li
                      key={i}
                      initial={{ opacity: 0, x: -15 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      viewport={{ once: true }}
                      transition={{ duration: 0.4, delay: i * 0.08 }}
                      className="flex items-start gap-3 text-sm"
                    >
                      <CheckCircleIcon className="w-4 h-4 text-accent shrink-0 mt-0.5" />
                      <span className="text-text-secondary">{highlight}</span>
                    </motion.li>
                  ))}
                </ul>

                {/* Divider */}
                <div className="pt-4 border-t border-border">
                  <div className="flex items-center justify-between text-xs text-text-muted font-mono">
                    <span>BSc Computing — UNAM</span>
                    <span className="text-accent">{personalInfo.availableForWork ? 'Available Now' : 'Not Available'}</span>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
