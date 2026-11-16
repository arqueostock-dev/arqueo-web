import type { MetadataRoute } from 'next'
import { LINKS } from '@/contenido'

export default function robots(): MetadataRoute.Robots {
  return { rules: { userAgent: '*', allow: '/' }, sitemap: `${LINKS.sitio}/sitemap.xml` }
}
