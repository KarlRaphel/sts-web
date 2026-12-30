import {
  getCardZh,
  getEventZh,
  getPotionZh,
  getRelicZh,
} from '../data/zh/index.ts';
import type { CardView, ChoiceView, PotionView, RelicView, StsGameState } from './types.ts';

export interface BossRelicScreenModel {
  relics: ChoiceView[];
  proceedChoice: ChoiceView | undefined;
  relicTaken: boolean;
  claimedRelicEnum: string | null;
  nextActLabel: string;
}

/**
 * Derives UI presentation state for ScreenState::BOSS_RELIC_REWARDS.
 * In STS1 (and sts_lightspeed), picking a Boss Relic grants it immediately,
 * disables relic slots 0..2, and stays on BOSS_RELIC_REWARDS until action idx=3
 * (encoded as kind='SKIP') is triggered to enter the next Act.
 */
export function resolveBossRelicState(state: StsGameState): BossRelicScreenModel {
  const relics = state.choices.filter((c) => c.kind === 'RELIC');
  const proceedChoice = state.choices.find((c) => c.kind === 'SKIP');
  const relicTaken = relics.length > 0 && relics.every((r) => !r.valid);
  let claimedRelicEnum: string | null = null;
  if (relicTaken) {
    const owned = new Set(state.relics.map((r) => r.enumName));
    const matched = relics.find((r) => r.relic && owned.has(r.relic.enumName));
    claimedRelicEnum = matched?.relic?.enumName ?? null;
  }
  const nextActLabel = state.act < 3 ? `进入第 ${state.act + 1} 幕` : '继续前进';
  return { relics, proceedChoice, relicTaken, claimedRelicEnum, nextActLabel };
}

export interface CardChangePair {
  before: CardView;
  after: CardView;
}

export interface OutcomeStatBadge {
  label: string;
  tone: 'heal' | 'danger' | 'gold' | 'buff' | 'info';
}

export interface NonCombatOutcome {
  id: number;
  title: string;
  subtitle?: string;
  tone: 'reward' | 'upgrade' | 'transform' | 'danger' | 'info';
  note?: string;
  stats: OutcomeStatBadge[];
  upgradedPairs: CardChangePair[];
  transformedPairs: CardChangePair[];
  addedCards: CardView[];
  removedCards: CardView[];
  addedRelics: RelicView[];
  removedRelics: RelicView[];
  addedPotions: PotionView[];
  logSummary?: string;
}

let outcomeSeq = 1;

function cardSig(c: CardView): string {
  return `${c.enumName}#${c.upgraded ? '1' : '0'}`;
}

