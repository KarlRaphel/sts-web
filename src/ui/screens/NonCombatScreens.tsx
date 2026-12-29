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
import type { ChoiceView, StsGameState } from '../../engine/types.ts';
import { useGameStore } from '../../store/gameStore.ts';
import { CardTile } from '../components/CardTile.tsx';
import { ChestIcon, CoinIcon, FlameIcon, PotionIcon, SparkleIcon } from '../components/Icons.tsx';

export function NonCombatScreen() {
  const state = useGameStore((s) => s.state);
  const stepAction = useGameStore((s) => s.stepAction);
  const startRun = useGameStore((s) => s.startRun);
  const abandonRun = useGameStore((s) => s.abandonRun);
  const setInspectInfo = useGameStore((s) => s.setInspectInfo);

  if (!state) return null;

  // Victory / Defeat Summary Screen
  if (state.done) {
    const charMeta = getCharacterMeta(state.character);
    return (
      <div className="flex flex-1 items-center justify-center p-[2.4cqw]">
        <div className="glass-panel-strong w-full max-w-[54cqw] rounded-[1.4cqw] p-[2.4cqw] text-center space-y-[1.8cqh]">
          <div
            className="font-serif font-extrabold"
            style={{ fontSize: '2.6cqw', color: state.won ? 'var(--accent)' : 'var(--hp)' }}
          >
            {state.won ? '凯旋登顶 · 尖塔已征服' : '征程终结 · 倒在尖塔之中'}
          </div>
          <p style={{ fontSize: '1.1cqw', color: 'var(--ink-soft)' }}>
            {charMeta.name} · 进阶 A{state.ascension} · 抵达第 {state.floor} 层 · 种子{' '}
            <span className="font-mono selectable-text">{state.seedString}</span>
          </p>
          <div className="grid grid-cols-3 gap-[1cqw] py-[1cqh]">
            <div className="glass-panel rounded-[0.85cqw] p-[1cqw]">
              <div className="font-mono font-bold" style={{ fontSize: '1.6cqw' }}>{state.deck.length}</div>
              <div style={{ fontSize: '0.9cqw', color: 'var(--ink-soft)' }}>最终牌组</div>
            </div>
            <div className="glass-panel rounded-[0.85cqw] p-[1cqw]">
              <div className="font-mono font-bold" style={{ fontSize: '1.6cqw' }}>{state.relics.length}</div>
              <div style={{ fontSize: '0.9cqw', color: 'var(--ink-soft)' }}>获得遗物</div>
            </div>
            <div className="glass-panel rounded-[0.85cqw] p-[1cqw]">
              <div className="font-mono font-bold" style={{ fontSize: '1.6cqw' }}>{state.steps}</div>
              <div style={{ fontSize: '0.9cqw', color: 'var(--ink-soft)' }}>总决策步数</div>
            </div>
          </div>
          <div className="flex items-center justify-center gap-[1cqw]">
            <button
              type="button"
              onClick={() =>
                startRun({
                  character: state.character,
                  ascension: state.ascension,
                  finalAct: state.finalAct,
                })
              }
              className="rounded-[0.8cqw] px-[1.8cqw] py-[1cqh] font-bold cursor-pointer"
              style={{ fontSize: '1.1cqw', background: 'var(--accent)', color: 'var(--accent-ink)' }}
            >
              同角色再开一局
            </button>
            <button
              type="button"
              onClick={() => abandonRun()}
              className="glass-panel rounded-[0.8cqw] px-[1.6cqw] py-[1cqh] font-semibold cursor-pointer"
              style={{ fontSize: '1.1cqw' }}
            >
              返回大厅
            </button>
          </div>
        </div>
      </div>
    );
  }

  switch (state.screen) {
    case 'EVENT_SCREEN':
      return <EventView state={state} onStep={stepAction} />;
    case 'REWARDS':
      return <RewardsView state={state} onStep={stepAction} onInspect={setInspectInfo} />;
    case 'BOSS_RELIC_REWARDS':
      return <BossRelicView state={state} onStep={stepAction} />;
    case 'SHOP_ROOM':
      return <ShopView state={state} onStep={stepAction} />;
    case 'REST_ROOM':
      return <RestView state={state} onStep={stepAction} />;
    case 'TREASURE_ROOM':
      return <TreasureView state={state} onStep={stepAction} />;
    case 'CARD_SELECT':
      return <DeckCardSelectView state={state} onStep={stepAction} />;
    default:
      return null;
  }
}

