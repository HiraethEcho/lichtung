---
title: 密码保护演示
date: 2024-07-01
summary: 客户端弹窗示例，输入 demo 继续。正文与密码均公开。
password: demo
ai: true
tags:
  - 密码
categories: example
---

# 密码保护演示

本页用公开内容演示密码提示，不验证读者身份。

## 如何使用

在 front matter 中设置 `password` 字段即可为文章添加密码提示：

```yaml
---
password: "your-password"
---
```

访问页面时会弹出 JavaScript 密码提示框。输入错误则返回上一页或关闭窗口。

> **注意**：密码和正文都在公开的 HTML 中。原生搜索也会索引本页。此功能不适合私人日记、未公开草稿或其他敏感内容。

## 适用场景

可以用它提醒读者下一页含有剧透。真正限制访问需要在服务器端验证身份，并保护搜索索引等输出。

## 提示

当前页面密码是 `demo`。试试修改 `password` 字段的值，重新输入看看效果。
