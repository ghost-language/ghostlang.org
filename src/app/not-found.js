import Link from 'next/link'
import { Glyph } from '@/components/micro/dots'

export const metadata = { title: 'Not found' }

export default function NotFound() {
  return (
    <main className="page pt-6">
      <div className="card flex min-h-[420px] flex-col justify-between gap-12 lg:!p-14">
        <Glyph name="ghost" className="h-24 w-24 text-line" />
        <div>
          <h1 className="title text-4xl sm:text-6xl">There’s nothing at this address</h1>
          <p className="mt-5 text-lg text-mute">
            Try the <Link href="/docs" className="link text-ink">docs</Link>, or go back to the{' '}
            <Link href="/" className="link text-ink">start</Link>.
          </p>
        </div>
      </div>
    </main>
  )
}
