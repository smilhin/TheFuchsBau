import type { ReactNode } from 'react'
import { useEffect, useRef, useState } from 'react'
import { createFileRoute, Link } from '@tanstack/react-router'
import {
  ArrowUpRight,
  BookOpen,
  Briefcase,
  Database,
  FlaskConical,
  Globe2,
  GraduationCap,
  Languages,
  Music2,
  ShieldCheck,
  Terminal,
  Waves,
} from 'lucide-react'
import { Badge } from '#/components/ui/badge.tsx'
import { Button } from '#/components/ui/button.tsx'
import { Card, CardContent, CardHeader } from '#/components/ui/card.tsx'
import { useLanguage } from '#/lib/LanguageContext.tsx'

type Lang = 'en' | 'de'

type TimelineItem = {
  period: string
  title: string
  place: string
  isPrimary?: boolean
  body?: string
  bullets?: string[]
}

type SkillGroup = {
  label: string
  icon: ReactNode
  items: string[]
}

type Copy = {
  kicker: string
  title: string
  intro: string
  portfolio: string
  contact: string
  educationTitle: string
  education: TimelineItem[]
  experienceTitle: string
  experience: TimelineItem[]
  skillsTitle: string
  skillsIntro: string
  skills: SkillGroup[]
  languagesTitle: string
  languages: { name: string; level: string }[]
  certTitle: string
  certName: string
  certStatus: string
  interestsTitle: string
  interestsBody: string
  sport: string
  music: string
  history: string
  footer: string
}

const iconProps = { size: 18, strokeWidth: 1.75 } as const

