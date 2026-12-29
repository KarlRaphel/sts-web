export interface ZhCardText {
  name: string;
  desc: string;
  upgDesc?: string;
}

/**
 * Official-aligned Simplified Chinese card dictionary for Slay the Spire (V2.3.4)
 * Part A: All 150 Ironclad (RED) and Silent (GREEN) cards.
 *
 * Placeholders:
 * - {D}: live calculated primary damage (for cards with baseDamage > 0)
 * - {B}: live calculated primary block (for cards with baseBlock > 0)
 */
export const ZH_CARDS_PART_A: Record<string, ZhCardText> = {
  ACCURACY: {
    name: '精准',
    desc: '「小刀」造成的伤害增加 4 点。',
    upgDesc: '「小刀」造成的伤害增加 6 点。',
  },
  ACROBATICS: {
    name: '杂技',
    desc: '抽 3 张牌。丢弃 1 张牌。',
    upgDesc: '抽 4 张牌。丢弃 1 张牌。',
  },
  ADRENALINE: {
    name: '肾上腺素',
    desc: '获得 1 点能量。抽 2 张牌。消耗。',
    upgDesc: '获得 2 点能量。抽 2 张牌。消耗。',
  },
  AFTER_IMAGE: {
    name: '余像',
    desc: '每打出一张牌，获得 1 点格挡。',
    upgDesc: '固有。每打出一张牌，获得 1 点格挡。',
  },
  ALCHEMIZE: {
    name: '炼制药水',
    desc: '获得一瓶随机药水。消耗。',
  },
  ALL_OUT_ATTACK: {
    name: '全力攻击',
    desc: '对所有敌人造成 {D} 点伤害。随机丢弃 1 张牌。',
  },
  ANGER: {
    name: '愤怒',
    desc: '造成 {D} 点伤害。在弃牌堆中放入一张此牌的复制品。',
  },
  ARMAMENTS: {
    name: '武装',
    desc: '获得 {B} 点格挡。在本场战斗中升级手牌中的一张牌。',
    upgDesc: '获得 {B} 点格挡。在本场战斗中升级手牌中的所有牌。',
  },
  A_THOUSAND_CUTS: {
    name: '凌迟',
    desc: '每打出一张牌，对所有敌人造成 1 点伤害。',
    upgDesc: '每打出一张牌，对所有敌人造成 2 点伤害。',
  },
  BACKFLIP: {
    name: '后空翻',
    desc: '获得 {B} 点格挡。抽 2 张牌。',
  },
  BACKSTAB: {
    name: '背刺',
    desc: '固有。造成 {D} 点伤害。消耗。',
  },
  BANE: {
    name: '灾祸',
    desc: '造成 {D} 点伤害。如果目标处于中毒状态，再次造成 {D} 点伤害。',
  },
  BARRICADE: {
    name: '壁垒',
    desc: '格挡不再在你的回合开始时消失。',
  },
  BASH: {
    name: '痛击',
    desc: '造成 {D} 点伤害。给予 2 层易伤。',
    upgDesc: '造成 {D} 点伤害。给予 3 层易伤。',
  },
  BATTLE_TRANCE: {
    name: '战斗专注',
    desc: '抽 3 张牌。你在这个回合内不能再抽任何牌。',
    upgDesc: '抽 4 张牌。你在这个回合内不能再抽任何牌。',
  },
  BERSERK: {
    name: '狂暴',
    desc: '获得 2 层易伤。在每回合开始时获得 1 点能量。',
    upgDesc: '获得 1 层易伤。在每回合开始时获得 1 点能量。',
  },
  BLADE_DANCE: {
    name: '刀刃之舞',
    desc: '增加 3 张「小刀」到你的手牌。',
    upgDesc: '增加 4 张「小刀」到你的手牌。',
  },
  BLOODLETTING: {
    name: '放血',
    desc: '失去 3 点生命。获得 2 点能量。',
    upgDesc: '失去 3 点生命。获得 3 点能量。',
  },
  BLOOD_FOR_BLOOD: {
    name: '以血还血',
    desc: '本场战斗中你每失去一次生命，本牌耗能减少 1 点。造成 {D} 点伤害。',
  },
  BLUDGEON: {
    name: '重锤',
    desc: '造成 {D} 点伤害。',
  },
  BLUR: {
    name: '残影',
    desc: '获得 {B} 点格挡。格挡不会在你的下回合开始时消失。',
  },
  BODY_SLAM: {
    name: '全身撞击',
    desc: '造成与你当前格挡相等的伤害。',
  },
  BOUNCING_FLASK: {
    name: '弹跳药瓶',
    desc: '随机给予敌人 3 层中毒 3 次。',
    upgDesc: '随机给予敌人 3 层中毒 4 次。',
  },
  BRUTALITY: {
    name: '残暴',
    desc: '在你的回合开始时，失去 1 点生命并抽 1 张牌。',
    upgDesc: '固有。在你的回合开始时，失去 1 点生命并抽 1 张牌。',
  },
  BULLET_TIME: {
    name: '子弹时间',
    desc: '你在这个回合内不能再抽任何牌。你所有手牌在这个回合耗能变为 0。',
  },
  BURNING_PACT: {
    name: '燃烧契约',
    desc: '消耗 1 张牌。抽 2 张牌。',
    upgDesc: '消耗 1 张牌。抽 3 张牌。',
  },
  BURST: {
    name: '爆发',
    desc: '在这个回合，你的下一张技能牌会打出两次。',
    upgDesc: '在这个回合，你的下 2 张技能牌会打出两次。',
  },
  CALCULATED_GAMBLE: {
    name: '计算下注',
    desc: '丢弃所有手牌，然后抽相同数量的牌。消耗。',
    upgDesc: '丢弃所有手牌，然后抽相同数量的牌。',
  },
  CALTROPS: {
    name: '铁蒺藜',
    desc: '每当你被攻击时，对攻击者造成 3 点伤害。',
    upgDesc: '每当你被攻击时，对攻击者造成 5 点伤害。',
  },
  CARNAGE: {
    name: '残杀',
    desc: '虚无。造成 {D} 点伤害。',
  },
  CATALYST: {
    name: '催化剂',
    desc: '将一名敌人的中毒层数翻倍。消耗。',
    upgDesc: '将一名敌人的中毒层数变为三倍。消耗。',
  },
  CHOKE: {
    name: '勒脖',
    desc: '造成 {D} 点伤害。本回合你每打出一张牌，目标失去 3 点生命。',
    upgDesc: '造成 {D} 点伤害。本回合你每打出一张牌，目标失去 5 点生命。',
  },
  CLASH: {
    name: '交锋',
    desc: '只有在手牌中每一张牌都是攻击牌时才能被打出。造成 {D} 点伤害。',
  },
  CLEAVE: {
    name: '顺劈斩',
    desc: '对所有敌人造成 {D} 点伤害。',
  },
  CLOAK_AND_DAGGER: {
    name: '斗篷与匕首',
    desc: '获得 {B} 点格挡。增加 1 张「小刀」到你的手牌。',
    upgDesc: '获得 {B} 点格挡。增加 2 张「小刀」到你的手牌。',
  },
  CLOTHESLINE: {
    name: '金刚臂',
    desc: '造成 {D} 点伤害。给予 2 层虚弱。',
    upgDesc: '造成 {D} 点伤害。给予 3 层虚弱。',
  },
  COMBUST: {
    name: '自燃',
    desc: '在你的回合结束时，失去 1 点生命并对所有敌人造成 5 点伤害。',
    upgDesc: '在你的回合结束时，失去 1 点生命并对所有敌人造成 7 点伤害。',
  },
  CONCENTRATE: {
    name: '全神贯注',
    desc: '丢弃 3 张牌。获得 2 点能量。',
    upgDesc: '丢弃 2 张牌。获得 2 点能量。',
  },
  CORPSE_EXPLOSION: {
    name: '尸爆术',
    desc: '给予 6 层中毒。当目标死亡时，对所有敌人造成等同于其最大生命值的伤害。',
    upgDesc: '给予 9 层中毒。当目标死亡时，对所有敌人造成等同于其最大生命值的伤害。',
  },
  CORRUPTION: {
    name: '腐化',
    desc: '所有技能牌耗能变为 0。所有技能牌在被打出时会被消耗。',
  },
  CRIPPLING_CLOUD: {
    name: '致残毒云',
    desc: '给予所有敌人 4 层中毒和 2 层虚弱。消耗。',
    upgDesc: '给予所有敌人 7 层中毒和 2 层虚弱。消耗。',
  },
  DAGGER_SPRAY: {
    name: '匕首雨',
    desc: '对所有敌人造成 {D} 点伤害 2 次。',
  },
  DAGGER_THROW: {
    name: '投掷匕首',
    desc: '造成 {D} 点伤害。抽 1 张牌。丢弃 1 张牌。',
  },
  DARK_EMBRACE: {
    name: '黑暗之拥',
    desc: '每当有一张牌被消耗时，抽 1 张牌。',
  },
  DASH: {
    name: '冲刺',
    desc: '获得 {B} 点格挡。造成 {D} 点伤害。',
  },
  DEADLY_POISON: {
    name: '致命毒药',
    desc: '给予 5 层中毒。',
    upgDesc: '给予 7 层中毒。',
  },
  DEFEND_GREEN: {
    name: '防御',
    desc: '获得 {B} 点格挡。',
  },
  DEFEND_RED: {
    name: '防御',
    desc: '获得 {B} 点格挡。',
  },
  DEFLECT: {
    name: '偏折',
    desc: '获得 {B} 点格挡。',
  },
  DEMON_FORM: {
    name: '恶魔形态',
    desc: '在每回合开始时获得 2 点力量。',
    upgDesc: '在每回合开始时获得 3 点力量。',
  },
  DIE_DIE_DIE: {
    name: '死吧死吧死吧',
    desc: '对所有敌人造成 {D} 点伤害。消耗。',
  },
  DISARM: {
    name: '缴械',
    desc: '使敌人失去 2 点力量。消耗。',
    upgDesc: '使敌人失去 3 点力量。消耗。',
  },
  DISTRACTION: {
    name: '声东击西',
    desc: '随机增加一张技能牌到你的手牌。这张牌在本回合耗能变为 0。消耗。',
  },
  DODGE_AND_ROLL: {
    name: '闪躲翻滚',
    desc: '获得 {B} 点格挡。下回合获得 {B} 点格挡。',
  },
  DOPPELGANGER: {
    name: '双重存在',
    desc: '下回合抽 X 张牌并获得 X 点能量。消耗。',
    upgDesc: '下回合抽 X+1 张牌并获得 X+1 点能量。消耗。',
  },
  DOUBLE_TAP: {
    name: '双发',
    desc: '在这个回合，你的下一张攻击牌会打出两次。',
    upgDesc: '在这个回合，你的下 2 张攻击牌会打出两次。',
  },
  DROPKICK: {
    name: '飞身踢',
    desc: '造成 {D} 点伤害。如果敌人处于易伤状态，获得 1 点能量并抽 1 张牌。',
  },
  DUAL_WIELD: {
    name: '双持',
    desc: '将手牌中一张攻击牌或能力牌复制 1 张。',
    upgDesc: '将手牌中一张攻击牌或能力牌复制 2 张。',
  },
  ENDLESS_AGONY: {
    name: '无尽苦痛',
    desc: '每当你抽到这张牌时，增加一张它的复制品到你的手牌。造成 {D} 点伤害。消耗。',
  },
  ENTRENCH: {
    name: '巩固',
    desc: '将你当前的格挡翻倍。',
  },
  ENVENOM: {
    name: '涂毒',
    desc: '每当攻击牌造成未被格挡的伤害时，给予 1 层中毒。',
  },
  ESCAPE_PLAN: {
    name: '逃脱计划',
    desc: '抽 1 张牌。如果抽到的是技能牌，获得 3 点格挡。',
    upgDesc: '抽 1 张牌。如果抽到的是技能牌，获得 5 点格挡。',
  },
  EVISCERATE: {
    name: '内脏切除',
    desc: '本回合你每丢弃一张牌，本牌耗能减少 1 点。造成 {D} 点伤害 3 次。',
  },
  EVOLVE: {
    name: '进化',
    desc: '每当你抽到一张状态牌时，抽 1 张牌。',
    upgDesc: '每当你抽到一张状态牌时，抽 2 张牌。',
  },
  EXHUME: {
    name: '发掘',
    desc: '从消耗堆中选择一张牌放入你的手牌。消耗。',
  },
  EXPERTISE: {
    name: '独门技术',
    desc: '抽牌直到你的手牌达到 6 张。',
    upgDesc: '抽牌直到你的手牌达到 7 张。',
  },
  FEED: {
    name: '狂宴',
    desc: '造成 {D} 点伤害。如果这张牌斩杀了一名非爪牙敌人，永久增加 3 点最大生命。消耗。',
    upgDesc: '造成 {D} 点伤害。如果这张牌斩杀了一名非爪牙敌人，永久增加 4 点最大生命。消耗。',
  },
  FEEL_NO_PAIN: {
    name: '无惧疼痛',
    desc: '每当有一张牌被消耗时，获得 3 点格挡。',
    upgDesc: '每当有一张牌被消耗时，获得 4 点格挡。',
  },
  FIEND_FIRE: {
    name: '恶魔之焰',
    desc: '消耗所有手牌。每消耗一张牌，造成 {D} 点伤害。消耗。',
  },
  FINISHER: {
    name: '终结技',
    desc: '本回合你每打出一张攻击牌，造成 {D} 点伤害。',
  },
  FIRE_BREATHING: {
    name: '火焰吐息',
    desc: '每当你抽到一张状态牌或诅咒牌时，对所有敌人造成 6 点伤害。',
    upgDesc: '每当你抽到一张状态牌或诅咒牌时，对所有敌人造成 10 点伤害。',
  },
  FLAME_BARRIER: {
    name: '火焰屏障',
    desc: '获得 {B} 点格挡。本回合每当你受到攻击时，对攻击者造成 4 点伤害。',
    upgDesc: '获得 {B} 点格挡。本回合每当你受到攻击时，对攻击者造成 6 点伤害。',
  },
  FLECHETTES: {
    name: '飞镖',
    desc: '手牌中每有一张技能牌，造成 {D} 点伤害。',
  },
  FLEX: {
    name: '活动肌肉',
    desc: '获得 2 点力量。在你的回合结束时，失去 2 点力量。',
    upgDesc: '获得 4 点力量。在你的回合结束时，失去 4 点力量。',
  },
  FLYING_KNEE: {
    name: '飞膝',
    desc: '造成 {D} 点伤害。下回合获得 1 点能量。',
  },
  FOOTWORK: {
    name: '灵动步法',
    desc: '获得 2 点敏捷。',
    upgDesc: '获得 3 点敏捷。',
  },
  GHOSTLY_ARMOR: {
    name: '幽灵铠甲',
    desc: '虚无。获得 {B} 点格挡。',
  },
  GLASS_KNIFE: {
    name: '玻璃刀',
    desc: '造成 {D} 点伤害 2 次。本场战斗中每打出一次本牌，其伤害减少 2 点。',
  },
  GRAND_FINALE: {
    name: '华丽收场',
    desc: '只有在抽牌堆中没有牌时才能被打出。对所有敌人造成 {D} 点伤害。',
  },
  HAVOC: {
    name: '破灭',
    desc: '打出抽牌堆顶部的牌并将其消耗。',
  },
  HEADBUTT: {
    name: '头槌',
    desc: '造成 {D} 点伤害。将弃牌堆中的一张牌放到抽牌堆顶部。',
  },
  HEAVY_BLADE: {
    name: '重刃',
    desc: '造成 {D} 点伤害。力量在本牌上发挥 3 倍效果。',
    upgDesc: '造成 {D} 点伤害。力量在本牌上发挥 5 倍效果。',
  },
  HEEL_HOOK: {
    name: '足跟勾',
    desc: '造成 {D} 点伤害。如果敌人处于虚弱状态，获得 1 点能量并抽 1 张牌。',
  },
  HEMOKINESIS: {
    name: '御血术',
    desc: '失去 2 点生命。造成 {D} 点伤害。',
  },
  IMMOLATE: {
    name: '燔祭',
    desc: '对所有敌人造成 {D} 点伤害。将一张「灼伤」放入你的弃牌堆。',
  },
  IMPERVIOUS: {
    name: '岿然不动',
    desc: '获得 {B} 点格挡。消耗。',
  },
  INFERNAL_BLADE: {
    name: '地狱之刃',
    desc: '随机增加一张攻击牌到你的手牌。这张牌在本回合耗能变为 0。消耗。',
  },
  INFINITE_BLADES: {
    name: '无限刀刃',
    desc: '在你的回合开始时，增加 1 张「小刀」到你的手牌。',
    upgDesc: '固有。在你的回合开始时，增加 1 张「小刀」到你的手牌。',
  },
  INFLAME: {
    name: '燃烧',
    desc: '获得 2 点力量。',
    upgDesc: '获得 3 点力量。',
  },
  INTIMIDATE: {
    name: '威吓',
    desc: '给予所有敌人 1 层虚弱。消耗。',
    upgDesc: '给予所有敌人 2 层虚弱。消耗。',
  },
  IRON_WAVE: {
    name: '铁斩波',
    desc: '获得 {B} 点格挡。造成 {D} 点伤害。',
  },
  JUGGERNAUT: {
    name: '势不可当',
    desc: '每当你获得格挡时，对一名随机敌人造成 5 点伤害。',
    upgDesc: '每当你获得格挡时，对一名随机敌人造成 7 点伤害。',
  },
  LEG_SWEEP: {
    name: '扫腿',
    desc: '给予 2 层虚弱。获得 {B} 点格挡。',
    upgDesc: '给予 3 层虚弱。获得 {B} 点格挡。',
  },
  LIMIT_BREAK: {
    name: '突破极限',
    desc: '将你的力量翻倍。消耗。',
    upgDesc: '将你的力量翻倍。',
  },
  MALAISE: {
    name: '萎靡',
    desc: '使敌人失去 X 点力量。给予 X 层虚弱。消耗。',
    upgDesc: '使敌人失去 X+1 点力量。给予 X+1 层虚弱。消耗。',
  },
  MASTERFUL_STAB: {
    name: '精巧刺击',
    desc: '本场战斗中你每失去一次生命，本牌耗能增加 1 点。造成 {D} 点伤害。',
  },
  METALLICIZE: {
    name: '金属化',
    desc: '在你的回合结束时，获得 3 点格挡。',
    upgDesc: '在你的回合结束时，获得 4 点格挡。',
  },
  NEUTRALIZE: {
    name: '中和',
    desc: '造成 {D} 点伤害。给予 1 层虚弱。',
    upgDesc: '造成 {D} 点伤害。给予 2 层虚弱。',
  },
  NIGHTMARE: {
    name: '梦魇',
    desc: '选择一张手牌。在下个回合将 3 张它的复制品加入你的手牌。消耗。',
  },
  NOXIOUS_FUMES: {
    name: '毒雾',
    desc: '在你的回合开始时，给予所有敌人 2 层中毒。',
    upgDesc: '在你的回合开始时，给予所有敌人 3 层中毒。',
  },
  OFFERING: {
    name: '祭品',
    desc: '失去 6 点生命。获得 2 点能量。抽 3 张牌。消耗。',
    upgDesc: '失去 6 点生命。获得 2 点能量。抽 5 张牌。消耗。',
  },
  OUTMANEUVER: {
    name: '抢占先机',
    desc: '下回合获得 2 点能量。',
    upgDesc: '下回合获得 3 点能量。',
  },
  PERFECTED_STRIKE: {
    name: '完美打击',
    desc: '造成 {D} 点伤害。你牌组中每有一张名字包含「打击」的牌，额外造成 2 点伤害。',
    upgDesc: '造成 {D} 点伤害。你牌组中每有一张名字包含「打击」的牌，额外造成 3 点伤害。',
  },
  PHANTASMAL_KILLER: {
    name: '幻影杀手',
    desc: '在你的下个回合，你的攻击造成双倍伤害。',
  },
  PIERCING_WAIL: {
    name: '尖啸',
    desc: '所有敌人在本回合失去 6 点力量。消耗。',
    upgDesc: '所有敌人在本回合失去 8 点力量。消耗。',
  },
  POISONED_STAB: {
    name: '带毒刺击',
    desc: '造成 {D} 点伤害。给予 3 层中毒。',
    upgDesc: '造成 {D} 点伤害。给予 4 层中毒。',
  },
  POMMEL_STRIKE: {
    name: '剑柄打击',
    desc: '造成 {D} 点伤害。抽 1 张牌。',
    upgDesc: '造成 {D} 点伤害。抽 2 张牌。',
  },
  POWER_THROUGH: {
    name: '硬撑',
    desc: '增加 2 张「伤口」到你的手牌。获得 {B} 点格挡。',
  },
  PREDATOR: {
    name: '猎杀者',
    desc: '造成 {D} 点伤害。下回合多抽 2 张牌。',
  },
  PREPARED: {
    name: '早有准备',
    desc: '抽 1 张牌。丢弃 1 张牌。',
    upgDesc: '抽 2 张牌。丢弃 2 张牌。',
  },
  PUMMEL: {
    name: '连续拳',
    desc: '造成 {D} 点伤害 4 次。消耗。',
    upgDesc: '造成 {D} 点伤害 5 次。消耗。',
  },
  QUICK_SLASH: {
    name: '快斩',
    desc: '造成 {D} 点伤害。抽 1 张牌。',
  },
  RAGE: {
    name: '狂怒',
    desc: '本回合你每打出一张攻击牌，获得 3 点格挡。',
    upgDesc: '本回合你每打出一张攻击牌，获得 5 点格挡。',
  },
  RAMPAGE: {
    name: '暴走',
    desc: '造成 {D} 点伤害。本场战斗中每打出一次本牌，其伤害增加 5 点。',
    upgDesc: '造成 {D} 点伤害。本场战斗中每打出一次本牌，其伤害增加 8 点。',
  },
  REAPER: {
    name: '死神镰刀',
    desc: '对所有敌人造成 {D} 点伤害。回复与未被格挡伤害相等的生命。消耗。',
  },
  RECKLESS_CHARGE: {
    name: '无谋冲锋',
    desc: '造成 {D} 点伤害。将一张「晕眩」洗入你的抽牌堆。',
  },
  REFLEX: {
    name: '本能反应',
    desc: '不能被打出。如果这张牌从你的手牌中被丢弃，抽 2 张牌。',
    upgDesc: '不能被打出。如果这张牌从你的手牌中被丢弃，抽 3 张牌。',
  },
  RIDDLE_WITH_HOLES: {
    name: '千穿百孔',
    desc: '造成 {D} 点伤害 5 次。',
  },
  RUPTURE: {
    name: '撕裂',
    desc: '每当你因卡牌失去生命时，获得 1 点力量。',
    upgDesc: '每当你因卡牌失去生命时，获得 2 点力量。',
  },
  SEARING_BLOW: {
    name: '灼热攻击',
    desc: '造成 {D} 点伤害。能被无限次升级。',
  },
  SECOND_WIND: {
    name: '重振精神',
    desc: '消耗手牌中所有非攻击牌，每消耗一张获得 5 点格挡。',
    upgDesc: '消耗手牌中所有非攻击牌，每消耗一张获得 7 点格挡。',
  },
  SEEING_RED: {
    name: '盛怒',
    desc: '获得 2 点能量。消耗。',
  },
  SENTINEL: {
    name: '哨卫',
    desc: '获得 {B} 点格挡。如果这张牌被消耗，获得 2 点能量。',
    upgDesc: '获得 {B} 点格挡。如果这张牌被消耗，获得 3 点能量。',
  },
  SETUP: {
    name: '部署',
    desc: '将手牌中的一张牌放到抽牌堆顶部。这张牌在被打出前耗能变为 0。',
  },
  SEVER_SOUL: {
    name: '断魂斩',
    desc: '消耗手牌中所有非攻击牌。造成 {D} 点伤害。',
  },
  SHOCKWAVE: {
    name: '震荡波',
    desc: '给予所有敌人 3 层虚弱和 3 层易伤。消耗。',
    upgDesc: '给予所有敌人 5 层虚弱和 5 层易伤。消耗。',
  },
  SHRUG_IT_OFF: {
    name: '耸肩无视',
    desc: '获得 {B} 点格挡。抽 1 张牌。',
  },
  SKEWER: {
    name: '串刺',
    desc: '造成 {D} 点伤害 X 次。',
  },
  SLICE: {
    name: '切割',
    desc: '造成 {D} 点伤害。',
  },
  SNEAKY_STRIKE: {
    name: '隐秘打击',
    desc: '造成 {D} 点伤害。如果本回合你丢弃过牌，获得 2 点能量。',
  },
  SPOT_WEAKNESS: {
    name: '观察弱点',
    desc: '如果目标敌人的意图是攻击，你获得 3 点力量。',
    upgDesc: '如果目标敌人的意图是攻击，你获得 4 点力量。',
  },
  STORM_OF_STEEL: {
    name: '钢铁风暴',
    desc: '丢弃所有手牌。每丢弃一张牌，增加 1 张「小刀」到你的手牌。',
    upgDesc: '丢弃所有手牌。每丢弃一张牌，增加 1 张「小刀+」到你的手牌。',
  },
  STRIKE_GREEN: {
    name: '打击',
    desc: '造成 {D} 点伤害。',
  },
  STRIKE_RED: {
    name: '打击',
    desc: '造成 {D} 点伤害。',
  },
  SUCKER_PUNCH: {
    name: '突然一拳',
    desc: '造成 {D} 点伤害。给予 1 层虚弱。',
    upgDesc: '造成 {D} 点伤害。给予 2 层虚弱。',
  },
  SURVIVOR: {
    name: '生存者',
    desc: '获得 {B} 点格挡。丢弃 1 张牌。',
  },
  SWORD_BOOMERANG: {
    name: '飞剑回旋镖',
    desc: '对随机敌人造成 {D} 点伤害 3 次。',
    upgDesc: '对随机敌人造成 {D} 点伤害 4 次。',
  },
  TACTICIAN: {
    name: '战术大师',
    desc: '不能被打出。如果这张牌从你的手牌中被丢弃，获得 1 点能量。',
    upgDesc: '不能被打出。如果这张牌从你的手牌中被丢弃，获得 2 点能量。',
  },
  TERROR: {
    name: '恐怖',
    desc: '给予 99 层易伤。消耗。',
  },
  THUNDERCLAP: {
    name: '闪电霹雳',
    desc: '对所有敌人造成 {D} 点伤害。给予所有敌人 1 层易伤。',
  },
  TOOLS_OF_THE_TRADE: {
    name: '必备工具',
    desc: '在你的回合开始时，抽 1 张牌并丢弃 1 张牌。',
  },
  TRUE_GRIT: {
    name: '坚毅',
    desc: '获得 {B} 点格挡。随机消耗 1 张手牌。',
    upgDesc: '获得 {B} 点格挡。选择消耗 1 张手牌。',
  },
  TWIN_STRIKE: {
    name: '双重打击',
    desc: '造成 {D} 点伤害 2 次。',
  },
  UNLOAD: {
    name: '倾泻',
    desc: '造成 {D} 点伤害。丢弃所有非攻击牌。',
  },
  UPPERCUT: {
    name: '上勾拳',
    desc: '造成 {D} 点伤害。给予 1 层虚弱。给予 1 层易伤。',
    upgDesc: '造成 {D} 点伤害。给予 2 层虚弱。给予 2 层易伤。',
  },
  WARCRY: {
    name: '战吼',
    desc: '抽 1 张牌。将手牌中的一张牌放到抽牌堆顶部。消耗。',
    upgDesc: '抽 2 张牌。将手牌中的一张牌放到抽牌堆顶部。消耗。',
  },
  WELL_LAID_PLANS: {
    name: '计划妥当',
    desc: '在你的回合结束时，你可以选择保留最多 1 张手牌。',
    upgDesc: '在你的回合结束时，你可以选择保留最多 2 张手牌。',
  },
  WHIRLWIND: {
    name: '旋风斩',
    desc: '对所有敌人造成 {D} 点伤害 X 次。',
  },
  WILD_STRIKE: {
    name: '狂野打击',
    desc: '造成 {D} 点伤害。将一张「伤口」洗入你的抽牌堆。',
  },
  WRAITH_FORM: {
    name: '幽魂形态',
    desc: '获得 2 层无实体。在你的回合结束时，失去 1 点敏捷。',
    upgDesc: '获得 3 层无实体。在你的回合结束时，失去 1 点敏捷。',
  },
};
