---
title: One notebook, three ways to browse
date: 2026-12-12
summary: Use front matter to change a single list or article without changing the rest of the site.
categories: [Guides]
tags: [Hugo, Configuration, Markdown]
---

Open [Home](/), [Notes](/posts/), and [Archive](/archive.md) in three tabs.
They draw from the same collection. Look at how much room each gives a
single entry.

## Cards on the home page

In [the site configuration](configuration.md#choose-what-readers-see),
`ItemStyle = 'card'` gives each entry a title and a block of metadata.
The summary comes from the note's own `summary` field. Try rewriting the
summary of this note and check the home page.

## A compact section

The block between the first two lines of three dashes in a Markdown
file is called _front matter_. In `content/posts/_index.md`, one line
overrides the site default for the Notes section:

```yaml
itemStyle: simple
```

This keeps the date and summary but leaves out the block of tags. The
home page still uses cards.

## An archive by date

The archive uses three settings together in `content/archive.md`:

```yaml
layout: archive
listStyle: date
itemStyle: simple
```

The layout selects the archive template. The list style groups entries
by year and month. The item style controls each row. The heatmap above
the list comes from `ShowHeatMap = true` in `hugo.toml`.

## A quieter article

[A map drawn by ear](sound-map.md) is short enough to read in one sitting.
Its front matter sets `showToc: false` to hide the table of contents.
The heading still works as a link target, and readers can still follow
backlinks. Try the same setting here and compare the two pages.
