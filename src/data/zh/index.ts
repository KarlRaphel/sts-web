import type { CardView, HandCardView, StsGameState } from '../../engine/types.ts';
import { ZH_CARDS_PART_A, type ZhCardText } from './cardsPartA.ts';
import { ZH_CARDS_PART_B } from './cardsPartB.ts';
import { ZH_RELICS, type ZhItemText } from './relics.ts';
import { ZH_POTIONS } from './potions.ts';
import {
  ZH_ENCOUNTERS,
  ZH_INTENTS,
  ZH_KEYWORDS,
  ZH_MONSTERS,
  ZH_MONSTER_STATUS,
  ZH_PLAYER_STATUS,
  ZH_ROOMS,
} from './entities.ts';
import {
  ZH_EVENTS,
  ZH_NEOW_BONUS,
  ZH_NEOW_DRAWBACK,
  formatEventOptionZh,
} from './events.ts';

export const ZH_CARDS: Record<string, ZhCardText> = {
  ...ZH_CARDS_PART_A,
  ...ZH_CARDS_PART_B,
};

export {
  ZH_RELICS,
  ZH_POTIONS,
  ZH_MONSTERS,
  ZH_ENCOUNTERS,
  ZH_PLAYER_STATUS,
  ZH_MONSTER_STATUS,
  ZH_KEYWORDS,
  ZH_INTENTS,
  ZH_ROOMS,
  ZH_EVENTS,
  ZH_NEOW_BONUS,
  ZH_NEOW_DRAWBACK,
};

export interface CharacterMeta {
  id: 0 | 1 | 2 | 3;
  enumName: 'IRONCLAD' | 'SILENT' | 'DEFECT' | 'WATCHER';
  name: string;
  subtitle: string;
  hp: number;
  accent: string;
  starterRelicEnum: string;
  desc: string;
}

export const CHARACTERS: readonly CharacterMeta[] = [
  {
    id: 0,
    enumName: 'IRONCLAD',
    name: '铁甲战士',
    subtitle: 'Ironclad',
    hp: 80,
    accent: '#d9383a',
    starterRelicEnum: 'BURNING_BLOOD',
    desc: '高生命、强力打击与消耗流派；每场战斗胜利回复 6 点生命。',
  },
  {
    id: 1,
    enumName: 'SILENT',
    name: '静默猎手',
    subtitle: 'Silent',
    hp: 70,
    accent: '#1fa463',
    starterRelicEnum: 'RING_OF_THE_SNAKE',
    desc: '擅长小刀连击、中毒叠层与抽弃循环；每场战斗首回合多抽 2 张牌。',
  },
  {
    id: 2,
    enumName: 'DEFECT',
    name: '故障机器人',
    subtitle: 'Defect',
    hp: 75,
    accent: '#2578e5',
    starterRelicEnum: 'CRACKED_CORE',
    desc: '驾驭闪电/冰霜/黑暗/等离子充能球与 0 费运转；开战自动充能 1 枚闪电球。',
  },
  {
    id: 3,
    enumName: 'WATCHER',
    name: '观者',
    subtitle: 'Watcher',
    hp: 72,
    accent: '#8b4be0',
    starterRelicEnum: 'PURE_WATER',
    desc: '在平静、愤怒与神格姿态间切换爆发，辅以占卜与保留；开战获得 1 张奇迹。',
  },
] as const;

export function getCharacterMeta(id: number): CharacterMeta {
  return CHARACTERS[id] ?? CHARACTERS[0];
}

export function getCardZh(enumName: string, upgraded = false): { name: string; template: string } {
  const entry = ZH_CARDS[enumName];
  if (!entry) return { name: `${enumName}${upgraded ? '+' : ''}`, template: '' };
  const template = upgraded && entry.upgDesc ? entry.upgDesc : entry.desc;
  return {
    name: `${entry.name}${upgraded ? '+' : ''}`,
    template,
  };
}

export interface DescSegment {
  text: string;
  tone?: 'normal' | 'buff' | 'debuff';
}

