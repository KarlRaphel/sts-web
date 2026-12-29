// Official-aligned Simplified Chinese (STS1 Desktop V2.3.4) dictionaries
// for Neow Blessings/Drawbacks and all 56 Events + exact C++ engine option formatting.

export interface EventZhEntry {
  title: string;
  summary: string;
}

export interface EventOptionFormatContext {
  ascension: number;
  gold: number;
  floor: number;
  screenMeta: Record<string, unknown>;
  resolveCardName?: (enumName: string, upgraded?: boolean) => string;
  resolveRelicName?: (enumName: string) => string;
  resolvePotionName?: (engName: string) => string;
}

export interface FormattedEventOption {
  title: string;
  detail: string;
}

export const ZH_NEOW_BONUS: Record<number, string> = {
  0: '选择一张牌加入牌组',
  1: '获得一张随机稀有牌',
  2: '从牌组中移除一张牌',
  3: '升级一张牌',
  4: '变化一张牌',
  5: '选择一张无色牌加入牌组',
  6: '获得 3 瓶随机药水',
  7: '获得一件随机普通遗物',
  8: '最大生命值 +10%',
  9: '获得「涅奥的哀恸」（前 3 场战斗敌人生命值为 1）',
  10: '获得 100 金币',
  11: '选择一张稀有无色牌加入牌组',
  12: '从牌组中移除两张牌',
  13: '获得一件随机稀有遗物',
  14: '选择一张稀有牌加入牌组',
  15: '获得 250 金币',
  16: '变化牌组中的两张牌',
  17: '最大生命值 +20%',
  18: '获得一件随机首领遗物',
};

export const ZH_NEOW_DRAWBACK: Record<number, string> = {
  1: '',
  2: '最大生命值 -10%',
  3: '失去所有金币',
  4: '获得一张诅咒牌',
  5: '受到 30% 生命值的伤害',
  6: '失去你的初始遗物',
};

