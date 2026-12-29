'use client'

import { motion } from 'framer-motion'
import { useInView } from 'framer-motion'
import { useRef } from 'react'
import { GraduationCap, Trophy, Github, Layers } from 'lucide-react'

const stats = [
  {
    icon: GraduationCap,
    value: '9.64',
    label: 'CGPA',
    sub: 'VIT University',
    color: 'text-violet-400',
  },
  {
    icon: Trophy,
    value: 'SIH',
    label: 'Hackathon Winner',
    sub: 'Internal College Round',
    color: 'text-yellow-400',
  },
  {
    icon: Github,
    value: '13',
    label: 'Projects',
    sub: 'Systems, AI & Full-Stack',
    color: 'text-blue-400',
  },
  {
    icon: Layers,
    value: '5',
    label: 'Featured Systems',
    sub: 'Agents, Cloud & Networking',
    color: 'text-emerald-400',
  },
]

const itemVariants = {
  hidden: { opacity: 0, y: 24 },
  show: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: { delay: i * 0.1, duration: 0.55, ease: [0.16, 1, 0.3, 1] },
  }),
}

export default function AboutSection() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: '-80px' })

  return (
    <section id="about" className="section-padding border-t border-border/40">
      <div className="container-width" ref={ref}>
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5 }}
          className="mb-14"
        >
          <p className="section-label mb-3">About</p>
          <h2 className="text-title font-bold text-foreground">
            Engineering software systems<br />
            <span className="gradient-text">built to run in practice.</span>
          </h2>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-16 items-start">
          {/* Bio */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.15 }}
          >
            <div className="space-y-4 text-sm text-muted leading-relaxed">
              <p>
                I&apos;m a third-year Integrated M.Tech Software Engineering student at{' '}
                <span className="text-foreground font-medium">VIT University</span>{' '}
                (CGPA: <span className="text-accent-light font-mono font-semibold">9.64</span>),
                focused on turning ideas into working software systems — from orchestration
                logic and backend APIs to clean, usable interfaces.
              </p>
              <p>
                Most of my engineering work sits at the intersection of{' '}
                <span className="text-foreground/90">multi-agent AI and RAG architectures</span>,{' '}
                <span className="text-foreground/90">backend engineering</span>, and{' '}
                <span className="text-foreground/90">real-time networked systems</span> — including
                Docker-sandboxed coding agents, state-machine-driven agent workflows,
                offline-first mobile logistics, and WebRTC/WebSocket file transfer.
              </p>
              <p>
                I&apos;ve contributed to LLM evaluation and code auditing at{' '}
                <span className="text-foreground font-medium">DataAnnotation</span>, participated
                in national-level hackathons at{' '}
                <span className="text-foreground font-medium">IIT Kharagpur</span> and{' '}
                <span className="text-foreground font-medium">NIT Delhi</span>, and won my
                college&apos;s internal Smart India Hackathon round as part of a team of six.
              </p>
              <p className="text-xs text-muted/60 font-mono mt-6">
                he/him &middot; VIT University, Tamil Nadu &middot; Languages: English &amp; Hindi (fluent), French (basic)
              </p>
            </div>
          </motion.div>

          {/* Stats grid */}
          <div className="grid grid-cols-2 gap-3">
            {stats.map((stat, i) => {
              const Icon = stat.icon
              return (
                <motion.div
                  key={stat.label}
                  custom={i}
                  variants={itemVariants}
                  initial="hidden"
                  animate={isInView ? 'show' : 'hidden'}
                  className="card-base card-featured p-5 group"
                >
                  <Icon
                    size={18}
                    className={`${stat.color} mb-3 opacity-80 group-hover:opacity-100 transition-opacity`}
                  />
                  <div className="text-2xl font-bold font-mono text-foreground mb-0.5">
                    {stat.value}
                  </div>
                  <div className="text-sm font-medium text-foreground/80 mb-0.5">
                    {stat.label}
                  </div>
                  <div className="text-xs text-muted">{stat.sub}</div>
                </motion.div>
              )
            })}
          </div>
        </div>
      </div>
    </section>
  )
}
