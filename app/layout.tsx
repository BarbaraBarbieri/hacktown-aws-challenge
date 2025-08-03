import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'Hidrate-se',
  description: 'Mantenha-se hidratado com seu animal virtual',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="pt-BR">
      <body className="bg-white text-black font-poppins">{children}</body>
    </html>
  )
}