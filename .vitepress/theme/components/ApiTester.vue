<script setup lang="ts">
import { ref, computed, onMounted, onUnmounted } from 'vue'

const props = defineProps<{
  url: string
  label?: string
}>()

const open = ref(false)
const loading = ref(false)
const reqUrl = ref(props.url)
const statusText = ref('')
const durationMs = ref<number | null>(null)
const resultText = ref('')
const copiedUrl = ref(false)
const copiedResult = ref(false)

async function copyText(text: string, target: 'url' | 'result') {
  try {
    await navigator.clipboard.writeText(text)
    if (target === 'url') {
      copiedUrl.value = true
      setTimeout(() => (copiedUrl.value = false), 1500)
    } else {
      copiedResult.value = true
      setTimeout(() => (copiedResult.value = false), 1500)
    }
  } catch {}
}

async function runTest() {
  open.value = true
  loading.value = true
  statusText.value = '请求中...'
  durationMs.value = null
  resultText.value = ''
  const t0 = performance.now()
  try {
    const res = await fetch(reqUrl.value)
    durationMs.value = Math.round(performance.now() - t0)
    statusText.value = `${res.status} ${res.statusText}`
    const txt = await res.text()
    try {
      resultText.value = JSON.stringify(JSON.parse(txt), null, 2)
    } catch {
      resultText.value = txt
    }
  } catch (err: any) {
    durationMs.value = Math.round(performance.now() - t0)
    statusText.value = '请求失败'
    resultText.value = String(err?.message || err)
  } finally {
    loading.value = false
  }
}

function highlightJson(str: string): string {
  const esc = str.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
  return esc.replace(
    /("(\\u[a-zA-Z0-9]{4}|\\[^u]|[^\\"])*"(\s*:)?|\b(true|false|null)\b|-?\d+(?:\.\d*)?(?:[eE][+\-]?\d+)?)/g,
    (match) => {
      let cls = 'json-num'
      if (match.startsWith('"')) {
        cls = match.endsWith(':') ? 'json-key' : 'json-str'
      } else if (/true|false/.test(match)) {
        cls = 'json-bool'
      } else if (/null/.test(match)) {
        cls = 'json-null'
      }
      return `<span class="${cls}">${match}</span>`
    }
  )
}

const highlightedResult = computed(() => highlightJson(resultText.value))

function close() {
  open.value = false
}

function onKeydown(e: KeyboardEvent) {
  if (e.key === 'Escape' && open.value) close()
}

onMounted(() => window.addEventListener('keydown', onKeydown))
onUnmounted(() => window.removeEventListener('keydown', onKeydown))
</script>

<template>
  <span class="api-tester-inline">
    <a :href="url" target="_blank" rel="noreferrer">{{ url }}</a>
    <button type="button" class="api-tester-btn" @click="runTest">
      {{ label || '测试该示例' }}
    </button>
    <button type="button" class="api-tester-btn api-tester-btn-copy" @click="copyText(url, 'url')">
      {{ copiedUrl ? '已复制' : '复制该示例' }}
    </button>
  </span>

  <Teleport to="body">
    <Transition name="api-tester-fade">
      <div v-if="open" class="api-tester-backdrop" @click.self="close">
        <div class="api-tester-modal" role="dialog" aria-label="API 测试悬浮窗">
          <div class="api-tester-header">
            <span class="api-tester-title">API 在线测试</span>
            <button type="button" class="api-tester-close" @click="close" aria-label="关闭">×</button>
          </div>
          <div class="api-tester-bar">
            <input v-model="reqUrl" class="api-tester-input" type="text" />
            <button type="button" class="api-tester-send" :disabled="loading" @click="runTest">
              {{ loading ? '请求中...' : '发送' }}
            </button>
          </div>
          <div class="api-tester-meta">
            <span>状态：<strong>{{ statusText }}</strong></span>
            <span v-if="durationMs !== null">耗时：<strong>{{ durationMs }} ms</strong></span>
            <button v-if="resultText" type="button" class="api-tester-copy-res" @click="copyText(resultText, 'result')">
              {{ copiedResult ? '已复制' : '复制' }}
            </button>
          </div>
          <pre class="api-tester-output"><code v-html="highlightedResult"></code></pre>
        </div>
      </div>
    </Transition>
  </Teleport>
