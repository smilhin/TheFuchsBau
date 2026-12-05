import type { ReactNode } from 'react'
import { createFileRoute } from '@tanstack/react-router'
import { ArrowDown, ArrowUpRight, MapPin, Music2, Waves } from 'lucide-react'
import { Button } from '#/components/ui/button'
import { FoxMascot } from '#/components/thefuchsbau-ui/FoxMascot.tsx'

function Home(): ReactNode {
  return (
    <div className="mx-auto max-w-6xl pb-20 text-foreground">
      <section className="relative isolate grid min-h-[min(760px,calc(100svh-8rem))] items-center gap-8 overflow-hidden rounded-3xl border border-border bg-background px-7 py-16 sm:px-14 lg:grid-cols-[1.2fr_0.8fr] lg:px-20">
        <div className="pointer-events-none absolute -right-20 top-0 -z-10 h-96 w-96 rounded-full bg-orange-500/10 blur-3xl" />
        <div className="max-w-2xl">
          <div className="mb-8 inline-flex items-center gap-2 rounded-full border border-border bg-card px-3 py-1.5 font-mono text-xs text-muted-foreground">
            <span className="h-1.5 w-1.5 rounded-full bg-orange-500" />
            <MapPin size={13} strokeWidth={1.75} />
            COBURG, DE
          </div>
          <p className="mb-4 font-mono text-sm tracking-[0.2em] text-primary">A LITTLE ABOUT ME</p>
          <h1 className="text-5xl font-semibold leading-[1.02] tracking-tight sm:text-7xl">
            Hi, I’m Danyil<span className="text-primary">.</span>
            <br />
            <span className="bg-gradient-to-r from-orange-500 to-red-600 bg-clip-text text-transparent">Informatics student.</span>
          </h1>
          <p className="mt-7 max-w-xl text-lg leading-8 text-muted-foreground">
            I’m studying in Coburg and gaining practical experience in web development. Outside of that, I make time for sport and music.
          </p>
          <div className="mt-9 flex flex-wrap items-center gap-3">
            <Button nativeButton={false} className="h-11 gap-2 bg-gradient-to-r from-orange-500 via-orange-600 to-red-600 px-5 text-white hover:opacity-90" render={<a href="mailto:smilhindanyil@gmail.com" />}>
              Say hello <ArrowUpRight size={16} strokeWidth={1.75} />
            </Button>
            <Button nativeButton={false} className="h-11 gap-2 px-5" variant="outline" render={<a href="https://github.com/smilhin" rel="noreferrer" target="_blank" />}>
              Find me on GitHub <ArrowUpRight size={16} strokeWidth={1.75} />
            </Button>
          </div>
        </div>
        <div className="relative flex items-center justify-center py-4 lg:py-0">
          <div className="absolute h-52 w-52 rounded-full bg-orange-500/10 blur-3xl sm:h-72 sm:w-72" />
          <FoxMascot className="relative z-10 max-w-full" size={340} />
        </div>
        <a aria-label="Scroll to meet me" className="absolute bottom-6 left-1/2 hidden -translate-x-1/2 items-center gap-2 font-mono text-xs text-muted-foreground transition-colors hover:text-primary sm:flex" href="#meet-me">
          A LITTLE MORE <ArrowDown size={14} />
        </a>
      </section>

      <section className="grid gap-5 py-20 md:grid-cols-[0.8fr_1.2fr] md:gap-16 md:py-28" id="meet-me">
        <div>
          <p className="font-mono text-sm tracking-[0.2em] text-primary">01 / THE SHORT VERSION</p>
          <h2 className="mt-4 text-3xl font-semibold tracking-tight sm:text-4xl">A little more about me.</h2>
        </div>
        <div className="space-y-5 text-base leading-8 text-muted-foreground">
          <p>I’m studying for a Bachelor’s degree in Informatics at Coburg University of Applied Sciences. I enjoy learning by doing, especially when I can take an idea from the classroom and put it into practice.</p>
          <p>Before university, I attended Studienkolleg in Coburg to prepare for studying in Germany. That experience helped me settle into a new place and gave me a strong start for my degree.</p>
          <p>I grew up in Uzhhorod, Ukraine, and now live and study in Coburg. I speak Ukrainian at home, and have continued building my German and English alongside my studies.</p>
          <p>Outside university, I go jogging, swim, and spend time at the gym. I also love history, and enjoy reading about the people and events that shaped different periods and places.</p>
          <p>Music is another constant for me: I play electric guitar and bass, and enjoy having something completely different to focus on after a day of study.</p>
        </div>
      </section>

      <section className="grid gap-4 sm:grid-cols-2">
        <article className="group rounded-2xl border border-border bg-card p-7 transition-colors hover:border-orange-500/40 sm:p-9">
          <p className="font-mono text-xs tracking-[0.18em] text-muted-foreground">RIGHT NOW</p>
          <h3 className="mt-5 text-2xl font-semibold tracking-tight">Study and practice.</h3>
          <p className="mt-3 leading-7 text-muted-foreground">Alongside my studies, I’ve gained practical experience as a web development intern, applying what I learn in a professional setting.</p>
          <div className="mt-7 flex items-center gap-2 text-sm text-primary"><span className="h-2 w-2 rounded-full bg-primary" /> Informatics · Coburg</div>
        </article>
        <article className="group rounded-2xl border border-border bg-card p-7 transition-colors hover:border-orange-500/40 sm:p-9">
          <p className="font-mono text-xs tracking-[0.18em] text-muted-foreground">OUTSIDE OF WORK</p>
          <h3 className="mt-5 text-2xl font-semibold tracking-tight">Sport and music.</h3>
          <p className="mt-3 leading-7 text-muted-foreground">I enjoy jogging, swimming, and going to the gym. I also love history and play electric guitar and bass in my free time.</p>
          <div className="mt-7 flex items-center gap-5 text-sm text-muted-foreground">
            <span className="inline-flex items-center gap-2"><Waves size={16} className="text-primary" strokeWidth={1.75} /> Swimming</span>
            <span className="inline-flex items-center gap-2"><Music2 size={16} className="text-primary" strokeWidth={1.75} /> Guitar &amp; bass</span>
          </div>
        </article>
      </section>

      <footer className="mt-20 flex flex-col gap-5 border-t border-border pt-7 sm:flex-row sm:items-end sm:justify-between">
        <div><p className="font-mono text-xs tracking-[0.18em] text-muted-foreground">DANYIL SMILHIN</p><p className="mt-2 text-lg font-medium">Coburg · Informatics<span className="text-primary">.</span></p></div>
        <a className="font-mono text-xs text-foreground transition-colors hover:text-primary" href="mailto:smilhindanyil@gmail.com">LET’S TALK <ArrowUpRight className="inline" size={13} /></a>
      </footer>
    </div>
  )
}

export const Route = createFileRoute('/_main/')({ component: Home })
