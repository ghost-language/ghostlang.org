import { navigation } from 'contentlayer/generated'
import { DocsNavigation } from '@/components/docs-navigation'

export default function DocsLayout({ children }) {
  return (
    <div className="md:flex">
      <aside className="sticky top-16 hidden h-[calc(100vh-64px)] w-[264px] shrink-0 md:block">
        <nav aria-label="Documentation" data-scroll className="scrollbar-thin h-full overflow-y-auto">
          <DocsNavigation sections={navigation.links} />
        </nav>
      </aside>

      <div className="min-w-0 flex-1">{children}</div>
    </div>
  )
}
