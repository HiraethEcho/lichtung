---
title: 主题选项
date: 2024-02-01
summary: Lichtung 主题常用参数与新版迁移说明
tags:
  - 配置
categories: guide
ai: true
weight: 2
ShowToc: true
---

# 主题选项

本文以 Hugo 0.172.4 和本站的 `exampleSite/hugo.toml` 为例。`mainSections` 放在文件顶部，`[search]` 与 `[params]` 是并列的配置表。表中示例值可按需修改。

## 从旧版升级

- 用 `[search]` 启用[原生搜索](/docs/search/)，移除旧搜索输出。保留分类筛选的 `FILTERINDEX`。
- 样式文件已由 `.scss` 改为 `.css`。优先用[站点扩展文件](/docs/customization/)覆盖样式。
- 若覆盖过主题模板，把保留字段 `.Params.summary`、`.Params.weight` 分别替换为 `.RawSummary`、`.Weight`。前者读取手写摘要，不自动截取正文。
- Markdown 图片和链接使用主题的渲染钩子。Hugo 0.171 起，`useEmbedded = 'auto'` 等同于 `'fallback'`。

> 各参数对应页面的哪个区域？参见[布局图示](/docs/layout-diagrams)。

## 站点信息

```toml
[params]
subtitle = '林中空地'                # 副标题，显示在顶栏标题下方
description = 'Lichtung Hugo 主题示例站点，展示功能'       # 站点描述，显示在侧边栏
author = { name = 'Demo', email = 'demo@example.com' }
StartDate = '2023/06/23'                # 建站日期，侧边栏显示"已运行 X 天"
```

| 参数          | 说明                        |
| ------------- | --------------------------- |
| `subtitle`    | 顶栏标题下方的副标题        |
| `description` | 侧边栏站点描述              |
| `author`      | 作者信息（name + email）    |
| `StartDate`   | 建站日期，格式 `YYYY/MM/DD` |

## 通用选项

| 参数               | 默认值         | 说明                                   |
| ------------------ | -------------- | -------------------------------------- |
| `DateFormat`       | `'2006/01/02'` | 日期显示格式（Go 时间格式）            |
| `ShowContentinRSS` | `true`         | RSS 中是否包含全文（`false` = 仅摘要） |
| `comment`          | `true`         | 全局评论开关，单篇可覆盖               |
| `footer`           | `''`           | 页脚自定义文本                         |
| `copyright`        | `nc-sa`        | 默认 CC 协议后缀，单篇可覆盖           |

## 侧边栏组件

每个组件独立开关。启用 `ShowFileTree` 后，设置 `ShowPostsinFileTree = true` 会列出文章，`ShowDeeperinFileTree` 控制是否展示下级目录。

| 参数                 | 说明                                          |
| -------------------- | --------------------------------------------- |
| `ShowSiteSearch`     | 搜索框（Hugo 原生全文搜索）                   |
| `SearchPlaceHolder`  | 搜索框占位文字                                |
| `ShowTaxonomyTree`   | 分类树                                        |
| `ShowFileTree`       | 文件树（content/ 目录结构），可设置文件树起点 |
| `ShowSiteNav`        | 侧边栏导航（`menus.side`）                    |
| `ShowSiteInfo`       | 站点信息面板                                  |
| `ShowSiteCountWords` | 信息面板中的全站字数/篇数统计                 |
| `ShowSiteCountTerms` | 信息面板中的全站分类统计                      |
| `ShowSiteLink`       | 外部链接列表                                  |

侧边栏本身可通过顶栏 ≡ 按钮整体切换显示/隐藏。

## 章节页面列表选项

控制首页、章节页、标签页的文章列表。列表由两个独立选项控制：`ListStyle`（如何组织）与 `ItemStyle`（每项如何渲染）。

| 参数             | 说明                 | 可选值                        |
| ---------------- | -------------------- | ----------------------------- |
| `ListStyle`      | 列表组织方式         | `'list'`, `'date'`, `'split'` |
| `ItemStyle`      | 每项渲染样式         | `'card'`, `'simple'`          |
| `ListLimit`      | 分页前的文章总数上限 | 数字或空（不限）              |
| `ShowList`       | 是否显示列表         | `true`, `false`               |
| `ShowSubSection` | 是否显示子栏目       | `true`, `false`               |

章节页可设 `ListRecursive: true` 合并子章节文章。`split` 的每页数量由 `[pagination]` 中的 `pagerSize` 控制。

**ListStyle**：

