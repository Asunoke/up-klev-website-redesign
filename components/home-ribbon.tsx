'use client'

import { useEffect, useRef } from 'react'

type Point = { x: number; y: number }

function buildSmoothPath(points: Point[]) {
  if (points.length < 2) return ''

  let path = `M ${points[0].x.toFixed(1)} ${points[0].y.toFixed(1)}`

  for (let index = 0; index < points.length - 1; index += 1) {
    const previous = points[Math.max(0, index - 1)]
    const current = points[index]
    const next = points[index + 1]
    const following = points[Math.min(points.length - 1, index + 2)]

    const controlOne = {
      x: current.x + (next.x - previous.x) / 6,
      y: current.y + (next.y - previous.y) / 6,
    }
    const controlTwo = {
      x: next.x - (following.x - current.x) / 6,
      y: next.y - (following.y - current.y) / 6,
    }

    path += ` C ${controlOne.x.toFixed(1)} ${controlOne.y.toFixed(1)}, ${controlTwo.x.toFixed(1)} ${controlTwo.y.toFixed(1)}, ${next.x.toFixed(1)} ${next.y.toFixed(1)}`
  }

  return path
}

/**
 * A single scroll-drawn gold ribbon links the homepage hero to the footer.
 * The SVG is measured from the real sections so it adapts to content and viewport changes.
 */
