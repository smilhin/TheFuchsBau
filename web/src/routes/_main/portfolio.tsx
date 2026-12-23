import type { KeyboardEvent, PointerEvent, ReactNode } from 'react'
import { useEffect, useRef, useState } from 'react'
import { createFileRoute } from '@tanstack/react-router'
import {
  ArrowUpRight,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  GitFork,
  Images,
  Lock,
  Star,
  Trophy,
  X,
} from 'lucide-react'
import { Button } from '#/components/ui/button.tsx'
import {
  Collapsible,
  CollapsibleContent,
  CollapsibleTrigger,
} from '#/components/ui/collapsible.tsx'
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from '#/components/ui/dialog.tsx'
import { PageHeader, Section } from '#/components/thefuchsbau-ui/Page.tsx'
import { PeekingFox } from '#/components/thefuchsbau-ui/PeekingFox.tsx'
import { useLanguage } from '#/lib/LanguageContext.tsx'

type Lang = 'en' | 'de'

type Repository = {
  id: number | string
  name: string
  full_name: string
  html_url: string
  description: string | null
  language: string | null
  stargazers_count: number
  forks_count: number
  fork: boolean
  archived: boolean
  updated_at?: string
  topics?: string[]
  translatedDescription?: { en: string; de: string }
  detail?: { en: string; de: string }
  features?: { en: string[]; de: string[] }
  technologies?: string[]
}

type Copy = {
  title: string
  intro: string
  award: string
  profile: string
  projectsHeading: string
  heading: string
  count: (total: number) => string
  loading: string
  error: string
  readmeLoading: string
  readmeUnavailable: string
  privateLabel: string
  privateNote: string
  updated: (date: string) => string
  fork: string
  archived: string
  open: string
  previous: string
  next: string
  gallery: string
  galleryClose: string
  galleryTitle: string
  galleryNoteTitle: string
  galleryNote: string
  details: string
  featuresTitle: string
  stackTitle: string
}

const copies: Record<Lang, Copy> = {
  de: {
    title: 'Meine Projekte.',
    intro:
      'Ein paar Projekte, an denen ich gearbeitet habe. Den meisten Code gibt es öffentlich auf GitHub. Nur LiRa ist die Ausnahme: Das Projekt ist privat, deshalb gibt es dazu keinen Link.',
    award: '1. Platz beim Codeburg Hackathon 2026',
    profile: 'Alle Repositories auf GitHub',
    projectsHeading: 'Eigene Projekte',
    heading: 'Weitere Projekte auf GitHub',
    count: (total) => `${total} Projekte`,
    loading: 'Öffentliche Repositories werden geladen …',
    error: 'GitHub ist gerade nicht erreichbar.',
    readmeLoading: 'README wird geladen …',
    readmeUnavailable: 'Mehr Details stehen im README des Repositorys.',
    privateLabel: 'Privat',
    privateNote: 'Der Quellcode ist nicht öffentlich.',
    updated: (date) => `Aktualisiert ${date}`,
    fork: 'Fork',
    archived: 'Archiviert',
    open: 'Repository öffnen',
    previous: 'Vorheriges Projekt',
    next: 'Nächstes Projekt',
    gallery: 'Screenshots ansehen',
    details: 'Zusammenfassung',
    featuresTitle: 'Funktionen',
    stackTitle: 'Technologien',
    galleryClose: 'Schließen',
    galleryTitle: 'LiRa – Einblicke',
    galleryNoteTitle: 'Hinweis zum Datenschutz',
    galleryNote:
      'Aus Datenschutzgründen kann ich nur diese wenigen, eingeschränkten Screenshots zeigen.',
  },
  en: {
    title: 'My projects.',
    intro:
      "A few projects I've worked on. Most of the code is public on GitHub. LiRa is the exception: it's a private project, so there's no link to its code.",
    award: '1st place at the Codeburg Hackathon 2026',
    profile: 'All repositories on GitHub',
    projectsHeading: 'Personal projects',
    heading: 'More on GitHub',
    count: (total) => `${total} projects`,
    loading: 'Loading public repositories …',
    error: 'GitHub could not be reached just now.',
    readmeLoading: 'Loading README …',
    readmeUnavailable:
      'More project details are available in the repository README.',
    privateLabel: 'Private',
    privateNote: 'The source code is not public.',
    updated: (date) => `Updated ${date}`,
    fork: 'Fork',
    archived: 'Archived',
    open: 'Open repository',
    previous: 'Previous project',
    next: 'Next project',
    gallery: 'View screenshots',
    details: 'Summary',
    featuresTitle: 'Features',
    stackTitle: 'Stack',
    galleryClose: 'Close',
    galleryTitle: 'LiRa – Screenshots',
    galleryNoteTitle: 'Data protection note',
    galleryNote:
      'For data protection reasons I can only show these few, limited screenshots.',
  },
}

