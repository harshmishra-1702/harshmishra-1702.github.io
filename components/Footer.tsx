'use client'

import { motion, useInView } from 'framer-motion'
import { useRef } from 'react'
import { Github, Linkedin, Code2 } from 'lucide-react'

export default function Footer() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true })

  return (
    <footer className="border-t border-border/40 py-8" ref={ref}>
      <div className="container-width">
        <motion.div
          initial={{ opacity: 0 }}
          animate={isInView ? { opacity: 1 } : {}}
          transition={{ duration: 0.6 }}
          className="flex flex-col sm:flex-row items-center justify-between gap-4"
        >
          {/* Left */}
          <div className="flex items-center gap-2">
            <span className="w-6 h-6 rounded bg-accent flex items-center justify-center text-white text-[10px] font-bold font-mono shrink-0">
              HM
            </span>
            <p className="text-xs text-muted font-mono">
              Built by{' '}
              <span className="text-foreground font-semibold">Harsh Mishra</span> · 2026
            </p>
          </div>

          {/* Right */}
          <div className="flex items-center gap-3">
            {[
              { href: 'https://github.com/harshmishra-1702', icon: Github, label: 'GitHub' },
              { href: 'https://www.linkedin.com/in/harshmishra1702/', icon: Linkedin, label: 'LinkedIn' },
              { href: 'https://leetcode.com/u/harsh_mishra17/', icon: Code2, label: 'LeetCode' },
            ].map(({ href, icon: Icon, label }) => (
              <a
                key={label}
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={label}
                className="p-1.5 text-muted hover:text-foreground transition-colors"
              >
                <Icon size={15} />
              </a>
            ))}
          </div>
        </motion.div>
      </div>
    </footer>
  )
}
