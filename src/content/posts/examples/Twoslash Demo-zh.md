---
title: Twoslash 类型提示示例
description: 用 TypeScript 代码块演示类型悬停、推断查询和编译错误。
published: 2026-12-04
tags:
  - TypeScript
lang: zh
abbrlink: twoslash-demo
---

在 `ts` 或 `tsx` 围栏加上 `twoslash`，Expressive Code 就会在构建时分析代码并渲染类型提示。把指针移到 `formatPrice` 或 `price` 上，可以看到类型签名。`formatPrice` 的提示里还有源码中的 JSDoc 说明。

## 悬停查看类型

```ts twoslash
/** 把金额格式化为带两位小数的字符串。 */
function formatPrice(amount: number) {
  return `¥${amount.toFixed(2)}`
}

const price = formatPrice(19.9)
```

## 用 `^?` 查询推断结果

在变量下一行写 `// ^?`，让 `^` 对准要查询的变量名。查询结果会显示在代码下方。这个示例里的 `button` 会推断为 `HTMLButtonElement`。

```ts twoslash
const button = document.createElement('button')
//    ^?
```

写文章时，这段代码的 Markdown 源码是：

````markdown
```ts twoslash
const button = document.createElement('button')
//    ^?
```
````

## 展示预期的编译错误

用 `// @errors: 2322` 声明这段示例预期出现的错误。把字符串赋给 `number` 类型的变量时，Twoslash 会在代码块里显示 TypeScript 的诊断。

```ts twoslash
// @errors: 2322
const quantity: number = '3'
```

## 对照普通语法高亮

下面的 TypeScript 围栏只标了 `ts`，所以只做语法高亮。纯 HTML 围栏也只做语法高亮。

```ts
const button = document.createElement('button')
```

```html
<button type="button">确认</button>
```