const copies: Record<Lang, Copy> = {
  de: {
    kicker: 'Über mich',
    title: 'Informatikstudent und Webentwickler.',
    intro:
      'Ich studiere Informatik in Coburg und baue Webanwendungen. Mich reizt vor allem die Frage, wie man sie sicher macht. Unten steht, was ich gelernt habe und womit ich arbeite.',
    portfolio: 'Meine Projekte',
    contact: 'Kontakt',
    educationTitle: 'Ausbildung',
    education: [
      {
        period: 'ab 10/2027 (geplant)',
        title: 'Data Science (M.Sc.)',
        place: 'Hochschule Coburg',
        body: 'Geplanter Master im direkten Anschluss an den Bachelor.',
      },
      {
        period: '10/2023 – 07/2027',
        title: 'Informatik (B.Sc.)',
        place: 'Hochschule Coburg',
        isPrimary: true,
        body: 'Schwerpunkte: Computernetze, Secure Software Engineering, Defensive Security Mechanisms, IT-Sicherheit / Kryptographie, Web-Programmierung.',
      },
      {
        period: '10/2022 – 07/2023',
        title: 'Studienkolleg (T-Kurs)',
        place: 'Studienkolleg Coburg',
        body: 'Vorbereitung auf ein technisches Studium in Deutschland, abgeschlossen mit der Feststellungsprüfung.',
      },
      {
        period: '09/2011 – 07/2022',
        title: 'Allgemeine Hochschulreife',
        place: 'Spezialisierte allgemeinbildende Schule Nr. 3, Uschhorod',
      },
    ],
    experienceTitle: 'Berufserfahrung',
    experience: [
      {
        period: '10/2025 – 02/2026',
        title: 'Praktikant Webentwicklung',
        place: 'wemogy GmbH',
        isPrimary: true,
        bullets: [
          'Benutzeroberflächen im Frontend mit TypeScript und React entwickelt',
          'End-to-End-Tests mit Playwright für nahezu die gesamte Anwendung VAULO geschrieben',
          'Adobe-Plugins mit PyAutoGUI getestet und die Tests in CI/CD-Pipelines eingebunden',
          'An einem FTP-Server mitgearbeitet',
        ],
      },
    ],
    skillsTitle: 'Womit ich arbeite',
    skillsIntro:
      'Der Schwerpunkt liegt auf Web und Testing, dazu kommen Systemsprachen und Sicherheit.',
    skills: [
      {
        label: 'Web & Frontend',
        icon: <Globe2 {...iconProps} />,
        items: [
          'TypeScript',
          'JavaScript',
          'React',
          'ASP.NET Core',
          'HTML5',
          'CSS3',
        ],
      },
      {
        label: 'Testing & DevOps',
        icon: <FlaskConical {...iconProps} />,
        items: [
          'Playwright',
          'PyAutoGUI',
          'CI/CD',
          'GitHub Actions',
          'Docker',
          'Git',
        ],
      },
      {
        label: 'Programmiersprachen',
        icon: <Terminal {...iconProps} />,
        items: ['Python', 'Rust', 'C/C++', 'C#'],
      },
      {
        label: 'Datenbanken',
        icon: <Database {...iconProps} />,
        items: ['PostgreSQL', 'MySQL'],
      },
      {
        label: 'Web IT security',
        icon: <ShieldCheck {...iconProps} />,
        items: [
          'Authentication & authorization',
          'Input validation',
          'TLS',
          'Nmap, wireshark',
          'Cryptography',
        ],
      },
      {
        label: 'Systeme & Tools',
        icon: <Terminal {...iconProps} />,
        items: ['Linux', 'Windows', 'JetBrains IDEs', 'VS Code', 'Vim'],
      },
    ],
    languagesTitle: 'Sprachen',
    languages: [
      { name: 'Ukrainisch', level: 'Muttersprache' },
      { name: 'Russisch', level: 'Muttersprache' },
      { name: 'Deutsch', level: 'C1' },
      { name: 'Englisch', level: 'B2' },
    ],
    certTitle: 'Zertifikat',
    certName: 'CompTIA Security+',
    certStatus: 'in Vorbereitung',
    interestsTitle: 'Neben dem Studium',
    interestsBody:
      'Zum Ausgleich gehe ich joggen und schwimmen, spiele E-Gitarre und E-Bass und lese gern über Geschichte.',
    sport: 'Joggen & Schwimmen',
    music: 'E-Gitarre & E-Bass',
    history: 'Geschichte',
    footer: 'Mehr zu meinen Projekten gibt es im Portfolio.',
  },
  en: {
    kicker: 'About me',
    title: 'Student and web developer.',
    intro:
      "I study informatics in Coburg and build web applications. What I enjoy most is figuring out how to make them secure. Below is what I've learned and what I work with.",
    portfolio: 'My projects',
    contact: 'Contact',
    educationTitle: 'Education',
    education: [
      {
        period: 'from 10/2027 (planned)',
        title: 'Data Science (M.Sc.)',
        place: 'Coburg University of Applied Sciences',
        body: 'Planned master’s degree directly after the bachelor’s.',
      },
      {
        period: '10/2023 – 07/2027',
        title: 'Informatics (B.Sc.)',
        place: 'Coburg University of Applied Sciences',
        isPrimary: true,
        body: 'Focus areas: computer networks, secure software engineering, defensive security mechanisms, IT security / cryptography, web programming.',
      },
      {
        period: '10/2022 – 07/2023',
        title: 'Studienkolleg (T-Kurs)',
        place: 'Studienkolleg Coburg',
        body: 'Preparation for technical studies in Germany, completed with the Feststellungsprüfung assessment exam.',
      },
      {
        period: '09/2011 – 07/2022',
        title: 'School leaving certificate',
        place: 'Specialized School No. 3, Uzhhorod',
      },
    ],
    experienceTitle: 'Experience',
    experience: [
      {
        period: '10/2025 – 02/2026',
        title: 'Web development intern',
        place: 'wemogy GmbH',
        isPrimary: true,
        bullets: [
          'Built frontend user interfaces with TypeScript and React',
          'Wrote Playwright end-to-end tests covering nearly the entire VAULO application',
          'Tested Adobe plugins with PyAutoGUI and integrated the tests into CI/CD pipelines',
          'Contributed to an FTP server',
        ],
      },
    ],
    skillsTitle: 'What I work with',
    skillsIntro:
      'My focus is web and testing, with systems languages and security alongside.',
    skills: [
      {
        label: 'Web & frontend',
        icon: <Globe2 {...iconProps} />,
        items: [
          'TypeScript',
          'JavaScript',
          'React',
          'ASP.NET Core',
          'HTML5',
          'CSS3',
        ],
      },
      {
        label: 'Testing & DevOps',
        icon: <FlaskConical {...iconProps} />,
        items: [
          'Playwright',
          'PyAutoGUI',
          'CI/CD',
          'GitHub Actions',
          'Docker',
          'Git',
        ],
      },
      {
        label: 'Programming languages',
        icon: <Terminal {...iconProps} />,
        items: ['Python', 'Rust', 'C/C++', 'C#'],
      },
      {
        label: 'Databases',
        icon: <Database {...iconProps} />,
        items: ['PostgreSQL', 'MySQL'],
      },
      {
        label: 'Web IT security',
        icon: <ShieldCheck {...iconProps} />,
        items: [
          'Authentication & authorization',
          'Input validation',
          'TLS',
          'Nmap, wireshark',
          'Cryptography',
        ],
      },
      {
        label: 'Systems & tools',
        icon: <Terminal {...iconProps} />,
        items: ['Linux', 'Windows', 'JetBrains IDEs', 'VS Code', 'Vim'],
      },
    ],
    languagesTitle: 'Languages',
    languages: [
      { name: 'Ukrainian', level: 'Native' },
      { name: 'Russian', level: 'Native' },
      { name: 'German', level: 'C1' },
      { name: 'English', level: 'B2' },
    ],
    certTitle: 'Certification',
    certName: 'CompTIA Security+',
    certStatus: 'in preparation',
    interestsTitle: 'Outside of study',
    interestsBody:
      'To balance things out, I go jogging and swimming, play electric guitar and bass, and enjoy reading about history.',
    sport: 'Jogging & swimming',
    music: 'Electric guitar & bass',
    history: 'History',
    footer: 'You can find more of my work in the portfolio.',
  },
}

