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
  /** Card color accent (Red / Green / Blue / Purple / Colorless / Curse / Status) */
  accent: string;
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
  RED: { dot: '#e04843', name: '铁甲战士', colorZh: '红' },
  GREEN: { dot: '#27b86f', name: '静默猎手', colorZh: '绿' },
  BLUE: { dot: '#2e94ea', name: '故障机器人', colorZh: '蓝' },
  PURPLE: { dot: '#9b5de5', name: '观者', colorZh: '紫' },
  COLORLESS: { dot: '#94a3b8', name: '无色', colorZh: '无色' },
  CURSE: { dot: '#9333ea', name: '诅咒', colorZh: '诅咒' },
};

const TYPE_LABEL_MAP: Record<string, string> = {
  ATTACK: '攻击',
  SKILL: '技能',
  POWER: '能力',
  STATUS: '状态',
  CURSE: '诅咒',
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
  const typeLabel = TYPE_LABEL_MAP[card.type] ?? '技能';
  const cls =
    card.type === 'CURSE'
      ? CLASS_META.CURSE
      : card.type === 'STATUS'
        ? { dot: '#7c8696', name: '状态', colorZh: '状态' }
        : (CLASS_META[card.color] ?? CLASS_META.COLORLESS);
  const accent = cls.dot;

  return {
    kind,
    typeLabel,
    accent,
    accentSoft: `color-mix(in srgb, ${accent} 18%, transparent)`,
    border: `color-mix(in srgb, ${accent} 58%, transparent)`,
    headerBg: `linear-gradient(135deg, color-mix(in srgb, ${accent} 28%, transparent) 0%, color-mix(in srgb, ${accent} 10%, transparent) 100%)`,
    artBg: `radial-gradient(ellipse at 50% 44%, color-mix(in srgb, ${accent} 26%, transparent) 0%, color-mix(in srgb, ${accent} 10%, transparent) 66%, transparent 100%)`,
    classDot: cls.dot,
    className: cls.name,
    colorZh: cls.colorZh,
  };
}
