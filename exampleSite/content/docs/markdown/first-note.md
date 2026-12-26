---
title: Write your first Markdown note
date: 2026-07-01
summary: Give a walk a title, mark a turning point, and link the next observation.
categories: [Documentation]
tags: [Markdown, Writing]
---

Create `content/posts/walk.md` in your Hugo site. Markdown is plain text:
the punctuation tells the reader and Hugo which words form headings,
lists, emphasis, and links.

## Give the page a title

Put this block at the very start of the file. Hugo reads it as YAML
front matter. It won't appear as a paragraph in the article.

```yaml
---
title: From the gate to the pond
date: 2026-07-01
tags: [Walking, Maps]
---
```

## Write the body

Leave a blank line between paragraphs. Use two hash marks for a major
heading inside the note and three for a subsection.

```markdown
### At the fork

The **paved path** bends east. The _shortcut_ goes straight ahead.

> Look for a second path just past the gate.

- Start at the gate.
- Stop at the bench.
```

Here is how that passage reads:

### At the fork

The **paved path** bends east. The _shortcut_ goes straight ahead.

> Look for a second path just past the gate.

- Start at the gate.
- Stop at the bench.

## Link to a specific heading

The label goes in square brackets. The destination goes in parentheses.
A fragment beginning with `#` jumps to a heading.

```markdown
Go back to [the fork](#at-the-fork).
Read about [desire paths](/posts/shortcut.md#desire-paths).
```

Go back to [the fork](#at-the-fork).
Read about [desire paths](/posts/shortcut.md#desire-paths).

The second link points to a file in this example site. Replace the path
with one from your notebook. Lichtung resolves the page URL and adds a
backlink on the destination page.

Next: [Record distances in a field log](field-log.md).