export const ZH_EVENTS: Record<string, EventZhEntry> = {
  MONSTER: {
    title: '遭遇战斗',
    summary: '你在房间中遭遇了高塔里的敌人。',
  },
  REST: {
    title: '休息处',
    summary: '一处温暖的篝火，可供休整或锻造。',
  },
  SHOP: {
    title: '商店',
    summary: '一位友好的商人向你展示他的商品。',
  },
  TREASURE: {
    title: '宝箱房',
    summary: '房间中央静静地放着一只宝箱。',
  },
  NEOW: {
    title: '涅奥的祝福',
    summary: '复活之母涅奥向你赐予开启攀塔之旅的祝福。',
  },
  'Accursed Blacksmith': {
    title: '不祥锻炉',
    summary: '一座散发诡异气息的废弃锻炉，炉旁散落着铁钳与工具。',
  },
  Addict: {
    title: '恳求的流浪汉',
    summary: '一名衣衫褴褛的流浪汉伸手向你乞讨金币，愿以遗物作为回报。',
  },
  'Back to Basics': {
    title: '古老铭文',
    summary: '墙上刻着神秘的远古文字，促使你反思基础与精简之道。',
  },
  Beggar: {
    title: '老乞丐',
    summary: '一位神秘的老乞丐在路边祈求施舍，作为回报他能帮你净除牌组。',
  },
  'Big Fish': {
    title: '大鱼',
    summary: '走廊上方垂下三根绳索，分别挂着香蕉、甜甜圈与一只木箱。',
  },
  'Bonfire Elementals': {
    title: '篝火精灵',
    summary: '一群火焰精灵围着篝火起舞，期待你将一张卡牌投入火中献祭。',
  },
  Colosseum: {
    title: '竞技场',
    summary: '你被押入一座欢呼沸腾的角斗场，被迫迎战强敌。',
  },
  'Cursed Tome': {
    title: '被诅咒的典籍',
    summary: '一本漂浮在半空的禁忌之书诱惑着你一页页翻读下去。',
  },
  'Dead Adventurer': {
    title: '死去的冒险者',
    summary: '地上躺着一名遇害的冒险者，但杀害他的精英怪物可能随时折返。',
  },
  Designer: {
    title: '高塔设计师',
    summary: '一位挑剔的时尚设计师嫌弃你的装束，愿意收费为你改造牌组。',
  },
  'Drug Dealer': {
    title: '强化者',
    summary: '一名狂热的实验者向你推销他的变异药剂与人体实验。',
  },
  Duplicator: {
    title: '复制祭坛',
    summary: '一座散发柔和微光的神龛，可以将你牌组中的一张卡牌完整复制。',
  },
  'Face Trader': {
    title: '换脸商人',
    summary: '一位戴着多张面具的怪人提出要与你做一场关乎面孔的交易。',
  },
  Falling: {
    title: '坠落',
    summary: '脚下的石板突然塌陷，你在下坠途中必须舍弃一张牌才能稳住身形。',
  },
  'Forgotten Altar': {
    title: '被遗忘的祭坛',
    summary: '一座古老而血腥的祭坛矗立在阴影中，渴求着祭品。',
  },
  'Fountain of Cleansing': {
    title: '神圣喷泉',
    summary: '清澈闪耀的泉水缓缓流淌，可以洗去你牌组中的所有诅咒。',
  },
  Ghosts: {
    title: '幽灵议会',
    summary: '一群漂浮的幽灵向你发出邀请，以最大生命值换取「灵体」之力。',
  },
  'Golden Idol': {
    title: '金神像',
    summary: '石台上供奉着一尊耀眼的金神像，但取走它显然会触发机关。',
  },
  'Golden Shrine': {
    title: '金色神龛',
    summary: '一座镀金的华丽神龛静候着祈祷者，或亵渎它以攫取巨额财富。',
  },
  'Golden Wing': {
    title: '羽翼雕像',
    summary: '一座精美的金翼雕像，既可献血祈祷移除卡牌，也可击碎夺金。',
  },
  'Knowing Skull': {
    title: '全知头骨',
    summary: '一颗悬浮燃烧的骷髅头宣称无所不知，只要你以生命作为代价。',
  },
  Lab: {
    title: '实验室',
    summary: '一间堆满玻璃烧瓶与药剂的废弃炼金实验室。',
  },
  'Liars Game': {
    title: '大蛇',
    summary: '一条能言善辩的巨蛇盘踞在前，试图用金币诱使你接受它的条件。',
  },
  'Living Wall': {
    title: '活墙',
    summary: '一面长着三张人脸的石墙挡住去路，分别象征遗忘、变化与成长。',
  },
  'Masked Bandits': {
    title: '蒙面强盗',
    summary: '红面具强盗团拦住了你的去路，要求你交出身上所有金币。',
  },
  'Match and Keep': {
    title: '翻牌配对',
    summary: '地精主持的记忆翻牌小游戏，翻出成对的卡牌即可将其带走。',
  },
  Mindbloom: {
    title: '心灵绽放',
    summary: '你的意识在幻境中剧烈扩张，面前浮现出战争、觉醒与丰饶的抉择。',
  },
  Mushrooms: {
    title: '催眠彩菇',
    summary: '走廊里长满了色彩斑斓的奇异蘑菇，散发着令人迷醉的气息。',
  },
  'Mysterious Sphere': {
    title: '神秘球体',
    summary: '一只沉睡的神秘金属球体悬浮在房间中央，似乎藏有稀有遗物。',
  },
  Nest: {
    title: '鸟巢',
    summary: '一群邪教徒正在排队举行神秘仪式，祭坛上供奉着一把仪式匕首。',
  },
  Nloth: {
    title: '恩洛斯',
    summary: '一只饥饿的紫色生物紧盯着你的行囊，想用自己的礼物换取一件遗物。',
  },
  'Note For Yourself': {
    title: '给自己的便条',
    summary: '墙缝里藏着一张你亲笔写下的便条与一张卡牌，可供交换存取。',
  },
  Purifier: {
    title: '净化神龛',
    summary: '一座宁静纯洁的神龛，可帮你从牌组中彻底移除一张卡牌。',
  },
  'Scrap Ooze': {
    title: '废料软泥',
    summary: '一团腐蚀性的粘液里似乎包裹着一件发光的遗物。',
  },
  'Secret Portal': {
    title: '秘密传送门',
    summary: '一道神秘的传送门在眼前旋转，可以直接将你送往本层首领面前。',
  },
  'Sensory Stone': {
    title: '感官石',
    summary: '一块棱柱状的石头封存着过往的记忆，触碰越深代价越高。',
  },
  'Shining Light': {
    title: '光芒',
    summary: '一束耀眼夺目的光柱倾泻而下，步入其中虽有灼痛却能淬炼牌组。',
  },
  'The Cleric': {
    title: '牧师',
    summary: '一名身穿蓝袍的友善牧师愿意收取少量金币为你治疗或净化牌组。',
  },
  'The Joust': {
    title: '骑士比武',
    summary: '一场复仇之战正在上演，你可以在凶手与主人之间下注押宝。',
  },
  'The Library': {
    title: '图书馆',
    summary: '一座藏书浩瀚的古老图书馆，你可以研读新牌或借机小憩恢复体力。',
  },
  'The Mausoleum': {
    title: '陵墓',
    summary: '幽暗陵墓中停放着一具石棺，打开它可获遗物但伴随被诅咒的风险。',
  },
  'The Moai Head': {
    title: '摩艾石像',
    summary: '一尊巨大的石像张开巨口，可献出最大生命换取满血，或献上金神像换金。',
  },
  'The Woman in Blue': {
    title: '蓝衣女子',
    summary: '一名神秘的蓝衣女子强行向你兜售药水，拒绝购买可能会惹怒她。',
  },
  'Tomb of Lord Red Mask': {
    title: '红面具领主之墓',
    summary: '一座供奉红面具领主的陵墓，佩戴红面具或献上全部金币皆有回报。',
  },
  Transmorgrifier: {
    title: '变化神龛',
    summary: '一座散发奇异光泽的神龛，可将牌组中的一张卡牌变化为另一张。',
  },
  'Upgrade Shrine': {
    title: '升级神龛',
    summary: '一座庄严的锻造神龛，可为你免费升级牌组中的一张卡牌。',
  },
  Vampires: {
    title: '吸血鬼（？）',
    summary: '一群举止优雅的苍白身影邀你加入永恒之夜，将所有打击化为吸血。',
  },
  WeMeetAgain: {
    title: '老友重逢！',
    summary: '衣着古怪的兰韦尔热情地迎了上来，想用一件遗物换取你的随身之物。',
  },
  'Wheel of Change': {
    title: '命运转盘',
    summary: '一只兴高采烈的地精邀请你转动巨大的转盘，奖惩全凭运气。',
  },
  'Winding Halls': {
    title: '蜿蜒走廊',
    summary: '高塔深处迷失方向的回廊中回荡着疯狂的低语，迫使你做出抉择。',
  },
  'World of Goop': {
    title: '粘液世界',
    summary: '你失足掉入一滩粘液水坑，散落的金币正缓缓沉入腐蚀性的泥沼。',
  },
};

