# Harsh Mishra — Portfolio Website Content File
# This file contains all structured content for the portfolio website.
# Designed for use with a separate design/build prompt.

---

## 1. HERO SECTION

**Name:** Harsh Mishra

**Headline:** Software Engineering Student · GenAI & LLM Enthusiast

**Subheadline:**
Third-year Integrated M.Tech student at VIT University building real-world AI applications —
from RAG pipelines and voice agents to multimodal systems and hackathon projects.

**CTA Buttons:**
- Primary: "View My Work" → scrolls to Projects section
- Secondary: "Download Resume" → links to resume PDF

**Photo:** [profile photo — beach background, casual confident pose]
File: 1790019516651_image.png

---

## 2. ABOUT SECTION

**Short Bio:**
I'm a third-year Integrated M.Tech Software Engineering student at VIT University
(CGPA: 9.61), passionate about Generative AI and how large language models work
under the hood. I enjoy building AI-powered applications that solve real problems —
from intelligent document systems and voice agents to multimodal nutrition trackers
and rural logistics platforms.

I've had the opportunity to contribute to LLM improvement at DataAnnotation,
participate in national-level hackathons at IIT Kharagpur and NIT Delhi, and win
my college's internal Smart India Hackathon round. I'm always building something new.

**Quick Stats (display as cards):**
- 🎓 CGPA: 9.61
- 🏆 SIH Internal College Hackathon Winner
- 🛠️ 10 GitHub Projects
- 🌐 4 LLM Providers Used

---

## 3. SKILLS SECTION

Display as clean tag groups (no proficiency bars).

### Programming Languages
Python (Advanced) · C++ · Java · TypeScript · JavaScript · HTML · CSS · SQL · Dart

### Frameworks & Libraries
LangChain · LlamaIndex · FastAPI · Flask · Streamlit · Gradio · PyTorch · Flutter

### Vector Databases & Embeddings
FAISS · ChromaDB · Milvus

### LLM & AI Tools
Groq · Google Gemini · OpenAI API · HuggingFace Transformers · IBM watsonx.ai ·
Deepgram · Rime TTS · AssemblyAI · Llama 4 · Mixtral · OpenRouter

### AI/ML Concepts
Retrieval-Augmented Generation (RAG) · Agentic AI · ReAct Framework ·
Voice AI · Prompt Engineering · Vector Embeddings · Semantic Search ·
RLHF · Multimodal AI · Turn Fencing · Async Orchestration

### Tools & Platforms
Git · GitHub · VS Code · Figma · MS Office · LiveKit WebRTC

---

## 4. PROJECTS SECTION

Display as cards. Each card: Title, tags, description, role (if team), GitHub button.
All 10 repos listed — split into FEATURED (top 5) and OTHER PROJECTS (remaining 5).

---

### ⭐ FEATURED PROJECTS

---

### PROJECT 1 — FEATURED
**Title:** VoiceOps — Voice-Native SRE Incident Runbook Copilot
**Type:** Team Project · Hackathon (IIT Kharagpur DataForge × Pathway × Rime)
**My Role:** Main AI Orchestrator
**Tags:** FastAPI · LiveKit WebRTC · Deepgram STT · Rime TTS · ChromaDB · LangChain · Groq · Tavily · Python
**GitHub:** https://github.com/harshmishra-1702/Voice_Agentic_RAG

**Description:**
A full-duplex voice-native AI copilot for Site Reliability Engineers that listens
to incident descriptions and autonomously retrieves relevant runbooks, checks server
status, and searches live web context — all through natural conversation.

**My Contribution:**
- Engineered the complete RAG pipeline: ChromaDB vector store + all-MiniLM-L6-v2
  embeddings for runbook ingestion and semantic retrieval
- Designed the agentic tool layer: runbook retrieval, server health checks,
  live web search via Tavily, all bound to the LLM
- Built the Turn Fencing state machine — monotonic turn-id tracking with
  dual-point staleness checks and cancel-and-wait async task reaping,
  enabling real-time mid-utterance interruption with zero double-speaking

---

### PROJECT 2 — FEATURED
**Title:** DocuMind AI — Corporate Knowledge RAG Engine
**Type:** Solo Project
**Tags:** FastAPI · React (Vite) · Tailwind CSS · Google Gemini 2.5 Flash · PyPDF · Python
**GitHub:** https://github.com/harshmishra-1702/DocuMind

**Description:**
A full-stack intelligent document processing system where users upload multiple PDFs
and get AI-synthesized answers with source attribution — built with a proper
FastAPI backend and React/Vite frontend separation.

