export type MonsterSpecies =
  | 'slime'
  | 'cultist'
  | 'beast'
  | 'construct'
  | 'bandit'
  | 'spectral'
  | 'boss'
  | 'heart';

export interface MonsterVisualTheme {
  species: MonsterSpecies;
  speciesLabel: string;
  accent: string;
  accentSoft: string;
  border: string;
  bgTint: string;
}

export interface ActAtmosphere {
  act: number;
  name: string;
  primaryGlow: string;
  secondaryGlow: string;
  archColor: string;
}

const SPECIES_PALETTE: Record<MonsterSpecies, { label: string; accent: string }> = {
  slime: { label: '粘液异体', accent: '#22c55e' },
  cultist: { label: '狂信教团', accent: '#8b5cf6' },
  beast: { label: '荒野异兽', accent: '#ea580c' },
  construct: { label: '古代构装', accent: '#06b6d4' },
  bandit: { label: '地精匪帮', accent: '#dc2626' },
  spectral: { label: '幽冥魔灵', accent: '#c026d3' },
  boss: { label: '塔层首领', accent: '#f59e0b' },
  heart: { label: '腐化核心', accent: '#e11d48' },
};

const MONSTER_SPECIES_MAP: Record<string, MonsterSpecies> = {
  // Heart
  CORRUPT_HEART: 'heart',

  // Act 1-3 Bosses
  SLIME_BOSS: 'boss',
  THE_GUARDIAN: 'boss',
  HEXAGHOST: 'boss',
  BRONZE_AUTOMATON: 'boss',
  THE_CHAMP: 'boss',
  THE_COLLECTOR: 'boss',
  AWAKENED_ONE: 'boss',
  TIME_EATER: 'boss',
  DONU: 'boss',
  DECA: 'boss',

  // Slimes
  ACID_SLIME_L: 'slime',
  ACID_SLIME_M: 'slime',
  ACID_SLIME_S: 'slime',
  SPIKE_SLIME_L: 'slime',
  SPIKE_SLIME_M: 'slime',
  SPIKE_SLIME_S: 'slime',

  // Cultists & Ritualists
  CULTIST: 'cultist',
  CHOSEN: 'cultist',
  BYRD: 'cultist',
  MYSTIC: 'cultist',

  // Beasts & Organic Horrors
  JAW_WORM: 'beast',
  RED_LOUSE: 'beast',
  GREEN_LOUSE: 'beast',
  FUNGI_BEAST: 'beast',
  SHELLED_PARASITE: 'beast',
  SNAKE_PLANT: 'beast',
  SNECKO: 'beast',
  THE_MAW: 'beast',
  SPIRE_GROWTH: 'beast',
  WRITHING_MASS: 'beast',
  LAGAVULIN: 'beast',
  DARKLING: 'beast',

  // Constructs & Guardians
  SENTRY: 'construct',
  SPHERIC_GUARDIAN: 'construct',
  BRONZE_ORB: 'construct',
  ORB_WALKER: 'construct',
  EXPLODER: 'construct',
  REPULSOR: 'construct',
  SPIKER: 'construct',
  SPIRE_SHIELD: 'construct',
  SPIRE_SPEAR: 'construct',

  // Bandits, Gremlins & Slavers
  FAT_GREMLIN: 'bandit',
  MAD_GREMLIN: 'bandit',
  SHIELD_GREMLIN: 'bandit',
  SNEAKY_GREMLIN: 'bandit',
  GREMLIN_WIZARD: 'bandit',
  GREMLIN_NOB: 'bandit',
  GREMLIN_LEADER: 'bandit',
  LOOTER: 'bandit',
  MUGGER: 'bandit',
  BLUE_SLAVER: 'bandit',
  RED_SLAVER: 'bandit',
  TASKMASTER: 'bandit',
  BEAR: 'bandit',
  POINTY: 'bandit',
  ROMEO: 'bandit',
  CENTURION: 'bandit',

  // Spectral & Arcane Entities
  BOOK_OF_STABBING: 'spectral',
  TORCH_HEAD: 'spectral',
  NEMESIS: 'spectral',
  TRANSIENT: 'spectral',
  GIANT_HEAD: 'spectral',
  REPTOMANCER: 'spectral',
  DAGGER: 'spectral',
};

function resolveMonsterSpecies(enumName: string): MonsterSpecies {
  const direct = MONSTER_SPECIES_MAP[enumName];
  if (direct) return direct;

  if (enumName.includes('HEART')) return 'heart';
  if (enumName.includes('BOSS')) return 'boss';
  if (enumName.includes('SLIME')) return 'slime';
  if (enumName.includes('GREMLIN') || enumName.includes('SLAVER')) return 'bandit';
  if (enumName.includes('CULTIST') || enumName.includes('CHOSEN')) return 'cultist';
  if (enumName.includes('ORB') || enumName.includes('SENTRY') || enumName.includes('SPIRE_')) {
    return 'construct';
  }
  if (enumName.includes('GHOST') || enumName.includes('NEMESIS') || enumName.includes('BOOK')) {
    return 'spectral';
  }
  return 'beast';
}

export function getMonsterVisualTheme(enumName: string): MonsterVisualTheme {
  const species = resolveMonsterSpecies(enumName);
  const { label: speciesLabel, accent } = SPECIES_PALETTE[species];

  return {
    species,
    speciesLabel,
    accent,
    accentSoft: `color-mix(in srgb, ${accent} 16%, transparent)`,
    border: `color-mix(in srgb, ${accent} 44%, var(--glass-border))`,
    bgTint: `linear-gradient(168deg, color-mix(in srgb, ${accent} 9%, var(--glass-bg-strong)) 0%, var(--glass-bg-strong) 52%, var(--glass-bg-strong) 100%)`,
  };
}

const ACT_ATMOSPHERES: Record<number, ActAtmosphere> = {
  1: {
    act: 1,
    name: '塔底',
    primaryGlow: 'rgba(217, 119, 6, 0.13)',
    secondaryGlow: 'rgba(34, 150, 98, 0.09)',
    archColor: '#a89474',
  },
  2: {
    act: 2,
    name: '城市',
    primaryGlow: 'rgba(212, 162, 68, 0.13)',
    secondaryGlow: 'rgba(56, 130, 184, 0.09)',
    archColor: '#c49a52',
  },
  3: {
    act: 3,
    name: '深处',
    primaryGlow: 'rgba(139, 92, 246, 0.13)',
    secondaryGlow: 'rgba(6, 182, 212, 0.09)',
    archColor: '#8b7cc8',
  },
  4: {
    act: 4,
    name: '终幕',
    primaryGlow: 'rgba(225, 29, 72, 0.14)',
    secondaryGlow: 'rgba(147, 51, 234, 0.09)',
    archColor: '#c84b64',
  },
};

export function getActAtmosphere(act: number): ActAtmosphere {
  if (act <= 1) return ACT_ATMOSPHERES[1];
  if (act === 2) return ACT_ATMOSPHERES[2];
  if (act === 3) return ACT_ATMOSPHERES[3];
  return ACT_ATMOSPHERES[4];
}
