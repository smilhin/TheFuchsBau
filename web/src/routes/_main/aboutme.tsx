import type { ReactNode } from 'react'
import { createFileRoute, Link } from '@tanstack/react-router'
import { Button } from '#/components/ui/button.tsx'
import {
  FactList,
  PageHeader,
  Section,
} from '#/components/thefuchsbau-ui/Page.tsx'
import { PeekingFox } from '#/components/thefuchsbau-ui/PeekingFox.tsx'
import { useLanguage } from '#/lib/LanguageContext.tsx'

type Lang = 'en' | 'de'

type TimelineItem = {
  period: string
  title: string
  place: string
  body?: string
  bullets?: string[]
}

type Copy = {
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
  skills: { label: string; items: string[] }[]
  languagesTitle: string
  languages: { name: string; level: string }[]
  certTitle: string
  certName: string
  certStatus: string
  interestsTitle: string
  interestsBody: string
}

const copies: Record<Lang, Copy> = {
  de: {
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
        bullets: [
          'Benutzeroberflächen im Frontend mit TypeScript, React und shadcn/ui entwickelt',
          'End-to-End-Tests mit Playwright für nahezu die gesamte Anwendung VAULO geschrieben, über alle Bereiche und Abläufe',
          'Adobe-Plugins mit PyAutoGUI getestet und die Tests in CI/CD-Pipelines eingebunden',
          'An einem FTP-Server mitgearbeitet: Tests und Behebung kleinerer Fehler',
        ],
      },
    ],
    skillsTitle: 'Womit ich arbeite',
    skillsIntro:
      'Der Schwerpunkt liegt auf Web und Testing, dazu kommen Systemsprachen und Sicherheit.',
    skills: [
      {
        label: 'Web & Frontend',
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
        items: ['Python', 'Rust', 'C/C++', 'C#'],
      },
      {
        label: 'Datenbanken',
        items: ['PostgreSQL', 'SQLite', 'MySQL'],
      },
      {
        label: 'Web IT security',
        items: [
          'Authentication & authorization',
          'Input validation',
          'TLS',
          'Nmap, Wireshark',
          'Cryptography',
        ],
      },
      {
        label: 'Systeme & Tools',
        items: [
          'Linux',
          'Windows',
          'JetBrains IDEs',
          'VS Code',
          'Vim',
          'Microsoft Office',
          'LibreOffice',
        ],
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
  },
  en: {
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
        bullets: [
          'Built frontend user interfaces with TypeScript, React and shadcn/ui',
          'Wrote Playwright end-to-end tests for nearly the entire VAULO application, across all areas and workflows',
          'Tested Adobe plugins with PyAutoGUI and integrated the tests into CI/CD pipelines',
          'Contributed to an FTP server: testing and fixing minor bugs',
        ],
      },
    ],
    skillsTitle: 'What I work with',
    skillsIntro:
      'My focus is web and testing, with systems languages and security alongside.',
    skills: [
      {
        label: 'Web & frontend',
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
        items: ['Python', 'Rust', 'C/C++', 'C#'],
      },
      {
        label: 'Databases',
        items: ['PostgreSQL', 'SQLite', 'MySQL'],
      },
      {
        label: 'Web IT security',
        items: [
          'Authentication & authorization',
          'Input validation',
          'TLS',
          'Nmap, Wireshark',
          'Cryptography',
        ],
      },
      {
        label: 'Systems & tools',
        items: [
          'Linux',
          'Windows',
          'JetBrains IDEs',
          'VS Code',
          'Vim',
          'Microsoft Office',
          'LibreOffice',
        ],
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
  },
}

function Timeline({ items }: { items: TimelineItem[] }): ReactNode {
  return (
    <ol className="divide-y divide-border">
      {items.map((item) => (
        <li
          className="grid gap-2 py-6 first:pt-0 last:pb-0 sm:grid-cols-[11rem_1fr] sm:gap-6"
          key={`${item.title}-${item.period}`}
        >
          <p className="font-mono text-xs leading-6 text-muted-foreground">
            {item.period}
          </p>
          <div>
            <h3 className="text-base font-semibold leading-6 tracking-tight">
              {item.title}
            </h3>
            <p className="text-sm leading-6 text-muted-foreground">
              {item.place}
            </p>
            {item.body && (
              <p className="mt-2 max-w-xl text-sm leading-6 text-muted-foreground">
                {item.body}
              </p>
            )}
            {item.bullets && (
              <ul className="mt-3 max-w-xl list-disc space-y-1 pl-4 text-sm leading-6 text-muted-foreground marker:text-primary">
                {item.bullets.map((bullet) => (
                  <li key={bullet}>{bullet}</li>
                ))}
              </ul>
            )}
          </div>
        </li>
      ))}
    </ol>
  )
}

function AboutMe(): ReactNode {
  const { language } = useLanguage()
  const lang: Lang = language === 'de' ? 'de' : 'en'
  const copy = copies[lang]

  return (
    <div lang={lang}>
      <PageHeader
        actions={
          <>
            <Button
              nativeButton={false}
              render={<Link to="/portfolio" />}
              size="cta"
            >
              {copy.portfolio}
            </Button>
            <Button
              nativeButton={false}
              render={<a href="mailto:smilhindanyil@gmail.com" />}
              size="cta"
              variant="outline"
            >
              {copy.contact}
            </Button>
          </>
        }
        aside={<PeekingFox />}
        intro={copy.intro}
        title={copy.title}
      />

      <Section title={copy.experienceTitle}>
        <Timeline items={copy.experience} />
      </Section>

      <Section title={copy.educationTitle}>
        <Timeline items={copy.education} />
      </Section>

      <Section description={copy.skillsIntro} title={copy.skillsTitle}>
        <FactList
          items={copy.skills.map((group) => ({
            label: group.label,
            value: group.items.join(' · '),
          }))}
        />
      </Section>

      <Section title={copy.certTitle}>
        <FactList items={[{ label: copy.certName, value: copy.certStatus }]} />
      </Section>

      <Section title={copy.languagesTitle}>
        <FactList
          items={copy.languages.map((entry) => ({
            label: entry.name,
            value: entry.level,
          }))}
        />
      </Section>

      <Section title={copy.interestsTitle}>
        <p className="max-w-xl text-sm leading-6 text-muted-foreground">
          {copy.interestsBody}
        </p>
      </Section>
    </div>
  )
}

export const Route = createFileRoute('/_main/aboutme')({
  component: AboutMe,
})
