'use client'

import { motion, useInView } from 'framer-motion'
import { useRef } from 'react'
import { Mail, Github, Linkedin, Code2, ArrowUpRight } from 'lucide-react'

const links = [
  {
    label: 'GitHub',
    href: 'https://github.com/harshmishra-1702',
    icon: Github,
    sub: 'harshmishra-1702',
  },
  {
    label: 'LinkedIn',
    href: 'https://www.linkedin.com/in/harshmishra1702/',
    icon: Linkedin,
    sub: 'harshmishra1702',
  },
  {
    label: 'LeetCode',
    href: 'https://leetcode.com/u/harsh_mishra17/',
    icon: Code2,
    sub: 'harsh_mishra17',
  },
  {
    label: 'Email',
    href: 'mailto:mishraharsh6306@gmail.com',
    icon: Mail,
    sub: 'mishraharsh6306@gmail.com',
  },
]

export default function ContactSection() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: '-80px' })

  return (
    <section id="contact" className="section-padding border-t border-border/40">
      <div className="container-width" ref={ref}>
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5 }}
          className="text-center mb-16 max-w-xl mx-auto"
        >
          <p className="section-label mb-4">Contact</p>
          <h2 className="text-title font-bold text-foreground mb-4">
            Let&apos;s{' '}
            <span className="gradient-text">Connect</span>
          </h2>
          <p className="text-sm text-muted leading-relaxed">
            Whether it&apos;s a project, opportunity, or a conversation about software engineering
            and AI systems — I&apos;m always happy to talk.
          </p>
        </motion.div>

        {/* Social links grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-3 max-w-4xl mx-auto mb-12">
          {links.map((link, i) => {
            const Icon = link.icon
            return (
              <motion.a
                key={link.label}
                href={link.href}
                target={link.href.startsWith('mailto') ? undefined : '_blank'}
                rel="noopener noreferrer"
                initial={{ opacity: 0, y: 20 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ delay: i * 0.1, duration: 0.5 }}
                className="card-base card-featured p-5 flex flex-col items-center gap-3 text-center group"
              >
                <div className="w-10 h-10 rounded-xl bg-accent/10 border border-accent/20 flex items-center justify-center group-hover:bg-accent/20 transition-colors">
                  <Icon size={18} className="text-accent-light" />
                </div>
                <div>
                  <div className="text-sm font-semibold text-foreground group-hover:text-accent-light transition-colors flex items-center justify-center gap-1">
                    {link.label}
                    <ArrowUpRight size={12} className="opacity-0 group-hover:opacity-100 transition-opacity" />
                  </div>
                  <div className="text-[11px] text-muted font-mono mt-0.5 break-all">
                    {link.sub}
                  </div>
                </div>
              </motion.a>
            )
          })}
        </div>

        {/* Primary CTA */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.45, duration: 0.5 }}
          className="flex justify-center"
        >
          <a
            href="mailto:mishraharsh6306@gmail.com"
            className="btn-primary text-base px-8 py-3.5"
          >
            <Mail size={16} />
            Send an Email
          </a>
        </motion.div>
      </div>
    </section>
  )
}