const foxStyles = `
@keyframes abt-fox-rise {
  0%   { transform: translateY(105%); animation-timing-function: cubic-bezier(0.16, 0.84, 0.3, 1); }
  20%  { transform: translateY(0); }
  66%  { transform: translateY(0);    animation-timing-function: cubic-bezier(0.5, 0, 0.25, 1); }
  90%  { transform: translateY(36%); }
  100% { transform: translateY(36%); }
}
@keyframes abt-fox-tilt {
  0%, 20% { transform: rotate(0deg);  animation-timing-function: cubic-bezier(0.45, 0, 0.25, 1); }
  32%, 44% { transform: rotate(-6deg); animation-timing-function: cubic-bezier(0.45, 0, 0.25, 1); }
  56%, 64% { transform: rotate(4deg);  animation-timing-function: cubic-bezier(0.45, 0, 0.25, 1); }
  78%, 100% { transform: rotate(0deg); }
}
@keyframes abt-fox-ear-l {
  0%, 33%  { transform: rotate(0deg); animation-timing-function: ease-out; }
  36%      { transform: rotate(-11deg); animation-timing-function: ease-in-out; }
  40%      { transform: rotate(5deg); animation-timing-function: ease-in-out; }
  44%      { transform: rotate(-4deg); animation-timing-function: ease-in-out; }
  48%      { transform: rotate(1deg); animation-timing-function: ease-in-out; }
  52%, 57% { transform: rotate(0deg); animation-timing-function: ease-out; }
  60%      { transform: rotate(-7deg); animation-timing-function: ease-in-out; }
  65%, 100% { transform: rotate(0deg); }
}
@keyframes abt-fox-ear-r {
  0%, 37%  { transform: rotate(0deg); animation-timing-function: ease-out; }
  40%      { transform: rotate(9deg); animation-timing-function: ease-in-out; }
  44%      { transform: rotate(-4deg); animation-timing-function: ease-in-out; }
  48%      { transform: rotate(3deg); animation-timing-function: ease-in-out; }
  52%, 100% { transform: rotate(0deg); }
}
@keyframes abt-fox-blink {
  0%, 90%, 100% { transform: scaleY(1); }
  94%           { transform: scaleY(0.08); }
}
.abt-fox { animation-play-state: paused; }
.abt-fox[data-play="true"] { animation-play-state: running; }
.abt-fox-rise { animation: abt-fox-rise 8s linear 0.3s both paused; }
.abt-fox-head {
  transform-box: view-box;
  transform-origin: 100px 140px;
  animation: abt-fox-tilt 8s linear 0.3s both paused;
}
.abt-fox-ear-l, .abt-fox-ear-r {
  transform-box: fill-box;
  transform-origin: 50% 100%;
}
.abt-fox-ear-l { animation: abt-fox-ear-l 8s linear 0.3s both paused; }
.abt-fox-ear-r { animation: abt-fox-ear-r 8s linear 0.3s both paused; }
.abt-fox-blink {
  transform-box: fill-box;
  transform-origin: center;
  animation: abt-fox-blink 5.5s ease-in-out 8.5s infinite paused;
}
[data-play="true"] .abt-fox-rise,
[data-play="true"] .abt-fox-head,
[data-play="true"] .abt-fox-ear-l,
[data-play="true"] .abt-fox-ear-r,
[data-play="true"] .abt-fox-blink { animation-play-state: running; }
@media (prefers-reduced-motion: reduce) {
  .abt-fox-rise { animation: none; transform: translateY(36%); }
  .abt-fox-head, .abt-fox-ear-l, .abt-fox-ear-r, .abt-fox-blink { animation: none; }
}
`

