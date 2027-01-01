/* maps/ashworth-ruin.js — Ashworth Ruin / 阿什沃斯废弃据点
 * 数据层（阶段 1 定稿，冻结）：32×28 m 单栋破败据点，南侧大厅守点，双闭合环线。
 * 阶段 2：build(ctx) — canvas 程序化贴图/结构/灯光/FX/Sculta 加载；
 * hitTargets 由 buildObstacleHits() 对 obstacles 中 h>=0.9 逐条 1:1 生成（唯一 addHit 调用点）。
 * DATA 的 env/play/visual 冻结后不再改动（visual 保持 {}，mapSha 不变）。
 */
(function () {
  "use strict";
  var M = (window.__MAP_MODULES__ = window.__MAP_MODULES__ || {});
  var DATA = {
    version: 1,
    id: "ashworth-ruin",
    name: "Ashworth Ruin",
    env: {
      background: "#0a0e14",
      fog: { color: "#0d1218", density: 0.02 },
      ambient: { color: "#3a4148", intensity: 0.7 },
      hemi: { sky: "#5a6472", ground: "#15181c", intensity: 0.55 }
    },
    play: {
      playerBounds: { minX: -16, maxX: 16, minZ: -14, maxZ: 14 },
      enemyBounds: { minX: -16, maxX: 16, minZ: -14, maxZ: 14 },
      playerSpawn: { x: 0, y: 0, z: 10.4 },
      spawnZones: [
        { name: "nw-back-alley", rect: { minX: -14.5, maxX: -11.5, minZ: -12.6, maxZ: -10.2 }, weight: 2 },
        { name: "north-gap", rect: { minX: -1.5, maxX: 1.5, minZ: -12.8, maxZ: -10.6 }, weight: 2 },
        { name: "ne-woodpile", rect: { minX: 11.5, maxX: 14.5, minZ: -12.6, maxZ: -10.2 }, weight: 1 },
        { name: "east-corridor", rect: { minX: 14.0, maxX: 15.5, minZ: -4.0, maxZ: -2.0 }, weight: 1 },
        { name: "west-corridor", rect: { minX: -15.5, maxX: -14.0, minZ: -4.0, maxZ: -2.0 }, weight: 1 }
      ],
      obstacles: [
        /* —— 地块边界围墙（南墙封闭） —— */
        { type: "box", kind: "perimeter-wall-south", minX: -16, maxX: 16, minZ: 13.5, maxZ: 14, y0: 0, h: 3.2 },
        { type: "box", kind: "perimeter-wall-west", minX: -16, maxX: -15.5, minZ: -13.5, maxZ: 13.5, y0: 0, h: 3.2 },
        { type: "box", kind: "perimeter-wall-east", minX: 15.5, maxX: 16, minZ: -13.5, maxZ: 13.5, y0: 0, h: 3.2 },
        { type: "box", kind: "perimeter-wall-north", minX: -16, maxX: 16, minZ: -14, maxZ: -13.5, y0: 0, h: 3.2 },
        /* —— 建筑外墙（西/东侧留 2.0m 门洞 z 2.0–4.0；北墙缺口 x -1.2–1.2） —— */
        { type: "box", kind: "bw-west-s", minX: -13.4, maxX: -13.0, minZ: 4.0, maxZ: 13.5, y0: 0, h: 3.0 },
        { type: "box", kind: "bw-west-n", minX: -13.4, maxX: -13.0, minZ: -10.4, maxZ: 2.0, y0: 0, h: 3.0 },
        { type: "box", kind: "bw-east-s", minX: 13.0, maxX: 13.4, minZ: 4.0, maxZ: 13.5, y0: 0, h: 3.0 },
        { type: "box", kind: "bw-east-n", minX: 13.0, maxX: 13.4, minZ: -10.4, maxZ: 2.0, y0: 0, h: 3.0 },
        { type: "box", kind: "bw-north-l", minX: -13.0, maxX: -1.2, minZ: -10.4, maxZ: -10.0, y0: 0, h: 3.0 },
        { type: "box", kind: "bw-north-r", minX: 1.2, maxX: 13.0, minZ: -10.4, maxZ: -10.0, y0: 0, h: 3.0 },
        /* —— 室内隔墙：大厅北墙（西门 x -10.5–-8.5 / 中门 x -1.6–1.6 / 东门 x 8.5–10.5） —— */
        { type: "box", kind: "hall-north-a", minX: -13.0, maxX: -10.5, minZ: 6.1, maxZ: 6.5, y0: 0, h: 3.0 },
        { type: "box", kind: "hall-north-b", minX: -8.5, maxX: -1.6, minZ: 6.1, maxZ: 6.5, y0: 0, h: 3.0 },
        { type: "box", kind: "hall-north-c", minX: 1.6, maxX: 8.5, minZ: 6.1, maxZ: 6.5, y0: 0, h: 3.0 },
        { type: "box", kind: "hall-north-d", minX: 10.75, maxX: 13.0, minZ: 6.1, maxZ: 6.5, y0: 0, h: 3.0 },
        /* —— 后室南墙（门洞 x -3.4–-1.4） —— */
        { type: "box", kind: "back-south-l", minX: -13.0, maxX: -3.4, minZ: -4.9, maxZ: -4.5, y0: 0, h: 3.0 },
        { type: "box", kind: "back-south-r", minX: -1.4, maxX: 13.0, minZ: -4.9, maxZ: -4.5, y0: 0, h: 3.0 },
        /* —— 中廊隔断（门洞 z -0.5–1.5）与墙体隔断（原二楼摊平） —— */
        { type: "box", kind: "part-west-n", minX: -6.9, maxX: -6.5, minZ: 1.5, maxZ: 6.1, y0: 0, h: 3.0 },
        { type: "box", kind: "part-west-s", minX: -6.9, maxX: -6.5, minZ: -4.5, maxZ: -0.5, y0: 0, h: 3.0 },
        { type: "box", kind: "part-east-n", minX: 6.5, maxX: 6.9, minZ: 1.5, maxZ: 6.1, y0: 0, h: 3.0 },
        { type: "box", kind: "part-east-s", minX: 6.5, maxX: 6.9, minZ: -4.5, maxZ: -0.5, y0: 0, h: 3.0 },
        { type: "box", kind: "baffle-north", minX: -3.4, maxX: -3.0, minZ: 2.4, maxZ: 4.6, y0: 0, h: 1.9 },
        { type: "box", kind: "baffle-south", minX: 3.0, maxX: 3.4, minZ: -3.0, maxZ: 0.0, y0: 0, h: 1.9 },
        /* —— 承重柱 —— */
        { type: "box", kind: "pillar-hall-w", minX: -7.4, maxX: -6.6, minZ: 8.6, maxZ: 9.4, y0: 0, h: 3.4 },
        { type: "box", kind: "pillar-hall-e", minX: 6.6, maxX: 7.4, minZ: 8.6, maxZ: 9.4, y0: 0, h: 3.4 },
        { type: "box", kind: "pillar-back", minX: -0.4, maxX: 0.4, minZ: -7.4, maxZ: -6.6, y0: 0, h: 3.4 },
        /* —— 南侧大厅（中央守点掩体） —— */
        { type: "box", kind: "sofa-broken", minX: -3.4, maxX: -1.6, minZ: 8.6, maxZ: 9.5, y0: 0, h: 1.15 },
        { type: "box", kind: "table-old", minX: 1.6, maxX: 3.6, minZ: 8.4, maxZ: 9.4, y0: 0, h: 1.0 },
        { type: "box", kind: "sofa-side", minX: 3.4, maxX: 5.4, minZ: 11.0, maxZ: 11.9, y0: 0, h: 1.2 },
        { type: "box", kind: "crate-ammo-hall", minX: -5.2, maxX: -4.2, minZ: 11.2, maxZ: 12.0, y0: 0, h: 0.95 },
        { type: "box", kind: "locker-hall", minX: -11.5, maxX: -10.5, minZ: 11.0, maxZ: 12.0, y0: 0, h: 1.9 },
        { type: "box", kind: "step-steps", minX: 9.2, maxX: 11.4, minZ: 8.6, maxZ: 9.4, y0: 0, h: 0.5 },
        /* —— 西侧储藏室 —— */
        { type: "box", kind: "shelf-west-a", minX: -12.7, maxX: -11.7, minZ: 4.6, maxZ: 6.0, y0: 0, h: 2.4 },
        { type: "box", kind: "shelf-west-b", minX: -12.7, maxX: -11.7, minZ: -0.2, maxZ: 1.1, y0: 0, h: 1.4 },
        { type: "box", kind: "crate-west-a", minX: -9.4, maxX: -8.4, minZ: -3.0, maxZ: -2.0, y0: 0, h: 1.05 },
        { type: "box", kind: "cabinet-west", minX: -9.4, maxX: -8.6, minZ: -1.9, maxZ: -1.1, y0: 0, h: 1.2 },
        { type: "box", kind: "crate-west-b", minX: -12.9, maxX: -11.9, minZ: -3.8, maxZ: -3.0, y0: 0, h: 1.0 },
        /* —— 东侧军械/工作室（Sculta 三件：field-bench=战地工作台, ammo-crate=弹药箱堆, ruin-locker=旧铁柜） —— */
        { type: "box", kind: "field-bench", minX: 10.9, maxX: 12.7, minZ: 5.3, maxZ: 6.0, y0: 0, h: 0.9 },
        { type: "box", kind: "ammo-crate", minX: 11.6, maxX: 12.8, minZ: 4.4, maxZ: 5.1, y0: 0, h: 0.9 },
        { type: "box", kind: "ruin-locker", minX: 11.6, maxX: 12.6, minZ: 0.4, maxZ: 1.0, y0: 0, h: 1.9 },
        { type: "box", kind: "crate-east", minX: 8.4, maxX: 9.4, minZ: -2.0, maxZ: -1.2, y0: 0, h: 1.0 },
        { type: "box", kind: "cart-east", minX: 11.8, maxX: 12.8, minZ: -3.9, maxZ: -2.9, y0: 0, h: 1.1 },
        { type: "box", kind: "low-cab-east", minX: 7.1, maxX: 8.3, minZ: 1.8, maxZ: 2.6, y0: 0, h: 0.9 },
        /* —— 北侧后室/废墟 —— */
        { type: "box", kind: "collapse-wall", minX: -9.4, maxX: -7.0, minZ: -7.8, maxZ: -7.2, y0: 0, h: 2.2 },
        { type: "box", kind: "beam-stack", minX: 4.0, maxX: 6.0, minZ: -8.5, maxZ: -7.5, y0: 0, h: 1.9 },
        { type: "box", kind: "rubble-back-a", minX: -4.6, maxX: -3.6, minZ: -9.4, maxZ: -8.6, y0: 0, h: 1.15 },
        { type: "box", kind: "rubble-back-b", minX: 0.8, maxX: 1.8, minZ: -7.3, maxZ: -6.5, y0: 0, h: 1.1 },
        { type: "box", kind: "step-slab", minX: -12.9, maxX: -10.9, minZ: -9.6, maxZ: -8.8, y0: 0, h: 0.4 },
        /* —— 中廊散落 —— */
        { type: "box", kind: "debris-corr", minX: -6.0, maxX: -5.2, minZ: 3.6, maxZ: 4.4, y0: 0, h: 1.0 }
      ]
    },
    visual: {}
  };

  /* ===== Ashworth Ruin — shared state & canvas helpers ===== */
  var THREE, MAP, world, fixtures, SM_FX, TAU, rand, cvs, mkTex, addNormal, chamferBox, addHit;
  var MP = Math.PI, MF = Math.floor, MX = Math.max, MN = Math.min, MS = Math.sin, MC = Math.cos, MR = Math.random, MA = Math.atan2, MQ = Math.sqrt, MB = Math.abs, MO = Math.round;
  var T = {}, MT = {}, X = {};
  var U = { t: 0, frozen: null, tick: null, flick: [], beams: [], papers: [], dust: null, dummyDust: null, props: [], propRoots: [] };
  var _q, _p, _e, _v;
  var OBS = [];

  function grain(c, amt) {
    var x = c.getContext('2d'), id = x.getImageData(0, 0, c.width, c.height), d = id.data, i, n;
    for (i = 0; i < d.length; i += 4) { n = (MR() - 0.5) * amt; d[i] += n; d[i + 1] += n; d[i + 2] += n; }
    x.putImageData(id, 0, 0);
  }
  function blob(x, cx, cy, r, col, a, seed) {
    x.save(); x.globalAlpha = a; x.fillStyle = col; x.beginPath();
    var n = 9, i, ang, rr, px, py;
    for (i = 0; i <= n; i++) {
      ang = i / n * TAU; rr = r * (0.68 + 0.32 * MS(i * 2.3 + (seed || 0) * 1.7));
      px = cx + MC(ang) * rr; py = cy + MS(ang) * rr;
      if (i === 0) x.moveTo(px, py); else x.lineTo(px, py);
    }
    x.closePath(); x.fill(); x.restore();
  }
  function drip(x, px, y0, len, w, col, a) {
    var g = x.createLinearGradient(0, y0, 0, y0 + len);
    g.addColorStop(0, 'rgba(' + col + ',' + a + ')');
    g.addColorStop(1, 'rgba(' + col + ',0)');
    x.fillStyle = g; x.fillRect(px, y0, w, len);
  }
  function crack(x, px, py, len, col, lw) {
    var seg = 7, i, a = rand(0, TAU);
    x.strokeStyle = col; x.lineWidth = lw; x.beginPath(); x.moveTo(px, py);
    for (i = 0; i < seg; i++) {
      a += rand(-0.9, 0.9); px += MC(a) * len / seg; py += MS(a) * len / seg; x.lineTo(px, py);
      if (MR() < 0.3) { var bx = px, by = py, ba = a + rand(1.2, 2.2); x.lineTo(bx + MC(ba) * len * 0.2, by + MS(ba) * len * 0.2); x.moveTo(px, py); }
    }
    x.stroke();
  }
  function specks(x, w, h, n, lo, hi, a) {
    var i, g;
    for (i = 0; i < n; i++) {
      g = MF(rand(lo, hi));
      x.fillStyle = 'rgba(' + g + ',' + g + ',' + (g - 4) + ',' + rand(a * 0.5, a) + ')';
      x.fillRect(rand(0, w), rand(0, h), rand(1, 2.4), rand(1, 2.4));
    }
  }
  function texRadial(stops) {
    var c = cvs(128, 128), x = c.getContext('2d'), gr = x.createRadialGradient(64, 64, 2, 64, 64, 62), i;
    for (i = 0; i < stops.length; i++) gr.addColorStop(stops[i][0], stops[i][1]);
    x.fillStyle = gr; x.fillRect(0, 0, 128, 128);
    return c;
  }
  function rndTex(base, rx, ry) { var t = base.clone(); t.repeat.set(rx, ry); t.needsUpdate = true; return t; }
  function std(o) { return new THREE.MeshStandardMaterial(o); }
  function bas(o) { return new THREE.MeshBasicMaterial(o); }
  function nrm(m, s) { return addNormal(m, s === undefined ? 0.3 : s); }

  /* ===== Ashworth Ruin — canvas textures (all procedural) ===== */

  function texSky() {
    var w = 1024, h = 256, c = cvs(w, h), x = c.getContext('2d'), i;
    var g = x.createLinearGradient(0, 0, 0, h);
    g.addColorStop(0, '#050a12'); g.addColorStop(0.45, '#0b1522'); g.addColorStop(0.75, '#15243a'); g.addColorStop(1, '#1d2f45');
    x.fillStyle = g; x.fillRect(0, 0, w, h);
    for (i = 0; i < 300; i++) {
      x.fillStyle = 'rgba(200,218,244,' + rand(0.16, 0.78) + ')';
      x.fillRect(rand(0, w), rand(0, h * 0.6), rand(0.8, 1.8), rand(0.8, 1.8));
    }
    // waning moon high over the south sky (visible through the collapsed roof)
    var mg = x.createRadialGradient(540, 66, 4, 540, 66, 96);
    mg.addColorStop(0, 'rgba(216,230,252,0.6)'); mg.addColorStop(0.3, 'rgba(150,178,214,0.22)'); mg.addColorStop(1, 'rgba(90,120,160,0)');
    x.fillStyle = mg; x.fillRect(400, 0, 300, 220);
    x.fillStyle = '#dae7fa'; x.beginPath(); x.arc(540, 66, 19, 0, TAU); x.fill();
    x.fillStyle = 'rgba(158,178,204,0.38)'; x.beginPath(); x.arc(536, 61, 5.4, 0, TAU); x.fill();
    x.beginPath(); x.arc(547, 73, 3.6, 0, TAU); x.fill();
    for (i = 0; i < 44; i++) {
      var cx = rand(0, w), cy = rand(36, h * 0.8), cw = rand(60, 240), ch = rand(8, 26);
      x.save(); x.globalAlpha = rand(0.08, 0.26); x.fillStyle = MR() < 0.55 ? '#182a3c' : '#283d54';
      x.beginPath(); x.ellipse(cx, cy, cw, ch, 0, 0, TAU); x.fill(); x.restore();
    }
    var gr = x.createLinearGradient(0, h * 0.66, 0, h);
    gr.addColorStop(0, 'rgba(28,44,62,0)'); gr.addColorStop(1, 'rgba(42,62,84,0.5)');
    x.fillStyle = gr; x.fillRect(0, h * 0.66, w, h * 0.34);
    grain(c, 6); return c;
  }

  function texDirt() {
    var w = 512, h = 512, c = cvs(w, h), x = c.getContext('2d'), i;
    x.fillStyle = '#33302a'; x.fillRect(0, 0, w, h);
    for (i = 0; i < 120; i++) blob(x, rand(0, w), rand(0, h), rand(14, 70), MR() < 0.5 ? '#3d3a32' : '#29261f', rand(0.08, 0.2), i);
    for (i = 0; i < 20; i++) blob(x, rand(0, w), rand(0, h), rand(18, 60), '#4a463c', rand(0.06, 0.16), 300 + i);
    // scattered rubble speckle + weeds
    for (i = 0; i < 2000; i++) {
      var g = MF(rand(38, 92));
      x.fillStyle = 'rgba(' + g + ',' + (g - 4) + ',' + (g - 12) + ',' + rand(0.12, 0.3) + ')';
      x.fillRect(rand(0, w), rand(0, h), rand(1, 3), rand(1, 3));
    }
    x.strokeStyle = 'rgba(58,72,44,0.32)'; x.lineWidth = 1.4;
    for (i = 0; i < 70; i++) {
      var wx = rand(0, w), wy = rand(0, h), wl = rand(6, 16);
      x.beginPath(); x.moveTo(wx, wy); x.lineTo(wx + rand(-4, 4), wy - wl); x.stroke();
    }
    specks(x, w, h, 2400, 40, 110, 0.26); grain(c, 14); return c;
  }

  function texSlab() {
    var w = 512, h = 512, c = cvs(w, h), x = c.getContext('2d'), i;
    x.fillStyle = '#565d61'; x.fillRect(0, 0, w, h);
    for (i = 0; i < 100; i++) blob(x, rand(0, w), rand(0, h), rand(14, 80), MR() < 0.5 ? '#666e72' : '#474e52', rand(0.06, 0.17), i);
    // saw-cut joints
    x.strokeStyle = 'rgba(28,33,37,0.55)'; x.lineWidth = 3;
    x.beginPath(); x.moveTo(0, 256); x.lineTo(w, 256); x.moveTo(256, 0); x.lineTo(256, h); x.stroke();
    x.strokeStyle = 'rgba(150,160,164,0.13)'; x.lineWidth = 1;
    x.beginPath(); x.moveTo(0, 259); x.lineTo(w, 259); x.moveTo(259, 0); x.lineTo(259, h); x.stroke();
    // grime, stains, cracks, fallen plaster patches
    for (i = 0; i < 18; i++) blob(x, rand(30, w - 30), rand(30, h - 30), rand(14, 52), '#14181b', rand(0.1, 0.26), i * 3);
    for (i = 0; i < 12; i++) blob(x, rand(0, w), rand(0, h), rand(20, 60), '#8a9094', rand(0.08, 0.2), 500 + i);
    for (i = 0; i < 16; i++) crack(x, rand(0, w), rand(0, h), rand(40, 150), 'rgba(16,20,24,0.6)', rand(1, 2.4));
    specks(x, w, h, 2600, 50, 130, 0.28); grain(c, 12); return c;
  }

  function texBrick() {
    var w = 512, h = 512, c = cvs(w, h), x = c.getContext('2d'), i, r;
    x.fillStyle = '#3b3230'; x.fillRect(0, 0, w, h);
    var bh = 26, bw = 64, gap = 5;
    for (var row = 0; row * (bh + gap) < h; row++) {
      var off = (row % 2) * (bw / 2);
      for (var col = -1; col * (bw + gap) < w + bw; col++) {
        var bx = col * (bw + gap) + off, by = row * (bh + gap);
        r = rand(0.75, 1);
        x.fillStyle = 'rgb(' + MF(96 * r + 22) + ',' + MF(56 * r + 16) + ',' + MF(46 * r + 12) + ')';
        x.fillRect(bx, by, bw, bh);
        if (MR() < 0.16) { x.fillStyle = 'rgba(40,36,34,0.85)'; x.fillRect(bx + rand(2, 20), by + rand(2, 8), rand(10, 30), rand(6, bh - 4)); } // spalled brick
        if (MR() < 0.1) { x.fillStyle = 'rgba(122,124,118,0.5)'; x.fillRect(bx, by, bw, bh); } // pale repaired patch
      }
    }
    // mortar grime + water streaks + soot above old lamp spots
    for (i = 0; i < 26; i++) drip(x, rand(0, w), rand(0, h * 0.4), rand(50, 190), rand(3, 11), '22,24,22', rand(0.1, 0.26));
    for (i = 0; i < 10; i++) blob(x, rand(0, w), rand(0, h * 0.5), rand(24, 60), '#181a18', rand(0.14, 0.3), 700 + i);
    for (i = 0; i < 14; i++) blob(x, rand(0, w), rand(0, h), rand(18, 52), '#5b6a52', rand(0.05, 0.14), 900 + i); // moss
    specks(x, w, h, 1800, 40, 110, 0.22); grain(c, 14); return c;
  }

  function texPlaster() {
    var w = 512, h = 512, c = cvs(w, h), x = c.getContext('2d'), i;
    x.fillStyle = '#8d8b80'; x.fillRect(0, 0, w, h);
    for (i = 0; i < 90; i++) blob(x, rand(0, w), rand(0, h), rand(16, 90), MR() < 0.5 ? '#9a988c' : '#7b796e', rand(0.07, 0.18), i);
    // large plaster peel exposing brick beneath
    for (i = 0; i < 9; i++) {
      var px = rand(10, w - 130), py = rand(10, h - 120), pw = rand(60, 150), ph = rand(50, 120);
      x.save(); x.globalAlpha = 0.92; x.fillStyle = '#4a3e38'; x.beginPath();
      x.moveTo(px, py); x.lineTo(px + pw * rand(0.5, 1), py + rand(-14, 14)); x.lineTo(px + pw, py + ph * rand(0.6, 1)); x.lineTo(px + pw * rand(0.3, 0.8), py + ph); x.closePath(); x.fill(); x.restore();
      x.strokeStyle = 'rgba(30,26,24,0.5)'; x.lineWidth = 2.4; x.beginPath(); x.moveTo(px, py); x.lineTo(px + pw * 0.6, py + ph * 0.4); x.stroke();
    }
    for (i = 0; i < 22; i++) drip(x, rand(0, w), rand(0, h * 0.4), rand(40, 170), rand(3, 10), '46,42,38', rand(0.08, 0.22));
    for (i = 0; i < 14; i++) crack(x, rand(0, w), rand(0, h), rand(40, 160), 'rgba(40,36,32,0.55)', rand(1, 2.2));
    specks(x, w, h, 2200, 90, 170, 0.24); grain(c, 12); return c;
  }

  function texWood() {
    var w = 512, h = 512, c = cvs(w, h), x = c.getContext('2d'), i;
    x.fillStyle = '#5f4a34'; x.fillRect(0, 0, w, h);
    for (var p = 0; p < 8; p++) {
      var py = p * 64, r = rand(0.8, 1.1);
      x.fillStyle = 'rgb(' + MF(96 * r) + ',' + MF(72 * r) + ',' + MF(48 * r) + ')';
      x.fillRect(0, py + 2, w, 60);
      for (i = 0; i < 30; i++) {
        x.strokeStyle = 'rgba(' + MF(52 * r) + ',' + MF(38 * r) + ',' + MF(24 * r) + ',' + rand(0.16, 0.4) + ')';
        x.lineWidth = rand(0.8, 2); x.beginPath();
        var gy = py + rand(6, 58); x.moveTo(0, gy); x.bezierCurveTo(w * 0.3, gy + rand(-5, 5), w * 0.7, gy + rand(-5, 5), w, gy + rand(-4, 4)); x.stroke();
      }
      // knots + saw cuts + board gaps
      if (MR() < 0.7) { x.fillStyle = 'rgba(40,28,16,0.8)'; x.beginPath(); x.ellipse(rand(40, w - 40), py + 32, rand(3, 6), rand(2, 4), rand(0, TAU), 0, TAU); x.fill(); }
      x.fillStyle = 'rgba(20,14,8,0.85)'; x.fillRect(0, py + 60, w, 4);
    }
    for (i = 0; i < 12; i++) drip(x, rand(0, w), rand(0, h * 0.4), rand(40, 140), rand(3, 9), '24,18,10', rand(0.1, 0.24));
    specks(x, w, h, 1600, 40, 120, 0.2); grain(c, 12); return c;
  }

  function texCorr() {
    var w = 512, h = 512, c = cvs(w, h), x = c.getContext('2d'), i;
    x.fillStyle = '#4e565c'; x.fillRect(0, 0, w, h);
    for (var px = 0; px < w; px += 32) {
      var g = x.createLinearGradient(px, 0, px + 32, 0);
      g.addColorStop(0, 'rgba(30,36,40,0.75)'); g.addColorStop(0.4, 'rgba(130,142,148,0.4)'); g.addColorStop(1, 'rgba(38,44,48,0.75)');
      x.fillStyle = g; x.fillRect(px, 0, 32, h);
    }
    // rust blooms + streaks
    for (i = 0; i < 26; i++) blob(x, rand(0, w), rand(0, h), rand(14, 60), MR() < 0.6 ? '#6e4526' : '#54371e', rand(0.14, 0.34), 500 + i);
    for (i = 0; i < 20; i++) drip(x, rand(0, w), rand(0, h * 0.4), rand(50, 200), rand(3, 10), '88,56,28', rand(0.12, 0.3));
    for (i = 0; i < 300; i++) { x.fillStyle = 'rgba(20,24,26,' + rand(0.06, 0.2) + ')'; x.fillRect(rand(0, w), rand(0, h), rand(1, 2.6), rand(1, 2.6)); }
    grain(c, 12); return c;
  }

  function texGlassBroken() {
    var w = 256, h = 256, c = cvs(w, h), x = c.getContext('2d'), i;
    x.clearRect(0, 0, w, h);
    x.fillStyle = 'rgba(150,185,210,0.2)'; x.fillRect(0, 0, w, h);
    // shattered shards left in frame
    x.fillStyle = 'rgba(170,200,224,0.5)';
    for (i = 0; i < 16; i++) {
      var sx = rand(0, w - 40), sy = rand(0, h - 40);
      x.beginPath(); x.moveTo(sx, sy); x.lineTo(sx + rand(14, 44), sy + rand(-10, 18)); x.lineTo(sx + rand(6, 30), sy + rand(16, 40)); x.closePath(); x.fill();
    }
    // grime film + dust
    for (i = 0; i < 30; i++) blob(x, rand(0, w), rand(0, h), rand(10, 40), '#3a4148', rand(0.1, 0.3), i);
    grain(c, 10); return c;
  }

  function texHazard() {
    var w = 256, h = 64, c = cvs(w, h), x = c.getContext('2d');
    x.fillStyle = '#8a7a20'; x.fillRect(0, 0, w, h);
    x.fillStyle = '#24261e';
    for (var px = -64; px < w + 64; px += 64) {
      x.beginPath(); x.moveTo(px, h); x.lineTo(px + 32, 0); x.lineTo(px + 64, 0); x.lineTo(px + 32, h); x.closePath(); x.fill();
    }
    for (var i = 0; i < 26; i++) blob(x, rand(0, w), rand(0, h), rand(6, 22), '#4c412a', rand(0.14, 0.3), i);
    grain(c, 10); return c;
  }

  function texPaper() {
    var w = 64, h = 64, c = cvs(w, h), x = c.getContext('2d');
    x.fillStyle = '#cfc6ae'; x.fillRect(0, 0, w, h);
    for (var i = 0; i < 10; i++) { x.strokeStyle = 'rgba(90,84,66,0.5)'; x.lineWidth = 1; x.beginPath(); x.moveTo(rand(6, 20), rand(0, h)); x.lineTo(rand(40, 58), rand(0, h)); x.stroke(); }
    x.strokeStyle = 'rgba(120,110,88,0.7)'; x.strokeRect(0.5, 0.5, w - 1, h - 1);
    grain(c, 8); return c;
  }

  function texSign(title, sub, opt) {
    opt = opt || {};
    var w = 1024, h = 256, c = cvs(w, h), x = c.getContext('2d'), i;
    x.fillStyle = opt.bg || '#2b3028'; x.fillRect(0, 0, w, h);
    for (i = 0; i < 40; i++) blob(x, rand(0, w), rand(0, h), rand(20, 90), MR() < 0.5 ? '#353d31' : '#20251e', rand(0.12, 0.3), i);
    x.strokeStyle = 'rgba(196,168,88,0.72)'; x.lineWidth = 8; x.strokeRect(14, 14, w - 28, h - 28);
    x.fillStyle = 'rgba(226,220,198,0.92)'; x.textAlign = 'center'; x.textBaseline = 'middle';
    var tf = 92; x.font = 'bold ' + tf + 'px Arial, sans-serif';
    while (tf > 30 && x.measureText(title).width > w - 110) { tf -= 4; x.font = 'bold ' + tf + 'px Arial, sans-serif'; }
    x.fillText(title, w / 2, 100);
    var sf = 44; x.font = 'bold ' + sf + 'px "Microsoft YaHei", Arial, sans-serif';
    while (sf > 20 && x.measureText(sub).width > w - 90) { sf -= 2; x.font = 'bold ' + sf + 'px "Microsoft YaHei", Arial, sans-serif'; }
    x.fillStyle = 'rgba(206,176,92,0.92)'; x.fillText(sub, w / 2, 190);
    for (i = 0; i < 16; i++) drip(x, rand(20, w - 20), rand(0, h * 0.4), rand(30, 120), rand(3, 10), '24,26,22', rand(0.1, 0.28));
    for (i = 0; i < 8; i++) blob(x, rand(0, w), rand(h * 0.6, h), rand(14, 50), '#54422c', rand(0.12, 0.3), 500 + i);
    grain(c, 10); return c;
  }

  function texWallMark(text, sub) {
    var w = 1024, h = 256, c = cvs(w, h), x = c.getContext('2d'), i;
    x.clearRect(0, 0, w, h);
    x.fillStyle = 'rgba(204,178,88,0.85)'; x.textAlign = 'center'; x.textBaseline = 'middle';
    x.font = 'bold 96px Arial, sans-serif'; x.fillText(text, w / 2, 90);
    x.font = 'bold 56px "Microsoft YaHei", Arial, sans-serif'; x.fillText(sub, w / 2, 190);
    x.globalCompositeOperation = 'destination-out';
    for (i = 0; i < 110; i++) blob(x, rand(0, w), rand(0, h), rand(4, 20), '#000', rand(0.3, 0.9), i);
    x.globalCompositeOperation = 'source-over';
    return c;
  }

  function buildTextures() {
    T.dirt = mkTex(texDirt(), 1, 1);
    T.slab = mkTex(texSlab(), 1, 1);
    T.brick = mkTex(texBrick(), 1, 1);
    T.plaster = mkTex(texPlaster(), 1, 1);
    T.wood = mkTex(texWood(), 1, 1);
    T.corr = mkTex(texCorr(), 1, 1);
    T.glass = mkTex(texGlassBroken(), 1, 1);
    T.hazard = mkTex(texHazard(), 1, 1);
    T.paper = mkTex(texPaper(), 1, 1);
    T.signMain = mkTex(texSign('ASHWORTH 935 OUTPOST', '阿什沃斯废弃据点'), 1, 1);
    T.markWest = mkTex(texWallMark('WEST STORE', '西储藏室 · 仓管'), 1, 1);
    T.markEast = mkTex(texWallMark('ARMORY BENCH', '军械工作室 · 09'), 1, 1);
    T.markBack = mkTex(texWallMark('BACK HALL', '后室 · 严禁入内'), 1, 1);
    T.sky = mkTex(texSky(), 1, 1);
    T.glow = mkTex(texRadial([[0, 'rgba(255,255,255,0.96)'], [0.32, 'rgba(255,255,255,0.34)'], [1, 'rgba(255,255,255,0)']]), 1, 1);
    T.oil = mkTex(texRadial([[0, 'rgba(7,8,9,0.82)'], [0.52, 'rgba(14,14,13,0.4)'], [1, 'rgba(18,18,18,0)']]), 1, 1);
    T.moonbeam = mkTex(texRadial([[0, 'rgba(196,216,246,0.55)'], [0.55, 'rgba(150,178,214,0.2)'], [1, 'rgba(90,120,160,0)']]), 1, 1);
  }

  /* ===== materials (shared, keeps draw calls low) ===== */

  function buildMaterials() {
    MT.dirt = nrm(std({ map: rndTex(T.dirt, 9, 8), color: 0xa39c8c, roughness: 0.94, metalness: 0.02 }), 0.32);
    MT.slab = nrm(std({ map: rndTex(T.slab, 6.4, 5.8), color: 0x9aa2a6, roughness: 0.84, metalness: 0.05 }), 0.4);
    MT.slabIn = nrm(std({ map: rndTex(T.slab, 4.2, 3.4), color: 0x8f979b, roughness: 0.86, metalness: 0.05 }), 0.36);
    MT.brick = nrm(std({ map: rndTex(T.brick, 3.6, 1.5), color: 0xb08a7a, roughness: 0.88, metalness: 0.05 }), 0.42);
    MT.brickWall = nrm(std({ map: rndTex(T.brick, 8.4, 1.2), color: 0xa58474, roughness: 0.9, metalness: 0.04 }), 0.4);
    MT.plaster = nrm(std({ map: rndTex(T.plaster, 2.4, 1.4), color: 0xa8a59a, roughness: 0.88, metalness: 0.04 }), 0.36);
    MT.plasterIn = nrm(std({ map: rndTex(T.plaster, 3.0, 1.3), color: 0x9b9a8f, roughness: 0.9, metalness: 0.04 }), 0.34);
    MT.wood = nrm(std({ map: rndTex(T.wood, 1.6, 1.4), color: 0xb59a72, roughness: 0.86, metalness: 0.03 }), 0.34);
    MT.corr = nrm(std({ map: rndTex(T.corr, 2.6, 1.3), color: 0x9aa6ac, roughness: 0.66, metalness: 0.4 }), 0.34);
    MT.glass = std({ map: T.glass, color: 0x9fc4d8, roughness: 0.3, metalness: 0.2, transparent: true, opacity: 0.55, side: THREE.DoubleSide });
    MT.hazard = nrm(std({ map: T.hazard, color: 0xd8cba2, roughness: 0.74, metalness: 0.08 }), 0.25);
    MT.signMain = std({ map: T.signMain, color: 0xd8d8d8, roughness: 0.72, metalness: 0.08, emissive: 0x232a24, emissiveMap: T.signMain, emissiveIntensity: 0.22 });
    MT.markWest = bas({ map: T.markWest, transparent: true, opacity: 0.8, depthWrite: false, polygonOffset: true, polygonOffsetFactor: -1 });
    MT.markEast = bas({ map: T.markEast, transparent: true, opacity: 0.8, depthWrite: false, polygonOffset: true, polygonOffsetFactor: -1 });
    MT.markBack = bas({ map: T.markBack, transparent: true, opacity: 0.8, depthWrite: false, polygonOffset: true, polygonOffsetFactor: -1 });
    MT.oil = bas({ map: T.oil, transparent: true, opacity: 0.84, depthWrite: false });
    MT.beam = bas({ map: T.moonbeam, transparent: true, opacity: 0.16, depthWrite: false, blending: THREE.AdditiveBlending, side: THREE.DoubleSide, fog: false });
    MT.dark = bas({ color: 0x04070a });
    MT.hit = new THREE.MeshBasicMaterial({ visible: false });
    MT.matte = std({ color: 0xffffff, roughness: 0.8, metalness: 0.14 });
    MT.metal = std({ color: 0xffffff, roughness: 0.48, metalness: 0.46 });
    MT.fabric = std({ color: 0xffffff, roughness: 0.94, metalness: 0.02 });
  }

  /* ===== instancing helpers ===== */

  function makeInst(geo, mat) {
    return {
      geo: geo, mat: mat, list: [], cols: [],
      add: function (m, color) { if (!m) return; this.list.push(m); this.cols.push(color === undefined ? 0xffffff : color); },
      box: function (x, y, z, sx, sy, sz, ry, rx, rz, color) { this.add(mBox(x, y, z, sx, sy, sz, ry, rx, rz), color); },
      flush: function () {
        if (!this.list.length) return null;
        var im = new THREE.InstancedMesh(this.geo, this.mat, this.list.length), i;
        for (i = 0; i < this.list.length; i++) { im.setMatrixAt(i, this.list[i]); im.setColorAt(i, new THREE.Color(this.cols[i])); }
        im.instanceMatrix.needsUpdate = true; if (im.instanceColor) im.instanceColor.needsUpdate = true;
        im.frustumCulled = false; world.add(im); return im;
      }
    };
  }
  function mBox(x, y, z, sx, sy, sz, ry, rx, rz) {
    _p.set(x, y, z); _q.setFromEuler(_e.set(rx || 0, ry || 0, rz || 0, 'XYZ'));
    return new THREE.Matrix4().compose(_p, _q, new THREE.Vector3(sx, sy, sz));
  }
  function ib(x, y, z, sx, sy, sz, ry, rx, rz, color) { X.box.box(x, y, z, sx, sy, sz, ry, rx, rz, color); }
  function cyl(x, y, z, r, h, ry, rx, rz, color) { X.cyl.add(mBox(x, y, z, r, h, r, ry, rx, rz), color); }
  function fix(x, y, z, c, i, d) { fixtures.push({ p: new THREE.Vector3(x, y, z), c: c, i: i, d: d }); }
  function plane(w, h, mat, x, y, z, ry, rx) {
    var m = new THREE.Mesh(new THREE.PlaneGeometry(w, h), mat);
    m.position.set(x, y, z); if (ry) m.rotation.y = ry; if (rx) m.rotation.x = rx;
    world.add(m); return m;
  }
  function decal(tex, x, y, z, w, d, color, op, blend, ry) {
    var m = bas({ map: tex, color: color === undefined ? 0xffffff : color, transparent: true, opacity: op === undefined ? 1 : op, depthWrite: false, blending: blend ? THREE.AdditiveBlending : THREE.NormalBlending });
    var p = new THREE.Mesh(new THREE.PlaneGeometry(w, d), m);
    p.rotation.x = -MP / 2; if (ry) p.rotation.y = ry; p.position.set(x, y, z); world.add(p); return p;
  }
  function byKind(k) { var r = [], i; for (i = 0; i < OBS.length; i++) if (OBS[i].kind === k) r.push(OBS[i]); return r; }
  function bbox(o) { return { x: (o.minX + o.maxX) / 2, z: (o.minZ + o.maxZ) / 2, w: o.maxX - o.minX, d: o.maxZ - o.minZ, h: o.h === undefined ? 2.6 : o.h, y0: o.y0 || 0 }; }
  function boxMesh(x0, x1, y0, y1, z0, z1, mat) {
    var m = new THREE.Mesh(new THREE.BoxGeometry(x1 - x0, y1 - y0, z1 - z0), mat);
    m.position.set((x0 + x1) / 2, (y0 + y1) / 2, (z0 + z1) / 2); world.add(m); return m;
  }
  function wallFromObs(o, mat) { var b = bbox(o); return boxMesh(o.minX, o.maxX, b.y0, b.y0 + b.h, o.minZ, o.maxZ, mat); }

  /* ===== sky & distant silhouettes ===== */

  function buildSky() {
    var sky = new THREE.Mesh(new THREE.SphereGeometry(78, 26, 14), bas({ map: T.sky, side: THREE.BackSide, depthWrite: false, fog: false }));
    sky.position.set(0, 0, 0); world.add(sky);
    // ruined town skyline beyond the perimeter (static silhouettes)
    var blocks = [
      [-26, -22, 12, 8.5, 8.0, 0x161d22], [27, -21, 13, 10.2, 7.5, 0x121a1f], [-30, 2, 11, 9.0, 7.0, 0x141c21],
      [31, 5, 14, 8.8, 7.0, 0x111920], [-22, 24, 15, 7.6, 6.5, 0x151d22], [24, 25, 16, 9.0, 6.5, 0x121a1f],
      [-36, -8, 9, 11.5, 6.5, 0x101820], [37, -6, 10, 12.0, 6.0, 0x0f171f]
    ];
    blocks.forEach(function (b) {
      ib(b[0], b[3] / 2, b[1], b[2], b[3], b[4], 0, 0, 0, b[5]);
      // sparse lit windows only on blocks that face the plot across the yard
      if (MB(b[1]) > 18) {
        for (var k = 0; k < 4; k++) {
          var wx = b[0] - b[2] * 0.3 + k * b[2] * 0.2, wy = b[3] * (0.4 + 0.12 * (k % 3));
          var zf = b[1] > 0 ? b[1] - b[4] / 2 - 0.02 : b[1] + b[4] / 2 + 0.02;
          ib(wx, wy, zf, 0.4, 0.55, 0.04, 0, 0, 0, k % 3 ? 0xb28e5e : 0x7e94a0);
        }
      }
    });
  }

  /* ===== ground & interior floors ===== */

  function buildGround() {
    var g = new THREE.Mesh(new THREE.PlaneGeometry(33, 29), MT.dirt);
    g.rotation.x = -MP / 2; world.add(g);
    // interior concrete slab (building footprint x -13..13, z -10.4..13.5)
    var s = new THREE.Mesh(new THREE.PlaneGeometry(26, 23.9), MT.slab);
    s.rotation.x = -MP / 2; s.position.set(0, 0.024, 1.55); world.add(s);
    // worn plank strip in the south hall (守点区木质地板)
    var p = new THREE.Mesh(new THREE.PlaneGeometry(24, 6.8), MT.wood);
    p.rotation.x = -MP / 2; p.position.set(0, 0.042, 10.1); world.add(p);
    // oil stains (hall + corridors), gently shimmering
    var o1 = decal(T.oil, -2.2, 0.06, 10.6, 2.6, 2.0, 0xffffff, 0.7);
    var o2 = decal(T.oil, 4.6, 0.06, -1.2, 2.2, 1.8, 0xffffff, 0.62);
    decal(T.oil, -9.4, 0.06, -7.0, 2.4, 2.2, 0xffffff, 0.6);
    U.puddles = [{ o: o1, base: 0.7, ph: 1.1 }, { o: o2, base: 0.62, ph: 2.6 }];
    // faint hazard stripe at the spawn vestibule edge
    var hz = new THREE.Mesh(new THREE.PlaneGeometry(10, 0.5), MT.hazard);
    hz.rotation.x = -MP / 2; hz.position.set(0, 0.05, 12.6); world.add(hz);
    // exterior dirt paths toward the three spawn approaches
    decal(T.oil, 0, 0.03, -12.2, 3.2, 3.0, 0x8a8378, 0.4);
    decal(T.oil, -14.4, 0.03, -3.0, 2.4, 5.6, 0x8a8378, 0.34);
    decal(T.oil, 14.4, 0.03, -3.0, 2.4, 5.6, 0x8a8378, 0.34);
  }

  /* ===== building shell: walls / door frames / boarded windows / roof ===== */

  function lintel(x0, x1, z0, z1, mat, y0, y1) { boxMesh(x0, x1, y0 === undefined ? 2.2 : y0, y1 === undefined ? 3.0 : y1, z0, z1, mat); }

  function addBoardedWindow(x, y, z, w, h, ry) {
    // broken glass pane (visual only) + diagonal board planks + frame
    var nx = MS(ry), nz = MC(ry);
    var pane = new THREE.Mesh(new THREE.PlaneGeometry(w, h), MT.glass);
    pane.position.set(x + nx * 0.015, y, z + nz * 0.015); pane.rotation.y = ry; world.add(pane);
    var fx = x + nx * 0.05, fz = z + nz * 0.05, n = 3, k;
    for (k = 0; k < n; k++) {
      var tilt = (k - 1) * 0.34 + rand(-0.08, 0.08);
      var len = (w + h) * 0.62;
      var px = fx + nx * 0.02, pz = fz + nz * 0.02;
      // plank laid across the opening, tilted around the wall normal axis
      var pl = mBox(px, y + (k - 1) * (h / 3.2), pz, len, 0.16, 0.05, ry + tilt, 0, 0);
      X.plank.add(pl);
    }
    var alongX = MB(MS(ry)) < 0.5;
    var col = 0x2a3238, bw = 0.09, bd = 0.14;
    if (alongX) {
      ib(fx, y + h / 2 + bw / 2, fz, w + 0.18, bw, bd, 0, 0, 0, col);
      ib(fx, y - h / 2 - bw / 2, fz, w + 0.18, bw, bd, 0, 0, 0, col);
      ib(fx - w / 2 - bw / 2, y, fz, bw, h, bd, 0, 0, 0, col);
      ib(fx + w / 2 + bw / 2, y, fz, bw, h, bd, 0, 0, 0, col);
    } else {
      ib(fx, y + h / 2 + bw / 2, fz, bd, bw, w + 0.18, 0, 0, 0, col);
      ib(fx, y - h / 2 - bw / 2, fz, bd, bw, w + 0.18, 0, 0, 0, col);
      ib(fx, y, fz - w / 2 - bw / 2, bd, h, bw, 0, 0, 0, col);
      ib(fx, y, fz + w / 2 + bw / 2, bd, h, bw, 0, 0, 0, col);
    }
    return pane;
  }

  function buildShell() {
    var o, i;
    // perimeter (broken brick, capped with rubble on top)
    for (i = 0; i < OBS.length; i++) {
      o = OBS[i];
      if (o.kind.indexOf('perimeter-wall') === 0) {
        wallFromObs(o, MT.brickWall);
        // jagged cap: offset brick chips along the top
        var b = bbox(o), n = MF((o.maxX - o.minX) * (o.maxZ - o.minZ) > 20 ? 30 : 12), k;
        for (k = 0; k < n; k++) {
          if (o.minZ === o.maxZ - 0.5 || o.minX === o.maxX - 0.5) {
            // narrow walls: chips along length
            if (o.maxZ - o.minZ < 1) ib(rand(o.minX + 0.3, o.maxX - 0.3), 3.2 + rand(0.02, 0.16), b.z + rand(-0.16, 0.16), rand(0.3, 0.8), rand(0.1, 0.2), 0.42, 0, rand(-0.1, 0.1), 0, 0x6b5a50);
            else ib(b.x + rand(-0.16, 0.16), 3.2 + rand(0.02, 0.16), rand(o.minZ + 0.3, o.maxZ - 0.3), 0.42, rand(0.1, 0.2), rand(0.3, 0.8), 0, rand(-0.1, 0.1), 0, 0x6b5a50);
          }
        }
      }
    }
    // building shell walls
    for (i = 0; i < OBS.length; i++) {
      o = OBS[i];
      if (o.kind.indexOf('bw-') === 0) wallFromObs(o, MT.brick);
      else if (o.kind.indexOf('hall-north') === 0 || o.kind.indexOf('back-south') === 0 || o.kind.indexOf('part-') === 0) wallFromObs(o, MT.plasterIn);
      else if (o.kind.indexOf('baffle') === 0) wallFromObs(o, MT.brick);
    }
    // pillars (concrete with base skirt)
    byKind('pillar-hall-w').concat(byKind('pillar-hall-e'), byKind('pillar-back')).forEach(function (p) {
      var b = bbox(p);
      wallFromObs(p, MT.slabIn);
      ib(b.x, 0.14, b.z, b.w + 0.24, 0.28, b.d + 0.24, 0, 0, 0, 0x565d60);
      ib(b.x, b.h - 0.1, b.z, b.w + 0.16, 0.2, b.d + 0.16, 0, 0, 0, 0x4c5256);
    });
    // door lintels (visual closure above every gap; above head height, no collision)
    lintel(-13.4, -13.0, 2.0, 4.0, MT.brick); lintel(13.0, 13.4, 2.0, 4.0, MT.brick);
    lintel(-10.5, -8.5, 6.1, 6.5, MT.plasterIn); lintel(-1.6, 1.6, 6.1, 6.5, MT.plasterIn); lintel(8.5, 10.5, 6.1, 6.5, MT.plasterIn);
    lintel(-3.4, -1.4, -4.9, -4.5, MT.plasterIn);
    lintel(-6.9, -6.5, -0.5, 1.5, MT.plasterIn); lintel(6.5, 6.9, -0.5, 1.5, MT.plasterIn);
    // north breach: broken lintel + snapped door frame
    lintel(-1.2, 1.2, -10.4, -10.0, MT.brick, 2.35, 3.0);
    ib(-1.5, 1.2, -10.2, 0.16, 2.4, 0.3, 0, 0, 0.06, 0x4a3826);
    ib(1.5, 1.2, -10.2, 0.16, 2.4, 0.3, 0, 0, -0.05, 0x4a3826);
    // door frame trims (dark wood) on indoor doors
    [[-10.5, -8.5, 6.1, 6.5], [-1.6, 1.6, 6.1, 6.5], [8.5, 10.5, 6.1, 6.5], [-3.4, -1.4, -4.9, -4.5]].forEach(function (d) {
      ib(d[0] + 0.08, 1.1, (d[2] + d[3]) / 2, 0.14, 2.2, d[3] - d[2] + 0.24, 0, 0, 0, 0x453626);
      ib(d[1] - 0.08, 1.1, (d[2] + d[3]) / 2, 0.14, 2.2, d[3] - d[2] + 0.24, 0, 0, 0, 0x453626);
    });
    // boarded broken windows (visual only — sealed, no pass-through)
    addBoardedWindow(-13.44, 1.65, -0.6, 1.5, 1.3, MP / 2);
    addBoardedWindow(-13.44, 1.6, -6.2, 1.4, 1.2, MP / 2);
    addBoardedWindow(13.44, 1.65, -0.6, 1.5, 1.3, -MP / 2);
    addBoardedWindow(13.44, 1.6, -6.2, 1.4, 1.2, -MP / 2);
    addBoardedWindow(-13.44, 1.7, 8.6, 1.4, 1.2, MP / 2);
    addBoardedWindow(13.44, 1.7, 8.6, 1.4, 1.2, -MP / 2);
    addBoardedWindow(-7.0, 1.7, -10.44, 1.4, 1.2, 0);
    addBoardedWindow(7.0, 1.7, -10.44, 1.4, 1.2, 0);
    // partial collapsed roof: decks over west/center + east room, open over hall & back-west
    var roofT = 0.055;
    var dA = boxMesh(-13.0, 3.0, 3.0, 3.14, -10.0, 6.1, MT.corr); dA.rotation.x = roofT * 0.4; dA.rotation.z = -roofT;
    var dB = boxMesh(3.0, 13.0, 3.0, 3.14, -4.5, 6.1, MT.corr); dB.rotation.z = roofT * 0.6;
    var dC = boxMesh(5.0, 13.0, 3.02, 3.16, -10.0, -4.5, MT.corr); dC.rotation.x = -roofT * 0.5;
    // torn deck remnant over back-west (jagged, mostly open to sky)
    boxMesh(-13.0, -8.0, 3.06, 3.16, -10.0, -7.4, MT.corr).rotation.z = roofT * 1.6;
    boxMesh(-4.0, -1.0, 3.1, 3.2, -6.2, -4.5, MT.corr).rotation.x = -roofT * 2.2;
    // exposed rafters over the open hall (some snapped)
    var rz = [7.2, 8.4, 9.6, 10.8, 12.0, 13.2];
    for (i = 0; i < rz.length; i++) {
      var full = i % 3 !== 1;
      if (full) cyl(0, 3.24, rz[i], 0.09, 26, 0, rand(-0.02, 0.02), MP / 2, 0x4f3d2a);
      else { cyl(-6.5, 3.2, rz[i], 0.09, 13, 0, rand(-0.1, 0.04), MP / 2, 0x4f3d2a); cyl(6.8, 3.18, rz[i] + rand(-0.3, 0.3), 0.08, 12, 0, rand(-0.06, 0.08), MP / 2, 0x453425); }
    }
    // rafter stubs over back-west opening
    cyl(-9.0, 3.1, -6.8, 0.08, 8, 0, 0.05, MP / 2, 0x40311f);
    cyl(-6.0, 3.14, -9.2, 0.08, 9, 0, -0.04, MP / 2, 0x40311f);
    // wall-top debris where roof met walls
    for (i = 0; i < 20; i++) {
      var sx2 = rand(-12.4, 12.4);
      ib(sx2, 3.0 + rand(0.02, 0.12), rand(-9.6, 5.8) < 0 ? -10.2 + rand(-0.2, 0.2) : 6.3 + rand(-0.2, 0.2), rand(0.3, 0.9), rand(0.08, 0.2), 0.3, 0, rand(-0.2, 0.2), rand(-0.2, 0.2), 0x54473c);
    }
    // signage: main board inside the south entrance, wall marks over indoor doors
    var sg = new THREE.Mesh(new THREE.PlaneGeometry(6.4, 1.6), MT.signMain);
    sg.position.set(0, 2.62, 13.46); sg.rotation.y = MP; world.add(sg);
    ib(0, 3.5, 13.46, 6.8, 0.12, 0.2, 0, 0, 0, 0x2c2a24);
    plane(4.4, 1.1, MT.markWest, -9.5, 2.35, 6.56);
    plane(4.4, 1.1, MT.markEast, 9.5, 2.35, 6.56);
    plane(3.6, 0.9, MT.markBack, -2.4, 2.3, -4.42);
  }

  /* ===== obstacle props (procedural furniture & debris, instanced) ===== */

  function crate(x, z, w, d, h, tint) {
    ib(x, h / 2, z, w, h, d, 0, 0, rand(-0.04, 0.04), tint || 0x8a6a44);
    ib(x, h - 0.04, z, w + 0.04, 0.08, d + 0.04, 0, 0, 0, tint ? 0x6e5232 : 0x77592f);
    ib(x, h * 0.62, z, w + 0.02, 0.05, d + 0.02, 0, 0, 0, 0x5c4429);
  }
  function rubblePile(x, z, r, n, hMax) {
    for (var k = 0; k < n; k++) {
      var a = rand(0, TAU), rr = rand(0, r);
      ib(x + MC(a) * rr, rand(0.06, hMax), z + MS(a) * rr, rand(0.18, 0.5), rand(0.1, 0.3), rand(0.18, 0.5), rand(0, TAU), rand(-0.2, 0.2), rand(-0.2, 0.2), MR() < 0.6 ? 0x6e6459 : 0x544a40);
    }
  }

  function buildObstacleProps() {
    var i, b, o;
    // —— hall furniture ——
    byKind('sofa-broken').concat(byKind('sofa-side')).forEach(function (s) {
      b = bbox(s);
      ib(b.x, 0.28, b.z, b.w, 0.36, b.d, 0, 0, 0, 0x5a4a38);
      ib(b.x, 0.62, b.z, b.w, 0.28, b.d * 0.55, 0, 0, 0, 0x665440);
      ib(b.x, b.h - 0.28, b.z - b.d * 0.18, b.w, 0.36, 0.26, 0, 0.1, 0, 0x514234); // sagging backrest
      ib(b.x - b.w * 0.44, b.h * 0.55, b.z, 0.16, b.h * 0.8, b.d, 0, 0, 0, 0x4c3e30);
      ib(b.x + b.w * 0.44, b.h * 0.55, b.z, 0.16, b.h * 0.8, b.d, 0, 0, 0, 0x4c3e30);
      // torn cushion on the floor
      ib(b.x + rand(-0.6, 0.6), 0.1, b.z + b.d * 0.7 + 0.3, 0.5, 0.12, 0.4, rand(0, TAU), 0, 0, 0x4e4234);
    });
    byKind('table-old').forEach(function (t) {
      b = bbox(t);
      ib(b.x, b.h - 0.05, b.z, b.w, 0.1, b.d, 0, 0, rand(-0.02, 0.02), 0x77592f);
      [[-1, -1], [1, -1], [-1, 1], [1, 1]].forEach(function (l) {
        ib(b.x + l[0] * (b.w / 2 - 0.09), (b.h - 0.1) / 2, b.z + l[1] * (b.d / 2 - 0.09), 0.1, b.h - 0.1, 0.1, 0, 0, 0, 0x54422c);
      });
      ib(b.x - 0.3, b.h + 0.07, b.z, 0.34, 0.14, 0.34, rand(0, TAU), 0, 0, 0x9aa4a8); // dented kettle
    });
    byKind('locker-hall').forEach(function (l) {
      b = bbox(l);
      ib(b.x, b.h / 2, b.z, b.w, b.h, b.d, 0, 0, 0, 0x5c666c);
      ib(b.x - b.w * 0.22, b.h / 2, b.z + 0.06, b.w * 0.4, b.h - 0.2, 0.04, 0, 0, 0, 0x4c565c);
      ib(b.x + b.w * 0.22, b.h / 2, b.z + 0.06, b.w * 0.4, b.h - 0.2, 0.04, 0, 0, 0, 0x4c565c);
      for (i = 0; i < 3; i++) ib(b.x, 0.5 + i * 0.22, b.z + 0.07, b.w * 0.6, 0.05, 0.02, 0, 0, 0, 0x3e474c); // vents
      ib(b.x, b.h + 0.05, b.z, b.w + 0.06, 0.1, b.d + 0.06, 0, 0, 0, 0x48525a);
    });
    byKind('step-steps').forEach(function (s) {
      b = bbox(s);
      ib(b.x, 0.18, b.z, b.w, 0.36, b.d, 0, 0, 0, 0x767e82);
      ib(b.x, 0.42, b.z, b.w * 0.9, 0.18, b.d * 0.9, 0, 0, 0, 0x828a8e);
    });
    // —— west store ——
    byKind('shelf-west-a').forEach(function (s) { tallShelf(s, 2.4); });
    byKind('shelf-west-b').forEach(function (s) { tallShelf(s, 1.4); });
    function tallShelf(s, h) {
      b = bbox(s);
      [[-1], [1]].forEach(function (sd) {
        ib(b.x + sd[0] * (b.w / 2 - 0.05), h / 2, b.z, 0.1, h, b.d, 0, 0, 0, 0x5a4832);
      });
      var levels = h > 2 ? 3 : 2;
      for (var lv = 0; lv < levels; lv++) {
        var yy = 0.25 + lv * (h - 0.3) / levels;
        ib(b.x, yy, b.z, b.w, 0.07, b.d, 0, 0, 0, 0x6b583c);
        for (var k2 = 0; k2 < 4; k2++) {
          if (MR() < 0.75) ib(b.x + rand(-b.w * 0.32, b.w * 0.32), yy + rand(0.1, 0.2), b.z + rand(-b.d * 0.3, b.d * 0.3), rand(0.22, 0.4), rand(0.16, 0.3), rand(0.22, 0.4), rand(-0.3, 0.3), 0, 0, MR() < 0.5 ? 0x82683f : 0x6e5a3a);
        }
      }
    }
    byKind('crate-west-a').forEach(function (c) { b = bbox(c); crate(b.x, b.z, b.w, b.d, b.h); });
    byKind('crate-west-b').forEach(function (c) { b = bbox(c); crate(b.x, b.z, b.w, b.d, b.h); });
    byKind('cabinet-west').forEach(function (c) {
      b = bbox(c);
      ib(b.x, b.h / 2, b.z, b.w, b.h, b.d, 0, 0, 0, 0x5f6a64);
      ib(b.x, b.h * 0.62, b.z + b.d / 2 + 0.01, b.w * 0.8, b.h * 0.6, 0.03, 0, 0, 0, 0x4e5852);
      ib(b.x, b.h + 0.04, b.z, b.w + 0.05, 0.08, b.d + 0.05, 0, 0, 0, 0x4e5750);
    });
    // —— east armory (Sculta kinds get GLB; here only non-Sculta siblings) ——
    byKind('crate-east').forEach(function (c) { b = bbox(c); crate(b.x, b.z, b.w, b.d, b.h, 0x7a6a3e); });
    byKind('cart-east').forEach(function (c) {
      b = bbox(c);
      ib(b.x, 0.55, b.z, b.w, 0.1, b.d, 0, 0, 0, 0x5c646a);
      ib(b.x, 0.9, b.z, b.w * 0.9, 0.5, 0.08, 0, -0.28, 0, 0x50585e); // tilted broken tray
      ib(b.x - b.w / 2 + 0.06, 0.28, b.z, 0.08, 0.56, 0.08, 0, 0, 0, 0x464e54);
      ib(b.x + b.w / 2 - 0.06, 0.28, b.z, 0.08, 0.56, 0.08, 0, 0, 0, 0x464e54);
      [[-1, -1], [1, -1], [-1, 1], [1, 1]].forEach(function (w2) {
        cyl(b.x + w2[0] * (b.w / 2 - 0.1), 0.12, b.z + w2[1] * (b.d / 2 - 0.1), 0.12, 0.06, 0, MP / 2, 0, 0x2e3438);
      });
    });
    byKind('low-cab-east').forEach(function (c) {
      b = bbox(c);
      ib(b.x, b.h / 2, b.z, b.w, b.h, b.d, 0, 0, 0, 0x566066);
      ib(b.x, b.h * 0.5, b.z - b.d / 2 - 0.01, b.w * 0.44, b.h * 0.8, 0.03, 0, 0, 0, 0x48525a);
      ib(b.x + b.w * 0.2, b.h + 0.03, b.z, b.w * 0.5, 0.06, b.d * 0.7, 0, 0, 0, 0x465056);
    });
    // —— back ruin ——
    byKind('collapse-wall').forEach(function (c) {
      b = bbox(c);
      // jagged collapsed wall segment: stacked offset brick blocks
      for (i = 0; i < 7; i++) {
        var cx = b.x - b.w / 2 + 0.3 + i * (b.w - 0.6) / 6;
        var ch = b.h * rand(0.55, 1);
        ib(cx, ch / 2, b.z, (b.w - 0.6) / 6 + 0.24, ch, b.d + rand(-0.06, 0.06), 0, rand(-0.05, 0.05), rand(-0.05, 0.05), MR() < 0.7 ? 0x7d645a : 0x6a564e);
      }
      rubblePile(b.x, b.z + b.d / 2 + 0.7, 1.2, 10, 0.3);
    });
    byKind('beam-stack').forEach(function (s) {
      b = bbox(s);
      for (i = 0; i < 5; i++) cyl(b.x + rand(-0.5, 0.5), 0.2 + i * 0.36, b.z + rand(-0.3, 0.3), 0.16, b.w, 0, rand(-0.06, 0.06), MP / 2, 0x5a452c);
      ib(b.x + b.w / 2 - 0.4, 0.5, b.z, 0.7, 1.0, 0.5, rand(0, TAU), 0, 0.1, 0x5e6a5e); // tarp bundle
    });
    byKind('rubble-back-a').forEach(function (r) { b = bbox(r); rubblePile(b.x, b.z, 0.8, 12, b.h * 0.6); ib(b.x, b.h * 0.7, b.z, 0.6, b.h * 0.5, 0.5, rand(0, TAU), 0.2, 0.2, 0x6e6157); });
    byKind('rubble-back-b').forEach(function (r) { b = bbox(r); rubblePile(b.x, b.z, 0.7, 10, b.h * 0.55); });
    byKind('step-slab').forEach(function (s) {
      b = bbox(s);
      ib(b.x, 0.2, b.z, b.w, 0.4, b.d, 0, 0, rand(-0.03, 0.03), 0x7e868a);
      ib(b.x, 0.42, b.z, b.w * 0.6, 0.07, b.d * 0.7, 0, 0, 0.1, 0x6a7276);
    });
    byKind('debris-corr').forEach(function (d) {
      b = bbox(d);
      var m = boxMesh(b.x - b.w / 2, b.x + b.w / 2, 0.3, b.h, b.z - b.d / 2, b.z + b.d / 2, MT.corr);
      m.rotation.z = 0.5; m.rotation.y = 0.4;
      rubblePile(b.x + 0.6, b.z + 0.5, 0.5, 7, 0.25);
    });
    // scattered paper litter & wood chips across floors
    for (i = 0; i < 26; i++) {
      var lx = rand(-12.4, 12.4), lz = rand(-9.4, 12.8);
      ib(lx, 0.02, lz, rand(0.2, 0.5), 0.02, rand(0.14, 0.3), rand(0, TAU), 0, 0, MR() < 0.5 ? 0x8d8471 : 0x6e6553);
    }
  }

  /* ===== lights (fixtures pool; warm emergency / oil lamps) ===== */

  function addHangLamp(x, y, z, color, intensity, dist, opt) {
    opt = opt || {};
    var mat = std({ color: 0xfff2da, emissive: color, emissiveIntensity: opt.e || 1.05, roughness: 0.36, metalness: 0.06 });
    var lens = new THREE.Mesh(new THREE.BoxGeometry(0.34, 0.06, 0.2), mat);
    lens.position.set(x, y, z); world.add(lens);
    ib(x, y + 0.09, z, 0.44, 0.08, 0.26, 0, 0, 0, 0x2a3237);
    ib(x, (y + 3.1) / 2 + 0.05, z, 0.03, MX(0.06, 3.1 - y), 0.03, 0, 0, 0, 0x232a2e);
    var sm = new THREE.SpriteMaterial({ map: T.glow, color: color, transparent: true, opacity: opt.halo === undefined ? 0.24 : opt.halo, blending: THREE.AdditiveBlending, depthWrite: false, fog: false });
    var spr = new THREE.Sprite(sm); spr.position.set(x, y - 0.04, z); var hs = opt.hs || 1.5; spr.scale.set(hs, hs, 1); world.add(spr);
    var lamp = { mat: mat, spr: spr, base: opt.halo === undefined ? 0.24 : opt.halo, baseI: opt.e || 1.05 };
    if (opt.flick) { lamp.spd = rand(7, 12); lamp.ph = rand(0, TAU); lamp.amp = opt.flick; U.flick.push(lamp); }
    fix(x, y - 0.06, z, color, intensity, dist);
    return lamp;
  }

  function addOilLamp(x, y, z, intensity, dist) {
    var mat = std({ color: 0xffe6b8, emissive: 0xff9a4a, emissiveIntensity: 1.25, roughness: 0.4, metalness: 0.05 });
    var lens = new THREE.Mesh(new THREE.SphereGeometry(0.09, 10, 8), mat);
    lens.position.set(x, y, z); world.add(lens);
    ib(x, y - 0.16, z, 0.16, 0.14, 0.16, 0, 0, 0, 0x3e362c);
    ib(x, y - 0.30, z, 0.2, 0.04, 0.2, 0, 0, 0, 0x362e26);
    var sm = new THREE.SpriteMaterial({ map: T.glow, color: 0xffa95e, transparent: true, opacity: 0.3, blending: THREE.AdditiveBlending, depthWrite: false, fog: false });
    var spr = new THREE.Sprite(sm); spr.position.set(x, y, z); spr.scale.set(1.2, 1.2, 1); world.add(spr);
    var lamp = { mat: mat, spr: spr, base: 0.3, baseI: 1.25, spd: rand(5, 9), ph: rand(0, TAU), amp: 0.4 };
    U.flick.push(lamp);
    fix(x, y, z, 0xffa050, intensity, dist);
    return lamp;
  }

  function addMoonShaft(x, y0, z0, x1, y1, z1, w, len) {
    var m = new THREE.Mesh(new THREE.PlaneGeometry(w, len), MT.beam);
    m.position.set((x + x1) / 2, (y0 + y1) / 2, (z0 + z1) / 2);
    m.rotation.y = MA((x1 - x), (z1 - z0)) + MP / 2;
    m.rotation.x = -MA(MQ((x1 - x) * (x1 - x) + (z1 - z0) * (z1 - z0)), y1 - y0);
    world.add(m);
    U.beams.push({ mat: m.material, base: rand(0.13, 0.19) });
    return m;
  }

  function buildLights() {
    addHangLamp(0, 2.75, 9.2, 0xffc27a, 1.15, 12, { flick: 0.22, hs: 2.0 });
    addHangLamp(0.6, 2.6, 0.6, 0xffca8c, 0.95, 10, { hs: 1.7 });
    addHangLamp(-9.6, 2.7, -7.6, 0xffb261, 0.8, 8, { flick: 0.3, hs: 1.4 });
    addHangLamp(9.8, 2.7, -7.4, 0xffb972, 0.8, 8, { hs: 1.4 });
    addOilLamp(-10.6, 1.28, 2.6, 0.9, 7);
    addOilLamp(11.9, 1.3, 5.6, 0.85, 7);
    // moonlight: through boarded-window gaps & the collapsed roof over hall/back
    addMoonShaft(-13.2, 1.8, -0.6, -9.6, 0.1, 1.6, 1.5, 5.2);
    addMoonShaft(13.2, 1.8, -0.6, 9.8, 0.1, 1.4, 1.5, 5.2);
    addMoonShaft(0, 6.5, 11.5, 0, 0.12, 8.2, 7.5, 8.5);
    addMoonShaft(-6.5, 4.5, -8.5, -9.8, 0.12, -6.2, 5.0, 5.5);
    // warm floor glow pools under the lamps
    decal(T.glow, 0, 0.055, 9.2, 3.4, 3.4, 0xffc27a, 0.1, true);
    decal(T.glow, -10.6, 0.055, 2.6, 2.2, 2.2, 0xffa050, 0.09, true);
    decal(T.glow, 11.9, 0.055, 5.6, 2.2, 2.2, 0xffa050, 0.09, true);
  }

  /* ===== FX: dust, drifting paper, tick & reduced-effects ===== */

  function buildFx() {
    var N = 150, pos = new Float32Array(N * 3), col = new Float32Array(N * 3), i, c;
    for (i = 0; i < N; i++) {
      pos[i * 3] = rand(-12.6, 12.6); pos[i * 3 + 1] = rand(0.3, 3.4); pos[i * 3 + 2] = rand(-9.8, 13.0);
      c = MR() < 0.6 ? [0.72, 0.78, 0.86] : [0.8, 0.72, 0.6];
      col[i * 3] = c[0]; col[i * 3 + 1] = c[1]; col[i * 3 + 2] = c[2];
    }
    var g = new THREE.BufferGeometry();
    g.setAttribute('position', new THREE.BufferAttribute(pos, 3));
    g.setAttribute('color', new THREE.BufferAttribute(col, 3));
    var pm = new THREE.PointsMaterial({ map: T.glow, size: 0.1, sizeAttenuation: true, vertexColors: true, transparent: true, opacity: 0.34, depthWrite: false, blending: THREE.AdditiveBlending });
    var pts = new THREE.Points(g, pm); pts.frustumCulled = false; world.add(pts); U.dust = pts;
    var dg = new THREE.BufferGeometry(); dg.setAttribute('position', new THREE.BufferAttribute(new Float32Array(0), 3));
    U.dummyDust = new THREE.Points(dg, new THREE.PointsMaterial({ size: 0, transparent: true, opacity: 0 }));
    // drifting scraps of paper & ash
    [[-2.4, 1.2, 9.6], [2.6, 1.5, 8.8], [-8.6, 1.1, 2.2], [9.4, 1.3, 3.4], [-1.8, 1.6, -6.8], [5.2, 0.9, -7.4]].forEach(function (p, k) {
      var m = new THREE.SpriteMaterial({ map: T.paper, color: 0xd8cfba, transparent: true, opacity: 0.85, depthWrite: false, rotation: rand(0, TAU) });
      var s = new THREE.Sprite(m); s.position.set(p[0], p[1], p[2]); s.scale.set(0.16, 0.12, 1); world.add(s);
      U.papers.push({ spr: s, x0: p[0], y0: p[1], z0: p[2], ph: k * 0.9, spd: rand(0.4, 0.8), amp: rand(0.3, 0.7), rot: rand(-0.7, 0.7) });
    });
    if (SM_FX) {
      SM_FX.dust = U.dust; SM_FX.fog = null;
      SM_FX.flicker.push.apply(SM_FX.flicker, U.flick);
      var node = { rotation: { z: 0 } }, zz = 0;
      Object.defineProperty(node.rotation, 'z', { get: function () { return zz; }, set: function (v) { zz = v; if (U.tick) U.tick(); } });
      SM_FX.sway.push({ __ashworthRuin: true, node: node, base: 0, amp: 0, spd: 0, ph: 0 });
    }
    U.tick = tickRuin;
  }

  function rdn() { return typeof document !== 'undefined' && document.body && document.body.classList.contains('reduced-effects'); }

  function freezeFx(state) {
    var i, f, b, p;
    if (state) {
      if (SM_FX) { SM_FX.dust = U.dummyDust; SM_FX.flicker.length = 0; }
      for (i = 0; i < U.flick.length; i++) { f = U.flick[i]; if (f.mat) f.mat.emissiveIntensity = f.baseI; if (f.spr) f.spr.material.opacity = f.base; }
      for (i = 0; i < U.beams.length; i++) U.beams[i].mat.opacity = U.beams[i].base;
      for (i = 0; i < U.papers.length; i++) { p = U.papers[i]; p.spr.position.set(p.x0, p.y0, p.z0); p.spr.material.rotation = p.ph; }
      for (i = 0; i < U.puddles.length; i++) { p = U.puddles[i]; p.o.material.opacity = p.base; }
    } else {
      if (SM_FX) { SM_FX.dust = U.dust; SM_FX.flicker.push.apply(SM_FX.flicker, U.flick); }
    }
  }

  function tickRuin() {
    var reduced = rdn();
    if (reduced !== U.frozen) { U.frozen = reduced; freezeFx(reduced); }
    if (reduced) return;
    U.t += 1 / 60; var t = U.t, i, f, k, p;
    for (i = 0; i < U.flick.length; i++) {
      f = U.flick[i];
      k = 1 - f.amp * (0.5 + 0.5 * MS(t * f.spd + f.ph) * MS(t * 0.39 + f.ph * 0.73));
      f.mat.emissiveIntensity = f.baseI * k;
      f.spr.material.opacity = f.base * (0.78 + 0.28 * k);
    }
    for (i = 0; i < U.beams.length; i++) U.beams[i].mat.opacity = U.beams[i].base * (0.85 + 0.22 * MS(t * 0.42 + i * 1.7));
    for (i = 0; i < U.papers.length; i++) {
      p = U.papers[i];
      p.spr.position.set(p.x0 + MS(t * p.spd + p.ph) * p.amp, p.y0 + MS(t * p.spd * 0.7 + p.ph * 1.3) * 0.2, p.z0 + MC(t * p.spd * 0.8 + p.ph) * p.amp * 0.6);
      p.spr.material.rotation = p.ph + MS(t * p.spd * 0.6 + p.rot) * 0.5;
    }
    for (i = 0; i < U.puddles.length; i++) {
      p = U.puddles[i];
      p.o.material.opacity = p.base * (0.88 + 0.09 * MS(t * 0.7 + p.ph));
    }
  }

  /* ===== hit targets: 1:1 for obstacles h>=0.9 (the ONLY addHit call site) ===== */

  function buildObstacleHits(ctx) {
    var O = MAP.obstacles || [], i, o, h, y0, m, hitMat = MT.hit;
    for (i = 0; i < O.length; i++) {
      o = O[i]; h = o.h === undefined ? 2.6 : o.h; y0 = o.y0 || 0;
      if (h < 0.9) continue;
      if (o.type === "circle") {
        m = new THREE.Mesh(new THREE.CylinderGeometry(o.r, o.r, h, 14), hitMat);
        m.position.set(o.x, y0 + h / 2, o.z);
      } else {
        m = new THREE.Mesh(new THREE.BoxGeometry(o.maxX - o.minX, h, o.maxZ - o.minZ), hitMat);
        m.position.set((o.minX + o.maxX) / 2, y0 + h / 2, (o.minZ + o.maxZ) / 2);
      }
      m.userData.hitKind = o.kind || "";
      world.add(m); addHit(m);
    }
  }

  /* ===== Sculta GLB props: 1 piece per kind, placed 1:1 on its obstacle ===== */

  function buildProps() {
    U.propRoots = [];
    var P = U.props || [];
    if (!P.length || typeof document === 'undefined') return;
    import('../vendor/jsm/loaders/GLTFLoader.js').then(function (mod) {
      var loader = new mod.GLTFLoader();
      P.forEach(function (p) {
        loader.load('./props/' + p.kind + '.glb', function (g) {
          var root = g.scene || g.scenes[0]; if (!root) return;
          root.name = 'prop-' + p.kind;
          root.position.set(p.x, p.y, p.z); root.rotation.y = p.ry || 0;
          root.traverse(function (o) { if (o.isMesh) { o.castShadow = false; o.receiveShadow = false; o.updateMatrix(); } });
          world.add(root); U.propRoots.push(root);
        }, undefined, function () {});
      });
    }).catch(function () {});
  }

  /* ===== build entry ===== */

  function buildMap(ctx) {
    THREE = ctx.THREE; MAP = ctx.MAP; world = ctx.world; fixtures = ctx.fixtures; SM_FX = ctx.SM_FX || null;
    TAU = ctx.TAU; rand = ctx.rand; cvs = ctx.cvs; mkTex = ctx.mkTex; addNormal = ctx.addNormal; chamferBox = ctx.chamferBox; addHit = ctx.addHit;
    T = {}; MT = {}; X = {};
    U.t = 0; U.frozen = null; U.tick = null; U.flick.length = 0; U.beams.length = 0; U.papers.length = 0;
    U.puddles = []; U.dust = null; U.dummyDust = null; U.props = []; U.propRoots = [];
    if (SM_FX) { SM_FX.sway.length = 0; SM_FX.flicker.length = 0; SM_FX.dust = null; SM_FX.fog = null; }
    _q = new THREE.Quaternion(); _p = new THREE.Vector3(); _e = new THREE.Euler(); _v = new THREE.Vector3();
    OBS = MAP.obstacles || [];
    buildTextures();
    buildMaterials();
    X.box = makeInst(new THREE.BoxGeometry(1, 1, 1), MT.matte);
    X.cyl = makeInst(new THREE.CylinderGeometry(1, 1, 1, 10, 1), MT.metal);
    X.plank = makeInst(new THREE.BoxGeometry(1, 1, 1), MT.wood);
    buildSky();
    buildGround();
    buildShell();
    buildObstacleProps();
    buildLights();
    buildFx();
    X.box.flush(); X.cyl.flush(); X.plank.flush();
    buildObstacleHits(ctx);
    /* Sculta 试水 3 件：各 1 件 GLB，坐标与对应障碍 bbox 中心 1:1（同 kind 其余仍程序化/无） */
    U.props = [
      { kind: 'field-bench', x: 11.8, y: 0, z: 5.65, ry: 0 },
      { kind: 'ammo-crate', x: 12.2, y: 0, z: 4.75, ry: 0.0 },
      { kind: 'ruin-locker', x: 12.1, y: 0, z: 0.7, ry: 0 }
    ];
    buildProps();
  }

  M["ashworth-ruin"] = { id: "ashworth-ruin", version: 1, data: DATA, build: buildMap };
})();
