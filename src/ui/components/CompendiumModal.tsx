import { useMemo, useState } from 'react';
import { motion } from 'motion/react';
import {
  CHARACTERS,
  getRelicZh,
  ZH_CARDS,
  ZH_MONSTERS,
  ZH_POTIONS,
  ZH_RELICS,
} from '../../data/zh/index.ts';
import type { CatalogPayload } from '../../engine/types.ts';
import { useGameStore } from '../../store/gameStore.ts';
import { getMonsterVisualTheme, type MonsterSpecies } from '../theme/entityTheme.ts';
import { getCardArtLayers, PotionArt, RelicArt, WoodcutCardSvg } from './AtlasArt.tsx';
import { HeroArt, MonsterArt } from './EntityArt.tsx';

type CompendiumTab = 'cards' | 'monsters' | 'heroes' | 'relics' | 'potions';

const CARD_COLOR_ACCENT: Record<string, string> = {
  RED: '#e04843',
  GREEN: '#22c55e',
  BLUE: '#0ea5e9',
  PURPLE: '#a855f7',
  COLORLESS: '#d9a441',
  CURSE: '#7c3aed',
};

const CARD_ACCENT_BY_HINT = (enumName: string, meta?: CatalogCardMeta): string => {
  if (meta?.color && CARD_COLOR_ACCENT[meta.color]) {
    return CARD_COLOR_ACCENT[meta.color];
  }
  if (
    enumName.includes('POISON') ||
    enumName.includes('VENOM') ||
    enumName.includes('CATALYST') ||
    enumName.includes('FLASK') ||
    enumName.includes('FUMES')
  ) {
    return '#22c55e';
  }
  if (
    enumName.includes('LIGHTNING') ||
    enumName.includes('FROST') ||
    enumName.includes('GLACIER') ||
    enumName.includes('ZAP') ||
    enumName.includes('ELECTRO') ||
    enumName.includes('ORB')
  ) {
    return '#06b6d4';
  }
  if (
    enumName.includes('WRATH') ||
    enumName.includes('ERUPTION') ||
    enumName.includes('FLAME') ||
    enumName.includes('FIRE') ||
    enumName.includes('BURN')
  ) {
    return '#ea580c';
  }
  if (
    enumName.includes('CALM') ||
    enumName.includes('BLASPHEMY') ||
    enumName.includes('WORSHIP') ||
    enumName.includes('PRAY') ||
    enumName.includes('MANTRA') ||
    enumName.includes('CURSE') ||
    enumName.includes('ASCENDERS_BANE')
  ) {
    return '#9855ea';
  }
  if (enumName.includes('DEFEND') || enumName.includes('BLOCK') || enumName.includes('SHIELD') || enumName.includes('BARRICADE')) {
    return '#2e94ea';
  }
  if (enumName.includes('FORM') || enumName.includes('AI') || enumName.includes('DEVOTION')) {
    return '#e5a124';
  }
  return '#e04843';
};

const SPECIES_FILTERS: Array<{ id: 'all' | MonsterSpecies; label: string }> = [
  { id: 'all', label: '全部' },
  { id: 'boss', label: '首领' },
  { id: 'heart', label: '心脏' },
  { id: 'slime', label: '粘液' },
  { id: 'cultist', label: '教团' },
  { id: 'beast', label: '异兽' },
  { id: 'construct', label: '构装' },
  { id: 'bandit', label: '匪帮' },
  { id: 'spectral', label: '魔灵' },
];

type CatalogCardMeta = CatalogPayload['cards'][number];

function formatCompendiumCardDesc(
  template: string,
  meta: CatalogCardMeta | undefined,
  upgraded: boolean,
): string {
  const idx = upgraded ? 1 : 0;
  return template
    .replace(/\{D\}/g, meta ? String(meta.baseDamage[idx]) : '—')
    .replace(/\{B\}/g, meta ? String(meta.baseBlock[idx]) : '—');
}

function formatCardCostLabel(meta: CatalogCardMeta | undefined, upgraded: boolean): string {
  if (!meta) return '';
  const c = meta.cost[upgraded ? 1 : 0];
  if (c === -1) return 'X';
  if (c < -1) return '—';
  return String(c);
}

