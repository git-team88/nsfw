// 视频地址兼容 HLS（.m3u8，腾讯云自适应码流：一个主列表里带 1080p / 720p / 480p 几档）。
// 用法：<video v-video-src="url">，代替 :src="url"；不是 m3u8 的地址照旧直接设 src，行为和以前一样。
//   - 能用 hls.js（浏览器支持 MSE，桌面的 Chrome / Edge / Firefox / Safari 都行）就优先用：按需加载（不进首屏包），
//     按测到的网速自动在高清 / 流畅之间切换（ABR），且不超过播放器显示尺寸（小窗口不拉 1080p）
//   - 不支持 MSE 但原生能播 m3u8（老 iPhone 的 Safari）：直接设 src，清晰度由浏览器按网速自己切
//   - .preview 修饰符（列表封面用第一帧那种）：从最低一档起播、只缓冲两三秒，别为一张封面把整段视频拉下来
// 网络 / 解码出错先按 hls.js 的方式自救几次，救不回来再在 <video> 上派发 error 事件，页面原来的 @error 照样能收到。
import type { Directive } from "vue";
import type Hls from "hls.js";

type HlsClass = typeof Hls;
let hlsLoader: Promise<HlsClass> | null = null;
const loadHls = () => (hlsLoader ||= import("hls.js").then((m) => m.default));

interface VideoState {
  src: string;
  preview: boolean;
  hls?: Hls;
  /** 每换一次地址加 1：hls.js 异步加载回来时地址已经换了，就不再挂上去 */
  token: number;
}
const STATE = new WeakMap<HTMLVideoElement, VideoState>();

/** 是不是 HLS 地址（忽略 ?query 和 #t= 这类片段） */
export const isHlsUrl = (url: unknown) => typeof url === "string" && /\.m3u8(?:$|[?#])/i.test(url.trim());

function destroyHls(st: VideoState) {
  if (!st.hls) return;
  try { st.hls.destroy(); } catch { /* ignore */ }
  st.hls = undefined;
}

function apply(el: HTMLVideoElement, value: unknown, preview: boolean, force = false) {
  const src = value == null ? "" : String(value).trim();
  let st = STATE.get(el);
  if (!st) { st = { src: "", preview, token: 0 }; STATE.set(el, st); }
  if (!force && st.src === src && st.preview === preview) return;
  st.src = src;
  st.preview = preview;
  const token = ++st.token;
  destroyHls(st);

  if (!src) {
    // 同 :src 绑空值：去掉 src
    el.removeAttribute("src");
    return;
  }
  if (!isHlsUrl(src)) {
    el.src = src;
    return;
  }

  // m3u8：先清掉旧地址，hls.js 加载完再挂；浏览器不支持 MSE 时退回原生播放
  el.removeAttribute("src");
  const state = st;
  loadHls()
    .then((HlsCtor) => {
      if (state.token !== token) return;
      // 不支持 MSE（老 iPhone）：交给浏览器原生播放，原生也不支持的会走 <video> 自己的 error
      if (!HlsCtor.isSupported()) { el.src = src; return; }
      const hls = new HlsCtor(preview
        ? { startLevel: 0, capLevelToPlayerSize: true, maxBufferLength: 2, maxMaxBufferLength: 4, enableWorker: true }
        : {
          // 默认就是自适应：按测到的网速自动切档；首档按估算网速选，不先锁死最高档
          startLevel: -1,
          capLevelToPlayerSize: true,
          maxBufferLength: 30,
          enableWorker: true,
        });
      state.hls = hls;
      let netRetry = 0;
      let mediaRetry = 0;
      hls.on(HlsCtor.Events.ERROR, (_evt, data) => {
        if (!data.fatal || state.hls !== hls) return;
        // 主列表都拿不到（多半是视频域名的跨域白名单没有当前站点，比如本地 localhost）：
        // 浏览器自己能播 m3u8 的（Safari、新版 Chrome）退回原生播放，原生不走跨域检查；清晰度由浏览器自己切
        if (data.details === HlsCtor.ErrorDetails.MANIFEST_LOAD_ERROR && el.canPlayType("application/vnd.apple.mpegurl")) {
          destroyHls(state);
          el.src = src;
          return;
        }
        if (data.type === HlsCtor.ErrorTypes.NETWORK_ERROR && netRetry < 3) {
          netRetry++;
          hls.startLoad();
        } else if (data.type === HlsCtor.ErrorTypes.MEDIA_ERROR && mediaRetry < 2) {
          mediaRetry++;
          hls.recoverMediaError();
        } else {
          destroyHls(state);
          el.dispatchEvent(new Event("error"));
        }
      });
      hls.loadSource(src.split("#")[0]);
      hls.attachMedia(el);
    })
    .catch(() => {
      // hls.js 加载失败（断网等）：退回直接设 src，至少 Safari 之外报个 error 出来
      if (state.token === token) el.src = src;
    });
}

/** 同一个地址重新加载（相当于 video.load()）：挂着 hls.js 时直接 load() 会把它拆掉，这里重建一次 */
export function reloadVideo(el: HTMLVideoElement | null | undefined) {
  if (!el) return;
  const st = STATE.get(el);
  if (st?.hls) apply(el, st.src, st.preview, true);
  else el.load();
}

export const vVideoSrc: Directive<HTMLVideoElement, unknown> = {
  mounted(el, binding) { apply(el, binding.value, !!binding.modifiers.preview); },
  updated(el, binding) { apply(el, binding.value, !!binding.modifiers.preview); },
  beforeUnmount(el) {
    const st = STATE.get(el);
    if (st) { st.token++; destroyHls(st); }
    STATE.delete(el);
  },
};