| 值      | 效果                                   |
| ------- | -------------------------------------- |
| `list`  | 平铺列表，逐条渲染所有文章             |
| `date`  | 按年月分组（归档风格），年份侧边栏导航 |
| `split` | 分页显示，底部分页导航                 |

**ItemStyle**（对所有 ListStyle 生效）：

| 值       | 效果                                       |
| -------- | ------------------------------------------ |
| `card`   | 文章卡片，显示标题、日期、标签等 meta 信息 |
| `simple` | 极简条目——只有标题链接、日期、摘要         |

`date` 样式的子选项：

| 参数                     | 说明                     |
| ------------------------ | ------------------------ |
| `ShowCountWordsPerYear`  | 每年标题旁显示字数和篇数 |
| `ShowCountWordsPerMonth` | 每月标题旁显示字数和篇数 |
| `ShowPostsPerYear`       | 每年标题旁显示篇数       |
| `ShowPostsPerMonth`      | 每月标题旁显示篇数       |

_见 [列表样式展示](/docs/list-styles/)。_

## 文章选项

| 参数               | 默认值            | 说明                           |
| ------------------ | ----------------- | ------------------------------ |
| `ShowToc`          | `true`            | 文章右侧目录（TOC）            |
| `ShowRelPost`      | `true`            | 相关文章推荐                   |
| `HugoRelPost`      | `false`           | 使用 Hugo 内置相关内容引擎     |
| `HugoRelPostLimit` | 需指定，例如 `10` | 相关文章数量上限               |
| `ShowForwardLink`  | `true`            | 显示出链（本文链接到哪些页面） |
| `ShowBackLink`     | `true`            | 显示入链（哪些页面链接到本文） |

> 出入链工作原理见 [出入链功能演示](/docs/crosslinks-demo/)。

## 首页选项

| 参数                 | 默认值  | 说明                                     |
| -------------------- | ------- | ---------------------------------------- |
| `ShowAllPagesInHome` | `false` | `false` = 仅显示 `mainSections` 中的文章 |

```toml
mainSections = ['posts']   # 首页只显示 posts 栏目的文章
```

## 归档页选项

| 参数                    | 默认值  | 说明                                                    |
| ----------------------- | ------- | ------------------------------------------------------- |
| `ShowAllPagesInArchive` | `false` | 启用后显示所有栏目及独立页面，否则只显示 `mainSections` |

## 特殊页面选项

| 参数                    | 默认值  | 说明                                          |
| ----------------------- | ------- | --------------------------------------------- |
| `ShowHeatMap`           | `false` | 在 `layout: archive` 页面显示近一年写作热力图 |
| `ShowTaxonomyTermCount` | `true`  | 在索引页显示分类项的文章数                    |

## 评论系统

Lichtung 支持四种评论系统，通过文章底部的复选框切换。每个系统有独立开关和配置。

| 系统       | 开关参数 | 说明                         |
| ---------- | -------- | ---------------------------- |
| **CWD**    | `cwd`    | 自部署轻量评论系统           |
| **Waline** | `waline` | 基于 LeanCloud 的评论系统    |
| **Twikoo** | `twikoo` | 腾讯云/Zeabur 部署的评论系统 |
| **Giscus** | `giscus` | 基于 GitHub Discussions      |

```toml
[params]
comment = true

# Waline
waline = true
walineserver = 'https://your-server.example.com'

# Twikoo
twikoo = true
twikooenvId = 'your-env-id'
twikoojs = 'https://cdn.jsdelivr.net/npm/twikoo@latest/dist/twikoo.all.min.js'

# Giscus
giscus = true
gcsdata = { repo = "user/repo", repoid = "R_kgDOxxx", category = "General", categoryid = "DIC_kwxxx", mapping = "title", position = "top", lang = "zh-CN" }
```

## 搜索

```toml
[search]
enable = true
fragments = true
```

以下参数放在 `[params]` 下：

| 参数               | 默认值 | 说明                         |
| ------------------ | ------ | ---------------------------- |
| `SearchLimit`      | `5`    | 原生搜索最多显示的结果条数   |
| `PostPerTermLimit` | `3`    | 分类页每 term 最多展示文章数 |

详见[搜索功能](/docs/search/)与[索引与筛选](/docs/indexes-filter/)。

## 外部链接与社交

