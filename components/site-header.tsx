'use client'

import { useEffect, useState } from 'react'
import Link from 'next/link'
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

  useEffect(() => {
    const updateHeader = () => setScrolled(window.scrollY > 24)
    updateHeader()
    window.addEventListener('scroll', updateHeader, { passive: true })
    return () => window.removeEventListener('scroll', updateHeader)
  }, [])

  return (
    <header className={`site-header ${scrolled ? 'is-scrolled' : ''}`}>
      <div className="header-inner">
        <Link href="/" className="brand" aria-label="UP KLEV, accueil" onClick={() => setOpen(false)}>
          <img src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/image-cgkT2hMpeU5F7aHMpbRbyKOwbhK9tI.png" alt="Logo officiel de l'Université Privée Klevire" />
          <span className="brand-copy"><strong>UP KLEV</strong><small>UNIVERSITÉ PRIVÉE KLEVIRE</small></span>
        </Link>
        <nav className="desktop-nav" aria-label="Navigation principale">
          {links.map((link) => <Link href={link.href} key={link.href}>{link.label}</Link>)}
        </nav>
        <Link className="header-cta" href="/preinscription">Préinscription <ArrowUpRight size={15} /></Link>
        <button className="menu-toggle" type="button" aria-label={open ? 'Fermer le menu' : 'Ouvrir le menu'} aria-expanded={open} onClick={() => setOpen(!open)}>
          {open ? <X /> : <Menu />}
        </button>
      </div>
      <nav className={`mobile-nav ${open ? 'is-open' : ''}`} aria-label="Navigation mobile" aria-hidden={!open}>
        <span className="mobile-nav-kicker">Université Privée Klevire · Bamako</span>
        {links.map((link, index) => <Link href={link.href} key={link.href} onClick={() => setOpen(false)}><span>0{index + 1}</span>{link.label}</Link>)}
        <Link className="mobile-apply" href="/preinscription" onClick={() => setOpen(false)}>Commencer ma préinscription <ArrowUpRight size={18} /></Link>
      </nav>
    </header>
  )
}
