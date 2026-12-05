---
# https://vitepress.dev/reference/default-theme-home-page
layout: home

hero:
  name: "落月音乐API-Go"
  text: "神秘音乐接口喵喵喵~"
  tagline: "支持网易云音乐 · QQ 音乐 · 酷狗音乐（Cloudflare 加速直连）"
  image:
    src: /images/pwa-512x512.png
    alt: Luoyue API
  actions:
    - theme: brand
      text: 开始使用
      link: /go
    - theme: alt
      text: GitHub 仓库
      link: https://github.com/Luoyue-Api/luoyue-music-api-go-vitepress-docs-page

features:
  - title: 多平台音乐解析
    details: 统一提供网易云音乐、QQ 音乐、酷狗音乐的歌曲搜索、音频直链与歌词获取接口。
  - title: Go + Gin 高性能
    details: 基于 Go 语言与 Gin 框架构建，低内存占用、高并发响应，兼容原版 v2 接口契约。
  - title: Cloudflare API 反代 & GH Pages
    details: 本文档站托管于 GitHub Pages；后端 API 接口通过 Cloudflare 边缘节点反代加速（https://luoyue-api-cf.vincentzyu233.cn/）。
  - title: 开源与社区支持
    details: 文档与代码持续维护，遇到问题可在 GitHub 提 Issue 或加入 QQ 交流群反馈。
---
