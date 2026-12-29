import type { CardView } from '../../engine/types.ts';

export type CardFunctionalKind =
  | 'attack'
  | 'attack-aoe'
  | 'block'
  | 'poison'
  | 'orb'
  | 'stance'
  | 'tactics'
  | 'power'
  | 'status'
  | 'curse';

export interface CardVisualTheme {
  kind: CardFunctionalKind;
  kindLabel: string;
  accent: string;
  accentSoft: string;
  border: string;
  headerBg: string;
  artBg: string;
  classDot: string;
  className: string;
}

export const RARITY_META: Record<string, { color: string; label: string }> = {
  BASIC: { color: '#9e978b', label: '初始' },
  COMMON: { color: '#b9b2a5', label: '普通' },
  UNCOMMON: { color: '#38bdf8', label: '罕见' },
  RARE: { color: '#eab308', label: '稀有' },
  SPECIAL: { color: '#c084fc', label: '特殊' },
  CURSE: { color: '#a855f7', label: '诅咒' },
};

const CLASS_META: Record<string, { dot: string; name: string }> = {
  RED: { dot: '#dc3b3e', name: '铁甲' },
  GREEN: { dot: '#24ad69', name: '猎手' },
  BLUE: { dot: '#2e86de', name: '机器人' },
  PURPLE: { dot: '#9855ea', name: '观者' },
  COLORLESS: { dot: '#a8a29e', name: '无色' },
  CURSE: { dot: '#9333ea', name: '诅咒' },
};

const KIND_PALETTE: Record<CardFunctionalKind, { label: string; accent: string }> = {
  attack: { label: '攻击', accent: '#e04843' },
  'attack-aoe': { label: '群攻', accent: '#ea580c' },
  block: { label: '防御', accent: '#2e94ea' },
  poison: { label: '毒素', accent: '#22c55e' },
  orb: { label: '充能', accent: '#06b6d4' },
  stance: { label: '姿态', accent: '#8b5cf6' },
  tactics: { label: '战术', accent: '#14b8a6' },
  power: { label: '能力', accent: '#e5a124' },
  status: { label: '状态', accent: '#7c8696' },
  curse: { label: '诅咒', accent: '#a855f7' },
};

const POISON_SKILL_SET = new Set<string>([
  'CATALYST',
  'BOUNCING_FLASK',
  'DEADLY_POISON',
  'CRIPPLING_CLOUD',
  'CORPSE_EXPLOSION',
]);

const ORB_SKILL_SET = new Set<string>([
  'ZAP',
  'DUALCAST',
  'COOLHEADED',
  'GLACIER',
  'CHILL',
  'CHAOS',
  'RAINBOW',
  'TEMPEST',
  'DARKNESS',
  'FUSION',
  'RECURSION',
  'CONSUME',
  'MULTI_CAST',
  'FISSION',
  'REPROGRAM',
]);

const STANCE_SKILL_SET = new Set<string>([
  'VIGILANCE',
  'CRESCENDO',
  'TRANQUILITY',
  'EMPTY_MIND',
  'INNER_PEACE',
  'INDIGNATION',
  'PROSTRATE',
  'PRAY',
  'WORSHIP',
  'BLASPHEMY',
  'THIRD_EYE',
  'MEDITATE',
  'SIMMERING_FURY',
  'MIRACLE',
  'INSIGHT',
  'ALPHA',
  'BETA',
  'COLLECT',
  'PRESSURE_POINTS',
  'JUDGMENT',
]);

const EXTRA_BLOCK_SKILL_SET = new Set<string>([
  'ENTRENCH',
  'APPARITION',
  'PANIC_BUTTON',
  'ESCAPE_PLAN',
  'SPIRIT_SHIELD',
  'STACK',
]);

function resolveCardKind(card: CardView): CardFunctionalKind {
  if (card.type === 'CURSE') return 'curse';
  if (card.type === 'STATUS') return 'status';
  if (card.type === 'POWER') return 'power';
  if (card.type === 'ATTACK') {
    return card.aoe ? 'attack-aoe' : 'attack';
  }

  const e = card.enumName;

  if (POISON_SKILL_SET.has(e) || e.includes('POISON') || e.includes('VENOM')) {
    return 'poison';
  }

  if (ORB_SKILL_SET.has(e)) {
    return 'orb';
  }

  if (STANCE_SKILL_SET.has(e) || e.includes('CALM') || e.includes('WRATH')) {
    return 'stance';
  }

  if (card.baseBlock > 0 || EXTRA_BLOCK_SKILL_SET.has(e)) {
    return 'block';
  }

  return 'tactics';
}

export function getCardVisualTheme(card: CardView): CardVisualTheme {
  const kind = resolveCardKind(card);
  const { label: kindLabel, accent } = KIND_PALETTE[kind];
  const cls = CLASS_META[card.color] ?? CLASS_META.COLORLESS;

  return {
    kind,
    kindLabel,
    accent,
    accentSoft: `color-mix(in srgb, ${accent} 16%, transparent)`,
    border: `color-mix(in srgb, ${accent} 44%, transparent)`,
    headerBg: `linear-gradient(135deg, color-mix(in srgb, ${accent} 22%, transparent) 0%, color-mix(in srgb, ${accent} 7%, transparent) 100%)`,
    artBg: `radial-gradient(ellipse at 50% 44%, color-mix(in srgb, ${accent} 24%, transparent) 0%, color-mix(in srgb, ${accent} 8%, transparent) 66%, transparent 100%)`,
    classDot: cls.dot,
    className: cls.name,
  };
}
