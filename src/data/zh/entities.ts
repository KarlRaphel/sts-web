// Official-aligned Simplified Chinese (STS1 Desktop V2.3.4) dictionaries
// for Monsters, Encounters, Player/Monster Statuses, Core Keywords, Intents, and Rooms.

export interface StatusZhEntry {
  name: string;
  desc: string;
  kind: 'buff' | 'debuff' | 'neutral';
}

export interface KeywordZhEntry {
  name: string;
  desc: string;
}

export interface IntentZhEntry {
  label: string;
  desc: string;
}

export interface RoomZhEntry {
  label: string;
  short: string;
  desc: string;
}

export const ZH_MONSTERS: Record<string, string> = {
  ACID_SLIME_L: '酸液史莱姆 (大)',
  ACID_SLIME_M: '酸液史莱姆 (中)',
  ACID_SLIME_S: '酸液史莱姆 (小)',
  AWAKENED_ONE: '觉醒者',
  BEAR: '熊',
  BLUE_SLAVER: '蓝色奴隶贩子',
  BOOK_OF_STABBING: '扎人的书',
  BRONZE_AUTOMATON: '青铜机械人偶',
  BRONZE_ORB: '铜制圆球',
  BYRD: '异鸟',
  CENTURION: '百夫长',
  CHOSEN: '被选中者',
  CORRUPT_HEART: '腐化之心',
  CULTIST: '邪教徒',
  DAGGER: '匕首',
  DARKLING: '小黑',
  DECA: '八体',
  DONU: '甜圈',
  EXPLODER: '爆炸机',
  FAT_GREMLIN: '胖地精',
  FUNGI_BEAST: '真菌兽',
  GIANT_HEAD: '巨型头颅',
  GREEN_LOUSE: '绿虱虫',
  GREMLIN_LEADER: '地精首领',
  GREMLIN_NOB: '地精大块头',
  GREMLIN_WIZARD: '地精法师',
  HEXAGHOST: '六火亡魂',
  JAW_WORM: '大颚虫',
  LAGAVULIN: '乐加维林',
  LOOTER: '抢劫犯',
  MAD_GREMLIN: '火大地精',
  MUGGER: '强盗',
  MYSTIC: '神秘学家',
  NEMESIS: '天罚',
  ORB_WALKER: '圆球行者',
  POINTY: '尖头',
  RED_LOUSE: '红虱虫',
  RED_SLAVER: '红色奴隶贩子',
  REPTOMANCER: '瞬影巫师',
  REPULSOR: '斥力机',
  ROMEO: '罗密欧',
  SENTRY: '哨卫',
  SHELLED_PARASITE: '带壳寄生怪',
  SHIELD_GREMLIN: '持盾地精',
  SLIME_BOSS: '史莱姆老大',
  SNAKE_PLANT: '蛇花',
  SNEAKY_GREMLIN: '卑鄙地精',
  SNECKO: '异蛇',
  SPHERIC_GUARDIAN: '球形防卫者',
  SPIKER: '尖刺机',
  SPIKE_SLIME_L: '尖刺史莱姆 (大)',
  SPIKE_SLIME_M: '尖刺史莱姆 (中)',
  SPIKE_SLIME_S: '尖刺史莱姆 (小)',
  SPIRE_GROWTH: '高塔成长体',
  SPIRE_SHIELD: '尖塔之盾',
  SPIRE_SPEAR: '尖塔之矛',
  TASKMASTER: '监工',
  THE_CHAMP: '第一勇士',
  THE_COLLECTOR: '收藏家',
  THE_GUARDIAN: '守护者',
  THE_MAW: '大口怪',
  TIME_EATER: '时间吞噬者',
  TORCH_HEAD: '火炬头',
  TRANSIENT: '瞬息魔',
  WRITHING_MASS: '扭曲团块',
};

