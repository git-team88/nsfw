// USDT 付款（新流程，见「PC Web · USDT 支付接口对接说明」2026-12-15）：
//   建单（传付款钱包）→ 按建单返回的金额 / 网络 / 合约 / 收款地址确认 → 转账一次
//   → 先存下订单和交易号 → 同一钱包签 signature_prefix + 交易号 → 带 wallet_signature 报单
//   报单只有外层 code = 0 且 data.code = 999 才算成功；888 是待核验，不能再转账。
// 已经转账但没签名 / 没核验完的单子存在本地（按环境、站点、账号隔离），再点同一个商品付款时先续上原单，不重新建单。
import i18n from '@/lang/i18n';
import BigNumber from 'bignumber.js';
import Web3 from 'web3';
import { createApp, h } from 'vue';
import api from '@/api/index';
import { toast } from '@/util/toast';
import { ensureChain } from '@/util/wallet';
import { trimTrailingZeros } from '@/util/currency';
import { baseUrl, ACTIVE_CHAIN_ID_DECIMAL, ACTIVE_CHAIN_NAME } from '@/util/config';
import UsdtPayDialog from '@/components/UsdtPayDialog.vue';

/** 本站 siteid（和 request.ts 请求头一致） */
const SITE_ID = '1';

export type UsdtKind = 'ai' | 'blogger' | 'book';

export interface UsdtOrder {
  order_id: string;
  amount_expected: string;
  currency: string;
  chain_id: number;
  token: string;
  recipient: string;
  signature_prefix: string;
}

type Stage = 'created' | 'sent' | 'signed' | 'pending';
interface PayRecord {
  kind: UsdtKind;
  /** 商品 id：AI 套餐 plan_id / 博主 id / 合集 book_id */
  target: string;
  wallet: string;
  order: UsdtOrder;
  txHash?: string;
  signature?: string;
  stage: Stage;
  at: number;
}

export type UsdtPayStatus = 'success' | 'pending' | 'review' | 'cancelled' | 'failed' | 'error';
export interface UsdtPayResult {
  status: UsdtPayStatus;
  orderId?: string;
  /** 服务端确定的应付金额（已去掉末尾的 0），成功页上报用 */
  amount?: string;
  /** status = error 时：建单接口的原始返回，调用方按业务码处理（21047 已购买等） */
  res?: any;
}

const t = (k: string, named?: Record<string, unknown>) => (i18n.global.t as any)(`usdtPay.${k}`, named || {}) as string;
const ADDRESS = /^0x[0-9a-fA-F]{40}$/;
const TRANSFER_SELECTOR = '0xa9059cbb';
const DECIMALS_SELECTOR = '0x313ce567';
const BALANCE_OF_SELECTOR = '0x70a08231';

// ---------------- 本地记录 ----------------
// 按文档：签名只放内存，本地只存订单、付款钱包、交易号和阶段；刷新页面后用原钱包补签
const signatures = new Map<string, string>();
function storeKey() {
  let host = baseUrl;
  try { host = new URL(baseUrl).host; } catch {}
  return `usdtPay:v1:${host}:${SITE_ID}:${localStorage.getItem('uid') || 'guest'}`;
}
function loadRecords(): Record<string, PayRecord> {
  try {
    const v = JSON.parse(localStorage.getItem(storeKey()) || '{}');
    if (!v || typeof v !== 'object') return {};
    for (const r of Object.values(v) as PayRecord[]) {
      const sig = r?.order?.order_id && signatures.get(r.order.order_id);
      if (sig) r.signature = sig;
    }
    return v;
  } catch { return {}; }
}
function saveRecord(r: PayRecord) {
  const all = loadRecords();
  if (r.signature) signatures.set(r.order.order_id, r.signature);
  all[r.order.order_id] = { ...r, signature: undefined };
  // 只留最近 30 天、最多 20 条（没转账的单子没必要久留）
  const keep = Object.values(all)
    .filter((x) => x && x.order && (Date.now() - x.at < 30 * 86400e3))
    .sort((a, b) => b.at - a.at)
    .slice(0, 20);
  try { localStorage.setItem(storeKey(), JSON.stringify(Object.fromEntries(keep.map((x) => [x.order.order_id, x])))); } catch {}
}
function removeRecord(orderId: string) {
  signatures.delete(orderId);
  const all = loadRecords();
  delete all[orderId];
  for (const r of Object.values(all)) delete r.signature;
  try { localStorage.setItem(storeKey(), JSON.stringify(all)); } catch {}
}
/** 同一商品已经转了账、还没核验完的单子 */
function unresolved(kind: UsdtKind, target: string): PayRecord | null {
  return Object.values(loadRecords())
    .filter((r) => r.kind === kind && r.target === target && r.stage !== 'created' && r.txHash)
    .sort((a, b) => b.at - a.at)[0] || null;
}

