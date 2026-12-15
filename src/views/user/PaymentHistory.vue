<template>
  <div class="user-payment-history">
    <Header :cur="-1"></Header>
    <div class="container">
      <UserSidebar v-model="sidebarKey" />
      <div class="main">
        <div class="panel-top">
          <div class="panel-title">{{ t("user.paymentHistory.title") }}</div>
        </div>
        <div class="content">

          <div class="tabs-row">
            <div class="tabs">
              <div
                v-if="showDramaUnlockTab"
                class="tab-item"
                :class="{ active: activeSubTab == 'unlocked' }"
                @click="switchTab('unlocked')"
              >
                {{ t("collection.tabUnlocked") }}
              </div>
              <!-- 漫剧会员功能本站不启用：漫剧订阅 tab 去掉（列表代码保留）
              <div
                class="tab-item"
                :class="{ active: activeSubTab == 'drama-member' }"
                @click="switchTab('drama-member')"
              >
                {{ t("user.sidebar.dramaMember") }}
              </div>
              -->
              <div
                class="tab-item"
                :class="{ active: activeSubTab == 'subscribe' }"
                @click="switchTab('subscribe')"
              >
                {{ t("user.paymentHistory.tabSubscribe") }}
              </div>
              <div
                class="tab-item"
                :class="{ active: activeSubTab == 'recharge' }"
                @click="switchTab('recharge')"
              >
                {{ t("user.paymentHistory.tabRecharge") }}
              </div>
              <div
                class="tab-item"
                :class="{ active: activeSubTab == 'topup' }"
                @click="switchTab('topup')"
              >
                {{ t("user.paymentHistory.tabTopUp") }}
              </div>
            </div>
            <div class="actions-right" v-if="hasData">
              <button class="view-all-btn" @click="viewAllPaymentHistory">
                {{ t('user.paymentHistory.viewAll') }}
              </button>
              <div class="info-icon" @mouseenter="showInfo = true" @mouseleave="showInfo = false">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#f5f5f5" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><path d="M12 16v-4"/><path d="M12 8h.01"/></svg>
                <div class="info-tooltip" v-if="showInfo">
                  {{ t('user.paymentHistory.infoTooltip') }}
                </div>
              </div>
            </div>
          </div>

          <template v-if="loading">
            <div class="loading-state">
              <div class="loading-spinner"></div>
              <div class="loading-text">{{ t('home.loading') }}</div>
            </div>
          </template>
          <template v-else>
            <!-- Processing Tab Content -->
            <div v-if="activeMainTab == 'processing'">
              <div class="list-area" v-if="activeSubTab === 'subscribe'">
                <div class="sub-item" v-for="(item, idx) in processingList" :key="item.id" :style="{ animationDelay: `${Math.min(idx, 10) * 45}ms` }">
                  <div class="left">
                    <img class="avatar" :src="item.avatar || defaultAvatar" alt="" @click="goUserHome(item.userId)" @error="($event.target as HTMLImageElement).src = defaultAvatar" />
                    <div class="info">
                      <div class="name">{{ item.name }}</div>
                      <div class="id">{{ t('user.paymentHistory.id') }}{{ item.userId }}</div>
                    </div>
                  </div>
                  <div class="right">
                    <div class="price-info">
                      <div class="price">{{ item.isWeb3 ? '' : fiatPrefix(item.fiatCurrency) }}{{ item.isWeb3 ? trimZeros(item.web3Price) : scaleFiatPrice(item.price, item.fiatCurrency) }} {{ item.isWeb3 ? 'USDT' : fiatSuffix(item.fiatCurrency, t('aiRecharge.unit')) }}{{ t('user.paymentHistory.month') }}</div>
                      <div class="date">
                        {{ t('user.paymentHistory.valid') }} {{ formatTimestamp(item.startTime) }}-{{ formatTimestamp(item.endTime) }}
                      </div>
                    </div>

                    <div class="operate-box" v-if="!item.isWeb3">
                      <div class="more-box" v-if="!item.autoRenew">
                        <img
                          class="more-icon"
                          src="@/assets/images/detail/menu.png"
                          alt=""
                          @click="toggleMoreMenu(item.id, $event)"
                        />
                        <div class="more-menu" v-if="showMoreMenu[item.id]" :style="menuStyle[item.id]">
                          <div class="menu-item" @click="turnOffAutoRenewal(item.id)">
                            {{ t("user.myFollowsSubs.autoRenewOff") }}
                          </div>
                        </div>
                      </div>

                      <div class="menu-auto" v-else @click="turnOnAutoRenewal(item.id, 1)">
                        <b></b>
                        {{ t("user.myFollowsSubs.autoRenewOn") }}
                      </div>

                    </div>
                  </div>
                </div>
                <EmptyState v-if="!processingList.length" />
              </div>

              <!-- 漫剧解锁。结构套用本页其它列表的 .sub-item，样式跟着各项目走 -->
              <div class="list-area" v-if="activeSubTab === 'unlocked'">
                <div
                  class="sub-item drama-item"
                  v-for="(item, idx) in dramaUnlockList"
                  :key="idx"
                  :style="{ animationDelay: `${Math.min(idx, 10) * 45}ms` }"
                  @click="goDramaDetail(item)"
                >
                  <div class="left">
                    <img
                      class="avatar"
                      :src="item.cover || defaultAvatar"
                      alt=""
                      @error="($event.target as HTMLImageElement).src = defaultAvatar"
                    />
                    <div class="info">
                      <div class="name">
                        <span class="drama-badge">{{ t('home.contentType.drama') }}</span>
                        <span class="drama-title">{{ item.title }}</span>
                      </div>
                      <div class="drama-meta">
                        <span class="drama-price">
                          {{ item.isWeb3 ? trimZeros(item.web3Price ?? '') + ' USDT' : fiatPrefix(item.fiatCurrency || 'jpy') + scaleFiatPrice(item.price ?? '', item.fiatCurrency || 'jpy') + fiatSuffix(item.fiatCurrency || 'jpy', t('aiRecharge.unit')) }}
                        </span>
                        <span class="drama-state">{{ t('collection.unlockedFullSeries') }}</span>
                      </div>
                    </div>
                  </div>
                  <div class="right">
                    <div class="operate-box">
                      <button class="view-all-btn" @click.stop="goDramaDetail(item)">
                        {{ t('collection.viewDetail') }}
                      </button>
                    </div>
                  </div>
                </div>
                <EmptyState v-if="!dramaUnlockList.length" />
              </div>

              <!-- 漫剧订阅（平台会员）的购买记录：月会员 / 季会员…，有效期、金额、续费状态 -->
              <!-- 左：套餐名 / 价格；右：有效期 / 下期续费 + 续费操作（参考 H5） -->
              <div class="list-area" v-else-if="activeSubTab === 'drama-member'">
                <div class="sub-item" v-for="(item, idx) in dramaMemberList" :key="item.id" :style="{ animationDelay: `${Math.min(idx, 10) * 45}ms` }">
                  <div class="left">
                    <div class="info">
                      <div class="name">{{ item.planName }}</div>
                      <div class="id">{{ fiatPrefix(item.currency) }}{{ scaleFiatPrice(item.price, item.currency) }}{{ fiatSuffix(item.currency, t('aiRecharge.unit')) }}</div>
                    </div>
                  </div>
                  <div class="right">
                    <div class="price-info">
                      <div class="date">{{ t('user.dramaMember.validRange') }}{{ item.startDate }}~{{ item.endDate }}</div>
                      <!-- 自动续费中：下期续费日期 = 本期到期日；取消了 / 到期了：标状态 -->
                      <div class="date">{{ t('user.dramaMember.nextRenew') }}{{ item.expired ? t('user.dramaMember.expired') : item.autoRenew ? item.endDay : t('user.dramaMember.autoRenewOffShort') }}</div>
                    </div>

                    <!-- 已到期：没操作；自动续费中：「…」里关闭；已取消续费：点「自动续费」重新打开 -->
                    <div class="operate-box" v-if="!item.expired">
                      <div class="more-box" v-if="item.autoRenew">
                        <img
                          class="more-icon"
                          src="@/assets/images/detail/menu.png"
                          alt=""
                          @click="toggleMoreMenu(dramaMemberMenuKey(item.id), $event)"
                        />
                        <div class="more-menu" v-if="showMoreMenu[dramaMemberMenuKey(item.id)]" :style="menuStyle[dramaMemberMenuKey(item.id)]">
                          <div class="menu-item" @click="turnOffAutoRenewal(dramaMemberMenuKey(item.id))">
                            {{ t("user.myFollowsSubs.autoRenewOff") }}
                          </div>
                        </div>
                      </div>
                      <div class="menu-auto" v-else @click="turnOnAutoRenewal(dramaMemberMenuKey(item.id), 3)">
                        <b></b>
                        {{ t("user.myFollowsSubs.autoRenewOn") }}
                      </div>
                    </div>
                  </div>
                </div>
                <EmptyState v-if="!dramaMemberList.length" />
              </div>

              <div class="list-area" v-else-if="activeSubTab === 'recharge'">
                <div class="sub-item" v-for="(item, idx) in processingList" :key="item.id" :style="{ animationDelay: `${Math.min(idx, 10) * 45}ms` }">
                  <div class="left">
                    <div class="plan-info">
                      <div class="plan-name">{{ getLocalizedPlanDesc(item.plan_desc).name || item.plan_info?.name }}</div>
                      <div class="compute-info">{{ getLocalizedPlanDesc(item.plan_desc).description || item.plan_info?.description }}</div>
                    </div>
                  </div>
                  <div class="right">
                    <div class="price-info">
                      <div class="price">{{ item.isWeb3 ? '' : fiatPrefix(item.fiatCurrency) }}{{ item.isWeb3 ? trimZeros(item.web3Price) : scaleFiatPrice(item.price, item.fiatCurrency) }} {{ item.isWeb3 ? 'USDT' : fiatSuffix(item.fiatCurrency, t('aiRecharge.unit')) }}{{ getTimeUnit(item.plan_info?.billing_period || '1') }}</div>
                      <div class="date">{{ t('user.paymentHistory.valid') }} {{ formatTimestamp(item.startTime) }}-{{ formatTimestamp(item.endTime) }}</div>
                    </div>

                    <div class="operate-box" v-if="!item.isWeb3">
                      <div class="more-box" v-if="!item.autoRenew">
                        <img
                          class="more-icon"
                          src="@/assets/images/detail/menu.png"
                          alt=""
                          @click="toggleMoreMenu(item.id, $event)"
                        />
                        <div class="more-menu" v-if="showMoreMenu[item.id]" :style="menuStyle[item.id]">
                          <div class="menu-item" @click="turnOffAutoRenewal(item.id)">
                            {{ t("user.myFollowsSubs.autoRenewOff") }}
                          </div>
                        </div>
                      </div>
                      <div class="menu-auto" v-else @click="turnOnAutoRenewal(item.id, 2)">
                        <b></b>
                        {{ t("user.myFollowsSubs.autoRenewOn") }}
                      </div>
                    </div>
                  </div>
                </div>
                <EmptyState v-if="!processingList.length" />
              </div>

              <div class="list-area" v-else-if="activeSubTab === 'topup'">
                <div class="sub-item" v-for="(item, idx) in topupProcessingList" :key="item.id" :style="{ animationDelay: `${Math.min(idx, 10) * 45}ms` }">
                  <div class="left">
                    <div class="plan-info">
                      <div class="plan-name">{{ item.plan_info?.name || item.name }}</div>
                      <div class="compute-info">{{ item.plan_info?.description || item.description }}</div>
                    </div>
                  </div>
                  <div class="right">
                    <div class="price-info">
                      <div class="price">{{ item.isWeb3 ? '' : fiatPrefix(item.fiatCurrency) }}{{ item.isWeb3 ? trimZeros(item.web3Price) : scaleFiatPrice(item.price, item.fiatCurrency) }} {{ item.isWeb3 ? item.currency : fiatSuffix(item.fiatCurrency, t('aiRecharge.unit')) }}</div>
                    </div>
                  </div>
                </div>
                <EmptyState v-if="!topupProcessingList.length" />
              </div>

              <div class="pagination-wrap" v-if="activeMainTab === 'processing' && total > pageSize">
                <Pagination :total="total" :pageSize="pageSize" v-model="page" theme="pink" />
              </div>
            </div>

            <!-- Order History Tab Content -->
            <div v-else-if="activeMainTab === 'orderHistory'">
              <div class="table">
                <div class="tbody" v-if="listData.length">
                  <div class="tr" v-for="(item, idx) in listData" :key="item.id" :style="{ animationDelay: `${Math.min(idx, 10) * 45}ms` }">
                    <div class="td time">{{ formatTimestamp(item.issued_at || item.pay_time) }}</div>
                    <div class="td info">{{ activeSubTab == 'recharge' ? t('user.paymentHistory.tabRecharge') : activeSubTab == 'topup' ? t('user.paymentHistory.tabTopUp') : t('user.paymentHistory.subscriptionType')}}</div>
                    <div class="td quantity">{{ item.quantity || 1 }}</div>
                    <div class="td amount">{{ isWeb3Order(item) ? '' : fiatPrefix(item.currency || 'jpy') }}{{ isWeb3Order(item) ? trimZeros(item.web3?.price) : scaleFiatPrice(item.amount, item.currency || 'jpy') }} {{ isWeb3Order(item) ? (item.web3?.currency || 'USDT') : fiatSuffix(item.currency || 'jpy', t('aiRecharge.unit')) }}</div>
                    <div class="td actions">
                      <template v-if="item.is_invoiced === '1'">
                        <button class="btn-view" @click="viewInvoice(item)">
                          {{ t("user.paymentHistory.viewInvoice") }}
                        </button>
                        <button class="btn-download" @click="downloadInvoice(item)">
                          {{ t("user.paymentHistory.downloadInvoice") }}
                        </button>
                      </template>
                      <template v-else>
                        <button class="btn-invoice" @click="openInvoiceModal(item)">
                          {{ t("user.paymentHistory.issueInvoice") }}
                        </button>
                      </template>

                    </div>
                  </div>
                </div>
                <EmptyState v-if="!listData.length" />
              </div>

              <div class="pagination-wrap" v-if="total > pageSize">
                <Pagination :total="total" :pageSize="pageSize" v-model="page" theme="pink" />
              </div>
            </div>
          </template>
        </div>
      </div>
    </div>

    <!-- Invoice Modal -->
    <div class="modal-mask" v-if="showInvoiceModal">
      <div class="modal">
        <img
          class="modal-close"
          src="@/assets/images/base/close.png"
          alt=""
          @click="showInvoiceModal = false"
        />
        <div class="modal-title">{{ t("user.paymentHistory.modalTitle") }}</div>
        <div class="modal-tip">{{ t("user.paymentHistory.modalTip") }}</div>
        <div class="form-item">
          <label>{{ t("user.paymentHistory.emailLabel") }}</label>
          <input
            type="text"
            v-model="invoiceEmail"
            :placeholder="t('user.paymentHistory.emailPlaceholder')"
          />
        </div>
        <div class="modal-actions">
          <button class="btn-cancel" @click="showInvoiceModal = false">
            {{ t("user.interactive.cancel") }}
          </button>
          <button class="btn-confirm" @click="confirmInvoice">
            {{ t("user.interactive.apply") }}
          </button>
        </div>
      </div>
    </div>

    <UploadMask :visible="autoRenewLoading" :text="t('loading')" />
  </div>
