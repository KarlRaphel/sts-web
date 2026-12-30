#!/usr/bin/env python3
"""
Build single-file geometric woodcut SVG art atlas for sts-pwa (zero lazy loading).

Reads local reference PNGs from /tmp/sts-ref-png/ (never committed to git or dist/):
  - spire-archive/public/images/sts1/cards/*.png      (370/370 borderless 500x380 portraits)
  - spire-archive/public/images/sts1/relics/*.png     (180/180 transparent relic icons)
  - spire-archive/public/images/sts1/potions/*.png    (42/42 transparent potion icons)
  - gg/characters/*.png                               (4/4 transparent hero portraits)
  - gg/monsters/*.png                                 (58/65 transparent monster portraits)
  + bespoke geometric woodcut SVG paths for the 7 missing/atlas monsters
    (DECA, WRITHING_MASS, BEAR, POINTY, ROMEO, DAGGER, TORCH_HEAD).

Outputs:
  src/data/art/artAtlas.json   (statically imported & precached by Workbox)
"""
import os
import re
import json
import gzip
import numpy as np
import cv2
from PIL import Image

REPO_ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
ZH_DIR = os.path.join(REPO_ROOT, "src", "data", "zh")
OUT_PATH = os.path.join(REPO_ROOT, "src", "data", "art", "artAtlas.json")

REF_ROOT = "/tmp/sts-ref-png"
SA_ROOT = os.path.join(REF_ROOT, "spire-archive", "public", "images", "sts1")
GG_ROOT = os.path.join(REF_ROOT, "gg")


def norm(s: str) -> str:
    return re.sub(r"[^a-z0-9]", "", s.lower())


def read_keys(path: str, export_name: str):
    s = open(path, encoding="utf-8").read()
    idx = s.index("export const " + export_name)
    sub = s[idx:]
    end = sub.find("\n};")
    block = sub[:end] if end > 0 else sub
    keys = re.findall(r"^\s{2}(?:'([^']+)'|\"([^\"]+)\"|([A-Za-z0-9_]+))\s*:", block, re.M)
    return [a or b or c for a, b, c in keys]


def index_pngs(folder: str):
    idx = {}
    if not os.path.isdir(folder):
        return idx
    for fn in sorted(os.listdir(folder)):
        if not fn.endswith(".png"):
            continue
        nk = norm(fn[:-4])
        if nk not in idx:
            idx[nk] = os.path.join(folder, fn)
    return idx


def fmt_rel_int(vals):
    out = []
    for v in vals:
        s = str(int(v))
        if not out:
            out.append(s)
        elif s.startswith("-"):
            out.append(s)
        else:
            out.append(" " + s)
    return "".join(out)


def mask_to_woodcut_path(
    mask_u8: np.ndarray,
    vb_w: int,
    vb_h: int,
    min_area_frac: float = 0.0025,
    epsilon_px: float = 1.9,
    max_contours: int = 16,
) -> str:
    """Crisp angular integer-coordinate relative polygon path (`M x y l dx dy ... z`)."""
    h, w = mask_u8.shape
    min_area = h * w * min_area_frac
    contours, _ = cv2.findContours(mask_u8, cv2.RETR_CCOMP, cv2.CHAIN_APPROX_SIMPLE)
    if not contours:
        return ""

    areas = [cv2.contourArea(c) for c in contours]
    order = sorted(range(len(contours)), key=lambda i: areas[i], reverse=True)
    kept = []
    for idx in order:
        if areas[idx] < min_area:
            break
        kept.append(idx)
        if len(kept) >= max_contours:
            break

    sx, sy = vb_w / w, vb_h / h
    parts = []
    for idx in kept:
        approx = cv2.approxPolyDP(contours[idx], epsilon_px, True)
        pts = [(int(round(p[0][0] * sx)), int(round(p[0][1] * sy))) for p in approx]
        clean = []
        for p in pts:
            if not clean or clean[-1] != p:
                clean.append(p)
        if len(clean) >= 2 and clean[0] == clean[-1]:
            clean.pop()
        if len(clean) < 3:
            continue

        x0, y0 = clean[0]
        deltas = []
        px, py = x0, y0
        for x, y in clean[1:]:
            deltas.extend([x - px, y - py])
            px, py = x, y
        parts.append(f"M{x0} {y0}l{fmt_rel_int(deltas)}z")
    return "".join(parts)


