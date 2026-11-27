import type { Metadata } from 'next'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { ArrowLeft, ArrowUpRight } from 'lucide-react'

const subjects: Record<string, { title: string; description: string; tracks: string[] }> = {
  management: { title: 'Management', description: 'Développez les compétences nécessaires pour comprendre, organiser et accompagner la performance des organisations.', tracks: ['Comptabilité', 'Gestion des ressources humaines', 'Marketing'] },
  droit: { title: 'Droit', description: 'Explorez les enjeux juridiques et les bases du droit des affaires dans un monde professionnel en évolution.', tracks: ['Droit des affaires'] },
  technologie: { title: 'Technologie', description: 'Acquérez des compétences techniques autour des systèmes informatiques, du numérique et des réseaux.', tracks: ['Informatique de gestion', 'Réseaux et télécommunications'] },
  communication: { title: 'Communication', description: 'Découvrez les métiers de l’information, des médias et de la communication au service de la société.', tracks: ['Journalisme', 'Communication'] },
}
export function generateStaticParams() { return Object.keys(subjects).map((slug) => ({ slug })) }
export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> { const { slug } = await params; return { title: subjects[slug]?.title ?? 'Formations' } }
export default async function ProgramPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params
  const program = subjects[slug]
  if (!program) notFound()
  return <main id="contenu"><section className="page-hero"><div className="page-hero-content"><div className="breadcrumb"><Link href="/">Accueil</Link> / <Link href="/formations">Formations</Link> / {program.title}</div><span className="eyebrow">Domaines de formation</span><h1>{program.title}.</h1><p>{program.description}</p></div></section><section className="page-content"><div className="content-wrap content-grid"><div><span className="eyebrow">Parcours mentionnés</span><h2>Une formation pour<br />construire la suite.</h2><p>Les parcours ci-dessous sont ceux présentés dans les informations publiques de l’université. Le programme détaillé, le niveau d’entrée, la durée et le diplôme associé sont à confirmer auprès de l’administration.</p><ul>{program.tracks.map((track) => <li key={track}>{track}</li>)}</ul><div className="note-box"><strong>À noter</strong><p>Les niveaux de diplôme, conditions d’admission et frais ne sont pas précisés ici afin de vous orienter vers des informations vérifiées.</p></div></div><aside><h3>Parlons de votre projet.</h3><p>Notre équipe peut vous renseigner sur les contenus de cours, les modalités d’inscription et les débouchés du parcours.</p><Link className="button-dark" href="/preinscription">Demander des informations <ArrowUpRight size={15} /></Link><p><Link href="/formations"><ArrowLeft size={14} /> Retour aux formations</Link></p></aside></div></section></main>
}
