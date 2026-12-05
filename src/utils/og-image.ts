import type { OGImageOptions } from 'astro-og-canvas'

export const ogImageSize = { width: 1200, height: 630 }

export function getOgImageOptions(title: string, description: string): OGImageOptions {
  return {
    title,
    description,
    logo: {
      path: './public/icons/og-logo.png',
      size: [250],
    },
    border: {
      color: [242, 241, 245],
      width: 20,
    },
    font: {
      title: {
        families: ['Noto Sans SC'],
        weight: 'Bold',
        color: [34, 33, 36],
        lineHeight: 1.5,
      },
      description: {
        families: ['Noto Sans SC'],
        color: [72, 71, 74],
        lineHeight: 1.5,
      },
    },
    fonts: ['./public/fonts/NotoSansSC-Bold.otf', './public/fonts/NotoSansSC-Regular.otf'],
    bgGradient: [[242, 241, 245]],
  }
}