export const ZH_ENCOUNTERS: Record<string, string> = {
  Cultist: '邪教徒',
  'Jaw Worm': '大颚虫',
  'Two Louse': '双虱虫',
  'Small Slimes': '小史莱姆群',
  'Blue Slaver': '蓝色奴隶贩子',
  'Gremlin Gang': '地精帮',
  Looter: '抢劫犯',
  'Large Slime': '大型史莱姆',
  'Lots Of Slimes': '史莱姆群',
  'Exordium Thugs': '塔底恶徒',
  'Exordium Wildlife': '塔底野生怪物',
  'Red Slaver': '红色奴隶贩子',
  'Three Louse': '三虱虫',
  'Two Fungi Beasts': '双真菌兽',
  'Gremlin Nob': '地精大块头',
  Lagavulin: '乐加维林',
  'Three Sentries': '三哨卫',
  'Slime Boss': '史莱姆老大',
  'The Guardian': '守护者',
  Hexaghost: '六火亡魂',
  'Spheric Guardian': '球形防卫者',
  Chosen: '被选中者',
  'Shell Parasite': '带壳寄生怪',
  'Three Byrds': '三异鸟',
  'Two Thieves': '双盗贼',
  'Chosen And Byrds': '被选中者与异鸟',
  'Sentry And Sphere': '哨卫与球形防卫者',
  'Snake Plant': '蛇花',
  Snecko: '异蛇',
  'Centurion And Healer': '百夫长与神秘学家',
  'Cultist And Chosen': '邪教徒与被选中者',
  'Three Cultist': '三邪教徒',
  'Shelled Parasite And Fungi': '带壳寄生怪与真菌兽',
  'Gremlin Leader': '地精首领',
  Slavers: '奴隶贩子团',
  'Book Of Stabbing': '扎人的书',
  Automaton: '青铜机械人偶',
  Collector: '收藏家',
  Champ: '第一勇士',
  'Three Darklings': '三小黑',
  'Orb Walker': '圆球行者',
  'Three Shapes': '三构装体',
  'Spire Growth': '高塔成长体',
  Transient: '瞬息魔',
  'Four Shapes': '四构装体',
  Maw: '大口怪',
  'Sphere And Two Shapes': '球形防卫者与双构装体',
  'Jaw Worm Horde': '大颚虫群',
  'Writhing Mass': '扭曲团块',
  'Giant Head': '巨型头颅',
  Nemesis: '天罚',
  Reptomancer: '瞬影巫师',
  'Awakened One': '觉醒者',
  'Time Eater': '时间吞噬者',
  'Donu And Deca': '甜圈与八体',
  'Shield And Spear': '尖塔之盾与尖塔之矛',
  'The Heart': '腐化之心',
  LAGAVULIN_EVENT: '乐加维林（事件）',
  COLOSSEUM_EVENT_SLAVERS: '竞技场·奴隶贩子',
  COLOSSEUM_EVENT_NOBS: '竞技场·监工与地精大块头',
  MASKED_BANDITS_EVENT: '蒙面强盗团',
  MUSHROOMS_EVENT: '真菌兽群（蘑菇事件）',
  MYSTERIOUS_SPHERE_EVENT: '双圆球行者（神秘球体）',
};

