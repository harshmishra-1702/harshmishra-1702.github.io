'use client'

import { motion, useInView } from 'framer-motion'
import { useRef } from 'react'
import { Github, ExternalLink, Trophy, Cpu, Globe, ArrowUpRight } from 'lucide-react'

interface Project {
  title: string
  type: string
  highlight: string
  description: string
  engineeringNote?: string
  tags: string[]
  github: string
  liveUrl?: string
  badge?: { text: string; variant: 'accent' | 'success' | 'warning'; icon?: 'trophy' | 'globe' | 'cpu' }
  featured?: boolean
}

const featuredProjects: Project[] = [
  {
    title: 'Autonomous Coding Agent',
    type: 'Solo · AI Systems & Sandboxed Execution',
    highlight: 'Docker sandboxing · LangGraph ReAct',
    description:
      'An autonomous coding agent that takes plain-English software tasks, edits files, executes code inside isolated Docker containers, reads failures, and iterates until the task passes.',
    engineeringNote:
      'Built on a LangGraph StateGraph ReAct loop with network-disabled containers (dropped Linux capabilities, memory/CPU/PID limits), 6 file/shell tools, output compaction, retry backoff with Groq-to-Gemini failover, and loop detection. Evaluated at 30/30 on a 10-task suite (3 runs/task) and 14/15 on 5 held-out tasks.',
    tags: ['Python', 'LangGraph', 'Docker', 'Groq', 'Google Gemini', 'pytest', 'httpx'],
    github: 'https://github.com/harshmishra-1702/autonomous-coding-agent',
    badge: { text: 'Flagship', variant: 'accent', icon: 'cpu' },
    featured: true,
  },
  {
    title: 'AutoMed — Multi-Agent Clinical Triage System',
    type: 'Solo · Multi-Agent Orchestration',
    highlight: 'State-machine coordination · AG2',
    description:
      'A multi-agent orchestration system built with AG2 (AutoGen) and FastAPI where four specialized agents coordinate to structure symptoms, flag warning signs, check medication safety, and retrieve medical literature — designed as an educational triage prototype, not a diagnosis product.',
    engineeringNote:
      'Uses a custom speaker-selection state machine instead of free-form LLM routing, multi-model Groq tiers, live OpenFDA (with Indian brand-to-generic resolution) and PubMed lookups, plus inspectable streaming agent traces.',
    tags: ['Python', 'AG2 (AutoGen)', 'FastAPI', 'Groq', 'OpenFDA API', 'PubMed API', 'JavaScript'],
    github: 'https://github.com/harshmishra-1702/AutoMed-Multi-Agent-Clinical-Triage-System',
    liveUrl: 'https://automed-multi-agent-clinical-triage.onrender.com/',
    badge: { text: 'Live Demo', variant: 'success', icon: 'globe' },
    featured: true,
  },
  {
    title: 'Krishi Setu',
    type: 'Team of 6 · SIH Internal College Round',
    highlight: 'Offline-first architecture · HFVRP routing',
    description:
      'An offline-first mobile and web logistics app for rural commercial drivers managing B2B multi-stop farm-gate milk runs to mandis and bulk buyers.',
    engineeringNote:
      'Combines SQLite offline caching with an auto-sync queue, HFVRP multi-stop routing on OpenStreetMap, QR chain-of-custody scanning, 100m Haversine geofence + OTP handover verification, ton-km cost splitting, and 6-language voice guidance.',
    tags: ['Flutter', 'Dart', 'Riverpod', 'SQLite', 'OpenStreetMap', 'FastAPI', 'flutter_tts'],
    github: 'https://github.com/harshmishra-1702/Krishi_Setu',
    badge: { text: 'SIH Winner', variant: 'success', icon: 'trophy' },
    featured: true,
  },
  {
    title: 'CloudConfigOps',
    type: 'Team of 2 · Configuration & Compliance Platform',
    highlight: 'Drift detection · Mercurial SCM',
    description:
      'A full-stack configuration management and compliance platform that routes infrastructure file edits through role-based approval workflows, baseline snapshots, and version-controlled history.',
    engineeringNote:
      'Built with FastAPI, async SQLAlchemy, PostgreSQL, and React/TypeScript over Mercurial (hg) SCM — with JWT RBAC, SHA-256 baseline hashing, S3/DynamoDB storage via Boto3, and an AWS Lambda drift-detector script (designed for EventBridge scheduling) that audits EC2 files over SSH.',
    tags: ['FastAPI', 'React', 'TypeScript', 'PostgreSQL', 'Mercurial', 'AWS S3', 'DynamoDB', 'AWS Lambda'],
    github: 'https://github.com/harshmishra-1702/CloudConfigOps',
    featured: true,
  },
  {
    title: 'QuickDrop',
    type: 'Solo · Real-Time Networking & File Transfer',
    highlight: 'Real-time WebSockets · WebRTC',
    description:
      'A cross-device file-sharing and messaging app with a unified chat interface that automatically switches between peer-to-peer WebRTC (Cloud P2P) and local HTTP/WebSocket streaming (Local Turbo).',
    engineeringNote:
      'Pairs devices via QR code or 5-digit room code (including terminal ASCII QR on LAN). In local mode, a FastAPI server streams chunked 1 MB file uploads/downloads and broadcasts real-time updates to connected clients over WebSockets.',
    tags: ['Python', 'FastAPI', 'WebSockets', 'PeerJS', 'WebRTC', 'aiofiles', 'QRCode.js'],
    github: 'https://github.com/harshmishra-1702/quickdrop',
    liveUrl: 'https://quickdrop.harshmishra170206.workers.dev/',
    badge: { text: 'Live Demo', variant: 'success', icon: 'globe' },
    featured: true,
  },
]

