import { motion } from 'motion/react';

const MODAL_EASE = [0.23, 1, 0.32, 1] as const;
const MODAL_TRANSITION = { duration: 0.18, ease: MODAL_EASE };

const BASE = import.meta.env.BASE_URL;

const SPONSOR_CHANNELS = [
  {
    id: 'wechat' as const,
    label: '微信赞赏',
    src: `${BASE}tip-wechat.webp`,
    dotColor: '#248a62',
    ringColor: 'rgba(36, 138, 98, 0.36)',
    hint: '微信扫一扫或长按识别',
  },
  {
    id: 'alipay' as const,
    label: '支付宝',
    src: `${BASE}tip-alipay.webp`,
    dotColor: '#2c78c8',
    ringColor: 'rgba(44, 120, 200, 0.36)',
    hint: '支付宝扫一扫或长按保存',
  },
] as const;

const REFERENCES = [
  {
    name: 'bpblakely/sts_lightspeed',
    url: 'https://github.com/bpblakely/sts_lightspeed',
    desc: '基于 gamerpuppy/sts_lightspeed（MIT）的核心 C++ 规则引擎，支持四角色、A0–A20 与第四幕。',
  },
  {
    name: 'nkhoit/spire-archive',
    url: 'https://github.com/nkhoit/spire-archive',
    desc: '卡牌、遗物与药水木刻剪影 SVG 图集（artAtlas）的轮廓矢量化参考来源。',
  },
] as const;

