import { requireAdmin } from "@/lib/admin-auth"

const modules = [
  { title: "Candidatures", description: "Consulter et suivre les dossiers d'admission.", status: "Phase suivante" },
  { title: "Formations", description: "Gérer les programmes et les périodes d'admission.", status: "Phase suivante" },
  { title: "Actualités", description: "Préparer et publier les nouvelles de l'université.", status: "Phase suivante" },
  { title: "Événements", description: "Organiser le calendrier de la vie universitaire.", status: "Phase suivante" },
]

export default async function AdminDashboardPage() {
  const session = await requireAdmin()

  return (
    <div>
      <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#a77c32]">Vue d'ensemble</p>
      <h1 className="mt-3 text-3xl font-semibold tracking-tight">Bienvenue dans l'espace UP KLEV</h1>
      <p className="mt-2 text-sm text-[#64736a]">Connecté en tant que {session.email}. Rôle : {session.role}.</p>
      <section className="mt-9 grid gap-4 sm:grid-cols-2">
        {modules.map((module) => (
          <article key={module.title} className="rounded-2xl border border-[#173c2c]/10 bg-white p-6">
            <div className="flex items-start justify-between gap-3">
              <h2 className="text-lg font-semibold">{module.title}</h2>
              <span className="rounded-full bg-[#f5f0e5] px-3 py-1 text-[11px] font-semibold text-[#8b672d]">{module.status}</span>
            </div>
            <p className="mt-2 text-sm leading-6 text-[#64736a]">{module.description}</p>
          </article>
        ))}
      </section>
      <p className="mt-8 rounded-xl border border-[#d9e2da] bg-white/70 p-4 text-sm leading-6 text-[#53645b]">
        La session et la protection serveur sont actives. Les modules métier seront connectés à PostgreSQL dans les prochaines phases ; aucune donnée fictive n'est affichée ici.
      </p>
    </div>
  )
}
