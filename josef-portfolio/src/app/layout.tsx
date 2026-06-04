import type { Metadata, Viewport } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'Josef S. Muronga — Full-Stack Developer & Automation Engineer',
  description:
    'Portfolio of Josef S. Muronga — Full-Stack Developer, Automation Engineer, and Systems Architect based in Windhoek, Namibia. Building performant applications, intelligent automation pipelines, and IT infrastructure solutions.',
  keywords: [
    'Josef Muronga',
    'Full-Stack Developer',
    'Automation Engineer',
    'Systems Architect',
    'Namibia',
    'Windhoek',
    'React',
    'Next.js',
    'Python',
    'TypeScript',
    'ByteTech Utilities',
    'UNAM',
  ],
  authors: [{ name: 'Josef S. Muronga' }],
  creator: 'Josef S. Muronga',
  openGraph: {
    type: 'website',
    locale: 'en_US',
    url: 'https://josefmuronga.dev',
    title: 'Josef S. Muronga — Full-Stack Developer & Automation Engineer',
    description:
      'Building performant full-stack applications, intelligent automation pipelines, and IT infrastructure solutions from Windhoek, Namibia.',
    siteName: 'Josef S. Muronga Portfolio',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Josef S. Muronga — Full-Stack Developer & Automation Engineer',
    description:
      'Building performant full-stack applications, intelligent automation pipelines, and IT infrastructure solutions from Windhoek, Namibia.',
    creator: '@josefmuronga',
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
}

export const viewport: Viewport = {
  themeColor: '#09090b',
  width: 'device-width',
  initialScale: 1,
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" className="scroll-smooth">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700;800;900&family=JetBrains+Mono:wght@300;400;500;600;700&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="bg-background text-text-primary font-sans antialiased overflow-x-hidden">
        {children}
      </body>
    </html>
  )
}
