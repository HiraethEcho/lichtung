---
title: 搜索功能
date: 2024-07-01
summary: 用 Hugo 原生搜索定位中文文章和小节，并从旧版 Fuse.js 迁移。
tags:
  - 搜索
categories: guide
ai: true
ShowToc: true
---

# 搜索功能

在搜索框中输入“交叉链接”，试着打开一个带小节名的结果。地址中的 `#` 指向匹配的标题。按上下方向键切换结果，按回车打开，按 Esc 清空。

## 启用搜索

使用 Hugo 0.172.4 或更新版本。在站点的 `hugo.toml` 中加入以下设置。已有 `[params]` 时，将参数并入原表。

```toml
[search]
enable = true
fragments = true

[params]
ShowSiteSearch = true
SearchPlaceHolder = '搜索 ↵'
SearchLimit = 5
```

- `enable` 控制 Hugo 是否生成搜索索引。只隐藏输入框不会关闭索引。
- `fragments` 让带有锚点的小节也能单独出现在结果中。
- `SearchLimit` 限制显示的结果数，默认 5 条。一个页面可能匹配多个小节。

## 工作原理

执行 `hugo server` 即可预览，执行 `hugo --minify` 即可构建。Hugo 在构建时生成 `_search/`。读者第一次输入查询时，主题按需加载 Hugo 的搜索客户端和索引。较大的索引会拆分成多个文件。

索引中的摘要由 Hugo 预先生成，因此摘要不一定包含查询词。主题只高亮摘要中实际出现的文字。

## 索引页内嵌搜索

[索引页](/indexes/)把搜索框放在正文中。为避免两个输入框共用相同的 HTML ID，在该页的 front matter 里关闭侧栏搜索：

```yaml
---
title: 索引
layout: indexes
ShowSearch: true
ShowSiteSearch: false
---
```

## 从旧版升级

1. 从 `[outputs].home` 删除旧的 `"JSON"`，保留 `HTML`、`RSS`、`CROSSLINKS` 和 `FILTERINDEX`。参见[完整输出配置](/docs/usage-setup/#自定义输出格式)。
2. 将 `fuseOpts.limit` 移到 `params.SearchLimit`。移除其余 Fuse.js 参数和旧的 `layouts/index.json` 覆盖文件。
3. 重新构建到干净的输出目录。发布时包含 `_search/`，不要继续发布旧的 `index.json`。分类筛选独立使用 `filter-index.json`。

## 公开范围

默认索引首页、章节和普通页面，包括关于页和归档页。`SearchContent: false`、`password` 和 `rss: false` 都不会阻止原生搜索收录内容。不要发布私密材料。按路径设置索引范围可查阅 [Hugo 搜索文档](https://gohugo.io/configuration/search/)。

## 部署检查

GitHub Pages 项目站点的 `baseURL` 需要包含项目路径，如 `https://hiraethecho.github.io/lichtung/`。Netlify 可设置环境变量 `HUGO_VERSION=0.172.4`，发布目录为 `public`。若搜索失败，在浏览器网络面板确认站点路径下的 `_search/client.js` 和 `_search/meta.json` 都能返回 200。
