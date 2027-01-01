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

export interface RarityVisualMeta {
  color: string;
  label: string;
  /** Authentic STS top banner ribbon gradient (Iron / Cerulean / Burnished Gold) */
  bannerBg: string;
  bannerBorder: string;
  /** Portrait frame bevel rim color */
  portraitRim: string;
  /** Type pill ribbon gradient */
  typePillBg: string;
}

export interface CardVisualTheme {
  kind: CardFunctionalKind;
  /** Official Slay the Spire card type label (攻击 / 技能 / 能力 / 状态 / 诅咒) */
  typeLabel: string;
  /** Official class accent color */
  accent: string;
  /** Illustration & combat-telegraph accent */
  artAccent: string;
  accentSoft: string;
  /** Authentic STS class-colored card body surface */
  frameBg: string;
  frameBorder: string;
  /** Authentic STS class-colored energy orb gradient */
  orbBg: string;
  orbRim: string;
  /** Dark recessed description text well */
  textWellBg: string;
  border: string;
  headerBg: string;
  artBg: string;
  classDot: string;
  className: string;
  colorZh: string;
}

export const RARITY_META: Record<string, RarityVisualMeta> = {
  BASIC: {
    color: '#9e9c98',
    label: '初始',
    bannerBg: 'linear-gradient(180deg, #8a8884 0%, #5f5e5b 55%, #464543 100%)',
    bannerBorder: '#b8b5ae',
    portraitRim: '#9b9891',
    typePillBg: 'linear-gradient(180deg, #74726e 0%, #4d4c49 100%)',
  },
  COMMON: {
    color: '#a8a6a0',
    label: '普通',
    bannerBg: 'linear-gradient(180deg, #918e88 0%, #65635f 55%, #4b4a47 100%)',
    bannerBorder: '#c2bfb8',
    portraitRim: '#a3a098',
    typePillBg: 'linear-gradient(180deg, #787671 0%, #504f4c 100%)',
  },
  UNCOMMON: {
    color: '#4fc3f7',
    label: '罕见',
    bannerBg: 'linear-gradient(180deg, #56b5d9 0%, #2b799c 55%, #1c536d 100%)',
    bannerBorder: '#9ae2fb',
    portraitRim: '#5bc3e8',
    typePillBg: 'linear-gradient(180deg, #3e93b8 0%, #225c78 100%)',
  },
  RARE: {
    color: '#f5c542',
    label: '稀有',
    bannerBg: 'linear-gradient(180deg, #f2c85b 0%, #c68d24 55%, #8d5e10 100%)',
    bannerBorder: '#fce69c',
    portraitRim: '#e9ba44',
    typePillBg: 'linear-gradient(180deg, #d89f2c 0%, #936413 100%)',
  },
  SPECIAL: {
    color: '#c084fc',
    label: '特殊',
    bannerBg: 'linear-gradient(180deg, #8b8299 0%, #5b5268 55%, #413a4b 100%)',
    bannerBorder: '#c8bfd6',
    portraitRim: '#9d93ad',
    typePillBg: 'linear-gradient(180deg, #726880 0%, #4b4456 100%)',
  },
  CURSE: {
    color: '#7c52a8',
    label: '诅咒',
    bannerBg: 'linear-gradient(180deg, #574b63 0%, #372f40 55%, #251f2b 100%)',
    bannerBorder: '#88789a',
    portraitRim: '#6d5e7d',
    typePillBg: 'linear-gradient(180deg, #4b4057 0%, #2d2536 100%)',
  },
};

interface ClassVisualPalette {
  dot: string;
  name: string;
  colorZh: string;
  frameBg: string;
  frameBorder: string;
  orbBg: string;
  orbRim: string;
  textWellBg: string;
}