export function CompendiumModal({ onClose }: { onClose: () => void }) {
  const setInspectInfo = useGameStore((s) => s.setInspectInfo);
  const catalog = useGameStore((s) => s.catalog);
  const [tab, setTab] = useState<CompendiumTab>('cards');
  const [query, setQuery] = useState('');
  const [speciesFilter, setSpeciesFilter] = useState<'all' | MonsterSpecies>('all');

  const cardMetaMap = useMemo(() => {
    const map = new Map<string, CatalogCardMeta>();
    if (catalog) {
      for (const c of catalog.cards) {
        map.set(c.enumName, c);
      }
    }
    return map;
  }, [catalog]);

  const q = query.trim().toLowerCase();

  const cardEntries = useMemo(() => {
    const all = Object.entries(ZH_CARDS);
    if (!q) return all;
    return all.filter(([k, v]) => {
      const meta = cardMetaMap.get(k);
      const rendered = formatCompendiumCardDesc(v.desc, meta, false).toLowerCase();
      return (
        k.toLowerCase().includes(q) ||
        v.name.toLowerCase().includes(q) ||
        rendered.includes(q)
      );
    });
  }, [q, cardMetaMap]);

  const monsterEntries = useMemo(() => {
    return Object.entries(ZH_MONSTERS).filter(([k, zh]) => {
      if (speciesFilter !== 'all' && getMonsterVisualTheme(k).species !== speciesFilter) return false;
      if (!q) return true;
      return k.toLowerCase().includes(q) || zh.toLowerCase().includes(q);
    });
  }, [q, speciesFilter]);

  const relicEntries = useMemo(() => {
    const all = Object.entries(ZH_RELICS);
    if (!q) return all;
    return all.filter(
      ([k, v]) =>
        k.toLowerCase().includes(q) ||
        v.name.toLowerCase().includes(q) ||
        v.desc.toLowerCase().includes(q),
    );
  }, [q]);

  const potionEntries = useMemo(() => {
    const all = Object.entries(ZH_POTIONS);
    if (!q) return all;
    return all.filter(
      ([k, v]) =>
        k.toLowerCase().includes(q) ||
        v.name.toLowerCase().includes(q) ||
        v.desc.toLowerCase().includes(q),
    );
  }, [q]);

  const tabs: Array<{ id: CompendiumTab; label: string; count: number }> = [
    { id: 'cards', label: '卡牌', count: Object.keys(ZH_CARDS).length },
    { id: 'monsters', label: '怪物', count: Object.keys(ZH_MONSTERS).length },
    { id: 'heroes', label: '主角', count: CHARACTERS.length },
    { id: 'relics', label: '遗物', count: Object.keys(ZH_RELICS).length },
    { id: 'potions', label: '药水', count: Object.keys(ZH_POTIONS).length },
  ];

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.16, ease: [0.23, 1, 0.32, 1] }}
      onClick={onClose}
      className="absolute inset-0 z-50 flex items-center justify-center bg-black/58 p-3 sm:p-4"
    >
      <motion.div
        initial={{ scale: 0.95, y: 8, opacity: 0 }}
        animate={{ scale: 1, y: 0, opacity: 1 }}
        exit={{ scale: 0.96, y: 6, opacity: 0 }}
        transition={{ duration: 0.18, ease: [0.23, 1, 0.32, 1] }}
        onClick={(e) => e.stopPropagation()}
        className="glass-panel-strong flex max-h-[90cqh] w-full flex-col rounded-2xl p-[clamp(12px,1.5cqw,22px)] shadow-2xl"
        style={{ maxWidth: 'min(95cqw, 1080px)' }}
      >
        {/* Header */}
        <div className="flex items-center justify-between gap-3 shrink-0 pb-2.5 border-b" style={{ borderColor: 'var(--glass-border)' }}>
          <h3 className="font-serif font-bold leading-snug" style={{ fontSize: 'var(--text-heading)', color: 'var(--ink)' }}>
            尖塔图鉴
          </h3>
          <button
            type="button"
            onClick={onClose}
            className="pressable inline-flex items-center justify-center rounded-lg px-3 font-bold cursor-pointer shrink-0"
            style={{
              height: 'var(--ctrl-h)',
              fontSize: 'var(--text-caption)',
              background: 'var(--card-well)',
              color: 'var(--ink-soft)',
              border: '1px solid var(--glass-border)',
            }}
          >
            ✕ 关闭
          </button>
        </div>

        {/* Tabs + Search Bar */}
        <div className="flex flex-wrap items-center justify-between gap-2 py-2.5 shrink-0">
          <div className="flex flex-wrap items-center gap-1.5">
            {tabs.map((t) => {
              const active = tab === t.id;
              return (
                <button
                  key={t.id}
                  type="button"
                  onClick={() => setTab(t.id)}
                  className="pressable inline-flex items-center gap-1.5 rounded-lg px-2.5 py-1.5 font-bold cursor-pointer"
                  style={{
                    fontSize: 'var(--text-caption)',
                    background: active ? 'var(--accent)' : 'var(--card-well)',
                    color: active ? 'var(--accent-ink)' : 'var(--ink)',
                    border: `1px solid ${active ? 'var(--accent)' : 'var(--glass-border)'}`,
                  }}
                >
                  <span>{t.label}</span>
                  <span className="tabular-nums font-mono opacity-80" style={{ fontSize: 'var(--text-micro)' }}>
                    {t.count}
                  </span>
                </button>
              );
            })}
          </div>

          {tab !== 'heroes' && (
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="搜索中文名 / 英文键 / 效果…"
              className="rounded-lg px-3 py-1.5 outline-none"
              style={{
                width: 'clamp(160px, 24cqw, 260px)',
                fontSize: 'var(--text-caption)',
                background: 'var(--card-well)',
                border: '1px solid var(--glass-border)',
                color: 'var(--ink)',
              }}
            />
          )}
        </div>

        {/* Species sub-filter for Monsters */}
        {tab === 'monsters' && (
          <div className="flex flex-wrap items-center gap-1 pb-2 shrink-0">
            {SPECIES_FILTERS.map((sf) => {
              const active = speciesFilter === sf.id;
              return (
                <button
                  key={sf.id}
                  type="button"
                  onClick={() => setSpeciesFilter(sf.id)}
                  className="pressable rounded-full px-2.5 py-0.5 font-semibold cursor-pointer"
                  style={{
                    fontSize: 'var(--text-micro)',
                    background: active ? 'var(--glass-bg-strong)' : 'transparent',
                    color: active ? 'var(--accent-bright)' : 'var(--ink-soft)',
                    border: `1px solid ${active ? 'var(--accent)' : 'var(--glass-border)'}`,
                  }}
                >
                  {sf.label}
                </button>
              );
            })}
          </div>
        )}

        {/* Scrollable Content Grid */}
        <div className="scroll-y flex-1 min-h-0 pt-1.5 pb-2 px-1 -mx-1">
          {tab === 'cards' && (
            <div
              className="grid gap-2.5 py-1"
              style={{ gridTemplateColumns: 'repeat(auto-fill, minmax(clamp(130px, 15cqw, 166px), 1fr))' }}
            >
              {cardEntries.map(([enumName, zh]) => {
                const meta = cardMetaMap.get(enumName);
                const accent = CARD_ACCENT_BY_HINT(enumName, meta);
                const layers = getCardArtLayers(enumName);
                const baseDesc = formatCompendiumCardDesc(zh.desc, meta, false);
                const upgTemplate = zh.upgDesc ?? zh.desc;
                const upgDesc = formatCompendiumCardDesc(upgTemplate, meta, true);
                const costBase = formatCardCostLabel(meta, false);
                const costUpg = formatCardCostLabel(meta, true);
                const hasUpgradeDiff =
                  upgDesc !== baseDesc || (costBase !== '' && costUpg !== '' && costUpg !== costBase);
                return (
                  <button
                    key={enumName}
                    type="button"
                    onClick={() =>
                      setInspectInfo({
                        title: zh.name,
                        subtitle: costBase
                          ? `耗能 ${costBase}${costUpg && costUpg !== costBase ? ` → ${costUpg}` : ''} · ${enumName}`
                          : enumName,
                        body: hasUpgradeDiff
                          ? `${baseDesc}\n\n【升级后】${costUpg && costUpg !== costBase ? `（耗能 ${costUpg}）` : ''}\n${upgDesc}`
                          : baseDesc,
                      })
                    }
                    className="pressable hover-lift flex flex-col gap-1.5 rounded-xl p-2 text-left cursor-pointer"
                    style={{
                      background: 'var(--card-bg)',
                      border: `1px solid color-mix(in srgb, ${accent} 38%, var(--glass-border))`,
                    }}
                  >
                    <div
                      className="relative w-full rounded-lg overflow-hidden"
                      style={{
                        aspectRatio: '16 / 10',
                        background: 'var(--art-plate-bg)',
                        border: `1px solid color-mix(in srgb, ${accent} 35%, transparent)`,
                      }}
                    >
                      {layers ? (
                        <WoodcutCardSvg layers={layers} accent={accent} className="w-full h-full" />
                      ) : null}
                      {costBase && (
                        <span
                          className="tabular-nums absolute top-1 left-1 inline-flex items-center justify-center rounded-full font-mono font-extrabold leading-none"
                          style={{
                            width: '20px',
                            height: '20px',
                            fontSize: '11px',
                            background: 'rgba(14, 16, 22, 0.84)',
                            border: `1px solid ${accent}`,
                            color: '#ffffff',
                          }}
                        >
                          {costBase}
                        </span>
                      )}
                    </div>
                    <div className="font-bold truncate leading-tight" style={{ fontSize: 'var(--text-caption)', color: 'var(--ink)' }}>
                      {zh.name}
                    </div>
                    <div
                      className="leading-snug line-clamp-2"
                      style={{ fontSize: 'var(--text-micro)', color: 'var(--ink-soft)' }}
                    >
                      {baseDesc}
                    </div>
                  </button>
                );
              })}
            </div>
          )}

          {tab === 'monsters' && (
            <div
              className="grid gap-2.5 py-1"
              style={{ gridTemplateColumns: 'repeat(auto-fill, minmax(clamp(108px, 13cqw, 146px), 1fr))' }}
            >
              {monsterEntries.map(([enumName, zhName]) => {
                const theme = getMonsterVisualTheme(enumName);
                return (
                  <button
                    key={enumName}
                    type="button"
                    onClick={() =>
                      setInspectInfo({
                        title: zhName,
                        subtitle: `${theme.speciesLabel} · ${enumName}`,
                        body: `所属生态：${theme.speciesLabel}。可在攀塔战斗中遭遇。`,
                      })
                    }
                    className="pressable hover-lift flex flex-col items-center gap-1.5 rounded-xl p-2.5 text-center cursor-pointer"
                    style={{
                      background: 'var(--card-bg)',
                      border: `1px solid ${theme.border}`,
                    }}
                  >
                    <div
                      className="w-full rounded-lg flex items-center justify-center p-1.5"
                      style={{ aspectRatio: '1 / 1', background: theme.bgTint }}
                    >
                      <MonsterArt enumName={enumName} accent={theme.accent} className="w-full h-full" />
                    </div>
                    <div className="font-bold truncate w-full leading-tight" style={{ fontSize: 'var(--text-caption)', color: 'var(--ink)' }}>
                      {zhName}
                    </div>
                    <span
                      className="rounded-full px-2 py-0.5 font-semibold"
                      style={{ fontSize: 'var(--text-micro)', background: theme.accentSoft, color: theme.accent }}
                    >
                      {theme.speciesLabel}
                    </span>
                  </button>
                );
              })}
            </div>
          )}

          {tab === 'heroes' && (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 py-1">
              {CHARACTERS.map((c) => {
                const relic = getRelicZh(c.starterRelicEnum);
                return (
                  <div
                    key={c.id}
                    className="rounded-2xl p-3.5 flex flex-col gap-2.5"
                    style={{
                      background: 'var(--card-bg)',
                      border: `1.5px solid color-mix(in srgb, ${c.accent} 48%, var(--glass-border))`,
                    }}
                  >
                    <div
                      className="w-full rounded-xl p-2 flex items-center justify-center"
                      style={{ aspectRatio: '1 / 1', background: 'var(--card-well)' }}
                    >
                      <HeroArt character={c.id} className="w-full h-full" />
                    </div>
                    <div>
                      <div className="flex items-baseline justify-between gap-2">
                        <span className="font-serif font-bold" style={{ fontSize: 'var(--text-heading)', color: 'var(--ink)' }}>
                          {c.name}
                        </span>
                        <span className="font-mono font-bold" style={{ fontSize: 'var(--text-caption)', color: 'var(--hp)' }}>
                          HP {c.hp}
                        </span>
                      </div>
                      <p className="mt-1 leading-snug" style={{ fontSize: 'var(--text-caption)', color: 'var(--ink-soft)' }}>
                        {c.desc}
                      </p>
                    </div>
                    <div className="rounded-xl p-2 flex items-start gap-2" style={{ background: 'var(--card-well)' }}>
                      <RelicArt enumName={c.starterRelicEnum} accent={c.accent} style={{ width: '26px', height: '26px', flexShrink: 0 }} />
                      <div className="min-w-0">
                        <div className="font-bold leading-tight" style={{ fontSize: 'var(--text-micro)', color: c.accent }}>
                          {relic.name}
                        </div>
                        <div className="mt-0.5 leading-snug" style={{ fontSize: 'var(--text-micro)', color: 'var(--ink-soft)' }}>
                          {relic.desc}
                        </div>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          )}

          {tab === 'relics' && (
            <div
              className="grid gap-2 py-1"
              style={{ gridTemplateColumns: 'repeat(auto-fill, minmax(clamp(190px, 24cqw, 260px), 1fr))' }}
            >
              {relicEntries.map(([enumName, zh]) => (
                <div
                  key={enumName}
                  className="rounded-xl p-2.5 flex items-start gap-2.5"
                  style={{ background: 'var(--card-bg)', border: '1px solid var(--glass-border)' }}
                >
                  <div
                    className="rounded-lg p-1 shrink-0"
                    style={{ width: '40px', height: '40px', background: 'var(--card-well)' }}
                  >
                    <RelicArt enumName={enumName} accent="var(--accent)" className="w-full h-full" />
                  </div>
                  <div className="min-w-0 flex-1">
                    <div className="font-bold truncate" style={{ fontSize: 'var(--text-caption)', color: 'var(--accent-bright)' }}>
                      {zh.name}
                    </div>
                    <p className="mt-0.5 leading-snug" style={{ fontSize: 'var(--text-micro)', color: 'var(--ink-soft)' }}>
                      {zh.desc}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          )}

          {tab === 'potions' && (
            <div
              className="grid gap-2 py-1"
              style={{ gridTemplateColumns: 'repeat(auto-fill, minmax(clamp(190px, 24cqw, 260px), 1fr))' }}
            >
              {potionEntries.map(([engName, zh]) => (
                <div
                  key={engName}
                  className="rounded-xl p-2.5 flex items-start gap-2.5"
                  style={{ background: 'var(--card-bg)', border: '1px solid var(--glass-border)' }}
                >
                  <div
                    className="rounded-lg p-1 shrink-0"
                    style={{ width: '40px', height: '40px', background: 'var(--card-well)' }}
                  >
                    <PotionArt name={engName} accent="var(--buff)" className="w-full h-full" />
                  </div>
                  <div className="min-w-0 flex-1">
                    <div className="font-bold truncate" style={{ fontSize: 'var(--text-caption)', color: 'var(--ink)' }}>
                      {zh.name}
                    </div>
                    <p className="mt-0.5 leading-snug" style={{ fontSize: 'var(--text-micro)', color: 'var(--ink-soft)' }}>
                      {zh.desc}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </motion.div>
    </motion.div>
  );
}
