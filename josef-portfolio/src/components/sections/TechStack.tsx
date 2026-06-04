'use client'

import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import SectionHeader from '@/components/ui/SectionHeader'
import SkillBadge from '@/components/ui/SkillBadge'
import { skills, skillCategories, type SkillCategory } from '@/data/portfolio'
import { cn } from '@/lib/utils'

const categoryIcons: Record<SkillCategory, string> = {
  'Languages': '{ }',
  'Frontend': '◈',
  'Backend & Cloud': '☁',
  'Automation & AI': '⚡',
  'Systems & Infrastructure': '⚙',
  'Methodologies': '◎',
}

const categoryDescriptions: Record<SkillCategory, string> = {
  'Languages': 'Core programming and markup languages',
  'Frontend': 'UI frameworks, styling, and animation',
  'Backend & Cloud': 'Databases, APIs, and deployment platforms',
  'Automation & AI': 'Scripting, AI agents, and data pipelines',
  'Systems & Infrastructure': 'Hardware diagnostics and OS administration',
  'Methodologies': 'Process frameworks and collaboration tools',
}

export default function TechStack() {
  const [activeCategory, setActiveCategory] = useState<SkillCategory | 'All'>('All')

  const filteredSkills = activeCategory === 'All'
    ? skills
    : skills.filter((s) => s.category === activeCategory)

  const allCategories: (SkillCategory | 'All')[] = ['All', ...skillCategories]

  return (
    <section id="skills" className="section-padding bg-background relative overflow-hidden">
      {/* Background decoration */}
      <div className="absolute bottom-0 left-0 w-80 h-80 bg-accent/3 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeader
          title="Tech Stack"
          subtitle="Skills & Tools"
          accentWord="Stack"
          align="center"
        />

        {/* Category filter tabs */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="flex flex-wrap justify-center gap-2 mb-10"
        >
          {allCategories.map((category) => {
            const isActive = activeCategory === category
            return (
              <motion.button
                key={category}
                onClick={() => setActiveCategory(category)}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className={cn(
                  'relative px-4 py-2 rounded-lg text-sm font-medium transition-all duration-200',
                  isActive
                    ? 'text-background bg-accent shadow-glow'
                    : 'text-text-secondary bg-card border border-border hover:text-text-primary hover:border-accent/40'
                )}
              >
                {category !== 'All' && (
                  <span className="mr-1.5 font-mono text-xs opacity-70">
                    {categoryIcons[category as SkillCategory]}
                  </span>
                )}
                {category}
              </motion.button>
            )
          })}
        </motion.div>

        {/* Category description */}
        <AnimatePresence mode="wait">
          {activeCategory !== 'All' && (
            <motion.p
              key={activeCategory}
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.2 }}
              className="text-center text-text-muted text-sm font-mono mb-8"
            >
              {'//'} {categoryDescriptions[activeCategory as SkillCategory]}
            </motion.p>
          )}
        </AnimatePresence>

        {/* Skills grid */}
        <AnimatePresence mode="wait">
          <motion.div
            key={activeCategory}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-4"
          >
            {filteredSkills.map((skill, i) => (
              <motion.div
                key={skill.name}
                initial={{ opacity: 0, scale: 0.9, y: 20 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                transition={{ duration: 0.3, delay: i * 0.04 }}
              >
                <SkillBadge skill={skill} variant="card" />
              </motion.div>
            ))}
          </motion.div>
        </AnimatePresence>

        {/* Category overview cards (shown when All is selected) */}
        {activeCategory === 'All' && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.3 }}
            className="mt-12 grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4"
          >
            {skillCategories.map((category, i) => {
              const count = skills.filter((s) => s.category === category).length
              return (
                <motion.button
                  key={category}
                  onClick={() => setActiveCategory(category)}
                  initial={{ opacity: 0, y: 15 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4, delay: i * 0.08 }}
                  whileHover={{ scale: 1.05, borderColor: 'rgba(16,185,129,0.5)' }}
                  whileTap={{ scale: 0.97 }}
                  className="bg-card border border-border rounded-xl p-4 text-center transition-all duration-300 group"
                >
                  <div className="text-2xl font-mono text-accent mb-2 group-hover:scale-110 transition-transform duration-200">
                    {categoryIcons[category]}
                  </div>
                  <p className="text-text-primary text-xs font-semibold leading-tight mb-1">{category}</p>
                  <p className="text-text-muted text-xs font-mono">{count} skills</p>
                </motion.button>
              )
            })}
          </motion.div>
        )}
      </div>
    </section>
  )
}
