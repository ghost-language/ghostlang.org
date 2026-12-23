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
        <Dialog.Content className="fixed inset-0 z-50 overflow-y-auto bg-paper px-4 pb-16 sm:px-6 md:hidden" aria-describedby={undefined}>
          <div className="flex h-[72px] items-center justify-between">
            <Dialog.Title className="text-[19px] font-medium tracking-[-0.03em]">Menu</Dialog.Title>
            <Dialog.Close className="button button-well">Close</Dialog.Close>
          </div>

          <ul className="mb-10 mt-4 space-y-2">
            {links.map(link => (
              <li key={link.href}>
                <Link href={link.href} onClick={close} className="title block py-1 text-3xl">{link.name}</Link>
              </li>
            ))}
          </ul>

          <div className="sm:columns-2">
            <DocsNavigation sections={sections} onNavigate={close} />
          </div>
        </Dialog.Content>
      </Dialog.Portal>
    </Dialog.Root>
  )
}
