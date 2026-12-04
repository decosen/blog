import type { RemarkPlugin } from '@astrojs/markdown-remark'
import { toString } from 'mdast-util-to-string'
import getReadingTime from 'reading-time'

export const remarkReadingTime: RemarkPlugin<[]> = () => {
  return (tree, { data }) => {
    const textOnPage = toString(tree)
    const readingTime = getReadingTime(textOnPage)

    const astro = data.astro ??= {}
    const frontmatter = astro.frontmatter ??= {}
    frontmatter.minutes = Math.max(1, Math.round(readingTime.minutes))
  }
}