function asRecord(value: unknown): Record<string, unknown> {
  return value && typeof value === 'object' && !Array.isArray(value)
    ? (value as Record<string, unknown>)
    : {};
}

function asNumber(value: unknown, fallback = 0): number {
  return typeof value === 'number' && Number.isFinite(value) ? value : fallback;
}

function asBoolean(value: unknown, fallback = false): boolean {
  return typeof value === 'boolean' ? value : fallback;
}

function readHpAmounts(meta: Record<string, unknown>): [number, number, number] {
  const raw = meta.hpAmounts;
  if (Array.isArray(raw)) {
    return [asNumber(raw[0], 0), asNumber(raw[1], 0), asNumber(raw[2], 0)];
  }
  return [0, 0, 0];
}

function formatCardMeta(
  raw: unknown,
  ctx: EventOptionFormatContext,
  fallback: string,
): string {
  const obj = asRecord(raw);
  const enumName = typeof obj.enumName === 'string' ? obj.enumName : '';
  const name = typeof obj.name === 'string' ? obj.name : '';
  const upgraded = asBoolean(obj.upgraded, false);

  if (enumName && ctx.resolveCardName) {
    const resolved = ctx.resolveCardName(enumName, upgraded);
    if (resolved) return resolved;
  }
  if (name) {
    return upgraded && !name.endsWith('+') ? `${name}+` : name;
  }
  return fallback;
}

function formatRelicMeta(
  raw: unknown,
  ctx: EventOptionFormatContext,
  fallback: string,
): string {
  const obj = asRecord(raw);
  const enumName = typeof obj.enumName === 'string' ? obj.enumName : '';
  const name = typeof obj.name === 'string' ? obj.name : '';

  if (enumName && ctx.resolveRelicName) {
    const resolved = ctx.resolveRelicName(enumName);
    if (resolved) return resolved;
  }
  if (name) return name;
  return fallback;
}

function formatPotionMeta(
  raw: unknown,
  ctx: EventOptionFormatContext,
  fallback: string,
): string {
  const obj = asRecord(raw);
  const name = typeof obj.name === 'string' ? obj.name : '';

  if (name && ctx.resolvePotionName) {
    const resolved = ctx.resolvePotionName(name);
    if (resolved) return resolved;
  }
  if (name) return name;
  return fallback;
}

