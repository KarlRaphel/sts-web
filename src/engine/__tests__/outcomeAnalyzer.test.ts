import { describe, expect, it } from 'vitest';
import { analyzeNonCombatOutcome } from '../outcomeAnalyzer.ts';
import type { DeckCardView, StsGameState } from '../types.ts';

const STRIKE: DeckCardView = {
  id: 1,
  enumName: 'STRIKE_RED',
  name: 'Strike',
  upgraded: false,
  type: 'ATTACK',
  rarity: 'BASIC',
  color: 'RED',
  cost: 1,
  xCost: false,
  exhaust: false,
  ethereal: false,
  innate: false,
  retain: false,
  aoe: false,
  target: true,
  baseDamage: 6,
  baseBlock: 0,
  hits: 1,
  deckIndex: 0,
  misc: 0,
  bottled: false,
};

const STRIKE_PLUS: DeckCardView = { ...STRIKE, upgraded: true, name: 'Strike+', baseDamage: 9 };

const POMMEL: DeckCardView = {
  ...STRIKE,
  id: 2,
  enumName: 'POMMEL_STRIKE',
  name: 'Pommel Strike',
  rarity: 'COMMON',
  baseDamage: 9,
};

function makeState(patch: Partial<StsGameState>): StsGameState {
  return {
    initialized: true,
    seed: '1',
    seedString: 'TEST1',
    character: 0,
    characterName: 'IRONCLAD',
    ascension: 0,
    finalAct: true,
    steps: 1,
    done: false,
    won: false,
    lost: false,
    hp: 70,
    maxHp: 80,
    gold: 99,
    floor: 2,
    act: 1,
    boss: 'SLIME_BOSS',
    keys: { red: false, green: false, blue: false },
    screen: 'EVENT_SCREEN',
    inBattle: false,
    curRoom: 'EVENT',
    curEvent: 'Scrap Ooze',
    screenMeta: {},
    map: { curX: 0, curY: 1, burningEliteX: -1, burningEliteY: -1, nodes: [] },
    deck: [STRIKE],
    relics: [{ id: 0, enumName: 'BURNING_BLOOD', name: 'Burning Blood', tier: 'Starter', counter: -1 }],
    potions: [
      { slot: 0, empty: true, id: 0, name: '', needsTarget: false, canDrink: false, canDiscard: false, drinkActionBase: 50, discardActionId: 75, validTargets: [] },
    ],
    choices: [],
    multiSelect: { active: false },
    validActions: [],
    ...patch,
  };
}

describe('analyzeNonCombatOutcome', () => {
  it('detects card upgrade before -> after pairs', () => {
    const prev = makeState({ screen: 'CARD_SELECT', deck: [STRIKE] });
    const next = makeState({ screen: 'MAP_SCREEN', deck: [STRIKE_PLUS] });
    const out = analyzeNonCombatOutcome(prev, next, 81);
    expect(out).not.toBeNull();
    expect(out?.tone).toBe('upgrade');
    expect(out?.upgradedPairs).toHaveLength(1);
    expect(out?.upgradedPairs[0].before.upgraded).toBe(false);
    expect(out?.upgradedPairs[0].after.upgraded).toBe(true);
  });

  it('detects card transform before -> after pairs', () => {
    const prev = makeState({ screen: 'CARD_SELECT', deck: [STRIKE] });
    const next = makeState({ screen: 'MAP_SCREEN', deck: [POMMEL] });
    const out = analyzeNonCombatOutcome(prev, next, 81);
    expect(out).not.toBeNull();
    expect(out?.tone).toBe('transform');
    expect(out?.transformedPairs).toHaveLength(1);
    expect(out?.transformedPairs[0].before.enumName).toBe('STRIKE_RED');
    expect(out?.transformedPairs[0].after.enumName).toBe('POMMEL_STRIKE');
  });

  it('explains Scrap Ooze reach-in failure clearly when HP drops without relic', () => {
    const prev = makeState({ screen: 'EVENT_SCREEN', curEvent: 'Scrap Ooze', hp: 70 });
    const next = makeState({ screen: 'EVENT_SCREEN', curEvent: 'Scrap Ooze', hp: 65 });
    const out = analyzeNonCombatOutcome(prev, next, 81);
    expect(out).not.toBeNull();
    expect(out?.tone).toBe('danger');
    expect(out?.title).toContain('未能摸到遗物');
    expect(out?.stats.some((s) => s.label.includes('失去 5 生命'))).toBe(true);
  });

  it('suppresses noisy popups on ordinary map navigation and normal reward gold pickup', () => {
    const mapPrev = makeState({ screen: 'MAP_SCREEN' });
    const mapNext = makeState({ screen: 'EVENT_SCREEN' });
    expect(analyzeNonCombatOutcome(mapPrev, mapNext, 81)).toBeNull();

    const rewPrev = makeState({ screen: 'REWARDS', gold: 99 });
    const rewNext = makeState({ screen: 'REWARDS', gold: 120 });
    expect(analyzeNonCombatOutcome(rewPrev, rewNext, 81)).toBeNull();
  });
});
