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
  /** Official Slay the Spire card type label (攻击 / 技能 / 能力 / 状态 / 诅咒) */
  typeLabel: string;
  /** Card frame/header/energy color (official class color: Red / Green / Blue / Purple / Colorless / Curse / Status) */
  accent: string;
  /** Illustration & combat-telegraph theme color (functional/elemental palette) */
  artAccent: string;
  accentSoft: string;
  border: string;
  headerBg: string;
  artBg: string;
  classDot: string;
  className: string;
  colorZh: string;
}

export const RARITY_META: Record<string, { color: string; label: string }> = {
  BASIC: { color: '#9e978b', label: '初始' },
  COMMON: { color: '#b9b2a5', label: '普通' },
  UNCOMMON: { color: '#38bdf8', label: '罕见' },
  RARE: { color: '#eab308', label: '稀有' },
  SPECIAL: { color: '#c084fc', label: '特殊' },
  CURSE: { color: '#a855f7', label: '诅咒' },
};

const CLASS_META: Record<string, { dot: string; name: string; colorZh: string }> = {
  RED: { dot: '#d64545', name: '铁甲战士', colorZh: '红' },
  GREEN: { dot: '#28a86b', name: '静默猎手', colorZh: '绿' },
  BLUE: { dot: '#3288db', name: '故障机器人', colorZh: '蓝' },
  PURPLE: { dot: '#9456de', name: '观者', colorZh: '紫' },
  COLORLESS: { dot: '#94a3b8', name: '无色', colorZh: '无色' },
  CURSE: { dot: '#8b3fd9', name: '诅咒', colorZh: '诅咒' },
};

const TYPE_LABEL_MAP: Record<string, string> = {
  ATTACK: '攻击',
  SKILL: '技能',
  POWER: '能力',
  STATUS: '状态',
  CURSE: '诅咒',
};

const KIND_ART_PALETTE: Record<CardFunctionalKind, string> = {
  attack: '#e64944',
  'attack-aoe': '#f06423',
  block: '#339af0',
  poison: '#2ecc71',
  orb: '#06b6d4',
  stance: '#9775fa',
  tactics: '#20c997',
  power: '#ebb02d',
  status: '#7c8696',
  curse: '#a855f7',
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

function resolveArtAccent(card: CardView, kind: CardFunctionalKind): string {
  const e = card.enumName;
  if (card.type === 'CURSE') return KIND_ART_PALETTE.curse;
  if (card.type === 'STATUS') return KIND_ART_PALETTE.status;

  // Elemental art accents for richer silhouette readability
  if (
    e.includes('FROST') ||
    e.includes('GLACIER') ||
    e.includes('CHILL') ||
    e.includes('BLIZZARD') ||
    e.includes('COOLHEADED') ||
    e.includes('COLD_SNAP')
  ) {
    return '#38bdf8';
  }
  if (
    e.includes('LIGHTNING') ||
    e.includes('ZAP') ||
    e.includes('THUNDER') ||
    e.includes('TEMPEST') ||
    e.includes('ELECTRO') ||
    e.includes('BALL_LIGHTNING')
  ) {
    return '#facc15';
  }
  if (e.includes('DARKNESS') || e.includes('DOOM_AND_GLOOM')) {
    return '#a855f7';
  }
  if (e.includes('PLASMA') || e.includes('FUSION') || e.includes('METEOR')) {
    return '#fb923c';
  }
  if (e.includes('POISON') || e.includes('VENOM') || e.includes('CATALYST') || e.includes('NOXIOUS') || e.includes('CORPSE_EXPLOSION')) {
    return '#2ecc71';
  }
  if (e.includes('WRATH') || e.includes('ERUPTION') || e.includes('TANTRUM') || e.includes('IMMOLATE') || e.includes('FLAME')) {
    return '#f97316';
  }
  if (e.includes('CALM') || e.includes('VIGILANCE') || e.includes('TRANQUILITY') || e.includes('INNER_PEACE')) {
    return '#38bdf8';
  }
  if (e.includes('PRAY') || e.includes('WORSHIP') || e.includes('DEVOTION') || e.includes('BRILLIANCE') || e.includes('BLASPHEMY')) {
    return '#facc15';
  }

  return KIND_ART_PALETTE[kind];
}

export function getCardVisualTheme(card: CardView): CardVisualTheme {
  const kind = resolveCardKind(card);
  const typeLabel = TYPE_LABEL_MAP[card.type] ?? '技能';
  const cls =
    card.type === 'CURSE'
      ? CLASS_META.CURSE
      : card.type === 'STATUS'
        ? { dot: '#7c8696', name: '状态', colorZh: '状态' }
        : (CLASS_META[card.color] ?? CLASS_META.COLORLESS);
  const accent = cls.dot;
  const artAccent = resolveArtAccent(card, kind);

  return {
    kind,
    typeLabel,
    accent,
    artAccent,
    accentSoft: `color-mix(in srgb, ${accent} 16%, transparent)`,
    border: `color-mix(in srgb, ${accent} 52%, transparent)`,
    headerBg: `linear-gradient(135deg, color-mix(in srgb, ${accent} 24%, transparent) 0%, color-mix(in srgb, ${accent} 8%, transparent) 100%)`,
    artBg: `radial-gradient(ellipse at 50% 44%, color-mix(in srgb, ${artAccent} 26%, transparent) 0%, color-mix(in srgb, ${artAccent} 9%, transparent) 66%, transparent 100%)`,
    classDot: cls.dot,
    className: cls.name,
    colorZh: cls.colorZh,
  };
}