const additionalProjects: Project[] = [
  {
    title: 'VoiceOps',
    type: 'Team Project · Main AI Orchestrator · IIT Kharagpur DataForge × Pathway × Rime',
    highlight: 'Turn fencing · Full-duplex WebRTC',
    description:
      'Main AI Orchestrator for a voice-native SRE copilot: built the backend data flow for real-time voice, ChromaDB runbook RAG, and tool calling, plus Turn Fencing (monotonic turn IDs, async cancellation) to block stale or overlapping replies.',
    tags: ['LiveKit WebRTC', 'Deepgram STT', 'Rime TTS', 'ChromaDB', 'FastAPI', 'Groq', 'Python'],
    github: 'https://github.com/harshmishra-1702/Voice_Agentic_RAG',
  },
  {
    title: 'DocuMind AI',
    type: 'Solo · Full-Stack RAG Engine',
    highlight: 'Multi-PDF ingestion · Source attribution',
    description:
      'Multi-document RAG web app supporting PDF uploads, stateful document management in an active context panel, and attributed Q&A via Google Gemini.',
    tags: ['FastAPI', 'React', 'Vite', 'Tailwind CSS', 'Google Gemini', 'PyPDF'],
    github: 'https://github.com/harshmishra-1702/DocuMind',
  },
  {
    title: 'YT RAG Bot',
    type: 'Solo · Semantic Search & Q&A',
    highlight: 'Retrieval-Augmented Generation',
    description:
      'Transcribes YouTube audio via AssemblyAI, chunks and embeds transcripts into FAISS with all-MiniLM-L6-v2, and answers questions with Groq-hosted Llama 3.1.',
    tags: ['Streamlit', 'LangChain LCEL', 'FAISS', 'HuggingFace', 'Groq', 'AssemblyAI', 'yt-dlp'],
    github: 'https://github.com/harshmishra-1702/YT_RAG_BOT',
  },
  {
    title: 'TubeMind AI',
    type: 'Solo · Autonomous Agent',
    highlight: 'Multi-step tool calling',
    description:
      'Intent-driven YouTube intelligence agent using LangChain to search videos, extract timestamped transcripts, retrieve metadata analytics, and download thumbnails.',
    tags: ['FastAPI', 'LangChain', 'OpenRouter', 'yt-dlp', 'youtube-transcript-api', 'Python'],
    github: 'https://github.com/harshmishra-1702/tube-mind-ai',
  },
  {
    title: 'Nutrition AI',
    type: 'Solo · Multimodal Vision App',
    highlight: 'Vision-LLM analysis',
    description:
      'Web app analyzing uploaded meal photos with Groq Llama 4 Scout to produce calorie estimates, macronutrient breakdowns, and conversational dietary feedback.',
    tags: ['Flask', 'Groq SDK', 'Llama 4 Scout', 'Python', 'HTML/CSS/JS'],
    github: 'https://github.com/harshmishra-1702/Nutrition_AI',
  },
  {
    title: 'LOGIQ — Railway Triage',
    type: 'Solo · NLP Routing Web App',
    highlight: 'Entity extraction · Triage',
    description:
      'Passenger support routing prototype for Indian Railways that categorizes complaints and extracts structured details such as PNR numbers using Groq.',
    tags: ['Flask', 'Groq API', 'Python', 'JavaScript'],
    github: 'https://github.com/harshmishra-1702/LOGIQ_Railway_Triage',
  },
  {
    title: 'AI Storyteller Studio',
    type: 'Solo · Multimodal GenAI',
    highlight: 'Neural TTS + image synthesis',
    description:
      'Generates stories from topic prompts with Llama 3.3-70B on Groq, paired with edge-tts neural narration and Pollinations AI companion artwork.',
    tags: ['Streamlit', 'Groq', 'Llama 3.3-70B', 'edge-tts', 'Pollinations AI'],
    github: 'https://github.com/harshmishra-1702/Storyteller_bot',
  },
  {
    title: 'Multimodal AI Image Captioning',
    type: 'Solo · Vision-Language',
    highlight: 'BLIP inference UI',
    description:
      'Gradio interface wrapping Salesforce’s BLIP vision-language model via HuggingFace Transformers and PyTorch to caption uploaded images.',
    tags: ['Python', 'Gradio', 'PyTorch', 'HuggingFace', 'BLIP'],
    github: 'https://github.com/harshmishra-1702/gradio-image-captioning',
  },
]