**Key Features:**
- Multi-PDF ingestion with stateful document management
- Dynamic upload/delete without server restarts
- Real-time active context panel showing all indexed documents
- Session-level conversation memory with Google Gemini 2.5 Flash

---

### PROJECT 3 — FEATURED
**Title:** Krishi Setu — Offline-First Rural Logistics Platform
**Type:** Team Project · SIH Internal College Hackathon Winner 🏆
**Tags:** Flutter · Dart · FastAPI · SQLite · OpenStreetMap · flutter_tts · Riverpod
**GitHub:** https://github.com/harshmishra-1702/Krishi_Setu

**Description:**
An offline-first mobile & web application for rural commercial drivers managing
B2B multi-stop milk-run logistics — connecting farm-gate pickups to mandis and
bulk buyers (Reliance Fresh, Blinkit) with smart routing, digital verification,
and fair cost-splitting.

**Key Features:**
- HFVRP multi-stop routing with interactive map (Leaflet/OpenStreetMap)
- QR-based digital chain of custody with geofenced drop-off verification
- Mathematical ton-km cost splitting engine with instant UPI payout
- 6-language regional voice guidance (Hindi, Marathi, Tamil, Telugu, Kannada, English)
- Full offline resilience with SQLite caching and auto-sync on reconnection

---

### PROJECT 4 — FEATURED
**Title:** YT RAG Bot — YouTube Q&A & Summarization Engine
**Type:** Solo Project
**Tags:** Streamlit · LangChain LCEL · FAISS · HuggingFace Embeddings · Groq · AssemblyAI · yt-dlp
**GitHub:** https://github.com/harshmishra-1702/YT_RAG_BOT

**Description:**
An end-to-end RAG pipeline that transcribes any YouTube video via AssemblyAI,
chunks and embeds the transcript, and enables semantic Q&A over the full video
content through a clean Streamlit split-panel dashboard.

**Key Features:**
- Automated audio extraction and speech-to-text via AssemblyAI
- Semantic chunking with LangChain's RecursiveCharacterTextSplitter
- Dense retrieval using HuggingFace all-MiniLM-L6-v2 + FAISS
- Groq-hosted Llama 3.1 for ultra-low latency inference

---

### PROJECT 5 — FEATURED
**Title:** Nutrition AI — AI-Powered Meal Nutrition Coach
**Type:** Solo Project
**Tags:** Flask · Groq SDK · Llama 4 Scout (Multimodal) · Python · HTML5 · CSS3 · JavaScript
**GitHub:** https://github.com/harshmishra-1702/Nutrition_AI

**Description:**
A multimodal vision AI web app where users upload a photo of their meal and receive
detailed calorie estimates, macronutrient breakdowns, and personalized dietary
feedback powered by Groq's Llama 4 Scout vision model.

**Key Features:**
- Dual analysis modes: Detailed Breakdown & Quick Calorie Check
- Session-level conversation memory for follow-up questions
- Python-Markdown rendered responses via a responsive Flask interface

---

### OTHER PROJECTS (display in a smaller secondary grid or collapsible section)

---

### PROJECT 6
**Title:** TubeMind AI — Autonomous YouTube Intelligence Agent
**Type:** Solo Project
**Tags:** FastAPI · LangChain Agent · OpenRouter (gpt-4o-mini) · yt-dlp · YouTube Transcript API · Python · HTML5/CSS3/JS
**GitHub:** https://github.com/harshmishra-1702/tube-mind-ai

**Description:**
An autonomous intent-driven YouTube intelligence agent using LangChain's ReAct
framework with multi-step tool calling — agent independently searches YouTube,
fetches transcripts, extracts video analytics, and generates structured summaries
through a dual-panel dark-mode dashboard.

---

### PROJECT 7
**Title:** AI Storyteller Studio — Multimodal Content Generation Bot
**Type:** Solo Project
**Tags:** Streamlit · Groq (Llama 3.3-70b) · edge-tts · Pollinations AI · Python
**GitHub:** https://github.com/harshmishra-1702/Storyteller_bot

**Description:**
A multimodal GenAI application that converts text prompts into fully realized
stories with synchronized AI-generated neural audio narration (edge-tts) and
companion artwork (Pollinations AI) powered by Groq's Llama 3.3-70b.

---

### PROJECT 8
**Title:** LOGIQ — Railway Triage Engine
**Type:** Solo Project
**Tags:** Flask · HTML · CSS · JavaScript · Groq API · Python · NLP
**GitHub:** https://github.com/harshmishra-1702/LOGIQ_Railway_Triage

**Description:**
A full-stack logistics web app that automates passenger support and streamlines
station-level management using Flask and Groq API for intelligent complaint
categorization and NLP-based entity extraction (PNR numbers, routes).

---

