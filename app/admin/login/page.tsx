import type { Metadata } from "next"
import { AdminLoginForm } from "@/components/admin-login-form"

export const metadata: Metadata = {
  title: "Connexion administrateur",
  robots: { index: false, follow: false },
}

export default function AdminLoginPage() {
  return (
    <main className="min-h-screen bg-[#f5f5f0] px-5 py-16 text-[#173c2c]">
      <div className="mx-auto flex min-h-[70vh] max-w-md flex-col justify-center">
        <a href="/" className="mb-10 text-sm font-semibold tracking-[0.18em] text-[#173c2c]">UP KLEV</a>
        <div className="rounded-3xl border border-[#173c2c]/10 bg-white p-8 shadow-[0_24px_80px_rgba(23,60,44,0.08)] sm:p-10">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#a77c32]">Espace sécurisé</p>
          <h1 className="mt-3 text-3xl font-semibold tracking-tight">Administration</h1>
          <p className="mt-3 text-sm leading-6 text-[#53645b]">Connectez-vous avec vos identifiants administrateur UP KLEV.</p>
          <div className="mt-8"><AdminLoginForm /></div>
        </div>
        <p className="mt-6 text-center text-xs text-[#718078]">Accès réservé au personnel autorisé · UP KLEV</p>
      </div>
    </main>
  )
}
