export interface ZhItemText {
  name: string;
  desc: string;
}

/**
 * 《杀戮尖塔》官方简体中文遗物字典（Desktop V2.3.4，共 180 件遗物）
 * 键名为引擎 relic enumName（与 /tmp/sts-enums.json 一致）
 */
export const ZH_RELICS: Record<string, ZhItemText> = {
  AKABEKO: {
    name: '赤牛',
    desc: '每场战斗中，你打出的第一张攻击牌额外造成 8 点伤害。',
  },
  ART_OF_WAR: {
    name: '孙子兵法',
    desc: '如果你在当前回合没有打出任何攻击牌，在下一回合开始时获得 1 点额外能量。',
  },
  BIRD_FACED_URN: {
    name: '鸟面瓮',
    desc: '每当你打出一张能力牌，回复 2 点生命。',
  },
  BLOODY_IDOL: {
    name: '血神像',
    desc: '每当你获得金币，回复 5 点生命。',
  },
  BLUE_CANDLE: {
    name: '蓝蜡烛',
    desc: '原本无法打出的诅咒牌现在可以被打出。打出诅咒牌会失去 1 点生命并将其消耗。',
  },
  BRIMSTONE: {
    name: '硫磺',
    desc: '在你的回合开始时，你获得 2 点力量，所有敌人也获得 1 点力量。',
  },
  CALIPERS: {
    name: '外卡钳',
    desc: '在你的回合开始时，你不再失去全部格挡，而是最多失去 15 点格挡。',
  },
  CAPTAINS_WHEEL: {
    name: '船舵',
    desc: '在每场战斗的第 3 回合开始时，获得 18 点格挡。',
  },
  CENTENNIAL_PUZZLE: {
    name: '百年积木',
    desc: '每场战斗中，当你第一次失去生命时，抽 3 张牌。',
  },
  CERAMIC_FISH: {
    name: '陶瓷小鱼',
    desc: '每当你向牌组中添加一张牌，获得 9 金币。',
  },
  CHAMPION_BELT: {
    name: '冠军腰带',
    desc: '每当你给予敌人易伤时，同时给予其 1 层虚弱。',
  },
  CHARONS_ASHES: {
    name: '卡戎之灰',
    desc: '每当你消耗一张牌，对所有敌人造成 3 点伤害。',
  },
  CHEMICAL_X: {
    name: '化学物X',
    desc: '所有耗能为 X 的牌效果增加 2（即 X 视作 X+2）。',
  },
  CLOAK_CLASP: {
    name: '斗篷扣',
    desc: '在你的回合结束时，你每有 1 张手牌，获得 1 点格挡。',
  },
  DARKSTONE_PERIAPT: {
    name: '黑石护符',
    desc: '每当你获得一张诅咒牌，最大生命值增加 6。',
  },
  DEAD_BRANCH: {
    name: '枯木树枝',
    desc: '每当你消耗一张牌，将一张随机牌加入你的手牌。',
  },
  DUALITY: {
    name: '两仪',
    desc: '每当你打出一张攻击牌，获得 1 点临时敏捷（本回合结束时失去）。',
  },
  ECTOPLASM: {
    name: '灵体外质',
    desc: '在你的回合开始时获得 1 点额外能量。你无法再获得任何金币。',
  },
  EMOTION_CHIP: {
    name: '情感芯片',
    desc: '如果你在上一回合失去过生命，在你的回合开始时触发所有充能球的被动效果。',
  },
  FROZEN_CORE: {
    name: '冻结核心',
    desc: '替换「破损核心」。在你的回合结束时，如果你有空的充能球栏位，生成 1 个冰霜充能球。',
  },
  FROZEN_EYE: {
    name: '冻结之眼',
    desc: '查看抽牌堆时，卡牌将按照即将抽到的真实顺序排列显示。',
  },
  GAMBLING_CHIP: {
    name: '赌博筹码',
    desc: '在每场战斗开始时，你可以弃掉任意数量的手牌，然后抽取相同数量的牌。',
  },
  GINGER: {
    name: '生姜',
    desc: '你不会再被施加虚弱状态。',
  },
  GOLDEN_EYE: {
    name: '黄金眼',
    desc: '每当你预见时，多预见 2 张牌。',
  },
  GREMLIN_HORN: {
    name: '地精之角',
    desc: '每当有敌人死亡时，获得 1 点能量并抽 1 张牌。',
  },
  HAND_DRILL: {
    name: '手钻',
    desc: '每当你击破一名敌人的格挡时，给予其 2 层易伤。',
  },
  HAPPY_FLOWER: {
    name: '开心小花',
    desc: '每过 3 个回合，在你的回合开始时获得 1 点能量。',
  },
  HORN_CLEAT: {
    name: '羊角夹板',
    desc: '在每场战斗的第 2 回合开始时，获得 14 点格挡。',
  },
  HOVERING_KITE: {
    name: '悬浮风筝',
    desc: '每回合中，当你第一次弃牌时，获得 1 点能量。',
  },
  ICE_CREAM: {
    name: '冰淇淋',
    desc: '未用完的能量可以在回合之间保留，不会在回合结束时清空。',
  },
  INCENSE_BURNER: {
    name: '香炉',
    desc: '每过 6 个回合，获得 1 层无实体（所有伤害和生命值损失降为 1）。',
  },
  INK_BOTTLE: {
    name: '墨水瓶',
    desc: '你每打出 10 张牌，抽 1 张牌。',
  },
  INSERTER: {
    name: '插件',
    desc: '每过 2 个回合，获得 1 个充能球栏位。',
  },
  KUNAI: {
    name: '苦无',
    desc: '你每在同一回合内打出 3 张攻击牌，获得 1 点敏捷。',
  },
  LETTER_OPENER: {
    name: '开信刀',
    desc: '你每在同一回合内打出 3 张技能牌，对所有敌人造成 5 点伤害。',
  },
  LIZARD_TAIL: {
    name: '蜥蜴尾巴',
    desc: '当你要被杀死时，免死并回复至最大生命值的 50%（仅生效一次）。',
  },
  MAGIC_FLOWER: {
    name: '魔法花',
    desc: '战斗中的生命回复效果提升 50%。',
  },
  MARK_OF_THE_BLOOM: {
    name: '绽放印记',
    desc: '你无法再以任何方式回复生命。',
  },
  MEDICAL_KIT: {
    name: '医药箱',
    desc: '原本无法打出的状态牌现在可以被打出。打出状态牌会将其消耗。',
  },
  MELANGE: {
    name: '混酿',
    desc: '每当你洗牌时，预见 3。',
  },
  MERCURY_HOURGLASS: {
    name: '水银沙漏',
    desc: '在你的回合开始时，对所有敌人造成 3 点伤害。',
  },
  MUMMIFIED_HAND: {
    name: '干瘪之手',
    desc: '每当你打出一张能力牌，随机让你手牌中的 1 张牌在本回合耗能变为 0。',
  },
  NECRONOMICON: {
    name: '死灵之书',
    desc: '每回合中你打出的第一张耗能为 2 或以上的攻击牌会被额外打出一次。拾起时获得一张无法移除的诅咒牌「死灵诅咒」。',
  },
  NILRYS_CODEX: {
    name: '尼利的宝典',
    desc: '在每回合结束时，你可以从 3 张随机牌中选择 1 张洗入你的抽牌堆。',
  },
  NUNCHAKU: {
    name: '双截棍',
    desc: '你每打出 10 张攻击牌，获得 1 点能量。',
  },
  ODD_MUSHROOM: {
    name: '奇怪的蘑菇',
    desc: '当你处于易伤状态时，受到的攻击伤害加成从 50% 降低至 25%。',
  },
  OMAMORI: {
    name: '御守',
    desc: '抵消接下来你将获得的 2 张诅咒牌。',
  },
  ORANGE_PELLETS: {
    name: '橙色药丸',
    desc: '每当你在一回合内同时打出攻击牌、技能牌和能力牌，移除你身上的所有负面效果。',
  },
  ORICHALCUM: {
    name: '奥利哈钢',
    desc: '如果你在回合结束时没有任何格挡，获得 6 点格挡。',
  },
  ORNAMENTAL_FAN: {
    name: '折扇',
    desc: '你每在同一回合内打出 3 张攻击牌，获得 4 点格挡。',
  },
  PAPER_KRANE: {
    name: '纸鹤',
    desc: '处于虚弱状态的敌人造成的攻击伤害再额外减少 15%（总共减少 40%，而非 25%）。',
  },
  PAPER_PHROG: {
    name: '纸蛙',
    desc: '处于易伤状态的敌人受到的攻击伤害再额外增加 25%（总共增加 75%，而非 50%）。',
  },
  PEN_NIB: {
    name: '钢笔尖',
    desc: '你每打出的第 10 张攻击牌造成双倍伤害。',
  },
  PHILOSOPHERS_STONE: {
    name: '贤者之石',
    desc: '在你的回合开始时获得 1 点额外能量。所有敌人在战斗开始时获得 1 点力量。',
  },
  POCKETWATCH: {
    name: '怀表',
    desc: '每当你在一回合内打出的牌不超过 3 张时，在下一回合开始时额外抽 3 张牌。',
  },
  RED_SKULL: {
    name: '红头骨',
    desc: '当你的生命值等于或低于最大生命值的 50% 时，获得 3 点额外力量。',
  },
  RUNIC_CUBE: {
    name: '符文立方体',
    desc: '每当你失去生命时，抽 1 张牌。',
  },
  RUNIC_DOME: {
    name: '符文圆顶',
    desc: '在你的回合开始时获得 1 点额外能量。你不再能看到敌人的意图。',
  },
  RUNIC_PYRAMID: {
    name: '符文金字塔',
    desc: '在你的回合结束时，不再弃掉你的手牌。',
  },
  SACRED_BARK: {
    name: '神圣树皮',
    desc: '所有药水的效果翻倍。',
  },
  SELF_FORMING_CLAY: {
    name: '自成型黏土',
    desc: '每当你在战斗中失去生命，在下一回合开始时获得 3 点格挡。',
  },
  SHURIKEN: {
    name: '手里剑',
    desc: '你每在同一回合内打出 3 张攻击牌，获得 1 点力量。',
  },
  SNECKO_EYE: {
    name: '异蛇之眼',
    desc: '在你的回合开始时额外抽 2 张牌。每场战斗开始时你进入混乱状态（抽到的牌耗能随机变为 0~3）。',
  },
  SNECKO_SKULL: {
    name: '异蛇头骨',
    desc: '每当你给予敌人中毒时，额外给予 1 层中毒。',
  },
  SOZU: {
    name: '添水',
    desc: '在你的回合开始时获得 1 点额外能量。你无法再获得任何药水。',
  },
  STONE_CALENDAR: {
    name: '石历',
    desc: '在每场战斗的第 7 回合结束时，对所有敌人造成 52 点伤害。',
  },
  STRANGE_SPOON: {
    name: '奇怪的勺子',
    desc: '打出后本应消耗的牌有 50% 概率不消耗，改为进入弃牌堆。',
  },
  STRIKE_DUMMY: {
    name: '打击木偶',
    desc: '所有名称中包含「打击」的牌额外造成 3 点伤害。',
  },
  SUNDIAL: {
    name: '日晷',
    desc: '每当你洗牌 3 次，获得 2 点能量。',
  },
  THE_ABACUS: {
    name: '算盘',
    desc: '每当你洗牌时，获得 6 点格挡。',
  },
  THE_BOOT: {
    name: '历战之靴',
    desc: '每当你造成 4 点或以下（且至少 1 点）未被格挡的攻击伤害时，将其提升至 5 点。',
  },
  THE_SPECIMEN: {
    name: '生物样本',
    desc: '每当一名敌人死亡时，将其身上的中毒层数转移给另一名随机敌人。',
  },
  TINGSHA: {
    name: '铜钹',
    desc: '每当你在自己的回合中弃掉一张牌时，对一名随机敌人造成 3 点伤害。',
  },
  TOOLBOX: {
    name: '工具箱',
    desc: '在每场战斗开始时，从 3 张随机无色牌中选择 1 张加入你的手牌。',
  },
  TORII: {
    name: '鸟居',
    desc: '每当你将受到 5 点或以下未被格挡的攻击伤害时，将其降低为 1 点。',
  },
  TOUGH_BANDAGES: {
    name: '结实绷带',
    desc: '每当你在自己的回合中弃掉一张牌时，获得 3 点格挡。',
  },
  TOY_ORNITHOPTER: {
    name: '玩具扑翼机',
    desc: '每当你使用一瓶药水，回复 5 点生命。',
  },
  TUNGSTEN_ROD: {
    name: '钨合金棍',
    desc: '每当你将要失去生命时，失去的生命减少 1 点。',
  },
  TURNIP: {
    name: '芜菁',
    desc: '你不会再被施加脆弱状态。',
  },
  TWISTED_FUNNEL: {
    name: '扭曲漏斗',
    desc: '在每场战斗开始时，给予所有敌人 4 层中毒。',
  },
  UNCEASING_TOP: {
    name: '不休陀螺',
    desc: '每当你在自己的回合中手牌为空时，抽 1 张牌。',
  },
  VELVET_CHOKER: {
    name: '天鹅绒项圈',
    desc: '在你的回合开始时获得 1 点额外能量。你每回合最多只能打出 6 张牌。',
  },
  VIOLET_LOTUS: {
    name: '紫莲花',
    desc: '每当你退出平静姿态时，额外获得 1 点能量（共获得 3 点能量）。',
  },
  WARPED_TONGS: {
    name: '弯曲铁钳',
    desc: '在你的回合开始时，随机升级你手牌中的 1 张牌（仅限本场战斗）。',
  },
  WRIST_BLADE: {
    name: '腕刃',
    desc: '所有耗能为 0 的攻击牌额外造成 4 点伤害。',
  },
  BLACK_BLOOD: {
    name: '黑暗之血',
    desc: '替换「燃烧之血」。在战斗结束时，回复 12 点生命。',
  },
  BURNING_BLOOD: {
    name: '燃烧之血',
    desc: '在战斗结束时，回复 6 点生命。',
  },
  MEAT_ON_THE_BONE: {
    name: '带骨肉',
    desc: '如果你在战斗结束时生命值等于或低于最大生命值的 50%，回复 12 点生命。',
  },
  FACE_OF_CLERIC: {
    name: '牧师的脸',
    desc: '每场战斗结束时，最大生命值增加 1。',
  },
  ANCHOR: {
    name: '锚',
    desc: '在每场战斗开始时，获得 10 点格挡。',
  },
  ANCIENT_TEA_SET: {
    name: '古茶具',
    desc: '每当你进入休息处，在下一场战斗开始时获得 2 点额外能量。',
  },
  BAG_OF_MARBLES: {
    name: '弹珠袋',
    desc: '在每场战斗开始时，给予所有敌人 1 层易伤。',
  },
  BAG_OF_PREPARATION: {
    name: '准备背包',
    desc: '在每场战斗开始时，额外抽 2 张牌。',
  },
  BLOOD_VIAL: {
    name: '小血瓶',
    desc: '在每场战斗开始时，回复 2 点生命。',
  },
  BOTTLED_FLAME: {
    name: '瓶装火焰',
    desc: '拾起时，选择牌组中的 1 张攻击牌；每场战斗开始时，它总会出现在你的起始手牌中。',
  },
  BOTTLED_LIGHTNING: {
    name: '瓶装闪电',
    desc: '拾起时，选择牌组中的 1 张技能牌；每场战斗开始时，它总会出现在你的起始手牌中。',
  },
  BOTTLED_TORNADO: {
    name: '瓶装旋风',
    desc: '拾起时，选择牌组中的 1 张能力牌；每场战斗开始时，它总会出现在你的起始手牌中。',
  },
  BRONZE_SCALES: {
    name: '铜制鳞片',
    desc: '在每场战斗开始时，获得 3 层荆棘（受到攻击时反伤 3 点）。',
  },
  BUSTED_CROWN: {
    name: '破碎王冠',
    desc: '在你的回合开始时获得 1 点额外能量。你在卡牌奖励画面中可选择的卡牌数量减少 2 张。',
  },
  CLOCKWORK_SOUVENIR: {
    name: '发条纪念品',
    desc: '在每场战斗开始时，获得 1 层人工制品。',
  },
  COFFEE_DRIPPER: {
    name: '咖啡滤杯',
    desc: '在你的回合开始时获得 1 点额外能量。你无法再在休息处休息。',
  },
  CRACKED_CORE: {
    name: '破损核心',
    desc: '在每场战斗开始时，生成 1 个闪电充能球。',
  },
  CURSED_KEY: {
    name: '诅咒钥匙',
    desc: '在你的回合开始时获得 1 点额外能量。每当你打开非 Boss 宝箱，获得 1 张随机诅咒牌。',
  },
  DAMARU: {
    name: '手摇鼓',
    desc: '在你的回合开始时，获得 1 点真言。',
  },
  DATA_DISK: {
    name: '数据磁盘',
    desc: '在每场战斗开始时，获得 1 点集中。',
  },
  DU_VU_DOLL: {
    name: '巫毒娃娃',
    desc: '你牌组中每有 1 张诅咒牌，在每场战斗开始时获得 1 点力量。',
  },
  ENCHIRIDION: {
    name: '英雄手册',
    desc: '在每场战斗开始时，将 1 张随机能力牌加入你的手牌，其在本回合耗能变为 0。',
  },
  FOSSILIZED_HELIX: {
    name: '螺旋化石',
    desc: '阻止你在每场战斗中受到的第一次生命值损失（获得 1 层缓冲）。',
  },
  FUSION_HAMMER: {
    name: '聚变之锤',
    desc: '在你的回合开始时获得 1 点额外能量。你无法再在休息处锻造（升级卡牌）。',
  },
  GIRYA: {
    name: '壶铃',
    desc: '你现在可以在休息处举重以永久获得 1 点力量（最多 3 次），每场战斗开始时生效。',
  },
  GOLD_PLATED_CABLES: {
    name: '镀金缆线',
    desc: '你最右侧充能球的被动效果会额外触发 1 次。',
  },
  GREMLIN_VISAGE: {
    name: '地精面容',
    desc: '在每场战斗开始时，你获得 1 层虚弱。',
  },
  HOLY_WATER: {
    name: '圣水',
    desc: '替换「至纯之水」。在每场战斗开始时，将 3 张「奇迹」加入你的手牌。',
  },
  LANTERN: {
    name: '灯笼',
    desc: '在每场战斗的第 1 回合开始时，获得 1 点能量。',
  },
  MARK_OF_PAIN: {
    name: '痛楚印记',
    desc: '在你的回合开始时获得 1 点额外能量。在每场战斗开始时，将 2 张「伤口」洗入你的抽牌堆。',
  },
  MUTAGENIC_STRENGTH: {
    name: '突变之力',
    desc: '在每场战斗开始时，获得 3 点力量；在你的第 1 回合结束时，失去 3 点力量。',
  },
  NEOWS_LAMENT: {
    name: '涅奥的哀恸',
    desc: '接下来 3 场战斗中的所有敌人初始生命值均为 1。',
  },
  NINJA_SCROLL: {
    name: '忍者卷轴',
    desc: '在每场战斗开始时，将 3 张「小刀」加入你的手牌。',
  },
  NUCLEAR_BATTERY: {
    name: '核能电池',
    desc: '在每场战斗开始时，生成 1 个等离子充能球。',
  },
  ODDLY_SMOOTH_STONE: {
    name: '意外光滑的石头',
    desc: '在每场战斗开始时，获得 1 点敏捷。',
  },
  PANTOGRAPH: {
    name: '缩放仪',
    desc: '在 Boss 战开始时，回复 25 点生命。',
  },
  PRESERVED_INSECT: {
    name: '昆虫标本',
    desc: '精英战斗中的敌人初始生命值减少 25%。',
  },
  PURE_WATER: {
    name: '至纯之水',
    desc: '在每场战斗开始时，将 1 张「奇迹」加入你的手牌。',
  },
  RED_MASK: {
    name: '红面具',
    desc: '在每场战斗开始时，给予所有敌人 1 层虚弱。',
  },
  RING_OF_THE_SERPENT: {
    name: '蛇之戒指',
    desc: '替换「蛇之戒」。在你的每个回合开始时额外抽 1 张牌。',
  },
  RING_OF_THE_SNAKE: {
    name: '蛇之戒',
    desc: '在每场战斗开始时，额外抽 2 张牌。',
  },
  RUNIC_CAPACITOR: {
    name: '符文电容器',
    desc: '在每场战斗开始时，获得 3 个额外的充能球栏位。',
  },
  SLAVERS_COLLAR: {
    name: '奴隶贩子项圈',
    desc: '在精英战和 Boss 战中，你的回合开始时获得 1 点额外能量。',
  },
  SLING_OF_COURAGE: {
    name: '勇气投石索',
    desc: '在精英战斗开始时，获得 2 点力量。',
  },
  SYMBIOTIC_VIRUS: {
    name: '共生病毒',
    desc: '在每场战斗开始时，生成 1 个黑暗充能球。',
  },
  TEARDROP_LOCKET: {
    name: '泪滴吊坠盒',
    desc: '在每场战斗开始时，进入平静姿态。',
  },
  THREAD_AND_NEEDLE: {
    name: '针线',
    desc: '在每场战斗开始时，获得 4 层多层护甲。',
  },
  VAJRA: {
    name: '金刚杵',
    desc: '在每场战斗开始时，获得 1 点力量。',
  },
  ASTROLABE: {
    name: '星盘',
    desc: '拾起时，选择牌组中的 3 张牌进行变化，随后将它们全部升级。',
  },
  BLACK_STAR: {
    name: '黑星',
    desc: '精英敌人现在会额外掉落 1 件遗物（共掉落 2 件）。',
  },
  CALLING_BELL: {
    name: '召唤铃铛',
    desc: '拾起时，获得一张无法移除的诅咒牌「铃铛的诅咒」，以及 3 件遗物（普通、罕见、稀有各 1 件）。',
  },
  CAULDRON: {
    name: '药水坩埚',
    desc: '拾起时，立即酿造 5 瓶随机药水供你拾取。',
  },
  CULTIST_HEADPIECE: {
    name: '邪教徒头套',
    desc: '你感觉更健谈了（每场战斗开始时会喊「咔咔！」，无实际数值效果）。',
  },
  DOLLYS_MIRROR: {
    name: '多莉之镜',
    desc: '拾起时，选择并复制牌组中的 1 张牌加入你的牌组。',
  },
  DREAM_CATCHER: {
    name: '捕梦网',
    desc: '每当你在休息处休息，你可以额外获得一次卡牌奖励。',
  },
  EMPTY_CAGE: {
    name: '空鸟笼',
    desc: '拾起时，从你的牌组中移除 2 张牌。',
  },
  ETERNAL_FEATHER: {
    name: '永恒羽毛',
    desc: '每当你进入休息处，牌组中每有 5 张牌回复 3 点生命。',
  },
  FROZEN_EGG: {
    name: '冰冻之蛋',
    desc: '每当你向牌组中添加一张能力牌，将其自动升级。',
  },
  GOLDEN_IDOL: {
    name: '金神像',
    desc: '敌人掉落的金币增加 25%。',
  },
  JUZU_BRACELET: {
    name: '念珠手链',
    desc: '问号（？）房间不会再出现普通战斗。',
  },
  LEES_WAFFLE: {
    name: '李家华夫饼',
    desc: '拾起时，最大生命值增加 7，并回复全部生命。',
  },
  MANGO: {
    name: '芒果',
    desc: '拾起时，最大生命值增加 14。',
  },
  MATRYOSHKA: {
    name: '套娃',
    desc: '接下来你打开的 2 个非 Boss 宝箱会额外包含 1 件遗物。',
  },
  MAW_BANK: {
    name: '巨口储蓄罐',
    desc: '每当你攀爬一层，获得 12 金币。一旦你在商店花费金币，此效果即永久失效。',
  },
  MEAL_TICKET: {
    name: '餐券',
    desc: '每当你进入商店，回复 15 点生命。',
  },
  MEMBERSHIP_CARD: {
    name: '会员卡',
    desc: '所有商店商品享受 50% 折扣（半价）。',
  },
  MOLTEN_EGG: {
    name: '熔火之蛋',
    desc: '每当你向牌组中添加一张攻击牌，将其自动升级。',
  },
  NLOTHS_GIFT: {
    name: '恩洛斯的礼物',
    desc: '战斗奖励中出现稀有牌的概率变为原来的 3 倍。',
  },
  NLOTHS_HUNGRY_FACE: {
    name: '恩洛斯的饥饿面容',
    desc: '你打开的下一个非 Boss 宝箱将是空的。',
  },
  OLD_COIN: {
    name: '古钱币',
    desc: '拾起时，获得 300 金币。',
  },
  ORRERY: {
    name: '星象仪',
    desc: '拾起时，连续选择 5 次卡牌奖励并将所选卡牌加入你的牌组。',
  },
  PANDORAS_BOX: {
    name: '潘多拉魔盒',
    desc: '拾起时，将牌组中所有的「打击」和「防御」变化为随机卡牌。',
  },
  PEACE_PIPE: {
    name: '宁静烟斗',
    desc: '你现在可以在休息处移除牌组中的 1 张牌。',
  },
  PEAR: {
    name: '梨子',
    desc: '拾起时，最大生命值增加 10。',
  },
  POTION_BELT: {
    name: '药水腰带',
    desc: '拾起时，获得 2 个额外的药水栏位。',
  },
  PRAYER_WHEEL: {
    name: '转经轮',
    desc: '普通敌人现在会额外掉落 1 次卡牌奖励。',
  },
  PRISMATIC_SHARD: {
    name: '棱镜碎片',
    desc: '战斗奖励中现在会出现任意职业的卡牌与无色牌；若你不是故障机器人，战斗开始时额外获得 1 个充能球栏位。',
  },
  QUESTION_CARD: {
    name: '问号牌',
    desc: '在卡牌奖励画面中，额外增加 1 张可选卡牌。',
  },
  REGAL_PILLOW: {
    name: '皇家枕头',
    desc: '在休息处休息时，额外回复 15 点生命。',
  },
  SSSERPENT_HEAD: {
    name: '蛇头',
    desc: '每当你进入问号（？）房间，获得 50 金币。',
  },
  SHOVEL: {
    name: '铲子',
    desc: '你现在可以在休息处挖掘以获得 1 件遗物。',
  },
  SINGING_BOWL: {
    name: '颂钵',
    desc: '在向牌组添加卡牌时，你可以选择放弃选牌并改为增加 2 点最大生命值。',
  },
  SMILING_MASK: {
    name: '微笑面具',
    desc: '商人的移除卡牌服务价格固定为 50 金币。',
  },
  SPIRIT_POOP: {
    name: '精灵大便',
    desc: '很不愉快（无实际战斗效果，结算分数 -1）。',
  },
  STRAWBERRY: {
    name: '草莓',
    desc: '拾起时，最大生命值增加 7。',
  },
  THE_COURIER: {
    name: '送货员',
    desc: '商人不再缺货（购买后立即补货），且所有商品享受 20% 折扣。',
  },
  TINY_CHEST: {
    name: '小宝箱',
    desc: '你每进入 4 个问号（？）房间，第 4 个必定是宝箱房间。',
  },
  TINY_HOUSE: {
    name: '小房子',
    desc: '拾起时，获得 1 瓶随机药水、50 金币、最大生命值增加 5、获得 1 张牌，并随机升级牌组中的 1 张牌。',
  },
  TOXIC_EGG: {
    name: '毒素之蛋',
    desc: '每当你向牌组中添加一张技能牌，将其自动升级。',
  },
  WAR_PAINT: {
    name: '战纹颜料',
    desc: '拾起时，随机升级牌组中的 2 张技能牌。',
  },
  WHETSTONE: {
    name: '磨刀石',
    desc: '拾起时，随机升级牌组中的 2 张攻击牌。',
  },
  WHITE_BEAST_STATUE: {
    name: '白兽雕像',
    desc: '每场战斗结束后必定掉落一瓶药水。',
  },
  WING_BOOTS: {
    name: '飞翼靴',
    desc: '在选择下一个房间时，你可以无视路线连线任意前往下一层的房间（最多使用 3 次）。',
  },
  CIRCLET: {
    name: '头环',
    desc: '尽可能收集更多（当遗物池耗尽时获得，无实际战斗效果）。',
  },
  RED_CIRCLET: {
    name: '红头环',
    desc: '仅在异常情况下出现（无实际战斗效果）。',
  },
};
