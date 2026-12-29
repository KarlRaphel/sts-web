export interface ZhCardText {
  name: string;
  desc: string;
  upgDesc?: string;
}

/**
 * Official-aligned Simplified Chinese card dictionary for Slay the Spire (V2.3.4)
 * Part B: All 220 Defect (BLUE), Watcher (PURPLE), Colorless, Status, and Curse cards.
 *
 * Placeholders:
 * - {D}: live calculated primary damage (for cards with baseDamage > 0)
 * - {B}: live calculated primary block (for cards with baseBlock > 0)
 */
export const ZH_CARDS_PART_B: Record<string, ZhCardText> = {
  AGGREGATE: {
    name: '汇集',
    desc: '你的抽牌堆中每有 4 张牌，获得 1 点能量。',
    upgDesc: '你的抽牌堆中每有 3 张牌，获得 1 点能量。',
  },
  ALL_FOR_ONE: {
    name: '万物一心',
    desc: '造成 {D} 点伤害。将弃牌堆中所有耗能为 0 的牌放入你的手牌。',
  },
  ALPHA: {
    name: '阿尔法',
    desc: '将一张「贝塔」洗入你的抽牌堆。消耗。',
    upgDesc: '固有。将一张「贝塔」洗入你的抽牌堆。消耗。',
  },
  AMPLIFY: {
    name: '增幅',
    desc: '在这个回合，你的下一张能力牌会打出两次。',
    upgDesc: '在这个回合，你的下 2 张能力牌会打出两次。',
  },
  APOTHEOSIS: {
    name: '神化',
    desc: '在本场战斗中升级你的所有牌。消耗。',
  },
  APPARITION: {
    name: '灵体',
    desc: '获得 1 层无实体。消耗。虚无。',
    upgDesc: '获得 1 层无实体。消耗。',
  },
  ASCENDERS_BANE: {
    name: '进阶之灾',
    desc: '不能被打出。无法从你的牌组中移除。虚无。',
  },
  AUTO_SHIELDS: {
    name: '自动护盾',
    desc: '如果你没有格挡，获得 {B} 点格挡。',
  },
  BALL_LIGHTNING: {
    name: '球状闪电',
    desc: '造成 {D} 点伤害。充能 1 个闪电充能球。',
  },
  BANDAGE_UP: {
    name: '包扎',
    desc: '回复 4 点生命。消耗。',
    upgDesc: '回复 6 点生命。消耗。',
  },
  BARRAGE: {
    name: '弹幕齐射',
    desc: '你每有 1 个已充能的充能球，造成 {D} 点伤害。',
  },
  BATTLE_HYMN: {
    name: '战歌',
    desc: '在你的回合开始时，将一张「惩戒」放入你的手牌。',
    upgDesc: '固有。在你的回合开始时，将一张「惩戒」放入你的手牌。',
  },
  BEAM_CELL: {
    name: '光束射线',
    desc: '造成 {D} 点伤害。给予 1 层易伤。',
    upgDesc: '造成 {D} 点伤害。给予 2 层易伤。',
  },
  BECOME_ALMIGHTY: {
    name: '成为全能',
    desc: '获得 3 点力量。',
    upgDesc: '获得 4 点力量。',
  },
  BETA: {
    name: '贝塔',
    desc: '将一张「欧米茄」洗入你的抽牌堆。消耗。',
  },
  BIASED_COGNITION: {
    name: '偏差认知',
    desc: '获得 4 点集中。在你的回合开始时，失去 1 点集中。',
    upgDesc: '获得 5 点集中。在你的回合开始时，失去 1 点集中。',
  },
  BITE: {
    name: '噬咬',
    desc: '造成 {D} 点伤害。回复 2 点生命。',
    upgDesc: '造成 {D} 点伤害。回复 3 点生命。',
  },
  BLASPHEMY: {
    name: '亵渎',
    desc: '进入神格。下回合死亡。消耗。',
    upgDesc: '保留。进入神格。下回合死亡。消耗。',
  },
  BLIND: {
    name: '致盲',
    desc: '给予 2 层虚弱。',
    upgDesc: '给予所有敌人 2 层虚弱。',
  },
  BLIZZARD: {
    name: '暴雪',
    desc: '对所有敌人造成本场战斗中充能过的冰霜充能球数量×2 点伤害。',
    upgDesc: '对所有敌人造成本场战斗中充能过的冰霜充能球数量×3 点伤害。',
  },
  BOOT_SEQUENCE: {
    name: '启动流程',
    desc: '固有。获得 {B} 点格挡。消耗。',
  },
  BOWLING_BASH: {
    name: '碰撞连击',
    desc: '战斗中每有一名敌人，造成 {D} 点伤害。',
  },
  BRILLIANCE: {
    name: '光辉',
    desc: '造成 {D} 点伤害。额外造成等同于本场战斗中获得过的真言数的伤害。',
  },
  BUFFER: {
    name: '缓冲',
    desc: '阻止下一次你将受到的生命值损失。',
    upgDesc: '阻止下 2 次你将受到的生命值损失。',
  },
  BULLSEYE: {
    name: '瞄准靶心',
    desc: '造成 {D} 点伤害。给予 2 层锁定。',
    upgDesc: '造成 {D} 点伤害。给予 3 层锁定。',
  },
  BURN: {
    name: '灼伤',
    desc: '不能被打出。在你的回合结束时，受到 2 点伤害。',
    upgDesc: '不能被打出。在你的回合结束时，受到 4 点伤害。',
  },
  CAPACITOR: {
    name: '扩容',
    desc: '获得 2 个充能球栏位。',
    upgDesc: '获得 3 个充能球栏位。',
  },
  CARVE_REALITY: {
    name: '改造现实',
    desc: '造成 {D} 点伤害。将一张「惩戒」放入你的手牌。',
  },
  CHAOS: {
    name: '混沌',
    desc: '充能 1 个随机充能球。',
    upgDesc: '充能 2 个随机充能球。',
  },
  CHARGE_BATTERY: {
    name: '充能电池',
    desc: '获得 {B} 点格挡。下回合获得 1 点能量。',
  },
  CHILL: {
    name: '冰寒',
    desc: '战斗中每有一名敌人，充能 1 个冰霜充能球。消耗。',
    upgDesc: '固有。战斗中每有一名敌人，充能 1 个冰霜充能球。消耗。',
  },
  CHRYSALIS: {
    name: '结茧',
    desc: '将 3 张随机技能牌洗入你的抽牌堆，它们在本场战斗中耗能变为 0。消耗。',
    upgDesc: '将 5 张随机技能牌洗入你的抽牌堆，它们在本场战斗中耗能变为 0。消耗。',
  },
  CLAW: {
    name: '爪击',
    desc: '造成 {D} 点伤害。本场战斗中所有「爪击」的伤害增加 2 点。',
  },
  CLUMSY: {
    name: '笨拙',
    desc: '不能被打出。虚无。',
  },
  COLD_SNAP: {
    name: '寒流',
    desc: '造成 {D} 点伤害。充能 1 个冰霜充能球。',
  },
  COLLECT: {
    name: '收集',
    desc: '在接下来的 X 个回合开始时，将一张「奇迹+」放入你的手牌。消耗。',
    upgDesc: '在接下来的 X+1 个回合开始时，将一张「奇迹+」放入你的手牌。消耗。',
  },
  COMPILE_DRIVER: {
    name: '编译驱动',
    desc: '造成 {D} 点伤害。你每有 1 种不同的充能球，抽 1 张牌。',
  },
  CONCLUDE: {
    name: '终结',
    desc: '对所有敌人造成 {D} 点伤害。结束你的回合。',
  },
  CONJURE_BLADE: {
    name: '聚能成刃',
    desc: '将一张攻击次数为 X 的「灭除之刃」洗入你的抽牌堆。消耗。',
    upgDesc: '将一张攻击次数为 X+1 的「灭除之刃」洗入你的抽牌堆。消耗。',
  },
  CONSECRATE: {
    name: '供奉',
    desc: '对所有敌人造成 {D} 点伤害。',
  },
  CONSUME: {
    name: '耗尽',
    desc: '获得 2 点集中。失去 1 个充能球栏位。',
    upgDesc: '获得 3 点集中。失去 1 个充能球栏位。',
  },
  COOLHEADED: {
    name: '冷静头脑',
    desc: '充能 1 个冰霜充能球。抽 1 张牌。',
    upgDesc: '充能 1 个冰霜充能球。抽 2 张牌。',
  },
  CORE_SURGE: {
    name: '核心电涌',
    desc: '造成 {D} 点伤害。获得 1 层人工制品。消耗。',
  },
  CREATIVE_AI: {
    name: '创造性AI',
    desc: '在你的回合开始时，将一张随机能力牌放入你的手牌。',
  },
  CRESCENDO: {
    name: '渐强',
    desc: '保留。进入愤怒。消耗。',
  },
  CRUSH_JOINTS: {
    name: '粉碎关节',
    desc: '造成 {D} 点伤害。如果你打出的上一张牌是技能牌，给予 1 层易伤。',
    upgDesc: '造成 {D} 点伤害。如果你打出的上一张牌是技能牌，给予 2 层易伤。',
  },
  CURSE_OF_THE_BELL: {
    name: '铃铛诅咒',
    desc: '不能被打出。无法从你的牌组中移除。',
  },
  CUT_THROUGH_FATE: {
    name: '斩破命运',
    desc: '造成 {D} 点伤害。占卜 2。抽 1 张牌。',
    upgDesc: '造成 {D} 点伤害。占卜 3。抽 1 张牌。',
  },
  DARKNESS: {
    name: '漆黑',
    desc: '充能 1 个黑暗充能球。',
    upgDesc: '充能 1 个黑暗充能球。触发所有黑暗充能球的被动效果。',
  },
  DARK_SHACKLES: {
    name: '黑暗镣铐',
    desc: '使一名敌人在本回合失去 9 点力量。消耗。',
    upgDesc: '使一名敌人在本回合失去 15 点力量。消耗。',
  },
  DAZED: {
    name: '晕眩',
    desc: '不能被打出。虚无。',
  },
  DECAY: {
    name: '腐朽',
    desc: '不能被打出。在你的回合结束时，受到 2 点伤害。',
  },
  DECEIVE_REALITY: {
    name: '欺瞒现实',
    desc: '获得 {B} 点格挡。将一张「安全」放入你的手牌。',
  },
  DEEP_BREATH: {
    name: '深呼吸',
    desc: '将你的弃牌堆洗入抽牌堆。抽 1 张牌。',
    upgDesc: '将你的弃牌堆洗入抽牌堆。抽 2 张牌。',
  },
  DEFEND_BLUE: {
    name: '防御',
    desc: '获得 {B} 点格挡。',
  },
  DEFEND_PURPLE: {
    name: '防御',
    desc: '获得 {B} 点格挡。',
  },
  DEFRAGMENT: {
    name: '碎片整理',
    desc: '获得 1 点集中。',
    upgDesc: '获得 2 点集中。',
  },
  DEUS_EX_MACHINA: {
    name: '机械降神',
    desc: '不能被打出。当你抽到这张牌时，将 2 张「奇迹」放入你的手牌，并消耗这张牌。',
    upgDesc: '不能被打出。当你抽到这张牌时，将 3 张「奇迹」放入你的手牌，并消耗这张牌。',
  },
  DEVA_FORM: {
    name: '天人形态',
    desc: '虚无。在你的回合开始时，获得 1 点能量，并使这个数值增加 1。',
    upgDesc: '在你的回合开始时，获得 1 点能量，并使这个数值增加 1。',
  },
  DEVOTION: {
    name: '虔诚',
    desc: '在你的回合开始时，获得 2 点真言。',
    upgDesc: '在你的回合开始时，获得 3 点真言。',
  },
  DISCOVERY: {
    name: '发现',
    desc: '从 3 张随机牌中选择 1 张加入你的手牌，它在本回合耗能为 0。消耗。',
    upgDesc: '从 3 张随机牌中选择 1 张加入你的手牌，它在本回合耗能为 0。',
  },
  DOOM_AND_GLOOM: {
    name: '愁云惨雾',
    desc: '对所有敌人造成 {D} 点伤害。充能 1 个黑暗充能球。',
  },
  DOUBLE_ENERGY: {
    name: '双倍能量',
    desc: '将你的能量翻倍。消耗。',
  },
  DOUBT: {
    name: '疑虑',
    desc: '不能被打出。在你的回合结束时，获得 1 层虚弱。',
  },
  DRAMATIC_ENTRANCE: {
    name: '闪亮登场',
    desc: '固有。对所有敌人造成 {D} 点伤害。消耗。',
  },
  DUALCAST: {
    name: '双重释放',
    desc: '激发你最右侧的充能球两次。',
  },
  ECHO_FORM: {
    name: '回响形态',
    desc: '虚无。你每回合打出的第一张牌会打出两次。',
    upgDesc: '你每回合打出的第一张牌会打出两次。',
  },
  ELECTRODYNAMICS: {
    name: '电动力学',
    desc: '闪电充能球现在会击中所有敌人。充能 2 个闪电充能球。',
    upgDesc: '闪电充能球现在会击中所有敌人。充能 3 个闪电充能球。',
  },
  EMPTY_BODY: {
    name: '化体为空',
    desc: '获得 {B} 点格挡。退出当前姿态。',
  },
  EMPTY_FIST: {
    name: '化拳为空',
    desc: '造成 {D} 点伤害。退出当前姿态。',
  },
  EMPTY_MIND: {
    name: '化智为空',
    desc: '抽 2 张牌。退出当前姿态。',
    upgDesc: '抽 3 张牌。退出当前姿态。',
  },
  ENLIGHTENMENT: {
    name: '开悟',
    desc: '在本回合中，将你手牌中所有牌的耗能降低至 1。',
    upgDesc: '在本场战斗中，将你手牌中所有牌的耗能降低至 1。',
  },
  EQUILIBRIUM: {
    name: '均衡',
    desc: '获得 {B} 点格挡。本回合保留你的手牌。',
  },
  ERUPTION: {
    name: '喷发',
    desc: '造成 {D} 点伤害。进入愤怒。',
  },
  ESTABLISHMENT: {
    name: '确立基础',
    desc: '每当一张牌被保留时，使其在本场战斗中的耗能减少 1。',
    upgDesc: '固有。每当一张牌被保留时，使其在本场战斗中的耗能减少 1。',
  },
  EVALUATE: {
    name: '评估',
    desc: '获得 {B} 点格挡。将一张「洞察」洗入你的抽牌堆。',
  },
  EXPUNGER: {
    name: '灭除之刃',
    desc: '造成 {D} 点伤害 X 次。',
  },
  FAME_AND_FORTUNE: {
    name: '名利双收',
    desc: '获得 25 金币。',
    upgDesc: '获得 30 金币。',
  },
  FASTING: {
    name: '斋戒',
    desc: '获得 3 点力量和 3 点敏捷。在你的回合开始时少获得 1 点能量。',
    upgDesc: '获得 4 点力量和 4 点敏捷。在你的回合开始时少获得 1 点能量。',
  },
  FEAR_NO_EVIL: {
    name: '不惧妖邪',
    desc: '造成 {D} 点伤害。如果目标敌人的意图是攻击，进入平静。',
  },
  FINESSE: {
    name: '妙计',
    desc: '获得 {B} 点格挡。抽 1 张牌。',
  },
  FISSION: {
    name: '裂变',
    desc: '移除你的所有充能球。每移除 1 个充能球，获得 1 点能量并抽 1 张牌。消耗。',
    upgDesc: '激发你的所有充能球。每激发 1 个充能球，获得 1 点能量并抽 1 张牌。消耗。',
  },
  FLASH_OF_STEEL: {
    name: '亮剑',
    desc: '造成 {D} 点伤害。抽 1 张牌。',
  },
  FLURRY_OF_BLOWS: {
    name: '疾风连击',
    desc: '造成 {D} 点伤害。每当你切换姿态时，将这张牌从弃牌堆放回你的手牌。',
  },
  FLYING_SLEEVES: {
    name: '流云飞袖',
    desc: '保留。造成 {D} 点伤害 2 次。',
  },
  FOLLOW_UP: {
    name: '追击',
    desc: '造成 {D} 点伤害。如果你打出的上一张牌是攻击牌，获得 1 点能量。',
  },
  FORCE_FIELD: {
    name: '力场',
    desc: '本场战斗中你每打出一张能力牌，这张牌的耗能减少 1。获得 {B} 点格挡。',
  },
  FOREIGN_INFLUENCE: {
    name: '他山之石',
    desc: '从 3 张任意颜色的随机攻击牌中选择 1 张放入你的手牌。消耗。',
    upgDesc: '从 3 张任意颜色的随机攻击牌中选择 1 张放入你的手牌，它在本回合耗能为 0。消耗。',
  },
  FORESIGHT: {
    name: '先见之明',
    desc: '在你的回合开始时，占卜 3。',
    upgDesc: '在你的回合开始时，占卜 4。',
  },
  FORETHOUGHT: {
    name: '预谋',
    desc: '将你手牌中的 1 张牌放到抽牌堆底部，它在被打出前耗能变为 0。',
    upgDesc: '将你手牌中的任意张牌放到抽牌堆底部，它们在被打出前耗能变为 0。',
  },
  FTL: {
    name: '超光速',
    desc: '造成 {D} 点伤害。如果你在本回合打出的牌少于 3 张，抽 1 张牌。',
    upgDesc: '造成 {D} 点伤害。如果你在本回合打出的牌少于 4 张，抽 1 张牌。',
  },
  FUSION: {
    name: '聚变',
    desc: '充能 1 个等离子充能球。',
  },
  GENETIC_ALGORITHM: {
    name: '遗传算法',
    desc: '获得 1 点格挡。每次打出时，本牌的格挡永久增加 2 点。消耗。',
    upgDesc: '获得 1 点格挡。每次打出时，本牌的格挡永久增加 3 点。消耗。',
  },
  GLACIER: {
    name: '冰川',
    desc: '获得 {B} 点格挡。充能 2 个冰霜充能球。',
  },
  GOOD_INSTINCTS: {
    name: '优秀直觉',
    desc: '获得 {B} 点格挡。',
  },
  GO_FOR_THE_EYES: {
    name: '眼部攻击',
    desc: '造成 {D} 点伤害。如果目标敌人的意图是攻击，给予 1 层虚弱。',
    upgDesc: '造成 {D} 点伤害。如果目标敌人的意图是攻击，给予 2 层虚弱。',
  },
  HALT: {
    name: '停顿',
    desc: '获得 3 点格挡。处于愤怒时，额外获得 9 点格挡。',
    upgDesc: '获得 4 点格挡。处于愤怒时，额外获得 14 点格挡。',
  },
  HAND_OF_GREED: {
    name: '贪婪之手',
    desc: '造成 {D} 点伤害。如果斩杀非爪牙敌人，获得 20 金币。',
    upgDesc: '造成 {D} 点伤害。如果斩杀非爪牙敌人，获得 25 金币。',
  },
  HEATSINKS: {
    name: '散热片',
    desc: '你每打出一张能力牌，抽 1 张牌。',
    upgDesc: '你每打出一张能力牌，抽 2 张牌。',
  },
  HELLO_WORLD: {
    name: '你好，世界',
    desc: '在你的回合开始时，将一张随机普通牌放入你的手牌。',
    upgDesc: '固有。在你的回合开始时，将一张随机普通牌放入你的手牌。',
  },
  HOLOGRAM: {
    name: '全息影像',
    desc: '获得 {B} 点格挡。将弃牌堆中的 1 张牌放入你的手牌。消耗。',
    upgDesc: '获得 {B} 点格挡。将弃牌堆中的 1 张牌放入你的手牌。',
  },
  HYPERBEAM: {
    name: '超能光束',
    desc: '对所有敌人造成 {D} 点伤害。失去 3 点集中。',
  },
  IMPATIENCE: {
    name: '急躁',
    desc: '如果你的手牌中没有攻击牌，抽 2 张牌。',
    upgDesc: '如果你的手牌中没有攻击牌，抽 3 张牌。',
  },
  INDIGNATION: {
    name: '义愤填膺',
    desc: '如果你处于愤怒，给予所有敌人 3 层易伤；否则进入愤怒。',
    upgDesc: '如果你处于愤怒，给予所有敌人 5 层易伤；否则进入愤怒。',
  },
  INJURY: {
    name: '受伤',
    desc: '不能被打出。',
  },
  INNER_PEACE: {
    name: '内心宁静',
    desc: '如果你处于平静，抽 3 张牌；否则进入平静。',
    upgDesc: '如果你处于平静，抽 4 张牌；否则进入平静。',
  },
  INSIGHT: {
    name: '洞察',
    desc: '保留。抽 2 张牌。消耗。',
    upgDesc: '保留。抽 3 张牌。消耗。',
  },
  JAX: {
    name: 'J.A.X.',
    desc: '失去 3 点生命。获得 2 点力量。',
    upgDesc: '失去 3 点生命。获得 3 点力量。',
  },
  JACK_OF_ALL_TRADES: {
    name: '花样百出',
    desc: '将 1 张随机无色牌放入你的手牌。消耗。',
    upgDesc: '将 2 张随机无色牌放入你的手牌。消耗。',
  },
  JUDGMENT: {
    name: '审判',
    desc: '如果目标敌人的生命值小于或等于 30，将其生命值变为 0。',
    upgDesc: '如果目标敌人的生命值小于或等于 40，将其生命值变为 0。',
  },
  JUST_LUCKY: {
    name: '幸运一击',
    desc: '占卜 1。获得 {B} 点格挡。造成 {D} 点伤害。',
    upgDesc: '占卜 2。获得 {B} 点格挡。造成 {D} 点伤害。',
  },
  LEAP: {
    name: '飞跃',
    desc: '获得 {B} 点格挡。',
  },
  LESSON_LEARNED: {
    name: '勤学精进',
    desc: '造成 {D} 点伤害。如果斩杀非爪牙敌人，随机升级你牌组中的一张牌。消耗。',
  },
  LIKE_WATER: {
    name: '如水',
    desc: '在你的回合结束时，如果你处于平静，获得 5 点格挡。',
    upgDesc: '在你的回合结束时，如果你处于平静，获得 7 点格挡。',
  },
  LIVE_FOREVER: {
    name: '长生不老',
    desc: '获得 6 层多层护甲。',
    upgDesc: '获得 8 层多层护甲。',
  },
  LOOP: {
    name: '循环',
    desc: '在你的回合开始时，触发你最右侧充能球的被动效果 1 次。',
    upgDesc: '在你的回合开始时，触发你最右侧充能球的被动效果 2 次。',
  },
  MACHINE_LEARNING: {
    name: '机器学习',
    desc: '在你的回合开始时，额外抽 1 张牌。',
    upgDesc: '固有。在你的回合开始时，额外抽 1 张牌。',
  },
  MADNESS: {
    name: '疯狂',
    desc: '使你手牌中一张随机牌在本场战斗中耗能变为 0。消耗。',
  },
  MAGNETISM: {
    name: '磁力',
    desc: '在你的回合开始时，将一张随机无色牌放入你的手牌。',
  },
  MASTER_OF_STRATEGY: {
    name: '战略大师',
    desc: '抽 3 张牌。消耗。',
    upgDesc: '抽 4 张牌。消耗。',
  },
  MASTER_REALITY: {
    name: '主宰现实',
    desc: '在战斗中生成的任何牌都会被自动升级。',
  },
  MAYHEM: {
    name: '混乱',
    desc: '在你的回合开始时，打出你抽牌堆顶部的牌。',
  },
  MEDITATE: {
    name: '冥想',
    desc: '将弃牌堆中的 1 张牌放入你的手牌并保留它。进入平静。结束你的回合。',
    upgDesc: '将弃牌堆中的 2 张牌放入你的手牌并保留它们。进入平静。结束你的回合。',
  },
  MELTER: {
    name: '熔化',
    desc: '移除目标敌人的所有格挡。造成 {D} 点伤害。',
  },
  MENTAL_FORTRESS: {
    name: '心灵堡垒',
    desc: '每当你切换姿态时，获得 4 点格挡。',
    upgDesc: '每当你切换姿态时，获得 6 点格挡。',
  },
  METAMORPHOSIS: {
    name: '羽化',
    desc: '将 3 张随机攻击牌洗入你的抽牌堆，它们在本场战斗中耗能变为 0。消耗。',
    upgDesc: '将 5 张随机攻击牌洗入你的抽牌堆，它们在本场战斗中耗能变为 0。消耗。',
  },
  METEOR_STRIKE: {
    name: '陨石打击',
    desc: '造成 {D} 点伤害。充能 3 个等离子充能球。',
  },
  MIND_BLAST: {
    name: '心灵震爆',
    desc: '固有。造成等同于你抽牌堆中牌数的伤害。',
  },
  MIRACLE: {
    name: '奇迹',
    desc: '保留。获得 1 点能量。消耗。',
    upgDesc: '保留。获得 2 点能量。消耗。',
  },
  MULTI_CAST: {
    name: '多重释放',
    desc: '激发你最右侧的充能球 X 次。',
    upgDesc: '激发你最右侧的充能球 X+1 次。',
  },
  NECRONOMICURSE: {
    name: '死灵诅咒',
    desc: '不能被打出。无法逃脱这份诅咒（无法移除，被消耗时会重新回到手牌）。',
  },
  NIRVANA: {
    name: '涅槃',
    desc: '每当你占卜时，获得 3 点格挡。',
    upgDesc: '每当你占卜时，获得 4 点格挡。',
  },
  NORMALITY: {
    name: '凡庸',
    desc: '不能被打出。只要这张牌在你的手牌中，你本回合最多只能打出 3 张牌。',
  },
  OMEGA: {
    name: '欧米茄',
    desc: '在你的回合结束时，对所有敌人造成 50 点伤害。',
    upgDesc: '在你的回合结束时，对所有敌人造成 60 点伤害。',
  },
  OMNISCIENCE: {
    name: '全知',
    desc: '从你的抽牌堆中选择一张牌，将其打出两次并消耗。消耗。',
  },
  OVERCLOCK: {
    name: '超频',
    desc: '抽 2 张牌。将一张「灼伤」放入你的弃牌堆。',
    upgDesc: '抽 3 张牌。将一张「灼伤」放入你的弃牌堆。',
  },
  PAIN: {
    name: '疼痛',
    desc: '不能被打出。只要这张牌在你的手牌中，每当你打出其他牌时，失去 1 点生命。',
  },
  PANACEA: {
    name: '万能药',
    desc: '获得 1 层人工制品。消耗。',
    upgDesc: '获得 2 层人工制品。消耗。',
  },
  PANACHE: {
    name: '华丽收场',
    desc: '每当你在单回合内打出 5 张牌，对所有敌人造成 10 点伤害。',
    upgDesc: '每当你在单回合内打出 5 张牌，对所有敌人造成 14 点伤害。',
  },
  PANIC_BUTTON: {
    name: '紧急按钮',
    desc: '获得 {B} 点格挡。你在接下来的 2 个回合内无法从卡牌获得格挡。消耗。',
  },
  PARASITE: {
    name: '寄生',
    desc: '不能被打出。如果这张牌从你的牌组中被变化或移除，失去 3 点最大生命值。',
  },
  PERSEVERANCE: {
    name: '坚持',
    desc: '保留。获得 {B} 点格挡。每当这张牌被保留时，在本场战斗中其格挡增加 2 点。',
    upgDesc: '保留。获得 {B} 点格挡。每当这张牌被保留时，在本场战斗中其格挡增加 3 点。',
  },
  PRAY: {
    name: '祈祷',
    desc: '获得 3 点真言。将一张「洞察」洗入你的抽牌堆。',
    upgDesc: '获得 4 点真言。将一张「洞察」洗入你的抽牌堆。',
  },
  PRESSURE_POINTS: {
    name: '点穴',
    desc: '给予 8 层印记。所有敌人失去等同于其印记层数的生命。',
    upgDesc: '给予 11 层印记。所有敌人失去等同于其印记层数的生命。',
  },
  PRIDE: {
    name: '傲慢',
    desc: '固有。在你的回合结束时，将一张此牌的复制品放到你的抽牌堆顶部。消耗。',
  },
  PROSTRATE: {
    name: '五体投地',
    desc: '获得 2 点真言。获得 {B} 点格挡。',
    upgDesc: '获得 3 点真言。获得 {B} 点格挡。',
  },
  PROTECT: {
    name: '护身',
    desc: '保留。获得 {B} 点格挡。',
  },
  PURITY: {
    name: '净化',
    desc: '选择并消耗你手牌中最多 3 张牌。消耗。',
    upgDesc: '选择并消耗你手牌中最多 5 张牌。消耗。',
  },
  RAGNAROK: {
    name: '诸神黄昏',
    desc: '随机对一名敌人造成 {D} 点伤害 5 次。',
    upgDesc: '随机对一名敌人造成 {D} 点伤害 6 次。',
  },
  RAINBOW: {
    name: '彩虹',
    desc: '充能 1 个闪电、1 个冰霜和 1 个黑暗充能球。消耗。',
    upgDesc: '充能 1 个闪电、1 个冰霜和 1 个黑暗充能球。',
  },
  REACH_HEAVEN: {
    name: '立地升天',
    desc: '造成 {D} 点伤害。将一张「穿透」洗入你的抽牌堆。',
  },
  REBOOT: {
    name: '重启',
    desc: '将你的手牌和弃牌堆全部洗入抽牌堆。抽 4 张牌。消耗。',
    upgDesc: '将你的手牌和弃牌堆全部洗入抽牌堆。抽 6 张牌。消耗。',
  },
  REBOUND: {
    name: '弹回',
    desc: '造成 {D} 点伤害。将你本回合打出的下一张牌放到你的抽牌堆顶部。',
  },
  RECURSION: {
    name: '递归',
    desc: '激发你最右侧的充能球，再充能一个刚刚被激发的充能球。',
  },
  RECYCLE: {
    name: '回收',
    desc: '消耗一张牌。获得等同于其耗能的能量。',
  },
  REGRET: {
    name: '悔恨',
    desc: '不能被打出。在你的回合结束时，失去等同于你手牌数量的生命。',
  },
  REINFORCED_BODY: {
    name: '硬化机体',
    desc: '获得 7 点格挡 X 次。',
    upgDesc: '获得 9 点格挡 X 次。',
  },
  REPROGRAM: {
    name: '重编程',
    desc: '失去 1 点集中。获得 1 点力量和 1 点敏捷。',
    upgDesc: '失去 2 点集中。获得 2 点力量和 2 点敏捷。',
  },
  RIP_AND_TEAR: {
    name: '狂乱撕扯',
    desc: '随机对一名敌人造成 {D} 点伤害 2 次。',
  },
  RITUAL_DAGGER: {
    name: '仪式匕首',
    desc: '造成 {D} 点伤害。如果斩杀非爪牙敌人，本牌的伤害永久增加 3 点。消耗。',
    upgDesc: '造成 {D} 点伤害。如果斩杀非爪牙敌人，本牌的伤害永久增加 5 点。消耗。',
  },
  RUSHDOWN: {
    name: '猛虎下山',
    desc: '每当你进入愤怒时，抽 2 张牌。',
  },
  SADISTIC_NATURE: {
    name: '残虐天性',
    desc: '每当你对敌人施加一个负面效果，使其受到 5 点伤害。',
    upgDesc: '每当你对敌人施加一个负面效果，使其受到 7 点伤害。',
  },
  SAFETY: {
    name: '安全',
    desc: '保留。获得 {B} 点格挡。消耗。',
  },
  SANCTITY: {
    name: '圣洁',
    desc: '获得 {B} 点格挡。如果你打出的上一张牌是技能牌，抽 2 张牌。',
  },
  SANDS_OF_TIME: {
    name: '时之沙',
    desc: '保留。造成 {D} 点伤害。每当这张牌被保留时，使其在本场战斗中的耗能减少 1。',
  },
  SASH_WHIP: {
    name: '腰带抽打',
    desc: '造成 {D} 点伤害。如果你打出的上一张牌是攻击牌，给予 1 层虚弱。',
    upgDesc: '造成 {D} 点伤害。如果你打出的上一张牌是攻击牌，给予 2 层虚弱。',
  },
  SCRAPE: {
    name: '刮削',
    desc: '造成 {D} 点伤害。抽 4 张牌，丢弃其中所有耗能不为 0 的牌。',
    upgDesc: '造成 {D} 点伤害。抽 5 张牌，丢弃其中所有耗能不为 0 的牌。',
  },
  SCRAWL: {
    name: '潦草急就',
    desc: '持续抽牌直到你的手牌上限已满。消耗。',
  },
  SECRET_TECHNIQUE: {
    name: '秘密技法',
    desc: '从你的抽牌堆中选择一张技能牌放入你的手牌。消耗。',
    upgDesc: '从你的抽牌堆中选择一张技能牌放入你的手牌。',
  },
  SECRET_WEAPON: {
    name: '秘密武器',
    desc: '从你的抽牌堆中选择一张攻击牌放入你的手牌。消耗。',
    upgDesc: '从你的抽牌堆中选择一张攻击牌放入你的手牌。',
  },
  SEEK: {
    name: '搜寻',
    desc: '从你的抽牌堆中选择 1 张牌放入你的手牌。消耗。',
    upgDesc: '从你的抽牌堆中选择 2 张牌放入你的手牌。消耗。',
  },
  SELF_REPAIR: {
    name: '自我修复',
    desc: '在战斗结束时，回复 7 点生命。',
    upgDesc: '在战斗结束时，回复 10 点生命。',
  },
  SHAME: {
    name: '羞耻',
    desc: '不能被打出。在你的回合结束时，获得 1 层脆弱。',
  },
  SHIV: {
    name: '小刀',
    desc: '造成 {D} 点伤害。消耗。',
  },
  SIGNATURE_MOVE: {
    name: '招牌技',
    desc: '只有在这是你手牌中唯一的攻击牌时才能打出。造成 {D} 点伤害。',
  },
  SIMMERING_FURY: {
    name: '怒火中烧',
    desc: '在你的下个回合开始时，进入愤怒并抽 2 张牌。',
    upgDesc: '在你的下个回合开始时，进入愤怒并抽 3 张牌。',
  },
  SKIM: {
    name: '快速检索',
    desc: '抽 3 张牌。',
    upgDesc: '抽 4 张牌。',
  },
  SLIMED: {
    name: '黏液',
    desc: '消耗。',
  },
  SMITE: {
    name: '惩戒',
    desc: '保留。造成 {D} 点伤害。消耗。',
  },
  SPIRIT_SHIELD: {
    name: '精神护盾',
    desc: '你手牌中每有 1 张其他牌，获得 3 点格挡。',
    upgDesc: '你手牌中每有 1 张其他牌，获得 4 点格挡。',
  },
  STACK: {
    name: '堆栈',
    desc: '获得等同于你弃牌堆中牌数的格挡。',
    upgDesc: '获得等同于你弃牌堆中牌数 + {B} 的格挡。',
  },
  STATIC_DISCHARGE: {
    name: '静电释放',
    desc: '每当你受到未被格挡的攻击伤害时，充能 1 个闪电充能球。',
    upgDesc: '每当你受到未被格挡的攻击伤害时，充能 2 个闪电充能球。',
  },
  STEAM_BARRIER: {
    name: '蒸汽护壁',
    desc: '获得 {B} 点格挡。本场战斗中每次打出时，本牌的格挡减少 1 点。',
  },
  STORM: {
    name: '雷暴',
    desc: '你每打出一张能力牌，充能 1 个闪电充能球。',
    upgDesc: '固有。你每打出一张能力牌，充能 1 个闪电充能球。',
  },
  STREAMLINE: {
    name: '精简改良',
    desc: '造成 {D} 点伤害。本场战斗中每次打出时，本牌的耗能减少 1。',
  },
  STRIKE_BLUE: {
    name: '打击',
    desc: '造成 {D} 点伤害。',
  },
  STRIKE_PURPLE: {
    name: '打击',
    desc: '造成 {D} 点伤害。',
  },
  STUDY: {
    name: '研习',
    desc: '在你的回合结束时，将一张「洞察」洗入你的抽牌堆。',
  },
  SUNDER: {
    name: '分离',
    desc: '造成 {D} 点伤害。如果击杀敌人，获得 3 点能量。',
  },
  SWEEPING_BEAM: {
    name: '扫荡射线',
    desc: '对所有敌人造成 {D} 点伤害。抽 1 张牌。',
  },
  SWIFT_STRIKE: {
    name: '迅捷打击',
    desc: '造成 {D} 点伤害。',
  },
  SWIVEL: {
    name: '旋身',
    desc: '获得 {B} 点格挡。你打出的下一张攻击牌耗能变为 0。',
  },
  TALK_TO_THE_HAND: {
    name: '以手拒之',
    desc: '造成 {D} 点伤害。每当你攻击该敌人时，获得 2 点格挡。消耗。',
    upgDesc: '造成 {D} 点伤害。每当你攻击该敌人时，获得 3 点格挡。消耗。',
  },
  TANTRUM: {
    name: '发泄',
    desc: '造成 {D} 点伤害 3 次。进入愤怒。将这张牌洗入你的抽牌堆。',
    upgDesc: '造成 {D} 点伤害 4 次。进入愤怒。将这张牌洗入你的抽牌堆。',
  },
  TEMPEST: {
    name: '暴风雨',
    desc: '充能 X 个闪电充能球。消耗。',
    upgDesc: '充能 X+1 个闪电充能球。消耗。',
  },
  THE_BOMB: {
    name: '炸弹',
    desc: '在 3 个回合结束时，对所有敌人造成 40 点伤害。',
    upgDesc: '在 3 个回合结束时，对所有敌人造成 50 点伤害。',
  },
  THINKING_AHEAD: {
    name: '深谋远虑',
    desc: '抽 2 张牌。将你手牌中的 1 张牌放到你的抽牌堆顶部。消耗。',
    upgDesc: '抽 2 张牌。将你手牌中的 1 张牌放到你的抽牌堆顶部。',
  },
  THIRD_EYE: {
    name: '天眼',
    desc: '获得 {B} 点格挡。占卜 3。',
    upgDesc: '获得 {B} 点格挡。占卜 5。',
  },
  THROUGH_VIOLENCE: {
    name: '穿透',
    desc: '保留。造成 {D} 点伤害。消耗。',
  },
  THUNDER_STRIKE: {
    name: '雷霆打击',
    desc: '本场战斗中每充能过 1 个闪电充能球，随机对一名敌人造成 {D} 点伤害。',
  },
  TRANQUILITY: {
    name: '安宁',
    desc: '保留。进入平静。消耗。',
  },
  TRANSMUTATION: {
    name: '转化',
    desc: '将 X 张随机无色牌放入你的手牌，它们在本回合耗能为 0。消耗。',
    upgDesc: '将 X 张已升级的随机无色牌放入你的手牌，它们在本回合耗能为 0。消耗。',
  },
  TRIP: {
    name: '绊倒',
    desc: '给予 2 层易伤。',
    upgDesc: '给予所有敌人 2 层易伤。',
  },
  TURBO: {
    name: '内核加速',
    desc: '获得 2 点能量。将一张「虚空」放入你的弃牌堆。',
    upgDesc: '获得 3 点能量。将一张「虚空」放入你的弃牌堆。',
  },
  VAULT: {
    name: '跃迁',
    desc: '在本回合之后额外进行一个回合。结束你的回合。消耗。',
  },
  VIGILANCE: {
    name: '警惕',
    desc: '获得 {B} 点格挡。进入平静。',
  },
  VIOLENCE: {
    name: '暴力',
    desc: '将你抽牌堆中 3 张随机攻击牌放入你的手牌。消耗。',
    upgDesc: '将你抽牌堆中 4 张随机攻击牌放入你的手牌。消耗。',
  },
  VOID: {
    name: '虚空',
    desc: '不能被打出。虚无。当你抽到这张牌时，失去 1 点能量。',
  },
  WALLOP: {
    name: '当头棒喝',
    desc: '造成 {D} 点伤害。获得等同于未被格挡伤害的格挡。',
  },
  WAVE_OF_THE_HAND: {
    name: '摆手',
    desc: '在本回合中，每当你获得格挡时，给予所有敌人 1 层虚弱。',
    upgDesc: '在本回合中，每当你获得格挡时，给予所有敌人 2 层虚弱。',
  },
  WEAVE: {
    name: '交织',
    desc: '造成 {D} 点伤害。每当你占卜时，将这张牌从弃牌堆放回你的手牌。',
  },
  WHEEL_KICK: {
    name: '回环踢',
    desc: '造成 {D} 点伤害。抽 2 张牌。',
  },
  WHITE_NOISE: {
    name: '白噪声',
    desc: '将一张随机能力牌放入你的手牌，它在本回合耗能为 0。消耗。',
  },
  WINDMILL_STRIKE: {
    name: '旋转打击',
    desc: '保留。造成 {D} 点伤害。每当这张牌被保留时，在本场战斗中其伤害增加 4 点。',
    upgDesc: '保留。造成 {D} 点伤害。每当这张牌被保留时，在本场战斗中其伤害增加 5 点。',
  },
  WISH: {
    name: '许愿',
    desc: '选择一项：获得 6 层多层护甲、3 点力量或 25 金币。消耗。',
    upgDesc: '选择一项：获得 8 层多层护甲、4 点力量或 30 金币。消耗。',
  },
  WORSHIP: {
    name: '敬拜',
    desc: '获得 5 点真言。',
    upgDesc: '保留。获得 5 点真言。',
  },
  WOUND: {
    name: '伤口',
    desc: '不能被打出。',
  },
  WREATH_OF_FLAME: {
    name: '火焰纹',
    desc: '你的下一次攻击额外造成 5 点伤害。',
    upgDesc: '你的下一次攻击额外造成 8 点伤害。',
  },
  WRITHE: {
    name: '苦恼',
    desc: '不能被打出。固有。',
  },
  ZAP: {
    name: '电击',
    desc: '充能 1 个闪电充能球。',
  },
};
