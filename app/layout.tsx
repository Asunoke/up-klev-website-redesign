import { Analytics } from '@vercel/analytics/next'
import type { Metadata, Viewport } from 'next'
import { SiteHeader } from '@/components/site-header'
import { SiteFooter } from '@/components/site-footer'
import './globals.css'

export const metadata: Metadata = {
  title: { default: 'UP KLEV — La trajectoire de la réussite', template: '%s | UP KLEV' },
  description: "Université Privée Klevire à Bamako. Des formations en management, droit, technologie et communication pour construire votre avenir professionnel.",
  generator: 'v0.app',
  openGraph: { title: 'UP KLEV — La trajectoire de la réussite', description: "Former, accompagner et propulser les talents du Mali.", locale: 'fr_ML', type: 'website' },
  icons: { icon: '/icon.svg', apple: '/apple-icon.png' },
}

export const viewport: Viewport = {
  colorScheme: 'light',
  themeColor: '#173c2c',
}

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="fr">
      <body className="antialiased">
        <a className="skip-link" href="#contenu">Aller au contenu</a>
        <SiteHeader />
        {children}
        <SiteFooter />
        {process.env.NODE_ENV === 'production' && <Analytics />}
      </body>
    </html>
  )
}
