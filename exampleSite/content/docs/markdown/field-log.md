---
title: Tables, checklists, and code
date: 2026-07-02
summary: Compare two routes and keep the calculation beside the observations.
categories: [Documentation]
tags: [Markdown, Writing]
---

## Align numbers in a table

Use a row of dashes below the column names. A colon on the right aligns
the values by their last digit.

```markdown
| Route    | Distance (m) | Time (min) |
| -------- | -----------: | ---------: |
| Paved    |          700 |         10 |
| Shortcut |          500 |          8 |
```

| Route    | Distance (m) | Time (min) |
| -------- | -----------: | ---------: |
| Paved    |          700 |         10 |
| Shortcut |          500 |          8 |

## Keep a checklist

```markdown
- [x] Measure the paved route.
- [x] Measure the shortcut.
- [ ] Repeat the walk after rain.
```

- [x] Measure the paved route.
- [x] Measure the shortcut.
- [ ] Repeat the walk after rain.

Change the brackets in your source file to update the list. The boxes
on the published page are a record, not a form.

## Show code without running it

Put a short expression like `700 - 500` between backticks. For a block,
use three backticks on separate lines. Add the language after the opening
fence to select syntax highlighting.

````markdown
```python
paved, shortcut = 700, 500
print(f"Saved {paved - shortcut} metres")
```
````

Lichtung renders the code with a language label and a copy button:

```python
paved, shortcut = 700, 500
print(f"Saved {paved - shortcut} metres")
```

The result is 200 metres. To show the same calculation as a fraction of
the original distance, try [writing a formula](/docs/latex/basics.md).
