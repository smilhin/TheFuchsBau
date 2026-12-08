import type {
  CSSProperties,
  KeyboardEvent,
  PointerEvent,
  ReactNode,
} from 'react'
import { useEffect, useRef, useState } from 'react'
import { createPortal } from 'react-dom'
import { createFileRoute } from '@tanstack/react-router'
import {
  ArrowUpRight,
  Building2,
  Check,
  ChevronLeft,
  ChevronRight,
  Code2,
  GitFork,
  Globe2,
  Images,
  Lock,
  ShieldCheck,
  Star,
  Trophy,
  X,
} from 'lucide-react'
import { Badge } from '#/components/ui/badge.tsx'
import { Button } from '#/components/ui/button.tsx'
import { Card, CardContent, CardHeader } from '#/components/ui/card.tsx'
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
  kicker: string
  title: string
  intro: string
  award: string
  profile: string
  heading: string
  count: (total: number) => string
  loading: string
  error: string
  readmeLoading: string
  readmeUnavailable: string
  featured: string
  privateLabel: string
  privateNote: string
  updated: (date: string) => string
  publicLabel: string
  fork: string
  archived: string
  open: string
  previous: string
  next: string
  live: (current: number, total: number, name: string) => string
  footer: string
  gallery: string
  galleryClose: string
  galleryTitle: string
  galleryNoteTitle: string
  galleryNote: string
  galleryHint: string
}

