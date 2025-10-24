import type { Metadata } from 'next'
import { Inter } from 'next/font/google'
import './globals.css'

const inter = Inter({ subsets: ['latin'] })

export const metadata: Metadata = {
  title: 'AssayNova Solutions - Innovative Biotech Laboratory Services',
  description: 'AssayNova Solutions provides comprehensive laboratory services including assay design, development, validation, manufacturing, and QC processes for the biotech industry.',
  keywords: 'biotech, assay design, assay development, validation, manufacturing, QC processes, laboratory services',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body className={inter.className}>{children}</body>
    </html>
  )
}
