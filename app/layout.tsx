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
    icon: [
      { url: '/favicon.ico?v=3', type: 'image/x-icon', sizes: '32x32' },
      { url: '/icon.svg?v=3', type: 'image/svg+xml', sizes: 'any' },
      {
        url: '/icon-light-32x32.png?v=3',
        type: 'image/png',
        sizes: '32x32',
        media: '(prefers-color-scheme: light)',
      },
      {
        url: '/icon-dark-32x32.png?v=3',
        type: 'image/png',
        sizes: '32x32',
        media: '(prefers-color-scheme: dark)',
      },
    ],
    shortcut: '/favicon.ico?v=3',
    apple: [{ url: '/apple-icon.png?v=3', type: 'image/png', sizes: '180x180' }],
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
