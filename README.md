# 丧尸围城 / Undead Siege — co-op zombie survival FPS in one HTML file

A browser zombie-survival FPS built with three.js + WebGL. No build step: serve the repo directory as-is — `index.html` plus the `maps/`, `vendor/`, `zombies/`, `characters/` and `weapons/` folders next to it.
Up to 4-player online co-op plus deathmatch, with an in-game English / 中文 switch.

**3D build (丧尸围城): <https://siege.dafili.cn/>**

**2D endless build (丧尸围城 2D 版): <https://siege.dafili.cn/2d.html>**

A fork of [AUAggy/ashworth-station](https://github.com/AUAggy/ashworth-station) (MIT). The `main` branch of this repo is byte-for-byte what is deployed at `https://siege.dafili.cn/`
(`index.html`) and `https://siege.dafili.cn/2d.html` (`2d.html`).

> 中文文档见 [`README.zh-CN.md`](README.zh-CN.md).

## Differences from upstream

- Rebranded as 丧尸围城 / Undead Siege, with a start-screen launcher (pick mode -> map -> character) instead of the upstream menu
- Bilingual UI (English / 中文) with an in-game language switch; defaults from `navigator.language`
- Eight maps (Ashworth Station, Shipment, Backyard, Supermarket, Rooftop, Gas Station, Ashworth Clinic, Frozen Warehouse), each a `maps/<id>.js` module loaded on demand
- Three modes from the launcher: solo, up to 4-player online co-op (MQTT over WSS, see `config.net` in `live.json`) and deathmatch (host-authoritative FFA) with optional AI bots
- Plug-in zombie style packs (`zombies/`) and character packs (`characters/`), hashed into the multiplayer handshake
- First-person weapon models (`weapons/*.glb`) with a procedural fallback when a model is missing
- 2D endless build (`2d.html`), standalone single file, waves until you die
- Config panel `admin.html` that reads/writes `live.json`
- Mobile touch HUD with a "rotate to landscape" overlay
- Page build stamp `build YYYYMMDD-xxxxxxxx`

## Multi-agent development

This repo is used by several agents/developers in parallel: `main` = the live `/`, and every change goes through a branch + PR (never push to `main` directly). See `AGENTS.md` for the rules (minimum diff, branch naming, bumping the build stamp).

## Layout

| Path | Contents |
|---|---|
| `index.html` | The game itself — launcher, solo / co-op / deathmatch, all inline |
| `2d.html` | The 2D endless build (`丧尸围城 2D 版`), self-contained single file |
| `admin.html` | Config panel: logs in against `/api/auth`, reads and writes `live.json` |
| `live.json` | Runtime config: networking / balance / characters (the box writes it atomically; the repo copy is only the initial value) |
| `maps/` | `catalog.js` (8 entries: id / name / size / blurb) + one `maps/<id>.js` per map (data + scene builder), loaded on demand as classic scripts |
| `zombies/` | Zombie style catalog + per-style module (`<id>.js`) + external pack directories (`<id>/`) + the pack contract (`zombies/README.md`) |
| `characters/` | Character packs (`characters/soldier/`: `model.glb`, `character.json`, `thumb.png`, `LICENSE`, `CREDITS.md`), loaded on demand |
| `weapons/` | First-person weapon models (`pistol.glb`, `shotgun.glb`, `smg.glb`) |
| `vendor/` | three.js (`three.module.min.js`, `RoomEnvironment.js`, `jsm/` loaders and utils), `mqtt.js`, fallback models (`zombie.glb`, `survivor.glb`), three.js license |
| `tex/` | Source images the procedural canvas textures paint from |
| `shots/` | Map thumbnails for the launcher (`shots/<map-id>.jpg`) |
| `manifest.webmanifest`, `icon-192.png`, `icon-512.png`, `apple-touch-icon.png`, `og-image.jpg` | PWA manifest, home-screen icons, share card |
| `ship.sh` | Ship in one command: branch -> bump build stamp -> PR -> merge -> scp -> public byte-compare, with archive rotation |
| `tools/` | Map regression gate (`extract_maps.js` -> `map_audit.py`, driven by `mapcheck.sh`) plus `newmap.sh` to scaffold a new map; see `tools/README.md` |
| `.github/workflows/map-audit.yml` | CI: runs `./tools/mapcheck.sh --strict` on every push / PR |
| `verify_zombie_pack.py` | Gate for a zombie style pack |
| `AGENTS.md`, `AGENTS.zh-CN.md` | Conventions for parallel multi-agent development (EN / 中文) |
| `README.md`, `README.zh-CN.md` | These docs |
| `LICENSE`, `.gitignore` | MIT license, ignore rules |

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

`main` is what `https://siege.dafili.cn/` serves, so a change ships as: branch -> bump the
build stamp -> commit -> PR -> merge -> scp to the box -> byte-compare the public page.

```
./ship.sh -m "fix(launch): collapse unselected mode rows until hover" -t launch-hover
```

It branches as `agent/nime-<topic>`, opens the PR, merges it, then backs up the live files to
`$SHIP_ARCHIVE/<date>/` (`SHIP_ARCHIVE_KEEP` keeps the newest 3 date dirs, `0` disables the backup
entirely, and inside each day only the last 3 snapshot batches survive), uploads, re-reads the
remote `sha256` and fetches every shipped file from the public site three times to prove the bytes
match. `--no-deploy` stops after the merge, `--dry-run` prints the plan and touches nothing.

Deploy targets are not hardcoded: export `SHIP_REMOTE` (an ssh alias or `user@host`),
`SHIP_REMOTE_DIR` (site root on the box) and `SHIP_ARCHIVE` (backup root) before deploying, plus
`SHIP_PRUNE_TOOL` (absolute path of the on-box daily snapshot rotation script) if you use one.

The upload list is the pages (`index.html`, `admin.html`, `2d.html`), the loose
assets (`manifest.webmanifest`, `icon-192.png`, `icon-512.png`, `apple-touch-icon.png`,
`og-image.jpg`), `maps/*.js`, `shots/*`, `vendor/mqtt.js`, `zombies/**`, `characters/**` and
`weapons/**`. Anything on the box that is not on the list gets printed as `清单外线上文件` after the
upload, so a file that only lives on the server can no longer drift unnoticed.

## License

MIT, see `LICENSE` (upstream copyright AUAggy); `vendor/LICENSE` is the three.js license.
