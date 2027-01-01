import { useEffect, useState } from 'react';
import {
  formatEventChoice,
  getCardSelectScreenTitleZh,
  getCardZh,
  getCharacterMeta,
  getEventZh,
  getNeowOptionZh,
  getPotionZh,
  getRelicZh,
  getRestOptionZh,
} from '../../data/zh/index.ts';
import { resolveBossRelicState } from '../../engine/outcomeAnalyzer.ts';
import type { ChoiceView, StsGameState } from '../../engine/types.ts';
import { useGameStore } from '../../store/gameStore.ts';
import { PotionArt, RelicArt } from '../components/AtlasArt.tsx';
import { CardTile } from '../components/CardTile.tsx';
import { EventArt } from '../components/EventArt.tsx';
import { ChestIcon, CoinIcon, FlameIcon } from '../components/Icons.tsx';
import { ActBackdrop } from '../components/TextureDefs.tsx';

const CARD_GRID_STYLE = {
  gridTemplateColumns: 'repeat(auto-fill, minmax(clamp(118px, 14.5cqw, 162px), 1fr))',
  gap: 'clamp(10px, 1.1cqw, 16px)',
} as const;

export function NonCombatScreen() {
  const state = useGameStore((s) => s.state);
  const stepAction = useGameStore((s) => s.stepAction);
  const startRun = useGameStore((s) => s.startRun);
  const abandonRun = useGameStore((s) => s.abandonRun);
  const setInspectInfo = useGameStore((s) => s.setInspectInfo);

  if (!state) return null;

  let content: React.ReactNode = null;

  if (state.done) {
    const charMeta = getCharacterMeta(state.character);
    content = (
      <div
        className="scroll-y flex flex-1 items-center justify-center"
        style={{ padding: 'clamp(12px, 2cqw, 32px)' }}
      >
        <div
          className="sts-iron-panel-gold my-auto w-full rounded-xl text-center space-y-4"
          style={{
            maxWidth: 'min(92cqw, 620px)',
            padding: 'clamp(18px, 2.4cqw, 34px)',
          }}
        >
          <div
            className="sts-stroke-strong font-serif font-extrabold leading-tight tracking-wider"
            style={{
              fontSize: 'var(--text-display)',
              color: state.won ? '#f7cf73' : '#f36a6a',
            }}
          >
            {state.won ? '凯旋登顶 · 尖塔已征服' : '征程终结 · 倒在尖塔之中'}
          </div>
          <p style={{ fontSize: 'var(--text-body)', color: 'var(--ink-soft)' }}>
            {charMeta.name} · 进阶 A{state.ascension} · 抵达第 {state.floor} 层 · 种子{' '}
            <span className="font-mono selectable-text" style={{ color: 'var(--ink)' }}>
              {state.seedString}
            </span>
          </p>
          <div className="grid grid-cols-3 gap-2.5 py-1">
            {[
              ['最终牌组', state.deck.length],
              ['获得遗物', state.relics.length],
              ['总步数', state.steps],
            ].map(([label, val]) => (
              <div
                key={String(label)}
                className="rounded-lg p-3"
                style={{ background: 'var(--card-well)', border: '1px solid var(--glass-border)' }}
              >
                <div className="tabular-nums font-mono font-extrabold" style={{ fontSize: 'var(--text-heading)', color: 'var(--accent-bright)' }}>
                  {val}
                </div>
                <div style={{ fontSize: 'var(--text-caption)', color: 'var(--ink-soft)' }}>{label}</div>
              </div>
            ))}
          </div>
          <div className="flex flex-wrap items-center justify-center gap-3 pt-1">
            <button
              type="button"
              onClick={() =>
                startRun({
                  character: state.character,
                  ascension: state.ascension,
                  finalAct: state.finalAct,
                })
              }
              className="sts-plaque-btn sts-plaque-gold px-6 py-2.5 cursor-pointer"
              style={{ fontSize: 'var(--text-body)' }}
            >
              同角色再启征程
            </button>
            <button
              type="button"
              onClick={() => abandonRun()}
              className="sts-plaque-btn sts-plaque-teal px-5 py-2.5 cursor-pointer"
              style={{ fontSize: 'var(--text-body)' }}
            >
              返回主菜单
            </button>
          </div>
        </div>
      </div>
    );
  } else {
    switch (state.screen) {
      case 'EVENT_SCREEN':
        content = <EventView state={state} onStep={stepAction} />;
        break;
      case 'REWARDS':
        content = <RewardsView state={state} onStep={stepAction} onInspect={setInspectInfo} />;
        break;
      case 'BOSS_RELIC_REWARDS':
        content = <BossRelicView state={state} onStep={stepAction} />;
        break;
      case 'SHOP_ROOM':
        content = <ShopView state={state} onStep={stepAction} />;
        break;
      case 'REST_ROOM':
        content = <RestView state={state} onStep={stepAction} />;
        break;
      case 'TREASURE_ROOM':
        content = <TreasureView state={state} onStep={stepAction} />;
        break;
      case 'CARD_SELECT':
        content = <DeckCardSelectView state={state} onStep={stepAction} />;
        break;
      default:
        return null;
    }
  }

  return (
    <div className="relative flex flex-1 min-h-0 overflow-hidden">
      <div className="pointer-events-none absolute inset-0 overflow-hidden opacity-60">
        <ActBackdrop act={state.act} />
      </div>
      <div
        className="relative z-10 flex flex-1 min-h-0 overflow-hidden"
        style={{
          paddingLeft: 'var(--safe-left, 0px)',
          paddingRight: 'var(--safe-right, 0px)',
          paddingBottom: 'var(--safe-bottom-slim, 0px)',
        }}
      >
        {content}
      </div>
    </div>
  );
}

