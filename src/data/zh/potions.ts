export interface ZhItemText {
  name: string;
  desc: string;
}

/**
 * 《杀戮尖塔》官方简体中文药水字典（Desktop V2.3.4，共 42 种药水）
 * 键名为 /tmp/sts-enums.json 中的精确英文名
 */
export const ZH_POTIONS: Record<string, ZhItemText> = {
  Ambrosia: {
    name: '仙馔密酒',
    desc: '进入神格姿态（立即获得 3 点能量，本回合造成的攻击伤害变为 3 倍，回合结束时退出）。',
  },
  'Ancient Potion': {
    name: '先古药水',
    desc: '获得 1 层人工制品（抵消下一次获得的负面效果）。',
  },
  'Attack Potion': {
    name: '攻击药水',
    desc: '从 3 张随机攻击牌中选择 1 张加入你的手牌，其在本回合的耗能变为 0。',
  },
  'Blessing Of The Forge': {
    name: '熔炉的祝福',
    desc: '在本场战斗中升级你当前的所有手牌。',
  },
  'Block Potion': {
    name: '格挡药水',
    desc: '获得 12 点格挡。',
  },
  'Blood Potion': {
    name: '鲜血药水',
    desc: '回复你最大生命值的 20%（可在战斗外饮用）。',
  },
  'Bottled Miracle': {
    name: '瓶装奇迹',
    desc: '将 2 张「奇迹」加入你的手牌（保留，0 费，获得 1 点能量，消耗）。',
  },
  'Colorless Potion': {
    name: '无色药水',
    desc: '从 3 张随机无色牌中选择 1 张加入你的手牌，其在本回合的耗能变为 0。',
  },
  'Cultist Potion': {
    name: '邪教徒药水',
    desc: '获得 1 层仪式（在你的回合结束时，获得 1 点力量）。',
  },
  'Cunning Potion': {
    name: '狡诈药水',
    desc: '将 3 张已升级的「小刀+」加入你的手牌。',
  },
  'Dexterity Potion': {
    name: '敏捷药水',
    desc: '获得 2 点敏捷。',
  },
  'Distilled Chaos': {
    name: '精炼混沌',
    desc: '自动打出你抽牌堆顶部的 3 张牌。',
  },
  'Duplication Potion': {
    name: '复制药水',
    desc: '在本回合，你打出的下一张牌会被额外打出一次。',
  },
  'Elixir Potion': {
    name: '灵液',
    desc: '消耗你手牌中任意数量的牌。',
  },
  'Energy Potion': {
    name: '能量药水',
    desc: '获得 2 点能量。',
  },
  'Entropic Brew': {
    name: '混沌药水',
    desc: '用随机药水填满你所有的空药水栏位（可在战斗外饮用）。',
  },
  'Essence Of Darkness': {
    name: '黑暗精华',
    desc: '你每有 1 个充能球栏位，便生成 1 个黑暗充能球。',
  },
  'Essence Of Steel': {
    name: '钢铁精华',
    desc: '获得 4 层多层护甲（回合结束时获得等量格挡；受到未被格挡的攻击伤害时减少 1 层）。',
  },
  'Explosive Potion': {
    name: '爆炸药水',
    desc: '对所有敌人造成 10 点伤害。',
  },
  'Fairy Potion': {
    name: '瓶中精灵',
    desc: '当你要被杀死时，免死并回复至最大生命值的 30%，随后弃掉此药水（无法主动饮用，自动触发）。',
  },
  'Fear Potion': {
    name: '恐惧药水',
    desc: '给予目标敌人 3 层易伤。',
  },
  'Fire Potion': {
    name: '火焰药水',
    desc: '对目标敌人造成 20 点伤害。',
  },
  'Flex Potion': {
    name: '活动肌肉药水',
    desc: '获得 5 点力量。在你的回合结束时，失去 5 点力量。',
  },
  'Focus Potion': {
    name: '集中药水',
    desc: '获得 2 点集中。',
  },
  'Fruit Juice': {
    name: '果汁',
    desc: '最大生命值永久增加 5（可在战斗外饮用）。',
  },
  'Gamblers Brew': {
    name: '赌徒特酿',
    desc: '弃掉任意数量的手牌，然后抽取相同数量的牌。',
  },
  'Ghost In A Jar': {
    name: '罐中幽灵',
    desc: '获得 1 层无实体（本回合所有伤害和生命值损失均降为 1）。',
  },
  'Heart Of Iron': {
    name: '钢铁之心',
    desc: '获得 6 层金属化（在你的回合结束时，获得 6 点格挡）。',
  },
  'Liquid Bronze': {
    name: '液态青铜',
    desc: '获得 3 层荆棘（每当受到攻击时，对攻击者造成 3 点伤害）。',
  },
  'Liquid Memories': {
    name: '液态记忆',
    desc: '从你的弃牌堆中选择 1 张牌加入手牌，其在本回合的耗能变为 0。',
  },
  'Poison Potion': {
    name: '毒药水',
    desc: '给予目标敌人 6 层中毒。',
  },
  'Potion Of Capacity': {
    name: '扩容药水',
    desc: '获得 2 个充能球栏位。',
  },
  'Power Potion': {
    name: '能力药水',
    desc: '从 3 张随机能力牌中选择 1 张加入你的手牌，其在本回合的耗能变为 0。',
  },
  'Regen Potion': {
    name: '再生药水',
    desc: '获得 5 层再生（在你的回合结束时回复等同于层数的生命，随后层数减 1）。',
  },
  'Skill Potion': {
    name: '技能药水',
    desc: '从 3 张随机技能牌中选择 1 张加入你的手牌，其在本回合的耗能变为 0。',
  },
  'Smoke Bomb': {
    name: '烟雾弹',
    desc: '从非 Boss 战斗中逃跑，不会获得任何战利品。',
  },
  'Snecko Oil': {
    name: '异蛇之油',
    desc: '抽 5 张牌，并将你所有手牌的耗能随机变为 0~3（持续至本场战斗结束）。',
  },
  'Speed Potion': {
    name: '速度药水',
    desc: '获得 5 点敏捷。在你的回合结束时，失去 5 点敏捷。',
  },
  'Stance Potion': {
    name: '姿态药水',
    desc: '选择进入「平静」或「愤怒」姿态。',
  },
  'Strength Potion': {
    name: '力量药水',
    desc: '获得 2 点力量。',
  },
  'Swift Potion': {
    name: '迅捷药水',
    desc: '抽 3 张牌。',
  },
  'Weak Potion': {
    name: '虚弱药水',
    desc: '给予目标敌人 3 层虚弱。',
  },
};