// ---------------- 弹窗 ----------------
// copy：有值时这一行后面带「复制」按钮，复制的是完整内容（value 可以是缩短后的显示值）
export interface DialogRow { label: string; value: string; mono?: boolean; copy?: string }
export function usdtDialog(opts: { title: string; rows?: DialogRow[]; text?: string; note?: string; ok: string; cancel?: string }): Promise<boolean> {
  return new Promise((resolve) => {
    const el = document.createElement('div');
    document.body.appendChild(el);
    const app = createApp({
      render: () => h(UsdtPayDialog, {
        ...opts,
        copyLabel: t('copy'),
        copiedLabel: t('copied'),
        onDone: (v: boolean) => { app.unmount(); el.remove(); resolve(v); },
      }),
    });
    app.mount(el);
  });
}
const short = (a: string) => (a.length > 14 ? `${a.slice(0, 6)}…${a.slice(-4)}` : a);

// ---------------- 链上 ----------------
function parseOrder(d: any): UsdtOrder | null {
  if (!d || typeof d !== 'object') return null;
  const chain = Number(d.chain_id);
  const ok = typeof d.order_id === 'string' && d.order_id
    && typeof d.amount_expected === 'string' && new BigNumber(d.amount_expected).gt(0)
    && d.currency === 'USDT'
    && Number.isInteger(chain)
    && typeof d.token === 'string' && ADDRESS.test(d.token)
    && typeof d.recipient === 'string' && ADDRESS.test(d.recipient)
    && typeof d.signature_prefix === 'string' && d.signature_prefix;
  return ok ? { ...d, chain_id: chain } : null;
}
async function chainOf(provider: any): Promise<number> {
  const id = await provider.request({ method: 'eth_chainId' });
  return typeof id === 'number' ? id : parseInt(String(id), 16);
}
async function currentAccount(provider: any): Promise<string> {
  const list = await provider.request({ method: 'eth_accounts' }).catch(() => []);
  return String((Array.isArray(list) && list[0]) || '').toLowerCase();
}
const pad32 = (hex: string) => hex.replace(/^0x/, '').toLowerCase().padStart(64, '0');
function utf8Hex(s: string) {
  return '0x' + Array.from(new TextEncoder().encode(s), (b) => b.toString(16).padStart(2, '0')).join('');
}
/** 钱包拒绝（用户点了取消） */
const rejected = (e: any) => e?.code === 4001 || e?.code === 'ACTION_REJECTED' || /user (rejected|denied)/i.test(String(e?.message || ''));

// ---------------- 签名 + 报单 ----------------
const retryTimers = new Map<string, number>();

async function report(rec: PayRecord): Promise<'success' | 'pending' | 'review' | 'unknown'> {
  const data = { order_id: rec.order.order_id, tx_hash: rec.txHash!, wallet_signature: rec.signature! };
  let res: any;
  try {
    res = rec.kind === 'book' ? await api.webThreeCallbackUBookPaid(data) : await api.webThreeCallbackUPaid(data);
  } catch {
    return 'unknown'; // 超时 / 断网 / 非 JSON：已经转账了，留着原单下次核验
  }
  if (Number(res?.code) === 0 && Number(res?.data?.code) === 999) return 'success';
  if (Number(res?.code) === 0 && Number(res?.data?.code) === 888) return 'pending';
  if (res && typeof res === 'object' && res.code !== undefined) return 'review';
  return 'unknown';
}

/** 888：约 2 分钟后按原单补报，最多 3 次；刷新页面后不自动弹签名 */
function scheduleRetry(rec: PayRecord, onLateSuccess?: () => void, attempt = 1) {
  const id = rec.order.order_id;
  window.clearTimeout(retryTimers.get(id));
  if (attempt > 3) return;
  retryTimers.set(id, window.setTimeout(async () => {
    retryTimers.delete(id);
    if (!loadRecords()[id]) return; // 已经在别处核验完了
    const r = await report(rec);
    if (r === 'success') {
      removeRecord(id);
      toast(t('done'));
      onLateSuccess?.();
    } else if (r === 'pending' || r === 'unknown') {
      scheduleRetry(rec, onLateSuccess, attempt + 1);
    }
  }, 120e3));
}