### PROJECT 9
**Title:** Multimodal AI Image Captioning
**Type:** Solo Project
**Tags:** Python · Gradio · HuggingFace Transformers · BLIP · PyTorch
**GitHub:** https://github.com/harshmishra-1702/gradio-image-captioning

**Description:**
A multimodal AI pipeline using Salesforce's BLIP vision-language model to
automatically generate descriptive captions for user-uploaded images, served
through a lightweight Gradio web interface for real-time inference.

---

### PROJECT 10
**Title:** Smart Joke Bot — API Integration Sandbox
**Type:** Solo Project
**Tags:** Python · Gradio · REST API · JSON · dotenv
**GitHub:** https://github.com/harshmishra-1702/Smart-Joke-Bot

**Description:**
A dynamic web application utilizing Python and Gradio for real-time REST API
polling and efficient JSON payload deserialization, with secure credential
management via os and dotenv modules.

---

## 5. EXPERIENCE SECTION

### AI Core Contributor & Data Trainer (Part-time)
**Company:** DataAnnotation
**Duration:** April 2026 – July 2026
**Type:** Remote · Part-time

**Responsibilities:**
- Conducted high-quality RLHF evaluation for LLMs in English and Hindi across
  30+ bilingual prompts, improving linguistic nuance and cultural accuracy
- Audited and optimized AI-generated code across 15+ complex coding projects
  in multiple programming languages, ensuring logical correctness and best practices
- Performed adversarial prompt engineering to evaluate model safety, factuality,
  and reasoning capabilities across 20+ diverse AI projects

---

## 6. EDUCATION SECTION

### VIT University, Tamil Nadu, India
**Degree:** Integrated M.Tech — Software Engineering
**Year:** Third Year (2024–2029 Expected)
**CGPA:** 9.61

### Army Public School, Kanpur, Uttar Pradesh
**Higher Secondary Certificate (12th):** 93.8% · 2022–2023
**Secondary School Certificate (10th):** 95.4% · 2020–2021

---

## 7. HACKATHONS & EVENTS SECTION

Display as timeline or card list.

| Event | Result | Project |
|---|---|---|
| SIH Internal College Hackathon | 🏆 Winner | Krishi Setu |
| NIT Delhi — Build with Bharat 2.0 | Screening Round | Mandi-Predict |
| IIT Kharagpur DataForge × Pathway × Rime | Submission Round | VoiceOps |
| AWS Bharat Build Bangalore | Workshop & Hackathon Participant | — |
| HackXpertise (Designathon) | Participant | — |
| Road Safety Hackathon | Participant | — |

---

## 8. CERTIFICATIONS SECTION

Display with badges/logos where available.

| Certificate | Issuer | Status |
|---|---|---|
| IBM RAG & Agentic AI Professional Certificate | Coursera / IBM | 🔄 In Progress (7/10) |
| Google AI Essentials | Coursera / Google | ✅ Completed |
| AWS Solutions Architecture Job Simulation | Forage | ✅ Completed |
| British Airways Data Science Job Simulation | Forage | ✅ Completed |
| J.P. Morgan Investment Banking Job Simulation | Forage | ✅ Completed |
| Wildlife Ecology | NPTEL | ✅ Completed |
| Education for Sustainable Development | NPTEL | ✅ Completed |

---

## 9. CONTACT SECTION

**Email:** mishraharsh6306@gmail.com
**LinkedIn:** https://www.linkedin.com/in/harshmishra1702/
**GitHub:** https://github.com/harshmishra-1702
**LeetCode:** https://leetcode.com/u/harsh_mishra17/

Display: Simple contact bar with icons + email button. No contact form.

**CTA Text:** "Let's connect — whether it's a project, opportunity, or just a chat about AI."

---

## 10. FOOTER

**Text:** Built by Harsh Mishra · 2026
**Links:** GitHub · LinkedIn · LeetCode

---

## DESIGN NOTES FOR BUILD MODEL
(Pass this section separately to the design/build model)

- Photo should appear in Hero section — circular or slightly rounded crop
- Projects split into two tiers:
  * Featured (5): VoiceOps, DocuMind, Krishi Setu, YT RAG Bot, Nutrition AI — large cards, 2-col grid
  * Other Projects (5): TubeMind, Storyteller, LOGIQ, Image Captioning, Joke Bot — smaller cards or collapsible section
- VoiceOps card: visually marked as top/featured project
- Krishi Setu card: show "🏆 SIH Internal College Hackathon Winner" badge
- Certifications: show IBM, Google, AWS logos where recognizable
- Hackathons: timeline layout preferred
- Mobile responsive required
- All GitHub links open in new tab
- he/him pronouns noted — can be displayed subtly in About section if desired

