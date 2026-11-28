export type ProgramTrack = {
  name: string
  overview: string
  themes: string[]
}

export type AcademicProgram = {
  slug: string
  title: string
  label: string
  description: string
  intro: string
  tracks: ProgramTrack[]
}

export const academicPrograms: Record<string, AcademicProgram> = {
  management: {
    slug: 'management',
    title: 'Management',
    label: 'Gestion & organisation',
    description: 'Développez des compétences pour comprendre, organiser et accompagner les activités des organisations.',
    intro: 'Le domaine du management rassemble les parcours liés à la gestion des ressources, au fonctionnement des organisations et à la relation avec leurs marchés.',
    tracks: [
      { name: 'Comptabilité', overview: 'Un parcours pour découvrir les principes de suivi financier, d’enregistrement des opérations et de lecture des informations comptables.', themes: ['Comptabilité générale', 'Suivi des opérations', 'Lecture des états financiers'] },
      { name: 'Gestion des ressources humaines', overview: 'Un parcours orienté vers la compréhension des organisations, l’administration du personnel et l’accompagnement des équipes.', themes: ['Administration du personnel', 'Organisation du travail', 'Développement des compétences'] },
      { name: 'Marketing', overview: 'Un parcours pour étudier les marchés, comprendre les attentes des publics et structurer une démarche de communication commerciale.', themes: ['Étude des marchés', 'Comportement des consommateurs', 'Communication commerciale'] },
    ],
  },
  droit: {
    slug: 'droit',
    title: 'Droit',
    label: 'Droit & institutions',
    description: 'Explorez les enjeux juridiques et les règles qui structurent les relations entre les personnes et les organisations.',
    intro: 'Le domaine du droit permet de s’intéresser aux cadres juridiques qui accompagnent les activités économiques, les institutions et la vie en société.',
    tracks: [
      { name: 'Droit des affaires', overview: 'Un parcours pour se familiariser avec les règles juridiques qui encadrent la vie des entreprises et les échanges professionnels.', themes: ['Cadre juridique de l’entreprise', 'Relations contractuelles', 'Environnement des affaires'] },
    ],
  },
  technologie: {
    slug: 'technologie',
    title: 'Technologie',
    label: 'Informatique & réseaux',
    description: 'Construisez des bases techniques autour des systèmes informatiques, des outils numériques et des infrastructures de communication.',
    intro: 'Le domaine de la technologie regroupe les parcours mentionnés autour de l’informatique de gestion et des réseaux de télécommunications.',
    tracks: [
      { name: 'Informatique de gestion', overview: 'Un parcours qui associe les usages de l’informatique aux besoins de traitement et d’organisation de l’information dans les structures.', themes: ['Systèmes d’information', 'Outils numériques de gestion', 'Organisation des données'] },
      { name: 'Réseaux et télécommunications', overview: 'Un parcours pour découvrir les principes de connexion, de transmission et d’administration des infrastructures de communication.', themes: ['Fondamentaux des réseaux', 'Infrastructures de communication', 'Administration des systèmes'] },
    ],
  },
  communication: {
    slug: 'communication',
    title: 'Communication',
    label: 'Médias & communication',
    description: 'Découvrez les métiers de l’information, des médias et de la communication au service des organisations et de la société.',
    intro: 'Le domaine de la communication rassemble les parcours mentionnés autour de la production de l’information, des médias et de la communication des organisations.',
    tracks: [
      { name: 'Journalisme', overview: 'Un parcours pour s’intéresser à la recherche, à la vérification, à la hiérarchisation et à la transmission de l’information.', themes: ['Recherche et vérification de l’information', 'Écriture journalistique', 'Formats et médias'] },
      { name: 'Communication', overview: 'Un parcours pour comprendre comment les organisations construisent leurs messages et entretiennent le dialogue avec leurs publics.', themes: ['Stratégie de communication', 'Communication institutionnelle', 'Relations avec les publics'] },
    ],
  },
}