/**
 * Same fox as on the portfolio page, but it hides behind the top edge of the
 * skills card and only starts its routine once that card scrolls into view.
 */
function PeekingFox({ play }: { play: boolean }): ReactNode {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute left-5 top-0 z-0 h-[4.5rem] w-24 sm:left-16 sm:h-[6.5rem] sm:w-[8.67rem]"
      data-play={play}
    >
      <style>{foxStyles}</style>
      <div className="abt-fox-rise h-full w-full">
        <svg className="h-full w-full overflow-visible" viewBox="0 0 200 150">
          <defs>
            <g id="abt-fox-ear-shape">
              <path
                className="fill-primary"
                d="M36 78 C27 52 29 24 41 5 C44 2 48 3 51 5 C70 15 88 30 98 46 Z"
              />
              <path
                className="fill-accent"
                d="M46 66 C41 48 42 30 47 17 C61 25 74 36 83 49 Z"
              />
            </g>
          </defs>

          <path className="fill-primary" d="M52 122 H148 L166 200 H34 Z" />
          <path className="fill-foreground" d="M82 130 H118 L132 200 H68 Z" />

          <g className="abt-fox-head">
            <g className="abt-fox-ear-l">
              <use href="#abt-fox-ear-shape" />
            </g>
            <g className="abt-fox-ear-r">
              <g transform="translate(200 0) scale(-1 1)">
                <use href="#abt-fox-ear-shape" />
              </g>
            </g>

            <path
              className="fill-primary"
              d="M32 82 Q8 90 2 114 Q22 112 38 126 Z"
            />
            <path
              className="fill-primary"
              d="M168 82 Q192 90 198 114 Q178 112 162 126 Z"
            />
            <path
              className="fill-primary"
              d="M100 34 C146 34 176 62 176 96 C176 124 144 144 100 144 C56 144 24 124 24 96 C24 62 54 34 100 34 Z"
            />
            <path
              className="fill-accent"
              opacity="0.4"
              d="M100 34 C146 34 176 62 176 96 C158 74 130 66 100 66 C70 66 42 74 24 96 C24 62 54 34 100 34 Z"
            />
            <path
              className="fill-foreground"
              d="M24 96 C46 98 66 106 80 118 C88 124 94 125 100 125 C106 125 112 124 120 118 C134 106 154 98 176 96 C176 124 144 144 100 144 C56 144 24 124 24 96 Z"
            />
            <ellipse
              className="fill-destructive"
              cx="52"
              cy="108"
              opacity="0.22"
              rx="10"
              ry="5"
            />
            <ellipse
              className="fill-destructive"
              cx="148"
              cy="108"
              opacity="0.22"
              rx="10"
              ry="5"
            />
            <path
              className="fill-background"
              d="M91 117 Q100 113 109 117 Q106 127 100 130 Q94 127 91 117 Z"
            />
            <ellipse
              className="fill-foreground"
              cx="96.5"
              cy="117.5"
              opacity="0.35"
              rx="3"
              ry="1.2"
            />
            <path
              className="fill-none stroke-background"
              d="M100 130 V134 M100 134 Q94 141 87 136 M100 134 Q106 141 113 136"
              strokeLinecap="round"
              strokeWidth="2"
            />

            <g>
              <ellipse
                className="abt-fox-blink fill-background"
                cx="70"
                cy="86"
                rx="8.5"
                ry="10"
              />
              <circle className="fill-foreground" cx="73" cy="82" r="3" />
              <circle
                className="fill-foreground"
                cx="67"
                cy="91"
                opacity="0.7"
                r="1.5"
              />
            </g>
            <g>
              <ellipse
                className="abt-fox-blink fill-background"
                cx="130"
                cy="86"
                rx="8.5"
                ry="10"
              />
              <circle className="fill-foreground" cx="133" cy="82" r="3" />
              <circle
                className="fill-foreground"
                cx="127"
                cy="91"
                opacity="0.7"
                r="1.5"
              />
            </g>
          </g>
        </svg>
      </div>
    </div>
  )
}