function diffDecks(prevDeck: CardView[], nextDeck: CardView[]): {
  upgradedPairs: CardChangePair[];
  transformedPairs: CardChangePair[];
  addedCards: CardView[];
  removedCards: CardView[];
} {
  // Multiset subtraction by exact (enumName, upgraded) signature
  const remainingPrev: CardView[] = [];
  const nextPool = new Map<string, CardView[]>();
  for (const c of nextDeck) {
    const k = cardSig(c);
    const list = nextPool.get(k);
    if (list) list.push(c);
    else nextPool.set(k, [c]);
  }

  for (const pc of prevDeck) {
    const k = cardSig(pc);
    const list = nextPool.get(k);
    if (list && list.length > 0) {
      list.pop();
    } else {
      remainingPrev.push(pc);
    }
  }

  const remainingNext: CardView[] = [];
  for (const list of nextPool.values()) {
    for (const c of list) remainingNext.push(c);
  }

  // 1. Pair Upgrades: same enumName, before.upgraded === false -> after.upgraded === true
  const upgradedPairs: CardChangePair[] = [];
  const stillRemoved: CardView[] = [];
  const nextUnmatched = [...remainingNext];

  for (const pc of remainingPrev) {
    if (!pc.upgraded) {
      const idx = nextUnmatched.findIndex((nc) => nc.enumName === pc.enumName && nc.upgraded);
      if (idx >= 0) {
        const [nc] = nextUnmatched.splice(idx, 1);
        upgradedPairs.push({ before: pc, after: nc });
        continue;
      }
    }
    stillRemoved.push(pc);
  }

  // 2. Pair Transforms: equal count (or overlapping removals & additions of different cards,
  // excluding pure curse additions when removing something unrelated only if both happened in a transform context)
  const transformedPairs: CardChangePair[] = [];
  const finalRemoved: CardView[] = [];
  const finalAdded: CardView[] = [...nextUnmatched];

  // Pair 1-to-1 when cards were replaced (e.g., Transform / Pandora's Box / Astrolabe / Note For Yourself / Living Wall)
  if (stillRemoved.length > 0 && finalAdded.length > 0) {
    const nonCurseAdded = finalAdded.filter((c) => c.type !== 'CURSE');
    const curseAdded = finalAdded.filter((c) => c.type === 'CURSE');
    const pairCount = Math.min(stillRemoved.length, nonCurseAdded.length);
    for (let i = 0; i < pairCount; i++) {
      transformedPairs.push({ before: stillRemoved[i], after: nonCurseAdded[i] });
    }
    for (let i = pairCount; i < stillRemoved.length; i++) {
      finalRemoved.push(stillRemoved[i]);
    }
    const leftoverAdded = [...nonCurseAdded.slice(pairCount), ...curseAdded];
    return {
      upgradedPairs,
      transformedPairs,
      addedCards: leftoverAdded,
      removedCards: finalRemoved,
    };
  }

  return {
    upgradedPairs,
    transformedPairs,
    addedCards: finalAdded,
    removedCards: stillRemoved,
  };
}

function diffRelics(prevRelics: RelicView[], nextRelics: RelicView[]): {
  addedRelics: RelicView[];
  removedRelics: RelicView[];
} {
  const prevCounts = new Map<string, number>();
  for (const r of prevRelics) prevCounts.set(r.enumName, (prevCounts.get(r.enumName) ?? 0) + 1);
  const nextCounts = new Map<string, number>();
  for (const r of nextRelics) nextCounts.set(r.enumName, (nextCounts.get(r.enumName) ?? 0) + 1);

  const addedRelics: RelicView[] = [];
  for (const r of nextRelics) {
    const prevN = prevCounts.get(r.enumName) ?? 0;
    if (prevN > 0) prevCounts.set(r.enumName, prevN - 1);
    else addedRelics.push(r);
  }

  const removedRelics: RelicView[] = [];
  for (const r of prevRelics) {
    const nextN = nextCounts.get(r.enumName) ?? 0;
    if (nextN > 0) nextCounts.set(r.enumName, nextN - 1);
    else removedRelics.push(r);
  }
  return { addedRelics, removedRelics };
}

function diffAddedPotions(prevPotions: PotionView[], nextPotions: PotionView[]): PotionView[] {
  const prevBag = new Map<string, number>();
  for (const p of prevPotions) {
    if (!p.empty && p.name) prevBag.set(p.name, (prevBag.get(p.name) ?? 0) + 1);
  }
  const added: PotionView[] = [];
  for (const p of nextPotions) {
    if (p.empty || !p.name) continue;
    const cnt = prevBag.get(p.name) ?? 0;
    if (cnt > 0) prevBag.set(p.name, cnt - 1);
    else added.push(p);
  }
  return added;
}

/**
 * Analyzes non-combat state transitions and produces a clear, visual OutcomeReveal
 * whenever a hidden/random/transform/upgrade/probabilistic event/campfire settlement occurs,
 * so the player always sees exactly what happened instead of silently jumping screens.
 */
