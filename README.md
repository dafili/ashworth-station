# Ashworth Station — Co-op / Deathmatch (single-file browser FPS)

A single-file browser zombie-survival FPS built with three.js + WebGL. No build step.

**Live demo: <https://siege.dafili.cn/>**

**2D endless build (丧尸围城 2D 版): <https://siege.dafili.cn/2d.html>**

A fork of [AUAggy/ashworth-station](https://github.com/AUAggy/ashworth-station) (MIT). The `main` branch of this repo is byte-for-byte what is deployed at `https://siege.dafili.cn/`
(`index.html`) and `https://siege.dafili.cn/2d.html` (`2d.html`).

> 中文文档见 [`README.zh-CN.md`](README.zh-CN.md).

## Differences from upstream

- Bilingual UI (English / 中文) with an in-game language switch; defaults from `navigator.language`
- Two maps: Ashworth Station / Shipment
- Up to 4-player online co-op (MQTT over WSS, see `config.net` in `live.json`)
- Deathmatch mode (host-authoritative FFA) with optional AI bots
- Config panel `admin/index.html` that reads/writes `live.json`
- Mobile touch HUD with a "rotate to landscape" overlay
- Page build stamp `build YYYYMMDD-xxxxxxxx`

## Multi-agent development

This repo is used by several agents/developers in parallel: `main` = the live `/`, and every change goes through a branch + PR (never push to `main` directly). See `AGENTS.md` for the rules (minimum diff, branch naming, bumping the build stamp).

## Layout

| Path | Contents |
|---|---|
| `AGENTS.md` | Conventions for parallel multi-agent development |
| `index.html` | The game itself (single file) |
| `2d.html` | The 2D endless build (`丧尸围城 2D 版`), self-contained |
| `live.json` | Runtime config: networking / balance / characters |
| `admin/index.html` | Config panel page |
| `vendor/` | three.js, GLTFLoader, models, licenses |
| `tex/` | Textures |
| `shots/` | Map thumbnails |
| `og-image.jpg` | Social share cover |

## License

MIT, see `LICENSE` (upstream copyright AUAggy); `vendor/LICENSE` is the three.js license.
