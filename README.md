<div align="center">

<h1>杀戮尖塔·Web（Slay the Spire Web PWA）</h1>

**零外部美术/音频资源 · C++17 WASM 完整规则内核 · 极简木刻剪影风格的纯离线《杀戮尖塔》网页版**

四角色全机制 · 进阶 A0–A20 · 第四幕（心脏） · 661 项木刻图鉴 · 纯离线 PWA · 打开即玩

<p>
  <a href="https://game.599600.xyz/sts/">
    <img src="https://img.shields.io/badge/%E5%9C%A8%E7%BA%BF%E8%AF%95%E7%8E%A9-game.599600.xyz%2Fsts-d4a856?style=for-the-badge&labelColor=14161f" alt="在线试玩" />
  </a>
  <a href="./LICENSE">
    <img src="https://img.shields.io/badge/License-MIT-2f9e6f?style=for-the-badge&labelColor=14161f" alt="MIT License" />
  </a>
  <img src="https://img.shields.io/badge/PWA-100%25%20Offline-9b4dca?style=for-the-badge&labelColor=14161f" alt="Offline PWA" />
  <img src="https://img.shields.io/badge/Engine-C%2B%2B17%20WASM-3b82c4?style=for-the-badge&labelColor=14161f" alt="C++17 WASM" />
</p>

<p>
  <img src="https://img.shields.io/badge/React-19-61DAFB?style=flat-square&logo=react&logoColor=white&labelColor=181a24" alt="React 19" />
  <img src="https://img.shields.io/badge/TypeScript-Strict-3178C6?style=flat-square&logo=typescript&logoColor=white&labelColor=181a24" alt="TypeScript" />
  <img src="https://img.shields.io/badge/Vite-7-646CFF?style=flat-square&logo=vite&logoColor=white&labelColor=181a24" alt="Vite 7" />
  <img src="https://img.shields.io/badge/Tailwind_CSS-v4-06B6D4?style=flat-square&logo=tailwindcss&logoColor=white&labelColor=181a24" alt="Tailwind CSS v4" />
  <img src="https://img.shields.io/badge/Vitest-16%2F16%20Passed-6E9F18?style=flat-square&logo=vitest&logoColor=white&labelColor=181a24" alt="Vitest" />
</p>

<p>
  <a href="#-实机画廊">实机画廊</a> •
  <a href="#-四位角色">四位角色</a> •
  <a href="#-核心特性">核心特性</a> •
  <a href="#-本地开发">本地开发</a> •
  <a href="#-目录结构">目录结构</a> •
  <a href="#-参考来源与致敬">参考来源</a> •
  <a href="#-赞赏支持">赞赏支持</a>
</p>

</div>

---

## 🖼️ 实机画廊

> 全部为线上版本真实运行截图（已压缩为 WebP，单张 42–82 KiB）。

<div align="center">
<table>
  <tr>
    <td align="center" width="50%">
      <img src="./docs/images/01-lobby-dark.webp" alt="杀戮尖塔·Web 暗色大厅与四角色选择" width="100%" />
      <br /><sub><b>黑曜青铜暗色大厅 · 四角色与进阶/种子配置</b></sub>
    </td>
    <td align="center" width="50%">
      <img src="./docs/images/02-battle-dark.webp" alt="杀戮尖塔·Web 横屏牌桌战斗画面" width="100%" />
      <br /><sub><b>横屏牌桌战斗 · 实时意图、护甲与手牌交互</b></sub>
    </td>
  </tr>
  <tr>
    <td align="center" width="50%">
      <img src="./docs/images/03-map-light.webp" alt="杀戮尖塔·Web 羊皮纸浅色尖塔地图" width="100%" />
      <br /><sub><b>羊皮纸浅色主题 · 第 1–4 幕尖塔路线图</b></sub>
    </td>
    <td align="center" width="50%">
      <img src="./docs/images/04-compendium.webp" alt="杀戮尖塔·Web 661 项木刻剪影图鉴" width="100%" />
      <br /><sub><b>内置 661 项木刻剪影图鉴 · 卡牌 / 怪物 / 遗物 / 药水</b></sub>
    </td>
  </tr>
</table>
</div>

---

## ⚔️ 四位角色

底层完整接入 `sts_lightspeed` C++17 规则引擎并编译为 WebAssembly，100% 还原四位经典角色、全部卡牌/遗物/药水/事件/商店/篝火与精确 RNG：

| 角色 | 初始生命 | 初始遗物 | 核心流派与机制 |
| :---: | :---: | :---: | :--- |
| **铁甲战士** | 80 | 燃烧之血（战后回复 6 HP） | 力量叠加、护甲格挡、消耗循环与自残爆发 |
| **静默猎手** | 70 | 蛇之戒（首回合多抽 2 张） | 小刀连击、中毒叠层、弃牌滤牌与虚体闪避 |
| **故障机器人** | 75 | 破损核心（开战充能 1 闪电球） | 闪电 / 冰霜 / 黑暗 / 等离子充能球槽位与 0 费运转 |
| **观者** | 72 | 至纯之水（开战获得 1 张奇迹） | 平静 / 愤怒 / 神格姿态切换、占卜与保留爆发 |

- **进阶难度**：支持 **A0 – A20** 自由调节
- **终局挑战**：支持开启 **第四幕（腐化之心）** 三钥匙路线
- **种子复现**：支持自定义 STS 标准种子码，同种子同操作 100% 确定性重放