function SectionHeading({
  icon,
  children,
}: {
  icon: ReactNode
  children: ReactNode
}): ReactNode {
  return (
    <div className="mb-6 flex items-center gap-3 border-b border-border pb-4 sm:mb-8">
      <span className="grid size-9 place-items-center rounded-lg border border-border bg-card text-primary">
        {icon}
      </span>
      <h2 className="text-2xl font-semibold tracking-tight sm:text-3xl">
        {children}
      </h2>
    </div>
  )
}

function Timeline({ items }: { items: TimelineItem[] }): ReactNode {
  return (
    <ol className="relative space-y-4 border-l border-border pl-5 sm:space-y-5 sm:pl-8">
      {items.map((item) => (
        <li className="relative" key={`${item.title}-${item.period}`}>
          <span
            className={`absolute -left-[1.6rem] top-6 size-2.5 rounded-full border-2 border-background sm:-left-[2.35rem] ${
              item.isPrimary ? 'bg-primary' : 'bg-muted-foreground/60'
            }`}
          />
          <article className="rounded-2xl border border-border bg-card p-5 transition-colors hover:border-orange-500/40 sm:p-7">
            <p className="font-mono text-xs text-muted-foreground">
              {item.period}
            </p>
            <h3 className="mt-2 text-xl font-semibold tracking-tight sm:text-2xl">
              {item.title}
            </h3>
            <p className="mt-1 text-sm text-primary">{item.place}</p>
            {item.body && (
              <p className="mt-3 text-sm leading-7 text-muted-foreground sm:text-base">
                {item.body}
              </p>
            )}
            {item.bullets && (
              <ul className="mt-4 space-y-2">
                {item.bullets.map((bullet) => (
                  <li
                    className="flex items-start gap-3 text-sm leading-6 text-muted-foreground sm:text-base sm:leading-7"
                    key={bullet}
                  >
                    <span className="mt-2.5 size-1.5 shrink-0 rounded-full bg-primary" />
                    <span>{bullet}</span>
                  </li>
                ))}
              </ul>
            )}
          </article>
        </li>
      ))}
    </ol>
  )
}

