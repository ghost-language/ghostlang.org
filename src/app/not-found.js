import Link from 'next/link'
import { Glyph } from '@/components/micro/dots'

export const metadata = { title: 'Not found' }

export default function NotFound() {
  return (
    <main className="page pb-24 pt-6 lg:pt-12">
      <div className="flex min-h-[60vh] flex-col items-center justify-center gap-10 text-center">
        <Glyph name="ghost" className="h-36 w-[156px]" />
        <div>
          <h1 className="title text-3xl sm:text-[42px]">There’s nothing at this address</h1>
          <p className="mt-4 text-[17px] text-mute">
            Try the <Link href="/docs" className="link text-ink">docs</Link>, or go back to the{' '}
            <Link href="/" className="link text-ink">start</Link>.
          </p>
        </div>
      </div>
    </main>
  )
}