</template>

<script setup lang="ts">
import Header from "@/components/Header.vue";
import UserSidebar from "@/components/UserSidebar.vue";
import EmptyState from "@/components/EmptyState.vue";
import { fetchMyDramaMemberSubsPaged, formatDramaMemberDateTime, formatDramaMemberDate } from "@/util/dramaMember";
import Pagination from "@/components/Pagination.vue";
import UploadMask from "@/components/UploadMask.vue";
import { ref, onMounted, onBeforeUnmount, watch, computed } from "vue";
import { useI18n } from "vue-i18n";
import { useRouter, useRoute } from "vue-router";
import api from "@/api/index";
import { toast } from "@/util/toast";
import { formatTimestamp, apiErrorMessage } from '@/util/utils';
import defaultAvatar from "@/assets/images/base/avatar.png";
import { fiatPrefix, fiatSuffix, scaleFiatPrice } from '@/util/currency';

const { t, locale } = useI18n();

function trimZeros(val: string | number): string {
  const s = String(val);
  if (s == '' || s == '0') return s;
  const num = parseFloat(s);
  if (isNaN(num)) return s;
  return num.toString();
}

/** 是不是 USDT 订单：先看订单号前缀 web3_，没有前缀再看接口下发的单位是不是 USDT */
function isWeb3Order(item: any): boolean {
  if (String(item?.stripe_subscription_id || item?.order_id || '').toLowerCase().startsWith('web3')) return true;
  return /^usdt$/i.test(String(item?.currency || item?.web3?.currency || '').trim());
}