const copies: Record<Lang, Copy> = {
  de: {
    kicker: 'Portfolio',
    title: 'Meine Projekte.',
    intro:
      'Ein paar Projekte, an denen ich gearbeitet habe. Den meisten Code gibt es öffentlich auf GitHub. Nur LiRa ist die Ausnahme: Das Projekt ist privat, deshalb gibt es dazu keinen Link.',
    award: '1. Platz beim Codeburg Hackathon 2026',
    profile: 'Alle Repositories auf GitHub',
    heading: 'GitHub-Projekte',
    count: (total) => `${total} Projekte`,
    loading: 'Öffentliche Repositories werden geladen …',
    error: 'GitHub ist gerade nicht erreichbar.',
    readmeLoading: 'README wird geladen …',
    readmeUnavailable: 'Mehr Details stehen im README des Repositorys.',
    featured: 'Hervorgehoben',
    privateLabel: 'Privat',
    privateNote: 'Der Quellcode ist nicht öffentlich.',
    updated: (date) => `Aktualisiert ${date}`,
    publicLabel: 'Öffentlich',
    fork: 'Fork',
    archived: 'Archiviert',
    open: 'Repository öffnen',
    previous: 'Vorheriges Projekt',
    next: 'Nächstes Projekt',
    live: (current, total, name) => `Projekt ${current} von ${total}: ${name}`,
    footer:
      'Mehr Projekte und Quellcode auf GitHub. LiRa taucht dort nicht auf, weil das Repository privat ist.',
    gallery: 'Screenshots ansehen',
    galleryClose: 'Schließen',
    galleryTitle: 'LiRa – Einblicke',
    galleryNoteTitle: 'Hinweis zum Datenschutz',
    galleryNote:
      'Aus Datenschutzgründen kann ich nur diese wenigen, eingeschränkten Screenshots zeigen. Ich habe hauptsächlich am Frontend gearbeitet, mich aber auch ein Stück weit mit dem Backend und der CAD-Anwendung beschäftigt, die den digitalen Zwilling darstellt.',
    galleryHint: 'Für Einblicke auf das Symbol klicken',
  },
  en: {
    kicker: 'Portfolio',
    title: 'My projects.',
    intro:
      "A few projects I've worked on. Most of the code is public on GitHub. LiRa is the exception: it's a private project, so there's no link to its code.",
    award: '1st place at the Codeburg Hackathon 2026',
    profile: 'All repositories on GitHub',
    heading: 'GitHub projects',
    count: (total) => `${total} projects`,
    loading: 'Loading public repositories …',
    error: 'GitHub could not be reached just now.',
    readmeLoading: 'Loading README …',
    readmeUnavailable:
      'More project details are available in the repository README.',
    featured: 'Featured',
    privateLabel: 'Private',
    privateNote: 'The source code is not public.',
    updated: (date) => `Updated ${date}`,
    publicLabel: 'Public',
    fork: 'Fork',
    archived: 'Archived',
    open: 'Open repository',
    previous: 'Previous project',
    next: 'Next project',
    live: (current, total, name) => `Project ${current} of ${total}: ${name}`,
    footer:
      'More projects and source code on GitHub. LiRa is not listed there because its repository is private.',
    gallery: 'View screenshots',
    galleryClose: 'Close',
    galleryTitle: 'LiRa – Screenshots',
    galleryNoteTitle: 'Data protection note',
    galleryNote:
      'For data protection reasons I can only show these few, limited screenshots. I mainly worked on the frontend, but also touched the backend and the CAD application that visualizes the digital twin.',
    galleryHint: 'Click the icon for a look inside',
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

/* ------------------------------------------------------------------ */
/* Fox                                                                 */
/* ------------------------------------------------------------------ */

const foxStyles = `
@keyframes fox-rise {
  0%   { transform: translateY(105%); animation-timing-function: cubic-bezier(0.16, 0.84, 0.3, 1); }
  20%  { transform: translateY(0); }
  66%  { transform: translateY(0);    animation-timing-function: cubic-bezier(0.5, 0, 0.25, 1); }
  90%  { transform: translateY(36%); }
  100% { transform: translateY(36%); }
}
@keyframes fox-tilt {
  0%, 20% { transform: rotate(0deg);  animation-timing-function: cubic-bezier(0.45, 0, 0.25, 1); }
  32%, 44% { transform: rotate(-6deg); animation-timing-function: cubic-bezier(0.45, 0, 0.25, 1); }
  56%, 64% { transform: rotate(4deg);  animation-timing-function: cubic-bezier(0.45, 0, 0.25, 1); }
  78%, 100% { transform: rotate(0deg); }
}
@keyframes fox-ear-l {
  0%, 33%  { transform: rotate(0deg); animation-timing-function: ease-out; }
  36%      { transform: rotate(-11deg); animation-timing-function: ease-in-out; }
  40%      { transform: rotate(5deg); animation-timing-function: ease-in-out; }
  44%      { transform: rotate(-4deg); animation-timing-function: ease-in-out; }
  48%      { transform: rotate(1deg); animation-timing-function: ease-in-out; }
  52%, 57% { transform: rotate(0deg); animation-timing-function: ease-out; }
  60%      { transform: rotate(-7deg); animation-timing-function: ease-in-out; }
  65%, 100% { transform: rotate(0deg); }
}
@keyframes fox-ear-r {
  0%, 37%  { transform: rotate(0deg); animation-timing-function: ease-out; }
  40%      { transform: rotate(9deg); animation-timing-function: ease-in-out; }
  44%      { transform: rotate(-4deg); animation-timing-function: ease-in-out; }
  48%      { transform: rotate(3deg); animation-timing-function: ease-in-out; }
  52%, 100% { transform: rotate(0deg); }
}
@keyframes fox-blink {
  0%, 90%, 100% { transform: scaleY(1); }
  94%           { transform: scaleY(0.08); }
}
.fox-rise {
  animation: fox-rise 8s linear 0.6s both;
}
.fox-head {
  transform-box: view-box;
  transform-origin: 100px 140px;
  animation: fox-tilt 8s linear 0.6s both;
}
.fox-ear-l, .fox-ear-r {
  transform-box: fill-box;
  transform-origin: 50% 100%;
}
.fox-ear-l { animation: fox-ear-l 8s linear 0.6s both; }
.fox-ear-r { animation: fox-ear-r 8s linear 0.6s both; }
.fox-blink {
  transform-box: fill-box;
  transform-origin: center;
  animation: fox-blink 5.5s ease-in-out 9s infinite;
}
@media (prefers-reduced-motion: reduce) {
  .fox-rise { animation: none; transform: translateY(36%); }
  .fox-head, .fox-ear-l, .fox-ear-r, .fox-blink { animation: none; }
}
`

/**
 * Sits behind the hero card: rises over its top edge, tilts its head one way
 * and then the other while its ears wiggle, then settles back down with only
 * the ears and eyes showing.
 */
function PeekingFox(): ReactNode {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute right-5 top-0 z-0 h-18 w-24 sm:right-16 sm:h-26 sm:w-[8.67rem]"
    >
      <style>{foxStyles}</style>
      <div className="fox-rise h-full w-full">
        <svg className="h-full w-full overflow-visible" viewBox="0 0 200 150">
          <defs>
            <g id="fox-ear-shape">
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

          {/* neck and chest run well below the viewBox so they stay hidden behind the card */}
          <path className="fill-primary" d="M52 122 H148 L166 200 H34 Z" />
          <path className="fill-foreground" d="M82 130 H118 L132 200 H68 Z" />

          <g className="fox-head">
            <g className="fox-ear-l">
              <use href="#fox-ear-shape" />
            </g>
            <g className="fox-ear-r">
              <g transform="translate(200 0) scale(-1 1)">
                <use href="#fox-ear-shape" />
              </g>
            </g>

            {/* cheek ruffs */}
            <path
              className="fill-primary"
              d="M32 82 Q8 90 2 114 Q22 112 38 126 Z"
            />
            <path
              className="fill-primary"
              d="M168 82 Q192 90 198 114 Q178 112 162 126 Z"
            />

            {/* head */}
            <path
              className="fill-primary"
              d="M100 34 C146 34 176 62 176 96 C176 124 144 144 100 144 C56 144 24 124 24 96 C24 62 54 34 100 34 Z"
            />
            {/* darker brow and forehead */}
            <path
              className="fill-accent"
              opacity="0.4"
              d="M100 34 C146 34 176 62 176 96 C158 74 130 66 100 66 C70 66 42 74 24 96 C24 62 54 34 100 34 Z"
            />
            {/* white lower face */}
            <path
              className="fill-foreground"
              d="M24 96 C46 98 66 106 80 118 C88 124 94 125 100 125 C106 125 112 124 120 118 C134 106 154 98 176 96 C176 124 144 144 100 144 C56 144 24 124 24 96 Z"
            />
            {/* blush */}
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

            {/* nose and mouth */}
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

            {/* left eye */}
            <g>
              <ellipse
                className="fox-blink fill-background"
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
            {/* right eye */}
            <g>
              <ellipse
                className="fox-blink fill-background"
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

function LiraGallery({ copy, lang }: { copy: Copy; lang: Lang }): ReactNode {
  const [open, setOpen] = useState(false)
  const [index, setIndex] = useState(0)
  const triggerRef = useRef<HTMLButtonElement>(null)
  const closeRef = useRef<HTMLButtonElement>(null)
  const swipeStart = useRef<number | null>(null)
  const total = liraImages.length

  const go = (next: number) => setIndex(Math.max(0, Math.min(total - 1, next)))

  useEffect(() => {
    if (!open) return undefined
    const previousOverflow = document.body.style.overflow
    const trigger = triggerRef.current
    document.body.style.overflow = 'hidden'
    closeRef.current?.focus()
    return () => {
      document.body.style.overflow = previousOverflow
      trigger?.focus()
    }
  }, [open])

  const onKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
    event.stopPropagation()
    if (event.key === 'Escape') setOpen(false)
    if (event.key === 'ArrowRight') {
      event.preventDefault()
      go(index + 1)
    }
    if (event.key === 'ArrowLeft') {
      event.preventDefault()
      go(index - 1)
    }
  }

  const current = liraImages[index]

  return (
    <>
      <Button
        aria-label={copy.gallery}
        onClick={() => {
          setIndex(0)
          setOpen(true)
        }}
        ref={triggerRef}
        size="icon"
        title={copy.gallery}
        type="button"
        variant="outline"
      >
        <Images size={18} strokeWidth={1.75} />
      </Button>

      {open &&
        createPortal(
          <div
            aria-label={copy.galleryTitle}
            aria-modal="true"
            className="fixed inset-0 z-100 flex items-center justify-center bg-black/80 p-3 backdrop-blur-sm sm:p-6"
            lang={lang}
            onClick={(event) => {
              event.stopPropagation()
              if (event.target === event.currentTarget) setOpen(false)
            }}
            onKeyDown={onKeyDown}
            onPointerDown={(event) => {
              event.stopPropagation()
              const target = event.target as HTMLElement
              swipeStart.current = target.closest('button,a')
                ? null
                : event.clientX
            }}
            onPointerUp={(event) => {
              event.stopPropagation()
              if (swipeStart.current === null) return
              const delta = event.clientX - swipeStart.current
              swipeStart.current = null
              if (Math.abs(delta) > 60) go(index + (delta < 0 ? 1 : -1))
            }}
            role="dialog"
          >
            <div className="flex max-h-full w-full max-w-4xl flex-col gap-4 overflow-y-auto rounded-2xl border border-border bg-card p-4 shadow-2xl sm:p-6">
              <div className="flex items-center justify-between gap-3">
                <h3 className="text-lg font-semibold tracking-tight sm:text-xl">
                  {copy.galleryTitle}
                </h3>
                <Button
                  aria-label={copy.galleryClose}
                  onClick={() => setOpen(false)}
                  ref={closeRef}
                  size="icon"
                  type="button"
                  variant="ghost"
                >
                  <X size={18} strokeWidth={1.75} />
                </Button>
              </div>

              <div className="flex items-center justify-center rounded-lg border border-border bg-background">
                <img
                  alt={current.alt[lang]}
                  className="max-h-[55vh] w-full select-none object-contain"
                  draggable={false}
                  key={current.src}
                  src={current.src}
                />
              </div>

              <div className="flex items-center justify-center gap-5">
                <Button
                  aria-label={copy.previous}
                  disabled={index === 0}
                  onClick={() => go(index - 1)}
                  size="icon"
                  type="button"
                  variant="outline"
                >
                  <ChevronLeft size={18} strokeWidth={1.75} />
                </Button>
                <span className="min-w-14 text-center font-mono text-sm tabular-nums text-muted-foreground">
                  {index + 1} / {total}
                </span>
                <Button
                  aria-label={copy.next}
                  disabled={index === total - 1}
                  onClick={() => go(index + 1)}
                  size="icon"
                  type="button"
                  variant="outline"
                >
                  <ChevronRight size={18} strokeWidth={1.75} />
                </Button>
              </div>
              <p className="text-center text-sm text-muted-foreground">
                {current.alt[lang]}
              </p>

              <div className="flex items-start gap-3 rounded-lg border border-border bg-background p-3 sm:p-4">
                <ShieldCheck
                  className="mt-0.5 shrink-0 text-primary"
                  size={18}
                  strokeWidth={1.75}
                />
                <div className="space-y-1">
                  <p className="text-sm font-medium">{copy.galleryNoteTitle}</p>
                  <p className="text-sm leading-6 text-muted-foreground">
                    {copy.galleryNote}
                  </p>
                </div>
              </div>
            </div>
          </div>,
          document.body,
        )}
    </>
  )
}

function RepoStats({
  repo,
  copy,
}: {
  repo: Repository
  copy: Copy
}): ReactNode {
  const hasStats = repo.stargazers_count > 0 || repo.forks_count > 0
  return (
    <div className="flex min-w-0 items-center gap-3 text-xs text-muted-foreground">
      {repo.stargazers_count > 0 && (
        <span className="inline-flex items-center gap-1.5">
          <Star size={14} strokeWidth={1.75} />
          {repo.stargazers_count}
        </span>
      )}
      {repo.forks_count > 0 && (
        <span className="inline-flex items-center gap-1.5">
          <GitFork size={14} strokeWidth={1.75} />
          {repo.forks_count}
        </span>
      )}
      {!hasStats && (
        <span className="inline-flex items-center gap-1.5">
          <Globe2 size={14} strokeWidth={1.75} />
          {repo.fork ? copy.fork : copy.publicLabel}
        </span>
      )}
      {repo.archived && <span>{copy.archived}</span>}
    </div>
  )
}

function ProjectCard({
  repo,
  copy,
  lang,
  active,
}: {
  repo: Repository
  copy: Copy
  lang: Lang
  active: boolean
}): ReactNode {
  const isLira = repo.id === 'lira'
  const { text: readmeText, loading } = useReadmeExcerpt(
    repo.full_name,
    active && !isLira,
  )

  const lead =
    repo.translatedDescription?.[lang] ??
    repo.description ??
    readmeText ??
    (loading ? copy.readmeLoading : copy.readmeUnavailable)
  const secondary =
    repo.detail?.[lang] ?? (repo.description ? readmeText : null)
  const features = repo.features?.[lang] ?? []

  const allChips = [
    ...(repo.technologies ?? []),
    ...(repo.language ? [repo.language] : []),
    ...(repo.topics ?? []),
  ]
  const chips = allChips
    .filter((chip, index) => allChips.indexOf(chip) === index)
    .slice(0, 8)

  const updated = repo.updated_at
    ? new Intl.DateTimeFormat(lang, { month: 'short', year: 'numeric' }).format(
        new Date(repo.updated_at),
      )
    : null

  return (
    <Card className="relative h-full gap-0 overflow-hidden border-border bg-card py-0 shadow-xl shadow-black/30">
      <div className="pointer-events-none absolute -right-16 -top-20 size-64 rounded-full bg-orange-500/[0.07] blur-3xl" />
      <div
        className={`relative flex h-full min-h-0 flex-col transition-opacity duration-300 motion-reduce:transition-none ${
          active ? 'opacity-100 delay-150' : 'opacity-0'
        }`}
      >
        <CardHeader className="gap-0 px-5 pt-5 sm:px-7 sm:pt-7">
          <div className="flex items-center justify-between gap-3">
            <span className="grid size-10 place-items-center rounded-lg border border-border bg-background text-primary">
              {isLira ? (
                <Building2 size={20} strokeWidth={1.75} />
              ) : (
                <Code2 size={20} strokeWidth={1.75} />
              )}
            </span>
            {isLira ? (
              <div className="flex flex-col items-end gap-3">
                <div className="flex items-center gap-2">
                  <Badge>{copy.featured}</Badge>
                  <Badge className="gap-1" variant="outline">
                    <Lock size={12} strokeWidth={1.75} />
                    {copy.privateLabel}
                  </Badge>
                </div>
                <div className="flex items-center gap-3">
                  <p className="max-w-32 text-right text-xs leading-4 text-muted-foreground sm:max-w-44 sm:text-sm sm:leading-5">
                    {copy.galleryHint}
                  </p>
                  <LiraGallery copy={copy} lang={lang} />
                </div>
              </div>
            ) : (
              updated && (
                <span className="text-xs text-muted-foreground">
                  {copy.updated(updated)}
                </span>
              )
            )}
          </div>
          <h3 className="mt-4 truncate text-2xl font-semibold tracking-tight sm:text-3xl">
            {repo.name}
          </h3>
          <p className="mt-1 truncate font-mono text-xs text-muted-foreground">
            {repo.full_name}
          </p>
          {isLira && (
            <p className="mt-3 inline-flex w-fit items-center gap-2 rounded-md border border-primary/40 bg-primary/10 px-2.5 py-1 text-xs font-medium text-primary sm:text-sm">
              <Trophy size={16} strokeWidth={1.75} />
              {copy.award}
            </p>
          )}
        </CardHeader>

        <CardContent className="flex min-h-0 flex-1 flex-col px-5 pb-5 sm:px-7 sm:pb-6">
          <div
            className="mt-4 min-h-0 flex-1 space-y-3 overflow-y-auto overscroll-contain pr-2 scrollbar-thin focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
            data-no-swipe=""
            tabIndex={active ? 0 : -1}
          >
            <p className="text-sm leading-6 text-foreground/90 sm:text-base sm:leading-7">
              {lead}
            </p>
            {secondary && (
              <p className="text-sm leading-6 text-muted-foreground">
                {secondary}
              </p>
            )}
          </div>

          {features.length > 0 && (
            <ul className="mt-4 shrink-0 space-y-1.5">
              {features.map((feature) => (
                <li
                  className="flex items-start gap-2 text-xs leading-5 text-muted-foreground sm:text-sm"
                  key={feature}
                >
                  <Check
                    className="mt-0.75 shrink-0 text-primary sm:mt-1"
                    size={14}
                    strokeWidth={1.75}
                  />
                  <span>{feature}</span>
                </li>
              ))}
            </ul>
          )}

          <div className="mt-4 flex shrink-0 flex-wrap gap-1.5 pb-4">
            {chips.map((chip, index) => (
              <Badge
                className={`rounded-md font-normal ${
                  index >= 6 ? 'hidden sm:inline-flex' : ''
                }`}
                key={chip}
                variant="secondary"
              >
                {chip}
              </Badge>
            ))}
          </div>

          <div className="flex min-h-8 shrink-0 items-center justify-between gap-3 border-t border-border pt-4">
            {isLira ? (
              <p className="flex items-center gap-2 text-xs text-muted-foreground">
                <Lock size={14} strokeWidth={1.75} />
                {copy.privateNote}
              </p>
            ) : (
              <>
                <RepoStats copy={copy} repo={repo} />
                <Button
                  className="shrink-0 gap-1.5 bg-linear-to-r from-orange-500 via-orange-600 to-red-600 text-white hover:opacity-90"
                  nativeButton={false}
                  render={
                    <a href={repo.html_url} rel="noreferrer" target="_blank" />
                  }
                  size="sm"
                >
                  {copy.open}
                  <ArrowUpRight size={14} strokeWidth={1.75} />
                </Button>
              </>
            )}
          </div>
        </CardContent>
      </div>
    </Card>
  )
}

function deckStyle(offset: number): CSSProperties {
  if (offset < 0) {
    return {
      transform: 'translateX(-70%) rotate(-9deg) scale(0.97)',
      opacity: 0,
      zIndex: 50,
      pointerEvents: 'none',
    }
  }
  const depth = Math.min(offset, 3)
  const tilt = depth === 0 ? 0 : depth % 2 === 1 ? 1.6 : -1.6
  return {
    transform: `translateY(${depth * 16}px) scale(${1 - depth * 0.05}) rotate(${tilt}deg)`,
    opacity: offset > 2 ? 0 : 1 - depth * 0.2,
    zIndex: 40 - depth,
  }
}

function setInert(element: HTMLElement | null, inert: boolean): void {
  if (element) (element as HTMLElement & { inert: boolean }).inert = inert
}

function Portfolio(): ReactNode {
  const { language } = useLanguage()
  const lang: Lang = language === 'de' ? 'de' : 'en'
  const copy = copies[lang]

  const [repositories, setRepositories] = useState<Repository[]>([])
  const [status, setStatus] = useState<'loading' | 'ready' | 'error'>('loading')
  const [activeIndex, setActiveIndex] = useState(0)
  const pointerStart = useRef<number | null>(null)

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
  const displayedRepositories = [liraProject, ...accountRepositories]
  const total = displayedRepositories.length
  const active = Math.min(activeIndex, total - 1)
  const activeRepository = displayedRepositories[active]

  const go = (index: number) =>
    setActiveIndex(Math.max(0, Math.min(total - 1, index)))

  const onKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
    if (event.key === 'ArrowRight') {
      event.preventDefault()
      go(active + 1)
    }
    if (event.key === 'ArrowLeft') {
      event.preventDefault()
      go(active - 1)
    }
  }

  const onPointerUp = (event: PointerEvent<HTMLDivElement>) => {
    if (pointerStart.current === null) return
    const delta = event.clientX - pointerStart.current
    pointerStart.current = null
    if (Math.abs(delta) > 60) go(active + (delta < 0 ? 1 : -1))
  }

  const titleWords = copy.title.split(' ')

  return (
    <div
      className="mx-auto max-w-6xl pb-12 text-foreground sm:pb-20"
      lang={lang}
    >
      <div className="relative pt-18 sm:pt-26">
        <PeekingFox />
        <section className="relative isolate z-10 overflow-hidden rounded-2xl border border-border bg-background px-5 py-10 sm:rounded-3xl sm:px-10 sm:py-16 lg:px-16 lg:py-20">
          <div className="pointer-events-none absolute -right-20 -top-20 -z-10 size-80 rounded-full bg-orange-500/10 blur-3xl sm:size-120" />
          <div className="max-w-3xl">
            <p className="text-sm font-medium text-primary">{copy.kicker}</p>
            <h1 className="mt-4 text-4xl font-semibold leading-[1.05] tracking-tight sm:mt-5 sm:text-6xl lg:text-7xl">
              {titleWords.slice(0, -1).join(' ')}{' '}
              <span className="bg-linear-to-r from-orange-500 to-red-600 bg-clip-text text-transparent">
                {titleWords.at(-1)}
              </span>
            </h1>
            <p className="mt-5 max-w-xl text-base leading-7 text-muted-foreground sm:mt-7 sm:text-lg sm:leading-8">
              {copy.intro}
            </p>
            <div className="mt-7 flex flex-wrap gap-3 sm:mt-9">
              <Button
                className="h-10 gap-2 bg-linear-to-r from-orange-500 via-orange-600 to-red-600 px-4 text-white hover:opacity-90 sm:h-11 sm:px-5"
                nativeButton={false}
                render={
                  <a href={profileUrl} rel="noreferrer" target="_blank" />
                }
              >
                <Code2 size={16} strokeWidth={1.75} /> {copy.profile}
                <ArrowUpRight size={16} strokeWidth={1.75} />
              </Button>
            </div>
          </div>
        </section>
      </div>

      <section
        aria-labelledby="repositories-heading"
        className="overflow-x-clip py-10 sm:py-16"
      >
        <div className="mb-8 border-b border-border pb-5 sm:mb-12">
          <h2
            className="text-2xl font-semibold tracking-tight sm:text-3xl"
            id="repositories-heading"
          >
            {copy.heading}
          </h2>
          <p className="mt-1.5 text-sm text-muted-foreground">
            {status === 'loading' ? copy.loading : copy.count(total)}
          </p>
        </div>

        {status === 'error' && (
          <p className="mb-6 text-sm leading-6 text-muted-foreground">
            {copy.error}{' '}
            <a
              className="text-primary underline-offset-4 hover:underline"
              href={repoUrl}
            >
              GangleBot <ArrowUpRight className="inline" size={14} />
            </a>
          </p>
        )}

        <div
          aria-roledescription="carousel"
          className="mx-auto w-full max-w-3xl touch-pan-y outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-8 focus-visible:ring-offset-background"
          onKeyDown={onKeyDown}
          onPointerDown={(event) => {
            const target = event.target as HTMLElement
            pointerStart.current = target.closest('a,button,[data-no-swipe]')
              ? null
              : event.clientX
          }}
          onPointerUp={onPointerUp}
          role="group"
          tabIndex={0}
        >
          <div className="relative isolate mb-12 h-152 sm:h-144">
            {displayedRepositories.map((repo, index) => {
              const offset = index - active
              return (
                <div
                  aria-hidden={offset !== 0}
                  aria-roledescription="slide"
                  className="absolute inset-0 origin-bottom transition-[transform,opacity] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none"
                  key={repo.id}
                  ref={(element) => setInert(element, offset !== 0)}
                  style={deckStyle(offset)}
                >
                  <ProjectCard
                    active={offset === 0}
                    copy={copy}
                    lang={lang}
                    repo={repo}
                  />
                </div>
              )
            })}
          </div>

          <div className="flex items-center justify-center gap-5">
            <Button
              aria-label={copy.previous}
              disabled={active === 0}
              onClick={() => go(active - 1)}
              size="icon"
              type="button"
              variant="outline"
            >
              <ChevronLeft size={18} strokeWidth={1.75} />
            </Button>
            <span className="min-w-14 text-center font-mono text-sm tabular-nums text-muted-foreground">
              {active + 1} / {total}
            </span>
            <Button
              aria-label={copy.next}
              disabled={active === total - 1}
              onClick={() => go(active + 1)}
              size="icon"
              type="button"
              variant="outline"
            >
              <ChevronRight size={18} strokeWidth={1.75} />
            </Button>
          </div>
          <p aria-live="polite" className="sr-only">
            {copy.live(active + 1, total, activeRepository.name)}
          </p>
        </div>
      </section>

      <footer className="flex flex-col gap-4 border-t border-border pt-6 sm:flex-row sm:items-center sm:justify-between">
        <p className="text-sm text-muted-foreground">{copy.footer}</p>
        <a
          className="font-mono text-xs text-foreground transition-colors hover:text-primary"
          href={profileUrl}
          rel="noreferrer"
          target="_blank"
        >
          @smilhin{' '}
          <ArrowUpRight className="inline" size={13} strokeWidth={1.75} />
        </a>
      </footer>
    </div>
  )
}

export const Route = createFileRoute('/_main/portfolio')({
  component: Portfolio,
})
