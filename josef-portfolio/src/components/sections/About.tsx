'use client'

import { motion } from 'framer-motion'
import { LightBulbIcon, CpuChipIcon, RocketLaunchIcon, UserGroupIcon } from '@heroicons/react/24/outline'
import Image from 'next/image'
import SectionHeader from '@/components/ui/SectionHeader'
import { personalInfo } from '@/data/portfolio'

const stats = [
  { value: '3+', label: 'Years Experience', description: 'Building systems and solving problems' },
  { value: '4+', label: 'Projects Shipped', description: 'Production-grade applications' },
  { value: '1', label: 'AI System Built', description: 'J.A.R.V.I.S. Assistant' },
]

const values = [
  {
    icon: CpuChipIcon,
    title: 'Systems Thinking',
    description: 'Every feature is part of a larger architecture. I design for performance, scalability, and maintainability from day one.',
  },
  {
    icon: LightBulbIcon,
    title: 'Efficiency First',
    description: 'Whether it\'s a database query or a deployment pipeline, I optimize relentlessly. Elegant code is efficient code.',
  },
  {
    icon: RocketLaunchIcon,
    title: 'Ship & Iterate',
    description: 'I believe in delivering working software early and improving continuously. Perfect is the enemy of shipped.',
  },
  {
    icon: UserGroupIcon,
    title: 'Clear Communication',
    description: 'Technical complexity shouldn\'t be a barrier. I translate engineering decisions into language stakeholders understand.',
  },
]

const bioParagraphs = personalInfo.bio.split('\n\n')

export default function About() {
  return (
    <section id="about" className="section-padding bg-surface relative overflow-hidden">
      {/* Background decoration */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-accent/3 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeader
          title="About Me"
          subtitle="Who I Am"
          accentWord="Me"
          align="center"
        />

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-start mb-16">
          {/* Left: Image + Stats */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-50px' }}
            transition={{ duration: 0.7, ease: 'easeOut' }}
            className="space-y-6"
          >
            {/* Photos — two stacked */}
            <div className="relative rounded-2xl overflow-hidden border border-border aspect-[4/3] bg-card">
              <Image
                src="/images/about-coding.jpg"
                alt="Josef S. Muronga coding at a café in Windhoek"
                fill
                className="object-cover"
                sizes="(max-width: 1024px) 100vw, 50vw"
              />
              {/* Overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-background/40 to-transparent" />
              {/* Caption */}
              <div className="absolute bottom-4 left-4 right-4">
                <p className="text-text-secondary text-xs font-mono bg-background/60 backdrop-blur-sm rounded-lg px-3 py-2 border border-border/50">
                  {'//'} I code anywhere ideas strike
                </p>
              </div>
            </div>

            {/* Second photo — formal portrait */}
            <div className="relative rounded-2xl overflow-hidden border border-border h-80 bg-card">
              <Image
                src="/images/about-formal.jpg"
                alt="Josef S. Muronga — professional portrait"
                fill
                className="object-cover object-top"
                sizes="(max-width: 1024px) 100vw, 50vw"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-background/30 to-transparent" />
              <div className="absolute bottom-4 left-4 right-4">
                <p className="text-text-secondary text-xs font-mono bg-background/60 backdrop-blur-sm rounded-lg px-3 py-2 border border-border/50">
                  {'//'} Precision in every detail
                </p>
              </div>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-3 gap-4">
              {stats.map((stat, i) => (
                <motion.div
                  key={stat.label}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: i * 0.1 }}
                  whileHover={{ scale: 1.05, borderColor: 'rgba(16,185,129,0.4)' }}
                  className="bg-card border border-border rounded-xl p-4 text-center transition-all duration-300 cursor-default"
                >
                  <p className="text-2xl md:text-3xl font-black gradient-text mb-1">{stat.value}</p>
                  <p className="text-text-primary text-xs font-semibold leading-tight mb-1">{stat.label}</p>
                  <p className="text-text-muted text-xs leading-tight hidden sm:block">{stat.description}</p>
                </motion.div>
              ))}
            </div>
          </motion.div>

          {/* Right: Bio text */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-50px' }}
            transition={{ duration: 0.7, ease: 'easeOut' }}
            className="space-y-5"
          >
            {bioParagraphs.map((paragraph, i) => (
              <motion.p
                key={i}
                initial={{ opacity: 0, y: 15 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
                className="text-text-secondary leading-relaxed text-base"
              >
                {paragraph}
              </motion.p>
            ))}

            {/* Quick facts */}
            <motion.div
              initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.4 }}
              className="mt-6 p-5 bg-card border border-border rounded-xl font-mono text-sm space-y-2"
            >
              <p className="text-text-muted">{'//'} Quick facts</p>
              <p><span className="text-accent">const</span> <span className="text-blue-400"> university</span> = <span className="text-amber-400">&quot;UNAM — BSc Computing&quot;</span></p>
              <p><span className="text-accent">const</span> <span className="text-blue-400"> aiSystem</span> = <span className="text-amber-400">&quot;J.A.R.V.I.S. AI Assistant&quot;</span></p>
              <p><span className="text-accent">const</span> <span className="text-blue-400"> location</span> = <span className="text-amber-400">&quot;Windhoek, Namibia 🇳🇦&quot;</span></p>
              <p><span className="text-accent">const</span> <span className="text-blue-400"> available</span> = <span className="text-emerald-400">true</span></p>
            </motion.div>
          </motion.div>
        </div>

        {/* Core values */}
        <div>
          <motion.h3
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="text-text-primary font-bold text-xl mb-8 text-center"
          >
            Engineering Philosophy
          </motion.h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {values.map((value, i) => (
              <motion.div
                key={value.title}
                initial={{ opacity: 0, y: 25 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-30px' }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
                whileHover={{ y: -4, borderColor: 'rgba(16,185,129,0.4)' }}
                className="bg-card border border-border rounded-xl p-5 transition-all duration-300 group"
              >
                <div className="w-10 h-10 rounded-lg bg-accent/10 border border-accent/20 flex items-center justify-center mb-4 group-hover:bg-accent/20 transition-colors duration-300">
                  <value.icon className="w-5 h-5 text-accent" />
                </div>
                <h4 className="text-text-primary font-semibold text-sm mb-2">{value.title}</h4>
                <p className="text-text-muted text-xs leading-relaxed">{value.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