def trace_transparent(
    png_path: str,
    work_size: int = 224,
    vb_size: int = 128,
    eps_base: float = 1.6,
    eps_detail: float = 1.9,
    min_area: float = 0.0020,
    alpha_thresh: int = 125,
    max_contours: int = 16,
    mid_pct: float = 28.0,
    hi_pct: float = 85.0,
):
    im = Image.open(png_path).convert("RGBA")
    arr = np.array(im)
    alpha = arr[:, :, 3]
    ys, xs = np.where(alpha > alpha_thresh)
    if len(xs) < 20:
        ys, xs = np.where(alpha > 25)
    if len(xs) < 10:
        return []

    x0, y0, x1, y1 = xs.min(), ys.min(), xs.max() + 1, ys.max() + 1
    crop = arr[y0:y1, x0:x1]
    ch, cw = crop.shape[:2]
    side = int(max(ch, cw) * 1.10)
    sq = np.zeros((side, side, 4), dtype=np.uint8)
    ox, oy = (side - cw) // 2, (side - ch) // 2
    sq[oy : oy + ch, ox : ox + cw] = crop
    sq_im = Image.fromarray(sq).resize((work_size, work_size), Image.Resampling.LANCZOS)
    sq = np.array(sq_im)

    rgb = sq[:, :, :3]
    a = sq[:, :, 3]

    k3 = cv2.getStructuringElement(cv2.MORPH_ELLIPSE, (3, 3))
    k5 = cv2.getStructuringElement(cv2.MORPH_ELLIPSE, (5, 5))

    sil = (a > alpha_thresh).astype(np.uint8) * 255
    sil = cv2.morphologyEx(sil, cv2.MORPH_CLOSE, k5)
    sil = cv2.GaussianBlur(sil, (3, 3), 0)
    sil = (sil > 127).astype(np.uint8) * 255

    sm = cv2.pyrMeanShiftFiltering(rgb, sp=7, sr=26)
    sm = cv2.bilateralFilter(sm, d=5, sigmaColor=42, sigmaSpace=42)
    hsv = cv2.cvtColor(sm, cv2.COLOR_RGB2HSV).astype(np.float32)
    lab = cv2.cvtColor(sm, cv2.COLOR_RGB2LAB).astype(np.float32)
    L = lab[:, :, 0] / 255.0
    S = hsv[:, :, 1] / 255.0
    sal = 0.72 * L + 0.28 * S * np.clip(L * 2.2, 0, 1)

    fg_vals = sal[sil > 127]
    if len(fg_vals) < 30:
        return []

    t_mid = float(np.percentile(fg_vals, mid_pct))
    t_hi = float(np.percentile(fg_vals, hi_pct))

    mid = ((sal >= t_mid) & (sil > 127)).astype(np.uint8) * 255
    mid = cv2.morphologyEx(cv2.morphologyEx(mid, cv2.MORPH_CLOSE, k3), cv2.MORPH_OPEN, k3)

    hi = ((sal >= t_hi) & (sil > 127)).astype(np.uint8) * 255
    hi = cv2.morphologyEx(hi, cv2.MORPH_OPEN, k3)

    d_base = mask_to_woodcut_path(sil, vb_size, vb_size, min_area, eps_base, max_contours)
    d_mid = mask_to_woodcut_path(mid, vb_size, vb_size, min_area * 1.15, eps_detail, max_contours)
    d_hi = mask_to_woodcut_path(hi, vb_size, vb_size, min_area * 0.65, eps_detail * 0.9, max_contours)

    layers = []
    if d_base:
        layers.append([0, d_base])
    if d_mid:
        layers.append([1, d_mid])
    if d_hi:
        layers.append([2, d_hi])
    return layers