export function formatCardDescSegments(
  card: CardView | HandCardView,
  targetSlot?: number,
): DescSegment[] {
  const { template } = getCardZh(card.enumName, card.upgraded);
  if (!template) return [];

  let dmgVal = card.baseDamage;
  let dmgTone: 'normal' | 'buff' | 'debuff' = 'normal';
  if ('previewDamage' in card && card.previewDamage.length > 0) {
    const slot = targetSlot !== undefined && card.previewDamage[targetSlot] !== undefined
      ? targetSlot
      : (card.validTargets[0] ?? 0);
    const live = card.previewDamage[slot] ?? card.previewDamage[0];
    if (live !== undefined) {
      dmgVal = live;
      if (live > card.baseDamage) dmgTone = 'buff';
      else if (live < card.baseDamage) dmgTone = 'debuff';
    }
  }

  let blkVal = card.baseBlock;
  let blkTone: 'normal' | 'buff' | 'debuff' = 'normal';
  if ('previewBlock' in card && card.baseBlock > 0) {
    blkVal = card.previewBlock;
    if (blkVal > card.baseBlock) blkTone = 'buff';
    else if (blkVal < card.baseBlock) blkTone = 'debuff';
  }

  const segments: DescSegment[] = [];
  const regex = /(\{D\}|\{B\})/g;
  let last = 0;
  let m: RegExpExecArray | null;
  while ((m = regex.exec(template)) !== null) {
    if (m.index > last) {
      segments.push({ text: template.slice(last, m.index), tone: 'normal' });
    }
    if (m[0] === '{D}') {
      segments.push({ text: String(dmgVal), tone: dmgTone });
    } else {
      segments.push({ text: String(blkVal), tone: blkTone });
    }
    last = m.index + m[0].length;
  }
  if (last < template.length) {
    segments.push({ text: template.slice(last), tone: 'normal' });
  }
  return segments;
}

export function formatCardDescPlain(card: CardView | HandCardView, targetSlot?: number): string {
  return formatCardDescSegments(card, targetSlot)
    .map((s) => s.text)
    .join('');
}

export function extractKeywordsFromText(text: string): Array<{ key: string; name: string; desc: string }> {
  const found: Array<{ key: string; name: string; desc: string }> = [];
  const seen = new Set<string>();
  for (const [key, entry] of Object.entries(ZH_KEYWORDS)) {
    if (!seen.has(key) && text.includes(entry.name)) {
      seen.add(key);
      found.push({ key, name: entry.name, desc: entry.desc });
    }
  }
  return found.slice(0, 6);
}

export function getRelicZh(enumName: string, fallbackName?: string): ZhItemText {
  return ZH_RELICS[enumName] ?? { name: fallbackName ?? enumName, desc: '' };
}

export function getPotionZh(engName: string): ZhItemText {
  return ZH_POTIONS[engName] ?? { name: engName, desc: '' };
}

export function getMonsterZh(enumName: string): string {
  return ZH_MONSTERS[enumName] ?? enumName;
}

export function getEncounterZh(engName: string): string {
  return ZH_ENCOUNTERS[engName] ?? engName;
}

export function getPlayerStatusZh(name: string): { name: string; desc: string; kind: 'buff' | 'debuff' | 'neutral' } {
  return ZH_PLAYER_STATUS[name] ?? { name, desc: '', kind: 'neutral' };
}

export function getMonsterStatusZh(name: string): { name: string; desc: string; kind: 'buff' | 'debuff' | 'neutral' } {
  return ZH_MONSTER_STATUS[name] ?? { name, desc: '', kind: 'neutral' };
}

export function getIntentZh(intent: string): { label: string; desc: string } {
  return ZH_INTENTS[intent] ?? { label: intent, desc: '' };
}

export function getRoomZh(room: string): { label: string; short: string; desc: string } {
  return ZH_ROOMS[room] ?? { label: room, short: '?', desc: '' };
}

export function getCardTypeZh(type: string): string {
  switch (type) {
    case 'ATTACK': return '攻击';
    case 'SKILL': return '技能';
    case 'POWER': return '能力';
    case 'STATUS': return '状态';
    case 'CURSE': return '诅咒';
    default: return type;
  }
}

export function getCardRarityZh(rarity: string): string {
  switch (rarity) {
    case 'BASIC': return '基础';
    case 'COMMON': return '普通';
    case 'UNCOMMON': return '罕见';
    case 'RARE': return '稀有';
    case 'SPECIAL': return '特殊';
    case 'CURSE': return '诅咒';
    default: return rarity;
  }
}

