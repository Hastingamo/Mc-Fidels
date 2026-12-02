import type { MetadataRoute } from 'next'

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    { url: 'https://www.mc-fidel.com.ng', lastModified: new Date() },
    { url: 'https://www.mc-fidel.com.ng/About', lastModified: new Date() },
  ]
}