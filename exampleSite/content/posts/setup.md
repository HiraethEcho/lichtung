---
title: Set up your own notebook
date: 2026-11-07
summary: Start with Markdown, link two notes, and publish with Hugo.
categories: [Guides]
tags: [Hugo, Markdown]
---

## Start a site

Use Hugo 0.172.4 or later. Place the theme in `themes/lichtung` inside
your Hugo site. Copy the theme's `hugo.example.toml` to the site root as
`hugo.toml`. Set your title and base URL. Turn off comments and Git
metadata until you have configured them.

For a walkthrough of the settings, open [A tour of hugo.toml](configuration.md).

## Link two notes

Create `content/posts/first.md` and `content/posts/second.md`. Give each a
title and a date. In the first note, add a normal Markdown link:

```markdown
I kept the measurements in [my second note](second.md).
```

Keep the `CROSSLINKS` home output in your configuration. The second note
will list the first as a backlink, just as [the clearing](clearing.md)
points back to the walk that led there.

## Preview and publish

Run these commands from your site root:

```sh
hugo server
```

Open the local address Hugo prints. When the notebook looks right, stop
the server and build the static files:

```sh
hugo --minify
```

Publish the contents of `public/`. Include the `_search/` directory so
readers can search the site without a separate service.

## Make it yours

Add a rule to `assets/css/custom.css` in your site, not in the theme.
For example, give long paragraphs a little more room:

```css
article p {
  line-height: 1.8;
}
```
