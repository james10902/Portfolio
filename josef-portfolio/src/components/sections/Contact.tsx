'use client'

import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import {
  EnvelopeIcon,
  MapPinIcon,
  PhoneIcon,
  PaperAirplaneIcon,
  CheckCircleIcon,
  ExclamationCircleIcon,
} from '@heroicons/react/24/outline'
import SectionHeader from '@/components/ui/SectionHeader'
import { personalInfo } from '@/data/portfolio'
import { cn } from '@/lib/utils'
import { GitHubIcon, LinkedInIcon } from '@/components/ui/Icons'

// Replace with your actual Formspree form ID from https://formspree.io
const FORMSPREE_ENDPOINT = 'https://formspree.io/f/mojzqoyb'

type FormState = 'idle' | 'sending' | 'success' | 'error'

interface ContactFormData {
  name: string
  email: string
  subject: string
  message: string
}

const inputClasses = cn(
  'w-full bg-card border border-border rounded-xl px-4 py-3 text-text-primary text-sm',
  'placeholder:text-text-muted',
  'focus:outline-none focus:border-accent focus:ring-1 focus:ring-accent/30',
  'transition-all duration-200',
  'hover:border-border/80'
)

export default function Contact() {
  const [formState, setFormState] = useState<FormState>('idle')
  const [formData, setFormData] = useState<ContactFormData>({
    name: '',
    email: '',
    subject: '',
    message: '',
  })
  const [errors, setErrors] = useState<Partial<ContactFormData>>({})

  const validate = (): boolean => {
    const newErrors: Partial<ContactFormData> = {}
    if (!formData.name.trim()) newErrors.name = 'Name is required'
    if (!formData.email.trim()) {
      newErrors.email = 'Email is required'
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      newErrors.email = 'Please enter a valid email'
    }
    if (!formData.subject.trim()) newErrors.subject = 'Subject is required'
    if (!formData.message.trim()) newErrors.message = 'Message is required'
    else if (formData.message.trim().length < 20) newErrors.message = 'Message must be at least 20 characters'
    setErrors(newErrors)
    return Object.keys(newErrors).length === 0
  }

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target
    setFormData((prev) => ({ ...prev, [name]: value }))
    if (errors[name as keyof ContactFormData]) {
      setErrors((prev) => ({ ...prev, [name]: undefined }))
    }
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!validate()) return

    setFormState('sending')
    try {
      const res = await fetch(FORMSPREE_ENDPOINT, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        body: JSON.stringify({
          name: formData.name,
          email: formData.email,
          subject: formData.subject,
          message: formData.message,
        }),
      })

      if (res.ok) {
        setFormState('success')
        setFormData({ name: '', email: '', subject: '', message: '' })
      } else {
        throw new Error('Failed to send message')
      }
    } catch {
      setFormState('error')
    }
  }

  const handleReset = () => {
    setFormState('idle')
    setErrors({})
  }

  return (
    <section id="contact" className="section-padding bg-background relative overflow-hidden">
      {/* Background decoration */}
      <div className="absolute bottom-0 right-0 w-96 h-96 bg-accent/3 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeader
          title="Get In Touch"
          subtitle="Contact"
          accentWord="Touch"
          align="center"
        />

        <div className="grid grid-cols-1 lg:grid-cols-5 gap-10 lg:gap-12">
          {/* Left: Contact info */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-50px' }}
            transition={{ duration: 0.7, ease: 'easeOut' }}
            className="lg:col-span-2 space-y-6"
          >
            <div>
              <h3 className="text-text-primary font-bold text-xl mb-3">
                Let&apos;s build something together
              </h3>
              <p className="text-text-secondary text-sm leading-relaxed">
                Whether you have a project in mind, a role to fill, or just want to connect — my
                inbox is open. I respond within 24 hours.
              </p>
            </div>

            {/* Contact details */}
            <div className="space-y-4">
              <a
                href={`mailto:${personalInfo.email}`}
                className="flex items-center gap-4 p-4 bg-card border border-border rounded-xl hover:border-accent/40 transition-all duration-200 group"
              >
                <div className="w-10 h-10 rounded-lg bg-accent/10 border border-accent/20 flex items-center justify-center shrink-0 group-hover:bg-accent/20 transition-colors">
                  <EnvelopeIcon className="w-5 h-5 text-accent" />
                </div>
                <div>
                  <p className="text-text-muted text-xs font-mono mb-0.5">Email</p>
                  <p className="text-text-primary text-sm font-medium">{personalInfo.email}</p>
                </div>
              </a>

              <div className="flex items-center gap-4 p-4 bg-card border border-border rounded-xl">
                <div className="w-10 h-10 rounded-lg bg-accent/10 border border-accent/20 flex items-center justify-center shrink-0">
                  <MapPinIcon className="w-5 h-5 text-accent" />
                </div>
                <div>
                  <p className="text-text-muted text-xs font-mono mb-0.5">Location</p>
                  <p className="text-text-primary text-sm font-medium">{personalInfo.location}</p>
                </div>
              </div>

              <a
                href={`tel:${personalInfo.phone}`}
                className="flex items-center gap-4 p-4 bg-card border border-border rounded-xl hover:border-accent/40 transition-all duration-200 group"
              >
                <div className="w-10 h-10 rounded-lg bg-accent/10 border border-accent/20 flex items-center justify-center shrink-0 group-hover:bg-accent/20 transition-colors">
                  <PhoneIcon className="w-5 h-5 text-accent" />
                </div>
                <div>
                  <p className="text-text-muted text-xs font-mono mb-0.5">Phone</p>
                  <p className="text-text-primary text-sm font-medium">{personalInfo.phone}</p>
                </div>
              </a>
            </div>

            {/* Social links */}
            <div>
              <p className="text-text-muted text-xs font-mono mb-3">// Connect on socials</p>
              <div className="flex gap-3">
                <motion.a
                  href={personalInfo.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  whileHover={{ scale: 1.1, y: -2 }}
                  whileTap={{ scale: 0.9 }}
                  className="flex items-center gap-2.5 px-4 py-2.5 bg-card border border-border rounded-xl text-text-secondary text-sm hover:text-accent hover:border-accent/40 transition-all duration-200"
                >
                  <GitHubIcon className="w-4 h-4" />
                  GitHub
                </motion.a>
                <motion.a
                  href={personalInfo.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  whileHover={{ scale: 1.1, y: -2 }}
                  whileTap={{ scale: 0.9 }}
                  className="flex items-center gap-2.5 px-4 py-2.5 bg-card border border-border rounded-xl text-text-secondary text-sm hover:text-accent hover:border-accent/40 transition-all duration-200"
                >
                  <LinkedInIcon className="w-4 h-4" />
                  LinkedIn
                </motion.a>
              </div>
            </div>

            {/* Availability indicator */}
            {personalInfo.availableForWork && (
              <div className="p-4 bg-emerald-900/20 border border-emerald-700/30 rounded-xl">
                <div className="flex items-center gap-2 mb-1">
                  <div className="w-2 h-2 rounded-full bg-accent animate-pulse" />
                  <p className="text-accent text-sm font-semibold">Available for opportunities</p>
                </div>
                <p className="text-text-muted text-xs leading-relaxed">
                  Open to full-time roles, freelance projects, and collaborations.
                </p>
              </div>
            )}
          </motion.div>

          {/* Right: Contact form */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-50px' }}
            transition={{ duration: 0.7, ease: 'easeOut' }}
            className="lg:col-span-3"
          >
            <div className="bg-card border border-border rounded-2xl p-6 md:p-8">
              <AnimatePresence mode="wait">
                {formState === 'success' ? (
                  <motion.div
                    key="success"
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.9 }}
                    className="flex flex-col items-center justify-center py-12 text-center gap-4"
                  >
                    <motion.div
                      initial={{ scale: 0 }}
                      animate={{ scale: 1 }}
                      transition={{ type: 'spring', stiffness: 300, delay: 0.1 }}
                      className="w-16 h-16 rounded-full bg-emerald-900/40 border border-emerald-700/40 flex items-center justify-center"
                    >
                      <CheckCircleIcon className="w-8 h-8 text-accent" />
                    </motion.div>
                    <h3 className="text-text-primary font-bold text-xl">Message Sent!</h3>
                    <p className="text-text-secondary text-sm max-w-xs">
                      Thanks for reaching out. I&apos;ll get back to you within 24 hours.
                    </p>
                    <motion.button
                      onClick={handleReset}
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                      className="mt-2 px-5 py-2.5 rounded-lg bg-accent/10 border border-accent/20 text-accent text-sm font-medium hover:bg-accent/20 transition-colors"
                    >
                      Send Another Message
                    </motion.button>
                  </motion.div>
                ) : formState === 'error' ? (
                  <motion.div
                    key="error"
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.9 }}
                    className="flex flex-col items-center justify-center py-12 text-center gap-4"
                  >
                    <div className="w-16 h-16 rounded-full bg-red-900/40 border border-red-700/40 flex items-center justify-center">
                      <ExclamationCircleIcon className="w-8 h-8 text-red-400" />
                    </div>
                    <h3 className="text-text-primary font-bold text-xl">Something went wrong</h3>
                    <p className="text-text-secondary text-sm max-w-xs">
                      Please try again or reach out directly at{' '}
                      <a href={`mailto:${personalInfo.email}`} className="text-accent hover:underline">
                        {personalInfo.email}
                      </a>
                    </p>
                    <motion.button
                      onClick={handleReset}
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                      className="mt-2 px-5 py-2.5 rounded-lg bg-card border border-border text-text-secondary text-sm font-medium hover:text-text-primary transition-colors"
                    >
                      Try Again
                    </motion.button>
                  </motion.div>
                ) : (
                  <motion.form
                    key="form"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    onSubmit={handleSubmit}
                    noValidate
                    className="space-y-5"
                  >
                    {/* Name + Email row */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                      <div>
                        <label htmlFor="name" className="block text-text-secondary text-xs font-medium mb-1.5">
                          Full Name <span className="text-accent">*</span>
                        </label>
                        <input
                          id="name"
                          name="name"
                          type="text"
                          value={formData.name}
                          onChange={handleChange}
                          placeholder="Your name"
                          className={cn(inputClasses, errors.name && 'border-red-500/60 focus:border-red-500')}
                          disabled={formState === 'sending'}
                        />
                        {errors.name && (
                          <p className="mt-1 text-red-400 text-xs">{errors.name}</p>
                        )}
                      </div>
                      <div>
                        <label htmlFor="email" className="block text-text-secondary text-xs font-medium mb-1.5">
                          Email Address <span className="text-accent">*</span>
                        </label>
                        <input
                          id="email"
                          name="email"
                          type="email"
                          value={formData.email}
                          onChange={handleChange}
                          placeholder="your@email.com"
                          className={cn(inputClasses, errors.email && 'border-red-500/60 focus:border-red-500')}
                          disabled={formState === 'sending'}
                        />
                        {errors.email && (
                          <p className="mt-1 text-red-400 text-xs">{errors.email}</p>
                        )}
                      </div>
                    </div>

                    {/* Subject */}
                    <div>
                      <label htmlFor="subject" className="block text-text-secondary text-xs font-medium mb-1.5">
                        Subject <span className="text-accent">*</span>
                      </label>
                      <input
                        id="subject"
                        name="subject"
                        type="text"
                        value={formData.subject}
                        onChange={handleChange}
                        placeholder="What's this about?"
                        className={cn(inputClasses, errors.subject && 'border-red-500/60 focus:border-red-500')}
                        disabled={formState === 'sending'}
                      />
                      {errors.subject && (
                        <p className="mt-1 text-red-400 text-xs">{errors.subject}</p>
                      )}
                    </div>

                    {/* Message */}
                    <div>
                      <label htmlFor="message" className="block text-text-secondary text-xs font-medium mb-1.5">
                        Message <span className="text-accent">*</span>
                      </label>
                      <textarea
                        id="message"
                        name="message"
                        rows={5}
                        value={formData.message}
                        onChange={handleChange}
                        placeholder="Tell me about your project, opportunity, or just say hello..."
                        className={cn(inputClasses, 'resize-none', errors.message && 'border-red-500/60 focus:border-red-500')}
                        disabled={formState === 'sending'}
                      />
                      <div className="flex items-center justify-between mt-1">
                        {errors.message ? (
                          <p className="text-red-400 text-xs">{errors.message}</p>
                        ) : (
                          <span />
                        )}
                        <p className="text-text-muted text-xs font-mono ml-auto">
                          {formData.message.length} chars
                        </p>
                      </div>
                    </div>

                    {/* Submit */}
                    <motion.button
                      type="submit"
                      disabled={formState === 'sending'}
                      whileHover={{ scale: formState === 'sending' ? 1 : 1.02 }}
                      whileTap={{ scale: formState === 'sending' ? 1 : 0.98 }}
                      className={cn(
                        'w-full flex items-center justify-center gap-3 px-6 py-3.5 rounded-xl font-semibold text-sm transition-all duration-200',
                        formState === 'sending'
                          ? 'bg-accent/50 text-background/70 cursor-not-allowed'
                          : 'bg-accent text-background hover:bg-accent-hover shadow-glow hover:shadow-glow-lg'
                      )}
                    >
                      {formState === 'sending' ? (
                        <>
                          <motion.div
                            animate={{ rotate: 360 }}
                            transition={{ duration: 1, repeat: Infinity, ease: 'linear' }}
                            className="w-4 h-4 border-2 border-background/30 border-t-background rounded-full"
                          />
                          Sending Message...
                        </>
                      ) : (
                        <>
                          <PaperAirplaneIcon className="w-4 h-4" />
                          Send Message
                        </>
                      )}
                    </motion.button>

                    <p className="text-text-muted text-xs text-center font-mono">
                      {'//'} I typically respond within 24 hours
                    </p>
                  </motion.form>
                )}
              </AnimatePresence>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
