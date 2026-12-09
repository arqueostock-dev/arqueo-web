import type { MetadataRoute } from 'next'
import { LINKS } from '@/contenido'

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    { url: LINKS.sitio, changeFrequency: 'monthly', priority: 1 },
    { url: `${LINKS.sitio}/privacidad`, changeFrequency: 'yearly', priority: 0.3 },
    { url: `${LINKS.sitio}/terminos`, changeFrequency: 'yearly', priority: 0.3 },
  ]
}
