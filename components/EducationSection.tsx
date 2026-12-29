'use client'

import { motion, useInView } from 'framer-motion'
import { useRef } from 'react'
import { GraduationCap } from 'lucide-react'

const education = [
  {
    school: 'VIT University',
    location: 'Tamil Nadu, India',
    degree: 'Integrated M.Tech — Software Engineering',
    year: 'Jul 2024 – Jul 2029 (Expected)',
    detail: 'CGPA: 9.64',
    current: true,
  },
  {
    school: 'Army Public School, Kanpur',
    location: 'Uttar Pradesh, India',
    degree: 'Higher Secondary Certificate (12th)',
    year: '2022 – 2023',
    detail: '93.8%',
    current: false,
  },
  {
    school: 'Army Public School, Kanpur',
    location: 'Uttar Pradesh, India',
    degree: 'Secondary School Certificate (10th)',
    year: '2020 – 2021',
    detail: '95.4%',
    current: false,
  },
]

export default function EducationSection() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: '-80px' })

  return (
    <section id="education" className="section-padding border-t border-border/40">
      <div className="container-width" ref={ref}>
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5 }}
          className="mb-14"
        >
          <p className="section-label mb-3">Education</p>
          <h2 className="text-title font-bold text-foreground">
            Academic{' '}
            <span className="gradient-text">Background</span>
          </h2>
        </motion.div>

        <div className="relative pl-8 space-y-4">
          {/* Timeline line */}
          <div className="absolute left-0 top-6 bottom-6 w-px bg-gradient-to-b from-accent via-accent/30 to-transparent" />

          {education.map((edu, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: i * 0.12, duration: 0.5 }}
              className="relative"
            >
              {/* Timeline dot */}
              <div
                className={`absolute left-0 top-6 -translate-x-1/2 -translate-y-1/2 w-3 h-3 rounded-full ${
                  edu.current ? 'bg-accent glow-subtle' : 'bg-border border border-subtle'
                }`}
              />

              <div className={`card-base p-5 md:p-6 ${edu.current ? 'card-featured' : ''}`}>
                <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-2">
                  <div>
                    <div className="flex items-center gap-2 mb-0.5">
                      <GraduationCap size={14} className="text-accent-light opacity-70" />
                      <h3 className="font-semibold text-foreground text-sm">{edu.school}</h3>
                      {edu.current && (
                        <span className="badge badge-success text-[10px]">Current</span>
                      )}
                    </div>
                    <p className="text-sm text-muted mb-0.5">{edu.degree}</p>
                    <p className="text-xs text-muted/60 font-mono">{edu.location}</p>
                  </div>
                  <div className="flex flex-col items-start sm:items-end gap-1 shrink-0">
                    <span
                      className={`text-sm font-bold font-mono ${
                        edu.current ? 'text-accent-light' : 'text-foreground/80'
                      }`}
                    >
                      {edu.detail}
                    </span>
                    <span className="text-xs text-muted font-mono">{edu.year}</span>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
