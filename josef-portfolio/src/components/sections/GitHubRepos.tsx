'use client'

import { useEffect, useState } from 'react'
import { motion } from 'framer-motion'
import { StarIcon, ArrowTopRightOnSquareIcon } from '@heroicons/react/24/outline'
import SectionHeader from '@/components/ui/SectionHeader'

interface GitHubRepo {
  id: number
  name: string
  full_name: string
  description: string | null
  html_url: string
  homepage: string | null
  stargazers_count: number
  forks_count: number
  language: string | null
  topics: string[]
  updated_at: string
  fork: boolean
  archived: boolean
}

const languageColors: Record<string, string> = {
  TypeScript:  '#3178c6',
  JavaScript:  '#f7df1e',
  Python:      '#3572A5',
  HTML:        '#e34c26',
  CSS:         '#563d7c',
  Shell:       '#89e051',
  Rust:        '#dea584',
  Go:          '#00ADD8',
  Java:        '#b07219',
  'C#':        '#178600',
  'C++':       '#f34b7d',
  Vue:         '#41b883',
  Svelte:      '#ff3e00',
}

function LanguageDot({ language }: { language: string }) {
  const color = languageColors[language] ?? '#64748b'
  return (
    <span className="flex items-center gap-1.5 text-xs text-text-muted">
      <span className="w-2.5 h-2.5 rounded-full shrink-0" style={{ backgroundColor: color }} />
      {language}
    </span>
  )
}

function RepoCard({ repo, index }: { repo: GitHubRepo; index: number }) {
  const updatedDate = new Date(repo.updated_at).toLocaleDateString('en-US', {
    month: 'short',
    year: 'numeric',
  })

  return (
    <motion.a
      href={repo.html_url}
      target="_blank"
      rel="noopener noreferrer"
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-40px' }}
      transition={{ duration: 0.45, delay: index * 0.07, ease: 'easeOut' }}
      whileHover={{ y: -5, borderColor: 'rgba(16,185,129,0.45)' }}
      className="group relative flex flex-col bg-card border border-border rounded-2xl p-5 overflow-hidden transition-all duration-300 hover:shadow-card-hover"
    >
      {/* Top accent bar */}
      <div className="absolute top-0 left-0 right-0 h-0.5 bg-gradient-to-r from-accent via-emerald-400 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />

      {/* Header */}
      <div className="flex items-start justify-between gap-3 mb-3">
        <div className="flex items-center gap-2 min-w-0">
          {/* Repo icon */}
          <svg className="w-4 h-4 text-text-muted shrink-0" viewBox="0 0 16 16" fill="currentColor">
            <path d="M2 2.5A2.5 2.5 0 014.5 0h8.75a.75.75 0 01.75.75v12.5a.75.75 0 01-.75.75h-2.5a.75.75 0 110-1.5h1.75v-2h-8a1 1 0 00-.714 1.7.75.75 0 01-1.072 1.05A2.495 2.495 0 012 11.5v-9zm10.5-1V9h-8c-.356 0-.694.074-1 .208V2.5a1 1 0 011-1h8zM5 12.25v3.25a.25.25 0 00.4.2l1.45-1.087a.25.25 0 01.3 0L8.6 15.7a.25.25 0 00.4-.2v-3.25a.25.25 0 00-.25-.25h-3.5a.25.25 0 00-.25.25z" />
          </svg>
          <h3 className="text-text-primary font-semibold text-sm truncate group-hover:text-accent transition-colors duration-200">
            {repo.name}
          </h3>
        </div>
        <ArrowTopRightOnSquareIcon className="w-4 h-4 text-text-muted shrink-0 opacity-0 group-hover:opacity-100 transition-opacity duration-200" />
      </div>

      {/* Description */}
      <p className="text-text-muted text-xs leading-relaxed mb-4 flex-1 line-clamp-2">
        {repo.description ?? 'No description provided.'}
      </p>

      {/* Topics */}
      {repo.topics.length > 0 && (
        <div className="flex flex-wrap gap-1.5 mb-4">
          {repo.topics.slice(0, 4).map((topic) => (
            <span
              key={topic}
              className="text-xs font-mono px-2 py-0.5 rounded-full bg-accent/10 text-accent border border-accent/20"
            >
              {topic}
            </span>
          ))}
        </div>
      )}

      {/* Footer */}
      <div className="flex items-center justify-between gap-3 pt-3 border-t border-border">
        <div className="flex items-center gap-3">
          {repo.language && <LanguageDot language={repo.language} />}
          {repo.stargazers_count > 0 && (
            <span className="flex items-center gap-1 text-xs text-text-muted">
              <StarIcon className="w-3.5 h-3.5" />
              {repo.stargazers_count}
            </span>
          )}
        </div>
        <span className="text-xs text-text-muted font-mono">Updated {updatedDate}</span>
      </div>

      {/* Hover glow */}
      <div className="absolute inset-0 rounded-2xl bg-gradient-to-br from-accent/4 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none" />
    </motion.a>
  )
}

