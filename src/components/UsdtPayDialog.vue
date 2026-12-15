<template>
  <!-- USDT 付款的确认 / 待核验 / 续签提示，由 util/usdtPay.ts 挂载 -->
  <div class="up-mask" @click.self="cancel ? emit('done', false) : null">
    <div class="up-box" role="dialog" aria-modal="true">
      <div class="up-title">{{ title }}</div>
      <p v-if="text" class="up-text">{{ text }}</p>
      <div v-if="rows && rows.length" class="up-rows">
        <div v-for="(r, i) in rows" :key="i" class="up-row">
          <span>{{ r.label }}</span>
          <div v-if="r.copy" class="up-val">
            <b :class="{ mono: r.mono }" :title="r.copy">{{ r.value }}</b>
            <button type="button" class="up-copy" @click="copy(r.copy, i)">{{ copiedIdx === i ? copiedLabel : copyLabel }}</button>
          </div>
          <b v-else :class="{ mono: r.mono }">{{ r.value }}</b>
        </div>
      </div>
      <p v-if="note" class="up-note">{{ note }}</p>
      <div class="up-btns">
        <button v-if="cancel" type="button" class="up-ghost" @click="emit('done', false)">{{ cancel }}</button>
        <button type="button" class="up-primary" @click="emit('done', true)">{{ ok }}</button>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue';
defineProps<{
  title: string;
  text?: string;
  rows?: { label: string; value: string; mono?: boolean; copy?: string }[];
  copyLabel?: string;
  copiedLabel?: string;
  note?: string;
  ok: string;
  cancel?: string;
}>();
const emit = defineEmits<{ (e: 'done', v: boolean): void }>();

// 复制完整内容（收款地址）；按钮文字短暂变成「已复制」
const copiedIdx = ref(-1);
let copiedTimer: ReturnType<typeof setTimeout> | undefined;
async function copy(text: string, i: number) {
  try {
    await navigator.clipboard.writeText(text);
  } catch {
    // 不支持 clipboard API（非 https 等）时退回 execCommand
    const ta = document.createElement('textarea');
    ta.value = text;
    ta.setAttribute('readonly', '');
    ta.style.position = 'fixed';
    ta.style.opacity = '0';
    document.body.appendChild(ta);
    ta.select();
    try { document.execCommand('copy'); } catch { /* ignore */ }
    ta.remove();
  }
  copiedIdx.value = i;
  if (copiedTimer) clearTimeout(copiedTimer);
  copiedTimer = setTimeout(() => { copiedIdx.value = -1; }, 1500);
}
</script>

<style scoped lang="scss">
$bg: #1a1a1a;
$line: #3d3d3d;
$text: #f5f5f5;
$sub: rgba(245, 245, 245, .55);
.up-mask { position: fixed; inset: 0; z-index: 10010; display: flex; align-items: center; justify-content: center; padding: 16px; background: rgba(0, 0, 0, .6); }
.up-box { width: 440px; max-width: 100%; max-height: 88vh; overflow-y: auto; padding: 22px 22px 20px; border: 1px solid $line; border-radius: 18px; background: $bg; box-shadow: 0 15px 35px rgba(0, 0, 0, .5); display: flex; flex-direction: column; gap: 14px; }
.up-title { font-size: 18px; font-weight: 800; color: $text; text-align: center; }
.up-text { margin: 0; font-size: 14px; line-height: 1.7; color: rgba(245, 245, 245, .85); }
.up-rows { border: 1px solid $line; border-radius: 12px; background: #222; padding: 0 14px; }
.up-row { display: flex; justify-content: space-between; align-items: flex-start; gap: 14px; padding: 11px 0; border-bottom: 1px solid $line; font-size: 14px;
  &:last-child { border-bottom: none; }
  span { flex-shrink: 0; color: $sub; }
  b { min-width: 0; font-weight: 700; color: $text; text-align: right; overflow-wrap: anywhere; &.mono { font-family: ui-monospace, SFMono-Regular, Consolas, monospace; font-size: 12.5px; font-weight: 600; } }
}
.up-val { display: flex; align-items: center; justify-content: flex-end; gap: 8px; min-width: 0; }
.up-copy { flex-shrink: 0; height: 24px; padding: 0 10px; border: 1px solid $line; border-radius: 999px; background: transparent; color: $text; font-size: 12px; font-weight: 600; font-family: inherit; cursor: pointer; white-space: nowrap; &:hover { border-color: #ff4f9a; } }
.up-note { margin: 0; font-size: 12.5px; line-height: 1.6; color: $sub; }
.up-btns { display: flex; gap: 10px; margin-top: 2px; }
.up-primary, .up-ghost { flex: 1; height: 44px; border-radius: 14px; cursor: pointer; font-size: 15px; font-weight: 700; font-family: inherit; }
.up-primary { border: none; color: #fff; background: linear-gradient(145deg, #ff65ab, #f02c80); }
.up-ghost { border: 1px solid $line; color: $text; background: transparent; &:hover { border-color: #ff4f9a; } }
</style>
