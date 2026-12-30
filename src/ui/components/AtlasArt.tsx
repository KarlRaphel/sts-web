import type { CSSProperties } from 'react';
import atlasRaw from '../../data/art/artAtlas.json';

/**
 * Each entry is an array of [toneCode, svgPathD] layers using compact integer
 * relative polygon coordinates (`M x y l dx dy ... z`) in a geometric woodcut style.
 *
 * Tone codes:
 *   0 = dark base silhouette / engraving ink
 *   1 = midtone accent wash
 *   2 = bright highlight / eyes / gleam
 *   3 = strong focal accent fill (cards)
 */
export type WoodcutLayer = [number, string];

export interface ArtAtlasData {
  cards: Record<string, WoodcutLayer[]>;
  monsters: Record<string, WoodcutLayer[]>;
  heroes: Record<string, WoodcutLayer[]>;
  relics: Record<string, WoodcutLayer[]>;
  potions: Record<string, WoodcutLayer[]>;
}

const ATLAS = atlasRaw as unknown as ArtAtlasData;

export function getCardArtLayers(enumName: string): WoodcutLayer[] | undefined {
  return ATLAS.cards[enumName];
}

export function getMonsterArtLayers(enumName: string): WoodcutLayer[] | undefined {
  return ATLAS.monsters[enumName];
}

export function getHeroArtLayers(character: number): WoodcutLayer[] | undefined {
  return ATLAS.heroes[String(character)];
}

export function getRelicArtLayers(enumName: string): WoodcutLayer[] | undefined {
  return ATLAS.relics[enumName];
}

export function getPotionArtLayers(name: string): WoodcutLayer[] | undefined {
  return ATLAS.potions[name];
}

/**
 * Renders a 3-layer geometric woodcut entity (Monster, Hero, Relic, Potion).
 * Automatically adapts to dark/light themes via CSS variables (`--art-entity-base`, `--art-hi`).
 */
export function WoodcutEntitySvg({
  layers,
  viewBox = '0 0 128 128',
  accent,
  strokeWidth = 1.9,
  className,
  style,
}: {
  layers: WoodcutLayer[];
  viewBox?: string;
  accent: string;
  strokeWidth?: number;
  className?: string;
  style?: CSSProperties;
}) {
  return (
    <svg viewBox={viewBox} className={className} style={style} aria-hidden="true">
      {layers.map(([code, d], idx) => {
        if (code === 0) {
          return (
            <path
              key={idx}
              d={d}
              fill="var(--art-entity-base, #10131c)"
              stroke={accent}
              strokeWidth={strokeWidth}
              strokeLinejoin="round"
              fillRule="evenodd"
            />
          );
        }
        if (code === 1) {
          return (
            <path
              key={idx}
              d={d}
              fill={accent}
              fillOpacity={0.64}
              fillRule="evenodd"
            />
          );
        }
        return (
          <path
            key={idx}
            d={d}
            fill="var(--art-hi, #fff7e6)"
            fillOpacity={0.92}
            fillRule="evenodd"
          />
        );
      })}
    </svg>
  );
}

/**
 * Renders a full-bleed 16:10 geometric woodcut card illustration.
 * Uses a dark engraving plate in both dark & light themes so bright focal highlights pop cleanly.
 */
export function WoodcutCardSvg({
  layers,
  accent,
  className,
  style,
}: {
  layers: WoodcutLayer[];
  accent: string;
  className?: string;
  style?: CSSProperties;
}) {
  return (
    <svg
      viewBox="0 0 128 80"
      preserveAspectRatio="xMidYMid slice"
      className={className}
      style={style}
      aria-hidden="true"
    >
      {layers.map(([code, d], idx) => {
        if (code === 0) {
          return (
            <path
              key={idx}
              d={d}
              fill="var(--art-entity-base, #10131c)"
              fillOpacity={0.86}
              stroke={accent}
              strokeWidth={0.9}
              strokeLinejoin="round"
              fillRule="evenodd"
            />
          );
        }
        if (code === 1) {
          return (
            <path
              key={idx}
              d={d}
              fill={accent}
              fillOpacity={0.38}
              fillRule="evenodd"
            />
          );
        }
        if (code === 3) {
          return (
            <path
              key={idx}
              d={d}
              fill={accent}
              fillOpacity={0.78}
              fillRule="evenodd"
            />
          );
        }
        return (
          <path
            key={idx}
            d={d}
            fill="var(--art-hi, #fff7e6)"
            fillOpacity={0.92}
            fillRule="evenodd"
          />
        );
      })}
    </svg>
  );
}

export function RelicArt({
  enumName,
  accent = 'var(--accent)',
  className,
  style,
}: {
  enumName: string;
  accent?: string;
  className?: string;
  style?: CSSProperties;
}) {
  const layers = getRelicArtLayers(enumName);
  if (!layers) {
    return (
      <svg viewBox="0 0 24 24" className={className} style={style} aria-hidden="true">
        <path
          d="M12 3l2.6 5.6L20 11l-5.4 2.4L12 19l-2.6-5.6L4 11l5.4-2.4Z"
          fill={accent}
          fillOpacity={0.28}
          stroke={accent}
          strokeWidth={1.6}
          strokeLinejoin="round"
        />
      </svg>
    );
  }
  return (
    <WoodcutEntitySvg
      layers={layers}
      viewBox="0 0 64 64"
      accent={accent}
      strokeWidth={1.4}
      className={className}
      style={style}
    />
  );
}

export function PotionArt({
  name,
  accent = 'var(--buff)',
  className,
  style,
}: {
  name: string;
  accent?: string;
  className?: string;
  style?: CSSProperties;
}) {
  const layers = getPotionArtLayers(name);
  if (!layers) {
    return (
      <svg viewBox="0 0 24 24" className={className} style={style} aria-hidden="true">
        <path
          d="M9 3h6M10 3v4l-5 8a4 4 0 0 0 3.4 6h7.2A4 4 0 0 0 19 15l-5-8V3"
          fill={accent}
          fillOpacity={0.22}
          stroke={accent}
          strokeWidth={1.7}
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    );
  }
  return (
    <WoodcutEntitySvg
      layers={layers}
      viewBox="0 0 64 64"
      accent={accent}
      strokeWidth={1.4}
      className={className}
      style={style}
    />
  );
}
