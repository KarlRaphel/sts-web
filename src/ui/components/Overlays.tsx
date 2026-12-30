import { useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import {
  getCharacterMeta,
  getOrbZh,
  getPlayerStatusZh,
  getPotionZh,
  getRelicZh,
  getStanceZh,
  ZH_KEYWORDS,
} from '../../data/zh/index.ts';
import type { NonCombatOutcome } from '../../engine/outcomeAnalyzer.ts';
import type { CardView, StsGameState } from '../../engine/types.ts';
import { useGameStore } from '../../store/gameStore.ts';
import { PotionArt, RelicArt } from './AtlasArt.tsx';
import { CardTile } from './CardTile.tsx';
import { CompendiumModal } from './CompendiumModal.tsx';
import { HeroArt } from './EntityArt.tsx';
import { BoltIcon, CoinIcon, HeartIcon, OrbGlyph, ShieldIcon, SparkleIcon } from './Icons.tsx';
import { StatusBadge } from './StatusBadge.tsx';
import { MapView } from '../screens/MapScreen.tsx';

const MODAL_EASE = [0.23, 1, 0.32, 1] as const;
const MODAL_TRANSITION = { duration: 0.18, ease: MODAL_EASE };

export function Overlays() {
  const activeModal = useGameStore((s) => s.activeModal);
  const setActiveModal = useGameStore((s) => s.setActiveModal);
  const inspectInfo = useGameStore((s) => s.inspectInfo);
  const setInspectInfo = useGameStore((s) => s.setInspectInfo);
  const outcomeModal = useGameStore((s) => s.outcomeModal);
  const setOutcomeModal = useGameStore((s) => s.setOutcomeModal);
  const toast = useGameStore((s) => s.toast);
  const state = useGameStore((s) => s.state);
  const logs = useGameStore((s) => s.logs);
  const settings = useGameStore((s) => s.settings);
  const updateSettings = useGameStore((s) => s.updateSettings);
  const exportCurrentSaveCode = useGameStore((s) => s.exportCurrentSaveCode);
  const importSaveCode = useGameStore((s) => s.importSaveCode);
  const goLobby = useGameStore((s) => s.goLobby);
  const abandonRun = useGameStore((s) => s.abandonRun);
  const showToast = useGameStore((s) => s.showToast);

  const [importInput, setImportInput] = useState('');
  const [exportedCode, setExportedCode] = useState<string>('');

  const closeModal = () => setActiveModal(null);

  const renderPile = (title: string, subtitle: string, cards: CardView[]) => (
    <ModalFrame title={`${title}（${cards.length} 张）`} subtitle={subtitle} onClose={closeModal} wide>
      {cards.length === 0 ? (
        <div
          className="py-12 text-center font-semibold"
          style={{ fontSize: 'var(--text-body)', color: 'var(--ink-muted)' }}
        >
          当前为空
        </div>
      ) : (
        <div
          className="grid p-1"
          style={{
            gridTemplateColumns: 'repeat(auto-fill, minmax(clamp(124px, 15cqw, 168px), 1fr))',
            gap: 'clamp(10px, 1cqw, 16px)',
          }}
        >
          {cards.map((c, i) => (
            <CardTile key={`${c.enumName}-${c.upgraded}-${i}`} card={c} size="grid" />
          ))}
        </div>
      )}
    </ModalFrame>
  );

  return (
    <>
      {/* Layer 4 (z-50): Main Modal Overlays */}
      <AnimatePresence>
        {activeModal === 'compendium' && <CompendiumModal onClose={closeModal} />}
        {activeModal === 'hero' && state && (
          <HeroInfoModal
            state={state}
            onClose={closeModal}
            onOpenDeck={() => setActiveModal('deck')}
          />
        )}
        {activeModal === 'abandon_confirm' && state && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.16, ease: MODAL_EASE }}
            onClick={closeModal}
            className="absolute inset-0 z-50 flex items-center justify-center bg-black/60 p-4"
          >
            <motion.div
              initial={{ scale: 0.94, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.95, opacity: 0 }}
              transition={MODAL_TRANSITION}
              onClick={(e) => e.stopPropagation()}
              className="glass-panel-strong w-full max-w-md rounded-2xl p-5 space-y-4 shadow-2xl"
              style={{ border: '1.5px solid var(--hp)' }}
            >
              <div>
                <h3 className="font-serif font-extrabold" style={{ fontSize: 'var(--text-heading)', color: 'var(--hp)' }}>
                  确认放弃当前征程？
                </h3>
                <p className="mt-2 leading-relaxed" style={{ fontSize: 'var(--text-body)', color: 'var(--ink-soft)' }}>
                  当前进度（{getCharacterMeta(state.character).name} · 第 {state.act} 幕第 {state.floor} 层）将被永久放弃并清除自动存档，无法恢复。如果只是暂时离开，可以选择「保存并返回主菜单」。
                </p>
              </div>
              <div className="flex flex-wrap items-center justify-end gap-2">
                <button
                  type="button"
                  onClick={closeModal}
                  className="pressable rounded-xl px-4 font-semibold cursor-pointer"
                  style={{
                    height: 'var(--ctrl-h)',
                    fontSize: 'var(--text-body)',
                    background: 'var(--card-well)',
                    color: 'var(--ink)',
                    border: '1px solid var(--glass-border)',
                  }}
                >
                  继续游玩
                </button>
                <button
                  type="button"
                  onClick={() => goLobby()}
                  className="pressable rounded-xl px-4 font-semibold cursor-pointer"
                  style={{
                    height: 'var(--ctrl-h)',
                    fontSize: 'var(--text-body)',
                    background: 'var(--glass-bg)',
                    color: 'var(--ink)',
                    border: '1px solid var(--glass-border-strong)',
                  }}
                >
                  保存并返回主菜单
                </button>
                <button
                  type="button"
                  onClick={() => abandonRun()}
                  className="pressable rounded-xl px-4 font-bold cursor-pointer"
                  style={{
                    height: 'var(--ctrl-h)',
                    fontSize: 'var(--text-body)',
                    background: 'var(--hp)',
                    color: '#ffffff',
                  }}
                >
                  确认放弃
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
        {activeModal === 'deck' && state && renderPile('当前牌组', '整局持有的全部卡牌（已按顺序排列）', state.deck)}
        {activeModal === 'draw' && state?.battle && renderPile('抽牌堆', '已按牌名排序显示（不泄露真实抽牌顺序）', state.battle.drawPile)}
        {activeModal === 'discard' && state?.battle && renderPile('弃牌堆', '本场战斗中已打出的卡牌', state.battle.discardPile)}
        {activeModal === 'exhaust' && state?.battle && renderPile('消耗堆', '本场战斗中已消耗移除的卡牌', state.battle.exhaustPile)}

        {activeModal === 'map' && state && (
          <ModalFrame title="查看尖塔地图" subtitle="随时预览路线与首领；仅在地图界面可点击前进" onClose={closeModal} wide>
            <div style={{ height: 'clamp(220px, 66cqh, 640px)' }}>
              <MapView interactive={state.screen === 'MAP_SCREEN'} onAfterSelect={closeModal} />
            </div>
          </ModalFrame>
        )}

        {activeModal === 'log' && (
          <ModalFrame title="征程战报" subtitle="记录最近 80 条关键出牌、伤害、格挡、遗物与状态变化" onClose={closeModal}>
            {logs.length === 0 ? (
              <div
                className="py-10 text-center"
                style={{ fontSize: 'var(--text-body)', color: 'var(--ink-muted)' }}
              >
                暂无战报记录
              </div>
            ) : (
              <div className="flex flex-col gap-1.5">
                {[...logs].reverse().map((entry) => (
                  <div
                    key={entry.id}
                    className="flex items-center justify-between gap-3 rounded-lg px-3 py-2"
                    style={{ background: 'var(--glass-bg)', border: '1px solid var(--glass-border)' }}
                  >
                    <span
                      className="leading-snug"
                      style={{
                        fontSize: 'var(--text-body)',
                        color:
                          entry.tone === 'damage' || entry.tone === 'danger'
                            ? 'var(--hp)'
                            : entry.tone === 'heal'
                              ? 'var(--heal)'
                              : entry.tone === 'reward'
                                ? 'var(--accent)'
                                : entry.tone === 'block'
                                  ? 'var(--block)'
                                  : 'var(--ink)',
                      }}
                    >
                      {entry.text}
                    </span>
                    <span
                      className="tabular-nums font-mono shrink-0"
                      style={{ fontSize: 'var(--text-micro)', color: 'var(--ink-muted)' }}
                    >
                      F{entry.floor}
                      {entry.turn ? ` · T${entry.turn}` : ''}
                    </span>
                  </div>
                ))}
              </div>
            )}
          </ModalFrame>
        )}

        {activeModal === 'glossary' && (
          <ModalFrame title="官方规则词条速查" subtitle="常见机制、状态、充能球与观者姿态说明" onClose={closeModal}>
            <div
              className="grid"
              style={{
                gridTemplateColumns: 'repeat(auto-fill, minmax(clamp(240px, 34cqw, 380px), 1fr))',
                gap: 'clamp(8px, 0.9cqw, 14px)',
              }}
            >
              {Object.entries(ZH_KEYWORDS).map(([k, v]) => (
                <div
                  key={k}
                  className="rounded-xl p-3"
                  style={{ background: 'var(--glass-bg)', border: '1px solid var(--glass-border)' }}
                >
                  <div className="font-bold" style={{ fontSize: 'var(--text-body)', color: 'var(--accent)' }}>
                    {v.name}
                  </div>
                  <div className="mt-1 leading-relaxed" style={{ fontSize: 'var(--text-caption)', color: 'var(--ink-soft)' }}>
                    {v.desc}
                  </div>
                </div>
              ))}
            </div>
          </ModalFrame>
        )}

        {activeModal === 'settings' && (
          <ModalFrame title="设置与存档管理" subtitle="所有对局基于种子 + 操作序列确定性自动保存" onClose={closeModal}>
            <div className="space-y-3">
              {/* Theme & Audio */}
              <div
                className="grid"
                style={{
                  gridTemplateColumns: 'repeat(auto-fit, minmax(clamp(250px, 36cqw, 380px), 1fr))',
                  gap: 'clamp(10px, 1cqw, 16px)',
                }}
              >
                <div
                  className="rounded-xl p-3.5 space-y-2.5"
                  style={{ background: 'var(--glass-bg)', border: '1px solid var(--glass-border)' }}
                >
                  <div className="font-bold" style={{ fontSize: 'var(--text-body)', color: 'var(--ink)' }}>
                    视觉主题
                  </div>
                  <div className="flex gap-2">
                    {([
                      ['system', '跟随系统'],
                      ['dark', '暗色'],
                      ['light', '浅色'],
                    ] as const).map(([val, label]) => (
                      <button
                        key={val}
                        type="button"
                        onClick={() => updateSettings({ theme: val })}
                        className="pressable flex-1 rounded-lg px-2 font-semibold cursor-pointer"
                        style={{
                          height: 'var(--ctrl-h)',
                          fontSize: 'var(--text-caption)',
                          background: settings.theme === val ? 'var(--accent)' : 'var(--glass-bg-strong)',
                          color: settings.theme === val ? 'var(--accent-ink)' : 'var(--ink)',
                          border: `1px solid ${settings.theme === val ? 'var(--accent-bright)' : 'var(--glass-border)'}`,
                        }}
                      >
                        {label}
                      </button>
                    ))}
                  </div>
                  <label
                    className="flex items-center gap-2 cursor-pointer pt-0.5"
                    style={{ fontSize: 'var(--text-caption)' }}
                  >
                    <input
                      type="checkbox"
                      checked={settings.fastMode}
                      onChange={(e) => updateSettings({ fastMode: e.target.checked })}
                      className="h-4 w-4 accent-amber-500"
                    />
                    <span style={{ color: 'var(--ink-soft)' }}>快速飘字与节奏模式</span>
                  </label>
                </div>

                <div
                  className="rounded-xl p-3.5 space-y-2.5"
                  style={{ background: 'var(--glass-bg)', border: '1px solid var(--glass-border)' }}
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-bold" style={{ fontSize: 'var(--text-body)', color: 'var(--ink)' }}>
                      纯非人声合成音效
                    </span>
                    <button
                      type="button"
                      onClick={() => updateSettings({ muted: !settings.muted })}
                      className="pressable rounded-lg px-3 font-semibold cursor-pointer"
                      style={{
                        height: 'var(--ctrl-h)',
                        fontSize: 'var(--text-caption)',
                        background: settings.muted ? 'var(--debuff)' : 'var(--buff)',
                        color: '#ffffff',
                      }}
                    >
                      {settings.muted ? '已静音' : '已开启'}
                    </button>
                  </div>
                  <div className="flex items-center gap-2.5">
                    <span style={{ fontSize: 'var(--text-caption)', color: 'var(--ink-soft)' }}>音效</span>
                    <input
                      type="range"
                      min={0}
                      max={100}
                      value={Math.round(settings.volume * 100)}
                      onChange={(e) => updateSettings({ volume: Number(e.target.value) / 100, muted: false })}
                      className="flex-1 accent-amber-500"
                    />
                    <span
                      className="tabular-nums font-mono w-10 text-right"
                      style={{ fontSize: 'var(--text-caption)', color: 'var(--ink)' }}
                    >
                      {Math.round(settings.volume * 100)}%
                    </span>
                  </div>
                  <div className="pt-1.5 border-t flex items-center justify-between gap-2" style={{ borderColor: 'var(--glass-border)' }}>
                    <span className="font-bold" style={{ fontSize: 'var(--text-caption)', color: 'var(--ink)' }}>
                      四幕与事件动态氛围配乐（BGM）
                    </span>
                    <button
                      type="button"
                      onClick={() => updateSettings({ bgmMuted: !settings.bgmMuted })}
                      className="pressable rounded-lg px-2.5 py-1 font-semibold cursor-pointer"
                      style={{
                        fontSize: 'var(--text-micro)',
                        background: settings.bgmMuted ? 'var(--debuff)' : 'var(--buff)',
                        color: '#ffffff',
                      }}
                    >
                      {settings.bgmMuted ? '已静音' : '已开启'}
                    </button>
                  </div>
                  <div className="flex items-center gap-2.5">
                    <span style={{ fontSize: 'var(--text-caption)', color: 'var(--ink-soft)' }}>配乐</span>
                    <input
                      type="range"
                      min={0}
                      max={100}
                      value={Math.round(settings.bgmVolume * 100)}
                      onChange={(e) => updateSettings({ bgmVolume: Number(e.target.value) / 100, bgmMuted: false })}
                      className="flex-1 accent-amber-500"
                    />
                    <span
                      className="tabular-nums font-mono w-10 text-right"
                      style={{ fontSize: 'var(--text-caption)', color: 'var(--ink)' }}
                    >
                      {Math.round(settings.bgmVolume * 100)}%
                    </span>
                  </div>
                  <div style={{ fontSize: 'var(--text-micro)', color: 'var(--ink-muted)' }}>
                    快捷键：E 结束回合 · Esc 取消选中/关闭弹窗 · M 地图 · D 牌组
                  </div>
                </div>
              </div>

              {/* Save Code Backup & Import */}
              <div
                className="rounded-xl p-3.5 space-y-2.5"
                style={{ background: 'var(--glass-bg)', border: '1px solid var(--glass-border)' }}
              >
                <div className="flex flex-wrap items-center justify-between gap-2.5">
                  <div>
                    <div className="font-bold" style={{ fontSize: 'var(--text-body)', color: 'var(--ink)' }}>
                      存档码备份与恢复（防 iOS 清缓存）
                    </div>
                    <div style={{ fontSize: 'var(--text-caption)', color: 'var(--ink-soft)' }}>
                      存档码仅含种子与操作历史，可在任意设备离线恢复当前精确状态
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={() => {
                      const code = exportCurrentSaveCode();
                      if (!code) {
                        showToast('当前暂无可导出的存档');
                        return;
                      }
                      setExportedCode(code);
                      void navigator.clipboard?.writeText(code).then(
                        () => showToast('已复制存档码到剪贴板'),
                        () => showToast('已生成存档码，请手动复制'),
                      );
                    }}
                    className="pressable rounded-lg px-3.5 font-bold cursor-pointer shrink-0"
                    style={{
                      height: 'var(--ctrl-h)',
                      fontSize: 'var(--text-caption)',
                      background: 'var(--accent)',
                      color: 'var(--accent-ink)',
                    }}
                  >
                    生成 / 复制存档码
                  </button>
                </div>

                {exportedCode && (
                  <textarea
                    readOnly
                    value={exportedCode}
                    rows={2}
                    onFocus={(e) => e.currentTarget.select()}
                    className="selectable-text w-full rounded-lg p-2 font-mono"
                    style={{
                      fontSize: 'var(--text-micro)',
                      background: 'var(--glass-bg-strong)',
                      border: '1px solid var(--glass-border)',
                      color: 'var(--ink)',
                    }}
                  />
                )}

                <div className="flex items-center gap-2">
                  <input
                    type="text"
                    value={importInput}
                    onChange={(e) => setImportInput(e.target.value)}
                    placeholder="在此粘贴 STS1:... 存档码"
                    className="selectable-text flex-1 rounded-lg px-3 font-mono"
                    style={{
                      height: 'var(--ctrl-h)',
                      fontSize: 'var(--text-caption)',
                      background: 'var(--glass-bg-strong)',
                      border: '1px solid var(--glass-border)',
                      color: 'var(--ink)',
                    }}
                  />
                  <button
                    type="button"
                    onClick={() => {
                      if (importSaveCode(importInput)) {
                        setImportInput('');
                      }
                    }}
                    className="pressable rounded-lg px-3.5 font-bold cursor-pointer shrink-0"
                    style={{
                      height: 'var(--ctrl-h)',
                      fontSize: 'var(--text-caption)',
                      background: 'var(--glass-bg-strong)',
                      color: 'var(--ink)',
                      border: '1px solid var(--glass-border)',
                    }}
                  >
                    导入存档
                  </button>
                </div>
              </div>

              {/* Navigation & Run Control */}
              {state && (
                <div className="flex flex-wrap items-center justify-between gap-2 pt-1">
                  <button
                    type="button"
                    onClick={() => {
                      closeModal();
                      setActiveModal('glossary');
                    }}
                    className="pressable rounded-lg px-3.5 font-semibold cursor-pointer"
                    style={{
                      height: 'var(--ctrl-h)',
                      fontSize: 'var(--text-caption)',
                      background: 'var(--glass-bg)',
                      color: 'var(--ink)',
                      border: '1px solid var(--glass-border)',
                    }}
                  >
                    打开词条速查
                  </button>
                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={() => goLobby()}
                      className="pressable rounded-lg px-3.5 font-semibold cursor-pointer"
                      style={{
                        height: 'var(--ctrl-h)',
                        fontSize: 'var(--text-caption)',
                        background: 'var(--glass-bg)',
                        color: 'var(--ink)',
                        border: '1px solid var(--glass-border)',
                      }}
                    >
                      保存并返回大厅
                    </button>
                    <button
                      type="button"
                      onClick={() => setActiveModal('abandon_confirm')}
                      className="pressable rounded-lg px-3.5 font-bold cursor-pointer"
                      style={{
                        height: 'var(--ctrl-h)',
                        fontSize: 'var(--text-caption)',
                        background: 'var(--debuff)',
                        color: '#ffffff',
                      }}
                    >
                      放弃当前征程
                    </button>
                  </div>
                </div>
              )}
            </div>
          </ModalFrame>
        )}
      </AnimatePresence>

      {/* Layer 4 (z-55): Non-Combat Outcome Reveal Modal (Transform / Upgrade / Event Rolls / Campfire) */}
      <AnimatePresence>
        {outcomeModal && (
          <OutcomeRevealModal
            key={outcomeModal.id}
            outcome={outcomeModal}
            onClose={() => setOutcomeModal(null)}
          />
        )}
      </AnimatePresence>

      {/* Layer 5 (z-60): Inspector Popover (Card / Relic / Buff / Orb / Stance / Monster details) */}
      <AnimatePresence>
        {inspectInfo && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={MODAL_TRANSITION}
            onClick={() => setInspectInfo(null)}
            className="absolute inset-0 z-60 flex items-center justify-center bg-black/50 p-4"
          >
            <motion.div
              initial={{ scale: 0.96, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.96, opacity: 0 }}
              transition={MODAL_TRANSITION}
              onClick={(e) => e.stopPropagation()}
              className="glass-panel-strong w-full max-h-[86cqh] flex flex-col rounded-2xl p-4 sm:p-5 space-y-3"
              style={{ maxWidth: 'min(88cqw, 520px)' }}
            >
              <div className="flex items-start justify-between gap-3 shrink-0">
                <div>
                  <h3
                    className="font-serif font-bold leading-snug"
                    style={{ fontSize: 'var(--text-heading)', color: 'var(--accent)' }}
                  >
                    {inspectInfo.title}
                  </h3>
                  {inspectInfo.subtitle && (
                    <div
                      className="mt-0.5 font-mono"
                      style={{ fontSize: 'var(--text-caption)', color: 'var(--ink-soft)' }}
                    >
                      {inspectInfo.subtitle}
                    </div>
                  )}
                </div>
                <button
                  type="button"
                  onClick={() => setInspectInfo(null)}
                  aria-label="关闭详情"
                  className="pressable inline-flex items-center justify-center rounded-full px-2.5 font-bold cursor-pointer shrink-0"
                  style={{
                    height: 'var(--ctrl-h)',
                    minWidth: 'var(--ctrl-h)',
                    fontSize: 'var(--text-caption)',
                    background: 'var(--glass-bg)',
                    color: 'var(--ink)',
                    border: '1px solid var(--glass-border)',
                  }}
                >
                  ✕
                </button>
              </div>
              <div className="scroll-y flex-1 space-y-3 pr-1">
                <p
                  className="whitespace-pre-line leading-relaxed"
                  style={{ fontSize: 'var(--text-body)', color: 'var(--ink)' }}
                >
                  {inspectInfo.body}
                </p>
                {inspectInfo.keywords && inspectInfo.keywords.length > 0 && (
                  <div
                    className="border-t pt-2.5 space-y-1.5"
                    style={{ borderColor: 'var(--glass-border)' }}
                  >
                    <div
                      className="font-semibold"
                      style={{ fontSize: 'var(--text-micro)', color: 'var(--ink-muted)' }}
                    >
                      相关词条解释
                    </div>
                    {inspectInfo.keywords.map((kw) => (
                      <div
                        key={kw.key}
                        className="leading-relaxed"
                        style={{ fontSize: 'var(--text-caption)', color: 'var(--ink-soft)' }}
                      >
                        <strong style={{ color: 'var(--accent)' }}>{kw.name}：</strong>
                        {kw.desc}
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Transient Toast (z-[75]) */}
      <AnimatePresence>
        {toast && (
          <motion.div
            initial={{ opacity: 0, y: 10, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 8, scale: 0.96 }}
            transition={MODAL_TRANSITION}
            className="glass-pill pointer-events-none absolute bottom-4 left-1/2 -translate-x-1/2 z-[75] rounded-full px-4 py-2 font-semibold shadow-lg whitespace-nowrap"
            style={{ fontSize: 'var(--text-body)' }}
          >
            {toast}
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}

function ModalFrame({
  title,
  subtitle,
  onClose,
  wide = false,
  children,
}: {
  title: string;
  subtitle?: string;
  onClose: () => void;
  wide?: boolean;
  children: React.ReactNode;
}) {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={MODAL_TRANSITION}
      onClick={onClose}
      className="absolute inset-0 z-50 flex items-center justify-center bg-black/55"
      style={{ padding: 'clamp(10px, 2cqw, 28px)' }}
    >
      <motion.div
        initial={{ scale: 0.96, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        exit={{ scale: 0.96, opacity: 0 }}
        transition={MODAL_TRANSITION}
        onClick={(e) => e.stopPropagation()}
        className="glass-panel-strong flex max-h-[88cqh] w-full flex-col rounded-2xl"
        style={{
          maxWidth: wide ? 'min(94cqw, 1120px)' : 'min(92cqw, 900px)',
          padding: 'clamp(12px, 1.5cqw, 22px)',
        }}
      >
        <div
          className="flex items-start justify-between gap-3 border-b pb-2.5 mb-3 shrink-0"
          style={{ borderColor: 'var(--glass-border)' }}
        >
          <div className="min-w-0">
            <h3
              className="font-serif font-bold leading-snug"
              style={{ fontSize: 'var(--text-heading)', color: 'var(--ink)' }}
            >
              {title}
            </h3>
            {subtitle && (
              <div
                className="mt-0.5 leading-snug"
                style={{ fontSize: 'var(--text-caption)', color: 'var(--ink-soft)' }}
              >
                {subtitle}
              </div>
            )}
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
        <div className="scroll-y flex-1 pr-1">{children}</div>
      </motion.div>
    </motion.div>
  );
}

function HeroInfoModal({
  state,
  onClose,
  onOpenDeck,
}: {
  state: StsGameState;
  onClose: () => void;
  onOpenDeck: () => void;
}) {
  const charMeta = getCharacterMeta(state.character);
  const battle = state.inBattle ? state.battle : null;
  const player = battle?.player ?? null;

  const attackCount = state.deck.filter((c) => c.type === 'ATTACK').length;
  const skillCount = state.deck.filter((c) => c.type === 'SKILL').length;
  const powerCount = state.deck.filter((c) => c.type === 'POWER').length;
  const otherCount = state.deck.length - attackCount - skillCount - powerCount;
  const upgradedCount = state.deck.filter((c) => c.upgraded).length;

  return (
    <ModalFrame
      title={`${charMeta.name} · 英雄档案`}
      subtitle={`${charMeta.subtitle} · 第 ${state.act} 幕第 ${state.floor} 层 · 进阶 A${state.ascension} · 种子 ${state.seedString}`}
      onClose={onClose}
    >
      <div className="space-y-4">
        {/* Identity & Core Stats Banner */}
        <div
          className="rounded-2xl p-3.5 flex flex-wrap items-center justify-between gap-3"
          style={{
            background: 'var(--card-well)',
            border: `1.5px solid color-mix(in srgb, ${charMeta.accent} 45%, var(--glass-border))`,
          }}
        >
          <div className="flex items-center gap-3 min-w-0 flex-1">
            <div
              className="flex items-center justify-center rounded-xl shrink-0"
              style={{
                width: '56px',
                height: '56px',
                background: `radial-gradient(circle at 50% 42%, color-mix(in srgb, ${charMeta.accent} 30%, transparent), var(--glass-bg-strong) 82%)`,
                border: `1.5px solid ${charMeta.accent}`,
              }}
            >
              <HeroArt character={state.character} className="w-[82%] h-[82%]" />
            </div>
            <div className="min-w-0">
              <div className="font-serif font-bold" style={{ fontSize: 'var(--text-heading)', color: 'var(--ink)' }}>
                {charMeta.name}
              </div>
              <p className="mt-0.5 leading-relaxed" style={{ fontSize: 'var(--text-caption)', color: 'var(--ink-soft)' }}>
                {charMeta.desc}
              </p>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2 shrink-0">
            <span
              className="tabular-nums inline-flex items-center gap-1.5 rounded-xl px-3 py-1.5 font-mono font-bold"
              style={{ fontSize: 'var(--text-body)', background: 'var(--hp-soft)', color: 'var(--hp)' }}
            >
              <HeartIcon style={{ width: '15px', height: '15px' }} />
              {state.hp}/{state.maxHp}
            </span>
            {player && (
              <>
                <span
                  className="tabular-nums inline-flex items-center gap-1.5 rounded-xl px-3 py-1.5 font-mono font-bold"
                  style={{ fontSize: 'var(--text-body)', background: 'var(--block-soft)', color: 'var(--block)' }}
                >
                  <ShieldIcon style={{ width: '14px', height: '14px' }} />
                  格挡 {player.block}
                </span>
                <span
                  className="tabular-nums inline-flex items-center gap-1.5 rounded-xl px-3 py-1.5 font-mono font-bold"
                  style={{ fontSize: 'var(--text-body)', background: 'rgba(245, 158, 11, 0.16)', color: 'var(--energy)' }}
                >
                  <BoltIcon style={{ width: '14px', height: '14px' }} />
                  能量 {player.energy}
                </span>
              </>
            )}
            <span
              className="tabular-nums inline-flex items-center gap-1.5 rounded-xl px-3 py-1.5 font-mono font-bold"
              style={{ fontSize: 'var(--text-body)', background: 'var(--glass-bg-strong)', color: 'var(--gold)' }}
            >
              <CoinIcon style={{ width: '15px', height: '15px' }} />
              {state.gold}G
            </span>
          </div>
        </div>

        {/* Deck Composition Breakdown */}
        <div
          className="rounded-2xl p-3.5 flex flex-wrap items-center justify-between gap-3"
          style={{ background: 'var(--glass-bg)', border: '1px solid var(--glass-border)' }}
        >
          <div className="space-y-1">
            <div className="font-bold" style={{ fontSize: 'var(--text-body)', color: 'var(--ink)' }}>
              牌组构成（共 {state.deck.length} 张 · 已升级 {upgradedCount} 张）
            </div>
            <div className="tabular-nums flex flex-wrap items-center gap-3 font-mono" style={{ fontSize: 'var(--text-caption)' }}>
              <span style={{ color: '#e04843' }}>攻击 {attackCount}</span>
              <span style={{ color: '#2e94ea' }}>技能 {skillCount}</span>
              <span style={{ color: '#e5a124' }}>能力 {powerCount}</span>
              {otherCount > 0 && <span style={{ color: '#a855f7' }}>状态/诅咒 {otherCount}</span>}
            </div>
          </div>
          <button
            type="button"
            onClick={onOpenDeck}
            className="pressable rounded-xl px-3.5 font-bold cursor-pointer"
            style={{
              height: 'var(--ctrl-h)',
              fontSize: 'var(--text-caption)',
              background: 'var(--accent)',
              color: 'var(--accent-ink)',
            }}
          >
            查看完整牌组
          </button>
        </div>

        {/* Active Combat Statuses, Stance & Orbs */}
        {player && (
          <div
            className="rounded-2xl p-3.5 space-y-2.5"
            style={{ background: 'var(--glass-bg)', border: '1px solid var(--glass-border)' }}
          >
            <div className="flex items-center justify-between gap-2">
              <span className="font-bold" style={{ fontSize: 'var(--text-body)' }}>
                当前战斗状态与特殊机制
              </span>
              {(state.character === 3 || player.stance !== 'NEUTRAL') && (() => {
                const st = getStanceZh(player.stance);
                return (
                  <span
                    className="rounded-full px-2.5 py-0.5 font-bold"
                    style={{ fontSize: 'var(--text-caption)', border: `1px solid ${st.color}`, color: st.color }}
                  >
                    当前姿态：{st.name}
                  </span>
                );
              })()}
            </div>

            {player.orbSlots > 0 && (
              <div className="flex flex-wrap gap-2">
                {player.orbs.map((orb, idx) => {
                  const ozh = getOrbZh(orb.type);
                  return (
                    <div
                      key={idx}
                      className="inline-flex items-center gap-1.5 rounded-xl px-2.5 py-1"
                      style={{ background: 'var(--card-well)', border: '1px solid var(--glass-border)', fontSize: 'var(--text-caption)' }}
                    >
                      <OrbGlyph type={orb.type} style={{ width: '14px', height: '14px' }} />
                      <span className="font-semibold">{ozh.name}</span>
                      {orb.type !== 'EMPTY' && (
                        <span className="tabular-nums font-mono" style={{ color: 'var(--ink-soft)' }}>
                          被动 {orb.passive} / 激发 {orb.evoke}
                        </span>
                      )}
                    </div>
                  );
                })}
              </div>
            )}

            {player.powers.length === 0 ? (
              <div style={{ fontSize: 'var(--text-caption)', color: 'var(--ink-muted)' }}>
                当前无生效中的 Buff 或负面效果。
              </div>
            ) : (
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                {player.powers.map((pw) => {
                  const z = getPlayerStatusZh(pw.name);
                  return (
                    <div
                      key={pw.id}
                      className="rounded-xl p-2.5 flex flex-col gap-1"
                      style={{ background: 'var(--card-well)', border: '1px solid var(--glass-border)' }}
                    >
                      <div>
                        <StatusBadge
                          rawName={pw.name}
                          zhName={z.name}
                          amount={pw.amount}
                          flagOnly={pw.flagOnly}
                          kind={z.kind}
                          compact
                        />
                      </div>
                      <p className="leading-snug" style={{ fontSize: 'var(--text-caption)', color: 'var(--ink-soft)' }}>
                        {z.desc || pw.name}
                      </p>
                    </div>
                  );
                })}
              </div>
            )}
          </div>
        )}

        {/* Owned Relics List */}
        <div
          className="rounded-2xl p-3.5 space-y-2.5"
          style={{ background: 'var(--glass-bg)', border: '1px solid var(--glass-border)' }}
        >
          <div className="font-bold" style={{ fontSize: 'var(--text-body)' }}>
            已持有遗物（{state.relics.length} 件）
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
            {state.relics.map((rel, idx) => {
              const zh = getRelicZh(rel.enumName, rel.name);
              return (
                <div
                  key={`${rel.enumName}-${idx}`}
                  className="rounded-xl p-2.5 flex flex-col gap-1"
                  style={{ background: 'var(--card-well)', border: '1px solid var(--glass-border)' }}
                >
                  <div className="flex items-center justify-between gap-2">
                    <div className="flex items-center gap-2 min-w-0">
                      <RelicArt
                        enumName={rel.enumName}
                        accent="var(--accent)"
                        style={{ width: '26px', height: '26px', flexShrink: 0 }}
                      />
                      <span className="font-bold truncate" style={{ fontSize: 'var(--text-body)', color: 'var(--accent-bright)' }}>
                        {zh.name}
                      </span>
                    </div>
                    <div className="flex items-center gap-1.5 shrink-0">
                      {rel.counter >= 0 && (
                        <span
                          className="tabular-nums rounded px-1.5 py-0.5 font-mono font-bold"
                          style={{ fontSize: 'var(--text-micro)', background: 'var(--accent)', color: 'var(--accent-ink)' }}
                        >
                          计数 {rel.counter}
                        </span>
                      )}
                      <span style={{ fontSize: 'var(--text-micro)', color: 'var(--ink-muted)' }}>{rel.tier}</span>
                    </div>
                  </div>
                  <p className="leading-snug" style={{ fontSize: 'var(--text-caption)', color: 'var(--ink-soft)' }}>
                    {zh.desc || '无额外说明。'}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </ModalFrame>
  );
}

function OutcomeRevealModal({
  outcome,
  onClose,
}: {
  outcome: NonCombatOutcome;
  onClose: () => void;
}) {
  const accentColor =
    outcome.tone === 'danger'
      ? 'var(--hp)'
      : outcome.tone === 'upgrade'
        ? 'var(--buff)'
        : outcome.tone === 'transform'
          ? '#a855f7'
          : outcome.tone === 'reward'
            ? 'var(--accent-bright)'
            : 'var(--block)';

  const hasCards =
    outcome.upgradedPairs.length > 0 ||
    outcome.transformedPairs.length > 0 ||
    outcome.addedCards.length > 0 ||
    outcome.removedCards.length > 0;

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.16, ease: MODAL_EASE }}
      onClick={onClose}
      className="absolute inset-0 z-[55] flex items-center justify-center bg-black/58 p-3"
    >
      <motion.div
        initial={{ scale: 0.94, y: 10, opacity: 0 }}
        animate={{ scale: 1, y: 0, opacity: 1 }}
        exit={{ scale: 0.96, y: 6, opacity: 0 }}
        transition={MODAL_TRANSITION}
        onClick={(e) => e.stopPropagation()}
        className="glass-panel-strong flex max-h-[88cqh] w-full flex-col rounded-2xl overflow-hidden shadow-2xl"
        style={{
          maxWidth: hasCards ? 'min(92cqw, 780px)' : 'min(88cqw, 520px)',
          border: `1.5px solid ${accentColor}`,
        }}
      >
        <div className="h-[3px] w-full shrink-0" style={{ background: accentColor }} />

        <div className="flex flex-1 min-h-0 flex-col p-[clamp(14px,1.8cqw,24px)] gap-3">
          <div className="flex items-start justify-between gap-3 shrink-0">
            <div className="min-w-0">
              <div className="flex items-center gap-2">
                <SparkleIcon style={{ width: '16px', height: '16px', color: accentColor, flexShrink: 0 }} />
                <h3
                  className="font-serif font-extrabold leading-snug"
                  style={{ fontSize: 'var(--text-heading)', color: accentColor }}
                >
                  {outcome.title}
                </h3>
              </div>
              {outcome.subtitle && (
                <div className="mt-0.5" style={{ fontSize: 'var(--text-caption)', color: 'var(--ink-soft)' }}>
                  {outcome.subtitle}
                </div>
              )}
            </div>
            <button
              type="button"
              onClick={onClose}
              className="pressable rounded-lg px-3 font-bold cursor-pointer shrink-0"
              style={{
                height: 'var(--ctrl-h)',
                fontSize: 'var(--text-caption)',
                background: 'var(--card-well)',
                color: 'var(--ink-soft)',
                border: '1px solid var(--glass-border)',
              }}
            >
              ✕
            </button>
          </div>

          <div className="scroll-y flex-1 min-h-0 space-y-3 pr-1">
            {outcome.note && (
              <p className="leading-relaxed" style={{ fontSize: 'var(--text-body)', color: 'var(--ink)' }}>
                {outcome.note}
              </p>
            )}

            {outcome.stats.length > 0 && (
              <div className="flex flex-wrap gap-2">
                {outcome.stats.map((st, idx) => {
                  const color =
                    st.tone === 'danger'
                      ? 'var(--hp)'
                      : st.tone === 'heal'
                        ? 'var(--heal)'
                        : st.tone === 'gold'
                          ? 'var(--gold)'
                          : st.tone === 'buff'
                            ? 'var(--buff)'
                            : 'var(--ink)';
                  const bg =
                    st.tone === 'danger'
                      ? 'var(--hp-soft)'
                      : st.tone === 'heal'
                        ? 'rgba(46, 194, 126, 0.16)'
                        : st.tone === 'gold'
                          ? 'rgba(234, 179, 8, 0.15)'
                          : 'var(--card-well)';
                  return (
                    <span
                      key={idx}
                      className="tabular-nums rounded-xl px-3 py-1.5 font-bold"
                      style={{
                        fontSize: 'var(--text-body)',
                        color,
                        background: bg,
                        border: `1px solid ${color}`,
                      }}
                    >
                      {st.label}
                    </span>
                  );
                })}
              </div>
            )}

            {outcome.upgradedPairs.length > 0 && (
              <div className="space-y-2.5">
                {outcome.upgradedPairs.map((pair, idx) => (
                  <div
                    key={idx}
                    className="rounded-2xl p-3 flex flex-wrap items-center justify-center gap-3"
                    style={{ background: 'var(--card-well)', border: '1px solid var(--glass-border)' }}
                  >
                    <div className="w-[clamp(132px,20cqw,168px)] opacity-80">
                      <div className="mb-1 text-center font-semibold" style={{ fontSize: 'var(--text-micro)', color: 'var(--ink-muted)' }}>
                        升级前
                      </div>
                      <CardTile card={pair.before} size="grid" />
                    </div>
                    <div className="flex flex-col items-center gap-0.5 px-1">
                      <span className="font-mono font-extrabold" style={{ fontSize: '22px', color: 'var(--buff)' }}>
                        →
                      </span>
                      <span className="font-bold" style={{ fontSize: 'var(--text-micro)', color: 'var(--buff)' }}>
                        强化升级
                      </span>
                    </div>
                    <div className="w-[clamp(132px,20cqw,168px)]">
                      <div className="mb-1 text-center font-bold" style={{ fontSize: 'var(--text-micro)', color: 'var(--buff)' }}>
                        升级后
                      </div>
                      <div className="fx-outcome-upgrade-halo rounded-2xl p-1">
                        <CardTile card={pair.after} picked size="grid" />
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}

            {outcome.transformedPairs.length > 0 && (
              <div className="space-y-2.5">
                {outcome.transformedPairs.map((pair, idx) => (
                  <div
                    key={idx}
                    className="rounded-2xl p-3 flex flex-wrap items-center justify-center gap-3"
                    style={{ background: 'var(--card-well)', border: '1px solid var(--glass-border)' }}
                  >
                    <div className="w-[clamp(132px,20cqw,168px)] opacity-75">
                      <div className="mb-1 text-center font-semibold" style={{ fontSize: 'var(--text-micro)', color: 'var(--ink-muted)' }}>
                        原卡牌
                      </div>
                      <CardTile card={pair.before} size="grid" />
                    </div>
                    <div className="flex flex-col items-center gap-0.5 px-1">
                      <span className="font-mono font-extrabold" style={{ fontSize: '22px', color: '#a855f7' }}>
                        →
                      </span>
                      <span className="font-bold" style={{ fontSize: 'var(--text-micro)', color: '#a855f7' }}>
                        变化为
                      </span>
                    </div>
                    <div className="w-[clamp(132px,20cqw,168px)]">
                      <div className="mb-1 text-center font-bold" style={{ fontSize: 'var(--text-micro)', color: '#c084fc' }}>
                        新卡牌
                      </div>
                      <div className="fx-outcome-transform-halo rounded-2xl p-1">
                        <CardTile card={pair.after} selected size="grid" />
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}

            {outcome.addedCards.length > 0 && (
              <div className="space-y-1.5">
                <div className="font-semibold" style={{ fontSize: 'var(--text-caption)', color: 'var(--ink-soft)' }}>
                  加入牌组的新卡牌：
                </div>
                <div
                  className="grid gap-2.5 p-1"
                  style={{ gridTemplateColumns: 'repeat(auto-fill, minmax(clamp(128px, 18cqw, 164px), 1fr))' }}
                >
                  {outcome.addedCards.map((c, idx) => (
                    <CardTile key={idx} card={c} size="grid" />
                  ))}
                </div>
              </div>
            )}

            {outcome.removedCards.length > 0 && (
              <div className="space-y-1.5">
                <div className="font-semibold" style={{ fontSize: 'var(--text-caption)', color: 'var(--debuff)' }}>
                  已从牌组永久移除：
                </div>
                <div
                  className="grid gap-2.5 p-1 opacity-75"
                  style={{ gridTemplateColumns: 'repeat(auto-fill, minmax(clamp(128px, 18cqw, 164px), 1fr))' }}
                >
                  {outcome.removedCards.map((c, idx) => (
                    <CardTile key={idx} card={c} size="grid" />
                  ))}
                </div>
              </div>
            )}

            {outcome.addedRelics.length > 0 && (
              <div className="space-y-2">
                {outcome.addedRelics.map((rel, idx) => {
                  const zh = getRelicZh(rel.enumName, rel.name);
                  return (
                    <div
                      key={idx}
                      className="rounded-xl p-3 flex items-start gap-2.5"
                      style={{
                        background: 'var(--card-well)',
                        border: '1.5px solid var(--accent)',
                      }}
                    >
                      <RelicArt
                        enumName={rel.enumName}
                        accent="var(--accent)"
                        style={{ width: '32px', height: '32px', flexShrink: 0, marginTop: '1px' }}
                      />
                      <div className="min-w-0 flex-1 flex flex-col gap-1">
                        <div className="flex items-center justify-between gap-2">
                          <span className="font-bold" style={{ fontSize: 'var(--text-body)', color: 'var(--accent-bright)' }}>
                            获得遗物：{zh.name}
                          </span>
                          <span style={{ fontSize: 'var(--text-micro)', color: 'var(--ink-muted)' }}>{rel.tier}</span>
                        </div>
                        <p className="leading-relaxed" style={{ fontSize: 'var(--text-caption)', color: 'var(--ink-soft)' }}>
                          {zh.desc || '无额外说明。'}
                        </p>
                      </div>
                    </div>
                  );
                })}
              </div>
            )}

            {outcome.removedRelics.length > 0 && (
              <div className="flex flex-wrap gap-1.5">
                {outcome.removedRelics.map((rel, idx) => (
                  <span
                    key={idx}
                    className="rounded-lg px-2.5 py-1 font-semibold"
                    style={{
                      fontSize: 'var(--text-caption)',
                      background: 'var(--card-well)',
                      color: 'var(--ink-muted)',
                      border: '1px solid var(--glass-border)',
                    }}
                  >
                    失去遗物：{getRelicZh(rel.enumName, rel.name).name}
                  </span>
                ))}
              </div>
            )}

            {outcome.addedPotions.length > 0 && (
              <div className="space-y-1.5">
                {outcome.addedPotions.map((pot, idx) => {
                  const pz = getPotionZh(pot.name);
                  return (
                    <div
                      key={idx}
                      className="rounded-xl p-3 flex items-start gap-2.5"
                      style={{ background: 'var(--card-well)', border: '1px solid var(--buff)' }}
                    >
                      <PotionArt name={pot.name} accent="var(--buff)" style={{ width: '28px', height: '28px', flexShrink: 0, marginTop: '1px' }} />
                      <div className="min-w-0">
                        <div className="font-bold" style={{ fontSize: 'var(--text-body)', color: 'var(--ink)' }}>
                          获得药水：{pz.name}
                        </div>
                        <p className="mt-0.5 leading-snug" style={{ fontSize: 'var(--text-caption)', color: 'var(--ink-soft)' }}>
                          {pz.desc}
                        </p>
                      </div>
                    </div>
                  );
                })}
              </div>
            )}
          </div>

          <div className="flex justify-end pt-1 shrink-0">
            <button
              type="button"
              onClick={onClose}
              className="pressable rounded-xl px-6 font-bold cursor-pointer shadow-md"
              style={{
                height: 'var(--ctrl-h)',
                fontSize: 'var(--text-body)',
                background: outcome.tone === 'danger' ? 'var(--hp)' : 'var(--accent)',
                color: outcome.tone === 'danger' ? '#ffffff' : 'var(--accent-ink)',
              }}
            >
              知道了，继续
            </button>
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
}
