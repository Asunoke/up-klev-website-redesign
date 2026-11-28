import type { Metadata } from 'next'
import Link from 'next/link'
import { ArrowRight, ArrowUpRight, BookOpen } from 'lucide-react'
import { academicPrograms } from '@/lib/academic-programs'

export const metadata: Metadata = {
  title: 'Formations',
  description: 'Explorez les domaines et parcours mentionnés par l’Université Privée Klevire à Bamako.',
}

export default function FormationsPage() {
  const programs = Object.values(academicPrograms)

  return (
    <main id="contenu">
      <section className="page-hero">
        <div className="page-hero-content">
          <div className="breadcrumb"><Link href="/">Accueil</Link> / Formations</div>
          <span className="eyebrow">Des savoirs pour l’action</span>
          <h1>Choisissez votre<br />prochaine voie.</h1>
          <p>Explorez les domaines mentionnés par l’Université Privée Klevire et échangez avec l’administration pour construire votre projet d’études.</p>
          <div className="program-hero-meta"><span><BookOpen size={15} /> 4 domaines</span><span>Management · Droit · Technologie · Communication</span></div>
        </div>
      </section>

      <section className="page-content academic-content">
        <div className="content-wrap">
          <div className="academic-intro">
            <div><span className="eyebrow">L’offre de formation</span><h2>Quatre domaines.<br />De multiples possibles.</h2></div>
            <p>Chaque domaine rassemble des parcours mentionnés dans les informations publiques de l’université. Les niveaux, diplômes, conditions d’accès et ouvertures doivent être confirmés auprès de l’administration.</p>
          </div>

          <div className="academic-domain-grid">
            {programs.map((program, index) => (
              <Link href={`/formations/${program.slug}`} className="academic-domain-card" key={program.slug}>
                <span className="academic-domain-number">0{index + 1}</span>
                <span className="academic-domain-label">{program.label}</span>
                <h3>{program.title}</h3>
                <p>{program.description}</p>
                <span className="academic-domain-count">{program.tracks.length} parcours mentionné{program.tracks.length > 1 ? 's' : ''}</span>
                <span className="academic-domain-link">Explorer le domaine <ArrowUpRight size={15} /></span>
              </Link>
            ))}
          </div>

          <div className="academic-disclaimer">
            <div className="academic-disclaimer-icon"><BookOpen size={19} /></div>
            <div><strong>Choisir avec des informations vérifiées</strong><p>Cette présentation est un guide d’orientation. Elle ne remplace pas les documents pédagogiques officiels. Contactez UP KLEV pour connaître les parcours effectivement ouverts, les diplômes délivrés, les durées, les frais et les conditions d’admission.</p></div>
          </div>

          <section className="academic-cta">
            <div><span className="eyebrow">Besoin d’être accompagné ?</span><h2>Parlons de votre projet.</h2><p>L’équipe de l’université pourra vous aider à vérifier les informations correspondant à votre situation.</p></div>
            <Link className="button-primary" href="/contact">Contacter UP KLEV <ArrowRight size={15} /></Link>
          </section>
        </div>
      </section>
    </main>
  )
}
