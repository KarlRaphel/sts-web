import { useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { CHARACTERS, getCharacterMeta, getRelicZh } from '../../data/zh/index.ts';
import { useGameStore } from '../../store/gameStore.ts';
import { RelicArt } from '../components/AtlasArt.tsx';
import { HeroArt } from '../components/EntityArt.tsx';
import { CoinIcon, HeartIcon } from '../components/Icons.tsx';
import { ActBackdrop } from '../components/TextureDefs.tsx';

const CHAR_AMBIENCE: Record<number, { glow: string; rim: string; act: number }> = {
  0: { glow: 'rgba(214, 56, 42, 0.34)', rim: '#e04843', act: 1 },
  1: { glow: 'rgba(34, 168, 96, 0.30)', rim: '#28a86b', act: 1 },
  2: { glow: 'rgba(42, 138, 224, 0.32)', rim: '#3288db', act: 2 },
  3: { glow: 'rgba(148, 72, 224, 0.32)', rim: '#9855ea', act: 3 },
};

export function LobbyScreen() {
  const engineStatus = useGameStore((s) => s.engineStatus);
  const engineError = useGameStore((s) => s.engineError);
  const hasAutosave = useGameStore((s) => s.hasAutosave);
  const autosaveSummary = useGameStore((s) => s.autosaveSummary);
  const startRun = useGameStore((s) => s.startRun);
  const resumeAutosave = useGameStore((s) => s.resumeAutosave);
  const toggleTheme = useGameStore((s) => s.toggleTheme);
  const resolvedTheme = useGameStore((s) => s.resolvedTheme);
  const setActiveModal = useGameStore((s) => s.setActiveModal);

  const [selectedChar, setSelectedChar] = useState<number>(0);
  const [ascension, setAscension] = useState<number>(0);
  const [finalAct, setFinalAct] = useState<boolean>(true);
  const [seedInput, setSeedInput] = useState<string>('');
  const [seedModalOpen, setSeedModalOpen] = useState<boolean>(false);

  const ready = engineStatus === 'ready';
  const savedChar = autosaveSummary ? getCharacterMeta(autosaveSummary.character) : null;
  const activeChar = CHARACTERS[selectedChar] ?? CHARACTERS[0];
  const activeRelic = getRelicZh(activeChar.starterRelicEnum);
  const ambience = CHAR_AMBIENCE[selectedChar] ?? CHAR_AMBIENCE[0];

  return (
    <div
      className="relative flex h-full w-full flex-col justify-between overflow-hidden"
      style={{
        paddingTop: 'calc(clamp(8px, 1.4cqh, 20px) + var(--safe-top, 0px))',
        paddingRight: 'calc(clamp(12px, 2cqw, 30px) + var(--safe-right, 0px))',
        paddingBottom: 'calc(clamp(8px, 1.4cqh, 20px) + var(--safe-bottom-slim, 0px))',
        paddingLeft: 'calc(clamp(12px, 2cqw, 30px) + var(--safe-left, 0px))',
      }}
    >
      {/* Full-Bleed Dynamic Character-Tinted Spire Atmosphere */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        <ActBackdrop act={ambience.act} />
        <div
          className="absolute inset-0 transition-all duration-500"
          style={{
            background: `radial-gradient(64% 72% at 30% 48%, ${ambience.glow} 0%, transparent 72%), radial-gradient(50% 60% at 80% 30%, rgba(223, 164, 59, 0.12) 0%, transparent 74%)`,
          }}
        />
        <div
          className="absolute inset-x-0 bottom-0"
          style={{
            height: '38%',
            background: 'var(--sts-floor-fade)',
          }}
        />
      </div>

      {/* TOP HEADER: Engraved STS Title + Compact Utility Bar */}
      <header className="relative z-15 flex items-center justify-between gap-2 shrink-0">
        <div className="flex items-baseline gap-2 min-w-0">
          <h1
            className="sts-stroke-strong font-serif font-extrabold tracking-[0.12em] leading-none whitespace-nowrap"
            style={{
              fontSize: 'clamp(20px, calc(2.45 * var(--u)), 34px)',
              color: '#f7df99',
            }}
          >
            杀戮尖塔
          </h1>
          <span
            className="sts-stroke font-serif font-bold tracking-widest uppercase hidden sm:inline"
            style={{ fontSize: 'var(--text-micro)', color: 'var(--ink-soft)' }}
          >
            SLAY THE SPIRE · WEB
          </span>
        </div>

        <div className="flex items-center gap-1.5 shrink-0">
          <button
            type="button"
            onClick={() => setActiveModal('compendium')}
            className="pressable sts-iron-panel inline-flex items-center justify-center rounded-md px-2.5 font-serif font-bold whitespace-nowrap cursor-pointer"
            style={{ height: 'var(--ctrl-h)', fontSize: 'var(--text-caption)', color: 'var(--accent-bright)' }}
          >
            图鉴
          </button>
          <button
            type="button"
            onClick={() => setActiveModal('glossary')}
            className="pressable sts-iron-panel inline-flex items-center justify-center rounded-md px-2.5 font-serif font-bold whitespace-nowrap cursor-pointer"
            style={{ height: 'var(--ctrl-h)', fontSize: 'var(--text-caption)', color: 'var(--ink)' }}
          >
            词条
          </button>
          <button
            type="button"
            onClick={() => setActiveModal('settings')}
            className="pressable sts-iron-panel inline-flex items-center justify-center rounded-md px-2.5 font-serif font-bold whitespace-nowrap cursor-pointer"
            style={{ height: 'var(--ctrl-h)', fontSize: 'var(--text-caption)', color: 'var(--ink)' }}
          >
            设置
          </button>
          <button
            type="button"
            onClick={() => setActiveModal('support')}
            aria-label="点赞与赞赏"
            className="pressable sts-iron-panel inline-flex items-center justify-center rounded-md px-2.5 font-serif font-bold whitespace-nowrap cursor-pointer"
            style={{ height: 'var(--ctrl-h)', fontSize: 'var(--text-caption)', color: 'var(--accent-bright)' }}
          >
            点赞
          </button>
          <button
            type="button"
            onClick={toggleTheme}
            className="pressable sts-iron-panel inline-flex items-center justify-center rounded-md px-2.5 font-serif font-bold whitespace-nowrap cursor-pointer"
            style={{ height: 'var(--ctrl-h)', fontSize: 'var(--text-caption)', color: 'var(--ink)' }}
          >
            {resolvedTheme === 'dark' ? '浅色' : '暗色'}
          </button>
        </div>
      </header>

      {/* CENTER HERO SPOTLIGHT (Authentic STS Character Select!) */}
      {engineStatus !== 'ready' ? (
        <div className="relative z-10 sts-iron-panel-gold mx-auto my-auto rounded-xl px-8 py-6 text-center">
          <div className="font-serif font-bold" style={{ fontSize: 'var(--text-heading)', color: 'var(--ink)' }}>
            {engineStatus === 'error' ? '规则引擎加载失败' : '正在唤醒尖塔…'}
          </div>
          {engineError && (
            <div className="mt-2 font-mono" style={{ fontSize: 'var(--text-caption)', color: 'var(--debuff)' }}>
              {engineError}
            </div>
          )}
        </div>
      ) : (
        <div className="relative z-10 flex flex-1 min-h-0 items-center justify-center px-[clamp(8px,3cqw,48px)]">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeChar.id}
              initial={{ opacity: 0, x: -16 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: 14 }}
              transition={{ duration: 0.22, ease: [0.23, 1, 0.32, 1] }}
              className="flex w-full max-w-[960px] items-center justify-center"
              style={{ gap: 'clamp(16px, 4.5cqw, 64px)' }}
            >
              {/* Left: Heroic Free-Standing Character Portrait Showcase */}
              <div
                className="relative flex items-center justify-center shrink-0"
                style={{
                  width: 'clamp(118px, min(36cqh, 24cqw), 252px)',
                  height: 'clamp(118px, min(36cqh, 24cqw), 252px)',
                }}
              >
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 rounded-full"
                  style={{
                    background: `radial-gradient(circle, ${ambience.glow} 0%, transparent 72%)`,
                  }}
                />
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute bottom-[3%] left-1/2 -translate-x-1/2 rounded-full"
                  style={{
                    width: '82%',
                    height: '14%',
                    background: 'var(--sts-ground-shadow)',
                  }}
                />
                <div className="sts-idle-breathe relative z-10 w-full h-full">
                  <HeroArt
                    character={activeChar.id}
                    className="w-full h-full drop-shadow-[0_14px_24px_rgba(0,0,0,0.72)]"
                  />
                </div>
              </div>

              {/* Right: Authentic STS Character Info Block (Name, Vitals, Lore, Starting Relic) */}
              <div className="flex flex-1 min-w-0 flex-col" style={{ gap: 'clamp(6px, 1.3cqh, 14px)' }}>
                <div>
                  <h2
                    className="sts-stroke-strong font-serif font-extrabold tracking-wide leading-tight"
                    style={{
                      fontSize: 'clamp(22px, calc(3.0 * var(--u)), 42px)',
                      color: '#f8e3a1',
                    }}
                  >
                    {activeChar.name}
                  </h2>

                  {/* HP & Starting Gold Row */}
                  <div className="mt-1.5 flex items-center gap-5">
                    <span
                      className="sts-stroke tabular-nums inline-flex items-center gap-1.5 font-mono font-extrabold"
                      style={{ fontSize: 'var(--text-heading)', color: '#f36a6a' }}
                    >
                      <HeartIcon style={{ width: '18px', height: '18px' }} />
                      生命: {activeChar.hp}/{activeChar.hp}
                    </span>
                    <span
                      className="sts-stroke tabular-nums inline-flex items-center gap-1.5 font-mono font-extrabold"
                      style={{ fontSize: 'var(--text-heading)', color: '#f7cf59' }}
                    >
                      <CoinIcon style={{ width: '18px', height: '18px' }} />
                      金币: 99
                    </span>
                  </div>
                </div>

                {/* Flavor & Archetype Description */}
                <p
                  className="sts-stage-text max-w-lg leading-relaxed"
                  style={{ fontSize: 'var(--text-body)', color: 'var(--ink)' }}
                >
                  {activeChar.desc}
                </p>

                {/* Starting Relic Row (Iconic STS open relic presentation) */}
                <div className="flex items-start gap-3 pt-1">
                  <div
                    className="flex items-center justify-center rounded-full shrink-0"
                    style={{
                      width: 'clamp(36px, 5.2cqh, 48px)',
                      height: 'clamp(36px, 5.2cqh, 48px)',
                      background: 'radial-gradient(circle, rgba(20, 24, 32, 0.85) 55%, transparent 100%)',
                      border: `1.5px solid ${activeChar.accent}`,
                      boxShadow: `0 0 14px ${activeChar.accent}44`,
                    }}
                  >
                    <RelicArt
                      enumName={activeChar.starterRelicEnum}
                      accent={activeChar.accent}
                      style={{ width: '80%', height: '80%' }}
                    />
                  </div>
                  <div className="min-w-0">
                    <div
                      className="sts-stroke font-serif font-extrabold leading-snug"
                      style={{ fontSize: 'var(--text-body)', color: '#f7cf73' }}
                    >
                      {activeRelic.name}
                    </div>
                    <p
                      className="sts-stage-text mt-0.5 leading-snug"
                      style={{ fontSize: 'var(--text-caption)', color: 'var(--ink-soft)' }}
                    >
                      {activeRelic.desc}
                    </p>
                  </div>
                </div>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
      )}

      {/* BOTTOM DOCK: Continue Run (Left) + 4 Class Portrait Medallions & Ascension Row (Center) + Embark Plaque (Right) */}
      <div className="relative z-15 flex items-end justify-between gap-3 shrink-0">
        {/* Bottom-Left: Continue Autosave Plaque OR Seed Button */}
        <div className="flex flex-col items-start gap-1.5 shrink-0">
          {hasAutosave && autosaveSummary && savedChar && (
            <button
              type="button"
              onClick={() => resumeAutosave()}
              className="sts-plaque-btn sts-plaque-teal px-3.5 py-2 text-left cursor-pointer"
            >
              <div className="sts-stroke font-serif font-extrabold leading-tight" style={{ fontSize: 'var(--text-body)', color: '#f8e3a1' }}>
                继续攀塔 →
              </div>
              <div className="tabular-nums font-mono leading-tight mt-0.5" style={{ fontSize: 'var(--text-micro)', color: '#d8e4ea' }}>
                {savedChar.name} · A{autosaveSummary.ascension} · {autosaveSummary.actions.length}步
              </div>
            </button>
          )}
          <button
            type="button"
            onClick={() => setSeedModalOpen(true)}
            className="pressable sts-iron-panel inline-flex items-center gap-1.5 rounded-md px-3 font-mono font-bold cursor-pointer whitespace-nowrap"
            style={{
              height: 'var(--ctrl-h)',
              fontSize: 'var(--text-caption)',
              color: seedInput.trim() ? 'var(--accent-bright)' : 'var(--ink-soft)',
            }}
          >
            <span>种子:</span>
            <span>{seedInput.trim() ? seedInput.trim().toUpperCase() : '随机'}</span>
          </button>
        </div>

        {/* Bottom-Center: Iconic STS 4-Character Medallion Selector + Inline Ascension Bar */}
        <div className="flex flex-col items-center gap-[clamp(6px,1cqh,10px)]">
          <div className="flex items-center justify-center" style={{ gap: 'clamp(8px, 1.4cqw, 18px)' }}>
            {CHARACTERS.map((c) => {
              const active = selectedChar === c.id;
              return (
                <button
                  key={c.id}
                  type="button"
                  onClick={() => setSelectedChar(c.id)}
                  title={`${c.name}（生命 ${c.hp}）`}
                  className="pressable relative flex flex-col items-center justify-center rounded-xl cursor-pointer transition-transform"
                  style={{
                    width: 'clamp(50px, min(11.5cqh, 9cqw), 82px)',
                    height: 'clamp(50px, min(11.5cqh, 9cqw), 82px)',
                    background: active
                      ? `radial-gradient(circle at 50% 42%, color-mix(in srgb, ${c.accent} 44%, #1a1f28), #11151d 84%)`
                      : 'linear-gradient(180deg, #252b34 0%, #151920 100%)',
                    border: active ? `2.5px solid #fae08c` : '2px solid #525d6b',
                    boxShadow: active
                      ? `0 0 20px ${c.accent}80, 0 6px 16px rgba(0,0,0,0.68)`
                      : '0 4px 12px rgba(0,0,0,0.55)',
                    transform: active ? 'scale(1.08) translateY(-3px)' : 'scale(1)',
                  }}
                >
                  <HeroArt character={c.id} className="w-[82%] h-[82%]" />
                  {active && (
                    <span
                      className="pointer-events-none absolute -bottom-1.5 rounded px-1.5 py-[1px] font-serif font-extrabold leading-none whitespace-nowrap"
                      style={{
                        fontSize: '9.5px',
                        background: 'linear-gradient(180deg, #f3c864, #b57819)',
                        color: '#171108',
                        border: '1px solid #fff0b8',
                      }}
                    >
                      {c.name}
                    </span>
                  )}
                </button>
              );
            })}
          </div>

          {/* Inline Ascension + Act 4 Controls directly below the 4 medallions (exact STS placement!) */}
          <div
            className="sts-iron-panel inline-flex items-center gap-3 rounded-lg px-3 py-1"
            style={{ fontSize: 'var(--text-caption)' }}
          >
            <div className="flex items-center gap-1.5">
              <span className="font-serif font-bold" style={{ color: 'var(--ink-soft)' }}>
                进阶
              </span>
              <button
                type="button"
                onClick={() => setAscension((a) => Math.max(0, a - 1))}
                aria-label="降低进阶等级"
                className="pressable inline-flex w-6 h-6 items-center justify-center rounded font-mono font-extrabold cursor-pointer"
                style={{ background: 'var(--card-well)', color: 'var(--ink)', border: '1px solid var(--glass-border)' }}
              >
                ‹
              </button>
              <span
                className="tabular-nums w-9 text-center font-mono font-extrabold"
                style={{ color: ascension > 0 ? '#f7cf73' : 'var(--ink)' }}
              >
                A{ascension}
              </span>
              <button
                type="button"
                onClick={() => setAscension((a) => Math.min(20, a + 1))}
                aria-label="提高进阶等级"
                className="pressable inline-flex w-6 h-6 items-center justify-center rounded font-mono font-extrabold cursor-pointer"
                style={{ background: 'var(--card-well)', color: 'var(--ink)', border: '1px solid var(--glass-border)' }}
              >
                ›
              </button>
            </div>

            <span className="h-3.5 w-[1px]" style={{ background: 'var(--glass-border)' }} />

            <label className="inline-flex items-center gap-1.5 cursor-pointer select-none">
              <input
                type="checkbox"
                checked={finalAct}
                onChange={(e) => setFinalAct(e.target.checked)}
                className="h-3.5 w-3.5 accent-amber-500"
              />
              <span className="font-serif font-bold whitespace-nowrap" style={{ color: finalAct ? 'var(--accent-bright)' : 'var(--ink-soft)' }}>
                第四幕心脏
              </span>
            </label>
          </div>
        </div>

        {/* Bottom-Right: Iconic Gilded STS Embark Battle Banner */}
        <button
          type="button"
          disabled={!ready}
          onClick={() => startRun({ character: selectedChar, ascension, finalAct, seed: seedInput })}
          className="sts-plaque-btn sts-plaque-gold cursor-pointer disabled:opacity-40 shrink-0 whitespace-nowrap"
          style={{
            minHeight: 'clamp(44px, 6.4cqh, 58px)',
            padding: '0 clamp(24px, 3.4cqw, 46px)',
            fontSize: 'clamp(17px, calc(1.7 * var(--u)), 23px)',
          }}
        >
          <span className="sts-plaque-text">启 程</span>
        </button>
      </div>

      {/* Seed Code Modal */}
      <AnimatePresence>
        {seedModalOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.15 }}
            onClick={() => setSeedModalOpen(false)}
            className="absolute inset-0 z-40 flex items-center justify-center bg-black/58 p-4"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              transition={{ duration: 0.16 }}
              onClick={(e) => e.stopPropagation()}
              className="sts-iron-panel-gold w-full max-w-sm rounded-xl p-4 space-y-3"
            >
              <div className="flex items-center justify-between border-b pb-2" style={{ borderColor: 'var(--glass-border)' }}>
                <h3 className="font-serif font-bold" style={{ fontSize: 'var(--text-heading)', color: 'var(--accent-bright)' }}>
                  设定地图种子
                </h3>
                <button
                  type="button"
                  onClick={() => setSeedModalOpen(false)}
                  className="pressable rounded px-2.5 py-1 font-semibold cursor-pointer"
                  style={{ fontSize: 'var(--text-caption)', background: 'var(--card-well)', color: 'var(--ink-soft)' }}
                >
                  完成
                </button>
              </div>
              <input
                type="text"
                value={seedInput}
                onChange={(e) => setSeedInput(e.target.value)}
                placeholder="粘贴或填写种子，留空则随机生成"
                maxLength={18}
                className="selectable-text w-full rounded-lg px-3 font-mono uppercase"
                style={{
                  height: 'var(--ctrl-h)',
                  fontSize: 'var(--text-caption)',
                  background: 'var(--card-well)',
                  border: '1px solid var(--glass-border-strong)',
                  color: 'var(--ink)',
                }}
              />
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
