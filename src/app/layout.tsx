import type { Metadata } from 'next'
import { AuthProvider } from '@/components/auth/AuthProvider'
import './globals.css'

export const metadata: Metadata = {
  title: 'MídiaLab — Jogos de Multimídia e Desenvolvimento',
  description:
    'Plataforma de jogos práticos para o curso técnico em Multimídia: design visual, cor, interface e desenvolvimento.',
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="pt-BR" suppressHydrationWarning>
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin="anonymous"
        />
        <link
          href="https://fonts.googleapis.com/css2?family=Bricolage+Grotesque:opsz,wght@12..96,500;12..96,600;12..96,700&family=Inter:wght@400;500;600;700&family=JetBrains+Mono:wght@400;500;600&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="bg-[#F7F6F2] text-[#141413] antialiased transition-colors duration-200 dark:bg-[#111110] dark:text-[#F4F3EE]">
        <AuthProvider>{children}</AuthProvider>
      </body>
    </html>
  )
}