const profileUrl = 'https://github.com/smilhin'
const repoUrl = 'https://github.com/smilhin/GangleBot'

const liraProject: Repository = {
  id: 'lira',
  name: 'LiRa',
  full_name: 'Codeburg / Liegenschaftsradar',
  html_url: 'https://github.com/VTTR/codeburg2026',
  description: null,
  translatedDescription: {
    de: 'Ein digitales Liegenschafts- und Wissensmanagement für den Gebäudebestand der Stadt Coburg. LiRa verknüpft Gebäude, technische Anlagen und Dokumente zu einer durchsuchbaren digitalen Akte.',
    en: 'Digital property and knowledge management for the City of Coburg building portfolio. LiRa links buildings, technical assets, and documents into searchable property records.',
  },
  language: null,
  stargazers_count: 0,
  forks_count: 0,
  fork: false,
  archived: false,
  detail: {
    de: 'Das System führt den Bestand von der Liegenschaft über Gebäude, Geschosse und Räume bis zu Anlagen und Bauteilen. Dokumente werden zentral abgelegt, per OCR und Dokumentenverarbeitung ausgewertet und den passenden Objekten zugeordnet. Mitarbeitende prüfen unsichere Vorschläge; Prüfungen und Wartungen bleiben mit ihren Belegen nachvollziehbar. Eine kontextbezogene Wissenssuche beantwortet Fragen mit Verweisen auf Dokument und Seite. Das Modell lässt sich über eine OpenAI-kompatible Schnittstelle anbinden, darunter auch lokale Ollama-Instanzen.',
    en: 'The system maps properties from buildings, floors, and rooms down to equipment and building components. It stores documents centrally, processes them with OCR, and links them to the relevant assets. Staff can review uncertain suggestions, while inspections and maintenance remain traceable to their evidence. Contextual knowledge search answers questions with document and page references. The model layer supports OpenAI-compatible services, including local Ollama instances.',
  },
  features: {
    de: [
      'Digitale Akten mit verknüpften Gebäuden, Anlagen und Unterlagen',
      'OCR, KI-gestützte Zuordnung und menschliche Prüfung',
      'Prüf- und Wartungsübersicht mit beleggestützter Wissenssuche',
    ],
    en: [
      'Digital records linking buildings, equipment, and documents',
      'OCR, AI-assisted classification, and human review',
      'Inspection tracking and evidence-backed knowledge search',
    ],
  },
  technologies: [
    'React',
    'TypeScript',
    'Go',
    'Python',
    'PostgreSQL',
    'pgvector',
    'Docling',
    'Keycloak',
  ],
}

const liraRole: Record<Lang, string> = {
  de: 'Ich habe das gesamte Frontend mit React und TypeScript entwickelt und bei Fehlerbehebungen im Backend und in der CAD-Anwendung (digitaler Zwilling) mitgearbeitet. Dabei habe ich meine Kenntnisse in Kubernetes, Docker und Backend-Entwicklung vertieft.',
  en: 'I built the entire frontend with React and TypeScript and helped fix bugs in the backend and in the CAD application (digital twin). Along the way I deepened my knowledge of Kubernetes, Docker and backend development.',
}