const CLASS_META: Record<string, ClassVisualPalette> = {
  RED: {
    dot: '#d9483b',
    name: '铁甲战士',
    colorZh: '红',
    frameBg: 'linear-gradient(180deg, #7e2b24 0%, #5a1c17 52%, #3c110e 100%)',
    frameBorder: '#a84f3e',
    orbBg: 'radial-gradient(circle at 34% 28%, #ff9966 0%, #d93c28 54%, #7a140c 100%)',
    orbRim: '#f3b77d',
    textWellBg: 'linear-gradient(180deg, rgba(28, 12, 11, 0.78) 0%, rgba(20, 8, 8, 0.90) 100%)',
  },
  GREEN: {
    dot: '#28a86b',
    name: '静默猎手',
    colorZh: '绿',
    frameBg: 'linear-gradient(180deg, #245c3c 0%, #183e29 52%, #102a1c 100%)',
    frameBorder: '#4e9168',
    orbBg: 'radial-gradient(circle at 34% 28%, #8cf2a7 0%, #27a359 54%, #10522c 100%)',
    orbRim: '#a9e6b8',
    textWellBg: 'linear-gradient(180deg, rgba(10, 26, 17, 0.78) 0%, rgba(7, 18, 12, 0.90) 100%)',
  },
  BLUE: {
    dot: '#3288db',
    name: '故障机器人',
    colorZh: '蓝',
    frameBg: 'linear-gradient(180deg, #264d70 0%, #193550 52%, #102336 100%)',
    frameBorder: '#5587b3',
    orbBg: 'radial-gradient(circle at 34% 28%, #8ae3ff 0%, #2889cf 54%, #10416e 100%)',
    orbRim: '#9ed8f7',
    textWellBg: 'linear-gradient(180deg, rgba(10, 21, 34, 0.78) 0%, rgba(7, 15, 25, 0.90) 100%)',
  },
  PURPLE: {
    dot: '#9456de',
    name: '观者',
    colorZh: '紫',
    frameBg: 'linear-gradient(180deg, #5d2b7a 0%, #411b58 52%, #2a103a 100%)',
    frameBorder: '#9d68bd',
    orbBg: 'radial-gradient(circle at 34% 28%, #e2a8ff 0%, #8f45cc 54%, #4c1775 100%)',
    orbRim: '#e0b7f5',
    textWellBg: 'linear-gradient(180deg, rgba(24, 10, 34, 0.78) 0%, rgba(16, 7, 24, 0.90) 100%)',
  },
  COLORLESS: {
    dot: '#94a3b8',
    name: '无色',
    colorZh: '无色',
    frameBg: 'linear-gradient(180deg, #575c66 0%, #3d414a 52%, #282b32 100%)',
    frameBorder: '#8d93a1',
    orbBg: 'radial-gradient(circle at 34% 28%, #eef2f7 0%, #8d96a6 54%, #474d59 100%)',
    orbRim: '#d5dbe6',
    textWellBg: 'linear-gradient(180deg, rgba(19, 21, 26, 0.78) 0%, rgba(13, 15, 19, 0.90) 100%)',
  },
  CURSE: {
    dot: '#8b3fd9',
    name: '诅咒',
    colorZh: '诅咒',
    frameBg: 'linear-gradient(180deg, #36303d 0%, #242029 52%, #17141b 100%)',
    frameBorder: '#655975',
    orbBg: 'radial-gradient(circle at 34% 28%, #9b8cab 0%, #4d4159 54%, #201a26 100%)',
    orbRim: '#9486a3',
    textWellBg: 'linear-gradient(180deg, rgba(14, 12, 18, 0.84) 0%, rgba(9, 7, 12, 0.94) 100%)',
  },
  STATUS: {
    dot: '#7c8696',
    name: '状态',
    colorZh: '状态',
    frameBg: 'linear-gradient(180deg, #4b5059 0%, #343840 52%, #21242a 100%)',
    frameBorder: '#7e8591',
    orbBg: 'radial-gradient(circle at 34% 28%, #c9cfd9 0%, #6f7682 54%, #383c45 100%)',
    orbRim: '#b5bcc7',
    textWellBg: 'linear-gradient(180deg, rgba(17, 19, 23, 0.82) 0%, rgba(11, 13, 16, 0.92) 100%)',
  },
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
        ? CLASS_META.STATUS
        : (CLASS_META[card.color] ?? CLASS_META.COLORLESS);
  const accent = cls.dot;
  const artAccent = resolveArtAccent(card, kind);

  return {
    kind,
    typeLabel,
    accent,
    artAccent,
    accentSoft: `color-mix(in srgb, ${accent} 18%, transparent)`,
    frameBg: cls.frameBg,
    frameBorder: cls.frameBorder,
    orbBg: cls.orbBg,
    orbRim: cls.orbRim,
    textWellBg: cls.textWellBg,
    border: cls.frameBorder,
    headerBg: `linear-gradient(135deg, color-mix(in srgb, ${accent} 24%, transparent) 0%, color-mix(in srgb, ${accent} 8%, transparent) 100%)`,
    artBg: `radial-gradient(ellipse at 50% 44%, color-mix(in srgb, ${artAccent} 26%, transparent) 0%, color-mix(in srgb, ${artAccent} 9%, transparent) 66%, transparent 100%)`,
    classDot: cls.dot,
    className: cls.name,
    colorZh: cls.colorZh,
  };
}
