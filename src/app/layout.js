import '@/styles/globals.css'
import { GeistSans } from 'geist/font/sans'
import { GeistMono } from 'geist/font/mono'
import { Analytics } from '@vercel/analytics/react'
import { Header } from '@/components/header'
import { Footer } from '@/components/footer'

const description = 'Ghost is a small, object-oriented scripting language. Run it on its own, or embed it in a larger program.'

export const metadata = {
  metadataBase: new URL('https://ghostlang.org'),
  title: { default: 'Ghost, a small programming language', template: '%s · Ghost' },
  description,
  openGraph: { siteName: 'Ghost', type: 'website' },
  twitter: { card: 'summary_large_image' },
}

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={`${GeistSans.variable} ${GeistMono.variable}`}>
      <body className="flex min-h-screen flex-col overflow-x-clip">
        <a href="#content" className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:bg-paper focus:p-3">
          Skip to the content
        </a>
        <Header />
        <div id="content" className="flex-1">{children}</div>
        <Footer />
        <Analytics />
      </body>
    </html>
  )
}