</template>

<style scoped>
.api-tester-inline {
  display: inline-flex;
  align-items: center;
  flex-wrap: wrap;
  gap: 8px;
}
.api-tester-btn {
  padding: 2px 10px;
  font-size: 12px;
  border-radius: 6px;
  border: 1px solid var(--vp-c-brand-1);
  background: var(--vp-c-brand-soft);
  color: var(--vp-c-brand-1);
  cursor: pointer;
  transition: all 0.15s;
}
.api-tester-btn:hover {
  background: var(--vp-c-brand-1);
  color: #fff;
}
.api-tester-backdrop {
  position: fixed;
  inset: 0;
  z-index: 9999;
  background: rgba(0, 0, 0, 0.25);
  display: flex;
  justify-content: flex-end;
  align-items: flex-end;
  padding: 20px;
}
.api-tester-modal {
  width: min(560px, calc(100vw - 32px));
  max-height: 75vh;
  background: var(--vp-c-bg);
  border: 1px solid var(--vp-c-divider);
  border-radius: 12px;
  box-shadow: 0 12px 36px rgba(0, 0, 0, 0.28);
  display: flex;
  flex-direction: column;
  overflow: hidden;
}
.api-tester-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 10px 14px;
  border-bottom: 1px solid var(--vp-c-divider);
  font-weight: 600;
}
.api-tester-close {
  border: none;
  background: transparent;
  font-size: 20px;
  line-height: 1;
  cursor: pointer;
  color: var(--vp-c-text-2);
}
.api-tester-close:hover {
  color: var(--vp-c-text-1);
}
.api-tester-bar {
  display: flex;
  gap: 8px;
  padding: 10px 14px 6px;
}
.api-tester-input {
  flex: 1;
  padding: 6px 10px;
  font-size: 12px;
  border: 1px solid var(--vp-c-divider);
  border-radius: 6px;
  background: var(--vp-c-bg-soft);
  color: var(--vp-c-text-1);
}
.api-tester-send {
  padding: 6px 14px;
  font-size: 12px;
  border-radius: 6px;
  border: none;
  background: var(--vp-c-brand-1);
  color: #fff;
  cursor: pointer;
}
.api-tester-send:disabled {
  opacity: 0.6;
  cursor: not-allowed;
}
.api-tester-meta {
  display: flex;
  align-items: center;
  gap: 16px;
  padding: 4px 14px 8px;
  font-size: 12px;
  color: var(--vp-c-text-2);
}
.api-tester-copy-res {
  margin-left: auto;
  padding: 2px 10px;
  font-size: 12px;
  border-radius: 6px;
  border: 1px solid var(--vp-c-divider);
  background: var(--vp-c-bg-soft);
  color: var(--vp-c-text-1);
  cursor: pointer;
}
.api-tester-copy-res:hover {
  border-color: var(--vp-c-brand-1);
  color: var(--vp-c-brand-1);
}
.api-tester-output {
  margin: 0;
  padding: 12px 14px;
  overflow: auto;
  font-size: 12px;
  line-height: 1.5;
  background: var(--vp-c-bg-alt);
  border-top: 1px solid var(--vp-c-divider);
  flex: 1;
}
.api-tester-output :deep(.json-key) { color: #79b8ff; }
.api-tester-output :deep(.json-str) { color: #9ecbff; }
.api-tester-output :deep(.json-num) { color: #f8c555; }
.api-tester-output :deep(.json-bool) { color: #ffab70; }
.api-tester-output :deep(.json-null) { color: #b392f0; }

.api-tester-fade-enter-active,
.api-tester-fade-leave-active {
  transition: opacity 0.2s ease;
}
.api-tester-fade-enter-active .api-tester-modal,
.api-tester-fade-leave-active .api-tester-modal {
  transition: transform 0.2s cubic-bezier(0.16, 1, 0.3, 1), opacity 0.2s ease;
}
.api-tester-fade-enter-from,
.api-tester-fade-leave-to {
  opacity: 0;
}
.api-tester-fade-enter-from .api-tester-modal,
.api-tester-fade-leave-to .api-tester-modal {
  transform: translateY(14px) scale(0.97);
  opacity: 0;
}
</style>
