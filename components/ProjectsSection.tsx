'use client'

import { motion, useInView } from 'framer-motion'
import { useRef, useState } from 'react'
import { Github, ExternalLink, ChevronDown } from 'lucide-react'

interface Project {
  title: string
  type: string
  tags: string[]
  description: string
  github: string
  badge?: { text: string; variant: 'accent' | 'success' | 'warning' }
  featured?: boolean
}

const featuredProjects: Project[] = [
  {
    title: 'VoiceOps',
    type: 'Hackathon · IIT Kharagpur DataForge × Pathway × Rime',
    tags: ['FastAPI', 'LiveKit WebRTC', 'Deepgram STT', 'Rime TTS', 'ChromaDB', 'LangChain', 'Groq', 'Tavily', 'Python'],
    description:
      'A full-duplex voice-native AI copilot for Site Reliability Engineers that listens to incident descriptions and autonomously retrieves relevant runbooks, checks server status, and searches live web context — all through natural conversation. Engineered the complete RAG pipeline with ChromaDB + all-MiniLM-L6-v2 and built a Turn Fencing state machine with monotonic turn-id tracking for real-time mid-utterance interruption with zero double-speaking.',
    github: 'https://github.com/harshmishra-1702/Voice_Agentic_RAG',
    badge: { text: '⭐ Top Project', variant: 'accent' },
    featured: true,
  },
  {
    title: 'DocuMind AI',
    type: 'Solo · Full-Stack RAG Engine',
    tags: ['FastAPI', 'React', 'Vite', 'Tailwind CSS', 'Google Gemini 2.5 Flash', 'PyPDF', 'Python'],
    description:
      'A full-stack intelligent document processing system where users upload multiple PDFs and get AI-synthesized answers with source attribution. Features multi-PDF ingestion with stateful document management, real-time active context panel showing all indexed documents, and session-level conversation memory with Google Gemini 2.5 Flash.',
    github: 'https://github.com/harshmishra-1702/DocuMind',
    featured: true,
  },
  {
    title: 'Krishi Setu',
    type: 'Team Project · SIH Internal Round',
    tags: ['Flutter', 'Dart', 'FastAPI', 'SQLite', 'OpenStreetMap', 'flutter_tts', 'Riverpod'],
    description:
      'An offline-first mobile & web application for rural commercial drivers managing B2B multi-stop milk-run logistics. Features HFVRP multi-stop routing with interactive map, QR-based digital chain of custody, mathematical ton-km cost splitting, and 6-language regional voice guidance. Full offline resilience with SQLite caching.',
    github: 'https://github.com/harshmishra-1702/Krishi_Setu',
    badge: { text: '🏆 SIH Winner', variant: 'success' },
    featured: true,
  },
  {
    title: 'YT RAG Bot',
    type: 'Solo · YouTube Q&A Engine',
    tags: ['Streamlit', 'LangChain LCEL', 'FAISS', 'HuggingFace', 'Groq', 'AssemblyAI', 'yt-dlp'],
    description:
      'An end-to-end RAG pipeline that transcribes any YouTube video via AssemblyAI, chunks and embeds the transcript, and enables semantic Q&A over the full video content. Dense retrieval using HuggingFace all-MiniLM-L6-v2 + FAISS with Groq-hosted Llama 3.1 for ultra-low latency inference.',
    github: 'https://github.com/harshmishra-1702/YT_RAG_BOT',
    featured: true,
  },
  {
    title: 'Nutrition AI',
    type: 'Solo · Multimodal Vision App',
    tags: ['Flask', 'Groq SDK', 'Llama 4 Scout', 'Python', 'HTML5', 'CSS3', 'JavaScript'],
    description:
      'A multimodal vision AI web app where users upload a photo of their meal and receive detailed calorie estimates, macronutrient breakdowns, and personalized dietary feedback powered by Groq\'s Llama 4 Scout vision model. Dual analysis modes with session-level conversation memory.',
    github: 'https://github.com/harshmishra-1702/Nutrition_AI',
    featured: true,
  },
]

