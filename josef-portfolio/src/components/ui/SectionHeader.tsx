'use client'

import { motion } from 'framer-motion'
import { cn } from '@/lib/utils'

interface SectionHeaderProps {
  title: string
  subtitle?: string
  align?: 'left' | 'center' | 'right'
  className?: string
  accentWord?: string
}

export default function SectionHeader({
  title,
  subtitle,
  align = 'center',
  className,
  accentWord,
}: SectionHeaderProps) {
  const alignClasses = {
    left: 'items-start text-left',
    center: 'items-center text-center',
    right: 'items-end text-right',
  }

  const renderTitle = () => {
    if (!accentWord) return title
    const parts = title.split(accentWord)
    return (
      <>
        {parts[0]}
        <span className="gradient-text">{accentWord}</span>
        {parts[1]}
      </>
    )
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-50px' }}
      transition={{ duration: 0.6, ease: 'easeOut' }}
      className={cn('flex flex-col gap-4 mb-12 md:mb-16', alignClasses[align], className)}
    >
      {/* Accent line */}
      <div className={cn('flex items-center gap-3', align === 'center' && 'justify-center', align === 'right' && 'justify-end')}>
        <div className="h-px w-8 bg-accent" />
        <span className="text-accent font-mono text-sm font-medium tracking-widest uppercase">
          {subtitle || 'Section'}
        </span>
        <div className="h-px w-8 bg-accent" />
      </div>

      {/* Title */}
      <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-text-primary leading-tight">
        {renderTitle()}
      </h2>

      {/* Bottom accent bar */}
      <motion.div
        initial={{ width: 0 }}
        whileInView={{ width: align === 'center' ? '4rem' : '3rem' }}
        viewport={{ once: true }}
        transition={{ duration: 0.8, delay: 0.3, ease: 'easeOut' }}
        className={cn(
          'h-1 bg-gradient-to-r from-accent to-emerald-400 rounded-full',
          align === 'center' && 'mx-auto',
          align === 'right' && 'ml-auto'
        )}
      />
    </motion.div>
  )
}
