import { pluginLineNumbers } from '@expressive-code/plugin-line-numbers'
import { defineEcConfig } from 'astro-expressive-code'
import ecTwoslash from 'expressive-code-twoslash'

export default defineEcConfig({
  themes: ['github-light', 'github-dark'],
  useDarkModeMediaQuery: false,
  themeCssRoot: 'html',
  themeCssSelector: (theme) => (theme.type === 'dark' ? '.dark' : false),
  plugins: [
    pluginLineNumbers(),
    ecTwoslash({
      instanceConfigs: {
        twoslash: {
          languages: ['ts', 'tsx'],
          explicitTrigger: true,
        },
      },
    }),
  ],
})
