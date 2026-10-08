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
  title: 'Harsh Mishra — Software Engineering Student & GenAI Enthusiast',
  description:
    'Third-year Integrated M.Tech student at VIT University building real-world AI applications — RAG pipelines, voice agents, multimodal systems.',
  authors: [{ name: 'Harsh Mishra' }],
  keywords: ['Harsh Mishra', 'GenAI', 'LangChain', 'RAG', 'VIT University', 'Portfolio', 'AI Developer'],
  openGraph: {
    title: 'Harsh Mishra — GenAI & LLM Enthusiast',
    description: 'Portfolio of Harsh Mishra — building AI-powered applications.',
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
