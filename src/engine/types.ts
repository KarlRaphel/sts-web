export type CharacterName = 'IRONCLAD' | 'SILENT' | 'DEFECT' | 'WATCHER';

export type ScreenName =
  | 'INVALID'
  | 'EVENT_SCREEN'
  | 'REWARDS'
  | 'BOSS_RELIC_REWARDS'
  | 'CARD_SELECT'
  | 'MAP_SCREEN'
  | 'TREASURE_ROOM'
  | 'REST_ROOM'
  | 'SHOP_ROOM'
  | 'BATTLE';

export type StanceName = 'NEUTRAL' | 'CALM' | 'WRATH' | 'DIVINITY';
export type OrbTypeName = 'EMPTY' | 'DARK' | 'FROST' | 'PLASMA' | 'LIGHTNING';

export interface CardView {
  id: number;
  enumName: string;
  name: string;
  type: string;
  rarity: string;
  color: string;
  upgraded: boolean;
  cost: number;
  xCost: boolean;
  target: boolean;
  exhaust: boolean;
  retain: boolean;
  ethereal: boolean;
  innate: boolean;
  baseDamage: number;
  baseBlock: number;
  hits: number;
  aoe: boolean;
}

export interface DeckCardView extends CardView {
  deckIndex: number;
  misc: number;
  bottled: boolean;
}

export interface HandCardView extends CardView {
  handIndex: number;
  uniqueId: number;
  costForTurn: number;
  specialData: number;
  needsTarget: boolean;
  picked: boolean;
  playable: boolean;
  playActionBase: number;
  validTargets: number[];
  previewDamage: number[];
  previewBlock: number;
}

export interface RelicView {
  id: number;
  enumName: string;
  name: string;
  tier: string;
  counter: number;
}

export interface PotionView {
  slot: number;
  empty: boolean;
  id: number;
  name: string;
  needsTarget: boolean;
  canDrink: boolean;
  canDiscard: boolean;
  drinkActionBase: number;
  discardActionId: number;
  validTargets: number[];
}

export interface MapNodeView {
  x: number;
  y: number;
  room: string;
  symbol: string;
  edges: number[];
}

export interface MapView {
  curX: number;
  curY: number;
  burningEliteX: number;
  burningEliteY: number;
  nodes: MapNodeView[];
}

export interface PowerView {
  id: number;
  name: string;
  amount: number;
  flagOnly?: boolean;
}

export interface OrbView {
  type: OrbTypeName;
  passive: number;
  evoke: number;
}

export interface MonsterView {
  slot: number;
  id: number;
  enumName: string;
  hp: number;
  maxHp: number;
  block: number;
  gone: boolean;
  halfDead: boolean;
  targetable: boolean;
  intent: string;
  intentDamage: number;
  intentHits: number;
  powers: PowerView[];
}

export interface BattleView {
  turn: number;
  encounter: string;
  inputState: 'PLAYER_NORMAL' | 'CARD_SELECT';
  selectTask: string;
  selectPickCount: number;
  canEndTurn: boolean;
  endTurnActionId: number;
  hideIntents?: boolean;
  drawPileOrdered?: boolean;
  player: {
    hp: number;
    maxHp: number;
    block: number;
    energy: number;
    energyPerTurn?: number;
    stance: StanceName;
    orbSlots: number;
    orbs: OrbView[];
    powers: PowerView[];
    classStats: {
      storm: number;
      heatsinks: number;
      machineLearning: number;
      selfRepair: number;
      lightningChanneled: number;
      frostChanneled: number;
      mentalFortress: number;
      rushdown: number;
      retainAmount: number;
      nightmares: Array<{ card: CardView; count: number }>;
    };
  };
  monsters: MonsterView[];
  hand: HandCardView[];
  drawPile: CardView[];
  discardPile: CardView[];
  exhaustPile: CardView[];
}

export interface ChoiceView {
  index: number;
  actionId: number;
  kind: string;
  valid: boolean;
  picked?: boolean;
  card?: CardView;
  upgradedCard?: CardView;
  relic?: { id: number; enumName: string; name: string };
  potion?: { id: number; name: string };
  gold?: number;
  price?: number;
  onSale?: boolean;
  rewardGroup?: number;
  key?: 'EMERALD' | 'SAPPHIRE';
  x?: number;
  y?: number;
  room?: string;
  bonus?: string;
  drawback?: string;
  bonusId?: number;
  drawbackId?: number;
  restOption?: string;
  chest?: string;
  stance?: 'WRATH' | 'CALM';
  deckIdx?: number;
  faceDown?: boolean;
  isFirstPick?: boolean;
}

export interface MultiSelectView {
  active: boolean;
  task?: string;
  pickCount?: number;
  picked?: number[];
  canConfirm?: boolean;
  confirmActionId?: number;
}

export interface StsGameState {
  initialized: boolean;
  seed: string;
  seedString: string;
  character: number;
  characterName: CharacterName;
  ascension: number;
  finalAct: boolean;
  steps: number;
  done: boolean;
  won: boolean;
  lost: boolean;
  hp: number;
  maxHp: number;
  gold: number;
  floor: number;
  act: number;
  boss: string;
  keys: { red: boolean; green: boolean; blue: boolean };
  screen: ScreenName;
  inBattle: boolean;
  curRoom: string;
  curEvent: string;
  screenMeta: Record<string, unknown>;
  map: MapView;
  deck: DeckCardView[];
  relics: RelicView[];
  potions: PotionView[];
  choices: ChoiceView[];
  multiSelect: MultiSelectView;
  validActions: number[];
  battle?: BattleView;
}

export interface RunSavePayload {
  schemaVersion: 1;
  seed: string;
  seedString: string;
  character: number;
  ascension: number;
  finalAct: boolean;
  actions: number[];
}

export interface CatalogPayload {
  cards: Array<{
    id: number;
    enumName: string;
    name: string;
    type: string;
    rarity: string;
    color: string;
    cost: [number, number];
    baseDamage: [number, number];
    baseBlock: [number, number];
  }>;
  relics: Array<{
    id: number;
    enumName: string;
    name: string;
    tier: string;
  }>;
  potions: Array<{
    id: number;
    name: string;
    needsTarget: boolean;
  }>;
}
