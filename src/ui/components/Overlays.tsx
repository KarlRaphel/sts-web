import { useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { ZH_KEYWORDS } from '../../data/zh/index.ts';
import type { CardView } from '../../engine/types.ts';
import { useGameStore } from '../../store/gameStore.ts';
import { CardTile } from './CardTile.tsx';
import { MapView } from '../screens/MapScreen.tsx';

export function Overlays() {
  const activeModal = useGameStore((s) => s.activeModal);
  const setActiveModal = useGameStore((s) => s.setActiveModal);
  const inspectInfo = useGameStore((s) => s.inspectInfo);
  const setInspectInfo = useGameStore((s) => s.setInspectInfo);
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
    <ModalFrame title={`${title}（${cards.length} 张）`} subtitle={subtitle} onClose={closeModal}>
      {cards.length === 0 ? (
        <div className="py-[14cqh] text-center font-semibold" style={{ fontSize: '1.15cqw', color: 'var(--ink-muted)' }}>
          当前为空
        </div>
      ) : (
        <div className="grid grid-cols-5 gap-[calc(0.95*var(--u))] p-[calc(0.55*var(--u))]">
          {cards.map((c, i) => (
            <CardTile key={`${c.enumName}-${c.upgraded}-${i}`} card={c} size="grid" />
          ))}
        </div>
      )}
    </ModalFrame>
  );

  return (
    <>
      {/* Main Modal Overlay */}
      <AnimatePresence>
        {activeModal === 'deck' && state && renderPile('当前牌组', '整局持有的全部卡牌（已按顺序排列）', state.deck)}
        {activeModal === 'draw' && state?.battle && renderPile('抽牌堆', '已按牌名排序显示（不泄露真实抽牌顺序）', state.battle.drawPile)}
        {activeModal === 'discard' && state?.battle && renderPile('弃牌堆', '本场战斗中已打出的卡牌', state.battle.discardPile)}
        {activeModal === 'exhaust' && state?.battle && renderPile('消耗堆', '本场战斗中已消耗移除的卡牌', state.battle.exhaustPile)}

        {activeModal === 'map' && state && (
          <ModalFrame title="查看尖塔地图" subtitle="随时预览路线与首领；仅在地图界面可点击前进" onClose={closeModal} wide>
            <div className="h-[66cqh]">
              <MapView interactive={state.screen === 'MAP_SCREEN'} onAfterSelect={closeModal} />
            </div>
          </ModalFrame>
        )}

        {activeModal === 'log' && (
          <ModalFrame title="征程战报" subtitle="记录最近 80 条关键出牌、伤害、格挡、遗物与状态变化" onClose={closeModal}>
            {logs.length === 0 ? (
              <div className="py-[10cqh] text-center" style={{ fontSize: '1.05cqw', color: 'var(--ink-muted)' }}>
                暂无战报记录
              </div>
            ) : (
              <div className="flex flex-col gap-[0.55cqh]">
                {[...logs].reverse().map((entry) => (
                  <div
                    key={entry.id}
                    className="flex items-center justify-between gap-[1cqw] rounded-[0.65cqw] px-[1cqw] py-[0.65cqh]"
                    style={{ background: 'var(--glass-bg)', border: '1px solid var(--glass-border)' }}
                  >
                    <span
                      style={{
                        fontSize: '0.98cqw',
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
                    <span className="font-mono shrink-0" style={{ fontSize: '0.84cqw', color: 'var(--ink-muted)' }}>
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
            <div className="grid grid-cols-2 gap-[0.8cqw]">
              {Object.entries(ZH_KEYWORDS).map(([k, v]) => (
                <div
                  key={k}
                  className="rounded-[0.75cqw] p-[0.95cqw]"
                  style={{ background: 'var(--glass-bg)', border: '1px solid var(--glass-border)' }}
                >
                  <div className="font-bold" style={{ fontSize: '1.08cqw', color: 'var(--accent)' }}>
                    {v.name}
                  </div>
                  <div className="mt-[0.3cqh] leading-relaxed" style={{ fontSize: '0.92cqw', color: 'var(--ink-soft)' }}>
                    {v.desc}
                  </div>
                </div>
              ))}
            </div>
          </ModalFrame>
        )}

        {activeModal === 'settings' && (
          <ModalFrame title="设置与存档管理" subtitle="所有对局基于种子 + 操作序列确定性自动保存" onClose={closeModal}>
            <div className="space-y-[1.6cqh]">
              {/* Theme & Audio */}
              <div className="grid grid-cols-2 gap-[1cqw]">
                <div className="rounded-[0.85cqw] p-[1.1cqw] space-y-[0.8cqh]" style={{ background: 'var(--glass-bg)', border: '1px solid var(--glass-border)' }}>
                  <div className="font-bold" style={{ fontSize: '1.05cqw' }}>视觉主题</div>
                  <div className="flex gap-[0.5cqw]">
                    {([
                      ['system', '跟随系统'],
                      ['dark', '暗色'],
                      ['light', '浅色'],
                    ] as const).map(([val, label]) => (
                      <button
                        key={val}
                        type="button"
                        onClick={() => updateSettings({ theme: val })}
                        className="flex-1 rounded-[0.6cqw] py-[0.6cqh] font-semibold cursor-pointer"
                        style={{
                          fontSize: '0.95cqw',
                          background: settings.theme === val ? 'var(--accent)' : 'var(--glass-bg-strong)',
                          color: settings.theme === val ? 'var(--accent-ink)' : 'var(--ink)',
                          border: '1px solid var(--glass-border)',
                        }}
                      >
                        {label}
                      </button>
                    ))}
                  </div>
                  <label className="flex items-center gap-[0.5cqw] cursor-pointer pt-[0.3cqh]" style={{ fontSize: '0.95cqw' }}>
                    <input
                      type="checkbox"
                      checked={settings.fastMode}
                      onChange={(e) => updateSettings({ fastMode: e.target.checked })}
                      className="w-[1.15cqw] h-[1.15cqw] accent-amber-500"
                    />
                    <span style={{ color: 'var(--ink-soft)' }}>快速飘字与节奏模式</span>
                  </label>
                </div>

                <div className="rounded-[0.85cqw] p-[1.1cqw] space-y-[0.8cqh]" style={{ background: 'var(--glass-bg)', border: '1px solid var(--glass-border)' }}>
                  <div className="flex items-center justify-between">
                    <span className="font-bold" style={{ fontSize: '1.05cqw' }}>纯非人声合成音效</span>
                    <button
                      type="button"
                      onClick={() => updateSettings({ muted: !settings.muted })}
                      className="rounded-[0.55cqw] px-[0.8cqw] py-[0.35cqh] font-semibold cursor-pointer"
                      style={{
                        fontSize: '0.9cqw',
                        background: settings.muted ? 'var(--debuff)' : 'var(--buff)',
                        color: '#ffffff',
                      }}
                    >
                      {settings.muted ? '已静音' : '已开启'}
                    </button>
                  </div>
                  <div className="flex items-center gap-[0.7cqw]">
                    <span style={{ fontSize: '0.92cqw', color: 'var(--ink-soft)' }}>音量</span>
                    <input
                      type="range"
                      min={0}
                      max={100}
                      value={Math.round(settings.volume * 100)}
                      onChange={(e) => updateSettings({ volume: Number(e.target.value) / 100, muted: false })}
                      className="flex-1 accent-amber-500"
                    />
                    <span className="font-mono w-[3.2cqw] text-right" style={{ fontSize: '0.92cqw' }}>
                      {Math.round(settings.volume * 100)}%
                    </span>
                  </div>
                  <div style={{ fontSize: '0.84cqw', color: 'var(--ink-muted)' }}>
                    快捷键：E 结束回合 · Esc 取消选中/关闭弹窗 · M 地图 · D 牌组
                  </div>
                </div>
              </div>

              {/* Save Code Backup & Import */}
              <div className="rounded-[0.85cqw] p-[1.1cqw] space-y-[0.9cqh]" style={{ background: 'var(--glass-bg)', border: '1px solid var(--glass-border)' }}>
                <div className="flex items-center justify-between gap-[1cqw]">
                  <div>
                    <div className="font-bold" style={{ fontSize: '1.05cqw' }}>存档码备份与恢复（防 iOS 清缓存）</div>
                    <div style={{ fontSize: '0.86cqw', color: 'var(--ink-soft)' }}>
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
                    className="rounded-[0.65cqw] px-[1.1cqw] py-[0.6cqh] font-bold cursor-pointer shrink-0"
                    style={{ fontSize: '0.94cqw', background: 'var(--accent)', color: 'var(--accent-ink)' }}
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
                    className="selectable-text w-full rounded-[0.6cqw] p-[0.65cqw] font-mono"
                    style={{
                      fontSize: '0.84cqw',
                      background: 'var(--glass-bg-strong)',
                      border: '1px solid var(--glass-border)',
                      color: 'var(--ink)',
                    }}
                  />
                )}

                <div className="flex items-center gap-[0.6cqw]">
                  <input
                    type="text"
                    value={importInput}
                    onChange={(e) => setImportInput(e.target.value)}
                    placeholder="在此粘贴 STS1:... 存档码"
                    className="selectable-text flex-1 rounded-[0.6cqw] px-[0.8cqw] py-[0.6cqh] font-mono"
                    style={{
                      fontSize: '0.9cqw',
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
                    className="rounded-[0.65cqw] px-[1.1cqw] py-[0.6cqh] font-bold cursor-pointer shrink-0"
                    style={{ fontSize: '0.94cqw', background: 'var(--glass-bg-strong)', border: '1px solid var(--glass-border)' }}
                  >
                    导入存档
                  </button>
                </div>
              </div>

              {/* Navigation & Run Control */}
              {state && (
                <div className="flex items-center justify-between gap-[1cqw] pt-[0.4cqh]">
                  <button
                    type="button"
                    onClick={() => {
                      closeModal();
                      setActiveModal('glossary');
                    }}
                    className="rounded-[0.65cqw] px-[1.1cqw] py-[0.65cqh] font-semibold cursor-pointer"
                    style={{ fontSize: '0.95cqw', background: 'var(--glass-bg)', border: '1px solid var(--glass-border)' }}
                  >
                    打开词条速查
                  </button>
                  <div className="flex items-center gap-[0.7cqw]">
                    <button
                      type="button"
                      onClick={() => goLobby()}
                      className="rounded-[0.65cqw] px-[1.1cqw] py-[0.65cqh] font-semibold cursor-pointer"
                      style={{ fontSize: '0.95cqw', background: 'var(--glass-bg)', border: '1px solid var(--glass-border)' }}
                    >
                      保存并返回大厅
                    </button>
                    <button
                      type="button"
                      onClick={() => abandonRun()}
                      className="rounded-[0.65cqw] px-[1.1cqw] py-[0.65cqh] font-bold cursor-pointer"
                      style={{ fontSize: '0.95cqw', background: 'var(--debuff)', color: '#ffffff' }}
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

      {/* Inspector Popover (Card / Relic / Buff / Orb / Stance / Monster details) */}
      <AnimatePresence>
        {inspectInfo && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setInspectInfo(null)}
            className="absolute inset-0 z-50 flex items-center justify-center bg-black/45 p-[2cqw]"
          >
            <motion.div
              initial={{ scale: 0.94, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.94, opacity: 0 }}
              onClick={(e) => e.stopPropagation()}
              className="glass-panel-strong w-full max-w-[44cqw] rounded-[1.1cqw] p-[1.5cqw] space-y-[1cqh]"
            >
              <div className="flex items-start justify-between gap-[1cqw]">
                <div>
                  <h3 className="font-bold" style={{ fontSize: '1.35cqw', color: 'var(--accent)' }}>
                    {inspectInfo.title}
                  </h3>
                  {inspectInfo.subtitle && (
                    <div className="mt-[0.2cqh] font-mono" style={{ fontSize: '0.9cqw', color: 'var(--ink-soft)' }}>
                      {inspectInfo.subtitle}
                    </div>
                  )}
                </div>
                <button
                  type="button"
                  onClick={() => setInspectInfo(null)}
                  className="rounded-full px-[0.65cqw] py-[0.25cqh] font-bold cursor-pointer"
                  style={{ fontSize: '0.95cqw', background: 'var(--glass-bg)', border: '1px solid var(--glass-border)' }}
                >
                  ✕
                </button>
              </div>
              <p className="whitespace-pre-line leading-relaxed" style={{ fontSize: '1.02cqw', color: 'var(--ink)' }}>
                {inspectInfo.body}
              </p>
              {inspectInfo.keywords && inspectInfo.keywords.length > 0 && (
                <div className="border-t pt-[0.9cqh] space-y-[0.55cqh]" style={{ borderColor: 'var(--glass-border)' }}>
                  <div className="font-semibold" style={{ fontSize: '0.88cqw', color: 'var(--ink-muted)' }}>
                    相关词条解释
                  </div>
                  {inspectInfo.keywords.map((kw) => (
                    <div key={kw.key} style={{ fontSize: '0.9cqw', color: 'var(--ink-soft)' }}>
                      <strong style={{ color: 'var(--accent)' }}>{kw.name}：</strong>
                      {kw.desc}
                    </div>
                  ))}
                </div>
              )}
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Transient Toast */}
      <AnimatePresence>
        {toast && (
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 8 }}
            className="glass-pill pointer-events-none absolute bottom-[2.2cqh] left-1/2 -translate-x-1/2 z-[70] rounded-full px-[1.4cqw] py-[0.65cqh] font-semibold shadow-lg"
            style={{ fontSize: '1.0cqw' }}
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
      onClick={onClose}
      className="absolute inset-0 z-40 flex items-center justify-center bg-black/50 p-[2cqw]"
    >
      <motion.div
        initial={{ scale: 0.96, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        exit={{ scale: 0.96, opacity: 0 }}
        onClick={(e) => e.stopPropagation()}
        className="glass-panel-strong flex max-h-[84cqh] w-full flex-col rounded-[1.2cqw] p-[1.5cqw]"
        style={{ maxWidth: wide ? '88cqw' : '76cqw' }}
      >
        <div className="flex items-start justify-between gap-[1cqw] border-b pb-[0.9cqh] mb-[1.1cqh]" style={{ borderColor: 'var(--glass-border)' }}>
          <div>
            <h3 className="font-serif font-bold" style={{ fontSize: '1.45cqw' }}>
              {title}
            </h3>
            {subtitle && (
              <div className="mt-[0.2cqh]" style={{ fontSize: '0.9cqw', color: 'var(--ink-soft)' }}>
                {subtitle}
              </div>
            )}
          </div>
          <button
            type="button"
            onClick={onClose}
            className="rounded-[0.6cqw] px-[0.85cqw] py-[0.45cqh] font-bold cursor-pointer"
            style={{ fontSize: '0.95cqw', background: 'var(--glass-bg)', border: '1px solid var(--glass-border)' }}
          >
            关闭 (Esc)
          </button>
        </div>
        <div className="scroll-y flex-1 pr-[0.3cqw]">{children}</div>
      </motion.div>
    </motion.div>
  );
}
