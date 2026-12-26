---
title: 自定义与扩展
date: 2024-09-01
summary: 自定义 CSS、JS、图标系统、页脚、版权协议等主题扩展方法
tags:
  - 自定义
categories: guide
ai: true
ShowToc: true
---

# 自定义与扩展

Lichtung 支持多种方式扩展和自定义主题外观。

## 自定义 CSS

将自定义文件放在**站点根目录**，不要修改主题目录。样式加载顺序如下：

1. 主题内置的 CSS。
2. `assets/css/custom/*.css`，按文件名排序。
3. 为旧站保留的 `assets/css/custom/*.scss`，文件内容必须是合法的 CSS。
4. `assets/css/custom.css`，适合最后覆盖。

### 常用覆盖示例

在 `assets/css/custom.css` 中加入：

```css
:root {
  --fg-accent: #2d7d46;
}

article p {
  line-height: 1.8;
}
```

### CSS pipeline

Hugo 合并、压缩样式并为文件名添加指纹。主题不编译 Sass。若以前在站点中覆盖了主题的 `assets/css/theme.scss` 等内置文件，请改用相应的 `.css` 文件名。

## 图标系统

主题内置 100+ SVG 图标，定义在 `data/icons.yaml`，基于 [Heroicons](https://heroicons.com/) v1 + 自定义图标。

### 使用图标

社交链接和侧边栏链接通过 `icon` 字段引用图标名：

```toml
[[params.social]]
name = 'github'
url = 'https://github.com/username'
icon = 'github'
```

```toml
[[params.links]]
name = '文档'
url = 'https://docs.example.com'
description = '技术文档'
icon = 'book-open'
```

### 可用图标

常用图标名（完整列表见主题 `data/icons.yaml`）：

| 图标名      | 用途      |
| ----------- | --------- |
| `github`    | GitHub    |
| `gitlab`    | GitLab    |
| `codeberg`  | Codeberg  |
| `bitbucket` | Bitbucket |
| `rss`       | RSS 订阅  |
| `mail`      | 邮件      |
| `bilibili`  | B 站      |
| `link`      | 通用链接  |
| `book-open` | 文档      |
| `globe`     | 网站      |
| `star`      | 星标      |

其余图标名对应 Heroicons v1 的 outlined 系列，如 `home`、`document`、`pencil`、`tag` 等。

### 添加自定义图标

在站点的 `data/icons.yaml` 中追加 SVG 内容即可：

```yaml
# data/icons.yaml
myicon: >
  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor">
    <path d="..." />
  </svg>
```

之后在任何 `icon` 字段中使用 `"myicon"` 即可。模板中通过 `layouts/_partials/utils/icon.html` 渲染，找不到指定图标时回退为 `link` 图标。

## 页脚自定义

### 自定义文本

```toml
[params]
footer = '© 2024 我的站点'
```

自定义文本显示在页脚的主题链接之后。

### 版权协议

页脚右侧显示 Creative Commons 协议，全局默认：

```toml
[params]
copyright = 'nc-sa'
```

文章末尾的许可可单独覆盖，站点页脚仍使用全局设置：

```yaml
---
title: 原创文章
copyright: nc-nd
---
```

常见值：

| 值      | 协议                    |
| ------- | ----------------------- |
| `sa`    | CC BY-SA 4.0            |
| `nc`    | CC BY-NC 4.0            |
| `nc-sa` | CC BY-NC-SA 4.0（默认） |
| `nd`    | CC BY-ND 4.0            |
| `nc-nd` | CC BY-NC-ND 4.0         |

### 页脚结构

页脚固定显示以下信息：

- 版权协议（全局）
- "Powered by Hugo & Lichtung" 链接
- 自定义文本（如有）
- 返回顶部链接

## 暗色模式

主题支持暗色模式，通过顶栏的对比度图标切换：

- 首次访问时跟随系统偏好（`prefers-color-scheme`）
- 手动切换后，选择保存在 `localStorage`
- 下次访问优先使用保存的选择

暗色模式为 CSS 变量切换实现，无需重新加载页面。

## Giscus 跟随暗色模式

Giscus 评论系统自动使用 `preferred_color_scheme` 主题，跟随系统偏好，不一定与手动切换后的站点配色一致。

## 自定义 JS

把脚本放在 `assets/js/custom/*.js`，或使用 `assets/js/custom.js`。目录内文件按名称排序，单文件最后加载。Hugo 将自定义模块合并为一个延迟执行的脚本，排在主题脚本之后。跨模块共享代码请使用显式导入。

## HTML 扩展点

在站点中创建下列同名局部模板即可插入 HTML。每个模板都能用 `.` 访问当前页面。

| 路径                                       | 插入位置     |
| ------------------------------------------ | ------------ |
| `layouts/_partials/extend/head.html`       | `</head>` 前 |
| `layouts/_partials/extend/body-start.html` | `<body>` 后  |
| `layouts/_partials/extend/body-end.html`   | `</body>` 前 |