/** Authentic Slay the Spire Stone-Framed Event Dialogue Panel */
function EventView({ state, onStep }: { state: StsGameState; onStep: (a: number) => boolean }) {
  const ev = getEventZh(state.curEvent);

  if (state.curEvent === 'Match and Keep') {
    const attempts = typeof state.screenMeta.eventData === 'number' ? state.screenMeta.eventData : 0;
    return (
      <div
        className="flex flex-1 flex-col gap-3 overflow-hidden"
        style={{ padding: 'clamp(10px, 1.8cqw, 26px)' }}
      >
        <div className="flex items-center justify-between gap-3 shrink-0">
          <div className="min-w-0">
            <h2 className="sts-stroke font-serif font-extrabold" style={{ fontSize: 'var(--text-heading)', color: '#f7cf73' }}>
              {ev.title}
            </h2>
            <p className="mt-0.5" style={{ fontSize: 'var(--text-caption)', color: 'var(--ink-soft)' }}>
              {ev.summary}
            </p>
          </div>
          <span
            className="sts-iron-panel-gold tabular-nums rounded-md px-3.5 py-1 font-mono font-bold shrink-0 whitespace-nowrap"
            style={{ fontSize: 'var(--text-caption)', color: '#f7cf73' }}
          >
            剩余翻牌：{attempts}
          </span>
        </div>

        <div className="scroll-y flex-1 min-h-0 flex flex-col justify-center py-1 px-1">
          <div className="grid grid-cols-4 my-auto" style={{ gap: 'clamp(8px, 1.1cqw, 16px)' }}>
            {state.choices.map((ch) => {
              const cardName = ch.card ? getCardZh(ch.card.enumName, ch.card.upgraded).name : '';
              return (
                <button
                  key={ch.actionId}
                  type="button"
                  disabled={!ch.valid}
                  onClick={() => onStep(ch.actionId)}
                  className="pressable sts-iron-panel hover-lift flex flex-col items-center justify-center rounded-lg p-2.5 cursor-pointer disabled:opacity-40"
                  style={{
                    height: 'clamp(64px, 15.5cqh, 128px)',
                    borderColor: ch.isFirstPick ? '#f7cf73' : undefined,
                  }}
                >
                  {ch.card ? (
                    <>
                      <span className="font-serif font-bold text-center leading-snug" style={{ fontSize: 'var(--text-body)', color: 'var(--ink)' }}>
                        {cardName}
                      </span>
                      <span className="mt-1" style={{ fontSize: 'var(--text-micro)', color: ch.faceDown ? 'var(--ink-soft)' : 'var(--buff)' }}>
                        {ch.isFirstPick ? '当前翻开' : ch.faceDown ? '已记住位置' : '已配对获得'}
                      </span>
                    </>
                  ) : (
                    <span className="font-serif font-extrabold" style={{ fontSize: 'var(--text-heading)', color: 'var(--accent-bright)' }}>
                      ?
                    </span>
                  )}
                </button>
              );
            })}
          </div>
        </div>
      </div>
    );
  }

  // Authentic STS Framed Event Box: Top Engraved Title Banner + Left Framed Woodcut Portrait + Right Narrative & Horizontal Choice Slats
  return (
    <div
      className="flex flex-1 items-center justify-center overflow-hidden"
      style={{ padding: 'clamp(10px, 1.8cqw, 28px)' }}
    >
      <div
        className="sts-iron-panel-gold relative flex max-h-[94%] w-full flex-col rounded-lg overflow-visible"
        style={{ maxWidth: 'min(94cqw, 960px)' }}
      >
        {/* Top Overlapping Engraved Title Plaque (Iconic STS Event Header!) */}
        <div
          className="flex items-center justify-between px-4 py-2 shrink-0"
          style={{
            background: 'linear-gradient(180deg, #343b46 0%, #232830 100%)',
            borderBottom: '2px solid var(--sts-iron-border-gold)',
            borderTopLeftRadius: '6px',
            borderTopRightRadius: '6px',
          }}
        >
          <h2
            className="sts-stroke font-serif font-extrabold tracking-wide leading-none"
            style={{ fontSize: 'var(--text-heading)', color: '#f8df96' }}
          >
            {ev.title}
          </h2>
          <span
            className="font-serif font-semibold"
            style={{ fontSize: 'var(--text-micro)', color: '#c4b89c' }}
          >
            {state.curEvent === 'Neow' ? '涅奥的赐福' : '尖塔奇遇'}
          </span>
        </div>

        {/* Two-Column Body: Portrait Left + Story & Choice Slats Right */}
        <div
          className="flex flex-1 min-h-0 flex-col sm:flex-row overflow-hidden"
          style={{
            padding: 'clamp(10px, 1.6cqw, 22px)',
            gap: 'clamp(12px, 1.8cqw, 24px)',
          }}
        >
          {/* Left Woodcut Event Painting Frame */}
          <div
            className="flex flex-col shrink-0 justify-center"
            style={{ width: 'clamp(180px, 31cqw, 300px)', maxWidth: '100%' }}
          >
            <div
              className="rounded-md p-1.5"
              style={{
                background: 'linear-gradient(180deg, #4b3d28, #2b2216)',
                border: '1.5px solid #9e8250',
                boxShadow: '0 6px 18px rgba(0, 0, 0, 0.55)',
              }}
            >
              <EventArt eventKey={state.curEvent} className="w-full" />
            </div>
          </div>

          {/* Right: Story Narrative + Classic Horizontal STS Event Option Slats */}
          <div className="flex flex-1 min-h-0 flex-col justify-between gap-2.5 overflow-hidden">
            <p
              className="leading-relaxed shrink-0"
              style={{ fontSize: 'var(--text-body)', color: 'var(--ink)' }}
            >
              {ev.summary}
            </p>

            <div className="scroll-y flex flex-1 min-h-0 flex-col justify-center gap-2 py-1 pr-1">
              {state.choices.map((ch) => {
                if (ch.kind === 'NEOW_OPTION') {
                  const nz = getNeowOptionZh(ch.bonusId, ch.drawbackId);
                  return (
                    <button
                      key={ch.actionId}
                      type="button"
                      disabled={!ch.valid}
                      onClick={() => onStep(ch.actionId)}
                      className="pressable hover-lift flex items-center justify-between gap-3 rounded-md px-3.5 py-2.5 text-left cursor-pointer disabled:opacity-40"
                      style={{
                        background: 'linear-gradient(180deg, #2d3440 0%, #1e232c 100%)',
                        border: '1.5px solid #758498',
                        boxShadow: '0 3px 10px rgba(0,0,0,0.4), inset 0 1px 0 rgba(255,255,255,0.08)',
                      }}
                    >
                      <div className="min-w-0 leading-snug" style={{ fontSize: 'var(--text-body)' }}>
                        <span className="font-bold" style={{ color: '#78f78e' }}>
                          [{nz.bonus}]
                        </span>
                        {nz.drawback && (
                          <span className="ml-2 font-semibold" style={{ fontSize: 'var(--text-caption)', color: '#ff7d7d' }}>
                            代价：{nz.drawback}
                          </span>
                        )}
                      </div>
                      <span className="shrink-0 font-bold" style={{ fontSize: 'var(--text-caption)', color: '#f7cf73' }}>
                        ▸
                      </span>
                    </button>
                  );
                }

                const opt = formatEventChoice(state, ch.index);
                return (
                  <button
                    key={ch.actionId}
                    type="button"
                    disabled={!ch.valid}
                    onClick={() => onStep(ch.actionId)}
                    className="pressable hover-lift flex items-center justify-between gap-3 rounded-md px-3.5 py-2.5 text-left cursor-pointer disabled:opacity-40"
                    style={{
                      background: 'linear-gradient(180deg, #2d3440 0%, #1e232c 100%)',
                      border: '1.5px solid #758498',
                      boxShadow: '0 3px 10px rgba(0,0,0,0.4), inset 0 1px 0 rgba(255,255,255,0.08)',
                    }}
                  >
                    <div className="min-w-0 leading-snug">
                      <span className="font-bold" style={{ fontSize: 'var(--text-body)', color: '#f7df99' }}>
                        [{opt.title}]
                      </span>
                      {opt.detail && (
                        <span className="ml-2" style={{ fontSize: 'var(--text-caption)', color: '#e3dccb' }}>
                          {opt.detail}
                        </span>
                      )}
                    </div>
                    <span className="shrink-0 font-bold" style={{ fontSize: 'var(--text-caption)', color: '#f7cf73' }}>
                      ▸
                    </span>
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

/** Authentic Slay the Spire Combat Loot Scroll Panel + 3-Card Reward Showcase */
function RewardsView({
  state,
  onStep,
  onInspect,
}: {
  state: StsGameState;
  onStep: (a: number) => boolean;
  onInspect: (info: { title: string; subtitle?: string; body: string }) => void;
}) {
  const skipChoice = state.choices.find((c) => c.kind === 'SKIP');
  const nonCardChoices = state.choices.filter(
    (c) => c.kind !== 'CARD' && c.kind !== 'SINGING_BOWL' && c.kind !== 'SKIP',
  );
  const cardGroups = new Map<number, { cards: ChoiceView[]; bowl?: ChoiceView }>();
  for (const ch of state.choices) {
    if (ch.kind === 'CARD' || ch.kind === 'SINGING_BOWL') {
      const g = ch.rewardGroup ?? 0;
      const entry = cardGroups.get(g) ?? { cards: [] };
      if (ch.kind === 'CARD') entry.cards.push(ch);
      else entry.bowl = ch;
      cardGroups.set(g, entry);
    }
  }
  const hasSapphireKey = Boolean(state.screenMeta.hasSapphireKey);

  return (
    <div
      className="relative flex flex-1 flex-col items-center overflow-hidden"
      style={{ padding: 'clamp(10px, 1.6cqw, 24px)' }}
    >
      {/* Top Golden Ribbon Banner: "战利品!" */}
      <div
        className="sts-plaque-gold relative z-10 mb-2.5 flex items-center justify-center rounded-md px-10 py-1.5 shrink-0"
      >
        <h2
          className="sts-plaque-text font-serif font-extrabold tracking-[0.2em] leading-none"
          style={{ fontSize: 'var(--text-heading)', color: '#fffcf2' }}
        >
          战 利 品 !
        </h2>
      </div>

      {/* Scrollable Loot & Card Selection Content */}
      <div
        className="scroll-y flex-1 min-h-0 w-full space-y-3 py-1 px-1 flex flex-col"
        style={{ maxWidth: 'min(96cqw, 920px)' }}
      >
        {nonCardChoices.length === 0 && cardGroups.size === 0 && (
          <div className="my-auto text-center py-6">
            <div className="sts-stage-text font-serif font-bold" style={{ fontSize: 'var(--text-body)', color: 'var(--ink-soft)' }}>
              本场战利品已全部领取，点击右下角「前进」继续攀塔
            </div>
          </div>
        )}
        {/* Classic STS Loot Bars Stack (Gold, Relics, Potions, Keys) */}
        {nonCardChoices.length > 0 && (
          <div className="sts-iron-panel mx-auto max-w-xl rounded-xl p-3 space-y-2">
            {nonCardChoices.map((ch) => {
              if (ch.kind === 'GOLD') {
                return (
                  <button
                    key={ch.actionId}
                    type="button"
                    disabled={!ch.valid}
                    onClick={() => onStep(ch.actionId)}
                    className="pressable hover-lift flex w-full items-center gap-3 rounded-lg px-3.5 py-2.5 text-left cursor-pointer disabled:opacity-45"
                    style={{
                      background: 'linear-gradient(180deg, #2d3440 0%, #1e232c 100%)',
                      border: '1.5px solid #8a7448',
                    }}
                  >
                    <CoinIcon style={{ width: '24px', height: '24px', color: '#f7cf59', flexShrink: 0 }} />
                    <span className="sts-stroke tabular-nums font-serif font-extrabold" style={{ fontSize: 'var(--text-body)', color: '#f7cf59' }}>
                      {ch.gold} 金币
                    </span>
                  </button>
                );
              }
              if (ch.kind === 'RELIC' && ch.relic) {
                const rz = getRelicZh(ch.relic.enumName, ch.relic.name);
                return (
                  <button
                    key={ch.actionId}
                    type="button"
                    disabled={!ch.valid}
                    onClick={() => onStep(ch.actionId)}
                    className="pressable hover-lift flex w-full items-start gap-3 rounded-lg px-3.5 py-2.5 text-left cursor-pointer disabled:opacity-45"
                    style={{
                      background: 'linear-gradient(180deg, #2d3440 0%, #1e232c 100%)',
                      border: '1.5px solid #b89248',
                    }}
                  >
                    <RelicArt enumName={ch.relic.enumName} accent="#f7cf73" style={{ width: '30px', height: '30px', flexShrink: 0 }} />
                    <div className="min-w-0 flex-1">
                      <div className="font-serif font-extrabold" style={{ fontSize: 'var(--text-body)', color: '#f7cf73' }}>
                        {rz.name}
                      </div>
                      <div className="mt-0.5 leading-snug" style={{ fontSize: 'var(--text-caption)', color: '#d8d0be' }}>
                        {rz.desc}
                      </div>
                      {hasSapphireKey && (
                        <div className="mt-1 font-semibold" style={{ fontSize: 'var(--text-micro)', color: '#ff7d7d' }}>
                          提示：拿取此遗物将放弃蓝宝石钥匙
                        </div>
                      )}
                    </div>
                  </button>
                );
              }
              if (ch.kind === 'POTION' && ch.potion) {
                const pz = getPotionZh(ch.potion.name);
                const isBagFull = !ch.valid;
                return (
                  <button
                    key={ch.actionId}
                    type="button"
                    disabled={!ch.valid}
                    onClick={() => onStep(ch.actionId)}
                    className="pressable hover-lift flex w-full items-start gap-3 rounded-lg px-3.5 py-2.5 text-left cursor-pointer disabled:opacity-70"
                    style={{
                      background: 'linear-gradient(180deg, #2d3440 0%, #1e232c 100%)',
                      border: '1.5px solid #4d8a68',
                    }}
                  >
                    <PotionArt name={ch.potion.name} accent={isBagFull ? '#7e8694' : '#68ec7e'} style={{ width: '28px', height: '28px', flexShrink: 0 }} />
                    <div className="min-w-0 flex-1">
                      <div className="flex items-center justify-between gap-2">
                        <span className="font-serif font-extrabold" style={{ fontSize: 'var(--text-body)', color: '#faf4e6' }}>
                          {pz.name}
                        </span>
                        {isBagFull && (
                          <span className="rounded px-1.5 py-0.5 font-bold" style={{ fontSize: 'var(--text-micro)', background: '#7f1d1d', color: '#fecaca' }}>
                            药水栏已满（可点顶栏药水丢弃）
                          </span>
                        )}
                      </div>
                      <div className="mt-0.5 leading-snug" style={{ fontSize: 'var(--text-caption)', color: '#d8d0be' }}>
                        {pz.desc}
                      </div>
                    </div>
                  </button>
                );
              }
              if (ch.kind === 'KEY') {
                const isEmerald = ch.key === 'EMERALD';
                return (
                  <button
                    key={ch.actionId}
                    type="button"
                    disabled={!ch.valid}
                    onClick={() => onStep(ch.actionId)}
                    onContextMenu={(e) => {
                      e.preventDefault();
                      onInspect({
                        title: isEmerald ? '绿宝石钥匙' : '蓝宝石钥匙',
                        body: '集齐红、绿、蓝三把钥匙可在击败第三幕首领后进入第四幕挑战心脏。',
                      });
                    }}
                    className="pressable hover-lift flex w-full items-center justify-between gap-3 rounded-lg px-3.5 py-2.5 text-left cursor-pointer disabled:opacity-45"
                    style={{
                      background: 'linear-gradient(180deg, #2d3440 0%, #1e232c 100%)',
                      border: `1.5px solid ${isEmerald ? '#22c55e' : '#38bdf8'}`,
                    }}
                  >
                    <div>
                      <div className="font-serif font-extrabold" style={{ fontSize: 'var(--text-body)', color: isEmerald ? '#68f782' : '#7cd8ff' }}>
                        {isEmerald ? '绿宝石钥匙' : '蓝宝石钥匙'}
                      </div>
                      <div className="mt-0.5" style={{ fontSize: 'var(--text-caption)', color: '#d8d0be' }}>
                        {isEmerald ? '通往第四幕心脏的三把钥匙之一' : '拿取钥匙将放弃本宝箱的遗物'}
                      </div>
                    </div>
                  </button>
                );
              }
              return null;
            })}
          </div>
        )}

        {/* Authentic STS Centered 3-Card Reward Row */}
        {Array.from(cardGroups.entries()).map(([groupIdx, group]) => (
          <div key={groupIdx} className="sts-iron-panel rounded-xl p-3.5 space-y-2.5">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <span className="sts-stage-text font-serif font-bold" style={{ fontSize: 'var(--text-body)', color: 'var(--accent)' }}>
                选择一张卡牌加入你的牌组
              </span>
              {group.bowl && (
                <button
                  type="button"
                  disabled={!group.bowl.valid}
                  onClick={() => onStep(group.bowl!.actionId)}
                  className="sts-plaque-btn sts-plaque-teal px-3 py-1 cursor-pointer disabled:opacity-40"
                  style={{ fontSize: 'var(--text-caption)' }}
                >
                  颂钵：最大生命 +2
                </button>
              )}
            </div>
            <div className="flex flex-wrap items-start justify-center gap-[clamp(12px,2cqw,28px)] pt-3 pb-2">
              {group.cards.map((ch) =>
                ch.card ? (
                  <div key={ch.actionId} style={{ width: 'clamp(132px, 16.5cqw, 178px)' }}>
                    <CardTile
                      card={ch.card}
                      disabled={!ch.valid}
                      size="grid"
                      onClick={() => ch.valid && onStep(ch.actionId)}
                    />
                  </div>
                ) : null,
              )}
            </div>
          </div>
        ))}
      </div>

      {/* Bottom-Right Iconic STS Proceed Plaque */}
      {skipChoice && (
        <div className="mt-2 flex w-full justify-end shrink-0 pb-1 pr-1" style={{ maxWidth: 'min(96cqw, 920px)' }}>
          <button
            type="button"
            onClick={() => onStep(skipChoice.actionId)}
            className="sts-plaque-btn sts-plaque-gold px-7 py-2 cursor-pointer whitespace-nowrap"
            style={{ fontSize: 'var(--text-body)' }}
          >
            <span className="sts-plaque-text">
              {nonCardChoices.length === 0 && cardGroups.size === 0 ? '前 进 →' : '跳过并前进 →'}
            </span>
          </button>
        </div>
      )}
    </div>
  );
}

/** Authentic Slay the Spire Boss Relic Chest Screen */
function BossRelicView({ state, onStep }: { state: StsGameState; onStep: (a: number) => boolean }) {
  const { relics, proceedChoice, relicTaken, claimedRelicEnum, nextActLabel } = resolveBossRelicState(state);
  const claimedChoice = claimedRelicEnum
    ? relics.find((c) => c.relic?.enumName === claimedRelicEnum)
    : undefined;
  const claimedName = claimedChoice?.relic
    ? getRelicZh(claimedChoice.relic.enumName, claimedChoice.relic.name).name
    : null;

  return (
    <div
      className="flex flex-1 flex-col items-center justify-between gap-3 overflow-hidden"
      style={{ padding: 'clamp(12px, 2cqw, 28px)' }}
    >
      <div className="text-center shrink-0">
        <div className="sts-plaque-gold inline-block rounded-md px-8 py-1">
          <h2 className="sts-plaque-text font-serif font-extrabold tracking-widest" style={{ fontSize: 'var(--text-heading)', color: '#fffcf2' }}>
            {relicTaken ? `已领取「${claimedName ?? '首领遗物'}」` : '选择一件首领遗物'}
          </h2>
        </div>
        <p className="sts-stroke mt-1.5" style={{ fontSize: 'var(--text-caption)', color: 'var(--ink-soft)' }}>
          {relicTaken
            ? `已收入行囊，点击下方「${nextActLabel}」开启下一幕征程`
            : '从 3 件强大的首领遗物中任选 1 件（留意部分遗物的负面代价）'}
        </p>
      </div>

      <div className="scroll-y flex-1 min-h-0 w-full flex items-center justify-center py-1 px-1">
        <div
          className="grid w-full max-w-[960px] my-auto"
          style={{
            gridTemplateColumns: 'repeat(auto-fit, minmax(clamp(200px, 26cqw, 290px), 1fr))',
            gap: 'clamp(10px, 1.6cqw, 24px)',
          }}
        >
          {relics.map((ch) => {
            if (!ch.relic) return null;
            const rz = getRelicZh(ch.relic.enumName, ch.relic.name);
            const isClaimed = relicTaken && ch.relic.enumName === claimedRelicEnum;
            const isUnselected = relicTaken && !isClaimed;
            return (
              <button
                key={ch.actionId}
                type="button"
                disabled={!ch.valid}
                onClick={() => ch.valid && onStep(ch.actionId)}
                className={`sts-iron-panel-gold flex flex-col items-center justify-between rounded-xl p-4 text-center transition-all ${
                  ch.valid ? 'pressable hover-lift cursor-pointer' : 'cursor-default'
                }`}
                style={{
                  minHeight: 'clamp(146px, 32cqh, 250px)',
                  opacity: isUnselected ? 0.42 : 1,
                  borderColor: isClaimed ? '#68ec7e' : undefined,
                  boxShadow: isClaimed ? '0 0 26px rgba(104, 236, 126, 0.36)' : undefined,
                }}
              >
                <div className="flex flex-col items-center">
                  <div
                    className="flex items-center justify-center rounded-full mb-2.5"
                    style={{
                      width: 'clamp(50px, 7cqh, 68px)',
                      height: 'clamp(50px, 7cqh, 68px)',
                      background: 'radial-gradient(circle, rgba(247, 207, 115, 0.22), rgba(14, 18, 26, 0.85) 75%)',
                      border: `2px solid ${isClaimed ? '#68ec7e' : '#e6b84d'}`,
                    }}
                  >
                    <RelicArt enumName={ch.relic.enumName} accent={isClaimed ? '#68ec7e' : '#f7cf73'} className="w-[82%] h-[82%]" />
                  </div>
                  <div className="sts-stroke font-serif font-extrabold" style={{ fontSize: 'var(--text-heading)', color: isClaimed ? '#78f78e' : '#f7cf73' }}>
                    {rz.name}
                  </div>
                  <p className="mt-2 leading-relaxed" style={{ fontSize: 'var(--text-caption)', color: 'var(--ink)' }}>
                    {rz.desc}
                  </p>
                </div>
                <span className="mt-3 font-serif font-bold" style={{ fontSize: 'var(--text-caption)', color: isClaimed ? '#78f78e' : '#f7cf73' }}>
                  {isClaimed ? '✓ 已领取' : isUnselected ? '未选择' : '拿取此遗物'}
                </span>
              </button>
            );
          })}
        </div>
      </div>

      {proceedChoice && (
        <div className="flex w-full max-w-[960px] justify-end shrink-0">
          <button
            type="button"
            disabled={!proceedChoice.valid}
            onClick={() => onStep(proceedChoice.actionId)}
            className={`sts-plaque-btn px-7 py-2 cursor-pointer whitespace-nowrap ${
              relicTaken ? 'sts-plaque-gold' : 'sts-plaque-teal'
            }`}
            style={{ fontSize: 'var(--text-body)' }}
          >
            <span className="sts-plaque-text">{relicTaken ? `${nextActLabel} →` : '跳过并进入下一幕 →'}</span>
          </button>
        </div>
      )}
    </div>
  );
}

/** Authentic Slay the Spire Merchant's Crimson & Gold Carpet Shop! */
function ShopView({ state, onStep }: { state: StsGameState; onStep: (a: number) => boolean }) {
  const cards = state.choices.filter((c) => c.kind === 'CARD');
  const classCards = cards.filter((c) => c.index < 5);
  const colorlessCards = cards.filter((c) => c.index >= 5);
  const relics = state.choices.filter((c) => c.kind === 'RELIC');
  const potions = state.choices.filter((c) => c.kind === 'POTION');
  const remove = state.choices.find((c) => c.kind === 'CARD_REMOVE');
  const leave = state.choices.find((c) => c.kind === 'SKIP');

  return (
    <div
      className="flex flex-1 flex-col overflow-hidden"
      style={{ padding: 'clamp(8px, 1.3cqw, 20px)' }}
    >
      {/* Ornate Merchant's Crimson Persian Rug Container (Iconic STS Shop!) */}
      <div
        className="relative flex flex-1 min-h-0 flex-col rounded-xl overflow-hidden mx-auto w-full"
        style={{
          maxWidth: 'min(98cqw, 1140px)',
          background: 'var(--sts-rug-bg)',
          border: '3px solid var(--sts-rug-border)',
          boxShadow: '0 16px 40px rgba(0, 0, 0, 0.72), inset 0 0 0 4px rgba(42, 8, 12, 0.8), inset 0 0 0 6px rgba(201, 154, 66, 0.48)',
        }}
      >
        {/* Top Carpet Header: Merchant Title + Gold + Leave Button */}
        <div
          className="flex items-center justify-between gap-3 px-4 py-2 shrink-0"
          style={{
            background: 'rgba(26, 6, 9, 0.56)',
            borderBottom: '1.5px solid rgba(201, 154, 66, 0.42)',
          }}
        >
          <div className="flex items-center gap-3">
            <h2 className="sts-stroke font-serif font-extrabold tracking-wide" style={{ fontSize: 'var(--text-heading)', color: '#fae09e' }}>
              商人商店
            </h2>
            <span className="sts-stroke tabular-nums inline-flex items-center gap-1 font-mono font-extrabold" style={{ fontSize: 'var(--text-body)', color: '#f7cf59' }}>
              <CoinIcon style={{ width: '16px', height: '16px' }} />
              {state.gold}
            </span>
          </div>
          {leave && (
            <button
              type="button"
              onClick={() => onStep(leave.actionId)}
              className="sts-plaque-btn sts-plaque-crimson px-5 py-1.5 cursor-pointer whitespace-nowrap"
              style={{ fontSize: 'var(--text-body)' }}
            >
              <span className="sts-stroke">离开商店 →</span>
            </button>
          )}
        </div>

        {/* Carpet Inventory Layout matching Original STS:
            Row 1: 5 Class Cards
            Row 2: 2 Colorless Cards (Left) | 3 Relics + 3 Potions (Center) | Card Removal Ticket (Right) */}
        <div className="scroll-y flex-1 min-h-0 p-[clamp(10px,1.5cqw,20px)] space-y-4">
          {/* TOP ROW: 5 Class Cards */}
          {classCards.length > 0 && (
            <div className="grid grid-cols-3 sm:grid-cols-5 gap-[clamp(8px,1.2cqw,18px)] pt-2">
              {classCards.map((ch) =>
                ch.card ? (
                  <CardTile
                    key={ch.actionId}
                    card={ch.card}
                    price={ch.price}
                    onSale={Boolean(ch.onSale)}
                    disabled={!ch.valid}
                    size="grid"
                    onClick={() => ch.valid && onStep(ch.actionId)}
                  />
                ) : null,
              )}
            </div>
          )}

          {/* BOTTOM ROW: Colorless Cards | Relics & Potions Shelves | Card Removal Ticket */}
          <div className="grid grid-cols-1 md:grid-cols-12 gap-[clamp(10px,1.4cqw,20px)] items-start pt-1">
            {/* Bottom-Left: 2 Colorless Cards */}
            {colorlessCards.length > 0 && (
              <div className="md:col-span-5 grid grid-cols-2 gap-[clamp(8px,1.2cqw,16px)] pt-1">
                {colorlessCards.map((ch) =>
                  ch.card ? (
                    <CardTile
                      key={ch.actionId}
                      card={ch.card}
                      price={ch.price}
                      onSale={Boolean(ch.onSale)}
                      disabled={!ch.valid}
                      size="grid"
                      onClick={() => ch.valid && onStep(ch.actionId)}
                    />
                  ) : null,
                )}
              </div>
            )}

            {/* Bottom-Center: Relics Shelf + Potions Shelf */}
            <div className="md:col-span-5 flex flex-col gap-3">
              {/* Relics Row */}
              <div
                className="rounded-lg p-2.5 space-y-1.5"
                style={{ background: 'rgba(20, 6, 9, 0.42)', border: '1px solid rgba(201, 154, 66, 0.35)' }}
              >
                <div className="font-serif font-bold" style={{ fontSize: 'var(--text-micro)', color: '#f3d285' }}>
                  遗物货架
                </div>
                <div className="flex flex-col gap-1.5">
                  {relics.map((ch) => {
                    if (!ch.relic) return null;
                    const rz = getRelicZh(ch.relic.enumName, ch.relic.name);
                    return (
                      <button
                        key={ch.actionId}
                        type="button"
                        disabled={!ch.valid}
                        onClick={() => onStep(ch.actionId)}
                        className="pressable hover-lift flex items-start justify-between gap-2 rounded-md p-2 text-left cursor-pointer disabled:opacity-45"
                        style={{ background: 'rgba(30, 14, 18, 0.78)', border: '1px solid rgba(201, 154, 66, 0.38)' }}
                      >
                        <div className="flex items-start gap-2 min-w-0">
                          <RelicArt enumName={ch.relic.enumName} accent="#f7cf73" style={{ width: '26px', height: '26px', flexShrink: 0 }} />
                          <div className="min-w-0">
                            <div className="font-serif font-bold leading-snug" style={{ fontSize: 'var(--text-caption)', color: '#faf4e6' }}>
                              {rz.name}
                            </div>
                            <div className="leading-snug" style={{ fontSize: 'var(--text-micro)', color: '#d4c8b4' }}>
                              {rz.desc}
                            </div>
                          </div>
                        </div>
                        <span className="sts-stroke tabular-nums inline-flex items-center gap-0.5 font-mono font-extrabold shrink-0" style={{ fontSize: 'var(--text-caption)', color: '#f7cf59' }}>
                          <CoinIcon style={{ width: '12px', height: '12px' }} />
                          {ch.price}
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Potions Row */}
              <div
                className="rounded-lg p-2.5 space-y-1.5"
                style={{ background: 'rgba(20, 6, 9, 0.42)', border: '1px solid rgba(201, 154, 66, 0.35)' }}
              >
                <div className="font-serif font-bold" style={{ fontSize: 'var(--text-micro)', color: '#f3d285' }}>
                  药水货架
                </div>
                <div className="flex flex-col gap-1.5">
                  {potions.map((ch) => {
                    if (!ch.potion) return null;
                    const pz = getPotionZh(ch.potion.name);
                    const potionsFull = state.potions.every((p) => !p.empty);
                    return (
                      <button
                        key={ch.actionId}
                        type="button"
                        disabled={!ch.valid}
                        onClick={() => onStep(ch.actionId)}
                        className="pressable hover-lift flex items-start justify-between gap-2 rounded-md p-2 text-left cursor-pointer disabled:opacity-55"
                        style={{ background: 'rgba(30, 14, 18, 0.78)', border: '1px solid rgba(201, 154, 66, 0.38)' }}
                      >
                        <div className="flex items-start gap-2 min-w-0">
                          <PotionArt name={ch.potion.name} accent={!ch.valid && potionsFull ? '#888' : '#68ec7e'} style={{ width: '24px', height: '24px', flexShrink: 0 }} />
                          <div className="min-w-0">
                            <div className="font-serif font-bold leading-snug" style={{ fontSize: 'var(--text-caption)', color: '#faf4e6' }}>
                              {pz.name}
                              {!ch.valid && potionsFull ? '（栏满）' : ''}
                            </div>
                            <div className="leading-snug" style={{ fontSize: 'var(--text-micro)', color: '#d4c8b4' }}>
                              {pz.desc}
                            </div>
                          </div>
                        </div>
                        <span className="sts-stroke tabular-nums inline-flex items-center gap-0.5 font-mono font-extrabold shrink-0" style={{ fontSize: 'var(--text-caption)', color: '#f7cf59' }}>
                          <CoinIcon style={{ width: '12px', height: '12px' }} />
                          {ch.price}
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>

            {/* Bottom-Right: Iconic STS Card Removal Service Ticket */}
            <div className="md:col-span-2 flex flex-col items-center">
              <button
                type="button"
                disabled={!remove || !remove.valid}
                onClick={() => remove && onStep(remove.actionId)}
                className="pressable hover-lift flex w-full flex-col items-center justify-between rounded-lg p-3 text-center cursor-pointer disabled:opacity-45"
                style={{
                  minHeight: 'clamp(142px, 24cqh, 210px)',
                  background: 'linear-gradient(180deg, #e7d8b5 0%, #c9b07f 100%)',
                  border: '2px solid #8a2424',
                  color: '#2b1b12',
                  boxShadow: '0 8px 20px rgba(0,0,0,0.55)',
                }}
              >
                <span className="font-serif font-extrabold tracking-wide" style={{ fontSize: 'var(--text-caption)', color: '#8a1c1c' }}>
                  卡牌移除服务
                </span>
                <svg viewBox="0 0 48 56" className="w-11 h-12 my-1" aria-hidden="true">
                  <rect x="8" y="4" width="32" height="44" rx="4" fill="#3a2a24" stroke="#8a1c1c" strokeWidth="2.2" />
                  <path d="M16 16 L32 36 M32 16 L16 36" stroke="#ef4444" strokeWidth="3.5" strokeLinecap="round" />
                </svg>
                <span className="leading-tight font-semibold" style={{ fontSize: 'var(--text-micro)', color: '#4d3a27' }}>
                  {remove ? '永久移除1张牌' : '已使用'}
                </span>
              </button>
              {remove && (
                <div className="sts-stroke mt-1.5 inline-flex items-center gap-1 font-mono font-extrabold" style={{ fontSize: 'var(--text-body)', color: '#f7cf59' }}>
                  <CoinIcon style={{ width: '14px', height: '14px' }} />
                  {remove.price}
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

/** Authentic Slay the Spire Warm Flickering Campfire Rest Site */
function RestView({ state, onStep }: { state: StsGameState; onStep: (a: number) => boolean }) {
  return (
    <div
      className="relative flex flex-1 flex-col items-center justify-between overflow-hidden"
      style={{ padding: 'clamp(14px, 2.2cqw, 30px)' }}
    >
      {/* Warm Flickering Campfire Glow from Bottom-Center (Pure CSS + SVG, 0KB assets!) */}
      <div
        aria-hidden="true"
        className="sts-campfire-flicker pointer-events-none absolute bottom-[-14%] left-1/2 -translate-x-1/2 rounded-full"
        style={{
          width: 'min(92cqw, 720px)',
          height: '58cqh',
          background:
            'radial-gradient(ellipse at 50% 72%, rgba(251, 146, 60, 0.42) 0%, rgba(234, 88, 12, 0.2) 42%, transparent 74%)',
        }}
      />

      {/* Rising Ember Sparks */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-x-0 bottom-4 flex justify-center gap-12">
        {[
          { dx: '-18px', dur: '3.1s', delay: '0s' },
          { dx: '12px', dur: '2.7s', delay: '0.6s' },
          { dx: '-8px', dur: '3.6s', delay: '1.2s' },
          { dx: '22px', dur: '2.9s', delay: '1.8s' },
          { dx: '-14px', dur: '3.3s', delay: '2.2s' },
        ].map((e, i) => (
          <span
            key={i}
            className="sts-ember inline-block h-1.5 w-1.5 rounded-full"
            style={
              {
                background: '#fde047',
                boxShadow: '0 0 8px #f97316',
                '--ember-dx': e.dx,
                '--ember-dur': e.dur,
                '--ember-delay': e.delay,
              } as React.CSSProperties
            }
          />
        ))}
      </div>

      {/* Top Prompt */}
      <div className="relative z-10 text-center shrink-0">
        <h2
          className="sts-stroke-strong font-serif font-extrabold tracking-wider"
          style={{ fontSize: 'var(--text-display)', color: '#fae09e' }}
        >
          你在营火旁停下了脚步……
        </h2>
        <p className="sts-stroke mt-1" style={{ fontSize: 'var(--text-caption)', color: '#d8cbb4' }}>
          选择一项营火休整行动
        </p>
      </div>

      {/* Authentic STS Circular / Arched Campfire Action Medallions */}
      <div className="scroll-y relative z-10 flex flex-1 min-h-0 w-full items-center justify-center py-2">
        <div className="flex flex-wrap items-center justify-center gap-[clamp(14px,2.6cqw,34px)] max-w-4xl">
          {state.choices.map((ch) => {
            const optKey = ch.restOption ?? 'PROCEED';
            const info = getRestOptionZh(optKey, state.screenMeta);
            const isRest = optKey === 'REST';
            const isSmith = optKey === 'SMITH';
            const isRecall = optKey === 'RECALL';
            const accent = isRest
              ? '#45d17a'
              : isSmith
                ? '#f59e0b'
                : isRecall
                  ? '#ef4444'
                  : '#38bdf8';

            return (
              <button
                key={ch.actionId}
                type="button"
                disabled={!ch.valid}
                onClick={() => onStep(ch.actionId)}
                className="pressable hover-lift group flex flex-col items-center text-center cursor-pointer disabled:opacity-40"
                style={{ width: 'clamp(146px, 21cqw, 210px)' }}
              >
                <div
                  className="flex items-center justify-center rounded-full mb-2.5 transition-transform group-hover:scale-105"
                  style={{
                    width: 'clamp(68px, 11cqh, 96px)',
                    height: 'clamp(68px, 11cqh, 96px)',
                    background: `radial-gradient(circle at 38% 32%, color-mix(in srgb, ${accent} 38%, #2a221c), #161418 82%)`,
                    border: `2.5px solid ${accent}`,
                    boxShadow: `0 8px 24px rgba(0, 0, 0, 0.65), 0 0 22px color-mix(in srgb, ${accent} 38%, transparent)`,
                  }}
                >
                  <CampfireOptionGlyph kind={optKey} color={accent} />
                </div>
                <div
                  className="sts-stroke-strong font-serif font-extrabold"
                  style={{ fontSize: 'var(--text-heading)', color: '#fff8e8' }}
                >
                  {info.title}
                </div>
                <p
                  className="sts-stroke mt-1 leading-snug"
                  style={{ fontSize: 'var(--text-caption)', color: '#d8cbb4' }}
                >
                  {info.detail}
                </p>
              </button>
            );
          })}
        </div>
      </div>

      {/* Campfire Hearth Silhouette at Bottom */}
      <div className="relative z-10 flex items-center justify-center shrink-0 opacity-85">
        <FlameIcon style={{ width: 'clamp(28px, 4.5cqh, 44px)', height: 'clamp(28px, 4.5cqh, 44px)', color: '#f97316', filter: 'drop-shadow(0 0 12px #fb923c)' }} />
      </div>
    </div>
  );
}

function CampfireOptionGlyph({ kind, color }: { kind: string; color: string }) {
  if (kind === 'REST') {
    return (
      <svg viewBox="0 0 36 36" className="w-[54%] h-[54%]" fill="none" stroke={color} strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d="M18 30s-10-6.2-10-13.5A5.5 5.5 0 0 1 18 12a5.5 5.5 0 0 1 10 4.5C28 23.8 18 30 18 30z" fill={color} fillOpacity="0.24" />
      </svg>
    );
  }
  if (kind === 'SMITH') {
    return (
      <svg viewBox="0 0 36 36" className="w-[54%] h-[54%]" fill="none" stroke={color} strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d="M7 16h22l-4 6h-3l2 7H12l2-7h-3z" fill={color} fillOpacity="0.24" />
        <path d="M14 9l8 4M18 7l2 6" />
      </svg>
    );
  }
  if (kind === 'RECALL') {
    return (
      <svg viewBox="0 0 36 36" className="w-[54%] h-[54%]" fill="none" stroke={color} strokeWidth="2.2" strokeLinejoin="round" aria-hidden="true">
        <polygon points="18,4 28,16 18,32 8,16" fill={color} fillOpacity="0.32" />
      </svg>
    );
  }
  return <FlameIcon style={{ width: '50%', height: '50%', color }} />;
}

/** Authentic Slay the Spire Treasure Room */
function TreasureView({ state, onStep }: { state: StsGameState; onStep: (a: number) => boolean }) {
  const openChoice = state.choices.find((c) => c.kind === 'OPEN_CHEST');
  const skipChoice = state.choices.find((c) => c.kind === 'SKIP');
  const sizeZh =
    openChoice?.chest === 'LARGE' ? '大型宝箱' : openChoice?.chest === 'MEDIUM' ? '中型宝箱' : '小型宝箱';

  return (
    <div
      className="flex flex-1 flex-col items-center justify-center overflow-hidden"
      style={{ padding: 'clamp(14px, 2.2cqw, 32px)' }}
    >
      <div className="relative flex flex-col items-center text-center max-w-lg space-y-4">
        {/* Golden light beam behind chest */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-12 left-1/2 -translate-x-1/2 rounded-full"
          style={{
            width: '260px',
            height: '200px',
            background: 'radial-gradient(circle, rgba(247, 207, 115, 0.28) 0%, transparent 72%)',
          }}
        />
        <ChestIcon
          className="sts-idle-breathe relative z-10"
          style={{
            width: 'clamp(68px, 12cqh, 110px)',
            height: 'clamp(68px, 12cqh, 110px)',
            color: '#f7cf59',
            filter: 'drop-shadow(0 12px 22px rgba(0, 0, 0, 0.7))',
          }}
        />
        <div className="relative z-10">
          <h2 className="sts-stroke-strong font-serif font-extrabold" style={{ fontSize: 'var(--text-display)', color: '#fae09e' }}>
            {sizeZh}
          </h2>
          <p className="sts-stroke mt-1.5 leading-relaxed" style={{ fontSize: 'var(--text-body)', color: '#d8cbb4' }}>
            宝箱中藏有遗物与金币{state.finalAct && !state.keys.blue ? '（开启后也可放弃遗物换取蓝宝石钥匙）' : ''}。
          </p>
        </div>
        <div className="relative z-10 flex flex-wrap items-center justify-center gap-3 pt-1">
          {openChoice && (
            <button
              type="button"
              onClick={() => onStep(openChoice.actionId)}
              className="sts-plaque-btn sts-plaque-gold px-8 py-2.5 cursor-pointer"
              style={{ fontSize: 'var(--text-body)' }}
            >
              <span className="sts-plaque-text">打开宝箱</span>
            </button>
          )}
          {skipChoice && (
            <button
              type="button"
              onClick={() => onStep(skipChoice.actionId)}
              className="sts-plaque-btn sts-plaque-teal px-6 py-2.5 cursor-pointer"
              style={{ fontSize: 'var(--text-body)' }}
            >
              <span className="sts-stroke">离开</span>
            </button>
          )}
        </div>
      </div>
    </div>
  );
}

/** Authentic Slay the Spire Deck Card Selection & Smith Upgrade Preview */
function DeckCardSelectView({ state, onStep }: { state: StsGameState; onStep: (a: number) => boolean }) {
  const [pendingUpgrade, setPendingUpgrade] = useState<ChoiceView | null>(null);
  useEffect(() => {
    setPendingUpgrade(null);
  }, [state.steps, state.screen]);
  const selectType = typeof state.screenMeta.selectType === 'string' ? state.screenMeta.selectType : '';
  const total = typeof state.screenMeta.toSelectCount === 'number' ? state.screenMeta.toSelectCount : 1;
  const done = typeof state.screenMeta.haveSelectedCount === 'number' ? state.screenMeta.haveSelectedCount : 0;

  return (
    <div
      className="relative flex flex-1 flex-col gap-3 overflow-hidden"
      style={{ padding: 'clamp(10px, 1.6cqw, 24px)' }}
    >
      <div className="flex items-center justify-between gap-3 shrink-0">
        <div className="min-w-0">
          <h2 className="sts-stroke font-serif font-extrabold" style={{ fontSize: 'var(--text-heading)', color: '#fae09e' }}>
            {getCardSelectScreenTitleZh(selectType)}
          </h2>
          <p className="mt-0.5" style={{ fontSize: 'var(--text-caption)', color: 'var(--ink-soft)' }}>
            {selectType === 'UPGRADE'
              ? '点选卡牌预览升级效果，确认后完成锻造'
              : selectType === 'TRANSFORM'
                ? '点选目标卡牌完成变化'
                : '点选目标卡牌完成操作'}
          </p>
        </div>
        <span
          className="sts-iron-panel-gold tabular-nums rounded-md px-3.5 py-1 font-mono font-bold shrink-0 whitespace-nowrap"
          style={{ fontSize: 'var(--text-caption)', color: '#f7cf73' }}
        >
          已选 {done} / {total}
        </span>
      </div>

      <div className="scroll-y grid content-start flex-1 min-h-0 pt-4 pb-2 px-3" style={CARD_GRID_STYLE}>
        {state.choices.map((ch) =>
          ch.card ? (
            <CardTile
              key={ch.actionId}
              card={ch.card}
              disabled={!ch.valid}
              size="grid"
              onClick={() => {
                if (!ch.valid) return;
                if (selectType === 'UPGRADE' && ch.upgradedCard) {
                  setPendingUpgrade(ch);
                } else {
                  onStep(ch.actionId);
                }
              }}
            />
          ) : null,
        )}
      </div>

      {pendingUpgrade && pendingUpgrade.card && pendingUpgrade.upgradedCard && (
        <div
          onClick={() => setPendingUpgrade(null)}
          className="absolute inset-0 z-40 flex items-center justify-center bg-black/72 p-4"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="sts-iron-panel-gold w-full max-w-lg rounded-xl p-5 space-y-4"
          >
            <div className="flex items-center justify-between gap-2 border-b pb-2" style={{ borderColor: 'var(--glass-border)' }}>
              <h3 className="sts-stroke font-serif font-extrabold" style={{ fontSize: 'var(--text-heading)', color: '#78f78e' }}>
                锻造升级预览
              </h3>
              <button
                type="button"
                onClick={() => setPendingUpgrade(null)}
                className="pressable rounded px-2.5 py-1 font-semibold cursor-pointer"
                style={{ fontSize: 'var(--text-caption)', background: 'var(--card-well)', color: 'var(--ink-soft)' }}
              >
                返回重选
              </button>
            </div>

            <div className="flex items-center justify-center gap-4 sm:gap-6 pt-2 pb-1">
              <div className="flex flex-col items-center gap-1.5" style={{ width: 'clamp(132px, 24cqw, 168px)' }}>
                <span className="font-semibold" style={{ fontSize: 'var(--text-micro)', color: 'var(--ink-soft)' }}>
                  升级前
                </span>
                <CardTile card={pendingUpgrade.card} size="grid" />
              </div>
              <span className="sts-stroke font-mono font-extrabold shrink-0" style={{ fontSize: 'clamp(20px, 2.5cqw, 28px)', color: '#78f78e' }} aria-hidden="true">
                →
              </span>
              <div className="flex flex-col items-center gap-1.5" style={{ width: 'clamp(132px, 24cqw, 168px)' }}>
                <span className="font-bold" style={{ fontSize: 'var(--text-micro)', color: '#78f78e' }}>
                  升级后
                </span>
                <CardTile card={pendingUpgrade.upgradedCard} size="grid" />
              </div>
            </div>

            <div className="flex items-center justify-end gap-3 pt-1">
              <button
                type="button"
                onClick={() => setPendingUpgrade(null)}
                className="sts-plaque-btn sts-plaque-teal px-5 py-1.5 cursor-pointer"
                style={{ fontSize: 'var(--text-body)' }}
              >
                取消
              </button>
              <button
                type="button"
                onClick={() => {
                  const actionId = pendingUpgrade.actionId;
                  setPendingUpgrade(null);
                  onStep(actionId);
                }}
                className="sts-plaque-btn sts-plaque-gold px-6 py-1.5 cursor-pointer"
                style={{ fontSize: 'var(--text-body)' }}
              >
                确认升级
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
