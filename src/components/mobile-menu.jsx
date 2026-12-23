'use client'

import * as React from 'react'
import Link from 'next/link'
import * as Dialog from '@radix-ui/react-dialog'
import { DocsNavigation } from '@/components/docs-navigation'

export function MobileMenu({ links, sections }) {
  const [open, setOpen] = React.useState(false)
  const close = () => setOpen(false)

  return (
    <Dialog.Root open={open} onOpenChange={setOpen}>
      <Dialog.Trigger className="button button-well md:hidden">Menu</Dialog.Trigger>

      <Dialog.Portal>
        <Dialog.Content className="island fixed inset-2 z-50 overflow-y-auto pb-8 md:hidden" aria-describedby={undefined}>
          <div className="sticky top-0 flex h-14 items-center justify-between bg-card pl-4 pr-2">
            <Dialog.Title className="text-[17px] font-medium tracking-[-0.03em]">Menu</Dialog.Title>
            <Dialog.Close className="button bg-paper">Close</Dialog.Close>
          </div>

          <ul className="mb-8 mt-4 px-4">
            {links.map(({ name, href }) => (
              <li key={href}>
                <Link href={href} onClick={close} className="title block py-1.5 text-[28px]">{name}</Link>
              </li>
            ))}
          </ul>

          <nav aria-label="Documentation" className="px-2">
            <h2 className="mb-1.5 px-2.5 text-[13px] text-mute">Documentation</h2>
            <DocsNavigation sections={sections} onNavigate={close} />
          </nav>
        </Dialog.Content>
      </Dialog.Portal>
    </Dialog.Root>
  )
}
