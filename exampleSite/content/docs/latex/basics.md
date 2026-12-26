---
title: Inline and display math
date: 2026-07-03
summary: Write fractions, subscripts, units, and percentages inside a Markdown note.
categories: [Documentation]
tags: [LaTeX, Markdown]
---

## Enable math in Hugo

The example site already includes these settings. For a new site, add
them once to `hugo.toml`. TOML's single quotes preserve the backslashes.

```toml
[markup.goldmark.extensions.passthrough]
enable = true

[markup.goldmark.extensions.passthrough.delimiters]
inline = [['\(', '\)'], ['$', '$']]
block = [['\[', '\]'], ['$$', '$$']]
```

Goldmark passes the formulas to Lichtung's math render hook. Hugo produces
HTML and MathML at build time. You don't need a local TeX installation.

## Inline math

Use `\( ... \)` inside a sentence. An underscore makes a subscript.
Braces keep several characters together. Use `\text{...}` for words.

```markdown
The shortcut measures \(d_{\text{short}} = 500\,\mathrm{m}\).
```

The shortcut measures \(d_{\text{short}} = 500\,\mathrm{m}\).

## Display a fraction

The [field log](/docs/markdown/field-log.md#align-numbers-in-a-table)
gives 700 metres for the paved path and 500 for the shortcut. How much
shorter is the second route relative to the first?

Give a longer calculation its own paragraph. The first argument of
`\frac` goes above the line and the second goes below.

```latex
$$
\frac{700 - 500}{700} \times 100\% \approx 28.6\%
$$
```

$$
\frac{700 - 500}{700} \times 100\% \approx 28.6\%
$$

The denominator matters: we measured the saving against the original
700 metres. To ask how much longer the paved route is, divide by 500
instead. The answer is \(40\%\).

## Troubleshooting

- Use `\%` for a percent sign. A bare percent sign starts a TeX comment.
- Group exponents with braces: `x^{12}` gives \(x^{12}\), not \(x^12\).
- Keep the delimiters outside code fences to render the equation.
- Check the [KaTeX function list](https://katex.org/docs/supported.html)
  before using a command from a LaTeX package.

Next: [Derive the length of the shortcut](equations.md).
