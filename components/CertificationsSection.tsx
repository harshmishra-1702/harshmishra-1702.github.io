'use client'

import { motion, useInView } from 'framer-motion'
import { useRef } from 'react'
import { CheckCircle, Clock, Award } from 'lucide-react'

const certifications = [
  {
    name: 'IBM RAG & Agentic AI Professional Certificate',
    issuer: 'Coursera / IBM',
    status: 'in-progress' as const,
    progress: '8/10 courses completed',
    badge: 'IBM',
  },
  {
    name: 'Google AI Essentials',
    issuer: 'Coursera / Google',
    status: 'completed' as const,
    badge: 'G',
  },
  {
    name: 'AWS Solutions Architecture Job Simulation',
    issuer: 'Forage',
    status: 'completed' as const,
    badge: 'AWS',
  },
  {
    name: 'British Airways Data Science Job Simulation',
    issuer: 'Forage',
    status: 'completed' as const,
    badge: 'BA',
  },
  {
    name: 'J.P. Morgan Investment Banking Job Simulation',
    issuer: 'Forage',
    status: 'completed' as const,
    badge: 'JPM',
  },
  {
    name: 'Wildlife Ecology',
    issuer: 'NPTEL',
    status: 'completed' as const,
    badge: 'NP',
  },
  {
    name: 'Education for Sustainable Development',
    issuer: 'NPTEL',
    status: 'completed' as const,
    badge: 'NP',
  },
]

export default function CertificationsSection() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: '-80px' })

  return (
    <section id="certifications" className="section-padding border-t border-border/40">
      <div className="container-width" ref={ref}>
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5 }}
          className="mb-14"
        >
          <p className="section-label mb-3">Learning</p>
          <h2 className="text-title font-bold text-foreground">
            Certifications &{' '}
            <span className="gradient-text">Courses</span>
          </h2>
        </motion.div>

        <div className="grid sm:grid-cols-2 gap-3">
          {certifications.map((cert, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: i * 0.07, duration: 0.5 }}
              className={`card-base p-4 flex items-start gap-4 ${
                cert.status === 'in-progress' ? 'card-featured' : ''
              }`}
            >
              {/* Issuer mark */}
              <div className="w-9 h-9 rounded-lg bg-accent/10 border border-accent/20 flex items-center justify-center shrink-0 mt-0.5">
                {cert.status === 'in-progress' ? (
                  <Award size={15} className="text-accent-light" />
                ) : (
                  <span className="text-[10px] font-mono font-semibold text-accent-light">
                    {cert.badge}
                  </span>
                )}
              </div>

              <div className="flex-1 min-w-0">
                <h3 className="text-sm font-semibold text-foreground leading-snug mb-1">
                  {cert.name}
                </h3>
                <p className="text-xs text-muted mb-2">{cert.issuer}</p>

                {cert.status === 'completed' ? (
                  <span className="inline-flex items-center gap-1 text-[11px] text-success">
                    <CheckCircle size={11} />
                    Completed
                  </span>
                ) : (
                  <div className="space-y-1.5">
                    <div className="inline-flex items-center gap-1 text-[11px] text-warning">
                      <Clock size={11} />
                      In Progress · {cert.progress}
                    </div>
                    <div className="w-full h-1 bg-border rounded-full overflow-hidden">
                      <motion.div
                        initial={{ width: 0 }}
                        animate={isInView ? { width: '80%' } : {}}
                        transition={{ delay: 0.5, duration: 0.8, ease: 'easeOut' }}
                        className="h-full bg-gradient-to-r from-accent to-accent-light rounded-full"
                      />
                    </div>
                  </div>
                )}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
