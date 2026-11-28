import { requireAdmin } from "@/lib/admin-auth"

export default async function ProtectedAdminLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  const session = await requireAdmin()

  return (
    <div className="min-h-screen bg-[#f5f5f0] text-[#173c2c]">
      <header className="border-b border-[#173c2c]/10 bg-white">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-4 px-5 py-4">
          <a href="/admin" className="font-semibold tracking-[0.14em]">UP KLEV <span className="font-normal tracking-normal text-[#a77c32]">/ Administration</span></a>
          <div className="flex items-center gap-4 text-sm">
            <span className="hidden text-[#64736a] sm:inline">{session.email} · {session.role}</span>
            <form action="/api/admin/auth/logout" method="post">
              <button formAction={undefined} type="button" onClick={undefined} className="hidden">Déconnexion</button>
            </form>
            <form action="/admin/logout" method="post">
              <button type="submit" className="rounded-lg border border-[#173c2c]/15 px-3 py-2 font-medium hover:bg-[#f5f5f0]">Déconnexion</button>
            </form>
          </div>
        </div>
      </header>
      <main className="mx-auto max-w-7xl px-5 py-10">{children}</main>
    </div>
  )
}