const personalProjects: {
  name: string
  summary: Record<Lang, string>
  points: Record<Lang, string[]>
  stack: string[]
}[] = [
  {
    name: 'TwitchViewer',
    summary: {
      de: 'Webanwendung zum Twitch Recorder.',
      en: 'A web application built on top of the Twitch Recorder.',
    },
    points: {
      de: [
        'npm-Workspace mit getrennten Modulen für Server, Web-Client und gemeinsamen Code',
        'Authentifizierung implementiert',
        'Video-Player auf Basis von Video.js',
      ],
      en: [
        'npm workspace with separate modules for server, web client and shared code',
        'Implemented authentication',
        'Video player based on Video.js',
      ],
    },
    stack: ['npm workspaces', 'Video.js'],
  },
  {
    name: 'TwitchRecorder',
    summary: {
      de: 'Python-Tool, das Twitch-Livestreams automatisch aufzeichnet.',
      en: 'A Python tool that records Twitch livestreams automatically.',
    },
    points: {
      de: [
        'Twitch Helix API, HLS-Playlists und Remux zu MP4 mit ffmpeg',
        'Konfiguration über .env-Datei, Retry-Logik mit steigender Wartezeit bei Fehlern',
        'Betrieb als Docker-Container, Linux-Build über GitHub Actions',
      ],
      en: [
        'Twitch Helix API, HLS playlists and remuxing to MP4 with ffmpeg',
        'Configured through a .env file, with retries that back off after errors',
        'Runs as a Docker container, with the Linux build done in GitHub Actions',
      ],
    },
    stack: ['Python', 'ffmpeg', 'Docker', 'GitHub Actions'],
  },
]

const liraImages: { src: string; alt: Record<Lang, string> }[] = [
  {
    src: '/lira_profile.png',
    alt: {
      de: 'LiRa: Liegenschaftsprofil',
      en: 'LiRa: property profile',
    },
  },
  {
    src: '/lira_zwilling.png',
    alt: {
      de: 'LiRa: Digitaler Zwilling in der CAD-Anwendung',
      en: 'LiRa: digital twin in the CAD application',
    },
  },
  {
    src: '/lira_anlagen.png',
    alt: {
      de: 'LiRa: Anlagenübersicht',
      en: 'LiRa: equipment overview',
    },
  },
]

const fallbackRepository: Repository = {
  id: 0,
  name: 'GangleBot',
  full_name: 'smilhin/GangleBot',
  html_url: repoUrl,
  description: null,
  language: null,
  stargazers_count: 0,
  forks_count: 0,
  fork: false,
  archived: false,
}

function readmeExcerpt(markdown: string): string {
  const paragraphs = markdown
    .replace(/<!--[\s\S]*?-->/g, '')
    .replace(/```[\s\S]*?```/g, '')
    .split(/\n\s*\n/)
    .map((part) =>
      part
        .replace(/^\s*#+\s*.*/gm, '')
        .replace(/^\s*>\s?/gm, '')
        .replace(/!\[[^\]]*]\([^)]*\)/g, '')
        .replace(/\[([^\]]+)]\([^)]*\)/g, '$1')
        .replace(/`([^`]+)`/g, '$1')
        .replace(/[*_~#]/g, '')
        .replace(/<[^>]+>/g, '')
        .replace(/\s+/g, ' ')
        .trim(),
    )
    .filter((part) => part.length > 35 && !/^https?:\/\//.test(part))

  return paragraphs.slice(0, 2).join(' ').slice(0, 620)
}

// Cached so remounting a card does not burn the unauthenticated GitHub rate limit.
const readmeCache = new Map<string, string>()

function useReadmeExcerpt(fullName: string, enabled: boolean) {
  const [text, setText] = useState<string | null>(
    readmeCache.get(fullName) ?? null,
  )
  const [loading, setLoading] = useState(false)

  useEffect(() => {
    if (!enabled || readmeCache.has(fullName)) return undefined
    const controller = new AbortController()
    setLoading(true)

    fetch(`https://api.github.com/repos/${fullName}/readme`, {
      headers: { Accept: 'application/vnd.github+json' },
      signal: controller.signal,
    })
      .then(async (response) => {
        if (!response.ok) throw new Error('README unavailable')
        return (await response.json()) as {
          content?: string
          encoding?: string
        }
      })
      .then((result) => {
        if (result.encoding !== 'base64' || !result.content) return
        const bytes = Uint8Array.from(
          atob(result.content.replace(/\s/g, '')),
          (char) => char.charCodeAt(0),
        )
        const excerpt = readmeExcerpt(new TextDecoder().decode(bytes))
        if (!excerpt) return
        readmeCache.set(fullName, excerpt)
        if (!controller.signal.aborted) setText(excerpt)
      })
      .catch(() => undefined)
      .finally(() => {
        if (!controller.signal.aborted) setLoading(false)
      })

    return () => controller.abort()
  }, [enabled, fullName])

  return { text, loading }
}

