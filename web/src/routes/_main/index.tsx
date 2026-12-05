import type { ReactNode } from 'react'
import { createFileRoute } from '@tanstack/react-router'
import { ArrowDown, ArrowUpRight, MapPin, Music2, Waves } from 'lucide-react'
import { Button } from '#/components/ui/button'
import { FoxMascot } from '#/components/thefuchsbau-ui/FoxMascot.tsx'
import { useLanguage } from '#/lib/LanguageContext.tsx'

function Home(): ReactNode {
  const { language } = useLanguage()
  const copy =
    language === 'de'
      ? {
          lang: 'de',
          location: 'COBURG, DE',
          kicker: 'PERSÖNLICHES PROFIL',
          greeting: 'Hallo, ich bin Danyil',
          role: 'Informatikstudent.',
          intro:
            'Ich studiere in Coburg und sammle praktische Erfahrungen in der Webentwicklung. In meiner Freizeit gehören Sport und Musik dazu.',
          contact: 'Schreib mir',
          github: 'Mein GitHub-Profil',
          more: 'MEHR ÜBER MICH',
          section: '01 / KURZ ZU MIR',
          aboutTitle: 'Ein bisschen mehr über mich.',
          paragraphs: [
            'Ich studiere Informatik (B.Sc.) an der Hochschule Coburg. Am liebsten lerne ich praktisch und setze das Gelernte direkt um.',
            'Vor dem Studium besuchte ich das Studienkolleg in Coburg, um mich auf ein Studium in Deutschland vorzubereiten. So konnte ich mich in einer neuen Umgebung einleben und eine gute Grundlage für mein Studium schaffen.',
            'Ich bin in Uschhorod in der Ukraine aufgewachsen und lebe und studiere jetzt in Coburg. Ukrainisch ist meine Muttersprache; außerdem spreche ich Deutsch und Englisch.',
            'Außerhalb der Universität gehe ich joggen, schwimmen und ins Fitnessstudio. Außerdem liebe ich Geschichte und lese gern über die Menschen und Ereignisse, die verschiedene Zeiten und Orte geprägt haben.',
            'Musik gehört ebenfalls zu meinem Alltag: Ich spiele E-Gitarre und E-Bass und habe nach einem Studientag gern einen ganz anderen Schwerpunkt.',
          ],
          current: 'DERZEIT',
          currentTitle: 'Studium und Praxis.',
          currentBody:
            'Neben meinem Studium konnte ich als Praktikant in der Webentwicklung praktische Erfahrung sammeln und mein Wissen im Berufsalltag anwenden.',
          currentMeta: 'Informatik · Coburg',
          outside: 'AUSSERHALB DER ARBEIT',
          outsideTitle: 'Sport und Musik.',
          outsideBody:
            'Ich gehe gern joggen, schwimmen und ins Fitnessstudio. Außerdem liebe ich Geschichte und spiele in meiner Freizeit E-Gitarre und E-Bass.',
          swimming: 'Schwimmen',
          guitar: 'Gitarre & Bass',
          footer: 'Coburg · Informatik',
          letsTalk: 'LASS UNS SPRECHEN',
        }
      : {
          lang: 'en',
          location: 'COBURG, DE',
          kicker: 'A LITTLE ABOUT ME',
          greeting: 'Hi, I’m Danyil',
          role: 'Informatics student.',
          intro:
            'I’m studying in Coburg and gaining practical experience in web development. Outside of that, I make time for sport and music.',
          contact: 'Say hello',
          github: 'Find me on GitHub',
          more: 'A LITTLE MORE',
          section: '01 / THE SHORT VERSION',
          aboutTitle: 'A little more about me.',
          paragraphs: [
            'I’m studying for a Bachelor’s degree in Informatics at Coburg University of Applied Sciences. I enjoy learning by doing, especially when I can take an idea from the classroom and put it into practice.',
            'Before university, I attended Studienkolleg in Coburg to prepare for studying in Germany. That experience helped me settle into a new place and gave me a strong start for my degree.',
            'I grew up in Uzhhorod, Ukraine, and now live and study in Coburg. Ukrainian is my native language, and I also speak German and English.',
            'Outside university, I go jogging, swim, and spend time at the gym. I also love history, and enjoy reading about the people and events that shaped different periods and places.',
            'Music is another constant for me: I play electric guitar and bass, and enjoy having something completely different to focus on after a day of study.',
          ],
          current: 'RIGHT NOW',
          currentTitle: 'Study and practice.',
          currentBody:
            'Alongside my studies, I’ve gained practical experience as a web development intern, applying what I learn in a professional setting.',
          currentMeta: 'Informatics · Coburg',
          outside: 'OUTSIDE OF WORK',
          outsideTitle: 'Sport and music.',
          outsideBody:
            'I enjoy jogging, swimming, and going to the gym. I also love history and play electric guitar and bass in my free time.',
          swimming: 'Swimming',
          guitar: 'Guitar & bass',
          footer: 'Coburg · Informatics',
          letsTalk: 'LET’S TALK',
        }

  return (
    <div
      className="mx-auto max-w-6xl pb-12 text-foreground sm:pb-20"
      lang={copy.lang}
    >
      <section className="relative isolate grid min-h-0 items-center gap-6 overflow-hidden rounded-2xl border border-border bg-background px-5 py-10 sm:min-h-[min(760px,calc(100svh-8rem))] sm:gap-8 sm:rounded-3xl sm:px-10 sm:py-14 lg:grid-cols-[1.2fr_0.8fr] lg:px-16">
        <div className="pointer-events-none absolute -right-20 top-0 -z-10 h-96 w-96 rounded-full bg-orange-500/10 blur-3xl" />
        <div className="max-w-2xl">
          <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-border bg-card px-3 py-1.5 font-mono text-xs text-muted-foreground sm:mb-8">
            <span className="h-1.5 w-1.5 rounded-full bg-orange-500" />
            <MapPin size={13} strokeWidth={1.75} />
            {copy.location}
          </div>
          <p className="mb-4 font-mono text-xs tracking-[0.18em] text-primary sm:text-sm sm:tracking-[0.2em]">
            {copy.kicker}
          </p>
          <h1 className="break-words text-4xl font-semibold leading-[1.04] tracking-tight sm:text-5xl lg:text-7xl">
            {copy.greeting}
            <span className="text-primary">.</span>
            <br />
            <span className="bg-gradient-to-r from-orange-500 to-red-600 bg-clip-text text-transparent">
              {copy.role}
            </span>
          </h1>
          <p className="mt-5 max-w-xl text-base leading-7 text-muted-foreground sm:mt-7 sm:text-lg sm:leading-8">
            {copy.intro}
          </p>
          <div className="mt-7 flex flex-wrap items-center gap-2.5 sm:mt-9 sm:gap-3">
            <Button
              nativeButton={false}
              className="h-10 gap-2 bg-gradient-to-r from-orange-500 via-orange-600 to-red-600 px-4 text-white hover:opacity-90 sm:h-11 sm:px-5"
              render={<a href="mailto:smilhindanyil@gmail.com" />}
            >
              {copy.contact} <ArrowUpRight size={16} strokeWidth={1.75} />
            </Button>
            <Button
              nativeButton={false}
              className="h-10 gap-2 px-4 sm:h-11 sm:px-5"
              variant="outline"
              render={
                <a
                  href="https://github.com/smilhin"
                  rel="noreferrer"
                  target="_blank"
                />
              }
            >
              {copy.github} <ArrowUpRight size={16} strokeWidth={1.75} />
            </Button>
          </div>
        </div>
        <div className="relative flex w-full items-center justify-center py-1 sm:py-4 lg:py-0">
          <div className="pointer-events-none absolute h-40 w-40 rounded-full bg-orange-500/10 sm:h-72 sm:w-72" />
          <FoxMascot className="relative z-10 max-w-full" size={340} />
        </div>
        <a
          aria-label={copy.more}
          className="absolute bottom-6 left-1/2 hidden -translate-x-1/2 items-center gap-2 font-mono text-xs text-muted-foreground transition-colors hover:text-primary sm:flex"
          href="#meet-me"
        >
          {copy.more} <ArrowDown size={14} />
        </a>
      </section>

      <section
        className="grid scroll-mt-24 gap-5 py-12 sm:gap-8 sm:py-20 md:grid-cols-[0.8fr_1.2fr] md:gap-16 md:py-28"
        id="meet-me"
      >
        <div>
          <p className="font-mono text-xs tracking-[0.15em] text-primary sm:text-sm sm:tracking-[0.2em]">
            {copy.section}
          </p>
          <h2 className="mt-3 text-3xl font-semibold tracking-tight sm:mt-4 sm:text-4xl">
            {copy.aboutTitle}
          </h2>
        </div>
        <div className="space-y-4 text-sm leading-7 text-muted-foreground sm:space-y-5 sm:text-base sm:leading-8">
          {copy.paragraphs.map((paragraph) => (
            <p key={paragraph}>{paragraph}</p>
          ))}
        </div>
      </section>

      <section className="grid gap-4 sm:grid-cols-2">
        <article className="group rounded-2xl border border-border bg-card p-5 transition-colors hover:border-orange-500/40 sm:p-7 lg:p-9">
          <p className="font-mono text-xs tracking-[0.18em] text-muted-foreground">
            {copy.current}
          </p>
          <h3 className="mt-4 text-xl font-semibold tracking-tight sm:mt-5 sm:text-2xl">
            {copy.currentTitle}
          </h3>
          <p className="mt-3 text-sm leading-7 text-muted-foreground sm:text-base">
            {copy.currentBody}
          </p>
          <div className="mt-6 flex items-center gap-2 text-sm text-primary sm:mt-7">
            <span className="h-2 w-2 rounded-full bg-primary" />{' '}
            {copy.currentMeta}
          </div>
        </article>
        <article className="group rounded-2xl border border-border bg-card p-5 transition-colors hover:border-orange-500/40 sm:p-7 lg:p-9">
          <p className="font-mono text-xs tracking-[0.18em] text-muted-foreground">
            {copy.outside}
          </p>
          <h3 className="mt-4 text-xl font-semibold tracking-tight sm:mt-5 sm:text-2xl">
            {copy.outsideTitle}
          </h3>
          <p className="mt-3 text-sm leading-7 text-muted-foreground sm:text-base">
            {copy.outsideBody}
          </p>
          <div className="mt-6 flex flex-wrap items-center gap-x-5 gap-y-3 text-sm text-muted-foreground sm:mt-7">
            <span className="inline-flex items-center gap-2">
              <Waves
                size={16}
                className="shrink-0 text-primary"
                strokeWidth={1.75}
              />{' '}
              {copy.swimming}
            </span>
            <span className="inline-flex items-center gap-2">
              <Music2
                size={16}
                className="shrink-0 text-primary"
                strokeWidth={1.75}
              />{' '}
              {copy.guitar}
            </span>
          </div>
        </article>
      </section>

      <footer className="mt-12 flex flex-col gap-4 border-t border-border pt-6 sm:mt-20 sm:flex-row sm:items-end sm:justify-between sm:gap-5 sm:pt-7">
        <div>
          <p className="font-mono text-xs tracking-[0.18em] text-muted-foreground">
            DANYIL SMILHIN
          </p>
          <p className="mt-2 text-lg font-medium">
            {copy.footer}
            <span className="text-primary">.</span>
          </p>
        </div>
        <a
          className="font-mono text-xs text-foreground transition-colors hover:text-primary"
          href="mailto:smilhindanyil@gmail.com"
        >
          {copy.letsTalk} <ArrowUpRight className="inline" size={13} />
        </a>
      </footer>
    </div>
  )
}

export const Route = createFileRoute('/_main/')({ component: Home })
