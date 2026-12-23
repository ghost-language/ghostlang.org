import '@/styles/globals.css'
import { GeistSans } from 'geist/font/sans'
import { GeistMono } from 'geist/font/mono'
import { Analytics } from '@vercel/analytics/react'
import { navigation } from 'contentlayer/generated'
import { Header } from '@/components/header'
import { Sidebar } from '@/components/sidebar'
import { conformance } from '@/lib/rust-progress'
import { Footer } from '@/components/footer'

const description = 'Ghost is a small, object-oriented scripting language. Run it on its own, or embed it in a larger program.'

export const metadata = {
  metadataBase: new URL('https://ghostlang.org'),
  title: { default: 'Ghost, a small programming language', template: '%s · Ghost' },
  description,
  openGraph: { siteName: 'Ghost', type: 'website' },
  twitter: { card: 'summary_large_image' },
}

const shell = {
  sections: navigation.links,
  passing: conformance.reduce((sum, group) => sum + group.passing, 0),
  total: conformance.reduce((sum, group) => sum + group.total, 0),
}

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={`${GeistSans.variable} ${GeistMono.variable}`}>
      <body className="min-h-screen overflow-x-clip lg:flex">
        <a href="#content" className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:bg-paper focus:p-3">
          Skip to the content
        </a>
        <Header {...shell} />
        <Sidebar {...shell} />
        <div id="content" className="flex min-h-screen min-w-0 flex-1 flex-col">
          <div className="flex-1">{children}</div>
          <Footer />
        </div>
        <Analytics />
      </body>
    </html>
  )
}
