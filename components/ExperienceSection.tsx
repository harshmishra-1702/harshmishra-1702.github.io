'use client'

import { motion, useInView } from 'framer-motion'
import { useRef } from 'react'
import { Briefcase } from 'lucide-react'

export default function ExperienceSection() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: '-80px' })

  return (
    <section id="experience" className="section-padding border-t border-border/40">
      <div className="container-width" ref={ref}>
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5 }}
          className="mb-14"
        >
          <p className="section-label mb-3">Experience</p>
          <h2 className="text-title font-bold text-foreground">
            Professional{' '}
            <span className="gradient-text">Background</span>
          </h2>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.15 }}
          className="relative pl-8"
        >
          {/* Timeline line */}
          <div className="absolute left-0 top-6 bottom-0 w-px bg-gradient-to-b from-accent via-accent/40 to-transparent" />
          {/* Timeline dot */}
          <div className="absolute left-0 top-6 -translate-x-1/2 w-3 h-3 rounded-full bg-accent glow-subtle" />

          <div className="card-base card-featured p-6 md:p-8">
            <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-3 mb-5">
              <div>
                <div className="flex items-center gap-2 mb-1">
                  <Briefcase size={15} className="text-accent-light" />
                  <h3 className="font-semibold text-foreground">
                    AI Core Contributor & Data Trainer
                  </h3>
                </div>
                <p className="text-accent-light font-medium text-sm">DataAnnotation</p>
              </div>
              <div className="flex flex-col items-start sm:items-end gap-1 shrink-0">
                <span className="badge badge-accent">Part-time · Remote</span>
                <span className="text-xs text-muted font-mono">Apr 2026 – Jul 2026</span>
              </div>
            </div>

            <ul className="space-y-3">
              {[
                'Conducted high-quality RLHF evaluation for LLMs in English and Hindi across 30+ bilingual prompts, improving linguistic nuance and cultural accuracy.',
                'Audited and optimized AI-generated code across 15+ complex coding projects in multiple programming languages, ensuring logical correctness and best practices.',
                'Performed adversarial prompt engineering to evaluate model safety, factuality, and reasoning capabilities across 20+ diverse AI projects.',
              ].map((point, i) => (
                <motion.li
                  key={i}
                  initial={{ opacity: 0, x: -12 }}
                  animate={isInView ? { opacity: 1, x: 0 } : {}}
                  transition={{ delay: 0.3 + i * 0.1, duration: 0.45 }}
                  className="flex items-start gap-3 text-sm text-muted"
                >
                  <span className="mt-1.5 w-1 h-1 rounded-full bg-accent/60 shrink-0" />
                  {point}
                </motion.li>
              ))}
            </ul>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
