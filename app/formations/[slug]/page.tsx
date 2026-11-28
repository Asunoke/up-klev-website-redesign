import type { Metadata } from 'next'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { ArrowLeft, ArrowRight, ArrowUpRight, BookOpen, CheckCircle2, GraduationCap } from 'lucide-react'
import { academicPrograms } from '@/lib/academic-programs'

export function generateStaticParams() {
  return Object.keys(academicPrograms).map((slug) => ({ slug }))
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params
  const program = academicPrograms[slug]
  return {
    title: program ? `${program.title} — Formations` : 'Formations',
    description: program?.description ?? 'Découvrez les domaines de formation de l’Université Privée Klevire à Bamako.',
  }
}

const questions = [
  {
    question: 'Quels diplômes sont préparés dans ce domaine ?',
    answer: 'Les niveaux de diplôme, les intitulés officiels et les parcours ouverts pour l’année en cours doivent être confirmés auprès de l’administration de UP KLEV.',
  },
  {
    question: 'Où trouver le programme détaillé des cours ?',
    answer: 'Les thèmes présentés sur cette page sont des repères d’orientation et non un programme pédagogique officiel. Demandez à l’administration la maquette et les contenus validés pour le parcours qui vous intéresse.',
  },
  {
    question: 'Comment connaître les conditions et les frais d’inscription ?',
    answer: 'Les conditions d’accès, les dates et les frais peuvent varier selon le parcours. Contactez directement l’université pour obtenir les informations actualisées.',
  },
]

export default async function ProgramPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params
  const program = academicPrograms[slug]
  if (!program) notFound()

  return (
    <main id="contenu">
      <section className="page-hero">
        <div className="page-hero-content">
          <div className="breadcrumb"><Link href="/">Accueil</Link> / <Link href="/formations">Formations</Link> / {program.title}</div>
          <span className="eyebrow">{program.label}</span>
          <h1>{program.title}.</h1>
          <p>{program.description}</p>
          <div className="program-hero-meta"><span><BookOpen size={15} /> {program.tracks.length} parcours mentionné{program.tracks.length > 1 ? 's' : ''}</span><span><GraduationCap size={16} /> Université Privée Klevire · Bamako</span></div>
        </div>
      </section>

      <section className="page-content academic-content">
        <div className="content-wrap">
          <div className="academic-intro">
            <div>
              <span className="eyebrow">Explorer le domaine</span>
              <h2>Donnez une direction<br />à votre ambition.</h2>
            </div>
            <p>{program.intro}</p>
          </div>

          <div className="academic-track-list">
            {program.tracks.map((track, index) => (
              <article className="academic-track" key={track.name}>
                <div className="academic-track-number">0{index + 1}</div>
                <div className="academic-track-main">
                  <span className="academic-track-kicker">Parcours mentionné</span>
                  <h3>{track.name}</h3>
                  <p>{track.overview}</p>
                  <div className="academic-themes">
                    {track.themes.map((theme) => <span key={theme}><CheckCircle2 size={13} />{theme}</span>)}
                  </div>
                </div>
                <div className="academic-track-action">
                  <Link href="/preinscription">Demander des informations <ArrowUpRight size={15} /></Link>
                </div>
              </article>
            ))}
          </div>

          <div className="academic-disclaimer">
            <div className="academic-disclaimer-icon"><BookOpen size={19} /></div>
            <div>
              <strong>Une information d’orientation, pas une maquette officielle</strong>
              <p>Les parcours ci-dessus reprennent les filières mentionnées dans les informations publiques de l’université. Les thèmes associés sont indicatifs. Les programmes validés, diplômes délivrés, durées, conditions d’accès et ouvertures de parcours doivent être confirmés par l’administration.</p>
            </div>
          </div>

          <section className="academic-faq" aria-labelledby="academic-faq-title">
            <div className="academic-faq-heading">
              <span className="eyebrow">Bien préparer son choix</span>
              <h2 id="academic-faq-title">Les questions<br />à se poser.</h2>
            </div>
            <div className="academic-faq-list">
              {questions.map((item) => (
                <details className="academic-faq-item" key={item.question}>
                  <summary>{item.question}<span aria-hidden="true">+</span></summary>
                  <p>{item.answer}</p>
                </details>
              ))}
            </div>
          </section>

          <section className="academic-cta">
            <div><span className="eyebrow">Votre prochain chapitre</span><h2>Un parcours vous intéresse ?</h2><p>Échangez avec l’équipe UP KLEV pour vérifier les informations et préparer votre candidature.</p></div>
            <Link className="button-primary" href="/preinscription">Parler à l’administration <ArrowRight size={15} /></Link>
          </section>

          <Link className="academic-back-link" href="/formations"><ArrowLeft size={15} /> Retour à tous les domaines</Link>
        </div>
      </section>
    </main>
  )
}