function BadgeIcon({ icon }: { icon?: 'trophy' | 'globe' | 'cpu' }) {
  if (icon === 'trophy') return <Trophy size={10} />
  if (icon === 'globe') return <Globe size={10} />
  if (icon === 'cpu') return <Cpu size={10} />
  return null
}

function FeaturedCard({ project, index, spanFull = false }: { project: Project; index: number; spanFull?: boolean }) {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: '-60px' })

  return (
    <motion.article
      ref={ref}
      initial={{ opacity: 0, y: 28 }}
      animate={isInView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.55, delay: index * 0.07, ease: [0.16, 1, 0.3, 1] }}
      className={`card-base card-featured p-6 md:p-7 flex flex-col gap-4 group ${
        spanFull ? 'md:col-span-2' : ''
      }`}
    >
      {/* Top meta row */}
      <div className="flex items-start justify-between gap-4">
        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-2 flex-wrap mb-1.5">
            <h3 className="text-lg font-semibold text-foreground group-hover:text-accent-light transition-colors">
              {project.title}
            </h3>
            {project.badge && (
              <span className={`badge badge-${project.badge.variant}`}>
                <BadgeIcon icon={project.badge.icon} />
                {project.badge.text}
              </span>
            )}
          </div>
          <div className="flex items-center gap-2 flex-wrap text-[11px] font-mono">
            <span className="text-muted">{project.type}</span>
            <span className="text-subtle">·</span>
            <span className="text-accent-light/90">{project.highlight}</span>
          </div>
        </div>

        {/* Action links */}
        <div className="flex items-center gap-1.5 shrink-0">
          {project.liveUrl && (
            <a
              href={project.liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg text-[11px] font-mono text-success bg-success/10 border border-success/25 hover:bg-success/20 transition-all duration-200"
              aria-label={`Live demo of ${project.title}`}
            >
              Demo
              <ArrowUpRight size={12} />
            </a>
          )}
          <a
            href={project.github}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg text-[11px] font-mono text-muted hover:text-foreground bg-white/[0.03] hover:bg-white/[0.08] border border-border hover:border-border-hover transition-all duration-200"
            aria-label={`${project.title} on GitHub`}
          >
            <Github size={13} />
            <span className="hidden sm:inline">Code</span>
          </a>
        </div>
      </div>

      {/* Summary + Engineering contribution */}
      <div className={spanFull ? 'grid md:grid-cols-5 gap-4 items-start' : 'space-y-3 flex-1'}>
        <p className={`text-sm text-foreground/85 leading-relaxed ${spanFull ? 'md:col-span-2' : ''}`}>
          {project.description}
        </p>
        {project.engineeringNote && (
          <div
            className={`pl-3.5 border-l-2 border-accent/40 text-xs text-muted leading-relaxed ${
              spanFull ? 'md:col-span-3' : ''
            }`}
          >
            <span className="text-foreground/70 font-mono uppercase tracking-wider text-[10px] block mb-1">
              Engineering Focus
            </span>
            {project.engineeringNote}
          </div>
        )}
      </div>

      {/* Tech stack */}
      <div className="flex flex-wrap gap-1.5 pt-1 mt-auto">
        {project.tags.map((tag) => (
          <span key={tag} className="tag">
            {tag}
          </span>
        ))}
      </div>
    </motion.article>
  )
}

