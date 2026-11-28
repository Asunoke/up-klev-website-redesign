import { Analytics } from '@vercel/analytics/next'
import type { Metadata, Viewport } from 'next'
import { SiteHeader } from '@/components/site-header'
import { SiteFooter } from '@/components/site-footer'
import { MotionEffects } from '@/components/motion-effects'
import './globals.css'

export const metadata: Metadata = {
  metadataBase: new URL('https://www.upklev.com'),
  title: { default: 'UP KLEV — La trajectoire de la réussite', template: '%s | UP KLEV' },
  description: "Université Privée Klevire à Bamako. Découvrez les domaines de formation, les admissions et la vie du campus UP KLEV.",
  applicationName: 'UP KLEV',
  generator: 'Next.js',
  openGraph: {
    title: 'UP KLEV — La trajectoire de la réussite',
    description: "Former, accompagner et propulser les talents du Mali.",
    url: 'https://www.upklev.com',
    siteName: 'Université Privée Klevire',
    locale: 'fr_ML',
    type: 'website',
    images: [{ url: '/upklev-campus.png', width: 1600, height: 900, alt: 'Campus de l’Université Privée Klevire à Bamako' }],
  },
  twitter: { card: 'summary_large_image', title: 'UP KLEV — La trajectoire de la réussite', description: 'Université Privée Klevire · Bamako, Mali', images: ['/upklev-campus.png'] },
  icons: {
    icon: [{ url: '/icon.svg', type: 'image/svg+xml' }],
    apple: 'https://hebbkx1anhila5yf.public.blob.vercel-storage.com/image-cgkT2hMpeU5F7aHMpbRbyKOwbhK9tI.png',
  },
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
        <MotionEffects />
        {process.env.NODE_ENV === 'production' && <Analytics />}
      </body>
    </html>
  )
}