export const ZH_PLAYER_STATUS: Record<string, StatusZhEntry> = {
  'Double Damage': {
    name: '双倍伤害',
    desc: '本回合你的攻击造成双倍伤害。',
    kind: 'buff',
  },
  'Draw Reduction': {
    name: '抽牌减少',
    desc: '下回合少抽 1 张牌。',
    kind: 'debuff',
  },
  Frail: {
    name: '脆弱',
    desc: '从卡牌获得的格挡减少 25%。',
    kind: 'debuff',
  },
  Intangible: {
    name: '无实体',
    desc: '将所有受到的伤害和生命值失去降为 1 点。',
    kind: 'buff',
  },
  Vulnerable: {
    name: '易伤',
    desc: '受到的攻击伤害增加 50%。',
    kind: 'debuff',
  },
  Weak: {
    name: '虚弱',
    desc: '攻击造成的伤害减少 25%。',
    kind: 'debuff',
  },
  Bias: {
    name: '偏差',
    desc: '在你的回合开始时，失去等量集中。',
    kind: 'debuff',
  },
  Confused: {
    name: '混乱',
    desc: '每次抽牌时，该牌的耗能随机变为 0 到 3。',
    kind: 'debuff',
  },
  Constricted: {
    name: '缠绕',
    desc: '在你的回合结束时，受到等量伤害。',
    kind: 'debuff',
  },
  Entangled: {
    name: '缠身',
    desc: '本回合你无法打出攻击牌。',
    kind: 'debuff',
  },
  Fasting: {
    name: '斋戒',
    desc: '在你的回合开始时，失去等量能量。',
    kind: 'debuff',
  },
  Hex: {
    name: '邪咒',
    desc: '每当你打出一张非攻击牌时，将等量张「晕眩」洗入抽牌堆。',
    kind: 'debuff',
  },
  'Lose Dexterity': {
    name: '敏捷下降',
    desc: '在你的回合结束时，失去等量敏捷。',
    kind: 'debuff',
  },
  'Lose Strength': {
    name: '力量下降',
    desc: '在你的回合结束时，失去等量力量。',
    kind: 'debuff',
  },
  'No Block': {
    name: '无法格挡',
    desc: '你无法从卡牌获得格挡。',
    kind: 'debuff',
  },
  'No Draw': {
    name: '无法抽牌',
    desc: '本回合你无法再抽牌。',
    kind: 'debuff',
  },
  'Wraith Form': {
    name: '幽魂形态',
    desc: '在你的回合结束时，失去等量敏捷。',
    kind: 'debuff',
  },
  Barricade: {
    name: '壁垒',
    desc: '你的格挡不再在回合开始时消失。',
    kind: 'buff',
  },
  Blasphemer: {
    name: '亵渎者',
    desc: '在你的下回合开始时，直接死亡。',
    kind: 'debuff',
  },
  Corruption: {
    name: '腐化',
    desc: '所有技能牌耗能变为 0，打出技能牌时将其消耗。',
    kind: 'buff',
  },
  Electro: {
    name: '电动力学',
    desc: '你的闪电充能球会攻击所有敌人。',
    kind: 'buff',
  },
  Surrounded: {
    name: '背腹受敌',
    desc: '受到来自背后的攻击伤害增加 50%。对敌人使用指向性牌可转向面对该目标。',
    kind: 'debuff',
  },
  'Master Reality': {
    name: '支配现实',
    desc: '战斗中临时生成的卡牌会被自动升级。',
    kind: 'buff',
  },
  'Pen Nib': {
    name: '钢笔尖',
    desc: '你打出的下一张攻击牌造成双倍伤害。',
    kind: 'buff',
  },
  'Wrath Next Turn': {
    name: '下回合愤怒',
    desc: '在你的下回合开始时，进入「愤怒」姿态。',
    kind: 'buff',
  },
  Amplify: {
    name: '增幅',
    desc: '本回合你打出的下几张能力牌会被额外打出一次。',
    kind: 'buff',
  },
  Blur: {
    name: '残影',
    desc: '下回合开始时你的格挡不会消失。',
    kind: 'buff',
  },
  Buffer: {
    name: '缓冲',
    desc: '阻止你接下来受到的生命值失去。',
    kind: 'buff',
  },
  Collect: {
    name: '收集',
    desc: '在你的回合开始时，将一张「奇迹+」放入你的手牌。',
    kind: 'buff',
  },
  'Double Tap': {
    name: '双发',
    desc: '本回合你打出的下几张攻击牌会被额外打出一次。',
    kind: 'buff',
  },
  Duplication: {
    name: '复制',
    desc: '本回合你打出的下几张牌会被额外打出一次。',
    kind: 'buff',
  },
  'Echo Form': {
    name: '回响形态',
    desc: '每回合你打出的前几张牌会被额外打出一次。',
    kind: 'buff',
  },
  'Free Attack Power': {
    name: '免费攻击',
    desc: '本回合你打出的下几张攻击牌耗能变为 0。',
    kind: 'buff',
  },
  Rebound: {
    name: '弹回',
    desc: '本回合你打出的下一张牌会被放到抽牌堆顶部。',
    kind: 'buff',
  },
  Mantra: {
    name: '真言',
    desc: '累积达到 10 层真言时，进入「神格」姿态。',
    kind: 'buff',
  },
  Accuracy: {
    name: '精准',
    desc: '「小刀」造成的伤害增加等量点数。',
    kind: 'buff',
  },
  'After Image': {
    name: '余像',
    desc: '每当你打出一张牌时，获得等量格挡。',
    kind: 'buff',
  },
  'Battle Hymn': {
    name: '战歌',
    desc: '在你的回合开始时，将等量张「惩戒」放入手牌。',
    kind: 'buff',
  },
  Brutality: {
    name: '残暴',
    desc: '在你的回合开始时，失去等量生命并多抽等量张牌。',
    kind: 'buff',
  },
  Burst: {
    name: '爆发',
    desc: '本回合你打出的下几张技能牌会被额外打出一次。',
    kind: 'buff',
  },
  Combust: {
    name: '自燃',
    desc: '在你的回合结束时，失去生命并对所有敌人造成等量伤害。',
    kind: 'buff',
  },
  'Creative Ai': {
    name: '创造性 AI',
    desc: '在你的回合开始时，将等量张随机能力牌放入手牌。',
    kind: 'buff',
  },
  'Dark Embrace': {
    name: '黑暗之拥',
    desc: '每当有一张牌被消耗时，抽等量张牌。',
    kind: 'buff',
  },
  'Demon Form': {
    name: '恶魔形态',
    desc: '在你的回合开始时，获得等量力量。',
    kind: 'buff',
  },
  Deva: {
    name: '天人形态',
    desc: '在你的回合开始时获得能量，且每回合额外增加等量。',
    kind: 'buff',
  },
  Devotion: {
    name: '虔诚',
    desc: '在你的回合开始时，获得等量真言。',
    kind: 'buff',
  },
  'Draw Card Next Turn': {
    name: '下回合抽牌',
    desc: '在你的下回合开始时，额外抽等量张牌。',
    kind: 'buff',
  },
  Energized: {
    name: '能量充沛',
    desc: '在你的下回合开始时，获得等量额外能量。',
    kind: 'buff',
  },
  Envenom: {
    name: '涂毒',
    desc: '每当你造成未被格挡的攻击伤害时，给予目标等量层中毒。',
    kind: 'buff',
  },
  Establishment: {
    name: '确立基础',
    desc: '每当一张牌被保留时，其耗能在本场战斗中减少等量。',
    kind: 'buff',
  },
  Evolve: {
    name: '进化',
    desc: '每当你抽到一张状态牌时，抽等量张牌。',
    kind: 'buff',
  },
  'Feel No Pain': {
    name: '无惧疼痛',
    desc: '每当有一张牌被消耗时，获得等量格挡。',
    kind: 'buff',
  },
  'Fire Breathing': {
    name: '火焰吐息',
    desc: '每当你抽到一张状态牌或诅咒牌时，对所有敌人造成等量伤害。',
    kind: 'buff',
  },
  'Flame Barrier': {
    name: '火焰屏障',
    desc: '在本回合受到攻击时，向攻击者返还等量伤害。',
    kind: 'buff',
  },
  Focus: {
    name: '集中',
    desc: '提高你的充能球被动与激发效果的数值。',
    kind: 'buff',
  },
  Foresight: {
    name: '先见之明',
    desc: '在你的回合开始时，占卜等量张牌。',
    kind: 'buff',
  },
  'Hello World': {
    name: '你好，世界',
    desc: '在你的回合开始时，将等量张随机普通牌放入手牌。',
    kind: 'buff',
  },
  'Infinite Blades': {
    name: '无限刀刃',
    desc: '在你的回合开始时，将等量张「小刀」放入手牌。',
    kind: 'buff',
  },
  Juggernaut: {
    name: '势不可当',
    desc: '每当你获得格挡时，对一名随机敌人造成等量伤害。',
    kind: 'buff',
  },
  'Like Water': {
    name: '如水',
    desc: '在你的回合结束时，如果你处于「平静」姿态，获得等量格挡。',
    kind: 'buff',
  },
  Loop: {
    name: '循环',
    desc: '在你的回合开始时，额外触发你最右侧充能球的被动能力等量次。',
    kind: 'buff',
  },
  Magnetism: {
    name: '磁力',
    desc: '在你的回合开始时，将等量张随机无色牌放入手牌。',
    kind: 'buff',
  },
  Mayhem: {
    name: '乱战',
    desc: '在你的回合开始时，自动打出抽牌堆顶部的等量张牌。',
    kind: 'buff',
  },
  Metallicize: {
    name: '金属化',
    desc: '在你的回合结束时，获得等量格挡。',
    kind: 'buff',
  },
  'Next Turn Block': {
    name: '下回合格挡',
    desc: '在你的下回合开始时，获得等量格挡。',
    kind: 'buff',
  },
  'Noxious Fumes': {
    name: '毒雾',
    desc: '在你的回合开始时，给予所有敌人等量层中毒。',
    kind: 'buff',
  },
  Omega: {
    name: '欧米茄',
    desc: '在你的回合结束时，对所有敌人造成等量伤害。',
    kind: 'buff',
  },
  Panache: {
    name: '盛气凌人',
    desc: '每回合每打出 5 张牌，对所有敌人造成等量伤害。',
    kind: 'buff',
  },
  Phantasmal: {
    name: '幻影杀手',
    desc: '在你的下回合中，你的攻击造成双倍伤害。',
    kind: 'buff',
  },
  'Plated Armor': {
    name: '多层护甲',
    desc: '回合结束时获得等量格挡；每次受到未被格挡的攻击伤害时减少 1 层。',
    kind: 'buff',
  },
  Rage: {
    name: '狂怒',
    desc: '本回合每当你打出一张攻击牌时，获得等量格挡。',
    kind: 'buff',
  },
  Regen: {
    name: '再生',
    desc: '在你的回合结束时恢复等量生命，随后层数减 1。',
    kind: 'buff',
  },
  Ritual: {
    name: '仪式',
    desc: '在你的回合结束时，获得等量力量。',
    kind: 'buff',
  },
  Rupture: {
    name: '撕裂',
    desc: '每当你因卡牌效果失去生命时，获得等量力量。',
    kind: 'buff',
  },
  Sadistic: {
    name: '施虐天性',
    desc: '每当你对敌人施加负面效果时，对其造成等量伤害。',
    kind: 'buff',
  },
  'Static Discharge': {
    name: '静电释放',
    desc: '每当你受到未被格挡的攻击伤害时，生成等量个闪电充能球。',
    kind: 'buff',
  },
  Thorns: {
    name: '荆棘',
    desc: '受到攻击时，向攻击者返还等量伤害。',
    kind: 'buff',
  },
  'Thousand Cuts': {
    name: '凌迟',
    desc: '每当你打出一张牌时，对所有敌人造成等量伤害。',
    kind: 'buff',
  },
  'Tools Of The Trade': {
    name: '必备工具',
    desc: '在你的回合开始时，抽等量张牌并弃等量张牌。',
    kind: 'buff',
  },
  Vigor: {
    name: '活力',
    desc: '你的下一次攻击额外造成等量伤害。',
    kind: 'buff',
  },
  'Wave Of The Hand': {
    name: '挥手',
    desc: '本回合每当你获得格挡时，给予所有敌人等量层虚弱。',
    kind: 'buff',
  },
  Equilibrium: {
    name: '平衡',
    desc: '本回合结束时保留你的手牌。',
    kind: 'buff',
  },
  Artifact: {
    name: '人工制品',
    desc: '抵消接下来受到的负面效果。',
    kind: 'buff',
  },
  Dexterity: {
    name: '敏捷',
    desc: '提高你从卡牌获得的格挡值（负值时降低格挡值）。',
    kind: 'buff',
  },
  Strength: {
    name: '力量',
    desc: '提高你的攻击造成的伤害（负值时降低攻击伤害）。',
    kind: 'buff',
  },
  'The Bomb': {
    name: '炸弹',
    desc: '倒计时归零的回合结束时，对所有敌人造成高额伤害。',
    kind: 'buff',
  },
};