function getPlanDescLang() {
  if (locale.value === 'zh') return 'cn';
  return locale.value;
}

function getLocalizedPlanDesc(planDesc: any[]) {
  if (!planDesc || !planDesc.length) return { name: '', description: '' };
  const lang = getPlanDescLang();
  const matched = planDesc.find((d: any) => d.language == lang);
  const fallback = planDesc.find((d: any) => d.language == 'en') || planDesc[0];
  const desc = matched || fallback;
  return { name: desc.name || '', description: desc.description || '' };
}
const router = useRouter();
const route = useRoute();
const sidebarKey = ref("payment-history");
const activeMainTab = ref<"processing" | "orderHistory">("processing");
// 漫剧解锁 tab 的开关。nsfw 还没有漫剧这个内容类型，先关掉；
// 功能补齐时改成 true，列表和路由都是现成的。
const showDramaUnlockTab = false;
const activeSubTab = ref<"subscribe" | "recharge" | "topup" | "unlocked" | "drama-member">("subscribe");

// 漫剧解锁记录，数据来自 book/getBookOrderList（我的合集购买订单）
interface DramaUnlockItem {
  postId?: string | number;
  bookId?: string | number;
  cover?: string;
  title?: string;
  price?: string | number;
  fiatCurrency?: string;
  isWeb3?: boolean;
  web3Price?: string | number;
}
const dramaUnlockList = ref<DramaUnlockItem[]>([]);
/** 漫剧订阅（平台会员）购买记录：book/getMyMongaSubAllList（分页，总数 allnums），解析在 util/dramaMember.ts */
interface DramaMemberItem { id: string | number; planName: string; period: string; startTime: string | number; endTime: string | number; startDate: string; endDate: string; endDay: string; price: string | number; currency: string; autoRenew: boolean; expired: boolean }
const dramaMemberList = ref<DramaMemberItem[]>([]);
async function fetchDramaMemberList() {
  loading.value = true;
  try {
    // 订阅记录里自带 plan（套餐名 / 价格 / valid_days），不用再拉套餐列表
    const paged = await fetchMyDramaMemberSubsPaged(page.value, pageSize.value);
    const subs = paged.list;
    total.value = paged.total;
    dramaMemberList.value = subs.map((s) => {
      const plan = s.plan;
      return {
        id: s.id,
        planName: dramaMemberPlanName(plan),
        period: dramaMemberPeriod(plan),
        startTime: s.startTime,
        endTime: s.endTime,
        // 有效期「2026.10.10~2026.11.10」：开始 updated_at、结束 current_period_end；万一开始时间为空就按到期日往前推 valid_days
        startDate: dramaMemberDate(s.startTime || shiftDays(s.endTime, -(Number(plan?.valid_days) || 0))),
        endDate: dramaMemberDate(s.endTime),
        // 下期续费只要日期
        endDay: formatDramaMemberDate(s.endTime).replace(/-/g, '.'),
        // plan 是 Record<string, unknown>，取出来的 price / currency 类型未知，这里按字符串或数字用
        price: (s.price || plan?.price || '') as string | number,
        currency: String(s.currency || plan?.currency || 'jpy'),
        autoRenew: s.autoRenew,
        expired: String(s.raw?.status ?? '') === '2',
      };
    });
  } catch (e) {
    console.error(e);
    dramaMemberList.value = [];
    total.value = 0;
    toast(t('fail'));
  } finally {
    loading.value = false;
  }
}
/** 价格后面的周期「/月」「/3个月」…，按套餐的 valid_days */
function dramaMemberPeriod(plan: Record<string, unknown> | null): string {
  const d = Number(plan?.valid_days) || 0;
  if (!d) return '';
  if (d === 30) return t('user.dramaMember.perMonth');
  if (d === 90) return t('user.dramaMember.perQuarter');
  if (d === 180) return t('user.dramaMember.perHalfYear');
  if (d === 360 || d === 365) return t('user.dramaMember.perYear');
  return t('user.dramaMember.perDays', { days: d });
}
/** 时间显示成 2026.10.10 11:53:02（带时分秒） */
function dramaMemberDate(v: unknown): string {
  return formatDramaMemberDateTime(v).replace(/-/g, '.');
}
/** 日期串往前 / 后推 N 天，返回时间戳（毫秒）；推不了（空 / 非法）返回空串 */
function shiftDays(v: unknown, days: number): number | string {
  if (!v || !days) return '';
  const ms = new Date(String(v).replace(/-/g, '/')).getTime();
  return Number.isFinite(ms) ? ms + days * 86400000 : '';
}
/** 「…」菜单 / 开关续费按 id 记状态，加前缀避免和博主订阅的 id 撞上 */
function dramaMemberMenuKey(id: string | number): string {
  return 'dm-' + String(id);
}
// 列表左侧头像（改成套餐名 / 价格后不再显示）
// const myAvatar = (() => {
//   try {
//     const info = JSON.parse(localStorage.getItem('userInfo') || 'null');
//     return String(info?.avatar || '');
//   } catch {
//     return '';
//   }
// })();
/** 套餐名：plan 的 title_xx 按语言取，没填退回 title_en */
function dramaMemberPlanName(plan: Record<string, unknown> | null): string {
  if (!plan) return '';
  const l = String(locale.value || '');
  const suffix = l.startsWith('zh') ? 'cn' : l === 'tc' ? 'tc' : l === 'jp' || l.startsWith('ja') ? 'ja' : l === 'ko' ? 'kr' : l === 'th' ? 'th' : 'en';
  return String(plan['title_' + suffix] || plan.title_en || '').trim();
}

/**
 * 我的漫剧合集购买订单。
 *
 * 接口一条记录长这样：
 *   { book_id, price, currency, pay_type, author_id, created_at, book_info: { title, cover, ... } }
 * 没有主键字段，列表 key 用下标 —— 这个列表每次都是整体替换，不做原地增删。
 * 自己管 loading —— fetchProcessingData 那条路径是在 try 外面调的，
 * 这里不兜住的话，一旦请求抛异常就一直停在转圈。
 */
