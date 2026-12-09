import React from 'react'
import Image from 'next/image'
import { useTranslations } from 'next-intl'
import { Icon, Tag } from '@/components/atoms'
import { trackEvent } from '@/lib/analytics'
import type { Project } from '@/lib/data/projects'

interface ProjectCardProps {
  project: Project
  /** Swaps text and preview columns on desktop so stacked cards alternate. */
  reversed?: boolean
}

function hostnameOf(url: string) {
  return new URL(url).hostname
}

function ProjectPreview({ project }: { project: Project }) {
  const hasMobileApp = project.platforms.some((p) => p === 'ios' || p === 'android')

  return (
    <div aria-hidden="true" className="relative w-full pb-8 sm:pb-10">
      {/* Browser frame */}
      <div className="relative overflow-hidden rounded-2xl border border-white/[0.08] bg-[var(--color-bg-primary)] shadow-[0_25px_60px_-20px_rgba(0,0,0,0.7)]">
        <div className="flex items-center gap-2 border-b border-white/[0.06] px-4 py-3">
          <span className="h-2.5 w-2.5 rounded-full bg-white/15" />
          <span className="h-2.5 w-2.5 rounded-full bg-white/15" />
          <span className="h-2.5 w-2.5 rounded-full bg-white/15" />
          <span className="ml-3 truncate rounded-full bg-white/[0.05] px-3 py-1 text-[10px] font-mono text-[var(--color-text-muted)]">
            {hostnameOf(project.url)}
          </span>
        </div>
        <div className="relative h-[220px] sm:h-[300px]">
          {project.image ? (
            <Image
              src={project.image}
              alt=""
              fill
              sizes="(min-width: 1024px) 560px, 90vw"
              className="object-cover object-left-top"
            />
          ) : (
            <div className="flex h-full flex-col justify-center gap-5 bg-gradient-to-br from-[rgba(16,185,129,0.14)] via-transparent to-transparent p-6 sm:p-10">
              <p className="max-w-[16ch] text-2xl sm:text-4xl font-heading font-bold leading-tight text-[var(--color-text-primary)]">
                {project.previewHeadline}
              </p>
              <div className="space-y-2">
                <span className="block h-1.5 w-3/4 rounded-full bg-white/10" />
                <span className="block h-1.5 w-1/2 rounded-full bg-white/10" />
              </div>
              <span className="h-8 w-32 rounded-full bg-[var(--color-accent)]/80" />
            </div>
          )}
        </div>
      </div>

      {/* Phone frame — only for projects that ship a native app */}
      {hasMobileApp && (
        <div
          data-testid="project-preview-phone"
          className="absolute bottom-0 right-4 sm:right-8 w-[104px] sm:w-[132px] lg:w-[156px] rounded-[1.6rem] border border-white/[0.12] bg-[var(--color-bg-secondary)] p-2 shadow-[0_20px_40px_-12px_rgba(0,0,0,0.8)]"
        >
          {project.phoneImage ? (
            // App's own background colour, so the top inset reads as part of the screen
            <div className="overflow-hidden rounded-[1.2rem] bg-[#f2f2f2] pt-2.5">
              <div className="relative aspect-[540/1115] w-full">
                <Image
                  src={project.phoneImage}
                  alt=""
                  fill
                  sizes="156px"
                  className="object-cover object-top"
                />
              </div>
            </div>
          ) : (
            <div className="rounded-[1.2rem] bg-[var(--color-bg-primary)] px-2.5 pb-4 pt-5">
              <span className="mx-auto mb-4 block h-1 w-8 rounded-full bg-white/15" />
              <span className="mb-1 block text-[8px] font-mono uppercase tracking-widest text-[var(--color-accent)]">
                On site
              </span>
              <span className="mb-3 block text-sm sm:text-base font-heading font-bold text-[var(--color-text-primary)]">
                07:42
              </span>
              <span className="mb-1.5 block h-5 rounded-md bg-white/[0.06]" />
              <span className="mb-1.5 block h-5 rounded-md bg-white/[0.06]" />
              <span className="block h-5 rounded-md bg-[var(--color-accent)]/70" />
            </div>
          )}
        </div>
      )}
    </div>
  )
}