const otherProjects: Project[] = [
  {
    title: 'Autonomous Coding Agent',
    type: 'Solo · AI Tooling',
    tags: ['Python', 'LLM', 'Agents', 'LangChain'],
    description:
      'An autonomous coding assistant capable of taking complex development tasks, executing code, running commands, and iterating based on results.',
    github: 'https://github.com/harshmishra-1702/autonomous-coding-agent',
  },
  {
    title: 'CloudConfigOps',
    type: 'Solo · DevOps',
    tags: ['Terraform', 'AWS', 'Docker', 'GitHub Actions'],
    description:
      'Infrastructure-as-code and CI/CD pipelines to streamline cloud deployments and maintain configuration consistency across environments.',
    github: 'https://github.com/harshmishra-1702/CloudConfigOps',
  },
  {
    title: 'TubeMind AI',
    type: 'Solo · Autonomous Agent',
    tags: ['FastAPI', 'LangChain Agent', 'OpenRouter', 'yt-dlp', 'Python'],
    description:
      'Autonomous intent-driven YouTube intelligence agent using LangChain\'s ReAct framework with multi-step tool calling — searches YouTube, fetches transcripts, extracts analytics.',
    github: 'https://github.com/harshmishra-1702/tube-mind-ai',
  },
  {
    title: 'AI Storyteller Studio',
    type: 'Solo · Multimodal GenAI',
    tags: ['Streamlit', 'Groq', 'Llama 3.3-70b', 'edge-tts', 'Pollinations AI'],
    description:
      'Converts text prompts into stories with synchronized AI-generated neural audio narration (edge-tts) and companion artwork (Pollinations AI).',
    github: 'https://github.com/harshmishra-1702/Storyteller_bot',
  },
  {
    title: 'LOGIQ — Railway Triage',
    type: 'Solo · NLP Web App',
    tags: ['Flask', 'Groq API', 'Python', 'NLP', 'JavaScript'],
    description:
      'Automates passenger support using intelligent complaint categorization and NLP-based entity extraction (PNR numbers, routes).',
    github: 'https://github.com/harshmishra-1702/LOGIQ_Railway_Triage',
  },
  {
    title: 'Multimodal AI Image Captioning',
    type: 'Solo · Vision-Language',
    tags: ['Python', 'Gradio', 'HuggingFace', 'BLIP', 'PyTorch'],
    description:
      "Salesforce's BLIP vision-language model generates descriptive captions for uploaded images through a Gradio web interface.",
    github: 'https://github.com/harshmishra-1702/gradio-image-captioning',
  },
  {
    title: 'Smart Joke Bot',
    type: 'Solo · API Integration',
    tags: ['Python', 'Gradio', 'REST API', 'JSON', 'dotenv'],
    description:
      'REST API polling with efficient JSON payload deserialization and secure credential management via dotenv modules.',
    github: 'https://github.com/harshmishra-1702/Smart-Joke-Bot',
  },
]

function ProjectCard({ project, index, isOther = false }: { project: Project; index: number; isOther?: boolean }) {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: '-60px' })

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 32 }}
      animate={isInView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.55, delay: index * 0.08, ease: [0.16, 1, 0.3, 1] }}
      className={`card-base ${project.featured ? 'card-featured' : ''} p-6 flex flex-col gap-4 group ${isOther ? 'h-full' : ''}`}
    >
      {/* Header */}
      <div className="flex items-start justify-between gap-3">
        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-2 flex-wrap mb-1">
            <h3 className={`font-semibold text-foreground group-hover:text-accent-light transition-colors ${isOther ? 'text-sm' : 'text-base'}`}>
              {project.title}
            </h3>
            {project.badge && (
              <span className={`badge badge-${project.badge.variant}`}>
                {project.badge.text}
              </span>
            )}
          </div>
          <p className="text-[11px] text-muted font-mono">{project.type}</p>
        </div>
        <a
          href={project.github}
          target="_blank"
          rel="noopener noreferrer"
          className="shrink-0 p-2 rounded-lg text-muted hover:text-foreground hover:bg-white/8 border border-transparent hover:border-border transition-all duration-200"
          aria-label={`${project.title} on GitHub`}
        >
          <Github size={15} />
        </a>
      </div>

      {/* Description */}
      <p className={`text-muted leading-relaxed flex-1 ${isOther ? 'text-xs' : 'text-sm'}`}>
        {project.description}
      </p>

      {/* Tags */}
      <div className="flex flex-wrap gap-1.5 mt-auto">
        {project.tags.slice(0, isOther ? 4 : project.tags.length).map((tag) => (
          <span key={tag} className="tag">
            {tag}
          </span>
        ))}
        {isOther && project.tags.length > 4 && (
          <span className="tag">+{project.tags.length - 4}</span>
        )}
      </div>
    </motion.div>
  )
}

export default function ProjectsSection() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: '-80px' })
  const [showOther, setShowOther] = useState(false)

  return (
    <section id="projects" className="section-padding border-t border-border/40">
      <div className="container-width" ref={ref}>
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5 }}
          className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-14"
        >
          <div>
            <p className="section-label mb-3">Work</p>
            <h2 className="text-title font-bold text-foreground">
              Featured{' '}
              <span className="gradient-text">Projects</span>
            </h2>
          </div>
          <a
            href="https://github.com/harshmishra-1702"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2 text-sm text-muted hover:text-foreground transition-colors group"
          >
            <Github size={15} />
            View all on GitHub
            <ExternalLink size={11} className="group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
          </a>
        </motion.div>

        {/* Featured 2-col grid */}
        <div className="grid md:grid-cols-2 gap-4 mb-12">
          {featuredProjects.map((project, i) => (
            <ProjectCard key={project.title} project={project} index={i} />
          ))}
        </div>

        {/* Other projects toggle */}
        <div>
          <button
            onClick={() => setShowOther(!showOther)}
            className="w-full flex items-center justify-center gap-2 py-3 px-4 rounded-xl border border-border text-sm text-muted hover:text-foreground hover:border-border-hover transition-all duration-200 group"
          >
            <span>{showOther ? 'Hide' : 'Show'} other projects ({otherProjects.length})</span>
            <ChevronDown
              size={15}
              className={`transition-transform duration-300 ${showOther ? 'rotate-180' : ''}`}
            />
          </button>

          <motion.div
            initial={false}
            animate={{ height: showOther ? 'auto' : 0, opacity: showOther ? 1 : 0 }}
            transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
            className="overflow-hidden"
          >
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-3 mt-4">
              {otherProjects.map((project, i) => (
                <ProjectCard key={project.title} project={project} index={i} isOther />
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