/**
 * 漫剧订单 USDT 金额换算：接口放大 100 倍下发（9900 -> 99），这里除回来存进 web3Price。
 * 法币走 scaleFiatPrice：日元原值，只有 usd 才除以 100。
 */
function scaleDramaPrice(value: unknown): string {
  const raw = String(value ?? '').trim();
  if (!raw) return raw;
  const n = Number(raw.replace(/[^0-9.\-]/g, ''));
  if (!Number.isFinite(n)) return raw;
  return String(parseFloat((n / 100).toFixed(6)));
}

async function fetchDramaUnlockList() {
  loading.value = true;
  try {
    const res = (await api.getBookOrderList(page.value, pageSize.value)) as any;
    if (res.code === 0 || res.code === 200) {
      const list = res.data?.data || [];
      dramaUnlockList.value = list.map((item: any) => {
        const info = item.book_info || {};
        // 按订单的单位（currency）判断：usdt 就是链上支付，显示成「X USDT」；其余都按法币走。
        // 法币按 currency 走 scaleFiatPrice（日元原值）；USDT 是放大 100 倍下发的，用 scaleDramaPrice 除回来。
        // currency 取不到时才退回看 pay_type —— 老订单可能没带这个字段。
        const orderCurrency = String(item.currency || '').trim();
        const isWeb3 = orderCurrency
          ? /^usdt$/i.test(orderCurrency)
          : /usdt|web3|crypto/i.test(String(item.pay_type || ''));
        return {
          bookId: item.book_id,
          cover: info.cover || '',
          title: info.title || '',
          price: item.price,
          fiatCurrency: item.currency || 'jpy',
          isWeb3,
          web3Price: isWeb3 ? scaleDramaPrice(item.price) : '',
        } as DramaUnlockItem;
      });
      total.value = Number(res.data?.allnums ?? res.data?.count ?? 0) || 0;
    } else {
      dramaUnlockList.value = [];
      total.value = 0;
      toast(apiErrorMessage(res));
    }
  } catch (error) {
    dramaUnlockList.value = [];
    total.value = 0;
    toast(t('fail'));
  } finally {
    loading.value = false;
  }
}

/** 查看详情 -> 合集详情页。解锁买的是整个合集，没有单集可跳 */
function goDramaDetail(item: DramaUnlockItem) {
  if (!item.bookId) {
    toast(t('collection.collectionNotFound'));
    return;
  }
  router.push(`/collection/${item.bookId}`);
}
const activeOrderHistoryTab = ref<"subscribe" | "recharge" | "topup">("subscribe");

const loading = ref(false);
const listData = ref<any[]>([]);
const processingList = ref<any[]>([]);
const topupProcessingList = ref<any[]>([]);
const page = ref(1);
const pageSize = ref(10);
const total = ref(0);

const showInvoiceModal = ref(false);
const invoiceEmail = ref("");
const currentItem = ref<any>(null);

const showMoreMenu = ref<Record<string, boolean>>({});
const menuStyle = ref<Record<string, any>>({});
const autoRenewLoading = ref(false);
const showInfo = ref(false);

const hasData = computed(() => {
  if (activeMainTab.value === 'processing') {
    if (activeSubTab.value === 'topup') {
      return topupProcessingList.value.length > 0;
    }
    if (activeSubTab.value === 'unlocked') {
      return dramaUnlockList.value.length > 0;
    }
    if (activeSubTab.value === 'drama-member') {
      return dramaMemberList.value.length > 0;
    }
    return processingList.value.length > 0;
  } else {
    return listData.value.length > 0;
  }
});

function switchMainTab(tab: "processing" | "orderHistory") {
  if (activeMainTab.value === tab) return;
  activeMainTab.value = tab;
  activeSubTab.value = 'subscribe';
  router.replace({
    path: '/user-payment-history'
  });
  if (page.value !== 1) page.value = 1;
  else if (tab === 'processing') fetchProcessingData();
  else fetchData();
}

function switchTab(tab: "subscribe" | "recharge" | "topup" | "unlocked" | "drama-member") {
  router.replace({
    path: '/user-payment-history'
  });

  if (activeSubTab.value === tab) return;
  activeSubTab.value = tab;
  // 回到第 1 页；page 不是 1 时由 watch(page) 发请求，已经是 1 才手动发，避免同一请求发两次
  if (page.value !== 1) page.value = 1;
  else if (activeMainTab.value === 'processing') fetchProcessingData();
  else fetchData();
}

async function fetchData() {
  loading.value = true;
  listData.value = [];

  try {
    let res;
    if (activeSubTab.value === "unlocked") {
      await fetchDramaUnlockList();
      return;
    }
    if (activeSubTab.value === "drama-member") {
      await fetchDramaMemberList();
      return;
    }
    if (activeSubTab.value === "subscribe") {
      res = await api.userPayList(page.value, pageSize.value) as any;
      if (res.code === 0 || res.code === 200) {
        const data = res.data?.data || res.data || [];
        listData.value = data;
        total.value = res.data?.allnums || 0;
      }
    } else if (activeSubTab.value === "recharge") {
      res = await api.userAiPayList(page.value, pageSize.value) as any;
      if (res.code === 0 || res.code === 200) {
        const data = res.data?.data || res.data || [];

        listData.value = data;
        total.value = res.data?.allnums || 0;
      }
    } else if (activeSubTab.value === "topup") {
      res = await api.userPaymentOrderList(page.value, pageSize.value) as any;
      if (res.code === 0 || res.code === 200) {
        const data = res.data?.data || res.data || [];
        listData.value = data;
        total.value = res.data?.allnums || 0;
      }
    }
    if (res && (res.code !== 0 && res.code !== 200)) {
      toast(apiErrorMessage(res))
    }
  } catch (error) {
    toast(t('fail'));
  } finally {
    loading.value = false;
  }
}

