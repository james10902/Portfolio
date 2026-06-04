'use client'

import { motion } from 'framer-motion'
import { EnvelopeIcon, MapPinIcon } from '@heroicons/react/24/outline'
import Image from 'next/image'
import { personalInfo } from '@/data/portfolio'
import { GitHubIcon, LinkedInIcon } from '@/components/ui/Icons'

const footerLinks = [
  { label: 'About', href: '#about' },
  { label: 'Skills', href: '#skills' },
  { label: 'Projects', href: '#projects' },
  { label: 'Experience', href: '#experience' },
  { label: 'Contact', href: '#contact' },
]

export default function Footer() {
  const currentYear = new Date().getFullYear()

  const handleNavClick = (href: string) => {
    const id = href.slice(1)
    const el = document.getElementById(id)
    if (el) el.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <footer className="bg-surface border-t border-border">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 md:py-16">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-10 mb-10">
          {/* Brand */}
          <div className="space-y-4">
            <div className="flex items-center gap-3">
              <div className="relative w-10 h-10 rounded-full overflow-hidden border-2 border-accent/40 shadow-glow shrink-0">
                <Image
                  src="/images/hero-1.jpg"
                  alt="Josef S. Muronga"
                  fill
                  className="object-cover object-top"
                  sizes="40px"
                />
              </div>
              <div>
                <p className="text-text-primary font-bold">{personalInfo.name}</p>
                <p className="text-text-muted text-xs font-mono">{personalInfo.title}</p>
              </div>
            </div>
            <p className="text-text-secondary text-sm leading-relaxed max-w-xs">
              Engineering systems. Automating futures. Building things that last — from Windhoek, Namibia.
            </p>
            <div className="flex items-center gap-1.5 text-text-muted text-sm">
              <MapPinIcon className="w-4 h-4 text-accent" />
              <span>{personalInfo.location}</span>
            </div>
          </div>

          {/* Navigation */}
          <div>
            <p className="text-text-primary font-semibold text-sm mb-4 uppercase tracking-wider">Navigation</p>
            <ul className="space-y-2">
              {footerLinks.map((link) => (
                <li key={link.href}>
                  <button
                    onClick={() => handleNavClick(link.href)}
                    className="text-text-secondary text-sm hover:text-accent transition-colors duration-200 animated-underline"
                  >
                    {link.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <p className="text-text-primary font-semibold text-sm mb-4 uppercase tracking-wider">Connect</p>
            <div className="space-y-3">
              <a
                href={`mailto:${personalInfo.email}`}
                className="flex items-center gap-2.5 text-text-secondary text-sm hover:text-accent transition-colors duration-200 group"
              >
                <EnvelopeIcon className="w-4 h-4 group-hover:text-accent transition-colors" />
                {personalInfo.email}
              </a>
              <a
                href={personalInfo.github}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2.5 text-text-secondary text-sm hover:text-accent transition-colors duration-200 group"
              >
                <GitHubIcon className="w-4 h-4 group-hover:text-accent transition-colors" />
                GitHub
              </a>
              <a
                href={personalInfo.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2.5 text-text-secondary text-sm hover:text-accent transition-colors duration-200 group"
              >
                <LinkedInIcon className="w-4 h-4 group-hover:text-accent transition-colors" />
                LinkedIn
              </a>
            </div>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="pt-8 border-t border-border flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-text-muted text-sm font-mono">
            © {currentYear} {personalInfo.name}. All rights reserved.
          </p>
          <motion.p
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="text-text-muted text-xs font-mono"
          >
            Built with{' '}
            <span className="text-accent">Love</span> +{' '}
            <span className="text-accent">Innovation</span> +{' '}
            <span className="text-accent">Tech</span>
          </motion.p>
        </div>
      </div>
    </footer>
  )
}
