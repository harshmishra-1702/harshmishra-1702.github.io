'use client'

import { motion, useInView } from 'framer-motion'
import { useRef } from 'react'

const skillGroups = [
  {
    label: 'Languages',
    skills: ['Python', 'C++', 'Java', 'TypeScript', 'JavaScript', 'SQL', 'Dart', 'HTML', 'CSS'],
    accent: '#a78bfa',
  },
  {
    label: 'Backend, APIs & Networking',
    skills: [
      'FastAPI',
      'Flask',
      'Uvicorn',
      'REST APIs',
      'WebSockets',
      'WebRTC',
      'LiveKit',
      'PeerJS',
      'SQLAlchemy',
      'Asyncpg',
      'Paramiko (SSH/SFTP)',
      'JWT Auth',
    ],
    accent: '#60a5fa',
  },
  {
    label: 'AI Agents, RAG & Retrieval',
    skills: [
      'LangGraph',
      'LangChain',
      'AG2 (AutoGen)',
      'CrewAI',
      'ReAct Framework',
      'Tool Calling',
      'Multi-Agent Orchestration',
      'Retrieval-Augmented Generation',
      'LlamaIndex',
      'ChromaDB',
      'FAISS',
      'Sentence-Transformers',
      'all-MiniLM-L6-v2',
      'Prompt Engineering',
      'LLM Evaluation',
      'RLHF',
      'Multimodal AI',
    ],
    accent: '#34d399',
  },
  {
    label: 'LLM, Voice & Multimodal APIs',
    skills: [
      'Groq',
      'Google Gemini',
      'OpenAI API',
      'OpenRouter',
      'Deepgram STT',
      'Rime TTS',
      'AssemblyAI',
      'edge-tts',
      'HuggingFace Transformers',
      'PyTorch',
    ],
    accent: '#f472b6',
  },
  {
    label: 'Frontend & Mobile',
    skills: [
      'React',
      'Vite',
      'Tailwind CSS',
      'Flutter',
      'Riverpod',
      'SQLite',
      'OpenStreetMap',
      'Streamlit',
      'Gradio',
    ],
    accent: '#fb923c',
  },
  {
    label: 'Cloud, Infrastructure & Tooling',
    skills: [
      'Docker',
      'AWS S3',
      'AWS DynamoDB',
      'AWS Lambda',
      'PostgreSQL',
      'Mercurial (SCM)',
      'Git',
      'GitHub',
      'pytest',
      'OpenFDA API',
      'PubMed E-utilities',
    ],
    accent: '#facc15',
  },
]

export default function SkillsSection() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: '-80px' })

  return (
    <section id="skills" className="section-padding border-t border-border/40">
      <div className="container-width" ref={ref}>
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5 }}
          className="mb-14"
        >
          <p className="section-label mb-3">Toolkit</p>
          <h2 className="text-title font-bold text-foreground">
            Skills &{' '}
            <span className="gradient-text">Technologies</span>
          </h2>
        </motion.div>

        <div className="space-y-10">
          {skillGroups.map((group, gi) => (
            <motion.div
              key={group.label}
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: gi * 0.07 }}
            >
              <div className="flex items-center gap-3 mb-4">
                <span
                  className="w-2 h-2 rounded-full shrink-0"
                  style={{ background: group.accent, boxShadow: `0 0 8px ${group.accent}60` }}
                />
                <h3 className="text-xs font-semibold uppercase tracking-widest text-muted font-mono">
                  {group.label}
                </h3>
                <div className="flex-1 h-px bg-border" />
              </div>
              <div className="flex flex-wrap gap-2">
                {group.skills.map((skill, si) => (
                  <motion.span
                    key={skill}
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={isInView ? { opacity: 1, scale: 1 } : {}}
                    transition={{ delay: gi * 0.07 + si * 0.03, duration: 0.3 }}
                    className="skill-tag"
                  >
                    {skill}
                  </motion.span>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