async function fetchProcessingData() {
  if (activeSubTab.value === 'unlocked') {
    await fetchDramaUnlockList();
    loading.value = false;
    return;
  }
  if (activeSubTab.value === 'drama-member') {
    await fetchDramaMemberList();
    loading.value = false;
    return;
  }
  loading.value = true;
  processingList.value = [];

  try {
    if (activeSubTab.value === 'subscribe') {
      const res = await api.userSubscribeList(page.value, pageSize.value) as any;
      if (res.code === 0 || res.code === 200) {
        const data = res.data?.data || [];
        total.value = Number(res.data?.total ?? res.data?.allnums ?? 0) || 0;

        processingList.value = data.map((item: any) => ({
          id: item.id,
          userId: item.author?.id || item.author_id,
          name: item.author?.nickname || '',
          avatar: item.author?.avatar || '',
          price: item.plan?.price || 0,
          // 法币单位没下发就按日元（原值）；只有 usd 才除以 100
          fiatCurrency: item.currency || item.plan?.currency || 'jpy',
          web3Price: item.plan?.web3?.price || '',
          startTime: item.start_at || item.created_at || '',
          endTime: item.expire_at || '',
          autoRenew: item.cancel_at_period_end == '1',
          stripeSubscriptionId: item.stripe_subscription_id || '',
          isWeb3: isWeb3Order(item),
        }));
      } else {
        toast(apiErrorMessage(res))
      }
    } else if (activeSubTab.value === 'recharge') {
      const res = await api.userAiSubscribeList(page.value, pageSize.value) as any;
      if (res.code === 0 || res.code === 200) {
        const data = res.data?.data || [];
        // 这里可以根据实际API返回的数据结构进行处理
        processingList.value = data.map((item: any) => ({
          id: item.id,
          avatar: '',
          price: item.amount || 0,
          fiatCurrency: item.currency || item.plan?.currency || 'jpy',
          web3Price: item.web3?.price || '',
          startTime: item.created_at || '',
          endTime: item.current_period_end || '',
          autoRenew: item.cancel_at_period_end == '1',
          plan_desc: item.plan_desc || [],
          plan_info: {
            name: item.plan?.name || '',
            description: item.plan?.description || '',
            price: item.plan?.price || 0,
            web3Price: item.web3?.price || '',
            billing_period: item.plan?.billing_period || '',
            plan_id: item.plan?.plan_id || 1
          },
          stripeSubscriptionId: item.stripe_subscription_id || '',
          isWeb3: isWeb3Order(item),
        }));

        total.value = res.data?.allnums || 0;
      } else {
        toast(apiErrorMessage(res))
      }
    } else if (activeSubTab.value === 'topup') {
      const res = await api.userPaymentOrderList(page.value, pageSize.value) as any;
      if (res.code === 0 || res.code === 200) {
        const data = res.data?.data || [];
        topupProcessingList.value = data.map((item: any) => ({
          id: item.id,
          name: item.plan_desc?.[0]?.name || item.plan?.name || '',
          description: item.plan_desc?.[0]?.description || item.plan?.description || '',
          price: item.amount || item.plan?.price || 0,
          web3Price: item.web3?.price || '',
          currency: item.web3?.currency || 'USDT',
          // 法币单位按接口下发，没下发按日元（原值）；只有 usd 才除以 100
          fiatCurrency: item.currency || item.plan?.currency || 'jpy',
          pay_time: item.pay_time || item.created_at || '',
          isWeb3: isWeb3Order(item),
          plan_info: {
            name: item.plan_desc?.[0]?.name || item.plan?.name || '',
            description: item.plan_desc?.[0]?.description || item.plan?.description || '',
          }
        }));
        total.value = res.data?.allnums || 0;
      } else {
        toast(apiErrorMessage(res))
      }
    }
  } catch (error) {
    toast(t('fail'));
  } finally {
    loading.value = false;
  }
}

function goUserHome(userId: string) {
  router.push(`/user-home/${userId}`);
}

// Get time unit based on plan_id
function getTimeUnit(billingPeriod: string) {
  switch(billingPeriod) {
    case '1':
      return t('aiRecharge.periodMonth');
    case '3':
      return t('aiRecharge.period3Month');
    case '6':
      return t('aiRecharge.period6Month');
    case '12':
      return t('aiRecharge.periodYear');
    default:
      return t('aiRecharge.periodMonth');
  }
}

watch(page, () => {
  if (activeMainTab.value === 'processing') {
    fetchProcessingData();
  } else {
    fetchData();
  }
});

function openInvoiceModal(item: any) {
  currentItem.value = item;
  showInvoiceModal.value = true;
}

async function confirmInvoice() {
  if (currentItem.value && invoiceEmail.value) {
    try {
      const res = await api.issueInvoice({
        order_id: currentItem.value.order_id,
        email: invoiceEmail.value
      }) as any;

      if (res.code === 0 || res.code === 200) {
        currentItem.value.is_invoiced = '1';
        showInvoiceModal.value = false;
        invoiceEmail.value = '';
        toast(t('success'));
      } else {
        toast(apiErrorMessage(res))
      }
    } catch (error) {
      toast(t('fail'));
    }
  } else {
    toast(t('user.paymentHistory.emailRequired'));
  }
}

/** 发票接口是 blob 返回：是 PDF 才返回 Blob，JSON 错误体解析后提示并返回 null */
async function invoiceBlobOrToast(res: any): Promise<Blob | null> {
  if (res instanceof Blob) {
    if (!/json/i.test(res.type || '')) return res;
    try {
      const parsed = JSON.parse(await res.text());
      toast(apiErrorMessage(parsed) || t('fail'));
    } catch {
      toast(t('fail'));
    }
    return null;
  }
  toast(apiErrorMessage(res) || t('fail'));
  return null;
}

async function viewInvoice(item: any) {
  try {
    const id = item.order_id;
    if (!id) {
      toast(t('fail'));
      return;
    }

    const res = await api.downInvoice(id) as any;
    const blob = await invoiceBlobOrToast(res);
    if (!blob) return;
    const url = window.URL.createObjectURL(blob);
    // 新窗口打开，别用 location.href 把整个单页应用替换成 blob 地址
    const win = window.open(url, '_blank', 'noopener,noreferrer');
    if (!win) window.location.href = url;
  } catch (error) {
    toast(t('fail'));
  }
}

async function downloadInvoice(item: any) {
  try {
    const id = item.order_id;
    if (!id) {
      toast(t('fail'));
      return;
    }

    const res = await api.downInvoice(id) as any;
    const blob = await invoiceBlobOrToast(res);
    if (!blob) return;
    const url = window.URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `invoice_${id}.pdf`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    // 下载触发后再释放，立刻 revoke 在部分浏览器会下载失败
    setTimeout(() => window.URL.revokeObjectURL(url), 1000);
  } catch (error) {
    toast(t('fail'));
  }
}

function toggleMoreMenu(itemId: string, event: MouseEvent) {
  if (showMoreMenu.value[itemId]) {
    showMoreMenu.value[itemId] = false;
    return;
  }
  // 先关闭所有其他菜单
  Object.keys(showMoreMenu.value).forEach(id => {
    showMoreMenu.value[id] = false;
  });
  // 打开当前菜单
  showMoreMenu.value[itemId] = true;
  // 计算菜单位置
  const target = event.currentTarget as HTMLElement;
  const rect = target.getBoundingClientRect();
  const screenHeight = window.innerHeight;
  const menuHeight = 40; // 估计高度

  if (rect.bottom + menuHeight > screenHeight) {
    menuStyle.value[itemId] = {
      bottom: "100%",
      top: "auto",
      marginTop: "0",
      marginBottom: "0.4rem",
    };
  } else {
    menuStyle.value[itemId] = {
      top: "100%",
      bottom: "auto",
      marginTop: "0.4rem",
      marginBottom: "0",
    };
  }
}

// 漫剧会员（itemId 带 dm- 前缀）和博主订阅一样跳 Stripe 客户门户管理续费；后端给单独接口后在这里按前缀分开（TODO）
async function turnOffAutoRenewal(itemId: string) {
  showMoreMenu.value[itemId] = false;
  autoRenewLoading.value = true;
  try {
    const res = await api.cancelSubscribe() as any;
    if (res.code == 0 || res.code == 200) {
      const jumpUrl = res.data?.url;
      if (jumpUrl) window.location.href = jumpUrl;
      else toast(t('fail'));
    } else {
      toast(apiErrorMessage(res))
    }
  } catch (error) {
    toast(t('fail'));
  } finally {
    autoRenewLoading.value = false;
  }
}

async function turnOnAutoRenewal(itemId: string, type: number) {
  showMoreMenu.value[itemId] = false;
  autoRenewLoading.value = true;

  try {
    const res = await api.cancelSubscribe() as any;
    if (res.code == 0 || res.code == 200) {
      const jumpUrl = res.data?.url;
      if (jumpUrl) window.location.href = jumpUrl;
      else toast(t('fail'));
    } else {
      toast(apiErrorMessage(res))
    }
  } catch (error) {
    toast(t('fail'));
  } finally {
    autoRenewLoading.value = false;
  }
}

async function viewAllPaymentHistory() {
  try {
    const res = await api.cancelSubscribe() as any;
    if (res.code == 0 || res.code == 200) {
      const jumpUrl = res.data?.url;
      if (jumpUrl) window.location.href = jumpUrl;
      else toast(t('fail'));
    } else {
      toast(apiErrorMessage(res) || t('fail'))
    }
  } catch (error) {
    toast(t('fail'));
  }
}

