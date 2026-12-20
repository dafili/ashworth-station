# AGENTS.md — conventions for agents working in this repo

This repo is used by multiple people/agents developing in parallel. `main` is the live
`https://siege.dafili.cn/` (`2d.html` ships as `https://siege.dafili.cn/2d.html`). Every change starts from a branch off `main` and comes back as a PR.

> 中文版见 [`AGENTS.zh-CN.md`](AGENTS.zh-CN.md).

## Hard rules

1. **Never push to `main` directly.** Branch name `agent/<source>-<topic>` (e.g. `agent/nuwax-deathmatch`). The PR states base build, new build, and which functions changed.
2. **Minimum diff only.** `index.html` is a ~690 KB single file — do NOT reformat/reflow/expand the whole file. A 3.5 MB whole-file diff can't be reviewed or merged.
3. Bump the page build stamp `build YYYYMMDD-xxxxxxxx` on every change; it's how we verify the deploy matches after merge.
4. `live.json` is public runtime config (audio, balance, characters, relay address). Never put secrets in it.
5. Touching voice/audio (`audioSession`, `getUserMedia`, `MediaRecorder`) requires real-browser testing; state which browsers/devices you tested.
6. No external CDN, no build step: the site is `index.html` + `maps/*.js` (classic scripts loaded with `<script src>`), so `index.html` still opens directly as long as `maps/` sits next to it. Keep map data and builders in `maps/<id>.js`, not embedded back into `index.html`.

## Bilingual UI

- The game ships a zh/en language switch. Player-facing strings live in a runtime i18n table inside `index.html`; `admin.html` has its own. When adding new UI text, add an English entry too, and verify English mode shows no leftover Chinese.
- `live.json` data-driven labels (character names) carry a `nameEn` field; keep the Chinese `name` working.

## Local verification

- Open `index.html` directly, or hit `https://siege.dafili.cn/`.
- Networking/voice go through `wss://siege.dafili.cn/mqtt` (see `config.net` in `live.json`) and need HTTPS + a real microphone permission.

## License

MIT, see `LICENSE` (upstream copyright AUAggy); `vendor/LICENSE` is the three.js license.