function LiraGallery({ copy, lang }: { copy: Copy; lang: Lang }): ReactNode {
  const [index, setIndex] = useState(0)
  const swipeStart = useRef<number | null>(null)
  const total = liraImages.length
  const current = liraImages[index]

  const go = (next: number) => setIndex(Math.max(0, Math.min(total - 1, next)))

  const onKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
    if (event.key === 'ArrowRight') go(index + 1)
    if (event.key === 'ArrowLeft') go(index - 1)
  }

  const onPointerUp = (event: PointerEvent<HTMLDivElement>) => {
    if (swipeStart.current === null) return
    const delta = event.clientX - swipeStart.current
    swipeStart.current = null
    if (Math.abs(delta) > 60) go(index + (delta < 0 ? 1 : -1))
  }

  return (
    <Dialog onOpenChange={(open) => open && setIndex(0)}>
      <figure>
        <DialogTrigger
          aria-label={copy.gallery}
          className="group block w-full cursor-pointer overflow-hidden rounded-lg border border-border bg-card transition-colors hover:border-primary/60 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
        >
          <img
            alt={liraImages[0].alt[lang]}
            className="aspect-video w-full object-cover object-top"
            src={liraImages[0].src}
          />
          <span className="flex items-center gap-2 border-t border-border px-4 py-3 text-sm font-medium">
            <Images className="size-4" strokeWidth={1.75} />
            {copy.gallery}
            <span className="ml-auto font-mono text-xs text-muted-foreground">
              {total}
            </span>
          </span>
        </DialogTrigger>
      </figure>

      <DialogContent lang={lang} onKeyDown={onKeyDown}>
        <DialogHeader>
          <DialogTitle className="text-lg font-semibold tracking-tight">
            {copy.galleryTitle}
          </DialogTitle>
          <DialogClose
            aria-label={copy.galleryClose}
            render={<Button size="icon" variant="ghost" />}
          >
            <X strokeWidth={1.75} />
          </DialogClose>
        </DialogHeader>

        <div
          className="touch-pan-y rounded-md border border-border bg-background"
          onPointerDown={(event) => {
            swipeStart.current = event.clientX
          }}
          onPointerUp={onPointerUp}
        >
          <img
            alt={current.alt[lang]}
            className="h-[min(55vh,32rem)] w-full select-none object-contain"
            draggable={false}
            src={current.src}
          />
        </div>

        <div className="flex items-center justify-between gap-4">
          <p aria-live="polite" className="text-sm text-muted-foreground">
            {current.alt[lang]}
          </p>
          <div className="flex shrink-0 items-center gap-2">
            <Button
              aria-label={copy.previous}
              disabled={index === 0}
              focusableWhenDisabled
              onClick={() => go(index - 1)}
              size="icon"
              variant="outline"
            >
              <ChevronLeft strokeWidth={1.75} />
            </Button>
            <span className="min-w-10 text-center font-mono text-xs tabular-nums text-muted-foreground">
              {index + 1} / {total}
            </span>
            <Button
              aria-label={copy.next}
              disabled={index === total - 1}
              focusableWhenDisabled
              onClick={() => go(index + 1)}
              size="icon"
              variant="outline"
            >
              <ChevronRight strokeWidth={1.75} />
            </Button>
          </div>
        </div>

        <div className="border-t border-border pt-4 text-sm leading-6">
          <p className="font-medium">{copy.galleryNoteTitle}</p>
          <p className="text-muted-foreground">{copy.galleryNote}</p>
        </div>
      </DialogContent>
    </Dialog>
  )
}