def trace_card_portrait(
    png_path: str,
    work_w: int = 200,
    work_h: int = 128,
    vb_w: int = 128,
    vb_h: int = 80,
    eps: float = 2.0,
):
    """
    spire-archive portraits are clean borderless 500x380 images (ratio ~1.32).
    We crop softly centered to 16:10 (no card frames/banners!) and trace 3 woodcut tones.
    """
    im = Image.open(png_path).convert("RGB")
    w, h = im.size
    # Gentle crop to 16:10 centered slightly upward to keep faces/subjects well-framed
    target_ratio = vb_w / vb_h
    if w / h < target_ratio:
        new_h = int(round(w / target_ratio))
        top = max(0, int((h - new_h) * 0.36))
        im = im.crop((0, top, w, min(h, top + new_h)))
    else:
        new_w = int(round(h * target_ratio))
        left = max(0, (w - new_w) // 2)
        im = im.crop((left, 0, min(w, left + new_w), h))

    rgb = np.array(im.resize((work_w, work_h), Image.Resampling.LANCZOS))
    sm = cv2.pyrMeanShiftFiltering(rgb, sp=8, sr=28)
    sm = cv2.bilateralFilter(sm, d=5, sigmaColor=42, sigmaSpace=42)

    hsv = cv2.cvtColor(sm, cv2.COLOR_RGB2HSV).astype(np.float32)
    lab = cv2.cvtColor(sm, cv2.COLOR_RGB2LAB).astype(np.float32)
    L = lab[:, :, 0] / 255.0
    S = hsv[:, :, 1] / 255.0

    yy, xx = np.ogrid[:work_h, :work_w]
    cx, cy = work_w * 0.5, work_h * 0.52
    radial = np.exp(-(((xx - cx) / (work_w * 0.65)) ** 2 + ((yy - cy) / (work_h * 0.75)) ** 2) * 0.35)
    sal = (0.68 * L + 0.32 * S * np.clip(L * 2.4, 0, 1)) * (0.85 + 0.15 * radial)

    # Check if outer rim is a genuinely desaturated bright sky
    rim = np.ones((work_h, work_w), dtype=bool)
    rim[16 : work_h - 16, 20 : work_w - 20] = False
    rim_L = float(np.median(L[rim]))
    rim_S = float(np.median(S[rim]))
    bright_bg = rim_L > 0.74 and rim_S < 0.25

    k3 = cv2.getStructuringElement(cv2.MORPH_ELLIPSE, (3, 3))
    k5 = cv2.getStructuringElement(cv2.MORPH_ELLIPSE, (5, 5))

    if not bright_bg:
        t1 = float(np.percentile(sal, 42))
        t2 = float(np.percentile(sal, 68))
        t3 = float(np.percentile(sal, 88))
        m1 = (sal >= t1).astype(np.uint8) * 255
        m2 = (sal >= t2).astype(np.uint8) * 255
        m3 = (sal >= t3).astype(np.uint8) * 255
        codes = (1, 3, 2)
    else:
        t_dark = float(np.percentile(sal, 34))
        t_mid = float(np.percentile(sal, 62))
        t_hi = float(np.percentile(sal, 89))
        m1 = (sal <= t_mid).astype(np.uint8) * 255
        m2 = (sal <= t_dark).astype(np.uint8) * 255
        m3 = (sal >= t_hi).astype(np.uint8) * 255
        codes = (1, 0, 2)

    m1 = cv2.morphologyEx(cv2.morphologyEx(m1, cv2.MORPH_CLOSE, k5), cv2.MORPH_OPEN, k3)
    m2 = cv2.morphologyEx(cv2.morphologyEx(m2, cv2.MORPH_CLOSE, k5), cv2.MORPH_OPEN, k3)
    m3 = cv2.morphologyEx(m3, cv2.MORPH_OPEN, k3)

    d1 = mask_to_woodcut_path(m1, vb_w, vb_h, 0.0045, eps, 13)
    d2 = mask_to_woodcut_path(m2, vb_w, vb_h, 0.0035, eps * 0.95, 13)
    d3 = mask_to_woodcut_path(m3, vb_w, vb_h, 0.0022, eps * 0.85, 11)

    layers = []
    for code, d in zip(codes, (d1, d2, d3)):
        if d:
            layers.append([code, d])
    return layers


CARD_ALIAS = {
    "STRIKE_RED": "strike_r", "STRIKE_GREEN": "strike_g", "STRIKE_BLUE": "strike_b", "STRIKE_PURPLE": "strike_p",
    "DEFEND_RED": "defend_r", "DEFEND_GREEN": "defend_g", "DEFEND_BLUE": "defend_b", "DEFEND_PURPLE": "defend_p",
    "CRIPPLING_CLOUD": "crippling_poison",
    "BULLSEYE": "lockon",
    "LOCKON": "lock_on",
    "RUSHDOWN": "adaptation",
    "JUDGMENT": "judgement",
    "HYPERBEAM": "hyper_beam",
    "STEAM_BARRIER": "steam_barrier",
    "STEAM": "steam_barrier",
    "ASCENDERS_BANE": "ascendersbane",
}

RELIC_ALIAS = {
    "BIRD_FACED_URN": "bird_urn",
    "BLOODY_IDOL": "bloodyChalice",
    "CAPTAINS_WHEEL": "captain_wheel",
    "CHARONS_ASHES": "ashes",
    "CLOAK_CLASP": "clasp",
    "DARKSTONE_PERIAPT": "darkstone",
    "FROZEN_CORE": "frozenOrb",
    "HAND_DRILL": "drill",
    "HAPPY_FLOWER": "sunflower",
    "HOVERING_KITE": "kite",
    "MARK_OF_THE_BLOOM": "bloom",
    "MERCURY_HOURGLASS": "hourglass",
    "NILRYS_CODEX": "codex",
    "ODD_MUSHROOM": "mushroom",
    "ORANGE_PELLETS": "pellets",
    "PAPER_KRANE": "paperCrane",
    "PAPER_PHROG": "paperFrog",
    "PHILOSOPHERS_STONE": "philosopherStone",
    "SACRED_BARK": "bark",
    "SELF_FORMING_CLAY": "clay",
    "SNECKO_SKULL": "snakeSkull",
    "STONE_CALENDAR": "calendar",
    "STRANGE_SPOON": "bigSpoon",
    "STRIKE_DUMMY": "dummy",
    "TOY_ORNITHOPTER": "ornithopter",
    "TUNGSTEN_ROD": "tungsten",
    "TWISTED_FUNNEL": "funnel",
    "UNCEASING_TOP": "top",
    "VELVET_CHOKER": "redChoker",
    "WARPED_TONGS": "tongs",
    "WRIST_BLADE": "wBlade",
    "MEAT_ON_THE_BONE": "meat",
    "FACE_OF_CLERIC": "clericFace",
    "ANCIENT_TEA_SET": "tea_set",
    "BAG_OF_MARBLES": "marbles",
    "BAG_OF_PREPARATION": "bag_of_prep",
    "BUSTED_CROWN": "crown",
    "CLOCKWORK_SOUVENIR": "clockwork",
    "CRACKED_CORE": "crackedOrb",
    "FOSSILIZED_HELIX": "helix",
    "FUSION_HAMMER": "burnHammer",
    "GIRYA": "kettlebell",
    "GOLD_PLATED_CABLES": "cables",
    "GREMLIN_VISAGE": "gremlinMask",
    "MUTAGENIC_STRENGTH": "mutagen",
    "NEOWS_LAMENT": "lament",
    "NUCLEAR_BATTERY": "battery",
    "ODDLY_SMOOTH_STONE": "smooth_stone",
    "PRESERVED_INSECT": "insect",
    "PURE_WATER": "clean_water",
    "RING_OF_THE_SERPENT": "serpent_ring",
    "RING_OF_THE_SNAKE": "snake_ring",
    "SLAVERS_COLLAR": "collar",
    "SLING_OF_COURAGE": "sling",
    "SYMBIOTIC_VIRUS": "virus",
    "CALLING_BELL": "bell",
    "CULTIST_HEADPIECE": "cultistMask",
    "DOLLYS_MIRROR": "mirror",
    "EMPTY_CAGE": "cage",
    "GOLDEN_IDOL": "goldenIdolRelic",
    "LEES_WAFFLE": "waffle",
    "MAW_BANK": "bank",
    "MOLTEN_EGG": "egg1",
    "NLOTHS_HUNGRY_FACE": "nloth",
    "PRISMATIC_SHARD": "prism",
    "SSSERPENT_HEAD": "serpentHead",
    "SMILING_MASK": "merchantMask",
    "WHITE_BEAST_STATUE": "whiteBeast",
    "WING_BOOTS": "winged",
}

POTION_ALIAS = {
    "Flex Potion": "steroidpotion",
}

MONSTER_FILES = {
    "ACID_SLIME_L": "acid_slime_large.png",
    "ACID_SLIME_M": "acid_slime_medium.png",
    "ACID_SLIME_S": "acid_slime_small.png",
    "SPIKE_SLIME_L": "spike_slime_large.png",
    "SPIKE_SLIME_M": "spike_slime_medium.png",
    "SPIKE_SLIME_S": "spike_slime_small.png",
    "SLIME_BOSS": "slime.png",
    "THE_GUARDIAN": "guardian.png",
    "HEXAGHOST": "hexaghost.png",
    "BRONZE_AUTOMATON": "bronze_automaton.png",
    "BRONZE_ORB": "bronze_orb.png",
    "THE_CHAMP": "the_champ.png",
    "THE_COLLECTOR": "the_collector.png",
    "AWAKENED_ONE": "awakened_one.png",
    "TIME_EATER": "time_eater.png",
    "DONU": "donu_and_deca.png",
    "CORRUPT_HEART": "corrupt_heart.png",
    "SENTRY": "three_sentries.png",
    "MUGGER": "looter.png",
    "GREMLIN_WIZARD": "wizard_gremlin.png",
}

# Crisp hand-crafted 3-layer geometric woodcut SVG paths (viewBox 0 0 128 128)
# for the 7 monsters that were either Spine sheets or missing from slaythespire.gg
CUSTOM_MONSTERS = {
    "DECA": [
        [0, "M64 12l44 26v52l-44 26-44-26v-52zM38 108l-8 14h12l6-10zM90 108l8 14h-12l-6-10z"],
        [1, "M64 20l36 22v44l-36 22-36-22v-44zM64 38l20 12v28l-20 12-20-12v-28z"],
        [2, "M64 24l18 11-18 10-18-10zM46 58l14 8-14 8zM82 58l-14 8 14 8zM58 64l6-10 6 10-6 10z"],
    ],
    "WRITHING_MASS": [
        [0, "M64 12l12 10 18-6 6 16 18 4-8 18 14 14-14 16 4 20-20 4-10 14-18-8-18 10-12-12-18-2 2-20-14-14 12-14-6-18 18-6 6-16 18 6zM26 30l-14-12 18 2zM104 28l14-12-4 18zM20 96l-10 18 20-6zM108 98l12 16-20-6z"],
        [1, "M64 20l14 12 18-2 4 18 12 10-10 16 6 16-18 10-10 10-16-8-16 8-10-10-18-10 6-16-10-16 12-10 4-18 18 2zM48 64l8-12 16 0 8 12-8 14-16 0z"],
        [2, "M42 42l10-4 6 8-12 4zM78 38l12 4-4 8-10-4zM34 72l10-6 6 8-10 6zM86 68l10-4 4 8-10 4zM56 84l14-4 6 8-14 4zM58 60l6-6 6 6-6 8z"],
    ],
    "BEAR": [
        [0, "M42 18l22-10 22 10 8 18-8 14 18 10 8 28-6 26h-16l-4-20-8 2-6 18h-20l-6-18-8-2-4 20h-16l-6-26 8-28 18-10-8-14zM20 62l-12-18 10-8 16 20zM104 54l16-10 4 14-18 10z"],
        [1, "M46 22l18-8 18 8 6 14-8 10h-32l-8-10zM34 56l30-8 30 8 6 24-10 16h-52l-10-16zM44 96h40l-4 14h-32z"],
        [2, "M49 29l12 3-2 6-12-3zM79 29l-12 3 2 6 12-3zM50 41l14 6 14-6-4 7-10 4-10-4zM48 62l16 8 16-8-4 8-12 6-12-6zM14 40l6-4 4 6-6 4z"],
    ],
    "POINTY": [
        [0, "M64 4l12 24 8 18 18 18-8 22 8 28h-16l-10-22-12 4-12-4-10 22h-16l8-28-8-22 18-18 8-18zM98 62l22-24 2 8-18 24zM30 62l-22-24-2 8 18 24z"],
        [1, "M64 12l9 18 7 16-16 10-16-10 7-16zM44 62l20-8 20 8-6 26h-28zM96 58l16-18 2 6-14 16zM32 58l-16-18-2 6 14 16z"],
        [2, "M52 38l8 3-2 5-8-3zM76 38l-8 3 2 5 8-3zM64 48l-6 4 6 3 6-3zM108 38l8-6-2 10zM20 38l-8-6 2 10z"],
    ],
    "ROMEO": [
        [0, "M64 6l8 12 10-4 6 20-8 14 18 12 4 24-10 30h-16l-4-20-8 2-8-2-4 20h-16l-10-30 4-24 18-12-8-14 6-20 10 4zM88 54l34-18-2 8-30 18zM38 56l-18 14 6 8 16-14z"],
        [1, "M64 18l14 6 6 14-8 10h-24l-8-10 6-14zM42 58l22-8 22 8-4 26-18 6-18-6zM44 88h40l-4 18h-32z"],
        [2, "M52 32l10 2-2 5-10-2zM76 32l-10 2 2 5 10-2zM58 42h12l-2 4h-8zM64 8l4 10-4 4-4-4zM104 44l14-8-2 6-12 6z"],
    ],
    "DAGGER": [
        [0, "M64 8l18 52-18 22-18-22zM38 80h52l-6 10h-40zM56 90h16l-2 24h-12zM52 114h24l-12 10z"],
        [1, "M64 16l12 42-12 16-12-16zM44 82h40v6h-40z"],
        [2, "M64 16l4 42-4 14-2-14zM60 114h8l-4 6z"],
    ],
    "TORCH_HEAD": [
        [0, "M64 10l12 16 10-8-2 22 10 10-6 22 8 22-16 16-16 8-16-8-16-16 8-22-6-22 10-10-2-22 10 8z"],
        [1, "M64 20l8 16 8-4-2 16 6 10-6 26h-28l-6-26 6-10-2-16 8 4z"],
        [2, "M52 60l8-4 4 8-10 4zM76 60l-8-4-4 8 10 4zM64 24l4 14-4 8-4-8z"],
    ],
}


def main():
    card_keys = read_keys(os.path.join(ZH_DIR, "cardsPartA.ts"), "ZH_CARDS_PART_A") + \
                read_keys(os.path.join(ZH_DIR, "cardsPartB.ts"), "ZH_CARDS_PART_B")
    monster_keys = read_keys(os.path.join(ZH_DIR, "entities.ts"), "ZH_MONSTERS")
    relic_keys = read_keys(os.path.join(ZH_DIR, "relics.ts"), "ZH_RELICS")
    potion_keys = read_keys(os.path.join(ZH_DIR, "potions.ts"), "ZH_POTIONS")

    sa_cards = index_pngs(os.path.join(SA_ROOT, "cards"))
    sa_relics = index_pngs(os.path.join(SA_ROOT, "relics"))
    sa_potions = index_pngs(os.path.join(SA_ROOT, "potions"))

    atlas = {"cards": {}, "monsters": {}, "heroes": {}, "relics": {}, "potions": {}}
    missing = {"cards": [], "monsters": [], "relics": [], "potions": []}

    # 1. Cards (128x80 geometric woodcut)
    for k in card_keys:
        ak = norm(CARD_ALIAS.get(k, k))
        path = sa_cards.get(ak) or sa_cards.get(norm(k))
        if not path and ak.startswith("the"):
            path = sa_cards.get(ak[3:])
        if not path:
            missing["cards"].append(k)
            continue
        atlas["cards"][k] = trace_card_portrait(path)

    # 2. Heroes (0=Ironclad, 1=Silent, 2=Defect, 3=Watcher)
    hero_files = [("0", "Ironclad.png"), ("1", "Silent.png"), ("2", "Defect.png"), ("3", "Watcher.png")]
    for hid, fn in hero_files:
        p = os.path.join(GG_ROOT, "characters", fn)
        if os.path.exists(p):
            atlas["heroes"][hid] = trace_transparent(p, work_size=240, vb_size=128, eps_base=1.5, eps_detail=1.8, min_area=0.0018, alpha_thresh=120, max_contours=18)

    # 3. Monsters (128x128 geometric woodcut)
    for k in monster_keys:
        if k in CUSTOM_MONSTERS:
            atlas["monsters"][k] = CUSTOM_MONSTERS[k]
            continue
        fn = MONSTER_FILES.get(k, f"{k.lower()}.png")
        p = os.path.join(GG_ROOT, "monsters", fn)
        if not os.path.exists(p):
            missing["monsters"].append(k)
            continue
        atlas["monsters"][k] = trace_transparent(p, work_size=224, vb_size=128, eps_base=1.55, eps_detail=1.85, min_area=0.0018, alpha_thresh=130, max_contours=16)

    # 4. Relics (64x64 geometric woodcut)
    for k in relic_keys:
        ak = norm(RELIC_ALIAS.get(k, k))
        path = sa_relics.get(ak) or sa_relics.get(norm(k))
        if not path and ak.startswith("the"):
            path = sa_relics.get(ak[3:])
        if not path:
            missing["relics"].append(k)
            continue
        atlas["relics"][k] = trace_transparent(path, work_size=144, vb_size=64, eps_base=1.35, eps_detail=1.55, min_area=0.0032, alpha_thresh=90, max_contours=12)

    # 5. Potions (64x64 geometric woodcut)
    for k in potion_keys:
        ak = norm(POTION_ALIAS.get(k, k))
        path = sa_potions.get(ak) or sa_potions.get(norm(k))
        if not path:
            missing["potions"].append(k)
            continue
        atlas["potions"][k] = trace_transparent(path, work_size=144, vb_size=64, eps_base=1.35, eps_detail=1.55, min_area=0.0035, alpha_thresh=90, max_contours=10)

    os.makedirs(os.path.dirname(OUT_PATH), exist_ok=True)
    raw = json.dumps(atlas, separators=(",", ":"), ensure_ascii=False).encode("utf-8")
    with open(OUT_PATH, "wb") as f:
        f.write(raw)
    gz = gzip.compress(raw, compresslevel=9)

    print("=== BUILD ART ATLAS REPORT ===")
    for cat in ("cards", "monsters", "heroes", "relics", "potions"):
        sub_raw = json.dumps(atlas[cat], separators=(",", ":")).encode("utf-8")
        sub_gz = gzip.compress(sub_raw, compresslevel=9)
        cnt = len(atlas[cat])
        avg = len(sub_raw) / cnt if cnt else 0
        print(f"  {cat:10s}: {cnt:3d} items | raw={len(sub_raw)/1024:6.1f} KB (avg {avg:5.0f}B) | gz={len(sub_gz)/1024:5.1f} KB")
    print(f"  TOTAL     : raw={len(raw)/1024:6.1f} KB | gzip={len(gz)/1024:5.1f} KB")
    print(f"  MISSING   : { {k: v for k, v in missing.items() if v} }")
    print(f"  WROTE     : {OUT_PATH}")


if __name__ == "__main__":
    main()
