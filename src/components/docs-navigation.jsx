import { NavigationLink } from '@/components/navigation-link'

export function DocsNavigation({ sections, onNavigate }) {
  return Object.entries(sections).map(([section, links]) => (
    <div key={section} className="mb-7">
      <h2 className="label mb-2">{section}</h2>

      <ul>
        {Object.entries(links).map(([name, href]) => (
          <li key={href}>
            <NavigationLink
              href={href}
              reveal
              onClick={onNavigate}
              className="flex items-center gap-2 py-1.5 text-[15px] leading-5 text-mute before:h-2 before:w-2 before:shrink-0 before:scale-50 before:rounded-full before:bg-faint before:transition-transform hover:text-ink aria-[current]:text-ink aria-[current]:before:scale-100 aria-[current]:before:bg-glow"
            >
              {name}
            </NavigationLink>
          </li>
        ))}
      </ul>
    </div>
  ))
}