```toml
# 侧边栏链接列表（需 ShowSiteLink = true）
[[params.links]]
name = '文档'
url = 'https://docs.example.com'
description = '技术文档'

# 社交图标（显示在侧边栏底部）
[[params.social]]
name = 'github'
url = 'https://github.com/username'
icon = 'github'

[[params.social]]
name = 'rss'
url = '/index.xml'
icon = 'rss'
```

`icon` 可用值：`github`, `bilibili`, `codeberg`, `gitlab`, `bitbucket`, `hugo`, `rss`, `mail` 等（定义在 `data/icons.yaml`）。

自定义 CSS、图标和页脚见[自定义与扩展](/docs/customization/)。

## Markdown 渲染选项

```toml
[markup]
  [markup.tableOfContents]
  endLevel = 5              # 目录显示到第几级标题
  startLevel = 2            # 目录从第几级开始

  [markup.goldmark]
    [markup.goldmark.extensions]
    strikethrough = false
    definitionList = true
    table = true
    taskList = true

    [markup.goldmark.extensions.extras]
    [markup.goldmark.extensions.extras.delete]
    enable = true           # ~~删除文本~~
    [markup.goldmark.extensions.extras.insert]
    enable = true           # ++插入文本++
    [markup.goldmark.extensions.extras.mark]
    enable = true           # ==标记文本==
    [markup.goldmark.extensions.extras.subscript]
    enable = true           # ~下标~
    [markup.goldmark.extensions.extras.superscript]
    enable = true           # ^上标^

    [markup.goldmark.extensions.passthrough]
    enable = true           # KaTeX 数学公式
    [markup.goldmark.extensions.passthrough.delimiters]
    block = [['\[', '\]'], ['$$', '$$']]
    inline = [['\(', '\)'], ['$', '$']]

    [markup.goldmark.parser.attribute]
    block = true            # 块级属性 {#id .class}
    title = true            # 行内属性

    [markup.goldmark.renderer]
    unsafe = false          # 只在信任全部内容时允许原始 HTML
```

> 渲染效果见 [Markdown 功能展示](/docs/markdown-showcase/)。

## Front Matter 参考

以下字段包括 Hugo 的内置字段和主题参数。栏目列表设置应写在对应的 `_index.md` 中。

| 字段               | 类型   | 说明                                              |
| ------------------ | ------ | ------------------------------------------------- |
| `layout`           | string | 布局模板（`about`, `archive`, `indexes`, `home`） |
| `summary`          | string | 文章摘要，显示在列表和 meta 中                    |
| `weight`           | int    | 非零值在卡片中显示星标，不改变日期排序            |
| `status`           | string | 文章状态标记（如 `wip`, `done`）                  |
| `ai`               | bool   | 标记为 AI 生成内容，不计入字数统计                |
| `password`         | string | 客户端弹窗，不阻止搜索收录                        |
| `comment`          | bool   | 是否显示评论                                      |
| `ShowToc`          | bool   | 是否显示目录                                      |
| `ShowRelPost`      | bool   | 是否显示相关文章                                  |
| `ShowForwardLink`  | bool   | 是否显示出链                                      |
| `ShowBackLink`     | bool   | 是否显示入链                                      |
| `ShowSiteSearch`   | bool   | 是否显示侧边栏搜索框                              |
| `ShowTaxonomyTree` | bool   | 是否显示侧边栏 taxonomy 树                        |
| `ShowFileTree`     | bool   | 是否显示侧边栏文件树                              |
| `ShowSiteNav`      | bool   | 是否显示侧边栏菜单                                |
| `ShowSiteInfo`     | bool   | 是否显示侧边栏站点信息                            |
| `ShowSiteLink`     | bool   | 是否显示侧边栏链接列表                            |
| `ShowList`         | bool   | 是否在当前栏目页渲染文章列表                      |
| `ListStyle`        | string | 列表组织方式（覆盖全局）                          |
| `ItemStyle`        | string | 每项渲染样式（覆盖全局）                          |
| `ListLimit`        | int    | 列表上限（覆盖全局）                              |
| `ShowSubSection`   | bool   | 是否显示子栏目                                    |
| `HideInFileTree`   | bool   | 在侧边栏文件树中隐藏此页面                        |
| `FileTreeRoot`     | string | 文件树的根节点                                    |
| `rss`              | bool   | 是否包含在 RSS 中                                 |
| `ShowContentinRSS` | bool   | RSS 是否包含全文                                  |
| `copyright`        | string | 文章版权协议（覆盖全局）                          |
| `CountWords`       | bool   | 是否计入全站字数统计                              |

> 实际用法见 [选项示例](/docs/option-examples/)。
