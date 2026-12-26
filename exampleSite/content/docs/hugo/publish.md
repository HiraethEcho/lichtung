---
title: From a draft to a published site
date: 2026-07-06
summary: Preview a draft, check the production build, and deploy a static notebook.
categories: [Documentation]
tags: [Hugo, Publishing]
---

## Preview this example

From the root of the Lichtung theme, run:

```sh
hugo version
hugo server --source exampleSite
```

Use Hugo 0.172.4 or later. Open the address printed in the terminal.
Edit a paragraph in `exampleSite/content/docs/hugo/publish.md` and save
it. Hugo rebuilds the page and refreshes the browser.

## Work on a draft

For the remaining commands, switch to the root of **your own Hugo site**,
where your [hugo.toml](/posts/configuration.md) lives. Add `draft: true`
to the YAML front matter of a [new note](/docs/markdown/first-note.md).

```sh
hugo server --buildDrafts
```

The preview includes drafts. A normal production build leaves them out.
When you're ready, change the value to `false` and check that the
publication date isn't in the future.

## Check the output

Stop the preview server and run:

```sh
hugo --minify --printPathWarnings
```

Hugo writes the site to `public/` by default. Check these files before
deploying:

| File                | What it does                      |
| ------------------- | --------------------------------- |
| `index.html`        | Opens the notebook                |
| `_search/meta.json` | Describes the native search index |
| `crosslinks.json`   | Records links between notes       |
| `filter-index.json` | Supplies the taxonomy filter      |

## Publish with Netlify

Set the build command to `hugo --minify` and the publish directory to
`public`. Set the environment variable `HUGO_VERSION` to `0.172.4`.
Use the deployed site's address for `baseURL`.

After deployment, search for a heading, follow a backlink, and open an
image. These checks catch missing search files, broken page paths, and
missing bundle resources that the home page alone might not reveal.
