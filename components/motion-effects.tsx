'use client'

import { useEffect } from 'react'

/**
 * Lightweight motion layer: no animation dependency, no canvas and no
 * scroll-blocking listeners. Effects are progressively enhanced and respect
 * the visitor's reduced-motion preference.
 */
export function MotionEffects() {
  useEffect(() => {
    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (reduceMotion) return

    const revealTargets = document.querySelectorAll<HTMLElement>(
      '.section-heading, .intro-visual, .intro-copy, .stat, .program-card, .why-item, .campus-image, .testimonial, .news-card, .cta-panel, .route-card, .contact-method'
    )

    document.documentElement.classList.add('motion-ready')

    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible')
          observer.unobserve(entry.target)
        }
      })
    }, { threshold: 0.12, rootMargin: '0px 0px -36px 0px' })

    revealTargets.forEach((element, index) => {
      element.style.setProperty('--reveal-delay', `${Math.min(index % 4, 3) * 75}ms`)
      observer.observe(element)
    })

    const hero = document.querySelector<HTMLElement>('.hero')
    const heroImage = document.querySelector<HTMLElement>('.hero-image')
    let frame = 0

    const updateParallax = () => {
      if (!hero || !heroImage || window.innerWidth < 761) return
      const bounds = hero.getBoundingClientRect()
      if (bounds.bottom <= 0 || bounds.top >= window.innerHeight) return
      const progress = Math.max(-1, Math.min(1, -bounds.top / Math.max(bounds.height, 1)))
      heroImage.style.transform = `translate3d(0, ${progress * 72}px, 0) scale(1.12)`
    }

    const onScroll = () => {
      if (frame) return
      frame = window.requestAnimationFrame(() => {
        updateParallax()
        frame = 0
      })
    }

    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', onScroll, { passive: true })
    updateParallax()

    const tiltCards = document.querySelectorAll<HTMLElement>('.program-card, .route-card')
    const cleanups: Array<() => void> = []

    tiltCards.forEach((card) => {
      const onMove = (event: PointerEvent) => {
        if (window.innerWidth < 1000 || event.pointerType === 'touch') return
        const rect = card.getBoundingClientRect()
        const x = (event.clientX - rect.left) / rect.width
        const y = (event.clientY - rect.top) / rect.height
        const rotateY = (x - 0.5) * 5
        const rotateX = (0.5 - y) * 4
        card.style.transform = `perspective(900px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateY(-3px)`
      }
      const onLeave = () => { card.style.transform = '' }
      card.addEventListener('pointermove', onMove)
      card.addEventListener('pointerleave', onLeave)
      cleanups.push(() => {
        card.removeEventListener('pointermove', onMove)
        card.removeEventListener('pointerleave', onLeave)
      })
    })

    return () => {
      observer.disconnect()
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', onScroll)
      if (frame) window.cancelAnimationFrame(frame)
      cleanups.forEach((cleanup) => cleanup())
      document.documentElement.classList.remove('motion-ready')
    }
  }, [])

  return null
}
