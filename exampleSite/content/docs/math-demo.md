---
title: 数学公式展示
date: 2024-06-15
summary: 用 Hugo 和 KaTeX 渲染行内公式、积分、级数与矩阵
tags:
  - math
categories: example
ai: true
---

# 数学公式展示

在 `hugo.toml` 中配置 [passthrough 分隔符](/docs/latex/basics/#enable-math-in-hugo)。Hugo 会在构建时用 KaTeX 渲染公式，无需 `math: true`。

## 行内公式

```md
爱因斯坦的质能方程 $E = mc^2$ 是物理学中最著名的公式。  
二次方程求根公式：$x = \frac{-b \pm \sqrt{b^2 - 4ac}}{2a}$  
欧拉公式：\(e^{i\pi} + 1 = 0\)
```

爱因斯坦的质能方程 $E = mc^2$ 是物理学中最著名的公式。  
二次方程求根公式：$x = \frac{-b \pm \sqrt{b^2 - 4ac}}{2a}$  
欧拉公式：\(e^{i\pi} + 1 = 0\)

## 块级公式

```md
\[
\int_{-\infty}^{\infty} e^{-x^2} \, dx = \sqrt{\pi}
\]

$$
\lim_{n \to \infty} \left(1 + \frac{1}{n}\right)^n = e
$$

泰勒展开：

$$
\sin x = \sum_{n=0}^{\infty} \frac{(-1)^n}{(2n+1)!} x^{2n+1}
$$

$$
\begin{bmatrix}
a_{11} & a_{12} & \cdots & a_{1n} \\
a_{21} & a_{22} & \cdots & a_{2n} \\
\vdots & \vdots & \ddots & \vdots \\
a_{m1} & a_{m2} & \cdots & a_{mn}
\end{bmatrix}
$$
```

\[
\int_{-\infty}^{\infty} e^{-x^2} \, dx = \sqrt{\pi}
\]

$$
\lim_{n \to \infty} \left(1 + \frac{1}{n}\right)^n = e
$$

泰勒展开：

$$
\sin x = \sum_{n=0}^{\infty} \frac{(-1)^n}{(2n+1)!} x^{2n+1}
$$

$$
\begin{bmatrix}
a_{11} & a_{12} & \cdots & a_{1n} \\
a_{21} & a_{22} & \cdots & a_{2n} \\
\vdots & \vdots & \ddots & \vdots \\
a_{m1} & a_{m2} & \cdots & a_{mn}
\end{bmatrix}
$$
