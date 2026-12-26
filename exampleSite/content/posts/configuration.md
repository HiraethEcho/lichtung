---
title: A tour of hugo.toml
date: 2026-12-05
summary: Change the home page, search box, navigation, and links in the running example.
categories: [Guides]
tags: [Hugo, Configuration]
---

Open `exampleSite/hugo.toml` beside this page. Run `hugo server --source exampleSite`
from the theme directory. Try one edit at a time and watch the preview.
The snippets below show existing settings. Edit them in place rather than
adding a second copy of a TOML table.

## Give the notebook a name

```toml
title = 'Lichtung'
theme = 'lichtung'
mainSections = ['posts']
```

These keys belong at the top of the file, before the first table.
The title appears in the header. The theme uses `mainSections` to pick the
posts for its home list. That's why the index and archive have menu entries
but don't appear as articles.

The demo uses `themesDir = '../..'` to find this checkout. Omit that line
when you [install the theme](setup.md) in your own site's `themes/` directory.
Use your published address for `baseURL`, including any subdirectory.

## Search inside a note

```toml
[search]
enable = true
fragments = true
```

Search for **associative trails**. Open the result for the heading in
[the MEMEX note](memex.md#associative-trails). Now set `fragments = false`
and try again. The page can still match, but the result takes you to the
top. Restore the setting for the rest of the tour.

Under `[params]`, `SearchLimit` sets the maximum number of results.
`ShowSiteSearch` controls the sidebar input. Hiding it does not remove the
public search index. Keep private material out of the published site.

## Follow the generated files

```toml
[outputs]
home = ['HTML', 'RSS', 'CROSSLINKS', 'FILTERINDEX']
```

| Output      | What to look for after running Hugo                      |
| ----------- | -------------------------------------------------------- |
| HTML        | The home page in `index.html`                            |
| RSS         | The feed in `index.xml`                                  |
| CROSSLINKS  | Source and destination pairs in `crosslinks.json`        |
| FILTERINDEX | Titles, dates, and taxonomy terms in `filter-index.json` |

Keep the two `[outputFormats.*]` tables from the example. The crosslink
pass runs before HTML so a page can show its incoming links. Hugo builds
the separate `_search/` directory from the search settings above.

## Choose what readers see

Under `[params]`, try setting `ShowFileTree = false`. The folder tree
disappears but the tag tree remains. Set `ShowTaxonomyTree = false` to hide
that too. Neither setting removes pages or tags.

Each `[[menus.main]]` table adds one header link. To put the archive first,
change its weight from `30` to `5`. Smaller weights come first. The
`pageRef` points to a content page, so Hugo builds the URL for you.

For a change that should affect just one note, use
[front matter instead of a site setting](page-settings.md).