async function signAndReport(rec: PayRecord, provider: any | null, onLateSuccess?: () => void): Promise<UsdtPayResult> {
  const base = { orderId: rec.order.order_id, amount: trimTrailingZeros(rec.order.amount_expected) };
  if (!rec.signature) {
    if (!provider) return { ...base, status: 'pending' };
    if ((await currentAccount(provider)) !== rec.wallet) {
      toast(t('wrongWallet', { wallet: short(rec.wallet) }));
      return { ...base, status: 'pending' };
    }
    // 签名原文：服务端给的前缀（末尾是「Transaction: 」）+ 小写交易号，前缀不改不 trim
    const message = rec.order.signature_prefix + rec.txHash;
    toast(t('signing'));
    let signature = '';
    try {
      signature = String(await provider.request({ method: 'personal_sign', params: [utf8Hex(message), rec.wallet] }));
    } catch (e: any) {
      await usdtDialog({ title: t('signLaterTitle'), text: t('signLater'), rows: [{ label: t('orderNo'), value: rec.order.order_id, mono: true }], ok: t('ok') });
      return { ...base, status: 'pending' };
    }
    let signer = '';
    try { signer = String(new Web3().eth.accounts.recover(message, signature)).toLowerCase(); } catch {}
    if (!/^0x[0-9a-fA-F]{130}$/.test(signature) || signer !== rec.wallet) {
      toast(t('signMismatch'));
      return { ...base, status: 'pending' };
    }
    rec.signature = signature;
    rec.stage = 'signed';
    saveRecord(rec);
  }

  const r = await report(rec);
  if (r === 'success') {
    removeRecord(rec.order.order_id);
    window.clearTimeout(retryTimers.get(rec.order.order_id));
    retryTimers.delete(rec.order.order_id);
    return { ...base, status: 'success' };
  }
  const rows: DialogRow[] = [
    { label: t('orderNo'), value: rec.order.order_id, mono: true },
    { label: t('txHash'), value: rec.txHash!, mono: true },
  ];
  if (r === 'review') {
    rec.stage = 'signed';
    saveRecord(rec);
    await usdtDialog({ title: t('reviewTitle'), text: t('reviewText'), rows, ok: t('ok') });
    return { ...base, status: 'review' };
  }
  rec.stage = 'pending';
  saveRecord(rec);
  scheduleRetry(rec, onLateSuccess);
  await usdtDialog({ title: t('pendingTitle'), text: t('pendingText'), rows, ok: t('ok') });
  return { ...base, status: 'pending' };
}

// ---------------- 入口 ----------------
/**
 * 用 USDT 付款。调用前已经连好钱包（provider + account）。
 * createOrder 用传进来的钱包地址建单（表单必须带 wallet 和 wallet_signature_version: '1'），返回接口原文；shownAmount 是页面上给用户看的价格，和建单金额不一致时提示价格变化。
 */