export function analyzeNonCombatOutcome(
  prev: StsGameState | null,
  next: StsGameState,
  actionId: number,
): NonCombatOutcome | null {
  if (!prev) return null;
  // Never interrupt live combat or victory/defeat end screen
  if (prev.inBattle || next.inBattle || next.done) return null;
  // Never interrupt pure map node selection, potion drinking/discarding, or opening a treasure chest into REWARDS
  if (prev.screen === 'MAP_SCREEN') return null;
  if (actionId >= 50 && actionId < 80) return null;
  if (prev.screen === 'TREASURE_ROOM' && next.screen === 'REWARDS') return null;
  // If an event/relic opened CARD_SELECT and nothing else random resolved yet, let the player pick first
  if (next.screen === 'CARD_SELECT' && prev.screen !== 'CARD_SELECT') {
    const deckDeltaQuick = diffDecks(prev.deck, next.deck);
    const relicQuick = diffRelics(prev.relics, next.relics);
    const potQuick = diffAddedPotions(prev.potions, next.potions);
    if (
      deckDeltaQuick.upgradedPairs.length === 0 &&
      deckDeltaQuick.transformedPairs.length === 0 &&
      deckDeltaQuick.addedCards.length === 0 &&
      deckDeltaQuick.removedCards.length === 0 &&
      relicQuick.addedRelics.length === 0 &&
      potQuick.length === 0
    ) {
      return null;
    }
  }
  // If still in multi-card select (e.g. picking 1st of 2 cards to transform/remove), wait until selection finishes
  if (prev.screen === 'CARD_SELECT' && next.screen === 'CARD_SELECT') return null;

  const { upgradedPairs, transformedPairs, addedCards, removedCards } = diffDecks(prev.deck, next.deck);
  const { addedRelics, removedRelics } = diffRelics(prev.relics, next.relics);
  const addedPotions = diffAddedPotions(prev.potions, next.potions);

  const hpDelta = next.hp - prev.hp;
  const maxHpDelta = next.maxHp - prev.maxHp;
  const goldDelta = next.gold - prev.gold;
  const gainedRed = !prev.keys.red && next.keys.red;
  const gainedGreen = !prev.keys.green && next.keys.green;
  const gainedBlue = !prev.keys.blue && next.keys.blue;

  // Check if a known visible reward/shop purchase triggered ONLY the expected purchase (no surprise side-effects)
  if (prev.screen === 'REWARDS' || prev.screen === 'SHOP_ROOM') {
    // Only pop up in Shop/Rewards when a surprise side-effect happened (e.g., War Paint / Whetstone random upgrades,
    // Cauldron random potions, Pandora's/Astrolabe transform, Calling Bell curse+relics, Bottled card).
    const hasSurpriseCardEffect = upgradedPairs.length > 0 || transformedPairs.length > 0;
    const hasSurprisePotions =
      addedPotions.length > 1 || (addedPotions.length > 0 && addedRelics.length > 0);
    const hasExtraRelics = addedRelics.length > 1;
    if (!hasSurpriseCardEffect && !hasSurprisePotions && !hasExtraRelics) {
      return null;
    }
  }

  // In Boss Relic selection, only pop up if picking the boss relic triggered upgrades/transforms/cards/potions/extra relics
  // (e.g., Pandora's Box, Astrolabe, Calling Bell, Empty Cage, Tiny House, Black Blood swap, etc.)
  if (prev.screen === 'BOSS_RELIC_REWARDS') {
    const hasSecondaryEffect =
      upgradedPairs.length > 0 ||
      transformedPairs.length > 0 ||
      addedCards.length > 0 ||
      removedCards.length > 0 ||
      addedPotions.length > 0 ||
      addedRelics.length > 1 ||
      removedRelics.length > 0 ||
      maxHpDelta !== 0 ||
      goldDelta !== 0;
    if (!hasSecondaryEffect) return null;
  }

  // Match and Keep: only reveal when a match actually added a card (not on single card reveal flips)
  if (prev.screen === 'EVENT_SCREEN' && prev.curEvent === 'Match and Keep') {
    if (addedCards.length === 0) return null;
  }

  // Build stats badges
  const stats: OutcomeStatBadge[] = [];
  if (hpDelta > 0) stats.push({ label: `恢复 +${hpDelta} 生命（${next.hp}/${next.maxHp}）`, tone: 'heal' });
  if (hpDelta < 0) stats.push({ label: `失去 ${-hpDelta} 生命（剩余 ${next.hp}/${next.maxHp}）`, tone: 'danger' });
  if (maxHpDelta > 0) stats.push({ label: `最大生命 +${maxHpDelta}`, tone: 'heal' });
  if (maxHpDelta < 0) stats.push({ label: `最大生命 ${maxHpDelta}`, tone: 'danger' });
  if (goldDelta > 0) stats.push({ label: `获得 +${goldDelta} 金币`, tone: 'gold' });
  if (goldDelta < 0) stats.push({ label: `失去 ${-goldDelta} 金币`, tone: 'info' });
  if (gainedRed) stats.push({ label: '获得红宝石钥匙', tone: 'buff' });
  if (gainedGreen) stats.push({ label: '获得绿宝石钥匙', tone: 'buff' });
  if (gainedBlue) stats.push({ label: '获得蓝宝石钥匙', tone: 'buff' });

  // Detect Girya Lift (+1 counter on Girya at Rest Room)
  const prevGirya = prev.relics.find((r) => r.enumName === 'GIRYA')?.counter ?? -1;
  const nextGirya = next.relics.find((r) => r.enumName === 'GIRYA')?.counter ?? -1;
  const liftedGirya = nextGirya > prevGirya && prev.screen === 'REST_ROOM';
  if (liftedGirya) {
    stats.push({ label: `力量永久 +1（举重 ${nextGirya}/3）`, tone: 'buff' });
  }

  const hasAnyChange =
    stats.length > 0 ||
    upgradedPairs.length > 0 ||
    transformedPairs.length > 0 ||
    addedCards.length > 0 ||
    removedCards.length > 0 ||
    addedRelics.length > 0 ||
    removedRelics.length > 0 ||
    addedPotions.length > 0;

  if (!hasAnyChange) return null;

  // Derive contextual title, subtitle, tone & note
  let title = '行动结果';
  let subtitle = prev.screen === 'EVENT_SCREEN' ? getEventZh(prev.curEvent).title : undefined;
  let tone: NonCombatOutcome['tone'] = 'info';
  let note: string | undefined;

  // Priority 1: Specific Event Probabilistic / Dramatic Outcomes
  if (prev.screen === 'EVENT_SCREEN' && prev.curEvent === 'Scrap Ooze') {
    if (addedRelics.length > 0) {
      title = '从粘液中摸到了遗物！';
      tone = 'reward';
      note = hpDelta < 0 ? '虽然手被粘液灼伤，但你成功将这件遗物拽了出来。' : '你顺利从粘液深处取出了遗物。';
    } else if (hpDelta < 0) {
      title = '未能摸到遗物 · 被粘液灼伤';
      tone = 'danger';
      note = '粘液里空无一物，你的手臂受到腐蚀伤害。下次继续伸手摸索的成功率已提高，你也可以选择直接离开。';
    }
  } else if (prev.screen === 'EVENT_SCREEN' && prev.curEvent === 'Dead Adventurer') {
    if (addedRelics.length > 0) {
      title = '搜寻成功 · 发现遗物！';
      tone = 'reward';
      note = '你在冒险者的行囊里找到了遗物，怪物尚未折返。';
    } else if (goldDelta > 0) {
      title = '搜寻成功 · 发现金币！';
      tone = 'reward';
      note = '你找到了散落的金币，怪物尚未折返。';
    } else if (hpDelta === 0 && next.screen === 'EVENT_SCREEN') {
      title = '搜寻一无所获';
      tone = 'info';
      note = '这一处没有找到战利品，但你听到了远处传来的脚步声。';
    }
  } else if (prev.screen === 'EVENT_SCREEN' && prev.curEvent === 'Match and Keep') {
    title = '翻牌配对成功！';
    tone = 'reward';
    note = '成功配对相同的卡牌，已将其加入你的牌组。';
  } else if (prev.screen === 'EVENT_SCREEN' && prev.curEvent === 'Wheel of Change') {
    title = '命运转盘结算';
    tone = hpDelta < 0 || addedCards.some((c) => c.type === 'CURSE') ? 'danger' : 'reward';
  } else if (prev.screen === 'REST_ROOM') {
    subtitle = '营火休整处';
    if (liftedGirya) {
      title = '举重锻炼完成';
      tone = 'reward';
    } else if (gainedRed) {
      title = '回忆成功 · 获得红宝石钥匙';
      tone = 'reward';
    } else if (addedRelics.length > 0) {
      title = '挖掘成功 · 获得遗物！';
      tone = 'reward';
    } else if (hpDelta > 0) {
      title = '营火休整完成';
      tone = 'reward';
    }
  } else if (transformedPairs.length > 0) {
    title = transformedPairs.length > 1 ? `已变化 ${transformedPairs.length} 张卡牌` : '卡牌变化完成';
    subtitle = subtitle ?? '牌组变化结果';
    tone = 'transform';
    note = '以下卡牌已随机转化为新的卡牌并加入牌组：';
  } else if (upgradedPairs.length > 0) {
    title = upgradedPairs.length > 1 ? `已升级 ${upgradedPairs.length} 张卡牌` : '卡牌升级完成';
    subtitle = subtitle ?? '牌组锻造强化结果';
    tone = 'upgrade';
    note = '可对比升级前后的费用、数值与规则变化：';
  } else if (removedCards.length > 0 && addedCards.length === 0) {
    title = removedCards.length > 1 ? `已移除 ${removedCards.length} 张卡牌` : '卡牌已移出牌组';
    subtitle = subtitle ?? '牌组精简完成';
    tone = 'info';
  } else if (addedCards.length > 0 && removedCards.length === 0) {
    const allCurse = addedCards.every((c) => c.type === 'CURSE');
    title = allCurse ? '获得诅咒牌' : addedCards.length > 1 ? `获得 ${addedCards.length} 张卡牌` : '卡牌已加入牌组';
    tone = allCurse ? 'danger' : 'reward';
  } else if (addedRelics.length > 0) {
    title = removedRelics.length > 0 ? '遗物替换完成' : '获得新遗物！';
    tone = 'reward';
  } else if (addedPotions.length > 0) {
    title = addedPotions.length > 1 ? `获得 ${addedPotions.length} 瓶药水` : '获得药水';
    tone = 'reward';
  } else if (hpDelta < 0 && goldDelta <= 0 && maxHpDelta <= 0) {
    title = '事件判定 · 受到伤害';
    tone = 'danger';
  } else {
    title = prev.screen === 'EVENT_SCREEN' ? `${getEventZh(prev.curEvent).title} · 结算结果` : '操作结果';
    tone = hpDelta < 0 ? 'danger' : 'reward';
  }

  // Build concise log summary for the battle log
  const logParts: string[] = [];
  for (const p of transformedPairs) {
    logParts.push(
      `变化：${getCardZh(p.before.enumName, p.before.upgraded).name} → ${getCardZh(p.after.enumName, p.after.upgraded).name}`,
    );
  }
  for (const p of upgradedPairs) {
    logParts.push(
      `升级：${getCardZh(p.before.enumName, p.before.upgraded).name} → ${getCardZh(p.after.enumName, p.after.upgraded).name}`,
    );
  }
  for (const c of addedCards) {
    logParts.push(`获得卡牌「${getCardZh(c.enumName, c.upgraded).name}」`);
  }
  for (const c of removedCards) {
    logParts.push(`移除卡牌「${getCardZh(c.enumName, c.upgraded).name}」`);
  }
  for (const r of addedRelics) {
    logParts.push(`获得遗物「${getRelicZh(r.enumName, r.name).name}」`);
  }
  for (const pot of addedPotions) {
    logParts.push(`获得药水「${getPotionZh(pot.name).name}」`);
  }

  return {
    id: outcomeSeq++,
    title,
    subtitle,
    tone,
    note,
    stats,
    upgradedPairs,
    transformedPairs,
    addedCards,
    removedCards,
    addedRelics,
    removedRelics,
    addedPotions,
    logSummary: logParts.length > 0 ? logParts.join('；') : undefined,
  };
}
