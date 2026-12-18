import Link from 'next/link'
import { HomeRibbon } from '@/components/home-ribbon'
import { ArrowDown, ArrowRight, ArrowUpRight, BookOpen, BriefcaseBusiness, Landmark, Laptop, Megaphone } from 'lucide-react'

const programs = [
  { name: 'Management', text: 'Des compétences concrètes pour entreprendre, piloter et faire grandir les organisations.', icon: BriefcaseBusiness, href: '/formations/management' },
  { name: 'Droit', text: 'Comprendre les règles, défendre les droits et accompagner les transformations.', icon: Landmark, href: '/formations/droit' },
  { name: 'Technologie', text: 'Des savoir-faire numériques et techniques au service des besoins de demain.', icon: Laptop, href: '/formations/technologie' },
  { name: 'Communication', text: 'Informer, raconter et connecter les idées aux publics qui comptent.', icon: Megaphone, href: '/formations/communication' },
]
const reasons = [
  ['01', 'Des formations tournées vers l’emploi', 'Des enseignements pensés pour relier les acquis académiques aux réalités du monde professionnel.'],
  ['02', 'Un accompagnement de proximité', 'Une communauté qui accompagne chaque étudiant dans la construction de son parcours.'],
  ['03', 'Un cadre propice à l’apprentissage', 'Des espaces d’étude, des salles informatiques et des lieux de vie au cœur du campus.'],
]