export function SupportModal({ onClose }: { onClose: () => void }) {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={MODAL_TRANSITION}
      onClick={onClose}
      className="absolute inset-0 z-50 flex items-center justify-center bg-black/58"
      style={{ padding: 'clamp(8px, 1.8cqw, 24px)' }}
    >
      <motion.div
        initial={{ scale: 0.96, opacity: 0, y: 8 }}
        animate={{ scale: 1, opacity: 1, y: 0 }}
        exit={{ scale: 0.96, opacity: 0, y: 6 }}
        transition={MODAL_TRANSITION}
        onClick={(e) => e.stopPropagation()}
        className="glass-panel-strong flex max-h-[90cqh] w-full flex-col rounded-2xl overflow-hidden"
        style={{
          maxWidth: 'min(92cqw, 640px)',
          padding: 'clamp(12px, 1.5cqw, 20px)',
        }}
      >
        {/* Header */}
        <div
          className="flex items-start justify-between gap-3 border-b pb-2.5 mb-3 shrink-0"
          style={{ borderColor: 'var(--glass-border)' }}
        >
          <div className="flex items-center gap-2.5 min-w-0">
            <span
              className="flex items-center justify-center rounded-xl shrink-0"
              style={{
                width: 'clamp(30px, 3.2cqw, 36px)',
                height: 'clamp(30px, 3.2cqw, 36px)',
                background: 'color-mix(in srgb, var(--accent) 18%, transparent)',
                border: '1px solid color-mix(in srgb, var(--accent) 36%, transparent)',
                color: 'var(--accent-bright)',
              }}
            >
              <svg
                width="16"
                height="16"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path d="M7 10v12" />
                <path d="M15 5.88 14 10h5.83a2 2 0 0 1 1.92 2.56l-2.33 8A2 2 0 0 1 17.5 22H4a2 2 0 0 1-2-2v-8a2 2 0 0 1 2-2h2.76a2 2 0 0 0 1.79-1.11L12 2a3.13 3.13 0 0 1 3 3.88Z" />
              </svg>
            </span>
            <div className="min-w-0">
              <h3
                className="font-serif font-bold leading-snug"
                style={{ fontSize: 'var(--text-heading)', color: 'var(--ink)' }}
              >
                点赞与赞赏
              </h3>
              <div
                className="leading-snug truncate"
                style={{ fontSize: 'var(--text-caption)', color: 'var(--ink-soft)' }}
              >
                纯离线开源小游，无广告无内购 · 感谢支持
              </div>
            </div>
          </div>

          <button
            type="button"
            onClick={onClose}
            className="pressable inline-flex items-center justify-center rounded-lg px-3 font-bold cursor-pointer shrink-0 whitespace-nowrap"
            style={{
              height: 'var(--ctrl-h)',
              fontSize: 'var(--text-caption)',
              background: 'var(--glass-bg)',
              color: 'var(--ink)',
              border: '1px solid var(--glass-border)',
            }}
          >
            关闭 (Esc)
          </button>
        </div>

        {/* Scrollable Body */}
        <div className="scroll-y flex-1 pr-0.5 space-y-3">
          {/* Two Sponsor QR Codes */}
          <div className="grid grid-cols-2" style={{ gap: 'clamp(8px, 1.4cqw, 16px)' }}>
            {SPONSOR_CHANNELS.map((ch) => (
              <div
                key={ch.id}
                className="flex flex-col items-center rounded-2xl border"
                style={{
                  padding: 'clamp(8px, 1.2cqw, 14px)',
                  gap: 'clamp(4px, 0.8cqh, 8px)',
                  background: '#fbf7ec',
                  borderColor: ch.ringColor,
                  boxShadow: 'inset 0 1px 0 rgba(255,255,255,0.9), 0 6px 18px rgba(0,0,0,0.16)',
                }}
              >
                <div className="flex items-center gap-1.5">
                  <span
                    className="inline-block rounded-full shrink-0"
                    style={{ width: '8px', height: '8px', background: ch.dotColor }}
                  />
                  <span
                    className="font-serif font-bold tracking-wide"
                    style={{ fontSize: 'var(--text-body)', color: '#1b2220' }}
                  >
                    {ch.label}
                  </span>
                </div>

                <img
                  src={ch.src}
                  alt={ch.label}
                  className="rounded-xl object-contain"
                  style={{
                    width: 'clamp(108px, 26cqh, 176px)',
                    height: 'clamp(108px, 26cqh, 176px)',
                    WebkitTouchCallout: 'default',
                    userSelect: 'auto',
                  }}
                />

                <span
                  className="text-center leading-tight"
                  style={{ fontSize: 'var(--text-micro)', color: '#5f5646' }}
                >
                  {ch.hint}
                </span>
              </div>
            ))}
          </div>

          {/* Open Source Link & References */}
          <div
            className="rounded-xl border space-y-2.5"
            style={{
              padding: 'clamp(10px, 1.2cqw, 14px)',
              background: 'var(--card-well)',
              borderColor: 'var(--glass-border)',
            }}
          >
            {/* Open Source Repo */}
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="min-w-0">
                <div
                  className="font-bold"
                  style={{ fontSize: 'var(--text-caption)', color: 'var(--ink)' }}
                >
                  开源仓库
                </div>
                <div
                  className="font-mono truncate"
                  style={{ fontSize: 'var(--text-micro)', color: 'var(--ink-soft)' }}
                >
                  github.com/KarlRaphel/sts-web
                </div>
              </div>
              <a
                href="https://github.com/KarlRaphel/sts-web"
                target="_blank"
                rel="noopener noreferrer"
                className="pressable inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 font-semibold whitespace-nowrap"
                style={{
                  fontSize: 'var(--text-caption)',
                  background: 'var(--glass-bg)',
                  color: 'var(--accent-bright)',
                  border: '1px solid var(--glass-border-strong)',
                }}
              >
                <svg width="13" height="13" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                  <path d="M12 .5C5.65.5.5 5.65.5 12c0 5.08 3.29 9.39 7.86 10.91.57.1.78-.25.78-.55 0-.27-.01-1.17-.02-2.12-3.2.69-3.87-1.36-3.87-1.36-.52-1.33-1.28-1.68-1.28-1.68-1.05-.72.08-.7.08-.7 1.16.08 1.77 1.19 1.77 1.19 1.03 1.77 2.7 1.26 3.36.96.1-.75.4-1.26.73-1.55-2.55-.29-5.24-1.28-5.24-5.68 0-1.25.45-2.28 1.19-3.08-.12-.29-.52-1.46.11-3.04 0 0 .97-.31 3.17 1.18a11 11 0 0 1 5.77 0c2.2-1.49 3.17-1.18 3.17-1.18.63 1.58.23 2.75.11 3.04.74.8 1.19 1.83 1.19 3.08 0 4.41-2.69 5.38-5.25 5.67.41.35.78 1.05.78 2.12 0 1.53-.01 2.77-.01 3.14 0 .31.21.66.79.55A11.51 11.51 0 0 0 23.5 12C23.5 5.65 18.35.5 12 .5Z" />
                </svg>
                <span>打开 GitHub</span>
              </a>
            </div>

            <div className="border-t" style={{ borderColor: 'var(--glass-border)' }} />

            {/* References */}
            <div className="space-y-1.5">
              <div
                className="font-bold"
                style={{ fontSize: 'var(--text-caption)', color: 'var(--ink)' }}
              >
                参考来源
              </div>
              <ul className="space-y-1">
                {REFERENCES.map((ref) => (
                  <li
                    key={ref.name}
                    className="leading-snug"
                    style={{ fontSize: 'var(--text-micro)', color: 'var(--ink-soft)' }}
                  >
                    <a
                      href={ref.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="font-mono font-semibold underline decoration-dotted underline-offset-2 hover:opacity-80"
                      style={{ color: 'var(--accent-bright)' }}
                    >
                      {ref.name}
                    </a>
                    <span>：{ref.desc}</span>
                  </li>
                ))}
                <li
                  className="leading-snug"
                  style={{ fontSize: 'var(--text-micro)', color: 'var(--ink-soft)' }}
                >
                  原作致敬：《Slay the Spire》（Mega Crit Games），本项目仅作玩法学习与非商业交流。
                </li>
              </ul>
            </div>
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
}
