'use client'

import { motion } from 'framer-motion'
import { ArrowTopRightOnSquareIcon, CodeBracketIcon, CheckCircleIcon } from '@heroicons/react/24/outline'
import { cn } from '@/lib/utils'
import type { Project } from '@/data/portfolio'

interface ProjectCardProps {
  project: Project
  index?: number
  className?: string
}

const categoryLabels: Record<string, string> = {
  fullstack: 'Full-Stack',
  automation: 'Automation / AI',
  systems: 'Systems / Diagnostics',
  data: 'Data Analytics',
}

const categoryColors: Record<string, string> = {
  fullstack: 'bg-blue-900/40 text-blue-300 border-blue-700/40',
  automation: 'bg-purple-900/40 text-purple-300 border-purple-700/40',
  systems: 'bg-orange-900/40 text-orange-300 border-orange-700/40',
  data: 'bg-cyan-900/40 text-cyan-300 border-cyan-700/40',
}

export default function ProjectCard({ project, index = 0, className }: ProjectCardProps) {
  return (
    <motion.article
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-50px' }}
      transition={{ duration: 0.5, delay: index * 0.1, ease: 'easeOut' }}
      whileHover={{ y: -6 }}
      className={cn(
        'group relative flex flex-col bg-card border border-border rounded-2xl overflow-hidden',
        'hover:border-accent/40 hover:shadow-card-hover transition-all duration-300',
        className
      )}
    >
      {/* Top accent bar */}
      <div className="h-1 w-full bg-gradient-to-r from-accent via-emerald-400 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />

      <div className="flex flex-col flex-1 p-6">
        {/* Header */}
        <div className="flex items-start justify-between gap-3 mb-4">
          <div className="flex-1">
            {/* Category badge */}
            <span className={cn('inline-flex items-center text-xs font-mono px-2.5 py-1 rounded-full border mb-3', categoryColors[project.category])}>
              {categoryLabels[project.category]}
            </span>
            <h3 className="text-text-primary font-bold text-lg leading-snug group-hover:text-accent transition-colors duration-200">
              {project.shortTitle}
            </h3>
          </div>

          {/* Links */}
          <div className="flex items-center gap-2 shrink-0 mt-1">
            {project.githubUrl && (
              <motion.a
                href={project.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.95 }}
                className="p-2 rounded-lg bg-surface border border-border text-text-muted hover:text-text-primary hover:border-accent/50 transition-all duration-200"
                aria-label={`View ${project.shortTitle} on GitHub`}
              >
                <CodeBracketIcon className="w-4 h-4" />
              </motion.a>
            )}
            {project.liveUrl && (
              <motion.a
                href={project.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.95 }}
                className="p-2 rounded-lg bg-surface border border-border text-text-muted hover:text-accent hover:border-accent/50 transition-all duration-200"
                aria-label={`View ${project.shortTitle} live`}
              >
                <ArrowTopRightOnSquareIcon className="w-4 h-4" />
              </motion.a>
            )}
          </div>
        </div>

        {/* Description */}
        <p className="text-text-secondary text-sm leading-relaxed mb-5 flex-1">
          {project.description}
        </p>

        {/* Bullets */}
        <ul className="space-y-2 mb-5">
          {project.bullets.map((bullet, i) => (
            <li key={i} className="flex items-start gap-2.5 text-sm text-text-secondary">
              <CheckCircleIcon className="w-4 h-4 text-accent shrink-0 mt-0.5" />
              <span>{bullet}</span>
            </li>
          ))}
        </ul>

        {/* Tech stack */}
        <div className="flex flex-wrap gap-2 pt-4 border-t border-border">
          {project.tech.map((tech) => (
            <span
              key={tech}
              className="text-xs font-mono px-2.5 py-1 rounded-md bg-surface border border-border text-text-muted hover:text-accent hover:border-accent/30 transition-colors duration-200"
            >
              {tech}
            </span>
          ))}
        </div>
      </div>

      {/* Hover glow overlay */}
      <div className="absolute inset-0 rounded-2xl bg-gradient-to-br from-accent/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none" />
    </motion.article>
  )
}
