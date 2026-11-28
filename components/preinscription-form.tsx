'use client'

import { useState, type FormEvent } from 'react'
import { ArrowRight, CheckCircle2 } from 'lucide-react'

export function PreinscriptionForm() {
  const [prepared, setPrepared] = useState(false)

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const data = new FormData(event.currentTarget)
    const name = String(data.get('name') ?? '').trim()
    const email = String(data.get('email') ?? '').trim()
    const phone = String(data.get('phone') ?? '').trim()
    const program = String(data.get('program') ?? '')
    const message = String(data.get('message') ?? '').trim()
    const subject = `Demande de préinscription — ${name}`
    const body = [
      'Bonjour l’équipe UP KLEV,',
      '',
      'Je souhaite obtenir des informations sur une préinscription.',
      '',
      `Nom complet : ${name}`,
      `E-mail : ${email}`,
      `Téléphone : ${phone}`,
      `Domaine souhaité : ${program}`,
      '',
      'Message :',
      message || 'Aucun message complémentaire.',
      '',
      'Merci.',
    ].join('\n')

    setPrepared(true)
    window.location.href = `mailto:contact@upklev.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`
  }

  return (
    <form className="form-grid" onSubmit={handleSubmit}>
      <div className="form-field">
        <label htmlFor="preinscription-name">Nom complet *</label>
        <input id="preinscription-name" name="name" autoComplete="name" required maxLength={120} />
      </div>
      <div className="form-field">
        <label htmlFor="preinscription-email">Adresse e-mail *</label>
        <input id="preinscription-email" name="email" type="email" autoComplete="email" required maxLength={160} />
      </div>
      <div className="form-field">
        <label htmlFor="preinscription-phone">Téléphone *</label>
        <input id="preinscription-phone" name="phone" type="tel" autoComplete="tel" required maxLength={32} />
      </div>
      <div className="form-field">
        <label htmlFor="preinscription-program">Domaine souhaité *</label>
        <select id="preinscription-program" name="program" required defaultValue="">
          <option value="" disabled>Choisir un domaine</option>
          <option>Management</option>
          <option>Droit</option>
          <option>Technologie</option>
          <option>Communication</option>
          <option>Je souhaite être conseillé</option>
        </select>
      </div>
      <div className="form-field full">
        <label htmlFor="preinscription-message">Votre message</label>
        <textarea id="preinscription-message" name="message" maxLength={2000} placeholder="Parlez-nous de votre projet d’études…" />
      </div>
      <div className="form-field full">
        <label className="consent-field">
          <input type="checkbox" name="consent" required />
          <span>J’accepte que ces informations soient utilisées pour répondre à ma demande. *</span>
        </label>
      </div>
      <div className="form-field full">
        <button className="button-dark" type="submit">Préparer mon e-mail <ArrowRight size={15} /></button>
      </div>
      <p className="form-footnote full" aria-live="polite">
        {prepared ? <><CheckCircle2 size={15} /> Votre demande est prête. Finalisez l’envoi depuis votre application de messagerie.</> : 'Ce formulaire prépare un e-mail adressé à contact@upklev.com. Aucune donnée n’est enregistrée sur ce site et l’envoi nécessite votre confirmation dans votre messagerie.'}
      </p>
    </form>
  )
}
