import Link from 'next/link'
import { ArrowUpRight, MapPin, Phone, Mail } from 'lucide-react'

export function SiteFooter() {
  return (
    <footer className="site-footer">
      <div className="footer-ribbon-signature">
        <div className="footer-ribbon-copy"><small>UNIVERSITÉ PRIVÉE KLEVIRE</small><strong>UP KLEV</strong></div>
        <span className="footer-ribbon-motto">La trajectoire de la réussite</span>
      </div>
      <div className="footer-top">
        <div className="footer-brand-block">
          <Link href="/" className="brand footer-brand">
            <img src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/image-cgkT2hMpeU5F7aHMpbRbyKOwbhK9tI.png" alt="Logo officiel de l'Université Privée Klevire" />
            <span className="brand-copy"><strong>UP KLEV</strong><small>UNIVERSITÉ PRIVÉE KLEVIRE</small></span>
          </Link>
          <p>Former, accompagner et propulser les talents qui feront le Mali de demain.</p>
          <Link className="footer-apply" href="/preinscription">Rejoindre UP KLEV <ArrowUpRight size={16} /></Link>
        </div>
        <div className="footer-column"><h3>Explorer</h3><Link href="/universite">L'université</Link><Link href="/direction">Notre direction</Link><Link href="/campus">Campus & vie étudiante</Link><Link href="/actualites">Actualités</Link></div>
        <div className="footer-column"><h3>Étudier à UP KLEV</h3><Link href="/formations">Nos formations</Link><Link href="/admissions">Admissions</Link><Link href="/frais">Frais de scolarité</Link><Link href="/preinscription">Préinscription</Link></div>
        <div className="footer-column footer-contact"><h3>Nous trouver</h3><p><MapPin size={16} /> Sotuba ACI, à 40 m de l'EDM SA, Bamako</p><a href="tel:+22385222217"><Phone size={16} /> +223 85 22 22 17</a><a href="tel:+22376481336"><Phone size={16} /> +223 76 48 13 36</a><a href="mailto:contact@upklev.com"><Mail size={16} /> contact@upklev.com</a></div>
      </div>
      <div className="footer-bottom"><span>© {new Date().getFullYear()} Université Privée Klevire</span><span>La trajectoire de la réussite</span><Link href="/contact">Nous contacter <ArrowUpRight size={13} /></Link></div>
    </footer>
  )
}
