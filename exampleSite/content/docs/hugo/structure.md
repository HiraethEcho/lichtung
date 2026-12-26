---
title: Sections, pages, and bundles
date: 2026-07-05
summary: Learn which file creates a section, which creates a note, and where to put an image.
categories: [Documentation]
tags: [Hugo, Markdown]
---

Hugo turns files under `content/` into pages. The name of an index file
determines whether the folder represents a collection or a single article.

## Read a content tree

```text
content/
├── _index.md
├── posts/
│   ├── _index.md
│   └── walk/
│       ├── index.md
│       └── gate.jpg
└── docs/
    ├── _index.md
    └── markdown/
        ├── _index.md
        └── first-note.md
```

- `content/_index.md` supplies the home page introduction.
- `posts/_index.md` introduces a section. Its children appear in a list.
- `posts/walk/index.md` is one article. The image belongs to that article.
- `docs/markdown/_index.md` makes Markdown a section inside Docs.
- `first-note.md` is a regular page with no folder of its own.

Compare the [Docs section](/docs/) with its [Markdown subsection](/docs/markdown/).
The first lists sections. The second lists articles.

## Keep a photo with its note

A folder containing `index.md` and its resources is called a leaf bundle.
Put your photo beside `index.md` and refer to it by filename:

```markdown
![The wooden gate at the start of the trail](gate.jpg)
```

The description is the image's alternative text. It should tell a reader
what matters in the picture.

## Choose a section layout

The Docs landing page uses this front matter to show the directory
without repeating all the lessons:

```yaml
---
title: Documentation
showSubSection: true
showList: false
---
```

To list all the lessons instead, set `showList: true` and
`listRecursive: true`. See [page settings](/posts/page-settings.md)
for more examples.

Next: [Preview a draft and publish it](publish.md).
