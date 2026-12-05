---
title: Astro 博客写作示例：Markdown、公式与内容嵌入
description: 用一篇可直接复制的示例掌握 Astro 博客写作。从 frontmatter、标签和文章链接开始，逐步练习 Markdown 表格、脚注和图注，再用代码高亮、Twoslash、KaTeX 公式、Mermaid 图表和 MDX 组件丰富正文。
published: 2026-12-05
tags:
  - Markdown
  - 写作
lang: zh
abbrlink: writing-example
toc: true
---

在 `src/content/posts/` 中新建 `.md` 或 `.mdx` 文件即可写文章。这篇文章的源码可以直接当作模板，下面也展示了常用语法的渲染效果。

## 文章信息

文件开头两个 `---` 之间是 YAML frontmatter。正文从第二个 `---` 之后开始。

| 字段 | 用法 |
| --- | --- |
| `title`、`published` | 必填。分别是文章标题和发布日期，日期可写成 `2026-12-05`。 |
| `description`、`updated` | 可选。分别是文章摘要和更新日期。 |
| `tags` | 标签列表，也可以写成 `tags: [Markdown, 写作]`。 |
| `lang` | `zh` 为中文，`en` 为英文，省略或写成 `''` 会在所有启用的语言下发布。 |
| `abbrlink` | 自定义 URL 的最后一段，支持小写字母、数字和连字符。这篇的地址是 `/posts/writing-example/`。 |
| `toc` | 用 `true` 或 `false` 控制本篇文章的目录。 |
| `draft` | 设为 `true` 时只在开发环境显示。 |
| `pin` | `0` 表示普通文章，`1` 到 `99` 表示置顶优先级，数值越大越靠前。 |

## 标题、强调和链接

页面会显示 frontmatter 的标题，正文可以从 `##` 开始，用 `###` 划分小节。段落之间留一空行。

### 行内格式

`**加粗**` → **加粗**，`*斜体*` → *斜体*，`~~删除线~~` → ~~删除线~~。反引号可以标记行内代码，例如 `pnpm build`。

链接写成 `[关于页](/about/)`，效果是 [关于页](/about/)。

### 引用、列表和脚注

> 在一行开头加上 `>`，就能引用一段文字。

1. 有序列表从 `1.` 开始。
2. 无序列表从 `-` 开始，缩进可嵌套列表。
   - 这是第二层。

- [x] 用 `- [x]` 标记已完成。
- [ ] 用 `- [ ]` 标记待完成。

在正文里写 `[^note]` 引用脚注，在文末用 `[^note]: 内容` 定义它。[^note]

## 图片和图注

图片写成 `![替代文字](图片路径)`。例如 `public/icons/og-logo.png` 在文章里用 `/icons/og-logo.png` 引用。也可以把配图放在文章旁边，用 `./图片.png` 引用。

![博客站点图标](/icons/og-logo.png)

图片独立成段时，主题会用替代文字生成图注。如果只想保留替代文字，可以写成 `![_图片描述](图片路径)`。多张图可放在 `:::gallery` 和 `:::` 之间。

## 代码块和类型提示

在三个反引号后写语言名，就会启用语法高亮。可以用 `title="hello.ts"` 标注文件名，用 `showLineNumbers` 显示行号。

```ts title="hello.ts" showLineNumbers
function greet(name: string) {
  return `Hello, ${name}!`
}

greet('Astro')
```

在 `ts` 或 `tsx` 后加 `twoslash` 可以显示类型提示。在变量下一行写 `// ^?`，让 `^` 对准变量名，可以直接展示推断结果。

```ts twoslash
const button = document.createElement('button')
//    ^?
```

## 数学公式

行内公式用一对美元符号包住，比如 `$a^2 + b^2 = c^2$` → $a^2 + b^2 = c^2$。

独立公式把 `$$` 放在首尾两行。

$$
\sum_{k=1}^{n} k = \frac{n(n+1)}{2}
$$

## 提示块和折叠块

`> [!NOTE]` 可以给引用加上提示样式。也可以用 `:::tip[自定义标题]` 开始，以 `:::` 结束。支持 `note`、`tip`、`important`、`warning`、`caution`。

> [!NOTE]
> 提示块里可以继续用 **粗体**、链接和列表。

:::tip[写作提示]
发布前可以先运行 `pnpm dev`，检查标题层级和配图。
:::

:::fold[点开查看折叠块]
源文件中用 `:::fold[标题]` 开始，写完正文后用 `:::` 结束。
:::

## 图表和内容嵌入

Mermaid 图表用 `mermaid` 代码围栏。下面的围栏展示可复制的源代码。

````markdown
```mermaid
flowchart LR
  A[写草稿] --> B[预览]
  B --> C[发布]
```
````

嵌入指令独占一行，按下面的格式填入自己的链接或 ID。

```text
::github{repo="owner/repo"}
::youtube{id="VIDEO_ID"}
::bilibili{id="BV_ID"}
::tweet{url="https://x.com/用户名/status/帖子ID"}
::spotify{url="https://open.spotify.com/track/曲目ID"}
::codepen{url="https://codepen.io/用户名/pen/演示ID"}
```

## 什么时候用 MDX

普通文章用 `.md` 就够了。需要导入组件或在正文里用 JSX 表达式时，可以写成 `.mdx`。Frontmatter 的字段相同，组件导入写在 frontmatter 后面。

```mdx
import { Image } from 'astro:assets'
import cover from './cover.png'

<Image src={cover} alt="文章封面" />
```

[^note]: 脚注定义可以统一放在文章末尾。
