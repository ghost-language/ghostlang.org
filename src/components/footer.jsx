import { Wisp } from '@/components/micro/wisp'

export function Footer() {
  return (
    <footer className="page mt-24 pb-10">
      <div className="flex items-start gap-5 border-t border-line pt-8">
        <Wisp className="h-9 w-9 shrink-0" />
        <blockquote className="max-w-md text-sm leading-relaxed text-mute">
          “[...] I am not an AI. My code name is Project 2501. I am a living, thinking entity that was created in the
          sea of information.”
        </blockquote>
      </div>
    </footer>
  )
}
