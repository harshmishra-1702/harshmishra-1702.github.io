'use client'

import { motion, useInView } from 'framer-motion'
import { useRef } from 'react'
import { Trophy, Zap, Users } from 'lucide-react'

const hackathons = [
  {
    event: 'SIH Internal College Hackathon',
    result: 'Winner',
    project: 'Krishi Setu',
    description: 'Team of 6 · Offline-first rural logistics platform for B2B milk-run management',
    resultVariant: 'success' as const,
    icon: Trophy,
  },
  {
    event: 'IIT Kharagpur DataForge × Pathway × Rime',
    result: 'Submission Round',
    project: 'VoiceOps',
    description: 'Voice-native SRE incident runbook copilot with full-duplex audio AI',
    resultVariant: 'accent' as const,
    icon: Zap,
  },
  {
    event: 'NIT Delhi — Build with Bharat 2.0',
    result: 'Screening Round',
    project: 'Mandi-Predict',
    description: 'Agricultural market price prediction platform',
    resultVariant: 'accent' as const,
    icon: Zap,
  },
  {
    event: 'AWS Bharat Build Bangalore',
    result: 'Participant',
    project: 'Workshop & Hackathon',
    description: 'Hands-on AWS cloud architecture and hackathon participation',
    resultVariant: 'warning' as const,
    icon: Users,
  },
  {
    event: 'HackXpertise (Designathon)',
    result: 'Participant',
    project: '—',
    description: 'UI/UX and product design hackathon',
    resultVariant: 'warning' as const,
    icon: Users,
  },
  {
    event: 'Road Safety Hackathon',
    result: 'Participant',
    project: '—',
    description: 'Technology solutions for road safety improvement',
    resultVariant: 'warning' as const,
    icon: Users,
  },
]

export default function HackathonsSection() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: '-80px' })

  return (
    <section id="hackathons" className="section-padding border-t border-border/40">
      <div className="container-width" ref={ref}>
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5 }}
          className="mb-14"
        >
          <p className="section-label mb-3">Events</p>
          <h2 className="text-title font-bold text-foreground">
            Hackathons &{' '}
            <span className="gradient-text">Competitions</span>
          </h2>
        </motion.div>

        <div className="relative pl-8 space-y-3">
          {/* Vertical line */}
          <div className="absolute left-0 top-6 bottom-6 w-px bg-gradient-to-b from-accent via-accent/30 to-transparent" />

          {hackathons.map((h, i) => {
            const Icon = h.icon
            return (
              <motion.div
                key={i}
                initial={{ opacity: 0, x: -20 }}
                animate={isInView ? { opacity: 1, x: 0 } : {}}
                transition={{ delay: i * 0.09, duration: 0.5 }}
                className="relative"
              >
                {/* Dot */}
                <div
                  className={`absolute left-0 top-1/2 -translate-x-1/2 -translate-y-1/2 w-2.5 h-2.5 rounded-full ${
                    h.resultVariant === 'success'
                      ? 'bg-success glow-subtle'
                      : h.resultVariant === 'accent'
                      ? 'bg-accent'
                      : 'bg-border border border-subtle'
                  }`}
                />

                <div className="card-base p-4 md:p-5 flex flex-col sm:flex-row sm:items-center gap-4">
                  <div className="flex items-center gap-3 sm:w-1/12">
                    <Icon
                      size={16}
                      className={
                        h.resultVariant === 'success'
                          ? 'text-success'
                          : h.resultVariant === 'accent'
                          ? 'text-accent-light'
                          : 'text-muted'
                      }
                    />
                  </div>

                  <div className="flex-1 min-w-0">
                    <h3 className="text-sm font-semibold text-foreground mb-0.5 truncate">
                      {h.event}
                    </h3>
                    <p className="text-xs text-muted">{h.description}</p>
                  </div>

                  <div className="flex flex-col sm:items-end gap-1.5 shrink-0">
                    <span className={`badge badge-${h.resultVariant}`}>{h.result}</span>
                    {h.project !== '—' && (
                      <span className="text-xs text-muted font-mono">{h.project}</span>
                    )}
                  </div>
                </div>
              </motion.div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
