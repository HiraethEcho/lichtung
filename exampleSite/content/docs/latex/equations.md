---
title: Aligned equations and matrices
date: 2026-07-04
summary: Use the Pythagorean theorem to check a shortcut on a map.
categories: [Documentation]
tags: [LaTeX, Maps]
---

Suppose the paved route runs 300 metres east and then 400 metres north.
The shortcut runs directly from the start to the finish. Treat the ground
as flat and the turn as a right angle.

## Line up the equal signs

Inside `aligned`, the ampersand marks the alignment point. A double
backslash starts a new row. Put the environment inside display delimiters.

```latex
\[
\begin{aligned}
d^2 &= 300^2 + 400^2 \\
    &= 250000 \\
d   &= \sqrt{250000} = 500\,\mathrm{m}
\end{aligned}
\]
```

\[
\begin{aligned}
d^2 &= 300^2 + 400^2 \\
&= 250000 \\
d &= \sqrt{250000} = 500\,\mathrm{m}
\end{aligned}
\]

This matches the [distances in the field log](/docs/markdown/field-log.md).
The paved length is the sum of the two legs. The shortcut is the hypotenuse.

## Put coordinates in a matrix

Use `bmatrix` for square brackets. Separate columns with `&` and rows
with `\\`. Each row below is a point in metres: gate, turn, pond.

```latex
$$
P = \begin{bmatrix}
0 & 0 \\
300 & 0 \\
300 & 400
\end{bmatrix}
$$
```

$$
P = \begin{bmatrix}
0 & 0 \\
300 & 0 \\
300 & 400
\end{bmatrix}
$$

Try changing the last point to \((300, 300)\). The paved path becomes
600 metres, and the diagonal becomes \(300\sqrt{2}\) metres.
Use the [percentage formula](basics.md#display-a-fraction) to compare them.