export const ZH_MONSTER_STATUS: Record<string, StatusZhEntry> = {
  Artifact: {
    name: '人工制品',
    desc: '抵消接下来受到的负面效果。',
    kind: 'buff',
  },
  'Block Return': {
    name: '格挡返回',
    desc: '每当你攻击该敌人时，你获得等量格挡。',
    kind: 'debuff',
  },
  Choked: {
    name: '勒脖',
    desc: '本回合每当你打出一张牌时，该敌人失去等量生命。',
    kind: 'debuff',
  },
  'Corpse Explosion': {
    name: '尸爆术',
    desc: '该敌人死亡时，对所有敌人造成等同于其最大生命值的伤害。',
    kind: 'debuff',
  },
  'Lock On': {
    name: '锁定',
    desc: '闪电与黑暗充能球对该敌人造成的伤害增加 50%。',
    kind: 'debuff',
  },
  Mark: {
    name: '印记',
    desc: '每当你打出「点穴」时，所有带有印记的敌人失去等同于印记层数的生命。',
    kind: 'debuff',
  },
  Metallicize: {
    name: '金属化',
    desc: '回合结束时获得等量格挡。',
    kind: 'buff',
  },
  'Plated Armor': {
    name: '多层护甲',
    desc: '回合结束时获得等量格挡；每次受到未被格挡的攻击伤害时减少 1 层。',
    kind: 'buff',
  },
  Poison: {
    name: '中毒',
    desc: '回合开始时失去等同于层数的生命，随后层数减 1。',
    kind: 'debuff',
  },
  Regen: {
    name: '再生',
    desc: '回合结束时恢复等量生命。',
    kind: 'buff',
  },
  Shackled: {
    name: '镣铐',
    desc: '回合结束时恢复此前被暂时降低的力量。',
    kind: 'neutral',
  },
  Strength: {
    name: '力量',
    desc: '提高攻击造成的伤害（负值时降低攻击伤害）。',
    kind: 'buff',
  },
  Vulnerable: {
    name: '易伤',
    desc: '受到的攻击伤害增加 50%。',
    kind: 'debuff',
  },
  Weak: {
    name: '虚弱',
    desc: '攻击造成的伤害减少 25%。',
    kind: 'debuff',
  },
  Angry: {
    name: '暴怒',
    desc: '受到攻击伤害时，获得等量力量。',
    kind: 'buff',
  },
  'Beat Of Death': {
    name: '死亡律动',
    desc: '每当你打出一张牌时，你受到等量伤害。',
    kind: 'buff',
  },
  Curiosity: {
    name: '好奇',
    desc: '每当你打出一张能力牌时，该敌人获得等量力量。',
    kind: 'buff',
  },
  'Curl Up': {
    name: '蜷缩',
    desc: '首次受到攻击伤害时，蜷缩起来并获得等量格挡。',
    kind: 'buff',
  },
  Enrage: {
    name: '激怒',
    desc: '每当你打出一张技能牌时，该敌人获得等量力量。',
    kind: 'buff',
  },
  Fading: {
    name: '消逝',
    desc: '经过指定回合数后该敌人会自动死亡。',
    kind: 'neutral',
  },
  Flight: {
    name: '飞行',
    desc: '受到的攻击伤害减半；本回合受到攻击次数达到层数时坠落并被击晕。',
    kind: 'buff',
  },
  'Generic Strength Up': {
    name: '力量成长',
    desc: '回合结束时获得等量力量。',
    kind: 'buff',
  },
  Intangible: {
    name: '无实体',
    desc: '将所有受到的伤害降为 1 点。',
    kind: 'buff',
  },
  Malleable: {
    name: '延展性',
    desc: '受到攻击伤害时获得等量格挡并增加 1 层；回合开始时重置为初始值。',
    kind: 'buff',
  },
  'Mode Shift': {
    name: '形态转换',
    desc: '累积受到等量伤害后切换为防御模式并获得格挡。',
    kind: 'neutral',
  },
  Ritual: {
    name: '仪式',
    desc: '回合结束时获得等量力量。',
    kind: 'buff',
  },
  Slow: {
    name: '缓慢',
    desc: '本回合你每打出一张牌，该敌人受到的攻击伤害额外增加 10%。',
    kind: 'debuff',
  },
  'Spore Cloud': {
    name: '孢子云',
    desc: '该敌人死亡时，给予你等量层易伤。',
    kind: 'buff',
  },
  Thievery: {
    name: '偷窃',
    desc: '每次攻击都会偷走你等量金币；在其逃跑前击败可全部追回。',
    kind: 'buff',
  },
  Thorns: {
    name: '荆棘',
    desc: '受到攻击时，向攻击者返还等量伤害。',
    kind: 'buff',
  },
  'Time Warp': {
    name: '时间扭曲',
    desc: '每当你打出 12 张牌时，强制结束你的回合，且该敌人获得 2 点力量。',
    kind: 'buff',
  },
  Invincible: {
    name: '无敌',
    desc: '本回合内最多只能失去等量生命值。',
    kind: 'buff',
  },
  Reactive: {
    name: '反应性',
    desc: '每当受到攻击伤害时，随机改变其本回合的意图。',
    kind: 'buff',
  },
  'Sharp Hide': {
    name: '尖刺外壳',
    desc: '每当你打出一张攻击牌时，你受到等量伤害。',
    kind: 'buff',
  },
  Asleep: {
    name: '沉睡',
    desc: '处于沉睡状态；受到伤害或 3 回合后苏醒。',
    kind: 'neutral',
  },
  Barricade: {
    name: '壁垒',
    desc: '格挡不会在回合开始时消失。',
    kind: 'buff',
  },
  Minion: {
    name: '爪牙',
    desc: '被首领召唤出的随从；首领被击败时会立即逃跑。',
    kind: 'neutral',
  },
  'Minion Leader': {
    name: '爪牙首领',
    desc: '该敌人被击败时，其所有爪牙都会立即逃跑。',
    kind: 'neutral',
  },
  'Painful Stabs': {
    name: '痛苦刺击',
    desc: '每当你受到该敌人未被格挡的攻击伤害时，将一张「伤口」加入弃牌堆。',
    kind: 'buff',
  },
  Regrow: {
    name: '重生',
    desc: '若仍有其他小黑存活，倒下后将在 2 回合后复活。',
    kind: 'buff',
  },
  Shifting: {
    name: '变化',
    desc: '本回合失去生命值时，暂时失去等量力量直至回合结束。',
    kind: 'neutral',
  },
  Stasis: {
    name: '静滞',
    desc: '窃取了你的一张牌；击败该敌人即可归还至手牌。',
    kind: 'neutral',
  },
};

