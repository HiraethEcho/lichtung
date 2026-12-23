# lichtung

a simple hugo theme with rich feature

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