export function getRelicTierZh(tier: string): string {
  switch (tier.toUpperCase()) {
    case 'STARTER': return '初始';
    case 'COMMON': return '普通';
    case 'UNCOMMON': return '罕见';
    case 'RARE': return '稀有';
    case 'BOSS': return '首领';
    case 'SHOP': return '商店';
    case 'SPECIAL': return '特殊';
    default: return tier;
  }
}

export function getStanceZh(stance: string): { name: string; desc: string; color: string } {
  switch (stance) {
    case 'CALM':
      return { name: '平静', desc: '离开此姿态时获得 2 点能量。', color: '#38bdf8' };
    case 'WRATH':
      return { name: '愤怒', desc: '造成和受到的攻击伤害均翻倍（200%）。', color: '#ef4444' };
    case 'DIVINITY':
      return { name: '神格', desc: '进入时获得 3 点能量，造成三倍（300%）攻击伤害，下回合开始时退出。', color: '#a855f7' };
    default:
      return { name: '无姿态', desc: '当前未处于特殊姿态。', color: '#94a3b8' };
  }
}

export function getOrbZh(type: string): { name: string; desc: string } {
  switch (type) {
    case 'LIGHTNING':
      return { name: '闪电球', desc: '被动：回合结束对随机敌人造成伤害；激发：对随机敌人造成高额伤害。' };
    case 'FROST':
      return { name: '冰霜球', desc: '被动：回合结束获得格挡；激发：获得高额格挡。' };
    case 'DARK':
      return { name: '黑暗球', desc: '被动：回合结束蓄力增加伤害；激发：对当前生命值最低的敌人造成累计伤害。' };
    case 'PLASMA':
      return { name: '等离子球', desc: '被动：回合开始获得 1 点能量；激发：获得 2 点能量（不受集中影响）。' };
    default:
      return { name: '空槽位', desc: '尚未充能任何充能球。' };
  }
}

export function getNeowOptionZh(bonusId?: number, drawbackId?: number): { bonus: string; drawback: string } {
  const bonus = bonusId !== undefined ? (ZH_NEOW_BONUS[bonusId] ?? `祝福 #${bonusId}`) : '';
  const drawback = drawbackId !== undefined && drawbackId > 1 ? (ZH_NEOW_DRAWBACK[drawbackId] ?? '') : '';
  return { bonus, drawback };
}

export function getEventZh(eventName: string): { title: string; summary: string } {
  return ZH_EVENTS[eventName] ?? { title: eventName || '未知事件', summary: '做出你的选择。' };
}

export function formatEventChoice(state: StsGameState, optionIndex: number): { title: string; detail: string } {
  return formatEventOptionZh(state.curEvent, optionIndex, {
    ascension: state.ascension,
    gold: state.gold,
    floor: state.floor,
    screenMeta: state.screenMeta,
    resolveCardName: (enumName, upg) => getCardZh(enumName, !!upg).name,
    resolveRelicName: (enumName) => getRelicZh(enumName).name,
    resolvePotionName: (engName) => getPotionZh(engName).name,
  });
}

export function getRestOptionZh(
  opt: string,
  screenMeta: Record<string, unknown>,
): { title: string; detail: string } {
  const restHeal = typeof screenMeta.restHeal === 'number' ? screenMeta.restHeal : 0;
  const giryaCount = typeof screenMeta.giryaCount === 'number' ? screenMeta.giryaCount : 0;
  switch (opt) {
    case 'REST':
      return { title: '休息', detail: restHeal > 0 ? `回复 ${restHeal} 点生命值（最大生命 30%）` : '无法回复生命（绽放印记）' };
    case 'SMITH':
      return { title: '锻造', detail: '选择牌组中的 1 张牌进行升级' };
    case 'RECALL':
      return { title: '回忆', detail: '获得红宝石钥匙（通往第四幕心脏）' };
    case 'LIFT':
      return { title: '举重', detail: `永久获得 1 点战斗起始力量（当前 ${giryaCount}/3）` };
    case 'TOKE':
      return { title: '吸食', detail: '从牌组中永久移除 1 张牌（宁静烟斗）' };
    case 'DIG':
      return { title: '挖掘', detail: '随机挖掘获得 1 件遗物（铲子）' };
    default:
      return { title: '继续前进', detail: '离开营火返回地图' };
  }
}