export const ZH_KEYWORDS: Record<string, KeywordZhEntry> = {
  易伤: {
    name: '易伤',
    desc: '带有易伤的目标受到的攻击伤害增加 50%（向下取整）。每回合减少 1 层。',
  },
  虚弱: {
    name: '虚弱',
    desc: '带有虚弱的目标发动攻击造成的伤害减少 25%（向下取整）。每回合减少 1 层。',
  },
  脆弱: {
    name: '脆弱',
    desc: '带有脆弱时，从卡牌获得的格挡减少 25%（向下取整）。每回合减少 1 层。',
  },
  格挡: {
    name: '格挡',
    desc: '在你的下回合开始前，优先抵挡受到的伤害。',
  },
  力量: {
    name: '力量',
    desc: '每点力量使攻击牌造成的伤害增加 1 点（负值时减少）。',
  },
  敏捷: {
    name: '敏捷',
    desc: '每点敏捷使卡牌提供的格挡增加 1 点（负值时减少）。',
  },
  集中: {
    name: '集中',
    desc: '提高充能球的被动与激发效果（等离子球除外）。',
  },
  消耗: {
    name: '消耗',
    desc: '被消耗的牌会移至消耗堆，本场战斗结束前无法再被抽到。',
  },
  虚无: {
    name: '虚无',
    desc: '回合结束时若此牌仍在手牌中，则会被消耗。',
  },
  保留: {
    name: '保留',
    desc: '回合结束时不会自动弃掉，继续留在手牌中。',
  },
  固有: {
    name: '固有',
    desc: '每场战斗开始时必定出现在你的起始手牌中。',
  },
  无法打出: {
    name: '无法打出',
    desc: '这张牌无法被主动打出。',
  },
  人工制品: {
    name: '人工制品',
    desc: '抵消接下来受到的负面效果，每抵消一次消耗 1 层。',
  },
  中毒: {
    name: '中毒',
    desc: '中毒的敌人在其回合开始时失去等同于层数的生命，随后中毒层数减 1。',
  },
  荆棘: {
    name: '荆棘',
    desc: '受到攻击时，向攻击者返还等同于荆棘层数的伤害。',
  },
  缓冲: {
    name: '缓冲',
    desc: '阻止接下来受到的任意一次生命值失去，每触发一次消耗 1 层。',
  },
  无实体: {
    name: '无实体',
    desc: '将所有受到的伤害与生命值失去均降为 1 点。每回合减少 1 层。',
  },
  占卜: {
    name: '占卜',
    desc: '查看抽牌堆顶部的若干张牌，你可以任意选择将其中几张直接弃置。',
  },
  充能: {
    name: '充能',
    desc: '将充能球放入你最左侧的空栏位；若栏位已满，则先自动激发最右侧的充能球。',
  },
  激发: {
    name: '激发',
    desc: '消耗最右侧的充能球并立即触发其强力激发效果。',
  },
  闪电: {
    name: '闪电',
    desc: '充能球：回合结束时对随机敌人造成 3 点伤害；激发时造成 8 点伤害。受集中加成。',
  },
  冰霜: {
    name: '冰霜',
    desc: '充能球：回合结束时获得 2 点格挡；激发时获得 5 点格挡。受集中加成。',
  },
  黑暗: {
    name: '黑暗',
    desc: '充能球：回合结束时蓄积 6 点伤害；激发时对生命值最低的敌人造成全部蓄积伤害。受集中加成。',
  },
  等离子: {
    name: '等离子',
    desc: '充能球：回合开始时获得 1 点能量；激发时获得 2 点能量。不受集中影响。',
  },
  平静: {
    name: '平静',
    desc: '姿态：退出平静姿态时，获得 2 点能量。',
  },
  愤怒: {
    name: '愤怒',
    desc: '姿态：你造成和受到的攻击伤害均变为双倍。',
  },
  神格: {
    name: '神格',
    desc: '姿态：进入时获得 3 点能量，你的攻击造成三倍伤害；下回合开始时自动退出。',
  },
  真言: {
    name: '真言',
    desc: '累积达到 10 层真言时，消耗 10 层并立即进入「神格」姿态。',
  },
  姿态: {
    name: '姿态',
    desc: '观者同一时间只能处于一种姿态（平静、愤怒、神格或无姿态），切换姿态会触发退出/进入效果。',
  },
  小刀: {
    name: '小刀',
    desc: '0 费攻击牌，造成 4 点伤害并消耗。',
  },
  诅咒: {
    name: '诅咒',
    desc: '通常会永久留在牌组中的负面卡牌，绝大多数无法打出并附带惩罚效果。',
  },
  状态: {
    name: '状态',
    desc: '战斗中临时塞入牌堆的干扰牌（如晕眩、灼伤、伤口、粘液、虚空），战斗结束后消失。',
  },
};

