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
import { ChestIcon, CoinIcon, FlameIcon, SparkleIcon } from '../components/Icons.tsx';
import { ActBackdrop } from '../components/TextureDefs.tsx';

const CARD_GRID_STYLE = {
  gridTemplateColumns: 'repeat(auto-fill, minmax(clamp(124px, 14.5cqw, 168px), 1fr))',
  gap: 'clamp(10px, 1cqw, 16px)',
} as const;

export function NonCombatScreen() {
  const state = useGameStore((s) => s.state);
  const stepAction = useGameStore((s) => s.stepAction);
  const startRun = useGameStore((s) => s.startRun);
  const abandonRun = useGameStore((s) => s.abandonRun);
  const setInspectInfo = useGameStore((s) => s.setInspectInfo);

  if (!state) return null;

  let content: React.ReactNode = null;

  // Victory / Defeat Summary Screen
  if (state.done) {
    const charMeta = getCharacterMeta(state.character);
    content = (
      <div
        className="scroll-y flex flex-1 items-center justify-center"
        style={{ padding: 'clamp(12px, 2cqw, 32px)' }}
      >
        <div
          className="glass-panel-strong my-auto w-full rounded-2xl text-center space-y-4"
          style={{
            maxWidth: 'min(92cqw, 640px)',
            padding: 'clamp(18px, 2.4cqw, 34px)',
          }}
        >
          <div
            className="font-serif font-extrabold leading-tight"
            style={{ fontSize: 'var(--text-display)', color: state.won ? 'var(--accent)' : 'var(--hp)' }}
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
            <div className="glass-panel rounded-xl p-3">
              <div
                className="tabular-nums font-mono font-bold"
                style={{ fontSize: 'var(--text-heading)', color: 'var(--ink)' }}
              >
                {state.deck.length}
              </div>
              <div style={{ fontSize: 'var(--text-caption)', color: 'var(--ink-soft)' }}>最终牌组</div>
            </div>
            <div className="glass-panel rounded-xl p-3">
              <div
                className="tabular-nums font-mono font-bold"
                style={{ fontSize: 'var(--text-heading)', color: 'var(--ink)' }}
              >
                {state.relics.length}
              </div>
              <div style={{ fontSize: 'var(--text-caption)', color: 'var(--ink-soft)' }}>获得遗物</div>
            </div>
            <div className="glass-panel rounded-xl p-3">
              <div
                className="tabular-nums font-mono font-bold"
                style={{ fontSize: 'var(--text-heading)', color: 'var(--ink)' }}
              >
                {state.steps}
              </div>
              <div style={{ fontSize: 'var(--text-caption)', color: 'var(--ink-soft)' }}>总决策步数</div>
            </div>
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
              className="pressable rounded-xl px-5 py-2.5 font-bold cursor-pointer"
              style={{
                fontSize: 'var(--text-body)',
                background: 'var(--accent)',
                color: 'var(--accent-ink)',
              }}
            >
              同角色再开一局
            </button>
            <button
              type="button"
              onClick={() => abandonRun()}
              className="pressable glass-panel rounded-xl px-5 py-2.5 font-semibold cursor-pointer"
              style={{ fontSize: 'var(--text-body)', color: 'var(--ink)' }}
            >
              返回大厅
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
      {/* Subtle Act-specific Spire Backdrop */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden opacity-50">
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

function EventView({ state, onStep }: { state: StsGameState; onStep: (a: number) => boolean }) {
  const ev = getEventZh(state.curEvent);

  // Match and Keep 4x3 flip grid
  if (state.curEvent === 'Match and Keep') {
    const attempts = typeof state.screenMeta.eventData === 'number' ? state.screenMeta.eventData : 0;
    return (
      <div
        className="flex flex-1 flex-col gap-3 overflow-hidden"
        style={{ padding: 'clamp(12px, 1.8cqw, 26px)' }}
      >
        <div className="flex items-center justify-between gap-3 shrink-0">
          <div className="min-w-0">
            <h2
              className="font-serif font-bold leading-snug"
              style={{ fontSize: 'var(--text-heading)', color: 'var(--ink)' }}
            >
              {ev.title}
            </h2>
            <p
              className="mt-0.5 leading-snug"
              style={{ fontSize: 'var(--text-caption)', color: 'var(--ink-soft)' }}
            >
              {ev.summary}
            </p>
          </div>
          <span
            className="glass-panel tabular-nums rounded-full px-3.5 py-1.5 font-mono font-bold shrink-0 whitespace-nowrap"
            style={{ fontSize: 'var(--text-caption)', color: 'var(--accent)' }}
          >
            剩余翻牌次数：{attempts}
          </span>
        </div>

        <div className="scroll-y flex-1 min-h-0 flex flex-col justify-center py-1.5 px-1 -mx-1">
          <div
            className="grid grid-cols-4 my-auto"
            style={{ gap: 'clamp(8px, 1cqw, 16px)' }}
          >
            {state.choices.map((ch) => {
              const cardName = ch.card ? getCardZh(ch.card.enumName, ch.card.upgraded).name : '';
              return (
                <button
                  key={ch.actionId}
                  type="button"
                  disabled={!ch.valid}
                  onClick={() => onStep(ch.actionId)}
                  className="pressable glass-panel hover-lift flex flex-col items-center justify-center rounded-xl p-2.5 cursor-pointer disabled:opacity-40"
                  style={{
                    height: 'clamp(68px, 16cqh, 132px)',
                    border: ch.isFirstPick ? '2px solid var(--accent)' : '1px solid var(--glass-border)',
                  }}
                >
                  {ch.card ? (
                    <>
                      <span
                        className="font-bold text-center leading-snug"
                        style={{ fontSize: 'var(--text-body)', color: 'var(--ink)' }}
                      >
                        {cardName}
                      </span>
                      <span
                        className="mt-1"
                        style={{
                          fontSize: 'var(--text-micro)',
                          color: ch.faceDown ? 'var(--ink-soft)' : 'var(--buff)',
                        }}
                      >
                        {ch.isFirstPick ? '当前翻开' : ch.faceDown ? '已记住位置' : '已配对获得'}
                      </span>
                    </>
                  ) : (
                    <span
                      className="font-mono font-bold"
                      style={{ fontSize: 'var(--text-heading)', color: 'var(--ink-muted)' }}
                    >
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

  // Neow or Standard Event — Two-column illustrated woodcut layout on landscape screens
  return (
    <div
      className="flex flex-1 items-center justify-center overflow-hidden"
      style={{ padding: 'clamp(10px, 1.8cqw, 28px)' }}
    >
      <div
        className="glass-panel flex max-h-[92%] w-full flex-col sm:flex-row rounded-2xl overflow-hidden"
        style={{
          maxWidth: 'min(94cqw, 940px)',
          padding: 'clamp(14px, 2cqw, 26px)',
          gap: 'clamp(12px, 1.8cqw, 24px)',
        }}
      >
        {/* Left Column: Woodcut Event Illustration + Title & Narrative */}
        <div
          className="flex flex-col shrink-0 sm:justify-between"
          style={{ width: 'clamp(200px, 31cqw, 300px)', maxWidth: '100%' }}
        >
          <div>
            <EventArt
              eventKey={state.curEvent}
              className="w-full"
            />
            <div className="mt-2.5 flex items-center gap-2">
              <SparkleIcon
                className="shrink-0"
                style={{
                  width: 'clamp(16px, 1.4cqw, 22px)',
                  height: 'clamp(16px, 1.4cqw, 22px)',
                  color: 'var(--accent)',
                }}
              />
              <h2
                className="font-serif font-bold leading-snug"
                style={{ fontSize: 'var(--text-heading)', color: 'var(--ink)' }}
              >
                {ev.title}
              </h2>
            </div>
            <p
              className="mt-1.5 leading-relaxed"
              style={{ fontSize: 'var(--text-caption)', color: 'var(--ink-soft)' }}
            >
              {ev.summary}
            </p>
          </div>
        </div>

        {/* Right Column: Interactive Event Options */}
        <div className="scroll-y flex flex-1 min-h-0 flex-col justify-center gap-2 pt-1.5 pb-2 px-1 -mx-1">
          {state.choices.map((ch) => {
            if (ch.kind === 'NEOW_OPTION') {
              const nz = getNeowOptionZh(ch.bonusId, ch.drawbackId);
              return (
                <button
                  key={ch.actionId}
                  type="button"
                  disabled={!ch.valid}
                  onClick={() => onStep(ch.actionId)}
                  className="pressable glass-panel-strong hover-lift flex items-center justify-between gap-3 rounded-xl px-4 py-3 text-left cursor-pointer disabled:opacity-40"
                >
                  <div className="min-w-0">
                    <div
                      className="font-bold leading-snug"
                      style={{ fontSize: 'var(--text-body)', color: 'var(--buff)' }}
                    >
                      {nz.bonus}
                    </div>
                    {nz.drawback && (
                      <div
                        className="mt-0.5 font-semibold leading-snug"
                        style={{ fontSize: 'var(--text-caption)', color: 'var(--debuff)' }}
                      >
                        代价：{nz.drawback}
                      </div>
                    )}
                  </div>
                  <span
                    className="shrink-0 font-semibold whitespace-nowrap"
                    style={{ fontSize: 'var(--text-caption)', color: 'var(--accent)' }}
                  >
                    选择 →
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
                className="pressable glass-panel-strong hover-lift flex items-center justify-between gap-3 rounded-xl px-4 py-3 text-left cursor-pointer disabled:opacity-40"
              >
                <div className="min-w-0">
                  <div
                    className="font-bold leading-snug"
                    style={{ fontSize: 'var(--text-body)', color: 'var(--ink)' }}
                  >
                    {opt.title}
                  </div>
                  {opt.detail && (
                    <div
                      className="mt-0.5 leading-snug"
                      style={{ fontSize: 'var(--text-caption)', color: 'var(--ink-soft)' }}
                    >
                      {opt.detail}
                    </div>
                  )}
                </div>
                <span
                  className="shrink-0 font-semibold whitespace-nowrap"
                  style={{ fontSize: 'var(--text-caption)', color: 'var(--accent)' }}
                >
                  选择 →
                </span>
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
}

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
  // Group card rewards by rewardGroup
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
      className="flex flex-1 flex-col gap-3 overflow-hidden"
      style={{ padding: 'clamp(12px, 1.8cqw, 26px)' }}
    >
      <div className="flex items-center justify-between gap-3 shrink-0">
        <div className="min-w-0">
          <h2
            className="font-serif font-bold leading-snug"
            style={{ fontSize: 'var(--text-heading)', color: 'var(--ink)' }}
          >
            战利品奖励
          </h2>
          <p
            className="mt-0.5 leading-snug"
            style={{ fontSize: 'var(--text-caption)', color: 'var(--ink-soft)' }}
          >
            点击领取金币、遗物、药水或挑选卡牌加入牌组（每个选牌组最多任选 1 张）
          </p>
        </div>
        {skipChoice && (
          <button
            type="button"
            onClick={() => onStep(skipChoice.actionId)}
            className="pressable inline-flex items-center justify-center rounded-xl px-4 font-bold cursor-pointer shrink-0 whitespace-nowrap"
            style={{
              minHeight: 'var(--ctrl-h)',
              paddingTop: '6px',
              paddingBottom: '6px',
              fontSize: 'var(--text-body)',
              background: 'var(--accent)',
              color: 'var(--accent-ink)',
            }}
          >
            {nonCardChoices.length === 0 && cardGroups.size === 0 ? '继续前进 →' : '跳过剩余奖励 →'}
          </button>
        )}
      </div>

      <div className="scroll-y flex-1 min-h-0 space-y-3.5 pt-1.5 pb-2 px-1 -mx-1">
        {/* Gold / Relics / Potions / Keys Row */}
        {nonCardChoices.length > 0 && (
          <div
            className="grid"
            style={{
              gridTemplateColumns: 'repeat(auto-fill, minmax(clamp(200px, 28cqw, 300px), 1fr))',
              gap: 'clamp(8px, 1cqw, 14px)',
            }}
          >
            {nonCardChoices.map((ch) => {
              if (ch.kind === 'GOLD') {
                return (
                  <button
                    key={ch.actionId}
                    type="button"
                    disabled={!ch.valid}
                    onClick={() => onStep(ch.actionId)}
                    className="pressable glass-panel-strong hover-lift flex items-center gap-3 rounded-xl p-3.5 text-left cursor-pointer disabled:opacity-45"
                  >
                    <CoinIcon
                      className="shrink-0"
                      style={{
                        width: 'clamp(22px, 2cqw, 28px)',
                        height: 'clamp(22px, 2cqw, 28px)',
                        color: 'var(--gold)',
                      }}
                    />
                    <div>
                      <div
                        className="tabular-nums font-bold font-mono"
                        style={{ fontSize: 'var(--text-body)', color: 'var(--gold)' }}
                      >
                        +{ch.gold} 金币
                      </div>
                      <div style={{ fontSize: 'var(--text-caption)', color: 'var(--ink-soft)' }}>点击拾取</div>
                    </div>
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
                    className="pressable glass-panel-strong hover-lift flex items-start gap-3 rounded-xl p-3.5 text-left cursor-pointer disabled:opacity-45"
                  >
                    <RelicArt
                      enumName={ch.relic.enumName}
                      accent="var(--accent)"
                      className="shrink-0 mt-0.5"
                      style={{ width: 'clamp(28px, 2.6cqw, 36px)', height: 'clamp(28px, 2.6cqw, 36px)' }}
                    />
                    <div className="min-w-0 flex-1">
                      <div className="font-bold" style={{ fontSize: 'var(--text-body)', color: 'var(--accent)' }}>
                        遗物：{rz.name}
                      </div>
                      <div
                        className="mt-1 leading-snug"
                        style={{ fontSize: 'var(--text-caption)', color: 'var(--ink-soft)' }}
                      >
                        {rz.desc}
                      </div>
                      {hasSapphireKey && (
                        <div
                          className="mt-1.5 font-semibold"
                          style={{ fontSize: 'var(--text-micro)', color: 'var(--debuff)' }}
                        >
                          注意：拿取此遗物将放弃蓝宝石钥匙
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
                    className="pressable glass-panel-strong hover-lift flex items-start gap-2.5 rounded-xl p-3.5 text-left cursor-pointer disabled:opacity-75"
                  >
                    <PotionArt
                      name={ch.potion.name}
                      accent={isBagFull ? 'var(--ink-muted)' : 'var(--buff)'}
                      className="shrink-0 mt-0.5"
                      style={{
                        width: 'clamp(28px, 2.5cqw, 34px)',
                        height: 'clamp(28px, 2.5cqw, 34px)',
                      }}
                    />
                    <div className="min-w-0 flex-1">
                      <div className="flex items-center justify-between gap-2">
                        <span className="font-bold" style={{ fontSize: 'var(--text-body)', color: 'var(--ink)' }}>
                          药水：{pz.name}
                        </span>
                        {isBagFull && (
                          <span
                            className="rounded-full px-2 py-0.5 font-semibold shrink-0"
                            style={{
                              fontSize: 'var(--text-micro)',
                              background: 'var(--hp-soft)',
                              color: 'var(--hp)',
                              border: '1px solid var(--hp)',
                            }}
                          >
                            药水栏已满
                          </span>
                        )}
                      </div>
                      <div
                        className="mt-1 leading-snug"
                        style={{ fontSize: 'var(--text-caption)', color: 'var(--ink-soft)' }}
                      >
                        {pz.desc}
                      </div>
                      {isBagFull && (
                        <div
                          className="mt-1.5 font-medium leading-snug"
                          style={{ fontSize: 'var(--text-micro)', color: 'var(--accent-bright)' }}
                        >
                          提示：可先点顶部「行囊」查看并丢弃旧药水，再回来拾取这瓶药水
                        </div>
                      )}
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
                    className="pressable glass-panel-strong hover-lift flex flex-col justify-center rounded-xl p-3.5 text-left cursor-pointer disabled:opacity-45"
                    style={{ borderColor: isEmerald ? '#22c55e' : '#38bdf8' }}
                  >
                    <div
                      className="font-bold"
                      style={{ fontSize: 'var(--text-body)', color: isEmerald ? '#22c55e' : '#38bdf8' }}
                    >
                      {isEmerald ? '绿宝石钥匙' : '蓝宝石钥匙'}
                    </div>
                    <div
                      className="mt-0.5 leading-snug"
                      style={{ fontSize: 'var(--text-caption)', color: 'var(--ink-soft)' }}
                    >
                      {isEmerald ? '通往第四幕心脏的三把钥匙之一' : '拿取钥匙将放弃本宝箱的遗物'}
                    </div>
                  </button>
                );
              }
              return null;
            })}
          </div>
        )}

        {/* Card Reward Groups */}
        {Array.from(cardGroups.entries()).map(([groupIdx, group]) => (
          <div key={groupIdx} className="glass-panel rounded-2xl p-3.5 space-y-2.5">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <span className="font-bold" style={{ fontSize: 'var(--text-body)', color: 'var(--ink)' }}>
                卡牌奖励 #{groupIdx + 1}（任选 1 张加入牌组）
              </span>
              {group.bowl && (
                <button
                  type="button"
                  disabled={!group.bowl.valid}
                  onClick={() => onStep(group.bowl!.actionId)}
                  className="pressable rounded-lg px-3 py-1.5 font-bold cursor-pointer disabled:opacity-40"
                  style={{
                    fontSize: 'var(--text-caption)',
                    background: 'var(--heal)',
                    color: '#ffffff',
                  }}
                >
                  颂钵：放弃选牌，最大生命 +2
                </button>
              )}
            </div>
            <div className="grid pt-3.5 pb-2 px-2.5" style={CARD_GRID_STYLE}>
              {group.cards.map((ch) =>
                ch.card ? (
                  <CardTile
                    key={ch.actionId}
                    card={ch.card}
                    disabled={!ch.valid}
                    size="grid"
                    onClick={() => ch.valid && onStep(ch.actionId)}
                  />
                ) : null,
              )}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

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
      className="flex flex-1 flex-col gap-3 sm:gap-4 overflow-hidden"
      style={{ padding: 'clamp(14px, 2cqw, 30px)' }}
    >
      <div className="flex items-center justify-between gap-3 shrink-0">
        <div className="min-w-0">
          <div className="flex flex-wrap items-center gap-2">
            <h2
              className="font-serif font-bold leading-snug"
              style={{ fontSize: 'var(--text-heading)', color: 'var(--ink)' }}
            >
              {relicTaken ? '首领遗物已领取' : '首领遗物宝箱'}
            </h2>
            {relicTaken && (
              <span
                className="inline-flex items-center gap-1 rounded-full px-2.5 py-0.5 font-semibold"
                style={{
                  fontSize: 'var(--text-micro)',
                  background: 'color-mix(in srgb, var(--buff) 16%, transparent)',
                  color: 'var(--buff)',
                  border: '1px solid color-mix(in srgb, var(--buff) 55%, transparent)',
                }}
              >
                ✓ {claimedName ? `已获得「${claimedName}」` : '已收入行囊'}
              </span>
            )}
          </div>
          <p
            className="mt-0.5 leading-snug"
            style={{ fontSize: 'var(--text-caption)', color: 'var(--ink-soft)' }}
          >
            {relicTaken
              ? `已将${claimedName ? `「${claimedName}」` : '所选首领遗物'}收入行囊，可先整理药水，准备就绪后点击「${nextActLabel}」`
              : '从以下 3 件强力首领遗物中任选 1 件（留意部分遗物的负面代价），然后进入下一幕'}
          </p>
        </div>
        {proceedChoice && (
          <button
            type="button"
            disabled={!proceedChoice.valid}
            onClick={() => onStep(proceedChoice.actionId)}
            className={
              relicTaken
                ? 'pressable inline-flex items-center justify-center rounded-xl px-4 sm:px-5 font-bold cursor-pointer shrink-0 whitespace-nowrap'
                : 'pressable glass-panel rounded-xl px-4 py-2 font-semibold cursor-pointer shrink-0 whitespace-nowrap'
            }
            style={
              relicTaken
                ? {
                    minHeight: 'var(--ctrl-h)',
                    paddingTop: '6px',
                    paddingBottom: '6px',
                    fontSize: 'var(--text-body)',
                    background: 'var(--accent)',
                    color: 'var(--accent-ink)',
                    boxShadow: '0 6px 20px color-mix(in srgb, var(--accent) 34%, transparent)',
                  }
                : { fontSize: 'var(--text-caption)', color: 'var(--ink)' }
            }
          >
            {relicTaken ? `${nextActLabel} →` : '跳过并进入下一幕 →'}
          </button>
        )}
      </div>

      <div className="scroll-y flex-1 min-h-0 flex flex-col py-1.5 px-1 -mx-1">
        <div className="my-auto flex flex-col gap-4">
          <div
            className="grid"
            style={{
              gridTemplateColumns: 'repeat(auto-fit, minmax(clamp(210px, 26cqw, 320px), 1fr))',
              gap: 'clamp(10px, 1.4cqw, 20px)',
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
                  className={`glass-panel-strong flex flex-col justify-between rounded-2xl p-4 sm:p-5 text-left transition-all ${
                    ch.valid ? 'pressable hover-lift cursor-pointer' : 'cursor-default'
                  }`}
                  style={{
                    minHeight: 'clamp(138px, 30cqh, 268px)',
                    opacity: isUnselected ? 0.45 : 1,
                    border: isClaimed
                      ? '2px solid var(--buff)'
                      : '1px solid var(--glass-border)',
                    borderTop: isClaimed
                      ? '4px solid var(--buff)'
                      : isUnselected
                        ? '4px solid var(--glass-border)'
                        : '4px solid var(--accent)',
                    boxShadow: isClaimed
                      ? '0 0 0 1px color-mix(in srgb, var(--buff) 22%, transparent), 0 14px 30px -10px color-mix(in srgb, var(--buff) 36%, transparent)'
                      : undefined,
                  }}
                >
                  <div>
                    <div className="flex items-center justify-between gap-2.5">
                      <div className="flex items-center gap-2.5 min-w-0">
                        <div
                          className="flex items-center justify-center rounded-xl shrink-0"
                          style={{
                            width: 'clamp(38px, 3.6cqw, 52px)',
                            height: 'clamp(38px, 3.6cqw, 52px)',
                            background: 'var(--card-well)',
                            border: `1px solid ${isClaimed ? 'var(--buff)' : 'var(--glass-border)'}`,
                            padding: '4px',
                          }}
                        >
                          <RelicArt
                            enumName={ch.relic.enumName}
                            accent={isClaimed ? 'var(--buff)' : 'var(--accent)'}
                            className="w-full h-full"
                          />
                        </div>
                        <div
                          className="font-serif font-bold leading-snug"
                          style={{
                            fontSize: 'var(--text-heading)',
                            color: isClaimed ? 'var(--buff)' : isUnselected ? 'var(--ink-soft)' : 'var(--accent)',
                          }}
                        >
                          {rz.name}
                        </div>
                      </div>
                      {isClaimed && (
                        <span
                          className="rounded-full px-2.5 py-0.5 font-bold shrink-0 whitespace-nowrap"
                          style={{
                            fontSize: 'var(--text-micro)',
                            background: 'var(--buff)',
                            color: '#ffffff',
                          }}
                        >
                          ✓ 已领取
                        </span>
                      )}
                    </div>
                    <p
                      className="mt-2.5 leading-relaxed"
                      style={{
                        fontSize: 'var(--text-body)',
                        color: isClaimed ? 'var(--ink)' : 'var(--ink-soft)',
                      }}
                    >
                      {rz.desc}
                    </p>
                  </div>
                  <div
                    className="mt-3 font-bold"
                    style={{
                      fontSize: 'var(--text-caption)',
                      color: isClaimed
                        ? 'var(--buff)'
                        : isUnselected
                          ? 'var(--ink-muted)'
                          : 'var(--accent)',
                    }}
                  >
                    {isClaimed ? '✓ 已收入行囊' : isUnselected ? '未选择' : '选择此遗物 →'}
                  </div>
                </button>
              );
            })}
          </div>

          {relicTaken && proceedChoice?.valid && (
            <div className="flex justify-center shrink-0 pt-1 pb-1">
              <button
                type="button"
                onClick={() => onStep(proceedChoice.actionId)}
                className="pressable inline-flex items-center justify-center gap-2 rounded-2xl px-7 sm:px-9 font-bold cursor-pointer"
                style={{
                  minHeight: 'clamp(42px, 5.4cqh, 52px)',
                  fontSize: 'var(--text-body)',
                  background: 'var(--accent)',
                  color: 'var(--accent-ink)',
                  boxShadow: '0 8px 24px color-mix(in srgb, var(--accent) 38%, transparent)',
                }}
              >
                <span>{nextActLabel}</span>
                <span aria-hidden="true">→</span>
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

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
      className="flex flex-1 flex-col gap-3 overflow-hidden"
      style={{ padding: 'clamp(10px, 1.5cqw, 22px)' }}
    >
      <div className="flex items-center justify-between gap-3 shrink-0">
        <div className="flex items-baseline gap-3">
          <h2
            className="font-serif font-bold leading-snug"
            style={{ fontSize: 'var(--text-heading)', color: 'var(--ink)' }}
          >
            商人商店
          </h2>
          <span
            className="tabular-nums inline-flex items-center gap-1 font-mono font-bold"
            style={{ fontSize: 'var(--text-body)', color: 'var(--gold)' }}
          >
            <CoinIcon style={{ width: '15px', height: '15px' }} />
            {state.gold}
          </span>
        </div>
        {leave && (
          <button
            type="button"
            onClick={() => onStep(leave.actionId)}
            className="pressable inline-flex items-center justify-center rounded-xl px-4 font-bold cursor-pointer shrink-0 whitespace-nowrap"
            style={{
              minHeight: 'var(--ctrl-h)',
              paddingTop: '6px',
              paddingBottom: '6px',
              fontSize: 'var(--text-body)',
              background: 'var(--accent)',
              color: 'var(--accent-ink)',
            }}
          >
            离开商店 →
          </button>
        )}
      </div>

      <div className="scroll-y flex-1 min-h-0 space-y-3.5 pt-1.5 pb-2 px-1 -mx-1">
        {/* Class Cards Shelf (Top Row in original STS, 1 card 50% off) */}
        {classCards.length > 0 && (
          <div className="space-y-1.5">
            <div className="px-1 font-semibold" style={{ fontSize: 'var(--text-caption)', color: 'var(--ink-soft)' }}>
              职业卡牌
            </div>
            <div className="grid pt-3.5 pb-2 px-2.5" style={CARD_GRID_STYLE}>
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
          </div>
        )}

        {/* Colorless Cards Shelf (Bottom Row in original STS) */}
        {colorlessCards.length > 0 && (
          <div className="space-y-1.5">
            <div className="px-1 font-semibold" style={{ fontSize: 'var(--text-caption)', color: 'var(--ink-soft)' }}>
              无色卡牌
            </div>
            <div className="grid pt-3.5 pb-2 px-2.5" style={CARD_GRID_STYLE}>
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
          </div>
        )}

        {/* Bottom Shelf: Relics + Potions + Card Removal */}
        <div
          className="grid"
          style={{
            gridTemplateColumns: 'repeat(auto-fit, minmax(clamp(210px, 27cqw, 340px), 1fr))',
            gap: 'clamp(10px, 1cqw, 16px)',
          }}
        >
          <div className="glass-panel rounded-2xl p-3 space-y-2">
            <div
              className="font-semibold"
              style={{ fontSize: 'var(--text-caption)', color: 'var(--ink-soft)' }}
            >
              遗物货架
            </div>
            <div className="flex flex-col gap-2">
              {relics.map((ch) => {
                if (!ch.relic) return null;
                const rz = getRelicZh(ch.relic.enumName, ch.relic.name);
                return (
                  <button
                    key={ch.actionId}
                    type="button"
                    disabled={!ch.valid}
                    onClick={() => onStep(ch.actionId)}
                    className="pressable glass-panel-strong hover-lift flex items-start justify-between gap-2.5 rounded-xl p-2.5 text-left cursor-pointer disabled:opacity-45"
                  >
                    <div className="flex items-start gap-2.5 min-w-0">
                      <RelicArt
                        enumName={ch.relic.enumName}
                        accent="var(--accent)"
                        style={{ width: '30px', height: '30px', flexShrink: 0, marginTop: '1px' }}
                      />
                      <div className="min-w-0">
                        <div
                          className="font-bold leading-snug"
                          style={{ fontSize: 'var(--text-body)', color: 'var(--ink)' }}
                        >
                          {rz.name}
                        </div>
                        <div
                          className="mt-0.5 leading-snug"
                          style={{ fontSize: 'var(--text-micro)', color: 'var(--ink-soft)' }}
                        >
                          {rz.desc}
                        </div>
                      </div>
                    </div>
                    <span
                      className="tabular-nums inline-flex items-center gap-0.5 font-mono font-bold shrink-0"
                      style={{ fontSize: 'var(--text-caption)', color: 'var(--gold)' }}
                    >
                      <CoinIcon style={{ width: '13px', height: '13px' }} />
                      {ch.price}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          <div className="glass-panel rounded-2xl p-3 space-y-2">
            <div
              className="font-semibold"
              style={{ fontSize: 'var(--text-caption)', color: 'var(--ink-soft)' }}
            >
              药水货架
            </div>
            <div className="flex flex-col gap-2">
              {potions.map((ch) => {
                if (!ch.potion) return null;
                const pz = getPotionZh(ch.potion.name);
                const potionsFull = state.potions.every((p) => !p.empty);
                const cantAfford = (ch.price ?? 0) > state.gold;
                return (
                  <button
                    key={ch.actionId}
                    type="button"
                    disabled={!ch.valid}
                    onClick={() => onStep(ch.actionId)}
                    className="pressable glass-panel-strong hover-lift flex items-start justify-between gap-2.5 rounded-xl p-2.5 text-left cursor-pointer disabled:opacity-65"
                  >
                    <div className="flex items-start gap-2.5 min-w-0">
                      <PotionArt
                        name={ch.potion.name}
                        accent={!ch.valid && potionsFull ? 'var(--ink-muted)' : 'var(--buff)'}
                        style={{ width: '28px', height: '28px', flexShrink: 0, marginTop: '1px' }}
                      />
                      <div className="min-w-0">
                        <div className="flex items-center gap-1.5 flex-wrap">
                          <span
                            className="font-bold leading-snug"
                            style={{ fontSize: 'var(--text-body)', color: 'var(--ink)' }}
                          >
                            {pz.name}
                          </span>
                          {!ch.valid && potionsFull && (
                            <span
                              className="rounded px-1.5 py-0.2 font-semibold"
                              style={{ fontSize: 'var(--text-micro)', background: 'var(--hp-soft)', color: 'var(--hp)' }}
                            >
                              药水栏满
                            </span>
                          )}
                          {!ch.valid && !potionsFull && cantAfford && (
                            <span
                              className="rounded px-1.5 py-0.2 font-semibold"
                              style={{ fontSize: 'var(--text-micro)', background: 'var(--card-well)', color: 'var(--ink-muted)' }}
                            >
                              金币不足
                            </span>
                          )}
                        </div>
                        <div
                          className="mt-0.5 leading-snug"
                          style={{ fontSize: 'var(--text-micro)', color: 'var(--ink-soft)' }}
                        >
                          {pz.desc}
                        </div>
                      </div>
                    </div>
                    <span
                      className="tabular-nums inline-flex items-center gap-0.5 font-mono font-bold shrink-0"
                      style={{ fontSize: 'var(--text-caption)', color: 'var(--gold)' }}
                    >
                      <CoinIcon style={{ width: '13px', height: '13px' }} />
                      {ch.price}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          <div className="glass-panel rounded-2xl p-3 flex flex-col justify-between gap-3">
            <div>
              <div
                className="font-semibold"
                style={{ fontSize: 'var(--text-caption)', color: 'var(--ink-soft)' }}
              >
                卡牌移除服务
              </div>
              <p
                className="mt-1.5 leading-relaxed"
                style={{ fontSize: 'var(--text-caption)', color: 'var(--ink-soft)' }}
              >
                从牌组中永久移除 1 张卡牌以精简牌库（每次商店限用 1 次，价格递增）。
              </p>
            </div>
            {remove ? (
              <button
                type="button"
                disabled={!remove.valid}
                onClick={() => onStep(remove.actionId)}
                className="pressable inline-flex items-center justify-center gap-1.5 rounded-xl py-2.5 px-3 font-bold cursor-pointer disabled:opacity-40"
                style={{
                  fontSize: 'var(--text-body)',
                  background: 'var(--debuff)',
                  color: '#ffffff',
                }}
              >
                <span>移除 1 张牌</span>
                <span className="tabular-nums inline-flex items-center gap-0.5 rounded-full px-2 py-0.5 font-mono" style={{ background: 'rgba(0,0,0,0.22)', color: '#fde047' }}>
                  <CoinIcon style={{ width: '13px', height: '13px' }} />
                  {remove.price}
                </span>
              </button>
            ) : (
              <div
                className="text-center font-semibold py-2"
                style={{ fontSize: 'var(--text-caption)', color: 'var(--ink-muted)' }}
              >
                本商店已使用
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

function RestView({ state, onStep }: { state: StsGameState; onStep: (a: number) => boolean }) {
  return (
    <div
      className="scroll-y flex flex-1 flex-col items-center"
      style={{ padding: 'clamp(14px, 2.2cqw, 32px)' }}
    >
      <div
        className="my-auto w-full space-y-4"
        style={{ maxWidth: 'min(92cqw, 820px)' }}
      >
        <div className="text-center">
          <div className="inline-flex items-center gap-2">
            <FlameIcon
              style={{
                width: 'clamp(22px, 2.2cqw, 32px)',
                height: 'clamp(22px, 2.2cqw, 32px)',
                color: '#f97316',
              }}
            />
            <h2
              className="font-serif font-bold leading-tight"
              style={{ fontSize: 'var(--text-display)', color: 'var(--ink)' }}
            >
              营火休整处
            </h2>
          </div>
          <p
            className="mt-1"
            style={{ fontSize: 'var(--text-body)', color: 'var(--ink-soft)' }}
          >
            在温暖的篝火旁休整状态或强化你的牌组
          </p>
        </div>

        <div
          className="grid"
          style={{
            gridTemplateColumns: 'repeat(auto-fit, minmax(clamp(190px, 24cqw, 260px), 1fr))',
            gap: 'clamp(10px, 1.2cqw, 18px)',
          }}
        >
          {state.choices.map((ch) => {
            const info = getRestOptionZh(ch.restOption ?? 'PROCEED', state.screenMeta);
            return (
              <button
                key={ch.actionId}
                type="button"
                disabled={!ch.valid}
                onClick={() => onStep(ch.actionId)}
                className="pressable glass-panel-strong hover-lift flex flex-col justify-between rounded-2xl p-4 text-left cursor-pointer disabled:opacity-40"
                style={{ minHeight: 'clamp(112px, 20cqh, 190px)' }}
              >
                <div>
                  <div
                    className="font-serif font-bold leading-snug"
                    style={{ fontSize: 'var(--text-heading)', color: 'var(--accent)' }}
                  >
                    {info.title}
                  </div>
                  <p
                    className="mt-1.5 leading-relaxed"
                    style={{ fontSize: 'var(--text-caption)', color: 'var(--ink-soft)' }}
                  >
                    {info.detail}
                  </p>
                </div>
                <span
                  className="mt-3 font-semibold"
                  style={{ fontSize: 'var(--text-caption)', color: 'var(--accent)' }}
                >
                  执行 →
                </span>
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
}

function TreasureView({ state, onStep }: { state: StsGameState; onStep: (a: number) => boolean }) {
  const openChoice = state.choices.find((c) => c.kind === 'OPEN_CHEST');
  const skipChoice = state.choices.find((c) => c.kind === 'SKIP');
  const sizeZh =
    openChoice?.chest === 'LARGE' ? '大型宝箱' : openChoice?.chest === 'MEDIUM' ? '中型宝箱' : '小型宝箱';

  return (
    <div
      className="scroll-y flex flex-1 items-center justify-center"
      style={{ padding: 'clamp(14px, 2.2cqw, 32px)' }}
    >
      <div
        className="glass-panel-strong my-auto w-full rounded-2xl text-center space-y-4"
        style={{
          maxWidth: 'min(90cqw, 520px)',
          padding: 'clamp(18px, 2.4cqw, 34px)',
        }}
      >
        <ChestIcon
          className="mx-auto"
          style={{
            width: 'clamp(42px, 5cqw, 64px)',
            height: 'clamp(42px, 5cqw, 64px)',
            color: 'var(--gold)',
          }}
        />
        <div>
          <h2
            className="font-serif font-bold leading-tight"
            style={{ fontSize: 'var(--text-display)', color: 'var(--ink)' }}
          >
            {sizeZh}
          </h2>
          <p
            className="mt-1.5 leading-relaxed"
            style={{ fontSize: 'var(--text-body)', color: 'var(--ink-soft)' }}
          >
            宝箱中藏有遗物与金币{state.finalAct && !state.keys.blue ? '（开启后也可选择放弃遗物换取蓝宝石钥匙）' : ''}。
          </p>
        </div>
        <div className="flex flex-wrap items-center justify-center gap-3 pt-1">
          {openChoice && (
            <button
              type="button"
              onClick={() => onStep(openChoice.actionId)}
              className="pressable rounded-xl px-6 py-2.5 font-bold cursor-pointer"
              style={{
                fontSize: 'var(--text-body)',
                background: 'var(--accent)',
                color: 'var(--accent-ink)',
              }}
            >
              打开宝箱
            </button>
          )}
          {skipChoice && (
            <button
              type="button"
              onClick={() => onStep(skipChoice.actionId)}
              className="pressable glass-panel rounded-xl px-5 py-2.5 font-semibold cursor-pointer"
              style={{ fontSize: 'var(--text-body)', color: 'var(--ink)' }}
            >
              直接离开
            </button>
          )}
        </div>
      </div>
    </div>
  );
}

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
      style={{ padding: 'clamp(12px, 1.6cqw, 24px)' }}
    >
      <div className="flex items-center justify-between gap-3 shrink-0">
        <div className="min-w-0">
          <h2
            className="font-serif font-bold leading-snug"
            style={{ fontSize: 'var(--text-heading)', color: 'var(--ink)' }}
          >
            {getCardSelectScreenTitleZh(selectType)}
          </h2>
          <p className="mt-0.5" style={{ fontSize: 'var(--text-caption)', color: 'var(--ink-soft)' }}>
            {selectType === 'UPGRADE'
              ? '点选卡牌先预览升级效果，确认后再完成锻造'
              : selectType === 'TRANSFORM'
                ? '点选目标卡牌完成变化'
                : '点选目标卡牌完成操作'}
          </p>
        </div>
        <span
          className="glass-panel tabular-nums rounded-full px-3.5 py-1 font-mono font-bold shrink-0 whitespace-nowrap"
          style={{ fontSize: 'var(--text-caption)', color: 'var(--accent)' }}
        >
          已选 {done} / {total}
        </span>
      </div>

      <div
        className="scroll-y grid content-start flex-1 min-h-0 pt-4 pb-2 px-3"
        style={CARD_GRID_STYLE}
      >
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

      {/* Pre-Upgrade Confirmation Preview Modal (matches original STS Smith flow) */}
      {pendingUpgrade && pendingUpgrade.card && pendingUpgrade.upgradedCard && (
        <div
          onClick={() => setPendingUpgrade(null)}
          className="absolute inset-0 z-40 flex items-center justify-center bg-black/65 p-4"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="glass-panel-strong w-full max-w-lg rounded-2xl p-4 sm:p-5 space-y-4 shadow-2xl"
            style={{ border: '1.5px solid var(--buff)' }}
          >
            <div className="flex items-center justify-between gap-2">
              <h3 className="font-serif font-extrabold" style={{ fontSize: 'var(--text-heading)', color: 'var(--ink)' }}>
                升级预览
              </h3>
              <button
                type="button"
                onClick={() => setPendingUpgrade(null)}
                className="pressable rounded-lg px-2.5 py-1 font-semibold cursor-pointer"
                style={{ fontSize: 'var(--text-caption)', background: 'var(--card-well)', color: 'var(--ink-soft)' }}
              >
                返回重选
              </button>
            </div>

            <div className="flex items-center justify-center gap-3 sm:gap-5 pt-2 pb-1">
              <div className="flex flex-col items-center gap-1.5" style={{ width: 'clamp(132px, 24cqw, 168px)' }}>
                <span className="font-semibold" style={{ fontSize: 'var(--text-micro)', color: 'var(--ink-soft)' }}>
                  升级前
                </span>
                <CardTile card={pendingUpgrade.card} size="grid" />
              </div>
              <span
                className="font-mono font-extrabold shrink-0"
                style={{ fontSize: 'clamp(18px, 2.4cqw, 26px)', color: 'var(--buff)' }}
                aria-hidden="true"
              >
                →
              </span>
              <div className="flex flex-col items-center gap-1.5" style={{ width: 'clamp(132px, 24cqw, 168px)' }}>
                <span className="font-bold" style={{ fontSize: 'var(--text-micro)', color: 'var(--buff)' }}>
                  升级后
                </span>
                <CardTile card={pendingUpgrade.upgradedCard} size="grid" />
              </div>
            </div>

            <div className="flex items-center justify-end gap-2.5 pt-1">
              <button
                type="button"
                onClick={() => setPendingUpgrade(null)}
                className="pressable rounded-xl px-4 py-2 font-semibold cursor-pointer"
                style={{
                  fontSize: 'var(--text-body)',
                  background: 'var(--card-well)',
                  color: 'var(--ink)',
                  border: '1px solid var(--glass-border)',
                }}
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
                className="pressable rounded-xl px-5 py-2 font-bold cursor-pointer"
                style={{
                  fontSize: 'var(--text-body)',
                  background: 'var(--buff)',
                  color: '#0b1410',
                }}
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
