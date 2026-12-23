'use client'

import * as React from 'react'
import Link from 'next/link'
import * as Dialog from '@radix-ui/react-dialog'
import { Logo } from '@/components/micro/wisp'
import { DocsNavigation } from '@/components/docs-navigation'

export function MobileMenu({ links, sections }) {
  const [open, setOpen] = React.useState(false)
  const close = () => setOpen(false)

  return (
    <Dialog.Root open={open} onOpenChange={setOpen}>
      <Dialog.Trigger className="button button-well md:hidden">Menu</Dialog.Trigger>

      <Dialog.Portal>
        <Dialog.Content className="fixed inset-0 z-50 overflow-y-auto bg-paper pb-8 md:hidden" aria-describedby={undefined}>
          <div className="sticky top-0 z-10 flex h-16 items-center justify-between border-b border-line bg-paper px-4">
            <Dialog.Title className="sr-only">Menu</Dialog.Title>
            <Link href="/" onClick={close}><Logo /></Link>
            <Dialog.Close className="button button-well">Close</Dialog.Close>
          </div>

          <ul className="px-4 py-6">
            {links.map(({ name, href }) => (
              <li key={href}>
                <Link href={href} onClick={close} className="title block py-1.5 text-[28px]">{name}</Link>
              </li>
            ))}
          </ul>

          <nav aria-label="Documentation">
            <h2 className="border-b border-line px-4 pb-3 text-[13px] text-mute sm:px-6">Documentation</h2>
            <DocsNavigation sections={sections} onNavigate={close} />
          </nav>
        </Dialog.Content>
      </Dialog.Portal>
    </Dialog.Root>
  )
}