function handleClickOutside(e: MouseEvent) {
  const target = e.target as HTMLElement;
  if (!target.closest(".more-box")) {
    // 关闭所有菜单
    Object.keys(showMoreMenu.value).forEach(id => {
      showMoreMenu.value[id] = false;
    });
  }
}

onMounted(() => {
  const type = route.query.type as string;
  if (type == '1') {
    activeSubTab.value = 'subscribe';
    page.value = 1;
    fetchProcessingData();
  } else if (type == '2') {
    activeSubTab.value = 'recharge';
    page.value = 1;
    fetchProcessingData();
  } else if (type == '3') {
    activeSubTab.value = 'topup';
    page.value = 1;
    fetchProcessingData();
  } else if (showDramaUnlockTab && (type == '4' || route.query.tab === 'unlocked')) {
    // 解锁成功页拿不到 post_id 时会跳到这里，直接锚到漫剧解锁 tab
    activeSubTab.value = 'unlocked';
    page.value = 1;
    fetchProcessingData();
  } else {
    page.value = 1;
    fetchProcessingData();
  }
  document.addEventListener("click", handleClickOutside);
});

onBeforeUnmount(() => {
  // 移除点击外部关闭菜单的事件监听器
  document.removeEventListener("click", handleClickOutside);
});
</script>

