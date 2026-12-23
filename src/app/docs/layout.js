import { navigation } from 'contentlayer/generated'
import { DocsNavigation } from '@/components/docs-navigation'

export default function DocsLayout({ children }) {
  return (
    <div className="page pt-6 md:grid md:grid-cols-[190px_minmax(0,1fr)] md:gap-10">
      <aside className="hidden md:block">
        <nav
          aria-label="Documentation"
          data-scroll
          className="scrollbar-thin sticky top-[72px] max-h-[calc(100vh-72px)] overflow-y-auto py-2 pb-10"
        >
          <DocsNavigation sections={navigation.links} />
        </nav>
      </aside>

      {children}
    </div>
  )
}