export function ProjectCard({ project, reversed = false }: ProjectCardProps) {
  const t = useTranslations('projects')
  const key = `items.${project.slug}`
  const highlights = t.raw(`${key}.highlights`) as string[]
  const storeEntries = Object.entries(project.storeLinks ?? {}) as ['ios' | 'android', string][]

  return (
    <article
      data-testid={`molecule-project-card-${project.slug}`}
      className="relative overflow-hidden rounded-3xl border border-[rgba(16,185,129,0.12)] bg-[var(--color-bg-secondary)] p-6 sm:p-10"
    >
      <div className="grid items-center gap-10 lg:grid-cols-2 lg:gap-14">
        {/* Text */}
        <div className={reversed ? 'lg:order-2' : undefined}>
          <div className="mb-4 flex flex-wrap items-center gap-3">
            {project.featured && (
              <span className="inline-flex items-center gap-1.5 rounded-full border border-[var(--color-accent)] bg-[rgba(16,185,129,0.1)] px-3 py-1 text-[10px] font-mono uppercase tracking-widest text-[var(--color-accent)]">
                <span className="h-1.5 w-1.5 rounded-full bg-[var(--color-accent)]" />
                {t('featured')}
              </span>
            )}
            <span className="text-[10px] font-mono uppercase tracking-widest text-[var(--color-text-muted)]">
              {t(`${key}.kind`)}
            </span>
          </div>

          <h3 className="text-3xl sm:text-4xl font-heading font-bold leading-tight text-[var(--color-text-primary)]">
            {t(`${key}.title`)}
          </h3>
          <p className="mt-3 text-base sm:text-lg leading-relaxed text-[var(--color-text-muted)]">
            {t(`${key}.tagline`)}
          </p>

          <div className="my-6 h-px w-12 bg-[var(--color-accent)]" />

          <ul className="space-y-3">
            {highlights.map((item) => (
              <li
                key={item}
                className="flex items-start gap-3 text-sm leading-relaxed text-[var(--color-text-muted)]"
              >
                <span className="mt-2 h-1 w-1 flex-shrink-0 rounded-full bg-[var(--color-accent)]" />
                <span className="min-w-0 flex-1">{item}</span>
              </li>
            ))}
          </ul>

          <p className="mt-6 text-sm text-[var(--color-text-muted)]">
            <span className="mr-2 font-mono text-[10px] uppercase tracking-widest text-[var(--color-accent)]">
              {t('role')}
            </span>
            {t(`${key}.role`)}
          </p>

          <div className="mt-5 flex flex-wrap gap-2" aria-label={t('stack')}>
            {project.stack.map((tech) => (
              <Tag key={tech} variant="outline">
                {tech}
              </Tag>
            ))}
          </div>

          <div className="mt-8 flex flex-wrap items-center gap-4">
            <a
              href={project.url}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => trackEvent('project_link_click', { slug: project.slug, target: 'site' })}
              className="group inline-flex items-center gap-3 rounded-full border border-[var(--color-accent)] px-6 py-3 font-medium text-[var(--color-accent)] transition-all duration-300 hover:bg-[var(--color-accent)] hover:text-[var(--color-bg-primary)]"
            >
              {t(`${key}.cta`)}
              <Icon name="external-link" size={16} />
            </a>

            {storeEntries.map(([platform, href]) => (
              <a
                key={platform}
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => trackEvent('project_link_click', { slug: project.slug, target: platform })}
                className="inline-flex items-center rounded-full border border-[var(--color-border)] px-4 py-3 text-sm text-[var(--color-text-muted)] transition-colors duration-300 hover:border-[var(--color-accent)] hover:text-[var(--color-accent)]"
              >
                {t(`platforms.${platform}`)}
              </a>
            ))}
          </div>

          <p className="mt-4 text-xs text-[var(--color-text-muted)]">
            <span className="mr-2 font-mono uppercase tracking-widest">{t('availableOn')}</span>
            {project.platforms.map((p) => t(`platforms.${p}`)).join(' · ')}
          </p>
        </div>

        {/* Preview */}
        <div className={reversed ? 'lg:order-1' : undefined}>
          <ProjectPreview project={project} />
        </div>
      </div>
    </article>
  )
}
