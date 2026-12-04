import type { AstroIntegration } from 'astro'
import { copyFile, cp, mkdir } from 'node:fs/promises'

export const twikooAssets = {
  name: 'twikoo-assets',
  hooks: {
    async 'astro:config:setup'({ command, config }) {
      if (command !== 'dev' && command !== 'build') {
        return
      }

      // Twikoo loads locales from a subdirectory of its asset base URL.
      const source = new URL('.', import.meta.resolve('twikoo'))
      const target = new URL('twikoo/', config.publicDir)
      await mkdir(target, { recursive: true })
      await Promise.all([
        copyFile(new URL('twikoo.css', source), new URL('twikoo.css', target)),
        copyFile(new URL('twikoo.nocss.js', source), new URL('twikoo.nocss.js', target)),
        cp(new URL('locales/', source), new URL('locales/', target), { recursive: true }),
      ])
    },
  },
} satisfies AstroIntegration
