import Link from 'next/link'
import { Glyph } from '@/components/micro/dots'
import { Ruled } from '@/components/ruled'

export const metadata = { title: 'Page not found' }

export default function NotFound() {
  return (
    <main>
      <Ruled first last className="flex min-h-[70vh] flex-col items-center justify-center gap-10 px-4 py-16 text-center">
        <Glyph name="ghost" className="h-36 w-[156px]" />
        <div>
          <h1 className="title text-4xl leading-none sm:text-[44px]">Page not found</h1>
          <p className="mt-4 text-[17px] text-mute">
            Try the <Link href="/docs" className="link text-ink">docs</Link>, or go to the{' '}
            <Link href="/" className="link text-ink">home page</Link>.
          </p>
        </div>
      </Ruled>
    </main>
  )
}