/** LiRa is the featured case study: text on one side, screenshots on the other. */
function FeaturedProject({
  copy,
  lang,
}: {
  copy: Copy
  lang: Lang
}): ReactNode {
  return (
    <article className="border-b border-border py-10 sm:py-14">
      <div className="grid items-start gap-8 lg:grid-cols-2 lg:gap-12">
        <div>
          <p className="flex items-center gap-2 text-sm font-medium text-primary">
            <Trophy className="size-4 shrink-0" strokeWidth={1.75} />
            {copy.award}
          </p>
          <h2 className="mt-4 text-2xl font-semibold tracking-tight">
            {liraProject.name}
          </h2>
          <p className="mt-1 font-mono text-xs text-muted-foreground">
            {liraProject.full_name}
          </p>
          <p className="mt-4 text-base leading-7">
            {liraProject.translatedDescription?.[lang]}
          </p>
          <p className="mt-4 text-sm leading-6">{liraRole[lang]}</p>
          <p className="mt-4 text-sm leading-6 text-muted-foreground">
            {liraProject.detail?.[lang]}
          </p>
        </div>
        <LiraGallery copy={copy} lang={lang} />
      </div>

      <dl className="mt-10 grid gap-8 border-t border-border pt-6 lg:grid-cols-2 lg:gap-12">
        <div>
          <dt className="text-sm font-medium">{copy.featuresTitle}</dt>
          <dd className="mt-3">
            <ul className="list-disc space-y-1 pl-4 text-sm leading-6 text-muted-foreground marker:text-primary">
              {liraProject.features?.[lang].map((feature) => (
                <li key={feature}>{feature}</li>
              ))}
            </ul>
          </dd>
        </div>
        <div>
          <dt className="text-sm font-medium">{copy.stackTitle}</dt>
          <dd className="mt-3 font-mono text-xs leading-6 text-muted-foreground">
            {liraProject.technologies?.join(' · ')}
          </dd>
          <dd className="mt-4 flex items-center gap-2 text-sm text-muted-foreground">
            <Lock className="size-4 shrink-0" strokeWidth={1.75} />
            {copy.privateLabel}: {copy.privateNote}
          </dd>
        </div>
      </dl>
    </article>
  )
}

function PersonalProjects({
  copy,
  lang,
}: {
  copy: Copy
  lang: Lang
}): ReactNode {
  return (
    <Section title={copy.projectsHeading}>
      <div className="divide-y divide-border">
        {personalProjects.map((project) => (
          <article className="py-8 first:pt-0 last:pb-0" key={project.name}>
            <h3 className="text-base font-semibold tracking-tight">
              <a
                aria-label={`${project.name}: ${copy.open}`}
                className="inline-flex items-center gap-1.5 rounded-sm transition-colors hover:text-primary focus-visible:outline-2 focus-visible:outline-ring"
                href={`${profileUrl}/${project.name}`}
                rel="noreferrer"
                target="_blank"
              >
                {project.name}
                <ArrowUpRight className="size-4" strokeWidth={1.75} />
              </a>
            </h3>
            <p className="mt-1 text-sm leading-6">{project.summary[lang]}</p>
            <ul className="mt-3 max-w-2xl list-disc space-y-1 pl-4 text-sm leading-6 text-muted-foreground marker:text-primary">
              {project.points[lang].map((point) => (
                <li key={point}>{point}</li>
              ))}
            </ul>
            <p className="mt-3 font-mono text-xs leading-6 text-muted-foreground">
              {project.stack.join(' · ')}
            </p>
          </article>
        ))}
      </div>
    </Section>
  )
}

function ReadmeSummary({
  repo,
  copy,
}: {
  repo: Repository
  copy: Copy
}): ReactNode {
  const [open, setOpen] = useState(false)
  // Fetched only once opened, to stay within GitHub's unauthenticated rate limit.
  const { text, loading } = useReadmeExcerpt(repo.full_name, open)

  return (
    <Collapsible onOpenChange={setOpen} open={open}>
      <CollapsibleTrigger
        render={<Button className="-ml-2.5" size="sm" variant="ghost" />}
      >
        {copy.details}
        <ChevronDown className={open ? 'rotate-180' : ''} strokeWidth={1.75} />
      </CollapsibleTrigger>
      <CollapsibleContent>
        <p className="max-w-2xl pt-2 text-sm leading-6 text-muted-foreground">
          {text ?? (loading ? copy.readmeLoading : copy.readmeUnavailable)}
        </p>
      </CollapsibleContent>
    </Collapsible>
  )
}

