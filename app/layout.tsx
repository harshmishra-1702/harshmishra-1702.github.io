import type { Metadata } from 'next'
import { Inter, JetBrains_Mono } from 'next/font/google'
import './globals.css'

const inter = Inter({
  variable: '--font-geist-sans',
  subsets: ['latin'],
  display: 'swap',
})

const jetbrainsMono = JetBrains_Mono({
  variable: '--font-geist-mono',
  subsets: ['latin'],
  display: 'swap',
})

export const metadata: Metadata = {
  title: 'Harsh Mishra — Software Engineering Student & AI Systems Builder',
  description:
    'Integrated M.Tech Software Engineering student at VIT University building AI agent systems, RAG pipelines, backend APIs, and real-time networked applications.',
  authors: [{ name: 'Harsh Mishra' }],
  keywords: [
    'Harsh Mishra',
    'Software Engineering',
    'AI Agents',
    'Multi-Agent Systems',
    'LangGraph',
    'RAG',
    'FastAPI',
    'VIT University',
    'Portfolio',
  ],
  openGraph: {
    title: 'Harsh Mishra — Software Engineering & AI Systems',
    description:
      'Portfolio of Harsh Mishra — building multi-agent AI systems, RAG pipelines, backend platforms, and real-time applications.',
    type: 'website',
  },
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en" className="scroll-smooth">
      <body
        className={`${inter.variable} ${jetbrainsMono.variable} antialiased bg-background text-foreground`}
      >
        {children}
      </body>
    </html>
  )
}
