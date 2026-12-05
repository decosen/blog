import { defaultLocale, themeConfig } from '@/config'
import { langMap } from '@/i18n/config'
import { ui } from '@/i18n/ui'

export function GET() {
  const { title, i18nTitle } = themeConfig.site
  const name = i18nTitle ? ui[defaultLocale].title : title

  return Response.json(
    {
      id: './',
      name,
      short_name: name,
      lang: langMap[defaultLocale][0],
      start_url: './',
      scope: './',
      display: 'standalone',
      theme_color: '#263c4b',
      background_color: '#f2f1f5',
      icons: [
        { src: './icons/app-192.png', sizes: '192x192', type: 'image/png' },
        { src: './icons/app-512.png', sizes: '512x512', type: 'image/png' },
      ],
    },
    { headers: { 'Content-Type': 'application/manifest+json' } },
  )
}
