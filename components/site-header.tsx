'use client'

import { useEffect, useState } from 'react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { ArrowUpRight, Menu, X } from 'lucide-react'

const links = [
  { href: '/', label: 'Accueil' },
  { href: '/universite', label: "L'université" },
  { href: '/formations', label: 'Formations' },
  { href: '/admissions', label: 'Admissions' },
  { href: '/actualites', label: 'Actualités' },
  { href: '/contact', label: 'Contact' },
]

export function SiteHeader() {
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const pathname = usePathname()

  useEffect(() => {
    let frame = 0
    let previous = false
    const updateHeader = () => {
      if (frame) return
      frame = window.requestAnimationFrame(() => {
        const next = window.scrollY > 24
        if (next !== previous) {
          previous = next
          setScrolled(next)
        }
        frame = 0
      })
    }
    updateHeader()
    window.addEventListener('scroll', updateHeader, { passive: true })
    return () => {
      window.removeEventListener('scroll', updateHeader)
      if (frame) window.cancelAnimationFrame(frame)
    }
  }, [])

  useEffect(() => {
    if (!open) return
    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setOpen(false)
    }
    window.addEventListener('keydown', closeOnEscape)
    return () => {
      document.body.style.overflow = previousOverflow
      window.removeEventListener('keydown', closeOnEscape)
    }
  }, [open])

  useEffect(() => {
    setOpen(false)
  }, [pathname])

  return (
    <header className={'site-header ' + (scrolled ? 'is-scrolled' : '') + (open ? ' menu-open' : '')}>
      <div className="header-inner">
        <Link href="/" className="brand" aria-label="UP KLEV, accueil" onClick={() => setOpen(false)}>
          <img src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/image-cgkT2hMpeU5F7aHMpbRbyKOwbhK9tI.png" alt="Logo officiel de l'Université Privée Klevire" />
          <span className="brand-copy"><strong>UP KLEV</strong><small>UNIVERSITÉ PRIVÉE KLEVIRE</small></span>
        </Link>
        <nav className="desktop-nav" aria-label="Navigation principale">
          {links.map((link) => {
            const active = link.href === '/' ? pathname === '/' : pathname === link.href || pathname.startsWith(link.href + '/')
            return <Link href={link.href} key={link.href} aria-current={active ? 'page' : undefined}>{link.label}</Link>
          })}
        </nav>
        <Link className="header-cta" href="/preinscription">Préinscription <ArrowUpRight size={15} /></Link>
        <button className="menu-toggle" type="button" aria-label={open ? 'Fermer le menu' : 'Ouvrir le menu'} aria-expanded={open} aria-controls="mobile-primary-navigation" onClick={() => setOpen((value) => !value)}>
          {open ? <X /> : <Menu />}
        </button>
      </div>
      <nav id="mobile-primary-navigation" className={'mobile-nav ' + (open ? 'is-open' : '')} aria-label="Navigation mobile" aria-hidden={!open}>
        <span className="mobile-nav-kicker">Université Privée Klevire · Bamako</span>
        {links.map((link, index) => {
          const active = link.href === '/' ? pathname === '/' : pathname === link.href || pathname.startsWith(link.href + '/')
          return <Link href={link.href} key={link.href} aria-current={active ? 'page' : undefined} onClick={() => setOpen(false)}><span>0{index + 1}</span>{link.label}</Link>
        })}
        <Link className="mobile-apply" href="/preinscription" onClick={() => setOpen(false)}>Commencer ma préinscription <ArrowUpRight size={18} /></Link>
      </nav>
    </header>
  )
}