function AdditionalCard({ project, index }: { project: Project; index: number }) {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: '-40px' })

  return (
    <motion.article
      ref={ref}
      initial={{ opacity: 0, y: 20 }}
      animate={isInView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.45, delay: (index % 2) * 0.06, ease: [0.16, 1, 0.3, 1] }}
      className="card-base p-4 sm:p-5 flex flex-col gap-2.5 group h-full"
    >
      <div className="flex items-start justify-between gap-3">
        <div className="min-w-0">
          <h4 className="text-sm font-semibold text-foreground group-hover:text-accent-light transition-colors truncate">
            {project.title}
          </h4>
          <p className="text-[11px] font-mono text-muted/80 mt-0.5">
            {project.highlight}
          </p>
        </div>
        <a
          href={project.github}
          target="_blank"
          rel="noopener noreferrer"
          className="shrink-0 p-1.5 rounded-lg text-muted hover:text-foreground hover:bg-white/[0.08] border border-transparent hover:border-border transition-all duration-200"
          aria-label={`${project.title} on GitHub`}
        >
          <Github size={14} />
        </a>
      </div>

      <p className="text-xs text-muted leading-relaxed flex-1">
        {project.description}
      </p>

      <div className="flex flex-wrap gap-1.5 pt-1 mt-auto">
        {project.tags.slice(0, 4).map((tag) => (
          <span key={tag} className="tag text-[10px]">
            {tag}
          </span>
        ))}
        {project.tags.length > 4 && (
          <span className="tag text-[10px]">+{project.tags.length - 4}</span>
        )}
      </div>
    </motion.article>
  )
}

export default function ProjectsSection() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: '-80px' })

  return (
    <section id="projects" className="section-padding border-t border-border/40">
      <div className="container-width" ref={ref}>
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5 }}
          className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-12"
        >
          <div>
            <p className="section-label mb-3">Work</p>
            <h2 className="text-title font-bold text-foreground mb-2">
              Featured{' '}
              <span className="gradient-text">Systems & Projects</span>
            </h2>
            <p className="text-sm text-muted max-w-xl">
              Selected projects highlighting agent orchestration, sandboxing, offline-first
              mobile engineering, cloud configuration management, and real-time networking.
            </p>
          </div>
          <a
            href="https://github.com/harshmishra-1702"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2 text-sm text-muted hover:text-foreground transition-colors group shrink-0"
          >
            <Github size={15} />
            View all on GitHub
            <ExternalLink size={11} className="group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
          </a>
        </motion.div>

        {/* Featured tier: 1 flagship wide card + 2×2 grid */}
        <div className="grid md:grid-cols-2 gap-4 mb-14">
          {featuredProjects.map((project, i) => (
            <FeaturedCard
              key={project.title}
              project={project}
              index={i}
              spanFull={i === 0}
            />
          ))}
        </div>

        {/* Additional projects tier — visually compact & clearly secondary */}
        <div>
          <div className="flex items-center gap-3 mb-5">
            <h3 className="text-xs font-semibold uppercase tracking-widest text-muted font-mono">
              More Projects · RAG, Agents & Applied AI ({additionalProjects.length})
            </h3>
            <div className="flex-1 h-px bg-border" />
          </div>

          <div className="grid sm:grid-cols-2 gap-3">
            {additionalProjects.map((project, i) => (
              <AdditionalCard key={project.title} project={project} index={i} />
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
