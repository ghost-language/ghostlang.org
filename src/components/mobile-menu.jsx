'use client'

import * as React from 'react'
import * as Dialog from '@radix-ui/react-dialog'
import { MainLinks, Progress, Sections } from '@/components/sidebar'

export function MobileMenu({ sections, passing, total }) {
  const [open, setOpen] = React.useState(false)
  const close = () => setOpen(false)

  return (
    <Dialog.Root open={open} onOpenChange={setOpen}>
      <Dialog.Trigger className="button button-well">Menu</Dialog.Trigger>

      <Dialog.Portal>
        <Dialog.Overlay className="fixed inset-0 z-40 bg-ink/20 lg:hidden" />
        <Dialog.Content
          className="island fixed inset-y-2 left-2 z-50 flex w-[min(320px,calc(100vw-16px))] flex-col p-2 lg:hidden"
          aria-describedby={undefined}
        >
          <div className="mb-3 flex h-11 items-center justify-between pl-2.5">
            <Dialog.Title className="text-[17px] font-medium tracking-[-0.03em]">Ghost</Dialog.Title>
            <Dialog.Close className="button bg-paper">Close</Dialog.Close>
          </div>

          <div className="min-h-0 flex-1 overflow-y-auto pb-4">
            <nav aria-label="Main"><MainLinks onNavigate={close} /></nav>
            <nav aria-label="Documentation" className="mt-6">
              <h2 className="mb-1.5 px-2.5 text-[13px] text-mute">Documentation</h2>
              <Sections sections={sections} onNavigate={close} />
            </nav>
          </div>

          <Progress passing={passing} total={total} onNavigate={close} />
        </Dialog.Content>
      </Dialog.Portal>
    </Dialog.Root>
  )
}