function EventView({ state, onStep }: { state: StsGameState; onStep: (a: number) => boolean }) {
  const ev = getEventZh(state.curEvent);

  // Match and Keep 4x3 flip grid
  if (state.curEvent === 'Match and Keep') {
    const attempts = typeof state.screenMeta.eventData === 'number' ? state.screenMeta.eventData : 0;
    return (
      <div className="flex flex-1 flex-col justify-between p-[1.8cqw] overflow-hidden">
        <div className="flex items-center justify-between">
          <div>
            <h2 className="font-serif font-bold" style={{ fontSize: '1.75cqw' }}>
              {ev.title}
            </h2>
            <p style={{ fontSize: '1.0cqw', color: 'var(--ink-soft)' }}>{ev.summary}</p>
          </div>
          <span
            className="glass-panel rounded-full px-[1.1cqw] py-[0.5cqh] font-mono font-bold"
            style={{ fontSize: '1.05cqw', color: 'var(--accent)' }}
          >
            剩余翻牌次数：{attempts}
          </span>
        </div>

        <div className="grid grid-cols-4 gap-[1cqw] my-auto">
          {state.choices.map((ch) => {
            const cardName = ch.card ? getCardZh(ch.card.enumName, ch.card.upgraded).name : '';
            return (
              <button
                key={ch.actionId}
                type="button"
                disabled={!ch.valid}
                onClick={() => onStep(ch.actionId)}
                className="glass-panel hover-lift flex flex-col items-center justify-center rounded-[0.9cqw] p-[1cqw] cursor-pointer disabled:opacity-40"
                style={{
                  height: '17cqh',
                  border: ch.isFirstPick ? '2px solid var(--accent)' : '1px solid var(--glass-border)',
                }}
              >
                {ch.card ? (
                  <>
                    <span className="font-bold" style={{ fontSize: '1.15cqw' }}>
                      {cardName}
                    </span>
                    <span style={{ fontSize: '0.85cqw', color: ch.faceDown ? 'var(--ink-soft)' : 'var(--buff)' }}>
                      {ch.isFirstPick ? '当前翻开' : ch.faceDown ? '已记住位置' : '已配对获得'}
                    </span>
                  </>
                ) : (
                  <span className="font-mono font-bold" style={{ fontSize: '1.4cqw', color: 'var(--ink-muted)' }}>
                    ?
                  </span>
                )}
              </button>
            );
          })}
        </div>
      </div>
    );
  }

  // Neow or Standard Event
  return (
    <div className="flex flex-1 items-center justify-center p-[2cqw] overflow-hidden">
      <div className="glass-panel flex h-auto max-h-[78cqh] w-full max-w-[74cqw] flex-col gap-[2cqh] rounded-[1.2cqw] p-[2cqw]">
        <div>
          <div className="flex items-center gap-[0.6cqw]">
            <SparkleIcon className="w-[1.6cqw] h-[1.6cqw]" style={{ color: 'var(--accent)' }} />
            <h2 className="font-serif font-bold" style={{ fontSize: '1.85cqw' }}>
              {ev.title}
            </h2>
          </div>
          <p className="mt-[0.9cqh] leading-relaxed" style={{ fontSize: '1.08cqw', color: 'var(--ink-soft)' }}>
            {ev.summary}
          </p>
        </div>

        <div className="scroll-y mt-[1.6cqh] flex flex-col gap-[0.85cqh] pr-[0.3cqw]">
          {state.choices.map((ch) => {
            if (ch.kind === 'NEOW_OPTION') {
              const nz = getNeowOptionZh(ch.bonusId, ch.drawbackId);
              return (
                <button
                  key={ch.actionId}
                  type="button"
                  disabled={!ch.valid}
                  onClick={() => onStep(ch.actionId)}
                  className="glass-panel-strong hover-lift flex items-center justify-between gap-[1cqw] rounded-[0.85cqw] px-[1.3cqw] py-[1.2cqh] text-left cursor-pointer disabled:opacity-40"
                >
                  <div>
                    <div className="font-bold" style={{ fontSize: '1.15cqw', color: 'var(--buff)' }}>
                      {nz.bonus}
                    </div>
                    {nz.drawback && (
                      <div className="mt-[0.25cqh] font-semibold" style={{ fontSize: '0.96cqw', color: 'var(--debuff)' }}>
                        代价：{nz.drawback}
                      </div>
                    )}
                  </div>
                  <span style={{ fontSize: '1.1cqw', color: 'var(--accent)' }}>选择 →</span>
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
                className="glass-panel-strong hover-lift flex items-center justify-between gap-[1cqw] rounded-[0.85cqw] px-[1.3cqw] py-[1.15cqh] text-left cursor-pointer disabled:opacity-40"
              >
                <div>
                  <div className="font-bold" style={{ fontSize: '1.12cqw' }}>
                    {opt.title}
                  </div>
                  {opt.detail && (
                    <div className="mt-[0.2cqh]" style={{ fontSize: '0.95cqw', color: 'var(--ink-soft)' }}>
                      {opt.detail}
                    </div>
                  )}
                </div>
                <span className="shrink-0" style={{ fontSize: '1.05cqw', color: 'var(--accent)' }}>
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
    <div className="flex flex-1 flex-col justify-between overflow-hidden p-[1.8cqw]">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="font-serif font-bold" style={{ fontSize: '1.75cqw' }}>
            战利品奖励
          </h2>
          <p style={{ fontSize: '0.98cqw', color: 'var(--ink-soft)' }}>
            点击领取金币、遗物、药水或挑选卡牌加入牌组（每个选牌组最多任选 1 张）
          </p>
        </div>
        {skipChoice && (
          <button
            type="button"
            onClick={() => onStep(skipChoice.actionId)}
            className="rounded-[0.75cqw] px-[1.6cqw] py-[0.9cqh] font-bold cursor-pointer"
            style={{ fontSize: '1.08cqw', background: 'var(--accent)', color: 'var(--accent-ink)' }}
          >
            {nonCardChoices.length === 0 && cardGroups.size === 0 ? '继续前进 →' : '跳过剩余奖励 →'}
          </button>
        )}
      </div>

      <div className="scroll-y mt-[1.4cqh] flex-1 space-y-[1.6cqh] pr-[0.4cqw]">
        {/* Gold / Relics / Potions / Keys Row */}
        {nonCardChoices.length > 0 && (
          <div className="grid grid-cols-3 gap-[1cqw]">
            {nonCardChoices.map((ch) => {
              if (ch.kind === 'GOLD') {
                return (
                  <button
                    key={ch.actionId}
                    type="button"
                    disabled={!ch.valid}
                    onClick={() => onStep(ch.actionId)}
                    className="glass-panel-strong hover-lift flex items-center gap-[0.8cqw] rounded-[0.9cqw] p-[1.1cqw] text-left cursor-pointer"
                  >
                    <CoinIcon className="w-[2cqw] h-[2cqw] shrink-0" style={{ color: 'var(--gold)' }} />
                    <div>
                      <div className="font-bold font-mono" style={{ fontSize: '1.2cqw', color: 'var(--gold)' }}>
                        +{ch.gold} 金币
                      </div>
                      <div style={{ fontSize: '0.88cqw', color: 'var(--ink-soft)' }}>点击拾取</div>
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
                    className="glass-panel-strong hover-lift flex flex-col justify-between rounded-[0.9cqw] p-[1.1cqw] text-left cursor-pointer"
                  >
                    <div className="font-bold" style={{ fontSize: '1.15cqw', color: 'var(--accent)' }}>
                      遗物：{rz.name}
                    </div>
                    <div className="mt-[0.3cqh] leading-snug" style={{ fontSize: '0.88cqw', color: 'var(--ink-soft)' }}>
                      {rz.desc}
                    </div>
                    {hasSapphireKey && (
                      <div className="mt-[0.35cqh] font-semibold" style={{ fontSize: '0.82cqw', color: 'var(--debuff)' }}>
                        注意：拿取此遗物将放弃蓝宝石钥匙
                      </div>
                    )}
                  </button>
                );
              }
              if (ch.kind === 'POTION' && ch.potion) {
                const pz = getPotionZh(ch.potion.name);
                return (
                  <button
                    key={ch.actionId}
                    type="button"
                    disabled={!ch.valid}
                    onClick={() => onStep(ch.actionId)}
                    className="glass-panel-strong hover-lift flex items-start gap-[0.7cqw] rounded-[0.9cqw] p-[1.1cqw] text-left cursor-pointer disabled:opacity-45"
                  >
                    <PotionIcon className="w-[1.8cqw] h-[1.8cqw] shrink-0 mt-[0.2cqh]" style={{ color: 'var(--buff)' }} />
                    <div>
                      <div className="font-bold" style={{ fontSize: '1.12cqw' }}>
                        药水：{pz.name}
                      </div>
                      <div className="mt-[0.2cqh]" style={{ fontSize: '0.86cqw', color: 'var(--ink-soft)' }}>
                        {ch.valid ? pz.desc : '药水栏已满（可先点击顶部药水丢弃）'}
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
                    className="glass-panel-strong hover-lift flex flex-col justify-center rounded-[0.9cqw] p-[1.1cqw] text-left cursor-pointer"
                    style={{ borderColor: isEmerald ? '#22c55e' : '#38bdf8' }}
                  >
                    <div className="font-bold" style={{ fontSize: '1.15cqw', color: isEmerald ? '#22c55e' : '#38bdf8' }}>
                      {isEmerald ? '绿宝石钥匙' : '蓝宝石钥匙'}
                    </div>
                    <div style={{ fontSize: '0.86cqw', color: 'var(--ink-soft)' }}>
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
          <div key={groupIdx} className="glass-panel rounded-[1cqw] p-[1.1cqw] space-y-[0.9cqh]">
            <div className="flex items-center justify-between">
              <span className="font-bold" style={{ fontSize: '1.08cqw' }}>
                卡牌奖励 #{groupIdx + 1}（任选 1 张加入牌组）
              </span>
              {group.bowl && (
                <button
                  type="button"
                  disabled={!group.bowl.valid}
                  onClick={() => onStep(group.bowl!.actionId)}
                  className="rounded-[0.6cqw] px-[0.9cqw] py-[0.45cqh] font-bold cursor-pointer"
                  style={{ fontSize: '0.92cqw', background: 'var(--heal)', color: '#ffffff' }}
                >
                  颂钵：放弃选牌，最大生命 +2
                </button>
              )}
            </div>
            <div className="grid grid-cols-4 gap-[calc(0.95*var(--u))] p-[calc(0.55*var(--u))]">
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
  const relics = state.choices.filter((c) => c.kind === 'RELIC');
  const skip = state.choices.find((c) => c.kind === 'SKIP');
  return (
    <div className="flex flex-1 flex-col justify-between p-[2cqw]">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="font-serif font-bold" style={{ fontSize: '1.85cqw' }}>
            首领遗物宝箱
          </h2>
          <p style={{ fontSize: '1.0cqw', color: 'var(--ink-soft)' }}>
            从以下 3 件强力首领遗物中任选 1 件（留意部分遗物的负面代价），然后进入下一幕
          </p>
        </div>
        {skip && (
          <button
            type="button"
            onClick={() => onStep(skip.actionId)}
            className="glass-panel rounded-[0.75cqw] px-[1.4cqw] py-[0.8cqh] font-semibold cursor-pointer"
            style={{ fontSize: '1.0cqw' }}
          >
            跳过并进入下一幕 →
          </button>
        )}
      </div>

      <div className="grid grid-cols-3 gap-[1.4cqw] my-auto">
        {relics.map((ch) => {
          if (!ch.relic) return null;
          const rz = getRelicZh(ch.relic.enumName, ch.relic.name);
          return (
            <button
              key={ch.actionId}
              type="button"
              disabled={!ch.valid}
              onClick={() => onStep(ch.actionId)}
              className="glass-panel-strong hover-lift flex flex-col justify-between rounded-[1.1cqw] p-[1.5cqw] text-left cursor-pointer"
              style={{ minHeight: '34cqh', borderTop: '4px solid var(--accent)' }}
            >
              <div>
                <div className="font-bold" style={{ fontSize: '1.4cqw', color: 'var(--accent)' }}>
                  {rz.name}
                </div>
                <p className="mt-[1.2cqh] leading-relaxed" style={{ fontSize: '1.02cqw', color: 'var(--ink-soft)' }}>
                  {rz.desc}
                </p>
              </div>
              <div className="mt-[1.4cqh] font-bold" style={{ fontSize: '1.0cqw', color: 'var(--accent)' }}>
                选择此遗物 →
              </div>
            </button>
          );
        })}
      </div>
    </div>
  );
}

function ShopView({ state, onStep }: { state: StsGameState; onStep: (a: number) => boolean }) {
  const cards = state.choices.filter((c) => c.kind === 'CARD');
  const relics = state.choices.filter((c) => c.kind === 'RELIC');
  const potions = state.choices.filter((c) => c.kind === 'POTION');
  const remove = state.choices.find((c) => c.kind === 'CARD_REMOVE');
  const leave = state.choices.find((c) => c.kind === 'SKIP');

  return (
    <div className="flex flex-1 flex-col justify-between overflow-hidden p-[1.4cqw]">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-[1cqw]">
          <h2 className="font-serif font-bold" style={{ fontSize: '1.65cqw' }}>
            商人商店
          </h2>
          <span className="font-mono font-bold" style={{ fontSize: '1.1cqw', color: 'var(--gold)' }}>
            持有 {state.gold}G
          </span>
        </div>
        {leave && (
          <button
            type="button"
            onClick={() => onStep(leave.actionId)}
            className="rounded-[0.75cqw] px-[1.5cqw] py-[0.8cqh] font-bold cursor-pointer"
            style={{ fontSize: '1.02cqw', background: 'var(--accent)', color: 'var(--accent-ink)' }}
          >
            离开商店 →
          </button>
        )}
      </div>

      <div className="scroll-y mt-[1cqh] flex-1 space-y-[1.2cqh] pr-[0.3cqw]">
        {/* 7 Shop Cards */}
        <div className="grid grid-cols-7 gap-[calc(0.75*var(--u))] p-[calc(0.55*var(--u))]">
          {cards.map((ch) =>
            ch.card ? (
              <CardTile
                key={ch.actionId}
                card={ch.card}
                price={ch.price}
                disabled={!ch.valid}
                size="compact"
                onClick={() => ch.valid && onStep(ch.actionId)}
              />
            ) : null,
          )}
        </div>

        {/* Bottom Shelf: Relics + Potions + Card Removal */}
        <div className="grid grid-cols-12 gap-[0.9cqw]">
          <div className="col-span-5 glass-panel rounded-[0.95cqw] p-[0.9cqw] space-y-[0.6cqh]">
            <div className="font-semibold" style={{ fontSize: '0.95cqw', color: 'var(--ink-soft)' }}>
              遗物货架
            </div>
            <div className="flex flex-col gap-[0.55cqh]">
              {relics.map((ch) => {
                if (!ch.relic) return null;
                const rz = getRelicZh(ch.relic.enumName, ch.relic.name);
                return (
                  <button
                    key={ch.actionId}
                    type="button"
                    disabled={!ch.valid}
                    onClick={() => onStep(ch.actionId)}
                    className="glass-panel-strong hover-lift flex items-start justify-between gap-[0.6cqw] rounded-[0.7cqw] p-[0.75cqw] text-left cursor-pointer disabled:opacity-45"
                  >
                    <div className="min-w-0">
                      <div className="font-bold" style={{ fontSize: '0.98cqw' }}>{rz.name}</div>
                      <div className="leading-snug" style={{ fontSize: '0.82cqw', color: 'var(--ink-soft)' }}>{rz.desc}</div>
                    </div>
                    <span className="font-mono font-bold shrink-0" style={{ fontSize: '0.98cqw', color: 'var(--gold)' }}>
                      {ch.price}G
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          <div className="col-span-4 glass-panel rounded-[0.95cqw] p-[0.9cqw] space-y-[0.6cqh]">
            <div className="font-semibold" style={{ fontSize: '0.95cqw', color: 'var(--ink-soft)' }}>
              药水货架
            </div>
            <div className="flex flex-col gap-[0.55cqh]">
              {potions.map((ch) => {
                if (!ch.potion) return null;
                const pz = getPotionZh(ch.potion.name);
                return (
                  <button
                    key={ch.actionId}
                    type="button"
                    disabled={!ch.valid}
                    onClick={() => onStep(ch.actionId)}
                    className="glass-panel-strong hover-lift flex items-start justify-between gap-[0.6cqw] rounded-[0.7cqw] p-[0.75cqw] text-left cursor-pointer disabled:opacity-45"
                  >
                    <div className="min-w-0">
                      <div className="font-bold" style={{ fontSize: '0.98cqw' }}>{pz.name}</div>
                      <div className="leading-snug" style={{ fontSize: '0.82cqw', color: 'var(--ink-soft)' }}>{pz.desc}</div>
                    </div>
                    <span className="font-mono font-bold shrink-0" style={{ fontSize: '0.98cqw', color: 'var(--gold)' }}>
                      {ch.price}G
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          <div className="col-span-3 glass-panel rounded-[0.95cqw] p-[0.9cqw] flex flex-col justify-between">
            <div>
              <div className="font-semibold" style={{ fontSize: '0.95cqw', color: 'var(--ink-soft)' }}>
                卡牌移除服务
              </div>
              <p className="mt-[0.5cqh] leading-relaxed" style={{ fontSize: '0.86cqw', color: 'var(--ink-soft)' }}>
                从牌组中永久移除 1 张卡牌以精简牌库（每次商店限用 1 次，价格递增）。
              </p>
            </div>
            {remove ? (
              <button
                type="button"
                disabled={!remove.valid}
                onClick={() => onStep(remove.actionId)}
                className="mt-[1cqh] rounded-[0.75cqw] py-[1.1cqh] font-bold cursor-pointer disabled:opacity-40"
                style={{ fontSize: '1.02cqw', background: 'var(--debuff)', color: '#ffffff' }}
              >
                移除 1 张牌（{remove.price}G）
              </button>
            ) : (
              <div className="text-center font-semibold py-[1cqh]" style={{ fontSize: '0.92cqw', color: 'var(--ink-muted)' }}>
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
    <div className="flex flex-1 flex-col items-center justify-center p-[2.4cqw]">
      <div className="w-full max-w-[68cqw] space-y-[2cqh]">
        <div className="text-center">
          <div className="inline-flex items-center gap-[0.6cqw]">
            <FlameIcon className="w-[2.2cqw] h-[2.2cqw]" style={{ color: '#f97316' }} />
            <h2 className="font-serif font-bold" style={{ fontSize: '2.1cqw' }}>
              营火休整处
            </h2>
          </div>
          <p className="mt-[0.4cqh]" style={{ fontSize: '1.05cqw', color: 'var(--ink-soft)' }}>
            在温暖的篝火旁休整状态或强化你的牌组
          </p>
        </div>

        <div className="grid grid-cols-3 gap-[1.2cqw]">
          {state.choices.map((ch) => {
            const info = getRestOptionZh(ch.restOption ?? 'PROCEED', state.screenMeta);
            return (
              <button
                key={ch.actionId}
                type="button"
                disabled={!ch.valid}
                onClick={() => onStep(ch.actionId)}
                className="glass-panel-strong hover-lift flex flex-col justify-between rounded-[1.1cqw] p-[1.4cqw] text-left cursor-pointer disabled:opacity-40"
                style={{ minHeight: '22cqh' }}
              >
                <div>
                  <div className="font-bold" style={{ fontSize: '1.4cqw', color: 'var(--accent)' }}>
                    {info.title}
                  </div>
                  <p className="mt-[0.7cqh] leading-relaxed" style={{ fontSize: '0.98cqw', color: 'var(--ink-soft)' }}>
                    {info.detail}
                  </p>
                </div>
                <span className="mt-[1cqh] font-semibold" style={{ fontSize: '0.95cqw', color: 'var(--accent)' }}>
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
    <div className="flex flex-1 items-center justify-center p-[2.4cqw]">
      <div className="glass-panel-strong w-full max-w-[46cqw] rounded-[1.3cqw] p-[2.4cqw] text-center space-y-[1.8cqh]">
        <ChestIcon className="mx-auto w-[4.8cqw] h-[4.8cqw]" style={{ color: 'var(--gold)' }} />
        <div>
          <h2 className="font-serif font-bold" style={{ fontSize: '1.95cqw' }}>
            {sizeZh}
          </h2>
          <p className="mt-[0.5cqh]" style={{ fontSize: '1.05cqw', color: 'var(--ink-soft)' }}>
            宝箱中藏有遗物与金币{state.finalAct && !state.keys.blue ? '（开启后也可选择放弃遗物换取蓝宝石钥匙）' : ''}。
          </p>
        </div>
        <div className="flex items-center justify-center gap-[1cqw]">
          {openChoice && (
            <button
              type="button"
              onClick={() => onStep(openChoice.actionId)}
              className="rounded-[0.8cqw] px-[2cqw] py-[1cqh] font-bold cursor-pointer"
              style={{ fontSize: '1.15cqw', background: 'var(--accent)', color: 'var(--accent-ink)' }}
            >
              打开宝箱
            </button>
          )}
          {skipChoice && (
            <button
              type="button"
              onClick={() => onStep(skipChoice.actionId)}
              className="glass-panel rounded-[0.8cqw] px-[1.5cqw] py-[1cqh] font-semibold cursor-pointer"
              style={{ fontSize: '1.05cqw' }}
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
  const selectType = typeof state.screenMeta.selectType === 'string' ? state.screenMeta.selectType : '';
  const total = typeof state.screenMeta.toSelectCount === 'number' ? state.screenMeta.toSelectCount : 1;
  const done = typeof state.screenMeta.haveSelectedCount === 'number' ? state.screenMeta.haveSelectedCount : 0;

  return (
    <div className="flex flex-1 flex-col overflow-hidden p-[1.6cqw]">
      <div className="flex items-center justify-between mb-[1.1cqh]">
        <h2 className="font-serif font-bold" style={{ fontSize: '1.65cqw' }}>
          {getCardSelectScreenTitleZh(selectType)}
        </h2>
        <span
          className="glass-panel rounded-full px-[1cqw] py-[0.4cqh] font-mono font-bold"
          style={{ fontSize: '1.0cqw', color: 'var(--accent)' }}
        >
          已选 {done} / {total}
        </span>
      </div>

      <div className="scroll-y grid grid-cols-5 gap-[calc(0.95*var(--u))] p-[calc(0.55*var(--u))] flex-1">
        {state.choices.map((ch) =>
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
  );
}
