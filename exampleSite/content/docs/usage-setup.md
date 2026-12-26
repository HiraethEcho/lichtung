---
title: 使用与安装
date: 2024-01-15
summary: 如何安装 Hugo、配置 Lichtung 主题、创建内容
tags:
  - 入门
categories: guide
ai: true
---

# 使用与安装

从零开始，用 Hugo + Lichtung 搭建你的站点。

## 前置要求

安装 Hugo 0.172.4 或更高版本。标准版即可，无需 Extended、LibSass 或 Dart Sass。安装后用 `hugo version` 检查版本。

```bash
# Arch Linux
sudo pacman -S hugo

# macOS
brew install hugo

# 其他系统见 https://gohugo.io/installation/
```

## 快速体验

直接运行 exampleSite 预览主题：

```bash
git clone https://github.com/hiraethecho/lichtung.git
cd lichtung
hugo server --source exampleSite
```

打开终端显示的本地地址。示例配置中的 `themesDir = '../..'` 只用于从主题目录预览。

## 新建站点

```bash
# 创建新站点
hugo new site my-site

# 将主题克隆到 themes 目录
cd my-site
git clone https://github.com/hiraethecho/lichtung.git themes/lichtung

# 新站点使用主题根目录中的配置样本
cp themes/lichtung/hugo.example.toml hugo.toml
hugo new content posts/first.md

# 启动开发服务器，包含草稿
hugo server -D
```

## 基础配置

修改站点根目录的 `hugo.toml`。先设置地址和标题；未配置评论服务时，将 `[params]` 下的 `comment` 设为 `false`。

```toml
baseURL = 'https://example.com/'
title = '我的站点'
theme = 'lichtung'
hasCJKLanguage = true          # 正确计算中文字数和阅读时间
enableGitInfo = false          # 需要 Git 提交时间时再启用
defaultContentLanguage = 'zh-cn'
```

## 分类系统

`taxonomy`是hugo的分类系统，默认有`categories`和`tags`两种分类。  
我的[个人站点](https://memex.keinmal.top)注册了 5 个 taxonomy：

```toml
[taxonomies]
tag = 'tags'
category = 'categories'
series = 'series'
topic = 'topics'
genre = 'genres'
```

每个 taxonomy 自动生成列表页（如 `/tags/`）和 term 页（如 `/tags/hugo/`）。  
本站还有整体的`layout: indexes` 作为[索引](/indexes)。

## 菜单

```toml
[menus]
# 顶栏菜单
[[menus.main]]
name = '文章'
pageRef = '/posts'
weight = 10

# 含子菜单
[[menus.main]]
name = '分类'
identifier = 'tax'
weight = 20

[[menus.main]]
name = '标签'
parent = 'tax'
pageRef = '/tags'
weight = 1

# 侧边栏菜单（需 ShowSiteNav = true）
[[menus.side]]
name = '链接'
pageRef = '/indexes'
weight = 10
```

## 自定义输出格式

新版无需 `JSON` 搜索输出或外部构建脚本。主题用 `CROSSLINKS` 收集出入链，用 `FILTERINDEX` 构建分类筛选数据。[原生搜索](/docs/search/)另行启用：

```toml
[search]
enable = true
fragments = true

[outputs]
home = ["HTML", "RSS", "CROSSLINKS", "FILTERINDEX"]

[outputFormats.crosslinks]
mediaType = 'application/json'
baseName = 'crosslinks'
isPlainText = true
notAlternative = true
weight = 1

[outputFormats.filterindex]
mediaType = 'application/json'
baseName = 'filter-index'
isPlainText = true
notAlternative = true
weight = 2
```

保留两个格式定义和首页的输出列表。交叉链接需要先于 HTML 生成。

## 内容组织

建议的目录结构：

```
content/
├── _index.md          # 首页
├── about.md           # 关于页
├── archive.md         # 归档页
├── indexes.md         # 索引页
├── posts/             # 文章
│   ├── _index.md
│   └── my-post.md
└── docs/              # 文档
    ├── _index.md
    └── usage.md
```

栏目通过 `_index.md` 的 `cascade` 统一设置其下所有页面的默认值——详见 [选项示例](/docs/option-examples/#cascade-统一设置)。

## 下一步

- 查看 [主题选项](/docs/theme-options/) 了解所有可配置参数
- 查看 [选项示例](/docs/option-examples/) 了解 front matter 实际用法
