import type { SfxKind } from '../audio/synth.ts';
import type { StsGameState } from './types.ts';

export type FloatTarget = 'player' | number;

export interface FloatPopup {
  id: number;
  target: FloatTarget;
  text: string;
  tone: 'damage' | 'block' | 'heal' | 'buff' | 'gold' | 'orb' | 'stance';
}

export interface RunLogEntry {
  id: number;
  floor: number;
  turn?: number;
  text: string;
  tone: 'info' | 'damage' | 'block' | 'heal' | 'reward' | 'danger';
}

export interface DiffResult {
  popups: FloatPopup[];
  logs: RunLogEntry[];
  sfx: SfxKind[];
}

let seq = 1;

export function diffStates(
  prev: StsGameState | null,
  next: StsGameState,
  actionId: number,
  nameResolvers?: {
    cardName?: (enumName: string, upgraded: boolean) => string;
    monsterName?: (enumName: string) => string;
    relicName?: (enumName: string) => string;
    potionName?: (engName: string) => string;
  },
): DiffResult {
  const popups: FloatPopup[] = [];
  const logs: RunLogEntry[] = [];
  const sfxList: SfxKind[] = [];

  if (!prev) return { popups, logs, sfx: sfxList };

  const cardLabel = (enumName: string, upg: boolean, fallback: string) =>
    nameResolvers?.cardName ? nameResolvers.cardName(enumName, upg) : `${fallback}${upg ? '+' : ''}`;
  const monsterLabel = (enumName: string) =>
    nameResolvers?.monsterName ? nameResolvers.monsterName(enumName) : enumName;

  const pushLog = (text: string, tone: RunLogEntry['tone'], turn?: number) => {
    logs.push({ id: seq++, floor: next.floor, turn, text, tone });
  };

  // Detect played card or potion or end turn
  if (prev.inBattle && prev.battle) {
    const turn = prev.battle.turn + 1;
    if (actionId >= 0 && actionId < 50) {
      const handIdx = Math.floor(actionId / 5);
      const card = prev.battle.hand[handIdx];
      if (card) {
        const cn = cardLabel(card.enumName, card.upgraded, card.name);
        pushLog(`打出「${cn}」`, card.type === 'ATTACK' ? 'damage' : card.type === 'POWER' ? 'reward' : 'info', turn);
        if (card.type === 'ATTACK') sfxList.push('attack');
        else if (card.type === 'POWER') sfxList.push('power');
        else if (card.baseBlock > 0) sfxList.push('block');
        else sfxList.push('draw');
      }
    } else if (actionId >= 50 && actionId < 75) {
      const slot = Math.floor((actionId - 50) / 5);
      const pot = prev.potions[slot];
      if (pot && !pot.empty) {
        const pn = nameResolvers?.potionName ? nameResolvers.potionName(pot.name) : pot.name;
        pushLog(`饮用药水「${pn}」`, 'reward', turn);
        sfxList.push('potion');
      }
    } else if (actionId === 80) {
      pushLog(`结束第 ${turn} 回合`, 'info', turn);
      sfxList.push('endTurn');
    }
  } else if (actionId >= 50 && actionId < 75) {
    const slot = Math.floor((actionId - 50) / 5);
    const pot = prev.potions[slot];
    if (pot && !pot.empty) {
      const pn = nameResolvers?.potionName ? nameResolvers.potionName(pot.name) : pot.name;
      pushLog(`饮用药水「${pn}」`, 'reward');
      sfxList.push('potion');
    }
  }

  // Player HP / Block / Gold diffs
  const hpDiff = next.hp - prev.hp;
  if (hpDiff < 0) {
    popups.push({ id: seq++, target: 'player', text: `${hpDiff}`, tone: 'damage' });
    pushLog(`受到 ${-hpDiff} 点生命伤害（剩余 ${next.hp}/${next.maxHp}）`, 'danger', next.battle ? next.battle.turn + 1 : undefined);
    sfxList.push('damage');
  } else if (hpDiff > 0) {
    popups.push({ id: seq++, target: 'player', text: `+${hpDiff} HP`, tone: 'heal' });
    pushLog(`恢复 ${hpDiff} 点生命（${next.hp}/${next.maxHp}）`, 'heal', next.battle ? next.battle.turn + 1 : undefined);
    sfxList.push('heal');
  }

  const goldDiff = next.gold - prev.gold;
  if (goldDiff > 0) {
    popups.push({ id: seq++, target: 'player', text: `+${goldDiff}G`, tone: 'gold' });
    pushLog(`获得 ${goldDiff} 金币`, 'reward');
    sfxList.push('gold');
  } else if (goldDiff < 0) {
    pushLog(`花费 ${-goldDiff} 金币`, 'info');
    sfxList.push('gold');
  }

  // Battle-specific diffs
  if (prev.inBattle && next.inBattle && prev.battle && next.battle) {
    const blkDiff = next.battle.player.block - prev.battle.player.block;
    if (blkDiff > 0) {
      popups.push({ id: seq++, target: 'player', text: `+${blkDiff} 格挡`, tone: 'block' });
      if (!sfxList.includes('block')) sfxList.push('block');
    }

    // Stance shift
    if (next.battle.player.stance !== prev.battle.player.stance) {
      const stanceZh: Record<string, string> = {
        NEUTRAL: '退出姿态',
        CALM: '进入平静',
        WRATH: '进入愤怒',
        DIVINITY: '进入神格',
      };
      const label = stanceZh[next.battle.player.stance] ?? next.battle.player.stance;
      popups.push({ id: seq++, target: 'player', text: label, tone: 'stance' });
      pushLog(label, 'reward', next.battle.turn + 1);
      sfxList.push('stance');
    }

    // Orbs changed
    const prevOrbs = prev.battle.player.orbs.map((o) => o.type).join(',');
    const nextOrbs = next.battle.player.orbs.map((o) => o.type).join(',');
    if (prevOrbs !== nextOrbs) {
      sfxList.push('orb');
    }

    // Monster HP / Block / Death diffs (skip unused INVALID slots e.g. Slime Boss split)
    for (const nm of next.battle.monsters) {
      if (nm.id === 0 || nm.enumName.startsWith('INVALID')) continue;
      const pm = prev.battle.monsters[nm.slot];
      if (!pm || pm.id === 0 || pm.enumName.startsWith('INVALID')) continue;
      const mName = monsterLabel(nm.enumName);
      const mHpDiff = nm.hp - pm.hp;
      if (mHpDiff < 0) {
        popups.push({ id: seq++, target: nm.slot, text: `${mHpDiff}`, tone: 'damage' });
        pushLog(`${mName} 受到 ${-mHpDiff} 点伤害`, 'damage', next.battle.turn + 1);
      } else if (mHpDiff > 0) {
        popups.push({ id: seq++, target: nm.slot, text: `+${mHpDiff}`, tone: 'heal' });
      }
      const mBlkDiff = nm.block - pm.block;
      if (mBlkDiff > 0) {
        popups.push({ id: seq++, target: nm.slot, text: `+${mBlkDiff} 盾`, tone: 'block' });
      }
      if (!pm.gone && nm.gone) {
        pushLog(`击败 ${mName}！`, 'reward', next.battle.turn + 1);
      }
    }
  }

  // Battle won / Run won / Run lost
  if (prev.inBattle && !next.inBattle && !next.lost) {
    pushLog(`第 ${next.floor} 层战斗胜利！`, 'reward');
    sfxList.push('victory');
  }
  if (!prev.won && next.won) {
    pushLog('恭喜通关尖塔！', 'reward');
    sfxList.push('victory');
  }
  if (!prev.lost && next.lost) {
    pushLog(`在第 ${next.floor} 层倒下。`, 'danger');
    sfxList.push('defeat');
  }

  // New relics gained
  if (next.relics.length > prev.relics.length) {
    for (let i = prev.relics.length; i < next.relics.length; i++) {
      const r = next.relics[i];
      const rn = nameResolvers?.relicName ? nameResolvers.relicName(r.enumName) : r.name;
      pushLog(`获得遗物「${rn}」`, 'reward');
    }
    if (!sfxList.includes('victory')) sfxList.push('power');
  }

  if (sfxList.length === 0) sfxList.push('click');

  return { popups, logs, sfx: sfxList };
}
