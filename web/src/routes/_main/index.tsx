import type { ReactNode } from 'react'
import { createFileRoute } from '@tanstack/react-router'
import { ArrowUpRight } from 'lucide-react'
import { Button } from '#/components/ui/button'
import FoxMascot from '#/components/thefuchsbau-ui/FoxMascot.tsx'
import { FactList, Section } from '#/components/thefuchsbau-ui/Page.tsx'
import { useLanguage } from '#/lib/LanguageContext.tsx'

function Home(): ReactNode {
  const { language } = useLanguage()
  const copy =
    language === 'de'
      ? {
          lang: 'de',
          greeting: 'Hallo, ich bin Danyil',
          role: 'Informatikstudent.',
          intro:
            'Ich studiere in Coburg und sammle praktische Erfahrungen in der Webentwicklung. In meiner Freizeit gehören Sport und Musik dazu.',
          contact: 'Schreib mir',
          github: 'Mein GitHub-Profil',
          aboutTitle: 'Über mich',
          glanceTitle: 'Auf einen Blick',
          facts: [
            {
              label: 'Studium',
              value: 'Informatik (B.Sc.), Hochschule Coburg',
            },
            { label: 'Praxis', value: 'Praktikum Webentwicklung, wemogy GmbH' },
            { label: 'Ort', value: 'Coburg, Deutschland' },
            {
              label: 'Freizeit',
              value:
                'Joggen, Schwimmen, Fitness, Geschichte, E-Gitarre und E-Bass',
            },
          ],
          paragraphs: [
            'Ich studiere Informatik (B.Sc.) an der Hochschule Coburg. Am liebsten lerne ich praktisch und setze das Gelernte direkt um.',
            'Vor dem Studium besuchte ich das Studienkolleg in Coburg, um mich auf ein Studium in Deutschland vorzubereiten. So konnte ich mich in einer neuen Umgebung einleben und eine gute Grundlage für mein Studium schaffen.',
            'Ich bin in Uschhorod in der Ukraine aufgewachsen und lebe und studiere jetzt in Coburg. Ukrainisch ist meine Muttersprache; außerdem spreche ich Deutsch und Englisch.',
            'Außerhalb der Universität gehe ich joggen, schwimmen und ins Fitnessstudio. Außerdem liebe ich Geschichte und lese gern über die Menschen und Ereignisse, die verschiedene Zeiten und Orte geprägt haben.',
            'Musik gehört ebenfalls zu meinem Alltag: Ich spiele E-Gitarre und E-Bass und habe nach einem Studientag gern einen ganz anderen Schwerpunkt.',
          ],
        }
      : {
          lang: 'en',
          greeting: 'Hi, I’m Danyil',
          role: 'Informatics student.',
          intro:
            'I’m studying in Coburg and gaining practical experience in web development. Outside of that, I make time for sport and music.',
          contact: 'Say hello',
          github: 'Find me on GitHub',
          aboutTitle: 'About me',
          glanceTitle: 'At a glance',
          facts: [
            {
              label: 'Studies',
              value:
                'Informatics (B.Sc.), Coburg University of Applied Sciences',
            },
            {
              label: 'Experience',
              value: 'Web development intern, wemogy GmbH',
            },
            { label: 'Location', value: 'Coburg, Germany' },
            {
              label: 'Outside study',
              value:
                'Jogging, swimming, gym, history, electric guitar and bass',
            },
          ],
          paragraphs: [
            'I’m studying for a Bachelor’s degree in Informatics at Coburg University of Applied Sciences. I enjoy learning by doing, especially when I can take an idea from the classroom and put it into practice.',
            'Before university, I attended Studienkolleg in Coburg to prepare for studying in Germany. That experience helped me settle into a new place and gave me a strong start for my degree.',
            'I grew up in Uzhhorod, Ukraine, and now live and study in Coburg. Ukrainian is my native language, and I also speak German and English.',
            'Outside university, I go jogging, swim, and spend time at the gym. I also love history, and enjoy reading about the people and events that shaped different periods and places.',
            'Music is another constant for me: I play electric guitar and bass, and enjoy having something completely different to focus on after a day of study.',
          ],
        }

  return (
    <div lang={copy.lang}>
      <section className="grid items-center gap-8 border-b border-border py-12 sm:py-20 md:grid-cols-[1fr_auto] md:gap-12">
        <div className="max-w-2xl">
          <h1 className="text-4xl font-semibold leading-[1.1] tracking-tight sm:text-5xl">
            {copy.greeting}
            <span className="block text-muted-foreground">{copy.role}</span>
          </h1>
          <p className="mt-6 max-w-xl text-base leading-7 text-muted-foreground">
            {copy.intro}
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Button
              nativeButton={false}
              render={<a href="mailto:smilhindanyil@gmail.com" />}
              size="cta"
            >
              {copy.contact}
            </Button>
            <Button
              nativeButton={false}
              render={
                <a
                  href="https://github.com/smilhin"
                  rel="noreferrer"
                  target="_blank"
                />
              }
              size="cta"
              variant="outline"
            >
              {copy.github} <ArrowUpRight strokeWidth={1.75} />
            </Button>
          </div>
        </div>
        <div className="mx-auto w-48 sm:w-56 lg:mr-12 lg:w-72">
          <FoxMascot className="max-w-full" size={288} />
        </div>
      </section>

      <Section title={copy.aboutTitle}>
        <div className="max-w-2xl space-y-4 text-base leading-7 text-muted-foreground">
          {copy.paragraphs.map((paragraph) => (
            <p key={paragraph}>{paragraph}</p>
          ))}
        </div>
      </Section>

      <Section title={copy.glanceTitle}>
        <FactList items={copy.facts} />
      </Section>
    </div>
  )
}

export const Route = createFileRoute('/_main/')({ component: Home })