function RepositoryRow({
  repo,
  copy,
  lang,
}: {
  repo: Repository
  copy: Copy
  lang: Lang
}): ReactNode {
  const updated = repo.updated_at
    ? new Intl.DateTimeFormat(lang, { month: 'short', year: 'numeric' }).format(
        new Date(repo.updated_at),
      )
    : null
  const topics = (repo.topics ?? []).slice(0, 6)

  return (
    <li className="py-5 first:pt-0 last:pb-0">
      <div className="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-1">
        <h3 className="min-w-0 text-base font-semibold tracking-tight">
          <a
            aria-label={`${repo.name}: ${copy.open}`}
            className="inline-flex items-center gap-1.5 rounded-sm break-all transition-colors hover:text-primary focus-visible:outline-2 focus-visible:outline-ring"
            href={repo.html_url}
            rel="noreferrer"
            target="_blank"
          >
            {repo.name}
            <ArrowUpRight className="size-4 shrink-0" strokeWidth={1.75} />
          </a>
        </h3>
        <div className="flex flex-wrap items-center gap-x-4 font-mono text-xs text-muted-foreground">
          {repo.language && <span>{repo.language}</span>}
          {repo.stargazers_count > 0 && (
            <span className="inline-flex items-center gap-1">
              <Star
                aria-label="Stars"
                className="size-3.5"
                strokeWidth={1.75}
              />
              {repo.stargazers_count}
            </span>
          )}
          {repo.forks_count > 0 && (
            <span className="inline-flex items-center gap-1">
              <GitFork
                aria-label="Forks"
                className="size-3.5"
                strokeWidth={1.75}
              />
              {repo.forks_count}
            </span>
          )}
          {repo.fork && <span>{copy.fork}</span>}
          {repo.archived && <span>{copy.archived}</span>}
          {updated && <span>{copy.updated(updated)}</span>}
        </div>
      </div>
      {repo.description && (
        <p className="mt-1 max-w-2xl text-sm leading-6 text-muted-foreground">
          {repo.description}
        </p>
      )}
      {topics.length > 0 && (
        <p className="mt-1 font-mono text-xs leading-6 text-muted-foreground">
          {topics.join(' · ')}
        </p>
      )}
      <div className="mt-2">
        <ReadmeSummary copy={copy} repo={repo} />
      </div>
    </li>
  )
}

function Portfolio(): ReactNode {
  const { language } = useLanguage()
  const lang: Lang = language === 'de' ? 'de' : 'en'
  const copy = copies[lang]

  const [repositories, setRepositories] = useState<Repository[]>([])
  const [status, setStatus] = useState<'loading' | 'ready' | 'error'>('loading')

  useEffect(() => {
    const controller = new AbortController()

    async function loadRepositories(): Promise<void> {
      try {
        const items: Repository[] = []
        let page = 1
        let batch: Repository[]
        do {
          const response = await fetch(
            `https://api.github.com/users/smilhin/repos?type=owner&sort=updated&per_page=100&page=${page}`,
            {
              headers: { Accept: 'application/vnd.github+json' },
              signal: controller.signal,
            },
          )
          if (!response.ok) throw new Error('GitHub API request failed')
          batch = (await response.json()) as Repository[]
          items.push(...batch)
          page += 1
        } while (batch.length === 100)

        setRepositories(items)
        setStatus('ready')
      } catch {
        if (!controller.signal.aborted) setStatus('error')
      }
    }

    void loadRepositories()
    return () => controller.abort()
  }, [])

  const accountRepositories =
    status === 'error'
      ? [fallbackRepository]
      : repositories.filter(
          (repo) => repo.full_name.toLowerCase() !== 'smilhin/codeburg2026-ui',
        )
  if (
    status !== 'error' &&
    !accountRepositories.some(
      (repo) => repo.full_name.toLowerCase() === 'smilhin/ganglebot',
    )
  ) {
    accountRepositories.push(fallbackRepository)
  }
  const otherRepositories = accountRepositories.filter(
    (repo) =>
      !personalProjects.some(
        (project) =>
          repo.full_name.toLowerCase() ===
          `smilhin/${project.name}`.toLowerCase(),
      ),
  )

  return (
    <div lang={lang}>
      <PageHeader
        actions={
          <Button
            nativeButton={false}
            render={<a href={profileUrl} rel="noreferrer" target="_blank" />}
            size="cta"
            variant="outline"
          >
            {copy.profile}
            <ArrowUpRight strokeWidth={1.75} />
          </Button>
        }
        aside={<PeekingFox />}
        intro={copy.intro}
        title={copy.title}
      />

      <FeaturedProject copy={copy} lang={lang} />

      <PersonalProjects copy={copy} lang={lang} />

      <Section
        description={
          status === 'loading'
            ? copy.loading
            : copy.count(otherRepositories.length)
        }
        title={copy.heading}
      >
        {status === 'error' && (
          <p className="mb-6 text-sm leading-6 text-muted-foreground">
            {copy.error}
          </p>
        )}
        <ul className="divide-y divide-border">
          {otherRepositories.map((repo) => (
            <RepositoryRow copy={copy} key={repo.id} lang={lang} repo={repo} />
          ))}
        </ul>
      </Section>
    </div>
  )
}

export const Route = createFileRoute('/_main/portfolio')({
  component: Portfolio,
})