export const ZH_INTENTS: Record<string, IntentZhEntry> = {
  ATTACK: { label: '攻击', desc: '该敌人准备发动攻击。' },
  ATTACK_BUFF: { label: '攻击并强化', desc: '该敌人准备发动攻击并施加增益效果。' },
  ATTACK_DEBUFF: { label: '攻击并减益', desc: '该敌人准备发动攻击并施加负面效果。' },
  ATTACK_DEFEND: { label: '攻守兼备', desc: '该敌人准备发动攻击并获得格挡。' },
  BUFF: { label: '强化', desc: '该敌人准备强化自身或友方。' },
  DEBUFF: { label: '负面效果', desc: '该敌人准备对你施加负面效果。' },
  STRONG_DEBUFF: { label: '强力负面效果', desc: '该敌人准备对你施加强力负面效果。' },
  DEFEND: { label: '防御', desc: '该敌人准备获得格挡。' },
  DEFEND_DEBUFF: { label: '防御并减益', desc: '该敌人准备获得格挡并施加负面效果。' },
  DEFEND_BUFF: { label: '防御并强化', desc: '该敌人准备获得格挡并强化自身。' },
  ESCAPE: { label: '逃跑', desc: '该敌人准备逃离战斗。' },
  MAGIC: { label: '施法', desc: '该敌人准备施放特殊法术。' },
  NONE: { label: '无行动', desc: '该敌人本回合不会行动。' },
  SLEEP: { label: '沉睡', desc: '该敌人正在沉睡。' },
  STUN: { label: '击晕', desc: '该敌人被击晕，本回合无法行动。' },
  UNKNOWN: { label: '未知', desc: '该敌人的意图未知。' },
  DEBUG: { label: '调试', desc: '调试意图。' },
};

