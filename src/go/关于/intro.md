# 前言

喵喵喵 神秘音乐api

## Base URL

* **后端接口域名（Cloudflare 加速）**：`https://luoyue-api-cf.vincentzyu233.cn`
* 支持 `GET` 和 `POST` 请求，接口路径统一为 `/v2/music/...`（网易云音乐、QQ 音乐、酷狗音乐）。

## 频率限制与使用规范

* 公共接口已启用 **Cloudflare 边缘防护 + Nginx 单真实 IP 限流**（默认 **`2r/s`**，突发缓冲 **`burst=10`**）。
* 超过频率限制将返回 **`HTTP 429 Too Many Requests`**，请适当降低并发或添加本地缓存后重试。
* 本服务仅面向个人学习、音乐播放器与 Bot 正常调用，**严禁高频批量遍历抓取**；恶意爬虫会被自动/手动封禁 IP（`403` / Cloudflare Block）。
* 详细策略与公开黑名单记录见：[限流规则与 IP 黑名单](/go/指南/rate-limit)。

## QQ 交流群

遇到使用问题可以加群并艾特维护者 **@VincentZyu**：

<div style="margin-top: 16px;">
  <img src="/qq-group-qrcode.jpg" alt="QQ 交流群二维码" style="max-width: 280px; border-radius: 12px; box-shadow: 0 4px 16px rgba(0,0,0,0.12);" />
</div>
