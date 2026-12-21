'use client'

import { motion } from 'framer-motion'
import Image from 'next/image'
import { ArrowDown, Github, Linkedin, Code2 } from 'lucide-react'
import AntigravityCanvas from './AntigravityCanvas'

const socials = [
  {
    href: 'https://github.com/harshmishra-1702',
    icon: Github,
    label: 'GitHub',
  },
  {
    href: 'https://www.linkedin.com/in/harshmishra1702/',
    icon: Linkedin,
    label: 'LinkedIn',
  },
  {
    href: 'https://leetcode.com/u/harsh_mishra17/',
    icon: Code2,
    label: 'LeetCode',
  },
]

const fadeUp = {
  hidden: { opacity: 0, y: 28 },
  show: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: { delay: i * 0.1, duration: 0.6, ease: [0.16, 1, 0.3, 1] },
  }),
}

export default function HeroSection() {
  return (
    <section
      id="hero"
      className="relative min-h-screen flex items-center overflow-hidden"
    >
      {/* Antigravity particle background */}
      <AntigravityCanvas />

      {/* Ambient glow */}
      <div className="absolute inset-0 pointer-events-none">
        <div
          className="absolute top-1/4 left-1/3 w-96 h-96 rounded-full opacity-10 blur-3xl"
          style={{ background: 'radial-gradient(circle, #7c3aed, transparent 70%)' }}
        />
        <div
          className="absolute bottom-1/4 right-1/4 w-64 h-64 rounded-full opacity-[0.08] blur-3xl"
          style={{ background: 'radial-gradient(circle, #4f46e5, transparent 70%)' }}
        />
      </div>

      {/* Subtle grid */}
      <div
        className="absolute inset-0 opacity-[0.03] pointer-events-none"
        style={{
          backgroundImage: `linear-gradient(rgba(255,255,255,0.1) 1px, transparent 1px),
            linear-gradient(90deg, rgba(255,255,255,0.1) 1px, transparent 1px)`,
          backgroundSize: '64px 64px',
        }}
      />

      <div className="container-width relative z-10 w-full pt-24 pb-20">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Left — text content */}
          <div className="order-2 lg:order-1">
            {/* Available badge */}
            <motion.div
              custom={0}
              variants={fadeUp}
              initial="hidden"
              animate="show"
              className="inline-flex items-center gap-2 mb-6"
            >
              <span className="badge badge-success">
                <span className="w-1.5 h-1.5 rounded-full bg-success animate-pulse-slow" />
                Open to Opportunities
              </span>
            </motion.div>

            {/* Name */}
            <motion.h1
              custom={1}
              variants={fadeUp}
              initial="hidden"
              animate="show"
              className="font-sans font-bold text-display text-foreground mb-4 leading-none"
            >
              Harsh{' '}
              <span className="gradient-text">Mishra</span>
            </motion.h1>

            {/* Role */}
            <motion.p
              custom={2}
              variants={fadeUp}
              initial="hidden"
              animate="show"
              className="text-lg font-medium text-muted mb-4 tracking-tight"
            >
              Software Engineering Student ·{' '}
              <span className="text-accent-light font-mono text-base">AI Systems & Full-Stack</span>
            </motion.p>

            {/* Sub */}
            <motion.p
              custom={3}
              variants={fadeUp}
              initial="hidden"
              animate="show"
              className="text-sm text-muted leading-relaxed max-w-md mb-8"
            >
              Integrated M.Tech student at VIT University building autonomous AI
              agents, RAG architectures, backend APIs, and real-time networked
              applications.
            </motion.p>

            {/* CTAs */}
            <motion.div
              custom={4}
              variants={fadeUp}
              initial="hidden"
              animate="show"
              className="flex flex-wrap items-center gap-3 mb-10"
            >
              <a href="#projects" className="btn-primary">
                View My Work
                <ArrowDown size={15} className="opacity-70" />
              </a>
              <a
                href="/Harsh_Mishra_Resume (1).pdf"
                target="_blank"
                rel="noopener noreferrer"
                className="btn-secondary"
              >
                Download Resume
              </a>
            </motion.div>

            {/* Socials */}
            <motion.div
              custom={5}
              variants={fadeUp}
              initial="hidden"
              animate="show"
              className="flex items-center gap-1"
            >
              {socials.map(({ href, icon: Icon, label }) => (
                <a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={label}
                  className="shrink-0 p-2 rounded-lg text-muted hover:text-foreground hover:bg-white/10 border border-transparent hover:border-border transition-all duration-200 group"
                >
                  <Icon size={18} className="group-hover:scale-110 transition-transform" />
                </a>
              ))}
              <span className="ml-3 text-xs text-muted/60 font-mono">
                mishraharsh6306@gmail.com
              </span>
            </motion.div>
          </div>

          {/* Right — profile photo */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9, x: 30 }}
            animate={{ opacity: 1, scale: 1, x: 0 }}
            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1], delay: 0.2 }}
            className="order-1 lg:order-2 flex justify-center lg:justify-end"
          >
            <div className="relative">
              {/* Outer glow ring */}
              <div className="absolute inset-0 rounded-full glow-purple opacity-50 scale-105 animate-pulse-slow" />

              {/* Ring decoration */}
              <div className="absolute inset-0 rounded-full border border-accent/30 scale-110" />
              <div className="absolute inset-0 rounded-full border border-accent/10 scale-125" />

              {/* Photo */}
              <div className="relative w-56 h-56 md:w-72 md:h-72 rounded-full overflow-hidden border-2 border-accent/40 bg-surface">
                <Image
                  src="/hero.jpg"
                  alt="Harsh Mishra"
                  fill
                  className="object-cover object-center"
                  priority
                />
                {/* Subtle overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-background/20 to-transparent" />
              </div>

              {/* Floating stat cards */}
              <motion.div
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.7, duration: 0.5 }}
                className="absolute -left-2 sm:-left-8 top-1/4 card-base px-3 py-2 text-center shadow-2xl"
              >
                <div className="text-lg font-bold text-accent-light font-mono">9.61</div>
                <div className="text-[10px] text-muted">CGPA</div>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.9, duration: 0.5 }}
                className="absolute -right-2 sm:-right-4 bottom-1/4 card-base px-3 py-2 text-center shadow-2xl"
              >
                <div className="text-lg font-bold text-accent-light font-mono">13</div>
                <div className="text-[10px] text-muted">Projects</div>
              </motion.div>
            </div>
          </motion.div>
        </div>

        {/* Scroll indicator */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.2, duration: 0.6 }}
          className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-muted"
        >
          <span className="text-[10px] font-mono uppercase tracking-widest opacity-50">scroll</span>
          <motion.div
            animate={{ y: [0, 6, 0] }}
            transition={{ repeat: Infinity, duration: 1.5, ease: 'easeInOut' }}
          >
            <ArrowDown size={14} className="opacity-40" />
          </motion.div>
        </motion.div>
      </div>
    </section>
  )
}
