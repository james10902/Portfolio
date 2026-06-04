'use client'

import { motion } from 'framer-motion'
import SectionHeader from '@/components/ui/SectionHeader'
import TimelineItem from '@/components/ui/TimelineItem'
import { experience } from '@/data/portfolio'

export default function Experience() {
  return (
    <section id="experience" className="section-padding bg-background relative overflow-hidden">
      {/* Background decoration */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-px h-full bg-gradient-to-b from-transparent via-border to-transparent pointer-events-none opacity-30" />

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeader
          title="Experience"
          subtitle="Work History"
          accentWord="Experience"
          align="center"
        />

        {/* STAR method legend */}
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="flex flex-wrap justify-center gap-4 mb-12 p-4 bg-card border border-border rounded-xl"
        >
          <p className="w-full text-center text-text-muted text-xs font-mono mb-2">// STAR Method — Structured impact storytelling</p>
          {[
            { label: 'Situation', color: 'text-blue-400', bg: 'bg-blue-900/30' },
            { label: 'Task', color: 'text-purple-400', bg: 'bg-purple-900/30' },
            { label: 'Action', color: 'text-amber-400', bg: 'bg-amber-900/30' },
            { label: 'Result', color: 'text-emerald-400', bg: 'bg-emerald-900/30' },
          ].map((item) => (
            <span
              key={item.label}
              className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-mono font-semibold ${item.color} ${item.bg}`}
            >
              {item.label}
            </span>
          ))}
        </motion.div>

        {/* Timeline */}
        <div className="relative">
          {experience.map((entry, i) => (
            <TimelineItem
              key={entry.id}
              entry={entry}
              index={i}
              isLast={i === experience.length - 1}
            />
          ))}
        </div>

        {/* Bottom note */}
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="mt-8 text-center"
        >
          <p className="text-text-muted text-sm font-mono">
            {'//'} Currently completing BSc Computing at UNAM — available for opportunities
          </p>
        </motion.div>
      </div>
    </section>
  )
}
