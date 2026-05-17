import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'Prompt Token Waste Finder — Find Expensive Tokens in Your AI Prompts',
  description: 'Analyze AI prompts to identify high-cost tokens and get cheaper alternatives without losing meaning. Built for AI product teams and developers.'
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <script defer src="https://umami.microtool.dev/script.js" data-website-id="0f3b7217-3183-4483-afd2-af24aa5f90b8"></script>
      </head>
      <body className="bg-[#0d1117] text-[#c9d1d9] min-h-screen">{children}</body>
    </html>
  )
}