export default function HomePage() {
  return (
    <main id="contenu" className="home-main">
      <HomeRibbon />
      <section className="hero" aria-labelledby="hero-title">
        <div className="hero-image" aria-hidden="true" />
        <div className="hero-content">
          <span className="eyebrow">Université Privée Klevire · Bamako</span>
          <h1 id="hero-title">La trajectoire<br />de la <em>réussite.</em></h1>
          <p className="hero-description">Plus qu’une université, une vision d’excellence et d’avenir. Ici, votre potentiel rencontre les métiers de demain.</p>
          <div className="hero-actions"><Link className="button-primary" href="/formations">Découvrir nos formations <ArrowRight size={16} /></Link><Link className="button-outline" href="/preinscription">Nous rejoindre <ArrowUpRight size={15} /></Link></div>
        </div>
        <a className="hero-note" href="#universite" aria-label="Défiler vers la présentation">Défiler pour découvrir <ArrowDown size={13} /></a>
      </section>

      <section id="universite" className="section section-inner intro-section">
        <div className="intro-visual"><img src="/upklev-campus.png" alt="Étudiants avançant sur un campus arboré à Bamako" /><span className="visual-caption">Sotuba ACI · Bamako, Mali</span></div>
        <div className="intro-copy"><span className="eyebrow">Rejoignez le mouvement UP KLEV</span><h2>Former des diplômés.<br /><em>Faire émerger</em> des leaders.</h2><p>À l’Université Privée Klevire, chaque étudiant s’engage au cœur de sa mission : apprendre, grandir et contribuer. Nous vous accompagnons vers votre plein potentiel dans une communauté dynamique, exigeante et tournée vers l’avenir.</p><p>Choisir UP KLEV, c’est choisir l’excellence, l’innovation et un avenir solide.</p><Link className="button-dark" href="/universite">Découvrir l’université <ArrowUpRight size={15} /></Link></div>
      </section>

      <section className="stats-band" aria-label="Le complexe Klevire en repères"><div className="stats-inner"><div className="stat"><strong>4</strong><span>Domaines de formation</span></div><div className="stat"><strong>Bamako</strong><span>Campus à Sotuba ACI</span></div><div className="stat"><strong>Pro</strong><span>Formations orientées emploi</span></div><div className="stat"><strong>À vous</strong><span>Un accompagnement de proximité</span></div></div></section>

      <section className="section program-section" id="formations"><div className="section-inner"><div className="section-heading"><div><span className="eyebrow">Apprendre pour agir</span><h2>Les domaines qui<br />ouvrent des voies.</h2></div><p>Une offre de formation au croisement des aspirations des étudiants et des réalités du marché.</p></div><div className="program-grid">{programs.map((item, index) => { const Icon = item.icon; return <Link href={item.href} className="program-card" key={item.name}><span className="card-index">0{index + 1} <Icon size={19} /></span><h3>{item.name}</h3><p>{item.text}</p><span className="card-link">Explorer le domaine <ArrowUpRight size={13} /></span></Link> })}</div><div style={{ marginTop: 27 }}><Link className="button-dark" href="/formations">Toutes les formations <ArrowRight size={15} /></Link></div></div></section>

      <section className="section why-section"><div className="section-inner"><div className="section-heading"><div><span className="eyebrow">L’expérience Klevire</span><h2>Un cadre pour aller<br />plus loin.</h2></div><p>Une expérience universitaire qui associe rigueur, accompagnement et ouverture sur le monde professionnel.</p></div><div className="why-grid">{reasons.map(([number, title, text]) => <article className="why-item" key={number}><span>{number}</span><h3>{title}</h3><p>{text}</p></article>)}</div></div></section>

      <section className="section campus-section"><div className="section-inner"><div className="section-heading"><div><span className="eyebrow">La vie à UP KLEV</span><h2>Apprendre, vivre,<br />se révéler.</h2></div><p>Un campus à taille humaine pour faire place aux rencontres, aux idées et à l’ambition.</p></div><div className="campus-grid"><div className="campus-image"><img src="/upklev-campus.png" alt="Allée arborée du campus universitaire" /><span>Un campus au cœur de Bamako</span></div><div className="campus-image"><img src="/upklev-campus.png" alt="Architecture contemporaine sur le campus" style={{ objectPosition: '70% center' }} /><span>Un cadre d’étude stimulant</span></div><div className="campus-image"><img src="/upklev-campus.png" alt="Étudiants se retrouvant sur le campus" style={{ objectPosition: 'left center' }} /><span>Une communauté qui vous ressemble</span></div></div></div></section>

      <section className="section testimonial-section"><div className="section-inner"><div className="section-heading"><div><span className="eyebrow">Paroles de Kleviriens</span><h2>Leurs parcours,<br />leurs mots.</h2></div><p>Des expériences partagées par des diplômés de l’Université Privée Klevire.</p></div><div className="testimonial-grid"><article className="testimonial"><div className="quote-mark">“</div><blockquote>Le Master de Gestion des Ressources Humaines m’a permis d’acquérir de solides connaissances théoriques et pratiques. Grâce à cette formation, j’ai trouvé rapidement un emploi dans une multinationale.</blockquote><cite>Diplômée · Gestion des ressources humaines</cite></article><article className="testimonial"><div className="quote-mark">“</div><blockquote>L’UP KLEV m’a aidé à devenir un expert en réseaux et télécommunication. Klevire offre une merveilleuse expérience d’apprentissage et de développement professionnel.</blockquote><cite>Diplômé · Réseaux et télécommunications</cite></article></div></div></section>

      <section className="section news-section"><div className="section-inner"><div className="section-heading"><div><span className="eyebrow">Le journal de l’université</span><h2>La vie du campus.</h2></div><Link className="button-dark" href="/actualites">Toutes les actualités <ArrowRight size={15} /></Link></div><div className="news-grid"><article className="news-card"><span>Vie universitaire</span><h3>Une communauté engagée pour la réussite de chacun</h3><p>À UP KLEV, l’expérience étudiante se construit ensemble, au quotidien.</p></article><article className="news-card"><span>Formations</span><h3>Des filières en phase avec les métiers de demain</h3><p>Management, droit, technologie et communication : explorez les domaines qui vous ressemblent.</p></article><article className="news-card"><span>Admissions</span><h3>Votre prochaine étape commence ici</h3><p>Retrouvez les informations utiles pour préparer votre candidature.</p></article></div></div></section>

      <section className="partners-band"><div className="partners-inner"><p>Nos domaines d’expertise</p><span>Management</span><span>Droit</span><span>Technologie</span><span>Communication</span></div></section>
      <section className="cta-section"><div className="cta-panel"><span className="eyebrow">Le prochain chapitre est à vous</span><h2>Votre avenir commence par un choix.</h2><p>Faites le premier pas vers une formation qui vous ressemble. L’équipe UP KLEV vous accompagne dans votre démarche.</p><Link className="button-primary" href="/preinscription">Démarrer ma préinscription <ArrowUpRight size={15} /></Link></div></section>
    </main>
  )
}