type SortOption = 'updated' | 'stars' | 'name'

export default function GitHubRepos() {
  const [repos, setRepos] = useState<GitHubRepo[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)
  const [sort, setSort] = useState<SortOption>('updated')
  const [showAll, setShowAll] = useState(false)

  useEffect(() => {
    async function fetchRepos() {
      try {
        const res = await fetch('/api/github')
        if (!res.ok) throw new Error(`Failed to load repos: ${res.status}`)
        const data: GitHubRepo[] = await res.json()
        setRepos(data)
      } catch (err) {
        setError(err instanceof Error ? err.message : 'Failed to load repos')
      } finally {
        setLoading(false)
      }
    }
    fetchRepos()
  }, [])

  const sorted = [...repos].sort((a, b) => {
    if (sort === 'stars') return b.stargazers_count - a.stargazers_count
    if (sort === 'name') return a.name.localeCompare(b.name)
    // updated
    return new Date(b.updated_at).getTime() - new Date(a.updated_at).getTime()
  })

  const displayed = showAll ? sorted : sorted.slice(0, 6)

  return (
    <section id="github" className="section-padding bg-background relative overflow-hidden">
      {/* Background decoration */}
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-accent/3 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeader
          title="GitHub Activity"
          subtitle="Open Source Work"
          accentWord="GitHub"
          align="center"
        />

        {/* Sort controls */}
        {!loading && !error && repos.length > 0 && (
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.4 }}
            className="flex items-center justify-center gap-2 mb-10"
          >
            <span className="text-text-muted text-xs font-mono mr-2">// sort by</span>
            {(['updated', 'stars', 'name'] as SortOption[]).map((opt) => (
              <button
                key={opt}
                onClick={() => setSort(opt)}
                className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-all duration-200 ${
                  sort === opt
                    ? 'bg-accent text-background'
                    : 'bg-card border border-border text-text-secondary hover:text-text-primary hover:border-accent/40'
                }`}
              >
                {opt.charAt(0).toUpperCase() + opt.slice(1)}
              </button>
            ))}
          </motion.div>
        )}

        {/* Loading state */}
        {loading && (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {Array.from({ length: 6 }).map((_, i) => (
              <div key={i} className="bg-card border border-border rounded-2xl p-5 h-44 shimmer" />
            ))}
          </div>
        )}

        {/* Error state */}
        {error && (
          <div className="text-center py-16">
            <p className="text-text-muted font-mono text-sm mb-2">// Failed to load repositories</p>
            <p className="text-text-muted text-xs">{error}</p>
          </div>
        )}

        {/* Repos grid */}
        {!loading && !error && (
          <>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
              {displayed.map((repo, i) => (
                <RepoCard key={repo.id} repo={repo} index={i} />
              ))}
            </div>

            {/* Show more / less */}
            {repos.length > 6 && (
              <motion.div
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                viewport={{ once: true }}
                className="mt-10 text-center"
              >
                <motion.button
                  onClick={() => setShowAll((v) => !v)}
                  whileHover={{ scale: 1.04 }}
                  whileTap={{ scale: 0.96 }}
                  className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-card border border-border text-text-secondary text-sm font-medium hover:text-accent hover:border-accent/40 transition-all duration-200"
                >
                  {showAll ? `Show less` : `Show all ${repos.length} repositories`}
                </motion.button>
              </motion.div>
            )}

            {/* Empty state */}
            {repos.length === 0 && (
              <div className="text-center py-16">
                <p className="text-text-muted font-mono text-sm">// No public repositories found</p>
              </div>
            )}
          </>
        )}

        {/* GitHub profile link */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="mt-10 text-center"
        >
          <motion.a
            href="https://github.com/james10902"
            target="_blank"
            rel="noopener noreferrer"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-card border border-border text-text-secondary text-sm font-medium hover:text-accent hover:border-accent/40 transition-all duration-200"
          >
            <svg className="w-4 h-4" viewBox="0 0 24 24" fill="currentColor">
              <path d="M12 0C5.374 0 0 5.373 0 12c0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23A11.509 11.509 0 0112 5.803c1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576C20.566 21.797 24 17.3 24 12c0-6.627-5.373-12-12-12z" />
            </svg>
            View Full GitHub Profile
          </motion.a>
        </motion.div>
      </div>
    </section>
  )
}
