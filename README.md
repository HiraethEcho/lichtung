# lichtung

A Hugo theme for personal knowledge sites.

## Requirements

Use Hugo **0.172.4 or later**. No Extended edition or Sass compiler is required.
The theme's internal stylesheets now use `.css`. Rename any site overrides of
those nine files accordingly. Custom `.scss` files still work as plain CSS.

Start with `hugo.example.toml` in your site root. Keep the CROSSLINKS output
before HTML (weight 1). Its render hook collects one edge per source/target
pair, including authored sections and terms. The HTML hook resolves page
paths through Hugo and preserves query strings and fragments.

## Try the example site

Visit the [live example site](https://hiraethecho.github.io/lichtung/).
GitHub Actions publishes `exampleSite/` on pushes to `main`.
To preview it locally, run this from the theme root:

```sh
hugo server --source exampleSite
```

Follow a [MEMEX reading trail](exampleSite/content/posts/trail.md) through
three field notes. The [writing guides](exampleSite/content/docs/) cover Markdown, LaTeX math,
and Hugo. The [configuration guide](exampleSite/content/posts/configuration.md)
explains the settings in the demo's `hugo.toml`. The demo uses `themesDir = '../..'` to load this checkout.
For a separate site, use `hugo.example.toml` instead.

## Search

Enable Hugo's native search with section-level results in your site config:

```toml
[search]
enable = true
fragments = true
```

Run `hugo server` for local preview or `hugo --minify` for production.
On Netlify, set `HUGO_VERSION` to `0.172.4` or later and publish `public`.
GitHub Pages uses `hugo --config github.toml --minify`.

Set `params.SearchLimit` to change the result limit (default 5).
`ShowSiteSearch` controls the search box, not the index.

**Privacy:** Hugo indexes home, section, and regular pages by default.
Neither `password` nor `SearchContent = false` prevents indexing. The
password prompt is not access control. Do not publish secrets.
The example enables raw HTML for trusted authors only.

## Related posts

Hugo's related-content `tokenize` option splits on whitespace, not Chinese
word boundaries. Leave exact tag and keyword matching enabled for Chinese
sites. Test tokenization on space-delimited fields before changing weights.

## Site customization

Create any of these files in your **site root**, not in `themes/lichtung/`.
No configuration is required. Missing files are skipped.

| Site path                 | When it runs                              |
| ------------------------- | ----------------------------------------- |
| `assets/css/custom/*.css` | After the theme styles, in filename order |
| `assets/css/custom.css`   | Last in the combined stylesheet           |
| `assets/js/custom/*.js`   | After the theme script, in filename order |
| `assets/js/custom.js`     | Last in the custom script bundle          |

For example, put `article { line-height: 1.8; }` in `assets/css/custom.css`
and `console.log(document.title);` in `assets/js/custom.js`.
Existing `assets/css/custom/*.scss` files still load before `custom.css`.
They must contain valid CSS; the theme does not compile Sass.

Hugo bundles custom scripts as modules in one deferred script after `main.js`.
Use explicit imports to share code between modules. Production builds minify
and fingerprint the assets. Without custom scripts, no extra script is loaded.

### HTML hooks

Override any of these partials in your site. Each receives the current page as `.`:

- `layouts/_partials/extend/head.html`: before `</head>`
- `layouts/_partials/extend/body-start.html`: immediately after `<body>`
- `layouts/_partials/extend/body-end.html`: before `</body>`

For example, add `<meta name="page-title" content="{{ .Title }}" />` to the head hook.

## Archive heatmap

Set `ShowHeatMap = true` under `[params]` in `hugo.toml` to display the
[publication heatmap](https://www.eallion.com/blog-heatmap/) only on pages
with `layout: archive`.