<style scoped lang="scss">
.invoice-preview-container {
  position: relative;
  width: min(800px, 100%);
  max-width: 100%;
  max-height: 90vh;
  background: #1a1a1a;
  border: 1px solid #3d3d3d;
  border-radius: 6px;
  padding: 24px;
  overflow-y: auto;

  .preview-actions {
    display: flex;
    justify-content: flex-end;
    align-items: center;
    gap: 16px;
    margin-bottom: 20px;

    .btn-download-pdf {
      padding: 8px 16px;
      background: linear-gradient(145deg, #ff65ab, #f02c80);
      color: #fff;
      border: 1px solid #3d3d3d;
      border-radius: 13px;
      box-shadow: none;
      cursor: pointer;
      font-size: 14px;
      font-weight: 700;
    }

    .preview-close {
      width: 24px;
      height: 24px;
      cursor: pointer;
    }
  }
}

.invoice-paper {
  width: 100%;
  min-height: 800px;
  background: #1a1a1a;
  padding: 40px 30px;
  border: 1px solid #3d3d3d;
  border-radius: 13px;
  color: #f5f5f5;
  font-family: Arial, sans-serif;

  .invoice-header {
    display: flex;
    justify-content: space-between;
    align-items: flex-start;
    margin-bottom: 40px;

    .logo {
      display: flex;
      align-items: center;
      gap: 10px;
      .logo-icon {
        width: 20px;
        height: 20px;
        background: linear-gradient(145deg, #ff65ab, #f02c80);
        box-shadow: 0 0 16px rgba(255, 61, 134, .3);
        border-radius: 50%;
        border: 1px solid #3d3d3d;
      }
      .logo-text {
        font-size: 20px;
        color: #f5f5f5;
        b {
          font-weight: 800;
        }
        span {
          color: #ff4f9a;
        }
      }
    }

    .invoice-title {
      font-size: 30px;
      color: #f5f5f5;
      font-weight: 800;
    }
  }

  .invoice-meta-row {
    display: flex;
    justify-content: space-between;
    margin-bottom: 30px;

    .company-info {
      font-size: 12px;
      line-height: 1.5;
      .company-name {
        font-weight: 800;
        font-size: 14px;
        margin-bottom: 3px;
      }
    }

    .invoice-details {
      text-align: right;
      .detail-item {
        margin-bottom: 4px;
        font-size: 12px;
        .label {
          color: #f5f5f5;
          margin-right: 6px;
        }
        .value {
          font-weight: 700;
        }
      }
    }
  }

  .bill-to {
    margin-bottom: 30px;
    .section-label {
      font-size: 12px;
      color: #f5f5f5;
      margin-bottom: 3px;
    }
    .bill-email {
      font-weight: 800;
      font-size: 12px;
    }
  }

  .invoice-table {
    width: 100%;
    border-collapse: collapse;
    margin-bottom: 30px;

    th {
      text-align: left;
      padding: 8px 0;
      border-bottom: 1px solid #3d3d3d;
      color: #f5f5f5;
      font-size: 12px;
      font-weight: 700;
    }

    td {
      padding: 12px 0;
      font-size: 12px;
      color: #f5f5f5;
    }

    .center {
      text-align: center;
    }
    .right {
      text-align: right;
    }
  }

  .invoice-summary {
    width: 250px;
    margin-left: auto;

    .summary-row {
      display: flex;
      justify-content: space-between;
      margin-bottom: 8px;
      font-size: 12px;

      &.total {
        margin-top: 12px;
        padding-top: 8px;
        font-weight: 800;
        font-size: 14px;
        border-top: 1px solid #3d3d3d;
      }

      &.paid {
        font-weight: 800;
      }
    }
  }

  .invoice-footer {
    margin-top: 60px;
    font-size: 11px;
    color: #f5f5f5;
  }
}

.user-payment-history {
  width: 100%;
  min-height: 100vh;
  background: #1a1a1a;
}
.container {
  max-width: 1160px;
  margin: 0 auto;
  display: flex;
  gap: 18px;
  padding: 100px 30px 24px;
}
.main {
  flex: 1;
  padding: 24px;
  border: 1px solid #3d3d3d;
  border-radius: 14px;
  box-sizing: border-box;
  min-height: calc(100vh - 124px);
  margin-left: 238px;
}

.panel-top {
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin: 0 0 24px;
}
.panel-title {
  font-weight: 800;
  font-size: 20px;
  color: #f5f5f5;
  position: relative;
  padding-bottom: 10px;
}
.panel-title::after {
  content: '';
  position: absolute;
  left: 0;
  bottom: 0;
  width: 46px;
  height: 4px;
  border-radius: 2px;
  background: #ff4f9a;
}

.tabs-row {
  display: flex;
  justify-content: space-between;
  align-items: flex-end;
  // 5 个 tab + 右侧按钮一行放不下时整体换行（不折 tab 文字）
  flex-wrap: wrap;
  gap: 12px;
  margin-bottom: 24px;
  padding-bottom: 12px;
  border-bottom: 1px solid #303030;
}
.tabs {
  display: flex;
  align-items: flex-end;
  gap: 31px;
  background: transparent;
}
.tab-item {
  white-space: nowrap;
  position: relative;
  display: flex;
  align-items: center;
  justify-content: center;
  height: 40px;
  padding: 0 8px;
  font-size: 15px;
  font-weight: 900;
  color: #555;
  border: 0;
  border-radius: 0;
  background: transparent;
  cursor: pointer;
  transition: color 0.15s;

  &.active {
    color: #e7e7e7;

    &::after {
      content: "";
      position: absolute;
      right: 8px;
      bottom: -13px;
      left: 8px;
      height: 4px;
      border-radius: 4px 4px 0 0;
      background: #ff4f9a;
    }
  }

  &:hover:not(.active) {
    color: #aaa;
  }
}

.actions-right {
  display: flex;
  align-items: center;
  margin-left: auto;
  gap: 10px;
}

.view-all-btn {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 6px;
  min-width: 136px;
  height: 44px;
  background: linear-gradient(145deg, #ff65ab, #f02c80);
  border: 2px solid #ff9aca;
  border-radius: 13px;
  box-shadow: 0 0 16px rgba(255, 61, 134, .3);
  font-size: 14px;
  font-weight: 800;
  cursor: pointer;
  padding: 0 18px;
  transition: box-shadow 0.14s;
  white-space: nowrap;
  color: #FFFFFF;
}

.info-icon {
  position: relative;
  cursor: pointer;

  svg {
    width: 20px;
    height: 20px;
  }

  .info-tooltip {
    position: absolute;
    top: 100%;
    right: 0;
    margin-top: 10px;
    padding: 10px 14px;
    background: #1a1a1a;
    color: #f5f5f5;
    font-size: 12px;
    font-weight: 600;
    line-height: 1.7;
    border-radius: 12px;
    border: 1px solid #3d3d3d;
    white-space: nowrap;
    z-index: 100;

    &::before {
      content: "";
      position: absolute;
      top: -7px;
      right: 10px;
      width: 0;
      height: 0;
      border-left: 7px solid transparent;
      border-right: 7px solid transparent;
      border-bottom: 7px solid #3d3d3d;
    }
    &::after {
      content: "";
      position: absolute;
      top: -5px;
      right: 11px;
      width: 0;
      height: 0;
      border-left: 6px solid transparent;
      border-right: 6px solid transparent;
      border-bottom: 6px solid #1a1a1a;
    }
  }
}

.table {
  min-height: 400px;
}
.tbody {
  border-top: 1px solid #3d3d3d;
}
.tr {
  display: flex;
  align-items: center;
  padding: 14px 20px;
  border: 1px solid #3d3d3d;
  border-radius: 13px;
  background: #1a1a1a;
  cursor: pointer;
  margin-bottom: 8px;
  animation: rkRow 0.5s cubic-bezier(0.16, 1, 0.3, 1) backwards;
  will-change: transform;
  transition: transform 0.12s ease-out, box-shadow 0.12s;

  &:hover {
    box-shadow: none;

    .btn-view {
      background: #1a1a1a;
    }
  }
}
.td {
  font-size: 14px;
  color: #f5f5f5;
}
.time {
  width: 170px;
  color: #f5f5f5;
}
.info {
  flex: 1;
}
.quantity {
  width: 130px;
  text-align: center;
  color: #f5f5f5;
}
.amount {
  width: 130px;
  text-align: center;
}
.actions {
  width: 324px;
  display: flex;
  justify-content: flex-end;
  gap: 12px;
}

.btn-invoice {
  min-width: 136px;
  height: 40px;
  background: linear-gradient(145deg, #ff65ab, #f02c80);
  box-shadow: 0 0 16px rgba(255, 61, 134, .3);
  color: #fff;
  border-radius: 13px;
  border: 2px solid #ff9aca;
  font-size: 14px;
  font-weight: 800;
  cursor: pointer;
  box-shadow: 0 0 16px rgba(255, 61, 134, .3);
  transition: box-shadow 0.14s;
}

.btn-view {
  width: 136px;
  height: 40px;
  border-radius: 13px;
  font-size: 14px;
  font-weight: 700;
  background: rgba(255,255,255,0.06);
  color: #f5f5f5;
  border: 1px solid #3d3d3d;
  cursor: pointer;
  box-shadow: none;

  &:hover {
    box-shadow: none;
    background: #1a1a1a;
  }
}

.btn-download {
  min-width: 136px;
  height: 40px;
  background: linear-gradient(145deg, #ff65ab, #f02c80);
  box-shadow: 0 0 16px rgba(255, 61, 134, .3);
  color: #fff;
  border-radius: 13px;
  border: 1px solid #3d3d3d;
  font-size: 14px;
  font-weight: 800;
  cursor: pointer;
  box-shadow: none;
  transition: transform 0.14s cubic-bezier(0.34, 1.56, 0.64, 1), box-shadow 0.14s;

  &:hover {

    box-shadow: none;
  }
}

.pagination-wrap {
  margin-top: 24px;
  display: flex;
  justify-content: center;
}

.loading-state {
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
  min-height: 400px;
  gap: 12px;

  .loading-spinner {
    width: 28px;
    height: 28px;
    border: 3px solid #2c2c2c;
    border-top: 3px solid #f5f5f5;
    border-radius: 50%;
    animation: spin 1s ease-in-out infinite;
    box-sizing: border-box;
  }

  .loading-text {
    font-size: 16px;
    color: #f5f5f5;
    font-weight: 700;
  }
}

@keyframes spin {
  to { transform: rotate(360deg); }
}

@keyframes rkRow {
  from { opacity: 0; transform: translateY(14px); }
  to { opacity: 1; transform: none; }
}

.list-area {
  display: flex;
  flex-direction: column;
  gap: 8px;
  min-height: 400px;
}

.sub-item {
  display: flex;
  align-items: flex-start;
  justify-content: space-between;
  padding: 18px 24px 18px 18px;
  border-radius: 13px;
  border: 1px solid #3d3d3d;
  background: #1a1a1a;
  cursor: pointer;
  animation: rkRow 0.5s cubic-bezier(0.16, 1, 0.3, 1) backwards;
  will-change: transform;
  transition: transform 0.12s ease-out, box-shadow 0.12s;

  &:hover {
    box-shadow: none;
  }
  .left {
    flex: 1;
    display: flex;
    align-items: flex-start;
    gap: 12px;
    .avatar {
      width: 52px;
      height: 52px;
      border-radius: 12px;
      border: 1px solid #3d3d3d;
      object-fit: cover;
    }
    .info {
      flex: 1;
      .name {
        max-width: 600px;
        white-space: nowrap;
        overflow: hidden;
        text-overflow: ellipsis;
        font-size: 16px;
        color: #f5f5f5;
        font-weight: 700;
      }
      .id {
        font-size: 14px;
        color: #f5f5f5;
        margin-top: 8px;
      }
    }
    .plan-info {
      flex: 1;
    }
    .plan-name {
      font-size: 16px;
      color: #f5f5f5;
      font-weight: 700;
      margin-bottom: 8px;
    }
    .compute-info {
      font-size: 14px;
      color: #f5f5f5;
    }
  }
  .right {
    display: flex;
    align-items: center;
    gap: 4px;
    .price-info {
      text-align: right;
      .price {
        font-size: 16px;
        color: #f5f5f5;
        font-weight: 700;
      }
      .date {
        font-size: 14px;
        color: #f5f5f5;
        margin-top: 6px;
      }
    }
    .operate-box {
      margin-left: 24px;
      .more-box {
        position: relative;
        .more-icon {
          width: 24px;
          height: 24px;
          cursor: pointer;
        }
        .more-menu {
           position: absolute;
           right: 0;
           top: 22px;
           display: flex;
           align-items: center;
           justify-content: center;
           width: auto;
           min-width: 160px;
           border-radius: 6px;
           background: #1a1a1a;
   border: 1px solid #3d3d3d;
           z-index: 10;

          .menu-item {
            width: 100%;
            padding: 8px 10px;
            font-size: 12px;
            font-weight: 700;
            text-align: center;
            color: #f5f5f5;
            cursor: pointer;

            &:hover {
              background: rgba(255,255,255,0.06);
            }
          }
        }
      }

      .menu-auto.expired-tag {
        cursor: default;
        opacity: 0.6;
      }
      .menu-auto {
        display: flex;
        align-items: center;
        gap: 24px;
        font-size: 14px;
        color: #ff4f9a;
        font-weight: 700;

        b {
          width: 2px;
          height: 24px;
          background: rgba(255,255,255,0.08);
        }
      }
    }
    .auto-renew-section {
      display: flex;
      align-items: center;
      gap: 12px;
      margin-top: 4px;
    }
    .auto-renew {
      font-size: 14px;
      color: #f5f5f5;
      &.auto-renewal {
        color: #1B8f5a;
        background: rgba(255,255,255,0.03);
        border: 1.5px solid #9be0bd;
        border-radius: 999px;
        padding: 2px 8px;
      }
    }
    .auto-renew-btn {
      padding: 4px 12px;
      border: 1px solid #3d3d3d;
      border-radius: 999px;
      background: linear-gradient(145deg, #ff65ab, #f02c80);
      border: 2px solid #ff9aca;
      box-shadow: 0 0 16px rgba(255, 61, 134, .3);
      color: #fff;
      font-size: 14px;
      font-weight: 800;
      cursor: pointer;
      box-shadow: none;
    }
    .more-options {
      position: relative;
    }
    .more-btn {
      font-size: 16px;
      color: #f5f5f5;
      cursor: pointer;
      padding: 0 8px;
      font-weight: 700;
      &:hover {
        color: #ff4f9a;
      }
    }
    .more-menu {
       position: absolute;
       right: 0;
       display: flex;
       align-items: center;
       justify-content: center;
       width: auto;
       min-width: 160px;
       border-radius: 6px;
       background: #1a1a1a;
       border: 1px solid #3d3d3d;
       z-index: 10;

      .menu-item {
        width: 100%;
        padding: 8px 10px;
        font-size: 12px;
        color: #f5f5f5;
        font-weight: 700;
        cursor: pointer;

        &:hover {
          background: rgba(255,255,255,0.06);
        }
      }
    }
    .operate-box {
      .more-box {
        position: relative;
        .more-icon {
          width: 24px;
          height: 24px;
          cursor: pointer;
        }
      }

      .menu-auto.expired-tag {
        cursor: default;
        opacity: 0.6;
      }
      .menu-auto {
        display: flex;
        align-items: center;
        gap: 24px;
        font-size: 14px;
        color: #ff4f9a;
        font-weight: 700;

        b {
          width: 2px;
          height: 24px;
          background: rgba(255,255,255,0.08);
        }
      }
    }
  }
}

.modal-mask {
  position: fixed;
  inset: 0;
  background: rgba(0,0,0,0.5);
  display: flex;
  align-items: center;
  justify-content: center;
  z-index: 600;
}
.modal {
  width: min(520px, calc(100vw - 32px));
  background: #1a1a1a;
  border-radius: 18px;
  border: 1px solid #3d3d3d;
  padding: 18px 0;
  position: relative;

  .modal-close {
    position: absolute;
    right: 14px;
    top: 14px;
    width: 32px;
    height: 32px;
    border-radius: 999px;
    background: #1a1a1a;
    border: 1px solid #3d3d3d;
    box-shadow: none;
    display: flex;
    align-items: center;
    justify-content: center;
    cursor: pointer;
    padding: 6px;
    transition: transform .2s;

    &:hover { transform: scale(1.1) rotate(90deg); }
  }
  .modal-title {
    font-size: 30px;
    font-weight: 800;
    color: #f5f5f5;
    padding: 0 24px 18px;
    border-bottom: 1px solid #3d3d3d;
  }
  .modal-tip {
    margin: 18px 24px;
    font-size: 14px;
    color: #f5f5f5;
    border-radius: 6px;
  }
  .form-item {
    margin-bottom: 18px;
    padding: 0 24px 18px;
    border-bottom: 1px solid #3d3d3d;

    label {
      display: block;
      font-size: 14px;
      color: #f5f5f5;
      font-weight: 700;
      margin-bottom: 12px;
    }
    input {
      width: 100%;
      height: 50px;
      border: 1px solid #3d3d3d;
      border-radius: 13px;
      padding: 0 16px;
      font-size: 14px;
      background: #1a1a1a;
      color: #f5f5f5;
      outline: none;
      &::placeholder {
        color: #f5f5f5;
        opacity: 0.4;
      }
      &:focus {
        border-color: #ff4f9a;
        box-shadow: 0 0 0 2px rgba(255,79,154,0.3);
      }
    }
  }
  .modal-actions {
    display: flex;
    justify-content: center;
    gap: 24px;
    button {
      min-width: 136px;
      height: 48px;
      border: 1px solid #3d3d3d;
      border-radius: 13px;
      font-size: 14px;
      font-weight: 700;
      cursor: pointer;
      box-shadow: none;
    }
    .btn-cancel {
      border: 1px solid #3d3d3d;
      background: #1a1a1a;
      color: #f5f5f5;

      &:hover {
        background: rgba(255,255,255,0.06);
        box-shadow: none;
      }
    }
    .btn-confirm {
      background: linear-gradient(145deg, #ff65ab, #f02c80);
      border: 2px solid #ff9aca;
      color: #fff;

      &:hover {
        box-shadow: none;
      }
    }
  }
}

@media (max-width: 900px) {
  .container {
    flex-direction: column;
    padding: 80px 20px 24px;
  }
  .main {
  padding: 24px;
  margin-left: 0;
  }
  .tabs-row {
    flex-wrap: wrap;
    gap: 12px;
  }
  .tr {
    flex-wrap: wrap;
    gap: 8px;
  }
  .td.time {
    width: auto;
    min-width: 140px;
  }
  .td.quantity {
    width: auto;
    min-width: 60px;
  }
  .td.amount {
    width: auto;
    min-width: 80px;
  }
  .td.actions {
    width: 100%;
    justify-content: flex-start;
    flex-wrap: wrap;
  }
  .sub-item {
    flex-direction: column;
    align-items: flex-start;
  }
  .sub-item .right {
    width: 100%;
    flex-direction: row;
    justify-content: flex-end;
    margin-top: 8px;
  }
}

@media (max-width: 420px) {
  .container {
    padding: 0 12px;
  }
  .content {
    padding: 16px;
  }
  .tabs {
    flex-wrap: wrap;
    gap: 8px;
  }
  .tab-item {
    height: 34px;
    padding: 0 14px;
    font-size: 13px;
  }
  .actions-right {
    width: 100%;
    justify-content: flex-end;
  }
  .view-all-btn {
    min-width: auto;
    height: 36px;
    font-size: 13px;
  }
  .btn-invoice,
  .btn-view,
  .btn-download {
    min-width: 100px;
    height: 36px;
    font-size: 13px;
  }
  .tr {
    padding: 12px 14px;
  }
  .td {
    font-size: 13px;
  }
}

/* 漫剧角标。配色沿用本项目 .type-badge 的 type-3 */
.drama-badge {
  display: flex;
  padding: 2px 10px;
  margin-right: 10px;
  border: none;
  border-radius: 999px;
  background: #00D3F2;
  color: #1a1a1a;
  font-size: 12px;
  font-weight: 800;
  vertical-align: middle;
}

.drama-price {
  font-size: 20px;
  font-weight: 800;
  color: #FF4D8E;
}
/*
 * 漫剧行的排版。选择器要带满 .sub-item.drama-item .left .info，
 * 不然压不过上面 .sub-item .left .info .name 那条（4 个 class）。
 */
.sub-item.drama-item {
  align-items: center;

  /* 漫剧封面是竖图，不跟着通用头像的 52×52 走 */
  .left .avatar {
    width: 54px;
    height: 72px;
    border-radius: 8px;
    object-fit: cover;
    flex-shrink: 0;
  }

  .left .info {
    min-width: 0;
  }

  /* 截断交给标题自己，.name 上继承来的 nowrap / overflow / ellipsis 全部撤掉 */
  .left .info .name {
    display: flex;
    align-items: center;
    max-width: 100%;
    white-space: normal;
    overflow: visible;
    text-overflow: clip;
  }

  .drama-badge {
    flex-shrink: 0;
  }

  .drama-title {
    min-width: 0;
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
  }

  .drama-meta {
    display: flex;
    align-items: baseline;
    gap: 10px;
    margin-top: 14px;
  }

  .drama-state {
    font-size: 14px;
    opacity: 0.75;
  }
}

</style>
