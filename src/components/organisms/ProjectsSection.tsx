'use client'

import React, { useEffect, useRef } from 'react'
import { useTranslations } from 'next-intl'
import { gsap } from '@/lib/animations/gsap'
import { ProjectCard } from '@/components/molecules'
import { projects } from '@/lib/data/projects'

export function ProjectsSection() {
  const t = useTranslations('projects')
  const sectionRef = useRef<HTMLElement>(null)

  useEffect(() => {
    if (!sectionRef.current) return

    const ctx = gsap.context(() => {
      gsap.fromTo(
        sectionRef.current!.querySelectorAll('[data-reveal]'),
        { opacity: 0, y: 50 },
        {
          opacity: 1,
          y: 0,
          duration: 0.9,
          stagger: 0.1,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top 75%',
            once: true,
          },
        }
      )

      // Each card reveals on its own trigger — the section is tall enough
      // that a single section-level trigger would fire the second card off-screen
      sectionRef.current!.querySelectorAll('[data-project]').forEach((card) => {
        gsap.fromTo(
          card,
          { opacity: 0, y: 60 },
          {
            opacity: 1,
            y: 0,
            duration: 0.9,
            ease: 'power3.out',
            scrollTrigger: { trigger: card, start: 'top 85%', once: true },
          }
        )
      })
    }, sectionRef.current)

    return () => ctx.revert()
  }, [])

  return (
    <section
      id="projects"
      data-testid="projects-section"
      ref={sectionRef}
      className="pt-32 pb-16 px-6 bg-[var(--color-bg-primary)]"
    >
      <div className="max-w-7xl mx-auto">
        <p data-reveal className="text-xs font-mono text-[var(--color-accent)] uppercase tracking-widest mb-4">
          03 — {t('heading')}
        </p>
        <h2 data-reveal className="text-5xl md:text-6xl font-bold font-heading text-[var(--color-text-primary)] leading-tight mb-6">
          {t('heading')}
        </h2>
        <p data-reveal className="max-w-3xl text-[var(--color-text-muted)] leading-relaxed text-lg mb-16">
          {t('description')}
        </p>

        <div className="space-y-8">
          {projects.map((project, i) => (
            <div key={project.slug} data-project>
              <ProjectCard project={project} reversed={i % 2 === 1} />
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
