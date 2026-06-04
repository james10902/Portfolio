'use client'

import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { cn } from '@/lib/utils'
import type { Skill } from '@/data/portfolio'

interface SkillBadgeProps {
  skill: Skill
  variant?: 'badge' | 'card'
  className?: string
}

const levelColors = {
  beginner: 'bg-slate-700 text-slate-300',
  intermediate: 'bg-blue-900/50 text-blue-300',
  advanced: 'bg-emerald-900/50 text-emerald-300',
  expert: 'bg-amber-900/50 text-amber-300',
}

const levelDots = {
  beginner: 1,
  intermediate: 2,
  advanced: 3,
  expert: 4,
}

export default function SkillBadge({ skill, variant = 'badge', className }: SkillBadgeProps) {
  const [showTooltip, setShowTooltip] = useState(false)

  if (variant === 'card') {
    return (
      <motion.div
        whileHover={{ scale: 1.03, y: -2 }}
        transition={{ type: 'spring', stiffness: 400, damping: 20 }}
        className={cn(
          'relative group bg-card border border-border rounded-xl p-4 cursor-default',
          'hover:border-accent/40 hover:shadow-glow transition-all duration-300',
          className
        )}
        onMouseEnter={() => setShowTooltip(true)}
        onMouseLeave={() => setShowTooltip(false)}
      >
        {/* Skill name */}
        <div className="flex items-start justify-between gap-2 mb-2">
          <span className="text-text-primary font-medium text-sm leading-tight">{skill.name}</span>
          {/* Level indicator dots */}
          <div className="flex gap-0.5 mt-0.5 shrink-0">
            {Array.from({ length: 4 }).map((_, i) => (
              <div
                key={i}
                className={cn(
                  'w-1.5 h-1.5 rounded-full transition-colors',
                  i < levelDots[skill.level] ? 'bg-accent' : 'bg-border'
                )}
              />
            ))}
          </div>
        </div>

        {/* Description */}
        <p className="text-text-muted text-xs leading-relaxed line-clamp-2">{skill.description}</p>

        {/* Level badge */}
        <div className="mt-3">
          <span className={cn('text-xs px-2 py-0.5 rounded-full font-mono capitalize', levelColors[skill.level])}>
            {skill.level}
          </span>
        </div>

        {/* Hover glow */}
        <div className="absolute inset-0 rounded-xl bg-accent/5 opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none" />
      </motion.div>
    )
  }

  return (
    <div
      className="relative inline-block"
      onMouseEnter={() => setShowTooltip(true)}
      onMouseLeave={() => setShowTooltip(false)}
    >
      <motion.span
        whileHover={{ scale: 1.05 }}
        transition={{ type: 'spring', stiffness: 400, damping: 20 }}
        className={cn(
          'inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-sm font-medium cursor-default',
          'bg-card border border-border text-text-secondary',
          'hover:border-accent/50 hover:text-text-primary transition-all duration-200',
          className
        )}
      >
        {skill.name}
      </motion.span>

      <AnimatePresence>
        {showTooltip && (
          <motion.div
            initial={{ opacity: 0, y: 8, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 8, scale: 0.95 }}
            transition={{ duration: 0.15 }}
            className="absolute bottom-full left-1/2 -translate-x-1/2 mb-2 z-50 w-56 pointer-events-none"
          >
            <div className="bg-slate-800 border border-border rounded-lg p-3 shadow-xl">
              <p className="text-text-primary font-medium text-xs mb-1">{skill.name}</p>
              <p className="text-text-muted text-xs leading-relaxed">{skill.description}</p>
              <div className="mt-2 flex items-center gap-1.5">
                <div className="flex gap-0.5">
                  {Array.from({ length: 4 }).map((_, i) => (
                    <div
                      key={i}
                      className={cn(
                        'w-1.5 h-1.5 rounded-full',
                        i < levelDots[skill.level] ? 'bg-accent' : 'bg-border'
                      )}
                    />
                  ))}
                </div>
                <span className="text-text-muted text-xs capitalize">{skill.level}</span>
              </div>
              {/* Arrow */}
              <div className="absolute top-full left-1/2 -translate-x-1/2 border-4 border-transparent border-t-slate-800" />
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}
