import type { APIRoute } from 'astro'
import { generateOpenGraphImage } from 'astro-og-canvas'
import sharp from 'sharp'
import { base, defaultLocale, themeConfig } from '@/config'
import { ui } from '@/i18n/ui'
import { getOgImageOptions, ogImageSize } from '@/utils/og-image'

export const prerender = true

export const GET: APIRoute = async () => {
  const { site } = themeConfig
  const headers = { 'Content-Type': 'image/png' }
  const apiFlashKey = themeConfig.seo?.apiflashKey

  if (import.meta.env.PROD && apiFlashKey) {
    try {
      const screenshot = await fetch('https://api.apiflash.com/v1/urltoimage', {
        method: 'POST',
        body: new URLSearchParams({
          access_key: apiFlashKey,
          url: new URL(`${base}/`, site.url).href,
          format: 'png',
          width: String(ogImageSize.width),
          height: String(ogImageSize.height),
          ttl: '259200',
          wait_until_timeout: '10',
          no_tracking: 'true',
          fail_on_status: '400-599',
        }),
        redirect: 'error',
        signal: AbortSignal.timeout(20_000),
      })

      if (screenshot.ok && screenshot.headers.get('Content-Type')?.startsWith('image/png')) {
        const image = await screenshot.arrayBuffer()
        const { format, width, height } = await sharp(image).metadata()
        if (format === 'png' && width === ogImageSize.width && height === ogImageSize.height) {
          return new Response(image, { headers })
        }
      }
    } catch {
      // Use the same fallback for transport and provider failures.
    }
    console.warn('[ApiFlash] Screenshot unavailable; using the generated site share image.')
  }

  const { title, description } = site.i18nTitle ? ui[defaultLocale] : site
  const image = await generateOpenGraphImage(getOgImageOptions(title, description))
  return new Response(image, { headers })
}
