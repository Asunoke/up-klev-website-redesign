"use client"

import { FormEvent, useState } from "react"
import { useRouter } from "next/navigation"

export function AdminLoginForm() {
  const router = useRouter()
  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")
  const [error, setError] = useState("")
  const [loading, setLoading] = useState(false)

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    setError("")
    setLoading(true)

    try {
      const response = await fetch("/api/admin/auth/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, password }),
        credentials: "same-origin",
      })
      const result = await response.json()
      if (!response.ok) {
        setError(result.error || "Connexion impossible. Réessayez.")
        return
      }
      router.replace(result.redirectTo || "/admin")
      router.refresh()
    } catch {
      setError("Impossible de contacter le serveur. Vérifiez votre connexion.")
    } finally {
      setLoading(false)
    }
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-5">
      <div>
        <label htmlFor="admin-email" className="mb-2 block text-sm font-medium">Adresse e-mail</label>
        <input id="admin-email" type="email" autoComplete="username" required maxLength={254} value={email} onChange={(event) => setEmail(event.target.value)} className="h-12 w-full rounded-xl border border-[#dce3dc] bg-white px-4 text-sm outline-none transition focus:border-[#2f684b] focus:ring-4 focus:ring-[#2f684b]/10" />
      </div>
      <div>
        <label htmlFor="admin-password" className="mb-2 block text-sm font-medium">Mot de passe</label>
        <input id="admin-password" type="password" autoComplete="current-password" required maxLength={1024} value={password} onChange={(event) => setPassword(event.target.value)} className="h-12 w-full rounded-xl border border-[#dce3dc] bg-white px-4 text-sm outline-none transition focus:border-[#2f684b] focus:ring-4 focus:ring-[#2f684b]/10" />
      </div>
      {error && <p role="alert" className="rounded-xl bg-red-50 px-4 py-3 text-sm text-red-700">{error}</p>}
      <button type="submit" disabled={loading} className="flex h-12 w-full items-center justify-center rounded-xl bg-[#173c2c] px-5 text-sm font-semibold text-white transition hover:bg-[#24583f] disabled:cursor-not-allowed disabled:opacity-60">
        {loading ? "Connexion…" : "Se connecter"}
      </button>
    </form>
  )
}
