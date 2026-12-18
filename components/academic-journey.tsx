'use client'

import { useEffect, useRef, useState, type CSSProperties } from 'react'
import Link from 'next/link'
import type { AcademicProgram } from '@/lib/academic-programs'

type AcademicJourneyProps = {
  programs: AcademicProgram[]
}

const clamp = (value: number, min = 0, max = 1) => Math.min(max, Math.max(min, value))

export function AcademicJourney({ programs }: AcademicJourneyProps) {
  const sectionRef = useRef<HTMLElement>(null)
  const [activeIndex, setActiveIndex] = useState(0)
  const activeProgram = programs[activeIndex] ?? programs[0]

  useEffect(() => {
    const section = sectionRef.current
    if (!section) return

    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    const compactExperience = window.matchMedia('(max-width: 760px), (pointer: coarse)').matches
    if (reduceMotion || compactExperience) return

    let frame = 0

    const updateScene = () => {
      const bounds = section.getBoundingClientRect()
      const scrollableDistance = Math.max(1, section.offsetHeight - window.innerHeight)
      const progress = clamp(-bounds.top / scrollableDistance)
      const coverProgress = clamp((progress - 0.035) / 0.18)
      const chapterProgress = clamp((progress - 0.20) / 0.55, 0, 0.999)
      const tunnelProgress = clamp((progress - 0.755) / 0.245)
      const easedTunnel = tunnelProgress * tunnelProgress * (3 - 2 * tunnelProgress)
      const root = section

      root.style.setProperty('--journey-progress', progress.toFixed(4))
      root.style.setProperty('--cover-progress', coverProgress.toFixed(4))
      root.style.setProperty('--tunnel-progress', easedTunnel.toFixed(4))
      root.style.setProperty('--book-opacity', (1 - easedTunnel).toFixed(4))
      root.style.setProperty('--book-scale', (1 - easedTunnel * 0.3).toFixed(4))
      root.style.setProperty('--book-y', `${easedTunnel * -7}vh`)
      root.style.setProperty('--cover-angle', `${coverProgress * -168}deg`)
      root.style.setProperty('--tunnel-z', `${easedTunnel * 560}px`)
      root.style.setProperty('--tunnel-rotation', `${easedTunnel * 9}deg`)
      root.style.setProperty('--header-opacity', (1 - easedTunnel * 1.4).toFixed(4))
      root.style.setProperty('--note-opacity', (1 - easedTunnel * 1.6).toFixed(4))
      const tunnelCopy = clamp((tunnelProgress - 0.58) / 0.32)
      root.style.setProperty('--tunnel-copy-opacity', tunnelCopy.toFixed(4))
      root.style.setProperty('--tunnel-copy-scale', (0.82 + tunnelCopy * 0.18).toFixed(4))

      const nextIndex = Math.min(
        programs.length - 1,
        Math.floor(chapterProgress * programs.length),
      )
      setActiveIndex((current) => current === nextIndex ? current : nextIndex)
    }

    const onScroll = () => {
      if (frame) return
      frame = window.requestAnimationFrame(() => {
        updateScene()
        frame = 0
      })
    }

    const observer = new ResizeObserver(updateScene)
    observer.observe(section)
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', onScroll, { passive: true })
    updateScene()

    return () => {
      observer.disconnect()
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', onScroll)
      if (frame) window.cancelAnimationFrame(frame)
    }
  }, [programs.length])

  const jumpToChapter = (index: number) => {
    const section = sectionRef.current
    if (!section) return

    const sectionTop = section.getBoundingClientRect().top + window.scrollY
    const scrollableDistance = Math.max(1, section.offsetHeight - window.innerHeight)
    const chapterProgress = 0.20 + ((index + 0.5) / programs.length) * 0.55

    window.scrollTo({
      top: sectionTop + scrollableDistance * chapterProgress,
      behavior: 'smooth',
    })
  }

  return (
    <section
      ref={sectionRef}
      id="formations"
      className="academic-journey"
      aria-labelledby="journey-title"
    >
      <div className="journey-stage">
        <div className="journey-atmosphere" aria-hidden="true">
          <div className="journey-atmosphere-grid" />
          <div className="journey-light journey-light-one" />
          <div className="journey-light journey-light-two" />
        </div>

        <header className="journey-header">
          <span className="journey-kicker">L’EXPÉRIENCE ACADÉMIQUE UP KLEV</span>
          <h2 id="journey-title">Ouvrez le champ<br /><em>des possibles.</em></h2>
          <p>Un livre. Quatre domaines. Votre prochaine trajectoire.</p>
        </header>

        <nav className="journey-chapter-nav" aria-label="Chapitres des domaines de formation">
          {programs.map((program, index) => (
            <button
              key={program.slug}
              type="button"
              className={index === activeIndex ? 'journey-chapter-dot is-active' : 'journey-chapter-dot'}
              aria-current={index === activeIndex ? 'step' : undefined}
              aria-label={`Aller au chapitre ${index + 1} : ${program.title}`}
              onClick={() => jumpToChapter(index)}
            >
              <span>0{index + 1}</span>
            </button>
          ))}
        </nav>

        <div className="journey-book-shell" aria-live="polite">
          <div className="journey-book">
            <div className="book-pages" key={activeProgram?.slug}>
              <article className="book-page book-left-page">
                <div className="book-page-topline">
                  <span>UNIVERSITÉ PRIVÉE KLEVIRE</span>
                  <span>0{activeIndex + 1} / 0{programs.length}</span>
                </div>
                <div className="book-left-content">
                  <span className="book-chapter-kicker">{activeProgram?.label}</span>
                  <span className="book-chapter-number">0{activeIndex + 1}</span>
                  <h3>{activeProgram?.title}</h3>
                  <p>{activeProgram?.description}</p>
                  <div className="book-quote-line" />
                  <p className="book-intro">{activeProgram?.intro}</p>
                </div>
                <div className="book-page-footer"><span>LE LIVRE DES POSSIBLES</span><span>UP KLEV · BAMAKO</span></div>
              </article>

              <article className="book-page book-right-page">
                <div className="book-page-topline">
                  <span>PARCOURS À EXPLORER</span>
                  <span>CHAPITRE 0{activeIndex + 1}</span>
                </div>
                <div className="book-track-list">
                  {activeProgram?.tracks.map((track, index) => (
                    <article className="book-track" key={track.name}>
                      <span className="book-track-number">0{index + 1}</span>
                      <div>
                        <h4>{track.name}</h4>
                        <p>{track.overview}</p>
                        <div className="book-track-themes">
                          {track.themes.map((theme) => <span key={theme}>{theme}</span>)}
                        </div>
                      </div>
                    </article>
                  ))}
                </div>
                <div className="book-page-footer">
                  <Link href={`/formations/${activeProgram?.slug ?? 'management'}`}>DÉCOUVRIR LE DOMAINE ↗</Link>
                  <span>UP KLEV</span>
                </div>
              </article>
            </div>

            <div className="book-cover" aria-hidden="true">
              <div className="book-cover-face book-cover-front">
                <span className="book-cover-university">UNIVERSITÉ PRIVÉE KLEVIRE · BAMAKO</span>
                <span className="book-cover-strap" />
                <div className="book-cover-emblem"><span>K</span></div>
                <div className="book-cover-title">
                  <span>LE LIVRE</span>
                  <strong>DES POSSIBLES</strong>
                </div>
                <span className="book-cover-subtitle">ÉDITION ACADÉMIQUE · EST. KLEVIRE</span>
                <span className="book-cover-corner book-cover-corner-a" />
                <span className="book-cover-corner book-cover-corner-b" />
              </div>
              <div className="book-cover-face book-cover-back">
                <span className="book-cover-back-mark">UP KLEV</span>
                <span>APPRENDRE · CONSTRUIRE · RÉUSSIR</span>
              </div>
            </div>
            <div className="book-spine" aria-hidden="true"><span>UP KLEV</span></div>
            <div className="book-page-edges" aria-hidden="true" />
          </div>
        </div>

        <div className="journey-bottom-note">
          <span className="journey-scroll-line" />
          <span>FAITES DÉFILER POUR EXPLORER</span>
        </div>

        <div className="journey-tunnel" aria-hidden="true">
          <div className="journey-tunnel-glow" />
          <div className="journey-tunnel-rings">
            {Array.from({ length: 8 }, (_, index) => (
              <span
                className="journey-tunnel-ring"
                key={index}
                style={{ '--ring-depth': `${-1850 + index * 120}px` } as CSSProperties}
              />
            ))}
          </div>
          <div className="journey-tunnel-axis" />
        </div>

        <div className="journey-tunnel-copy" aria-hidden="true">
          <span>LE SAVOIR TRACE LA VOIE</span>
          <strong>Votre avenir<br />est à écrire.</strong>
          <small>UNIVERSITÉ PRIVÉE KLEVIRE</small>
        </div>
      </div>

      <div className="journey-reduced-list">
        <div className="journey-reduced-heading">
          <span className="eyebrow">L’expérience académique UP KLEV</span>
          <h2>Ouvrez le champ des possibles.</h2>
          <p>Explorez les quatre domaines de formation et leurs parcours mentionnés.</p>
        </div>
        {programs.map((program, index) => (
          <article className="journey-reduced-chapter" key={program.slug}>
            <span>CHAPITRE 0{index + 1} · {program.label}</span>
            <h3>{program.title}</h3>
            <p>{program.description}</p>
            {program.tracks.map((track) => (
              <div className="journey-reduced-track" key={track.name}>
                <h4>{track.name}</h4>
                <p>{track.overview}</p>
                <small>{track.themes.join(' · ')}</small>
              </div>
            ))}
            <Link href={`/formations/${program.slug}`}>Explorer ce domaine ↗</Link>
          </article>
        ))}
      </div>
    </section>
  )
}
