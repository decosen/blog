import type { RemarkPlugin } from '@astrojs/markdown-remark'
import type { Blockquote, Paragraph } from 'mdast'
import type { ContainerDirective } from 'mdast-util-directive'
// Adds the hName and hProperties fields used by remark-rehype.
import type {} from 'mdast-util-to-hast'
import { visit } from 'unist-util-visit'

const admonitionTypes = {
  note: 'NOTE',
  tip: 'TIP',
  important: 'IMPORTANT',
  warning: 'WARNING',
  caution: 'CAUTION',
}

// Extract text from directive label
function getLabelText(node: Paragraph | undefined): string {
  return node?.children
    ?.map(child => child.type === 'text' ? child.value : '')
    .join('')
    .trim() || ''
}

// Admonition Blocks
function createAdmonition(node: Blockquote | ContainerDirective, type: AdmonitionType, title: string) {
  const titleSpan = `<span class="admonition-title">${title}</span>`

  node.data ??= {}
  node.data.hName = 'blockquote'
  node.data.hProperties = {
    className: [`admonition-${type}`],
  }

  node.children.unshift({
    type: 'html',
    value: titleSpan,
  })
}

// Collapsible Sections
function createFoldSection(node: ContainerDirective, title: string) {
  const summary = `<summary>${title}</summary>`

  node.data ??= {}
  node.data.hName = 'details'

  node.children.unshift({
    type: 'html',
    value: summary,
  })
}

// Gallery Containers
function createGallery(node: ContainerDirective) {
  node.data ??= {}
  node.data.hName = 'div'
  node.data.hProperties = {
    className: ['gallery-container'],
  }
}

type AdmonitionType = keyof typeof admonitionTypes

function isAdmonitionType(value: string): value is AdmonitionType {
  return Object.hasOwn(admonitionTypes, value)
}

export const remarkContainerDirectives: RemarkPlugin<[]> = () => {
  const githubAdmonitionRegex = new RegExp(
    `^\\s*\\[!(${Object.values(admonitionTypes).join('|')})\\]\\s*`,
    'i',
  )

  return (tree) => {
    // Handle :::type[title] syntax
    visit(tree, 'containerDirective', (node) => {
      const type = node.name
      const firstChild = node.children[0]
      const labelNode = firstChild?.type === 'paragraph' && firstChild.data?.directiveLabel
        ? firstChild
        : undefined

      // Admonition Blocks
      if (isAdmonitionType(type)) {
        // Optional [title] for admonitions
        let title = admonitionTypes[type]

        if (labelNode) {
          const customTitle = getLabelText(labelNode)
          if (customTitle) {
            title = customTitle
          }
          node.children.shift()
        }

        createAdmonition(node, type, title)
        return
      }

      // Collapsible Sections
      if (type === 'fold') {
        // Require non-empty [title]
        const title = getLabelText(labelNode)
        if (!title) {
          console.warn(`:::fold syntax requires [title] brackets with non-empty content`)
          return
        }

        node.children.shift()
        createFoldSection(node, title)
        return
      }

      // Gallery Containers
      if (type === 'gallery') {
        // Remove label if exists
        if (labelNode) {
          node.children.shift()
        }

        createGallery(node)
      }
    })

    // Handle > [!TYPE] syntax
    visit(tree, 'blockquote', (node) => {
      const firstChild = node.children[0]
      const firstTextNode = firstChild && 'children' in firstChild ? firstChild.children[0] : undefined
      if (firstTextNode?.type !== 'text') {
        return
      }

      const match = firstTextNode.value.match(githubAdmonitionRegex)
      if (!match) {
        return
      }

      const type = match[1].toLowerCase()
      if (!isAdmonitionType(type)) {
        return
      }

      firstTextNode.value = firstTextNode.value.substring(match[0].length)

      createAdmonition(node, type, admonitionTypes[type])
    })
  }
}
