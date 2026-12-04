import type { RehypePlugin } from '@astrojs/markdown-remark'
import { visit } from 'unist-util-visit'

export const rehypeExternalLinks: RehypePlugin<[]> = () => {
  return (tree) => {
    visit(tree, 'element', (node) => {
      const href = node.properties.href
      if (node.tagName === 'a' && typeof href === 'string') {
        if (/^(?:https?:|\/\/)/.test(href)) {
          node.properties.target = '_blank'
          node.properties.rel = ['noopener', 'noreferrer']

          // Add Umami outbound link tracking
          node.properties.dataUmamiEvent = 'outbound-link-click'
          node.properties.dataUmamiEventUrl = href
        }
      }
    })
  }
}