export async function payWithUsdt(opts: {
  kind: UsdtKind;
  target: string | number;
  provider: any;
  account: string;
  shownAmount?: string;
  createOrder: (wallet: string) => Promise<any>;
  onLateSuccess?: () => void;
}): Promise<UsdtPayResult> {
  const { kind, provider, onLateSuccess } = opts;
  const target = String(opts.target);
  const account = String(opts.account || '').toLowerCase();
  if (!ADDRESS.test(account)) { toast(t('badOrder')); return { status: 'failed' }; }

  // 1) 同一商品有已转账、没核验完的单子：续原单，不重新建单、不再转账
  const prev = unresolved(kind, target);
  if (prev) {
    if (!prev.signature) {
      const go = await usdtDialog({
        title: t('resumeTitle'), text: t('resumeText'),
        rows: [
          { label: t('amount'), value: `${trimTrailingZeros(prev.order.amount_expected)} USDT` },
          { label: t('wallet'), value: short(prev.wallet), mono: true },
          { label: t('orderNo'), value: prev.order.order_id, mono: true },
        ],
        ok: t('resumeOk'), cancel: t('cancel'),
      });
      if (!go) return { status: 'cancelled', orderId: prev.order.order_id };
    }
    return signAndReport(prev, provider, onLateSuccess);
  }

  // 2) 建单（必须带付款钱包）
  const res = await opts.createOrder(account);
  if (Number(res?.code) === 21059) {
    // 建单要声明 wallet_signature_version=1；版本不被支持时不转账，提示刷新或换支付方式
    toast(t('needUpdate'));
    return { status: 'cancelled', res };
  }
  if (!(Number(res?.code) === 0)) return { status: 'error', res };
  const order = parseOrder(res?.data);
  if (!order) {
    // 旧版响应只有订单号：停止，不用本地金额 / 合约 / 收款地址转账
    toast(t('badOrder'));
    return { status: 'failed', orderId: res?.data?.order_id };
  }
  const rec: PayRecord = { kind, target, wallet: account, order, stage: 'created', at: Date.now() };
  const amount = trimTrailingZeros(order.amount_expected);
  const done = (status: UsdtPayStatus): UsdtPayResult => { removeRecord(order.order_id); return { status, orderId: order.order_id, amount }; };

  // 3) 网络：订单、页面环境、钱包三者一致
  if (order.chain_id !== ACTIVE_CHAIN_ID_DECIMAL) { toast(t('badOrder')); return done('failed'); }
  try {
    if ((await chainOf(provider)) !== order.chain_id) {
      if (!(await ensureChain(provider)) || (await chainOf(provider)) !== order.chain_id) return done('failed');
    }
  } catch { toast(t('wrongNetwork', { network: ACTIVE_CHAIN_NAME })); return done('failed'); }

  // 4) 精度、余额（按订单指定的合约读）
  let units: BigNumber;
  try {
    const decimals = parseInt(await provider.request({ method: 'eth_call', params: [{ to: order.token, data: DECIMALS_SELECTOR }, 'latest'] }), 16);
    if (decimals !== 6 && decimals !== 18) { toast(t('badOrder')); return done('failed'); }
    units = new BigNumber(order.amount_expected).times(new BigNumber(10).pow(decimals));
    if (!units.isInteger() || units.lte(0)) { toast(t('badOrder')); return done('failed'); }
    const balance = new BigNumber(await provider.request({ method: 'eth_call', params: [{ to: order.token, data: BALANCE_OF_SELECTOR + pad32(account) }, 'latest'] }));
    if (balance.isNaN() || balance.lt(units)) {
      toast((i18n.global.t as any)('subscribe.insufficientUsdtBalance', { network: ACTIVE_CHAIN_NAME }));
      return done('failed');
    }
  } catch {
    toast(t('badOrder'));
    return done('failed');
  }

  // 5) 转账前确认：金额、网络、收款地址；价格和页面不一致时说明
  saveRecord(rec);
  const changed = opts.shownAmount && new BigNumber(String(opts.shownAmount).replace(/,/g, '')).isFinite()
    && !new BigNumber(String(opts.shownAmount).replace(/,/g, '')).eq(order.amount_expected);
  const ok = await usdtDialog({
    title: t('confirmTitle'),
    rows: [
      { label: t('amount'), value: `${amount} USDT` },
      { label: t('network'), value: ACTIVE_CHAIN_NAME },
      // 收款地址缩短显示（前 6 位…后 4 位，够和钱包弹窗对照），带复制按钮复制完整地址
      { label: t('recipient'), value: short(order.recipient), copy: order.recipient, mono: true },
      { label: t('orderNo'), value: order.order_id, mono: true },
    ],
    note: changed ? t('priceChanged', { old: trimTrailingZeros(String(opts.shownAmount).replace(/,/g, '')), amount }) : t('confirmNote'),
    ok: t('pay'), cancel: t('cancel'),
  });
  if (!ok) return done('cancelled');
  if ((await currentAccount(provider)) !== account) { toast(t('wrongWallet', { wallet: short(account) })); return done('failed'); }

  // 6) 转账一次：订单指定的合约直接转给 recipient；拿到交易号先存下来
  let txHash = '';
  try {
    txHash = String(await provider.request({
      method: 'eth_sendTransaction',
      params: [{ from: account, to: order.token, data: TRANSFER_SELECTOR + pad32(order.recipient) + pad32(units.toString(16)) }],
    })).toLowerCase();
  } catch (e: any) {
    if (rejected(e)) return done('cancelled');
    const msg = String(e?.data?.message || e?.message || '');
    toast(/insufficient/i.test(msg) ? (i18n.global.t as any)('subscribe.insufficientUsdtOrGas') : (msg || (i18n.global.t as any)('fail')));
    return done('failed');
  }
  if (!/^0x[0-9a-f]{64}$/.test(txHash)) {
    // 钱包没给出合法交易号：无法确认是否广播，留着记录不重复付款
    rec.stage = 'sent';
    rec.txHash = txHash;
    saveRecord(rec);
    await usdtDialog({ title: t('reviewTitle'), text: t('reviewText'), rows: [{ label: t('orderNo'), value: order.order_id, mono: true }], ok: t('ok') });
    return { status: 'review', orderId: order.order_id, amount };
  }
  rec.txHash = txHash;
  rec.stage = 'sent';
  rec.at = Date.now();
  saveRecord(rec);

  // 7) 签名并报单
  return signAndReport(rec, provider, onLateSuccess);
}
