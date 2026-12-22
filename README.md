# 丧尸围城 / Undead Siege — co-op zombie survival FPS in one HTML file

A browser zombie-survival FPS built with three.js + WebGL. No build step: `index.html` plus the `maps/` directory next to it.
Up to 4-player online co-op plus deathmatch, with an in-game English / 中文 switch.

**3D build (丧尸围城): <https://siege.dafili.cn/>**

**2D endless build (丧尸围城 2D 版): <https://siege.dafili.cn/2d.html>**

A fork of [AUAggy/ashworth-station](https://github.com/AUAggy/ashworth-station) (MIT). The `main` branch of this repo is byte-for-byte what is deployed at `https://siege.dafili.cn/`
(`index.html`) and `https://siege.dafili.cn/2d.html` (`2d.html`).

> 中文文档见 [`README.zh-CN.md`](README.zh-CN.md).

## Differences from upstream

- Rebranded as 丧尸围城 / Undead Siege, with a start-screen launcher (pick mode -> map -> character) instead of the upstream menu
- Bilingual UI (English / 中文) with an in-game language switch; defaults from `navigator.language`
- Two maps: Ashworth Station / Shipment
- Up to 4-player online co-op (MQTT over WSS, see `config.net` in `live.json`)
- Deathmatch mode (host-authoritative FFA) with optional AI bots
- 2D endless build (`2d.html`), standalone single file, waves until you die
- Config panel `admin.html` that reads/writes `live.json`
- Mobile touch HUD with a "rotate to landscape" overlay
- Page build stamp `build YYYYMMDD-xxxxxxxx`

## Multi-agent development

This repo is used by several agents/developers in parallel: `main` = the live `/`, and every change goes through a branch + PR (never push to `main` directly). See `AGENTS.md` for the rules (minimum diff, branch naming, bumping the build stamp).

## Layout

| Path | Contents |
|---|---|
| `AGENTS.md` | Conventions for parallel multi-agent development |
| `index.html` | The game itself |
| `maps/` | Map catalog + per-map data and scene builders (`maps/<id>.js`), loaded on demand as classic scripts |
| `2d.html` | The 2D endless build (`丧尸围城 2D 版`), self-contained |
| `live.json` | Runtime config: networking / balance / characters |
| `admin.html` | Config panel page |
| `vendor/` | three.js, GLTFLoader, models, licenses |
| `tex/` | Textures |
| `shots/` | Map thumbnails |
| `zombies/` | Zombie style catalog + per-style modules + the pack contract (`zombies/README.md`) |
| `verify_zombie_pack.py` | Gate for a zombie style pack |

## Zombie style packs

Zombie models are pluggable; the default `classic` style still points at `vendor/zombie.glb`.
A style pack is one directory:

```
zombies/<id>/
  meta.json  model.glb  LICENSE  thumb.png
```

The contract (required `meta.json` fields, GLB limits, animation names, module registration)
is in [`zombies/README.md`](zombies/README.md). A pack's `data` is hashed into the multiplayer
handshake (`zombieId / zombieVer / zombieSha`), so every player in a room must run the same pack.

Run the gate before opening an issue or PR — exit 0 means it passes:

```
/usr/local/bin/python3 verify_zombie_pack.py zombies/<id>
```

To submit: open an issue or a PR with `zombies/<id>/`, `zombies/<id>.js` (copy `zombies/classic.js`)
and a `zombies/catalog.js` entry. The model license must allow redistribution (CC0, CC-BY, …).

## Shipping (one command)

`main` is what \`https://siege.dafili.cn/\` serves, so a change ships as: branch -> bump the
build stamp -> commit -> PR -> merge -> scp to the box -> byte-compare the public page.

\`\`\`
./ship.sh -m "fix(launch): collapse unselected mode rows until hover" -t launch-hover
\`\`\`

It branches as \`agent/nime-<topic>\`, opens the PR, merges it, then backs up the live files to
\`/var/backups/siege/<date>/\` (keeps the newest 3 date dirs — \`SHIP_ARCHIVE_KEEP\`, \`0\` disables the
backup entirely), uploads, re-reads the remote \`sha256\` and fetches every shipped file from the
public site three times to prove the bytes match. \`--no-deploy\` stops after the merge,
\`--dry-run\` prints the plan and touches nothing.

The upload list is the pages (\`index.html\`, \`admin.html\`, \`2d.html\`, \`single.html\`), the loose
assets (\`manifest.webmanifest\`, \`icon-192.png\`, \`icon-512.png\`, \`apple-touch-icon.png\`,
\`og-image.jpg\`), \`maps/*.js\`, \`shots/*\`, \`vendor/mqtt.js\` and \`zombies/**\`. Anything on the box
that is not on the list gets printed as \`清单外线上文件\` after the upload, so a file that only lives
on the server can no longer drift unnoticed.

## License

MIT, see `LICENSE` (upstream copyright AUAggy); `vendor/LICENSE` is the three.js license.
