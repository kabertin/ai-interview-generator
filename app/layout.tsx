import './globals.css'
import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'AI Interview Prep',
  description: 'Generate interview questions with AI',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  )
}