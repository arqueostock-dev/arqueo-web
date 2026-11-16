import type { Metadata, Viewport } from 'next'
import { Inter } from 'next/font/google'
import { Analytics } from '@vercel/analytics/next'
import { LINKS } from '@/contenido'
import './globals.css'

const inter = Inter({ subsets: ['latin'], variable: '--font-inter', display: 'swap' })

const titulo = 'Arqueo — Stock y contabilidad sencilla para tu tienda'
const descripcion =
  'Registra una venta en un mensaje y ten tu stock y tu caja al día. Hecho para tiendas de barrio y emprendedores. Empieza gratis con el plan Start.'

export const metadata: Metadata = {
  metadataBase: new URL(LINKS.sitio),
  title: titulo,
  description: descripcion,
  alternates: { canonical: '/' },
  openGraph: {
    title: titulo,
    description: descripcion,
    url: '/',
    siteName: 'Arqueo',
    locale: 'es_CL',
    type: 'website',
  },
  twitter: { card: 'summary_large_image', title: titulo, description: descripcion },
}

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  themeColor: '#1B2A4E',
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="es-CL" className={inter.variable}>
      <body className="font-sans min-h-screen">
        {children}
        <Analytics />
      </body>
    </html>
  )
}