---

## ✨ 核心特性

- **C++17 WASM 零偏差内核**：通过 Emscripten 将 `sts_lightspeed` 编译为 `sts_engine.wasm`（gzip 后约 315 KiB），JS 层仅做薄状态桥接与 UI 呈现，不手写复杂战斗结算。
- **661 项木刻剪影 SVG 图鉴**：全量 370 张卡牌、180 件遗物、42 瓶药水、65 种怪物与 4 位主角均以纯矢量几何木刻路径内嵌（`artAtlas.json`），零外部图片请求、亮暗双主题自动适配。
- **确定性存档码与即时回溯**：每局状态由 `{ seed, character, ascension, finalAct, actions[] }` 唯一确定，支持**一键复制/导入 `STS1:...` 存档码**（防 iOS 清缓存）、**撤销上一步**与**重开本场战斗**。
- **零素材 Web Audio 音效与动态 BGM**：抽牌、打击、护甲、充能、姿态切换与 12 套场景动态配乐全部由浏览器原生 Web Audio API 实时合成，零音频文件体积。
- **移动端横屏与 iOS PWA 深度打磨**：基于 `container-type: size` 的 16:9 响应式牌桌，针对折叠屏、全面屏横屏与 iOS 主屏幕 PWA 安全区专项适配；内置 Noto Serif SC 紧凑子集字体，飞行模式离线秒开。

---

## 🛠️ 本地开发

### 前端开发（直接使用仓库内预编译 WASM）

```bash
git clone https://github.com/KarlRaphel/sts-web.git
cd sts-web
npm install
npm run dev
```

### 常用命令

| 命令 | 说明 |
| :--- | :--- |
| `npm run dev` | 启动 Vite 本地开发服务器（默认挂载 `/sts/`） |
| `npm run typecheck` | TypeScript 严格类型检查 |
| `npm run test` | 运行 Vitest 单元测试（含 WASM 四角色冒烟与中文词典 100% 覆盖校验） |
| `npm run build` | 构建生产包（输出到 `dist/`，自动生成 PWA Service Worker） |
| `npm run preview` | 本地预览生产构建产物 |
| `npm run build:wasm` | 重新编译 C++17 WASM 规则引擎（需本机安装 Emscripten） |

> 提示：如需重新编译 WASM 内核，请先按 [opensource-ref/README.md](./opensource-ref/README.md) 拉取 `bpblakely/sts_lightspeed` 并配置 `em++` 环境，再运行 `npm run build:wasm`。

---

## 📁 目录结构

```text
src/
  engine/       # WASM 桥接、确定性存档编解码、状态差分日志与单元测试
  data/
    zh/         # 完整中文卡牌 / 遗物 / 药水 / 怪物 / 事件 / 词条词典
    art/        # 661 项木刻剪影 SVG 图集（artAtlas.json）
  store/        # Zustand 状态管理与自动存档
  ui/
    screens/    # 大厅、战斗牌桌、尖塔地图、商店/篝火/宝箱/事件界面
    components/ # 卡牌、顶栏、图鉴、点赞弹窗、特效层与矢量组件
  audio/        # 纯 Web Audio 实时合成音效与动态 BGM 引擎
  pwa/          # Service Worker 注册与离线更新提示
wasm/           # C++17 Embind 桥接源码（bridge.cpp）
scripts/        # WASM 编译、图标生成、图集构建与部署脚本
public/         # 预编译 WASM、PWA 图标、Noto Serif SC 字体子集与赞赏码
docs/images/    # README 实机展示截图（WebP）
```

---

## 📚 参考来源与致敬

- **[bpblakely/sts_lightspeed](https://github.com/bpblakely/sts_lightspeed)**（基于 `gamerpuppy/sts_lightspeed`，MIT License）：核心 C++17 无头规则引擎，支持四角色、A0–A20 与第四幕。
- **[nkhoit/spire-archive](https://github.com/nkhoit/spire-archive)**：卡牌、遗物与药水木刻剪影 SVG 图集（`artAtlas`）的轮廓矢量化参考来源。
- **原作致敬**：《Slay the Spire》由 **Mega Crit Games** 创作，本项目不含任何原版商业美术或音频资源，仅作玩法规则学习与非商业技术交流。如喜欢本作，请在 Steam / 主机 / 移动端支持正版《杀戮尖塔》。

---

## 📜 开源协议

- 本项目源码以 **[MIT License](./LICENSE)** 开源发布。
- 内嵌的 Noto Serif SC 字体子集遵循 **SIL Open Font License (OFL)**。

---

## ☕ 赞赏支持

纯离线开源小游，无广告无内购。如果《杀戮尖塔·Web》陪你度过了一段愉快的攀塔时光，欢迎点亮右上角的 ⭐ Star，或请作者喝杯茶：

<div align="center">
<table>
  <tr>
    <td align="center" width="240">
      <img src="./public/tip-wechat.webp" alt="微信赞赏码" width="180" />
      <br /><sub><b>微信赞赏</b></sub>
    </td>
    <td align="center" width="240">
      <img src="./public/tip-alipay.webp" alt="支付宝赞赏码" width="180" />
      <br /><sub><b>支付宝</b></sub>
    </td>
  </tr>
</table>
</div>