function AboutMe(): ReactNode {
  const { language } = useLanguage()
  const lang: Lang = language === 'de' ? 'de' : 'en'
  const copy = copies[lang]

  const skillsRef = useRef<HTMLDivElement | null>(null)
  const [foxPlay, setFoxPlay] = useState(false)

  useEffect(() => {
    const element = skillsRef.current
    if (!element) return undefined
    if (typeof IntersectionObserver === 'undefined') {
      setFoxPlay(true)
      return undefined
    }
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setFoxPlay(true)
          observer.disconnect()
        }
      },
      { threshold: 0.35 },
    )
    observer.observe(element)
    return () => observer.disconnect()
  }, [])

  return (
    <div
      className="mx-auto max-w-6xl pb-12 text-foreground sm:pb-20"
      lang={lang}
    >
      {/* Intro */}
      <section className="relative isolate overflow-hidden rounded-2xl border border-border bg-background px-5 py-10 sm:rounded-3xl sm:px-10 sm:py-16 lg:px-16 lg:py-20">
        <div className="pointer-events-none absolute -right-20 -top-20 -z-10 size-80 rounded-full bg-orange-500/10 blur-3xl sm:size-[30rem]" />
        <div className="max-w-3xl">
          <p className="text-sm font-medium text-primary">{copy.kicker}</p>
          <h1 className="mt-4 text-4xl font-semibold leading-[1.05] tracking-tight sm:mt-5 sm:text-6xl lg:text-7xl">
            <span className="bg-gradient-to-r from-orange-500 to-red-600 bg-clip-text text-transparent">
              {copy.title}
            </span>
          </h1>
          <p className="mt-5 max-w-xl text-base leading-7 text-muted-foreground sm:mt-7 sm:text-lg sm:leading-8">
            {copy.intro}
          </p>
          <div className="mt-7 flex flex-wrap items-center gap-2.5 sm:mt-9 sm:gap-3">
            <Button
              className="h-10 gap-2 bg-gradient-to-r from-orange-500 via-orange-600 to-red-600 px-4 text-white hover:opacity-90 sm:h-11 sm:px-5"
              nativeButton={false}
              render={<Link to="/portfolio" />}
            >
              {copy.portfolio} <ArrowUpRight size={16} strokeWidth={1.75} />
            </Button>
            <Button
              className="h-10 gap-2 px-4 sm:h-11 sm:px-5"
              nativeButton={false}
              render={<a href="mailto:smilhindanyil@gmail.com" />}
              variant="outline"
            >
              {copy.contact} <ArrowUpRight size={16} strokeWidth={1.75} />
            </Button>
          </div>
        </div>
      </section>

      {/* Education + experience */}
      <div className="grid gap-12 py-12 sm:gap-16 sm:py-20 lg:grid-cols-2 lg:gap-14">
        <section aria-labelledby="education-heading">
          <SectionHeading icon={<GraduationCap {...iconProps} />}>
            <span id="education-heading">{copy.educationTitle}</span>
          </SectionHeading>
          <Timeline items={copy.education} />
        </section>

        <section aria-labelledby="experience-heading">
          <SectionHeading icon={<Briefcase {...iconProps} />}>
            <span id="experience-heading">{copy.experienceTitle}</span>
          </SectionHeading>
          <Timeline items={copy.experience} />

          <Card className="mt-6 gap-0 border-border bg-card py-0 sm:mt-8">
            <CardHeader className="gap-0 px-5 pt-5 sm:px-7 sm:pt-6">
              <div className="flex items-center gap-2 text-sm text-muted-foreground">
                <ShieldCheck
                  className="text-primary"
                  size={16}
                  strokeWidth={1.75}
                />
                {copy.certTitle}
              </div>
            </CardHeader>
            <CardContent className="flex flex-wrap items-center justify-between gap-3 px-5 pb-5 pt-3 sm:px-7 sm:pb-6">
              <p className="text-lg font-semibold tracking-tight">
                {copy.certName}
              </p>
              <Badge variant="outline">{copy.certStatus}</Badge>
            </CardContent>
          </Card>
        </section>
      </div>

      {/* Skills, with the fox peeking over the card */}
      <section aria-labelledby="skills-heading" ref={skillsRef}>
        <div className="relative pt-[4.5rem] sm:pt-[6.5rem]">
          <PeekingFox play={foxPlay} />
          <div className="relative isolate z-10 overflow-hidden rounded-2xl border border-border bg-card px-5 py-8 sm:rounded-3xl sm:px-10 sm:py-12">
            <div className="pointer-events-none absolute -left-16 -top-20 -z-10 size-64 rounded-full bg-orange-500/[0.07] blur-3xl" />
            <h2
              className="text-2xl font-semibold tracking-tight sm:text-3xl"
              id="skills-heading"
            >
              {copy.skillsTitle}
            </h2>
            <p className="mt-2 max-w-xl text-sm leading-6 text-muted-foreground sm:text-base">
              {copy.skillsIntro}
            </p>

            <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {copy.skills.map((group) => (
                <div
                  className="rounded-xl border border-border bg-background p-4 transition-colors hover:border-orange-500/40 sm:p-5"
                  key={group.label}
                >
                  <div className="flex items-center gap-2.5 text-sm font-medium">
                    <span className="text-primary">{group.icon}</span>
                    {group.label}
                  </div>
                  <div className="mt-4 flex flex-wrap gap-1.5">
                    {group.items.map((item) => (
                      <Badge
                        className="rounded-md font-normal"
                        key={item}
                        variant="secondary"
                      >
                        {item}
                      </Badge>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Languages + interests */}
      <section className="grid gap-4 pt-12 sm:grid-cols-2 sm:pt-20">
        <article className="rounded-2xl border border-border bg-card p-5 transition-colors hover:border-orange-500/40 sm:p-7 lg:p-9">
          <div className="flex items-center gap-2.5 text-sm text-muted-foreground">
            <Languages className="text-primary" size={18} strokeWidth={1.75} />
            {copy.languagesTitle}
          </div>
          <ul className="mt-5 divide-y divide-border">
            {copy.languages.map((entry) => (
              <li
                className="flex items-center justify-between gap-3 py-3 first:pt-0 last:pb-0"
                key={entry.name}
              >
                <span className="text-base font-medium">{entry.name}</span>
                <span className="font-mono text-xs text-muted-foreground">
                  {entry.level}
                </span>
              </li>
            ))}
          </ul>
        </article>

        <article className="rounded-2xl border border-border bg-card p-5 transition-colors hover:border-orange-500/40 sm:p-7 lg:p-9">
          <h3 className="text-xl font-semibold tracking-tight sm:text-2xl">
            {copy.interestsTitle}
          </h3>
          <p className="mt-3 text-sm leading-7 text-muted-foreground sm:text-base">
            {copy.interestsBody}
          </p>
          <div className="mt-6 flex flex-wrap items-center gap-x-5 gap-y-3 text-sm text-muted-foreground">
            <span className="inline-flex items-center gap-2">
              <Waves
                className="shrink-0 text-primary"
                size={16}
                strokeWidth={1.75}
              />
              {copy.sport}
            </span>
            <span className="inline-flex items-center gap-2">
              <Music2
                className="shrink-0 text-primary"
                size={16}
                strokeWidth={1.75}
              />
              {copy.music}
            </span>
            <span className="inline-flex items-center gap-2">
              <BookOpen
                className="shrink-0 text-primary"
                size={16}
                strokeWidth={1.75}
              />
              {copy.history}
            </span>
          </div>
        </article>
      </section>

      <footer className="mt-12 flex flex-col gap-4 border-t border-border pt-6 sm:mt-20 sm:flex-row sm:items-center sm:justify-between">
        <p className="text-sm text-muted-foreground">{copy.footer}</p>
        <Link
          className="font-mono text-xs text-foreground transition-colors hover:text-primary"
          to="/portfolio"
        >
          {copy.portfolio}{' '}
          <ArrowUpRight className="inline" size={13} strokeWidth={1.75} />
        </Link>
      </footer>
    </div>
  )
}

export const Route = createFileRoute('/_main/aboutme')({
  component: AboutMe,
})
