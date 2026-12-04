import type { RehypePlugin } from '@astrojs/markdown-remark'
import type { Element } from 'hast'
import { visit } from 'unist-util-visit'

function createFigure(imgNode: Element, isInGallery = false): Element {
  const altText = imgNode.properties.alt
  const caption = typeof altText === 'string' && !altText.startsWith('_') ? altText : ''
  const shouldSkipCaption = !caption
  if (shouldSkipCaption && !isInGallery) {
    return imgNode
  }

  const children: Element['children'] = [imgNode]

  if (!shouldSkipCaption) {
    children.push({
      type: 'element',
      tagName: 'figcaption',
      properties: {},
      children: [{ type: 'text', value: caption }],
    })
  }

  return {
    type: 'element',
    tagName: 'figure',
    properties: isInGallery ? { className: ['gallery-item'] } : {},
    children,
  }
}

export const rehypeImageProcessor: RehypePlugin<[]> = () => {
  return (tree) => {
    visit(tree, 'element', (node, index, parent) => {
      // Skip non-paragraph elements, empty paragraphs, and orphaned nodes
      if (node.tagName !== 'p' || node.children.length === 0 || !parent || index === undefined) {
        return
      }

      // Collect images from paragraph
      const imgNodes: Element[] = []
      for (const child of node.children) {
        if (child.type === 'element' && child.tagName === 'img') {
          imgNodes.push(child)
        }
        else if (child.type !== 'text' || child.value.trim() !== '') {
          return // Skip paragraphs with non-image content
        }
      }

      if (imgNodes.length === 0) {
        return
      }

      const className = parent.type === 'element' ? parent.properties.className : undefined
      const isInGallery = (typeof className === 'string' || Array.isArray(className))
        && className.includes('gallery-container')

      // Gallery container: convert images to figures
      if (isInGallery) {
        const figures = imgNodes.map(imgNode => createFigure(imgNode, true))
        parent.children.splice(index, 1, ...figures)
        return
      }

      // Single image: convert to figure in non-gallery containers
      if (imgNodes.length === 1) {
        const figure = createFigure(imgNodes[0], false)
        if (figure !== imgNodes[0]) {
          // Only replace if conversion happened
          node.tagName = 'figure'
          node.properties = figure.properties
          node.children = figure.children
        }
        return
      }

      // Multiple images: unwrap in non-gallery containers
      parent.children.splice(index, 1, ...imgNodes)
    })
  }
}