export const ZH_ROOMS: Record<string, RoomZhEntry> = {
  SHOP: {
    label: '商店',
    short: '商',
    desc: '花费金币购买卡牌、遗物、药水或移除卡牌。',
  },
  REST: {
    label: '休息处',
    short: '休',
    desc: '在篝火旁回复生命值、锻造升级卡牌或执行特殊遗物行动。',
  },
  EVENT: {
    label: '未知事件',
    short: '?',
    desc: '随机遭遇事件、商店、宝箱或普通敌人。',
  },
  ELITE: {
    label: '精英战斗',
    short: '精',
    desc: '挑战更强的精英敌人，胜利后必定获得一件遗物与更多金币。',
  },
  MONSTER: {
    label: '普通战斗',
    short: '战',
    desc: '与高塔中的普通敌人交战，获取金币与卡牌奖励。',
  },
  TREASURE: {
    label: '宝箱房',
    short: '宝',
    desc: '开启宝箱获取一件遗物（及可能的蓝宝石钥匙）。',
  },
  BOSS: {
    label: '首领战斗',
    short: '首',
    desc: '本层最终首领战，击败后可挑选首领遗物并前往下一层。',
  },
  BOSS_TREASURE: {
    label: '首领宝箱',
    short: '冠',
    desc: '击败首领后可从 3 件首领遗物中选择 1 件。',
  },
};