export function HomeRibbon() {
  const svgRef = useRef<SVGSVGElement>(null)
  const shadowRef = useRef<SVGPathElement>(null)
  const edgeRef = useRef<SVGPathElement>(null)
  const ribbonRef = useRef<SVGPathElement>(null)
  const highlightRef = useRef<SVGPathElement>(null)

  useEffect(() => {
    const main = svgRef.current?.closest<HTMLElement>('.home-main')
    const signature = document.querySelector<HTMLElement>('.footer-ribbon-signature')
    const svg = svgRef.current
    const paths = [shadowRef.current, edgeRef.current, ribbonRef.current, highlightRef.current]
    const ribbon = ribbonRef.current

    if (!main || !signature || !svg || !ribbon || paths.some((path) => !path)) return

    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    const compactExperience = window.matchMedia('(max-width: 760px), (pointer: coarse)').matches
    if (compactExperience) return
    let frame = 0
    let pathLength = 0
    let canvasHeight = 0
    let mainTop = 0

    const updateProgress = () => {
      if (!pathLength) return

      const viewportLead = reduceMotion ? canvasHeight : window.innerHeight * 0.48
      const travel = Math.max(1, canvasHeight - window.innerHeight * 0.55)
      const progress = reduceMotion
        ? 1
        : Math.min(1, Math.max(0.055, (window.scrollY - mainTop + viewportLead) / travel))
      const offset = pathLength * (1 - progress)

      paths.forEach((path) => {
        if (path) path.style.strokeDashoffset = String(offset)
      })
    }

    const measure = () => {
      const width = Math.max(320, main.getBoundingClientRect().width)
      mainTop = main.getBoundingClientRect().top + window.scrollY
      const mobile = width <= 760
      const x = (ratio: number) => width * ratio
      const localTop = (element: Element) => {
        const rect = element.getBoundingClientRect()
        return rect.top + window.scrollY - mainTop
      }
      const points: Point[] = []
      const hero = main.querySelector<HTMLElement>('.hero')

      if (!hero) return

      const heroTop = localTop(hero)
      const heroHeight = hero.getBoundingClientRect().height

      // The entrance is deliberately diagonal: the ribbon sweeps into the hero,
      // then turns down the page as one continuous object.
      points.push(
        { x: x(0.77), y: heroTop - 72 },
        { x: x(0.95), y: heroTop + heroHeight * 0.22 },
        { x: x(0.76), y: heroTop + heroHeight * 0.58 },
        { x: x(0.94), y: heroTop + heroHeight * 0.94 },
      )

      const route = [
        { selector: '.intro-section', side: 0.075, y: 0.54 },
        { selector: '.stats-band', side: 0.925, y: 0.52 },
        { selector: '.academic-journey', side: 0.075, y: 0.48 },
        { selector: '.why-section', side: 0.925, y: 0.47 },
        { selector: '.campus-section', side: 0.075, y: 0.5 },
        { selector: '.testimonial-section', side: 0.925, y: 0.5 },
        { selector: '.news-section', side: 0.075, y: 0.5 },
        { selector: '.partners-band', side: 0.925, y: 0.5 },
        { selector: '.cta-section', side: 0.12, y: 0.58 },
      ]

      route.forEach(({ selector, side, y }) => {
        const section = main.querySelector<HTMLElement>(selector)
        if (!section) return
        const rect = section.getBoundingClientRect()
        points.push({
          x: x(mobile ? (side < 0.5 ? 0.045 : 0.955) : side),
          y: localTop(section) + rect.height * y,
        })
      })

      const signatureRect = signature.getBoundingClientRect()
      points.push({
        x: x(0.52),
        y: signatureRect.top + window.scrollY - mainTop + signatureRect.height * 0.5,
      })

      const pathData = buildSmoothPath(points)
      canvasHeight = Math.max(main.scrollHeight, points[points.length - 1].y + 90)
      svg.setAttribute('viewBox', `0 0 ${width.toFixed(1)} ${canvasHeight.toFixed(1)}`)
      svg.style.height = `${canvasHeight}px`

      paths.forEach((path) => {
        if (!path) return
        path.setAttribute('d', pathData)
      })

      pathLength = ribbon.getTotalLength()
      paths.forEach((path) => {
        if (!path) return
        path.style.strokeDasharray = String(pathLength)
      })

      updateProgress()
    }

    const onScroll = () => {
      if (frame) return
      frame = window.requestAnimationFrame(() => {
        updateProgress()
        frame = 0
      })
    }

    const observer = new ResizeObserver(measure)
    observer.observe(main)
    observer.observe(signature)
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', measure, { passive: true })
    window.addEventListener('load', measure, { once: true })

    measure()

    return () => {
      observer.disconnect()
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', measure)
      window.removeEventListener('load', measure)
      if (frame) window.cancelAnimationFrame(frame)
    }
  }, [])

  return (
    <svg ref={svgRef} className="home-ribbon-layer" aria-hidden="true" focusable="false">
      <defs>
        <linearGradient id="upklev-ribbon-gold" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#825914" />
          <stop offset="0.13" stopColor="#d6a936" />
          <stop offset="0.34" stopColor="#f5df91" />
          <stop offset="0.52" stopColor="#e3bd55" />
          <stop offset="0.78" stopColor="#bd8b25" />
          <stop offset="1" stopColor="#70480d" />
        </linearGradient>
        <linearGradient id="upklev-ribbon-highlight" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#fff4c5" stopOpacity="0" />
          <stop offset="0.48" stopColor="#fff8d9" stopOpacity="0.9" />
          <stop offset="1" stopColor="#fff4c5" stopOpacity="0" />
        </linearGradient>
      </defs>
      <path ref={shadowRef} className="ribbon-shadow" fill="none" stroke="#0d160f" strokeOpacity="0.5" strokeWidth="43" strokeLinecap="round" transform="translate(0 11)" />
      <path ref={edgeRef} className="ribbon-edge" fill="none" stroke="#6c4a12" strokeWidth="41" strokeLinecap="round" />
      <path ref={ribbonRef} className="ribbon-face" fill="none" stroke="url(#upklev-ribbon-gold)" strokeWidth="35" strokeLinecap="round" />
      <path ref={highlightRef} className="ribbon-highlight" fill="none" stroke="url(#upklev-ribbon-highlight)" strokeWidth="4" strokeLinecap="round" transform="translate(0 -7)" />
    </svg>
  )
}
