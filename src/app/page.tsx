import Image from 'next/image'
import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'In Arbeit',
  description: 'Diese Seite ist derzeit im Aufbau.',
}

export default function Home() {
  return (
    <div className="flex flex-col flex-1 items-center justify-center bg-zinc-50 font-sans dark:bg-black">
      <main className="flex flex-1 w-full max-w-3xl flex-col items-center justify-center gap-6 px-6 py-16 bg-white dark:bg-black text-center">
        <h1 className="text-3xl font-semibold leading-tight tracking-tight text-black dark:text-zinc-50 sm:text-4xl">
          Unter Konstruktion
        </h1>

        <p className="max-w-xl text-lg leading-8 text-zinc-600 dark:text-zinc-400">
          Wir arbeiten an der Seite. Bald geht&apos;s weiter. Danke für deine
          Geduld!
        </p>

        <div className="rounded-2xl border border-black/[.08] bg-zinc-50 px-5 py-4 text-sm text-zinc-700 dark:border-white/[.145] dark:bg-[#111] dark:text-zinc-300">
          Tipp: Schauen Sie später wieder vorbei.
        </div>
      </main>
    </div>
  )
}
