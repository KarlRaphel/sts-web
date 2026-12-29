# SPEC.md — 极简离线杀戮尖塔 1 代全角色 PWA（WASM 规则内核）

> 参考 [2026-12-26_sanguosha/SPEC.md](../2026-12-26_sanguosha/SPEC.md) 的工程架构、双端自适应规范与 iOS PWA 离线落地标准。

## 1. 项目定位与核心目标

打造一款**零原版美术/音效资源、高还原 1 代全四角色规则、仿 iOS 极简排版质感**的单机离线《杀戮尖塔》PWA：

- **全机制零自写 Bug**：底层直接使用 MIT 协议的 `bpblakely/sts_lightspeed` C++17 无头规则引擎，经 Emscripten 编译为 WebAssembly（`.wasm`），完整支持 **铁甲战士 / 静默猎手 / 故障机器人 / 观者** 四角色、**进阶 A0–A20**、**第四幕（心脏）**、全部遗物/药水/事件/商店/篝火与精确 RNG。
- **极简纯文字 + 几何符号视觉**：不复用任何原版素材，全部卡牌、怪物意图、遗物、药水与地图采用现代排版卡片 + 简洁 SVG 几何图标 + 颜色编码，支持 **Light / Dark 双主题**（默认跟随系统，局内一键切换）。
- **iOS / 折叠屏离线优先**：重点面向 **iPhone Duo 展开内屏（`890 × 626`，3× DPR）** 与 **小米 18 横屏（`812 × 373` ~ `886 × 407`）** 优化触控体验，兼顾桌面 16:9 键鼠游玩；完整预缓存 `.wasm` 与静态资源，飞行模式离线秒开。

## 2. 技术栈与约束

| 维度 | 指定方案 | 约束说明 |
| :--- | :--- | :--- |
| **规则引擎** | **C++17 (`sts_lightspeed`) → Emscripten WASM** | 通过 `wasm/bridge.cpp`（Embind）暴露 `StsSession`，JS 层绝不手写战斗结算规则。 |
| **前端框架** | **React 19 + TypeScript (`strict: true`)** | 函数式组件，禁用 `forwardRef`；`src/engine/` 不依赖 React/DOM。 |
| **样式方案** | **Tailwind CSS v4 (CSS-first)** | `@import "tailwindcss";` + `@theme`，禁止生成 `tailwind.config.js`。 |
| **动效引擎** | **Motion (`motion/react`)** | 统一 `import { ... } from 'motion/react'`，禁止 `framer-motion`。 |
| **状态桥接** | **Zustand** | 仅作 WASM 快照、diff 事件日志、选牌交互与本地存档的薄桥接层。 |
| **音效系统** | **原生 Web Audio API** | 纯代码程序化合成非人声音效（抽牌/出牌/护甲/受击/充能/姿态/胜利），零外部音频文件。 |
| **构建与离线** | **Vite 7 + `vite-plugin-pwa`** | `base: '/sts/'`，`registerType: 'prompt'`，`workbox.globPatterns` 必须包含 `wasm`。 |
| **自动化测试** | **Vitest** | 在 Node 中直接加载编译出的 `public/wasm/sts_engine.wasm` 跑四角色与重放测试。 |

## 3. 存档与回溯机制（确定性重放）

- 每局游戏的全部状态由 `{ schemaVersion: 1, seed, character, ascension, finalAct, actions[] }` 唯一确定。
- 每次 `step(action)` 后自动写入 `localStorage`（体积仅数 KB），并支持：
  - **一键复制/粘贴存档码**（防 iOS 清缓存）
  - **撤销上一步 / 重开本场战斗**（截断 `actions[]` 瞬时重放）
  - **指定种子开局**（兼容 STS 标准 35 进制种子字符串）

## 4. 多端自适应与视口验收矩阵

- 采用与三国杀一致的 **16:9 核心舞台（`container-type: size`，内部全用 `cqw`/`cqh`）** + 安全区避让 + 移动端竖屏横握提示遮罩。
- 触控出牌采用**点选高亮 + 实时伤害/格挡预览 → 再点目标或二次点击打出**，避免折叠屏边缘拖拽误触。
- 必检视口（亮/暗双主题）：
  - **iPhone Duo 展开内屏**：`890 × 626`（`3×`）
  - **小米 18 横屏**：`812 × 373` / `886 × 407`（`3×`）
  - **桌面 16:9 抽样**：`1536 × 864` 或 `1920 × 1080`

## 5. 分阶段里程碑

- **Phase 0（当前）**：拉取四角色引擎、验证 Linux 原生编译与 `sts_env_check`、配置 Emscripten、编出 `sts_engine.mjs + sts_engine.wasm` 并跑通 Vitest 四角色冒烟与确定性重放测试。
- **Phase 1**：补全 370 张卡牌 / 180 遗物 / 42 药水 / 怪物 / 事件 / Buff 的中文极简规则词典与前端 diff 事件日志器。
- **Phase 2**：搭建 16:9 极简 PWA 舞台，完整接通 Neow、地图、战斗（含故障机器人充能球与观者姿态）、战斗选牌/多选（占卜/保留/弃牌/消耗）、战利品、商店、篝火、宝箱、事件与存档系统。
- **Phase 3**：Playwright 多视口亮/暗双主题视觉验收、非人声合成音效打磨、ECS `/sts/` 子路径发布与真机自测清单。