export function getCardSelectScreenTitleZh(selectType: string): string {
  switch (selectType) {
    case 'UPGRADE': return '选择要升级的卡牌';
    case 'REMOVE': return '选择要移除的卡牌';
    case 'TRANSFORM': return '选择要变化的卡牌';
    case 'TRANSFORM_UPGRADE': return '选择要变化并升级的卡牌';
    case 'DUPLICATE': return '选择要复制的卡牌';
    case 'OBTAIN': return '选择 1 张加入牌组';
    case 'BOTTLE': return '选择要装瓶（固有）的卡牌';
    case 'BONFIRE_SPIRITS': return '选择要献给篝火灵的卡牌';
    default: return '选择卡牌';
  }
}

export function getCombatSelectTaskZh(task: string, pickCount: number): string {
  switch (task) {
    case 'ARMAMENTS': return '武装：选择 1 张手牌在本场战斗中升级';
    case 'CODEX': return '尼利的宝典：选择 1 张牌洗入抽牌堆（可跳过）';
    case 'DISCOVERY': return '发现：选择 1 张牌加入手牌（本回合 0 费）';
    case 'FOREIGN_INFLUENCE': return '异域影响：选择 1 张攻击牌加入手牌（可跳过）';
    case 'DUAL_WIELD': return '双持：选择 1 张攻击或能力牌复制加入手牌';
    case 'EXHAUST_ONE': return '选择 1 张手牌消耗';
    case 'EXHAUST_MANY': return `选择最多 ${pickCount} 张手牌消耗，点击确认`;
    case 'EXHUME': return '发掘：从消耗堆选择 1 张牌放回手牌';
    case 'FORETHOUGHT': return '深谋远虑：选择 1 张手牌放到抽牌堆底（打出前 0 费）';
    case 'FORETHOUGHT_MANY': return '深谋远虑+：选择任意张手牌放到抽牌堆底（打出前 0 费）';
    case 'GAMBLE': return '赌博筹码：选择任意张手牌弃掉并重新抽取，点击确认';
    case 'HEADBUTT': return '头槌：从弃牌堆选择 1 张牌放到抽牌堆顶';
    case 'HOLOGRAM': return '全息影像：从弃牌堆选择 1 张牌放回手牌';
    case 'LIQUID_MEMORIES_POTION': return '液态记忆：从弃牌堆选择 1 张牌放回手牌（本回合 0 费）';
    case 'MEDITATE': return `冥想：从弃牌堆选择 ${pickCount} 张牌放回手牌并保留`;
    case 'NIGHTMARE': return '梦魇：选择 1 张手牌，下回合将 3 张复制加入手牌';
    case 'RECYCLE': return '回收：选择 1 张手牌消耗并获得等同其耗能的能量';
    case 'SECRET_TECHNIQUE': return '秘技：从抽牌堆选择 1 张技能牌加入手牌';
    case 'SECRET_WEAPON': return '秘密武器：从抽牌堆选择 1 张攻击牌加入手牌';
    case 'SEEK': return '搜寻：从抽牌堆选择 1 张牌加入手牌';
    case 'SETUP': return '部署：选择 1 张手牌放到抽牌堆顶（打出前 0 费）';
    case 'WARCRY': return '战吼：选择 1 张手牌放到抽牌堆顶';
    case 'DISCARD': return `选择 ${pickCount} 张手牌弃置，点击确认`;
    case 'RETAIN': return `选择最多 ${pickCount} 张手牌在本回合保留，点击确认`;
    case 'SCRY': return '占卜：勾选要弃置的抽牌堆顶牌，其余留在牌堆顶';
    case 'OMNISCIENCE': return '全知：从抽牌堆选择 1 张牌连续打出两次并消耗';
    case 'WISH': return '许愿：选择一项愿望效果';
    case 'STANCE_CHOICE': return '姿态药水：选择要进入的姿态';
    default: return '选择一张卡牌';
  }
}