export function formatEventOptionZh(
  eventName: string,
  optionIndex: number,
  ctx: EventOptionFormatContext,
): FormattedEventOption {
  const unfavorable = ctx.ascension >= 15;
  const meta = ctx.screenMeta ?? {};
  const [hp0, hp1, hp2] = readHpAmounts(meta);
  const phase = asNumber(meta.phase, 0);
  const eventData = asNumber(meta.eventData, 0);
  const goldLoss = asNumber(meta.goldLoss, 0);
  const mushroomHeal = asNumber(meta.mushroomHeal, 0);

  switch (eventName) {
    case 'Accursed Blacksmith':
      switch (optionIndex) {
        case 0:
          return { title: '锻造', detail: '从牌组中选择并升级一张牌。' };
        case 1:
          return { title: '翻找', detail: '获得遗物「弯曲铁钳」，并获得诅咒「疼痛」。' };
        case 2:
          return { title: '离开', detail: '什么也不做。' };
        default:
          break;
      }
      break;

    case 'Addict':
      switch (optionIndex) {
        case 0:
          return { title: '给予 85 金币', detail: '失去 85 金币，获得一件随机遗物。' };
        case 1:
          return { title: '抢劫', detail: '获得一件随机遗物，并获得诅咒「羞耻」。' };
        case 2:
          return { title: '离开', detail: '什么也不做。' };
        default:
          break;
      }
      break;

    case 'Back to Basics':
      switch (optionIndex) {
        case 0:
          return { title: '优雅', detail: '从牌组中移除一张牌。' };
        case 1:
          return { title: '简朴', detail: '升级牌组中所有的「打击」和「防御」。' };
        default:
          break;
      }
      break;

    case 'Beggar':
      switch (optionIndex) {
        case 0:
          return { title: '给予金币', detail: '失去 75 金币，从牌组中移除一张牌。' };
        case 1:
          return { title: '离开', detail: '什么也不做。' };
        default:
          break;
      }
      break;

    case 'Big Fish':
      switch (optionIndex) {
        case 0:
          return { title: '香蕉', detail: `恢复 ${hp0} 点生命值。` };
        case 1:
          return { title: '甜甜圈', detail: '最大生命值 +5。' };
        case 2:
          return { title: '箱子', detail: '获得一件随机遗物，并获得诅咒「悔恨」。' };
        default:
          break;
      }
      break;

    case 'Bonfire Elementals':
      if (optionIndex === 0) {
        return { title: '献祭', detail: '从牌组中选择一张牌献给篝火精灵。' };
      }
      break;

    case 'Colosseum':
      if (eventData === 0) {
        if (optionIndex === 0) {
          return { title: '进入竞技场', detail: '走入角斗场中央，准备迎战。' };
        }
      } else if (eventData === 1) {
        if (optionIndex === 0) {
          return { title: '战斗', detail: '迎战竞技场中的奴隶贩子。' };
        }
      } else {
        if (optionIndex === 0) {
          return { title: '懦夫', detail: '逃离竞技场。' };
        }
        if (optionIndex === 1) {
          return {
            title: '胜利',
            detail: '迎战更强的敌人，胜利可获丰厚奖励（稀有与罕见遗物、100 金币、卡牌与药水）。',
          };
        }
      }
      break;

    case 'Cursed Tome':
      switch (optionIndex) {
        case 0:
          return { title: '阅读', detail: '开始翻阅这本被诅咒的典籍。' };
        case 1:
          return { title: '离开', detail: '合上书本，什么也不做。' };
        case 2:
          return { title: '继续阅读', detail: '失去 1 点生命值，继续翻读下一页。' };
        case 3:
          return { title: '继续阅读', detail: '失去 2 点生命值，继续翻读下一页。' };
        case 4:
          return { title: '继续阅读', detail: '失去 3 点生命值，继续翻读下一页。' };
        case 5:
          return {
            title: '拿走典籍',
            detail: `失去 ${unfavorable ? 15 : 10} 点生命值，获得一本禁忌遗物（死灵之书 / 英雄手册 / 尼利的宝典）。`,
          };
        case 6:
          return { title: '停下', detail: '失去 3 点生命值并离开。' };
        default:
          break;
      }
      break;

    case 'Dead Adventurer':
      if (phase >= 3) {
        if (optionIndex === 0) {
          return { title: '离开', detail: '已搜刮完全部战利品，离开此地。' };
        }
      } else {
        if (optionIndex === 0) {
          const chance = phase * 25 + (unfavorable ? 35 : 25);
          return {
            title: '搜寻',
            detail: `搜寻战利品。有 ${chance}% 的概率遭遇折返的精英敌人。`,
          };
        }
        if (optionIndex === 1) {
          return { title: '逃跑', detail: '结束搜寻，继续你的旅程。' };
        }
      }
      break;

    case 'Designer': {
      const goldCost0 = unfavorable ? 50 : 40;
      const goldCost1 = unfavorable ? 75 : 60;
      const goldCost2 = unfavorable ? 110 : 90;
      const hpCost = unfavorable ? 5 : 3;
      const upgradeOne = asBoolean(meta.upgradeOne, true);
      const cleanUpIsRemoveCard = asBoolean(meta.cleanUpIsRemoveCard, true);

      switch (optionIndex) {
        case 0:
          return {
            title: '微调',
            detail: upgradeOne
              ? `失去 ${goldCost0} 金币，选择并升级一张牌。`
              : `失去 ${goldCost0} 金币，随机升级两张牌。`,
          };
        case 1:
          return {
            title: '微调',
            detail: `失去 ${goldCost0} 金币，随机升级两张牌。`,
          };
        case 2:
          return {
            title: '清理',
            detail: cleanUpIsRemoveCard
              ? `失去 ${goldCost1} 金币，从牌组中移除一张牌。`
              : `失去 ${goldCost1} 金币，随机变化两张牌。`,
          };
        case 3:
          return {
            title: '清理',
            detail: `失去 ${goldCost1} 金币，随机变化两张牌。`,
          };
        case 4:
          return {
            title: '全套服务',
            detail: `失去 ${goldCost2} 金币，移除一张牌并随机升级一张牌。`,
          };
        case 5:
          return { title: '揍他一拳', detail: `失去 ${hpCost} 点生命值并离开。` };
        default:
          break;
      }
      break;
    }

    case 'Drug Dealer':
      switch (optionIndex) {
        case 0:
          return { title: '测试 J.A.X.', detail: '获得一张「J.A.X.」。' };
        case 1:
          return { title: '成为实验体', detail: '从牌组中选择并变化两张牌。' };
        case 2:
          return { title: '服下诱变剂', detail: '获得遗物「突变之力」。' };
        default:
          break;
      }
      break;

    case 'Duplicator':
      switch (optionIndex) {
        case 0:
          return { title: '祈祷', detail: '复制牌组中的一张牌。' };
        case 1:
          return { title: '离开', detail: '什么也不做。' };
        default:
          break;
      }
      break;

    case 'Face Trader':
      switch (optionIndex) {
        case 0:
          return {
            title: '触碰',
            detail: `失去 ${hp0} 点生命值，获得 ${unfavorable ? 50 : 75} 金币。`,
          };
        case 1:
          return { title: '交易', detail: '50% 概率获得好脸遗物，50% 概率获得坏脸遗物。' };
        case 2:
          return { title: '离开', detail: '什么也不做。' };
        default:
          break;
      }
      break;

    case 'Falling': {
      const falling = asRecord(meta.falling);
      switch (optionIndex) {
        case 0:
          return {
            title: '着陆',
            detail: `失去技能牌「${formatCardMeta(falling.skill, ctx, '技能牌')}」。`,
          };
        case 1:
          return {
            title: '引导',
            detail: `失去能力牌「${formatCardMeta(falling.power, ctx, '能力牌')}」。`,
          };
        case 2:
          return {
            title: '出击',
            detail: `失去攻击牌「${formatCardMeta(falling.attack, ctx, '攻击牌')}」。`,
          };
        case 3:
          return { title: '摔落', detail: '安全落地，没有失去任何卡牌。' };
        default:
          break;
      }
      break;
    }

    case 'Forgotten Altar': {
      const hasGoldenIdol = asBoolean(meta.hasGoldenIdol, false);
      switch (optionIndex) {
        case 0:
          return {
            title: '献上金神像',
            detail: hasGoldenIdol
              ? '失去「金神像」，获得遗物「鲜血神像」。'
              : '获得遗物「鲜血神像」，失去「金神像」。',
          };
        case 1:
          return { title: '献祭', detail: `最大生命值 +5，失去 ${hp0} 点生命值。` };
        case 2:
          return { title: '亵渎', detail: '获得诅咒「腐朽」。' };
        default:
          break;
      }
      break;
    }

    case 'Fountain of Cleansing':
      switch (optionIndex) {
        case 0:
          return { title: '饮用', detail: '移除牌组中的所有诅咒牌。' };
        case 1:
          return { title: '离开', detail: '什么也不做。' };
        default:
          break;
      }
      break;

    case 'Ghosts':
      switch (optionIndex) {
        case 0:
          return {
            title: '接受',
            detail: `获得 ${unfavorable ? 3 : 5} 张「灵体」，失去 ${hp0} 点最大生命值。`,
          };
        case 1:
          return { title: '拒绝', detail: '什么也不做。' };
        default:
          break;
      }
      break;

    case 'Golden Idol':
      switch (optionIndex) {
        case 0:
          return { title: '拿取', detail: '获得遗物「金神像」，同时触发机关陷阱。' };
        case 1:
          return { title: '离开', detail: '什么也不做。' };
        case 2:
          return { title: '逃跑', detail: '获得诅咒「受伤」。' };
        case 3:
          return { title: '硬抗', detail: `受到 ${hp0} 点伤害。` };
        case 4:
          return { title: '躲藏', detail: `失去 ${hp1} 点最大生命值。` };
        default:
          break;
      }
      break;

    case 'Golden Shrine':
      switch (optionIndex) {
        case 0:
          return { title: '祈祷', detail: `获得 ${unfavorable ? 50 : 100} 金币。` };
        case 1:
          return { title: '亵渎', detail: '获得 275 金币，并获得诅咒「悔恨」。' };
        case 2:
          return { title: '离开', detail: '什么也不做。' };
        default:
          break;
      }
      break;

    case 'Golden Wing':
      switch (optionIndex) {
        case 0:
          return { title: '祈祷', detail: '从牌组中移除一张牌，失去 7 点生命值。' };
        case 1:
          return { title: '摧毁', detail: '获得 50～80 金币。' };
        case 2:
          return { title: '离开', detail: '什么也不做。' };
        default:
          break;
      }
      break;

    case 'Knowing Skull':
      switch (optionIndex) {
        case 0:
          return { title: '提神之物？', detail: `获得一瓶随机药水，失去 ${hp0} 点生命值。` };
        case 1:
          return { title: '财富？', detail: `获得 90 金币，失去 ${hp1} 点生命值。` };
        case 2:
          return { title: '成功？', detail: `获得一张随机无色牌，失去 ${hp2} 点生命值。` };
        case 3:
          return { title: '如何离开？', detail: '失去 6 点生命值并离开。' };
        default:
          break;
      }
      break;

    case 'Lab':
      if (optionIndex === 0) {
        return { title: '搜索', detail: `获得 ${unfavorable ? 2 : 3} 瓶随机药水。` };
      }
      break;

    case 'Liars Game':
      switch (optionIndex) {
        case 0:
          return {
            title: '同意',
            detail: `获得 ${unfavorable ? 150 : 175} 金币，并获得诅咒「疑虑」。`,
          };
        case 1:
          return { title: '拒绝', detail: '什么也不做。' };
        default:
          break;
      }
      break;

    case 'Living Wall':
      switch (optionIndex) {
        case 0:
          return { title: '遗忘', detail: '从牌组中移除一张牌。' };
        case 1:
          return { title: '变化', detail: '变化牌组中的一张牌。' };
        case 2:
          return { title: '成长', detail: '升级牌组中的一张牌。' };
        default:
          break;
      }
      break;

    case 'Masked Bandits':
      switch (optionIndex) {
        case 0:
          return { title: '交钱', detail: `失去你所有的金币（${ctx.gold} 金币）。` };
        case 1:
          return { title: '战斗！', detail: '迎战蒙面强盗团，获胜可获得遗物「红面具」与战利品。' };
        default:
          break;
      }
      break;

    case 'Match and Keep':
      return {
        title: `翻开第 ${optionIndex + 1} 张牌`,
        detail: `剩余机会 ${eventData} 次。连续翻出两张相同的牌即可收入牌组。`,
      };

    case 'Mindbloom':
      switch (optionIndex) {
        case 0:
          return { title: '我即战争', detail: '与一名第一阶段首领战斗，获胜获得一件稀有遗物。' };
        case 1:
          return {
            title: '我已觉醒',
            detail: '升级牌组中的所有牌，获得「绽放印记」（此后无法再恢复生命值）。',
          };
        case 2:
          return {
            title: '我即富有',
            detail:
              ctx.floor <= 40
                ? '获得 999 金币，并获得 2 张诅咒「凡庸」。'
                : '获得 999 金币，并获得 2 张诅咒「凡庸」。',
          };
        case 3:
          return { title: '我即健康', detail: '恢复全部生命值，并获得诅咒「疑虑」。' };
        default:
          break;
      }
      break;

    case 'Mushrooms':
      switch (optionIndex) {
        case 0:
          return { title: '踩碎', detail: '激怒真菌兽并进入战斗，获胜获得遗物「奇异蘑菇」。' };
        case 1:
          return {
            title: '吃下',
            detail: `恢复 ${mushroomHeal} 点生命值，并获得诅咒「寄生」。`,
          };
        default:
          break;
      }
      break;

    case 'Mysterious Sphere':
      switch (optionIndex) {
        case 0:
          return { title: '打开球体', detail: '进入战斗，获胜获得一件稀有遗物。' };
        case 1:
          return { title: '离开', detail: '什么也不做。' };
        default:
          break;
      }
      break;

    case 'Nest':
      switch (optionIndex) {
        case 0:
          return { title: '抢了就跑', detail: `获得 ${unfavorable ? 50 : 99} 金币。` };
        case 1:
          return { title: '乖乖排队', detail: '获得卡牌「仪式匕首」，失去 6 点生命值。' };
        default:
          break;
      }
      break;

    case 'Nloth': {
      const nloth = Array.isArray(meta.nloth) ? meta.nloth : [];
      switch (optionIndex) {
        case 0: {
          const r0 = formatRelicMeta(nloth[0], ctx, '第一件遗物');
          return {
            title: `献出 ${r0}`,
            detail: `失去遗物「${r0}」，获得遗物「恩洛斯的礼物」。`,
          };
        }
        case 1: {
          const r1 = formatRelicMeta(nloth[1], ctx, '第二件遗物');
          return {
            title: `献出 ${r1}`,
            detail: `失去遗物「${r1}」，获得遗物「恩洛斯的礼物」。`,
          };
        }
        case 2:
          return { title: '离开', detail: '什么也不做。' };
        default:
          break;
      }
      break;
    }

    case 'Note For Yourself':
      switch (optionIndex) {
        case 0: {
          const noteCardName = formatCardMeta(meta.noteCard, ctx, '封存的卡牌');
          return {
            title: '取走并放入',
            detail: `获得「${noteCardName}」，并从牌组中选择一张牌存入作为交换。`,
          };
        }
        case 1:
          return { title: '忽略', detail: '什么也不做。' };
        default:
          break;
      }
      break;

    case 'Purifier':
      switch (optionIndex) {
        case 0:
          return { title: '祈祷', detail: '从牌组中移除一张牌。' };
        case 1:
          return { title: '离开', detail: '什么也不做。' };
        default:
          break;
      }
      break;

    case 'Scrap Ooze': {
      const hpLoss = (unfavorable ? 5 : 3) + eventData;
      const chance = 10 * eventData + 25;
      switch (optionIndex) {
        case 0:
          return {
            title: '伸手探入',
            detail: `失去 ${hpLoss} 点生命值，有 ${chance}% 概率找到一件遗物。`,
          };
        case 1:
          return { title: '离开', detail: '什么也不做。' };
        default:
          break;
      }
      break;
    }

    case 'Secret Portal':
      switch (optionIndex) {
        case 0:
          return { title: '进入传送门', detail: '立即传送至本层首领处。' };
        case 1:
          return { title: '离开', detail: '什么也不做。' };
        default:
          break;
      }
      break;

    case 'Sensory Stone':
      switch (optionIndex) {
        case 0:
          return { title: '回忆', detail: '获得 1 组无色牌奖励。' };
        case 1:
          return { title: '回忆', detail: '获得 2 组无色牌奖励，失去 5 点生命值。' };
        case 2:
          return { title: '回忆', detail: '获得 3 组无色牌奖励，失去 10 点生命值。' };
        default:
          break;
      }
      break;

    case 'Shining Light':
      switch (optionIndex) {
        case 0:
          return { title: '步入光芒', detail: `随机升级两张牌，受到 ${hp0} 点伤害。` };
        case 1:
          return { title: '离开', detail: '什么也不做。' };
        default:
          break;
      }
      break;

    case 'The Cleric': {
      const purifyCost = unfavorable ? 75 : 50;
      switch (optionIndex) {
        case 0:
          return { title: '治疗', detail: `失去 35 金币，恢复 ${hp0} 点生命值。` };
        case 1:
          return { title: '净化', detail: `失去 ${purifyCost} 金币，从牌组中移除一张牌。` };
        case 2:
          return { title: '离开', detail: '什么也不做。' };
        default:
          break;
      }
      break;
    }

    case 'The Joust':
      switch (optionIndex) {
        case 0:
          return { title: '押注凶手', detail: '下注 50 金币：70% 概率赢得 100 金币。' };
        case 1:
          return { title: '押注主人', detail: '下注 50 金币：30% 概率赢得 250 金币。' };
        default:
          break;
      }
      break;

    case 'The Library':
      switch (optionIndex) {
        case 0:
          return { title: '阅读', detail: '从 20 张卡牌中选择 1 张加入牌组。' };
        case 1:
          return { title: '睡眠', detail: `恢复 ${hp0} 点生命值。` };
        default:
          break;
      }
      break;

    case 'The Mausoleum':
      switch (optionIndex) {
        case 0:
          return {
            title: '打开石棺',
            detail: `获得一件随机遗物，有 ${unfavorable ? 100 : 50}% 概率获得诅咒「苦恼」。`,
          };
        case 1:
          return { title: '离开', detail: '什么也不做。' };
        default:
          break;
      }
      break;

    case 'The Moai Head': {
      const hasGoldenIdol = asBoolean(meta.hasGoldenIdol, false);
      switch (optionIndex) {
        case 0:
          return { title: '跳入其中', detail: `恢复全部生命值，失去 ${hp0} 点最大生命值。` };
        case 1:
          return {
            title: '献上金神像',
            detail: hasGoldenIdol
              ? '失去「金神像」，获得 333 金币。'
              : '获得 333 金币，失去「金神像」。',
          };
        case 2:
          return { title: '离开', detail: '什么也不做。' };
        default:
          break;
      }
      break;
    }

    case 'The Woman in Blue':
      switch (optionIndex) {
        case 0:
          return { title: '购买 1 瓶药水', detail: '花费 20 金币获得 1 瓶随机药水。' };
        case 1:
          return { title: '购买 2 瓶药水', detail: '花费 30 金币获得 2 瓶随机药水。' };
        case 2:
          return { title: '购买 3 瓶药水', detail: '花费 40 金币获得 3 瓶随机药水。' };
        case 3:
          return {
            title: '离开',
            detail: unfavorable ? `失去 ${hp0} 点生命值并离开。` : '什么也不做。',
          };
        default:
          break;
      }
      break;

    case 'Tomb of Lord Red Mask': {
      const hasRedMask = asBoolean(meta.hasRedMask, false);
      switch (optionIndex) {
        case 0:
          return {
            title: '戴上红面具',
            detail: hasRedMask ? '获得 222 金币。' : '获得 222 金币。',
          };
        case 1:
          return {
            title: `献上 ${ctx.gold} 金币`,
            detail: '失去全部金币，获得遗物「红面具」。',
          };
        case 2:
          return { title: '离开', detail: '什么也不做。' };
        default:
          break;
      }
      break;
    }

    case 'Transmorgrifier':
      switch (optionIndex) {
        case 0:
          return { title: '祈祷', detail: '变化牌组中的一张牌。' };
        case 1:
          return { title: '离开', detail: '什么也不做。' };
        default:
          break;
      }
      break;

    case 'Upgrade Shrine':
      switch (optionIndex) {
        case 0:
          return { title: '祈祷', detail: '升级牌组中的一张牌。' };
        case 1:
          return { title: '离开', detail: '什么也不做。' };
        default:
          break;
      }
      break;

    case 'Vampires': {
      const hasBloodVial = asBoolean(meta.hasBloodVial, false);
      switch (optionIndex) {
        case 0:
          return {
            title: '接受',
            detail: `移除所有「打击」，获得 5 张「吸血」，失去 ${hp0} 点最大生命值。`,
          };
        case 1:
          return {
            title: '献上小血瓶',
            detail: hasBloodVial
              ? '失去「小血瓶」，移除所有「打击」，获得 5 张「吸血」。'
              : '失去「小血瓶」，移除所有「打击」，获得 5 张「吸血」。',
          };
        case 2:
          return { title: '拒绝', detail: '什么也不做。' };
        default:
          break;
      }
      break;
    }

    case 'WeMeetAgain': {
      const weMeet = asRecord(meta.weMeet);
      switch (optionIndex) {
        case 0:
          return {
            title: '交出药水',
            detail: `失去「${formatPotionMeta(weMeet.potion, ctx, '药水')}」，获得一件随机遗物。`,
          };
        case 1:
          return {
            title: '交出金币',
            detail: `失去 ${asNumber(weMeet.gold, 0)} 金币，获得一件随机遗物。`,
          };
        case 2:
          return {
            title: '交出卡牌',
            detail: `失去「${formatCardMeta(weMeet.card, ctx, '卡牌')}」，获得一件随机遗物。`,
          };
        case 3:
          return { title: '攻击', detail: '什么也不做。' };
        default:
          break;
      }
      break;
    }

    case 'Wheel of Change':
      if (optionIndex === 0) {
        if (phase === 0) {
          return { title: '转动转盘', detail: '转动命运转盘并抽取一项随机结果。' };
        }
        switch (eventData) {
          case 0:
            return { title: '领奖：金币', detail: '指针停在金币格，已获得金币，点击继续。' };
          case 1:
            return { title: '领奖：遗物', detail: '指针停在宝箱格，获得一件随机遗物。' };
          case 2:
            return { title: '领奖：全额治疗', detail: '指针停在生命格，恢复全部生命值。' };
          case 3:
            return { title: '结果：诅咒', detail: '指针停在诅咒格，获得诅咒「腐朽」。' };
          case 4:
            return { title: '领奖：移除卡牌', detail: '指针停在卡牌格，从牌组中移除一张牌。' };
          case 5:
            return {
              title: '结果：飞刀暗算',
              detail: `指针停在匕首格，失去 ${unfavorable ? '15%' : '10%'} 最大生命值。`,
            };
          default:
            return { title: '继续', detail: '确认命运转盘的结果。' };
        }
      }
      break;

    case 'Winding Halls':
      switch (optionIndex) {
        case 0:
          return { title: '拥抱疯狂', detail: `获得 2 张「疯狂」，失去 ${hp0} 点生命值。` };
        case 1:
          return { title: '继续前进', detail: `获得诅咒「苦恼」，恢复 ${hp1} 点生命值。` };
        case 2:
          return { title: '原路返回', detail: `失去 ${hp2} 点最大生命值。` };
        default:
          break;
      }
      break;

    case 'World of Goop':
      switch (optionIndex) {
        case 0:
          return { title: '捞取金币', detail: '获得 75 金币，失去 11 点生命值。' };
        case 1:
          return {
            title: '放弃离开',
            detail: goldLoss > 0 ? `失去 ${goldLoss} 金币。` : '失去一些金币。',
          };
        default:
          break;
      }
      break;

    default:
      break;
  }

  return {
    title: `选项 ${optionIndex + 1}`,
    detail: '执行该事件选项。',
  };
}
