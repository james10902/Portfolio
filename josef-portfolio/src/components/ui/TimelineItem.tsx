'use client'

import { motion } from 'framer-motion'
import { MapPinIcon, CalendarIcon, CheckCircleIcon } from '@heroicons/react/24/outline'
import { cn } from '@/lib/utils'
import type { ExperienceEntry } from '@/data/portfolio'

interface TimelineItemProps {
  entry: ExperienceEntry
  index: number
  isLast?: boolean
}

const starLabels = ['Situation', 'Task', 'Action', 'Result']
const starColors = [
  'text-blue-400',
  'text-purple-400',
  'text-amber-400',
  'text-emerald-400',
]

function parseBullet(bullet: string) {
  for (const label of starLabels) {
    if (bullet.startsWith(`${label}:`)) {
      return {
        label,
        text: bullet.slice(label.length + 1).trim(),
        colorClass: starColors[starLabels.indexOf(label)],
      }
    }
  }
  return { label: null, text: bullet, colorClass: 'text-text-secondary' }
}

export default function TimelineItem({ entry, index, isLast = false }: TimelineItemProps) {
  return (
    <motion.div
      initial={{ opacity: 0, x: -30 }}
      whileInView={{ opacity: 1, x: 0 }}
      viewport={{ once: true, margin: '-50px' }}
      transition={{ duration: 0.6, delay: index * 0.15, ease: 'easeOut' }}
      className="relative flex gap-6 md:gap-8"
    >
      {/* Timeline line + dot */}
      <div className="flex flex-col items-center shrink-0">
        {/* Dot */}
        <motion.div
          initial={{ scale: 0 }}
          whileInView={{ scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.4, delay: index * 0.15 + 0.2, type: 'spring', stiffness: 300 }}
          className="relative z-10 w-4 h-4 rounded-full bg-accent border-2 border-background shadow-glow mt-1.5"
        >
          <div className="absolute inset-0 rounded-full bg-accent animate-ping opacity-30" />
        </motion.div>

        {/* Vertical line */}
        {!isLast && (
          <motion.div
            initial={{ scaleY: 0 }}
            whileInView={{ scaleY: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: index * 0.15 + 0.3, ease: 'easeOut' }}
            style={{ originY: 0 }}
            className="w-px flex-1 bg-gradient-to-b from-accent/60 to-border mt-2"
          />
        )}
      </div>

      {/* Content */}
      <div className={cn('flex-1 pb-12', isLast && 'pb-0')}>
        <div className="bg-card border border-border rounded-2xl p-6 hover:border-accent/30 transition-all duration-300 group">
          {/* Header */}
          <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-3 mb-4">
            <div>
              <h3 className="text-text-primary font-bold text-lg leading-snug group-hover:text-accent transition-colors duration-200">
                {entry.role}
              </h3>
              <p className="text-accent font-semibold text-sm mt-0.5">{entry.companyFull}</p>
            </div>

            <div className="flex flex-col gap-1.5 sm:items-end shrink-0">
              <div className="flex items-center gap-1.5 text-text-muted text-xs font-mono">
                <CalendarIcon className="w-3.5 h-3.5" />
                <span>
                  {entry.startDate} — {entry.current ? <span className="text-accent">Present</span> : entry.endDate}
                </span>
              </div>
              <div className="flex items-center gap-1.5 text-text-muted text-xs">
                <MapPinIcon className="w-3.5 h-3.5" />
                <span>{entry.location}</span>
              </div>
            </div>
          </div>

          {/* STAR bullets */}
          <ul className="space-y-3">
            {entry.bullets.map((bullet, i) => {
              const { label, text, colorClass } = parseBullet(bullet)
              return (
                <li key={i} className="flex items-start gap-3 text-sm">
                  {label ? (
                    <>
                      <span className={cn('font-mono font-bold text-xs shrink-0 mt-0.5 w-16', colorClass)}>
                        {label}:
                      </span>
                      <span className="text-text-secondary leading-relaxed">{text}</span>
                    </>
                  ) : (
                    <>
                      <CheckCircleIcon className="w-4 h-4 text-accent shrink-0 mt-0.5" />
                      <span className="text-text-secondary leading-relaxed">{text}</span>
                    </>
                  )}
                </li>
              )
            })}
          </ul>

          {/* Tags */}
          <div className="flex flex-wrap gap-2 mt-5 pt-4 border-t border-border">
            {entry.tags.map((tag) => (
              <span
                key={tag}
                className="text-xs font-mono px-2.5 py-1 rounded-md bg-surface border border-border text-text-muted"
              >
                {tag}
              </span>
            ))}
          </div>
        </div>
      </div>
    </motion.div>
  )
}
