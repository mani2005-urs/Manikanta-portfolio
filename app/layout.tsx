import { Analytics } from '@vercel/analytics/next'
import type { Metadata, Viewport } from 'next'
import { Inter } from 'next/font/google'
import './globals.css'

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-inter',
  display: 'swap',
})

const siteDescription =
  'Portfolio of Manikanta Suda, a Computer Science Engineering student and Software Engineer & AI/ML Developer from Hyderabad, India. Projects in machine learning, NLP, full-stack web apps and Java.'

export const metadata: Metadata = {
  title: 'Manikanta Suda | Software Engineer & AI/ML Developer',
  description: siteDescription,
  keywords: [
    'Manikanta Suda',
    'Software Engineer',
    'AI/ML Developer',
    'Machine Learning',
    'Portfolio',
    'Python',
    'Java',
    'React',
    'FastAPI',
  ],
  authors: [{ name: 'Manikanta Suda' }],
  generator: 'v0.app',
  openGraph: {
    title: 'Manikanta Suda | Software Engineer & AI/ML Developer',
    description: siteDescription,
    type: 'website',
    locale: 'en_US',
    siteName: 'Manikanta Suda',
  },
  twitter: {
    card: 'summary',
    title: 'Manikanta Suda | Software Engineer & AI/ML Developer',
    description: siteDescription,
  },
  icons: {
    icon: [
      {
        url: '/icon-light-32x32.png',
        media: '(prefers-color-scheme: light)',
      },
      {
        url: '/icon-dark-32x32.png',
        media: '(prefers-color-scheme: dark)',
      },
      {
        url: '/icon.svg',
        type: 'image/svg+xml',
      },
    ],
    apple: '/apple-icon.png',
  },
}

export const viewport: Viewport = {
  colorScheme: 'light',
  themeColor: '#f4f6f5',
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en" className={`${inter.variable} bg-background`}>
      <body className="font-sans antialiased">
        {children}
        {process.env.NODE_ENV === 'production' && <Analytics />}
      </body>
    </html>
  )
}
