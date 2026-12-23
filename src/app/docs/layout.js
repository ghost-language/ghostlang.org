import { navigation } from 'contentlayer/generated'
import { DocsNavigation } from '@/components/docs-navigation'

export default function DocsLayout({ children }) {
  return (
    <div className="md:flex">
      <aside className="island sticky top-[72px] m-2 mr-0 hidden h-[calc(100vh-80px)] w-[244px] shrink-0 md:block">
        <nav aria-label="Documentation" data-scroll className="scrollbar-thin h-full overflow-y-auto p-2">
          <DocsNavigation sections={navigation.links} />
        </nav>
      </aside>

      <div className="min-w-0 flex-1">{children}</div>
    </div>
  )
}
