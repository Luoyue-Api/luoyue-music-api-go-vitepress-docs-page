---
layout: page
title: 正在跳转
---

<script setup>
import { onMounted } from 'vue'
import { withBase } from 'vitepress'

const target = withBase('/go/关于/intro.html')

onMounted(() => {
  if (typeof window !== 'undefined') {
    window.location.replace(target)
  }
})
</script>

<div style="padding: 48px 24px; text-align: center;">
  <p>正在跳转到前言页面…</p>
  <p style="margin-top: 12px;">
    如果没有自动跳转，请点击 <a :href="target">前往前言</a>。
  </p>
</div>
