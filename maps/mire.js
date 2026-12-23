/* maps/mire.js — Ashworth Mire（沼泽渔村废码头）
   阶段 2：程序化贴图 + 场景视觉（全部 canvas 生成，零外部图片/CDN）。
   经典脚本：加载后注册到 window.__MAP_MODULES__["mire"]。
   坐标：x 向东（右）为正，z 向南（下）为正；36 x 34 m，边界 x ±18 / z ±17。单位米。
   碰撞只认 data.play.obstacles（与阶段 1 完全一致）；build(ctx) 只做视觉，不参与移动碰撞。
   浅水/泥地：DATA.shallow 同步进 DATA.visual.shallow；makeMap 经 MAP.visual 暴露，build 只做视觉。
   灯光：只 push 到 ctx.fixtures 池（引擎最多点亮最近 6 盏），本模块不创建任何 PointLight。
   reducedEffects：SM_FX 驱动 + body.reduced-effects 观察；冻结闪烁/呼吸/水纹/薄雾/尘埃。 */
(function () {
  "use strict";
  var M = (window.__MAP_MODULES__ = window.__MAP_MODULES__ || {});
  var cvs, rand, TAU;
  var O = [];
  function box(kind, minX, maxX, minZ, maxZ) {
    O.push({ type: "box", kind: kind, minX: minX, maxX: maxX, minZ: minZ, maxZ: maxZ });
  }
  function circle(kind, x, z, r) {
    O.push({ type: "circle", kind: kind, x: x, z: z, r: r });
  }
  function innerPosts(kind, minX, maxX, minZ, maxZ, inset, r) {
    circle(kind, minX + inset, minZ + inset, r);
    circle(kind, maxX - inset, minZ + inset, r);
    circle(kind, minX + inset, maxZ - inset, r);
    circle(kind, maxX - inset, maxZ - inset, r);
  }
  function edgePosts(kind, ax, az, bx, bz, half, ts, r) {
    var dx = bx - ax, dz = bz - az, len = Math.sqrt(dx * dx + dz * dz);
    var px = -dz / len, pz = dx / len;
    for (var i = 0; i < ts.length; i++) {
      var cx = ax + dx * ts[i], cz = az + dz * ts[i];
      circle(kind, Math.round((cx + px * half) * 1000) / 1000, Math.round((cz + pz * half) * 1000) / 1000, r);
      circle(kind, Math.round((cx - px * half) * 1000) / 1000, Math.round((cz - pz * half) * 1000) / 1000, r);
    }
  }

  /* ============================================================
     0) 深水（不可进入；全部写入 obstacles，贴东边界闭合）
     ============================================================ */
  box("deep-water", 10.8, 18.0, -17.0, -12.0);  /* 东北水湾 */
  box("deep-water", 13.2, 18.0, -12.2, 12.2);   /* 东侧主水域 */
  box("deep-water", 12.2, 18.0, -3.4, 0.8);     /* 骨岛东侧水汊 */
  box("deep-water", 14.4, 18.0, 12.0, 17.0);    /* 东南水湾 */

  /* ============================================================
     1) 左上高脚木屋群（3 栋；立柱圆都落在 footprint 内，不额外缩窄通道）
     ============================================================ */
  box("stilt-house", -18.0, -13.6, -15.1, -11.4);
  innerPosts("stilt-post", -18.0, -13.6, -15.1, -11.4, 0.22, 0.22);
  box("stilt-house", -11.8, -7.2, -15.0, -10.8);
  innerPosts("stilt-post", -11.8, -7.2, -15.0, -10.8, 0.22, 0.22);
  box("stilt-house", -18.0, -13.8, -9.0, -5.4);
  innerPosts("stilt-post", -18.0, -13.8, -9.0, -5.4, 0.22, 0.22);

  /* ============================================================
     2) 左下木摊位/棚屋（3 个；1.8 m 门洞；最西贴边界，无西侧死缝）
     ============================================================ */
  box("stall", -18.0, -15.0, 7.4, 11.6);
  innerPosts("stall-post", -18.0, -15.0, 7.4, 11.6, 0.20, 0.20);
  box("stall", -13.2, -10.0, 7.0, 11.8);
  innerPosts("stall-post", -13.2, -10.0, 7.0, 11.8, 0.20, 0.20);
  box("stall", -8.2, -5.0, 7.6, 11.2);
  innerPosts("stall-post", -8.2, -5.0, 7.6, 11.2, 0.20, 0.20);

  /* ============================================================
     3) 上中/远处雾中屋群（2 栋；中间 2.0 m 门洞；屋后 2.0–2.3 m 走廊）
     ============================================================ */
  box("fog-house", -2.2, 2.6, -14.7, -11.8);
  innerPosts("fog-post", -2.2, 2.6, -14.7, -11.8, 0.22, 0.22);
  box("fog-house", 4.6, 8.8, -15.0, -12.0);
  innerPosts("fog-post", 4.6, 8.8, -15.0, -12.0, 0.22, 0.22);

  /* ============================================================
     4) 木箱（全部贴靠父障碍，不制造独立窄缝）
     ============================================================ */
  box("crate", -9.0, -8.0, -10.8, -9.8);   /* 贴高脚屋 B 南侧 */
  box("crate", -7.8, -6.8, 6.6, 7.6);      /* 贴摊位 3 北侧 */
  box("crate", 4.8, 5.8, -12.0, -11.0);    /* 贴雾屋 B 南侧，距远栈桥边桩 ≥1.8m */

  /* ============================================================
     5) 中央斜向长木栈道 + 远处栈桥：边缘桩 = 碰撞边界
        主线 A(-4.4,5.0) -> B(4.8,-6.2)，净宽 3.2 m，桩间净宽 2.9 m
        远段 B(4.8,-6.2) -> C(8.4,-9.0)，净宽 2.8 m，桩间净宽 2.52 m
     ============================================================ */
  edgePosts("boardwalk-edge", -4.4, 5.0, 4.8, -6.2, 1.6, [0.10, 0.26, 0.42, 0.58, 0.74, 0.90], 0.15);
  edgePosts("boardwalk-edge", 4.8, -6.2, 8.4, -9.0, 1.4, [0.35, 0.72], 0.14);

  /* ============================================================
     6) 中右骨图腾/木桩小岛（中央地标 + 绕圈障碍）
        圆 r=2.0；东侧水汊 x=12.2 留 2.4 m 通道；南侧距渔船 2.0 m
     ============================================================ */
  circle("bone-islet", 7.8, 1.2, 2.0);
  circle("bone-totem", 7.8, 1.2, 0.35);

  /* ============================================================
     7) 渔船与前景破船（全部为 box obstacle）
     ============================================================ */
  box("fishing-boat", 10.8, 13.8, 5.2, 8.8);   /* 水边停泊渔船（跨浅水/深水边） */
  box("fishing-boat", 14.6, 17.4, -8.2, -4.2); /* 深水内停泊渔船（不可达，纯障碍/布景） */
  box("wreck-boat", 2.8, 7.8, 14.2, 17.0);     /* 前景破船，贴南边界，不挡出生点 */

  /* 浅水/泥地视觉区：可走，不写入 obstacles；同步到 visual.shallow 供 build 读取。
     makeMap 只透传 desc.visual；build 里再挂同引用到 MAP.shallow（运行时别名，不改碰撞）。 */
  var SHALLOW = [
    { name: "east-marsh", rect: { minX: 8.6, maxX: 14.0, minZ: -12.0, maxZ: 12.2 } }
  ];

  var DATA = {
    version: 1,
    id: "mire",
    name: "Ashworth Mire",
    shallow: SHALLOW,
    visual: { mode: "mire-stage2", shallow: SHALLOW },
    env: {
      background: "#06131c",
      fog: { color: "#0c2630", density: 0.017 },
      ambient: { color: "#6f8ea0", intensity: 1.0 },
      hemi: { sky: "#86aec4", ground: "#1b2b2f", intensity: 0.78 }
    },
    play: {
      playerBounds: { minX: -18.0, maxX: 18.0, minZ: -17.0, maxZ: 17.0 },
      enemyBounds: { minX: -18.0, maxX: 18.0, minZ: -17.0, maxZ: 17.0 },
      playerSpawn: { x: -14.1, y: 0.0, z: 14.5 },
      floor: { bands: [{ to: 1000000000.0, y: 0 }] },
      obstacles: O,
      spawnZones: [
        { name: "fog-back", rect: { minX: -1.6, maxX: 0.8, minZ: -16.4, maxZ: -15.3 }, weight: 2 },
        { name: "far-dock", rect: { minX: 9.35, maxX: 10.25, minZ: -14.3, maxZ: -12.7 }, weight: 2 },
        { name: "boat-back", rect: { minX: 11.0, maxX: 12.4, minZ: 3.2, maxZ: 4.6 }, weight: 2 },
        { name: "bone-back", rect: { minX: 10.35, maxX: 11.65, minZ: -1.2, maxZ: 1.6 }, weight: 1 },
        { name: "stilt-back", rect: { minX: -10.0, maxX: -8.0, minZ: -16.4, maxZ: -15.6 }, weight: 2 }
      ]
    }
  };

  var DECKS = [
    { ax: -4.4, az: 5.0, bx: 4.8, bz: -6.2, w: 3.2, name: "main" },
    { ax: 4.8, az: -6.2, bx: 8.4, bz: -9.0, w: 2.8, name: "far" }
  ];

  var MIRE_FX = {
    t: 0, flick: [], sway: [], breathe: [], waterMats: [], mistMats: [],
    dust: null, dummyDust: null, mistTex: null, deepTex: null, shallowTex: null,
    frozen: null, tick: null, __mo: null, stats: null
  };

  /* ============================================================
     程序化 canvas 贴图（全部在本模块内生成，无外部图片/CDN）
     ============================================================ */
  function texMireSky() {
    var c = cvs(1024, 512), x = c.getContext("2d"), i, g;
    g = x.createLinearGradient(0, 0, 0, 512);
    g.addColorStop(0, "#02070e"); g.addColorStop(0.34, "#071724");
    g.addColorStop(0.68, "#0d2a37"); g.addColorStop(1, "#17434e");
    x.fillStyle = g; x.fillRect(0, 0, 1024, 512);
    for (i = 0; i < 170; i++) {
      x.fillStyle = "rgba(195,225,238," + rand(0.10, 0.65).toFixed(2) + ")";
      x.beginPath(); x.arc(rand(0, 1024), rand(0, 300), rand(0.4, 1.5), 0, TAU); x.fill();
    }
    for (i = 0; i < 30; i++) {
      var cx = rand(0, 1024), cy = rand(50, 370), rx = rand(90, 230), ry = rand(16, 50);
      var cg = x.createRadialGradient(cx, cy, 0, cx, cy, rx);
      cg.addColorStop(0, "rgba(32,68,86," + rand(0.10, 0.24).toFixed(2) + ")");
      cg.addColorStop(1, "rgba(10,25,36,0)");
      x.save(); x.translate(cx, cy); x.scale(1, ry / rx); x.translate(-cx, -cy);
      x.fillStyle = cg; x.beginPath(); x.arc(cx, cy, rx, 0, TAU); x.fill(); x.restore();
    }
    var mx = 760, my = 132, mr = 44;
    var mg = x.createRadialGradient(mx, my, mr * 0.4, mx, my, mr * 5.4);
    mg.addColorStop(0, "rgba(185,225,240,0.38)"); mg.addColorStop(0.35, "rgba(110,170,200,0.16)"); mg.addColorStop(1, "rgba(40,90,120,0)");
    x.fillStyle = mg; x.beginPath(); x.arc(mx, my, mr * 5.4, 0, TAU); x.fill();
    x.fillStyle = "#d9e8ef"; x.beginPath(); x.arc(mx, my, mr, 0, TAU); x.fill();
    x.fillStyle = "rgba(118,148,166,0.30)";
    [[-12, -8, 9], [9, 6, 7], [-4, 14, 5], [16, -14, 4], [4, -18, 3]].forEach(function (p) {
      x.beginPath(); x.arc(mx + p[0], my + p[1], p[2], 0, TAU); x.fill();
    });
    return c;
  }

  function texMud() {
    var c = cvs(512, 512), x = c.getContext("2d"), i;
    x.fillStyle = "#1b292a"; x.fillRect(0, 0, 512, 512);
    var cols = ["#142224", "#243431", "#2a3b36", "#182f34", "#1f3032"];
    for (i = 0; i < 150; i++) {
      var px = rand(0, 512), py = rand(0, 512), r = rand(24, 110);
      var g = x.createRadialGradient(px, py, 0, px, py, r);
      g.addColorStop(0, cols[i % cols.length]); g.addColorStop(1, "rgba(20,34,36,0)");
      x.globalAlpha = rand(0.18, 0.45); x.fillStyle = g;
      x.beginPath(); x.ellipse(px, py, r, r * rand(0.45, 0.9), rand(0, TAU), 0, TAU); x.fill();
    }
    x.globalAlpha = 1;
    for (i = 0; i < 46; i++) {
      var sx = rand(0, 512), sy = rand(0, 512), sr = rand(220, 420), sa = rand(0, TAU), sl = rand(50, 160);
      x.strokeStyle = "rgba(95,132,140," + rand(0.04, 0.12).toFixed(2) + ")"; x.lineWidth = rand(1, 3);
      x.beginPath(); x.arc(sx, sy, sr, sa, sa + sl / sr); x.stroke();
    }
    for (i = 0; i < 26; i++) {
      x.fillStyle = "rgba(70,108,118," + rand(0.10, 0.24).toFixed(2) + ")";
      x.beginPath(); x.ellipse(rand(0, 512), rand(0, 512), rand(14, 58), rand(6, 22), rand(0, TAU), 0, TAU); x.fill();
    }
    for (i = 0; i < 160; i++) {
      x.fillStyle = "rgba(8,16,18," + rand(0.15, 0.4).toFixed(2) + ")";
      x.beginPath(); x.arc(rand(0, 512), rand(0, 512), rand(0.8, 3.2), 0, TAU); x.fill();
    }
    return c;
  }

  function texPlankWet() {
    var c = cvs(512, 512), x = c.getContext("2d"), i, r;
    x.fillStyle = "#211a16"; x.fillRect(0, 0, 512, 512);
    var rows = 16, ph = 512 / rows;
    for (r = 0; r < rows; r++) {
      var y0 = r * ph, tone = ["#3a2c21", "#463527", "#2f251e", "#3f2f23", "#352a21"][r % 5];
      x.fillStyle = tone; x.fillRect(0, y0 + 1, 512, ph - 2);
      x.fillStyle = "rgba(12,9,7,0.9)"; x.fillRect(0, y0, 512, 2.2);
      for (i = 0; i < 18; i++) {
        x.strokeStyle = "rgba(" + (i % 2 ? "110,86,62" : "18,13,10") + "," + rand(0.10, 0.28).toFixed(2) + ")";
        x.lineWidth = rand(0.6, 1.8); x.beginPath();
        var gy = y0 + rand(4, ph - 4), gx = rand(0, 512), gl = rand(30, 150);
        x.moveTo(gx, gy); x.lineTo(gx + gl, gy + rand(-1.5, 1.5)); x.stroke();
      }
      var jx = rand(40, 470); x.fillStyle = "rgba(10,8,6,0.85)"; x.fillRect(jx, y0, 2, ph);
      x.fillStyle = "rgba(185,205,214,0.55)"; x.fillRect(jx - 4, y0 + 8, 2, 2); x.fillRect(jx + 4, y0 + 8, 2, 2);
      for (i = 0; i < 5; i++) {
        x.fillStyle = "rgba(135,178,198," + rand(0.05, 0.14).toFixed(2) + ")";
        x.fillRect(rand(0, 512), y0 + rand(3, ph - 5), rand(20, 95), rand(1, 3.2));
      }
    }
    for (i = 0; i < 7; i++) {
      var px = rand(0, 512), py = rand(0, 512), pr = rand(20, 70);
      var g = x.createRadialGradient(px, py, 0, px, py, pr);
      g.addColorStop(0, "rgba(110,160,180,0.15)"); g.addColorStop(1, "rgba(110,160,180,0)");
      x.fillStyle = g; x.beginPath(); x.ellipse(px, py, pr, pr * 0.4, 0, 0, TAU); x.fill();
    }
    return c;
  }

  function texWallPlank() {
    var c = cvs(256, 256), x = c.getContext("2d"), i, b;
    x.fillStyle = "#1a2a31"; x.fillRect(0, 0, 256, 256);
    for (b = 0; b < 16; b++) {
      var x0 = b * 16;
      x.fillStyle = ["#22343b", "#1c2d35", "#263a41", "#192a31", "#20343b"][b % 5];
      x.fillRect(x0 + 0.8, 0, 14.4, 256);
      x.fillStyle = "rgba(8,14,18,0.9)"; x.fillRect(x0, 0, 1.5, 256);
      x.fillStyle = "rgba(112,144,156,0.16)"; x.fillRect(x0 + 2, 0, 1, 256);
      for (i = 0; i < 5; i++) {
        x.strokeStyle = "rgba(" + (i % 2 ? "12,18,20" : "95,126,136") + "," + rand(0.10, 0.25).toFixed(2) + ")";
        x.lineWidth = 1; x.beginPath(); var gx = x0 + rand(3, 13), gy = rand(0, 256), gl = rand(30, 110);
        x.moveTo(gx, gy); x.lineTo(gx + rand(-1, 1), Math.min(256, gy + gl)); x.stroke();
      }
    }
    x.fillStyle = "rgba(12,17,18,0.55)"; x.fillRect(0, 60, 256, 4); x.fillRect(0, 186, 256, 4);
    for (i = 0; i < 12; i++) {
      x.fillStyle = "rgba(68,104,86," + rand(0.08, 0.22).toFixed(2) + ")";
      x.fillRect(rand(0, 256), rand(140, 256), rand(6, 26), rand(10, 44));
    }
    return c;
  }

  function texRoofMetal() {
    var c = cvs(256, 256), x = c.getContext("2d"), i, b;
    for (b = 0; b < 32; b++) {
      var x0 = b * 8, g = x.createLinearGradient(x0, 0, x0 + 8, 0);
      g.addColorStop(0, "#1a2b35"); g.addColorStop(0.35, "#3d5864"); g.addColorStop(0.62, "#263d48"); g.addColorStop(1, "#14242c");
      x.fillStyle = g; x.fillRect(x0, 0, 8, 256);
    }
    for (i = 0; i < 40; i++) {
      x.fillStyle = "rgba(116,74,48," + rand(0.06, 0.22).toFixed(2) + ")";
      x.fillRect(rand(0, 256), rand(0, 256), rand(2, 12), rand(12, 80));
    }
    for (i = 0; i < 24; i++) {
      x.fillStyle = "rgba(155,198,214," + rand(0.05, 0.15).toFixed(2) + ")";
      x.fillRect(rand(0, 256), rand(0, 256), rand(1, 4), rand(18, 90));
    }
    x.fillStyle = "rgba(8,14,18,0.35)"; x.fillRect(0, 0, 256, 6);
    return c;
  }

  function texRoofSlate() {
    var c = cvs(256, 256), x = c.getContext("2d"), r, b;
    x.fillStyle = "#11222b"; x.fillRect(0, 0, 256, 256);
    for (r = 0; r < 8; r++) {
      var y0 = r * 32, off = (r % 2) * 16;
      for (b = -1; b < 9; b++) {
        var x0 = b * 32 + off;
        x.fillStyle = ["#1a2f39", "#162a34", "#1e3540", "#142630"][(r + b + 16) % 4];
        x.fillRect(x0 + 1, y0 + 1, 30, 30);
        x.fillStyle = "rgba(6,12,16,0.85)"; x.fillRect(x0, y0, 1.5, 32); x.fillRect(x0, y0, 32, 1.5);
        x.fillStyle = "rgba(110,150,166,0.14)"; x.fillRect(x0 + 2, y0 + 2, 26, 1);
      }
    }
    return c;
  }

  function texWindowWarm() {
    var c = cvs(128, 128), x = c.getContext("2d"), g, i;
    x.fillStyle = "#140d08"; x.fillRect(0, 0, 128, 128);
    g = x.createLinearGradient(0, 14, 0, 114);
    g.addColorStop(0, "#ffe0a0"); g.addColorStop(0.45, "#f2a44a"); g.addColorStop(1, "#9c451c");
    x.fillStyle = g; x.fillRect(12, 12, 104, 104);
    x.fillStyle = "rgba(60,25,10,0.55)"; x.fillRect(12, 12, 18, 104); x.fillRect(98, 12, 18, 104);
    x.fillStyle = "rgba(158,72,26,0.7)"; x.fillRect(50, 12, 28, 104); x.fillRect(12, 60, 104, 6);
    for (i = 0; i < 8; i++) { x.fillStyle = "rgba(255,235,190," + rand(0.05, 0.18).toFixed(2) + ")"; x.fillRect(rand(25, 95), rand(18, 100), rand(4, 16), rand(2, 8)); }
    x.strokeStyle = "#20130c"; x.lineWidth = 10; x.strokeRect(5, 5, 118, 118);
    x.strokeStyle = "#0d0906"; x.lineWidth = 6; x.beginPath(); x.moveTo(64, 8); x.lineTo(64, 120); x.moveTo(8, 64); x.lineTo(120, 64); x.stroke();
    return c;
  }

  function texGlow() {
    var c = cvs(128, 128), x = c.getContext("2d");
    var g = x.createRadialGradient(64, 64, 0, 64, 64, 64);
    g.addColorStop(0, "rgba(255,255,255,1)"); g.addColorStop(0.22, "rgba(255,255,255,0.62)");
    g.addColorStop(0.55, "rgba(255,255,255,0.16)"); g.addColorStop(1, "rgba(255,255,255,0)");
    x.fillStyle = g; x.fillRect(0, 0, 128, 128);
    return c;
  }
  function texNet() {
    var c = cvs(256, 256), x = c.getContext("2d"), i;
    x.clearRect(0, 0, 256, 256);
    x.lineCap = "round";
    for (i = -256; i < 512; i += 20) {
      x.strokeStyle = "rgba(145,140,116,0.72)"; x.lineWidth = 2.2;
      x.beginPath(); x.moveTo(i, 0); x.lineTo(i + 256, 256); x.stroke();
      x.beginPath(); x.moveTo(i + 256, 0); x.lineTo(i, 256); x.stroke();
    }
    x.strokeStyle = "rgba(186,176,140,0.9)"; x.lineWidth = 5; x.strokeRect(4, 4, 248, 248);
    for (i = 0; i < 22; i++) {
      x.fillStyle = "rgba(205,196,160,0.75)"; x.beginPath(); x.arc(rand(12, 244), rand(12, 244), rand(1.5, 3), 0, TAU); x.fill();
    }
    x.fillStyle = "rgba(20,34,36,0.22)"; x.fillRect(0, 0, 256, 256);
    return c;
  }

  function texWaterDeep() {
    var c = cvs(512, 512), x = c.getContext("2d"), i, k;
    x.fillStyle = "#04161f"; x.fillRect(0, 0, 512, 512);
    for (i = 0; i < 80; i++) {
      var px = rand(0, 512), py = rand(0, 512), r = rand(30, 130);
      var g = x.createRadialGradient(px, py, 0, px, py, r);
      g.addColorStop(0, i % 2 ? "rgba(10,42,58,0.55)" : "rgba(2,12,18,0.65)");
      g.addColorStop(1, "rgba(4,22,31,0)");
      x.fillStyle = g; x.beginPath(); x.ellipse(px, py, r, r * rand(0.3, 0.65), rand(0, TAU), 0, TAU); x.fill();
    }
    for (i = 0; i < 90; i++) {
      x.strokeStyle = "rgba(48,116,140," + rand(0.10, 0.34).toFixed(2) + ")"; x.lineWidth = rand(1, 2.6);
      var sx = rand(0, 512), sy = rand(0, 512), sw = rand(26, 120), sh = rand(3, 12);
      x.beginPath(); x.ellipse(sx, sy, sw, sh, rand(-0.2, 0.2), Math.PI * 1.05, Math.PI * 1.95); x.stroke();
    }
    for (i = 0; i < 34; i++) {
      var gx = rand(0, 512), gy = rand(0, 512), n = 5 + Math.floor(rand(0, 6));
      for (k = 0; k < n; k++) {
        x.fillStyle = "rgba(160,208,226," + rand(0.10, 0.34).toFixed(2) + ")";
        x.fillRect(gx + rand(-26, 26), gy + rand(-8, 8), rand(3, 15), rand(1, 2.4));
      }
    }
    return c;
  }

  function texWaterShallow() {
    var c = cvs(512, 512), x = c.getContext("2d"), i;
    x.fillStyle = "#1e4a51"; x.fillRect(0, 0, 512, 512);
    for (i = 0; i < 90; i++) {
      var px = rand(0, 512), py = rand(0, 512), r = rand(30, 120);
      var g = x.createRadialGradient(px, py, 0, px, py, r);
      g.addColorStop(0, i % 3 === 0 ? "rgba(62,112,112,0.42)" : (i % 3 === 1 ? "rgba(20,56,64,0.45)" : "rgba(48,92,98,0.35)"));
      g.addColorStop(1, "rgba(30,74,81,0)");
      x.fillStyle = g; x.beginPath(); x.ellipse(px, py, r, r * rand(0.35, 0.7), rand(0, TAU), 0, TAU); x.fill();
    }
    for (i = 0; i < 60; i++) {
      x.strokeStyle = "rgba(128,177,178," + rand(0.10, 0.28).toFixed(2) + ")"; x.lineWidth = rand(1, 2.2);
      var sx = rand(0, 512), sy = rand(0, 512), sw = rand(22, 90), sh = rand(2, 8);
      x.beginPath(); x.ellipse(sx, sy, sw, sh, rand(-0.2, 0.2), 0, Math.PI * 2); x.stroke();
    }
    for (i = 0; i < 40; i++) {
      x.fillStyle = "rgba(22,34,28," + rand(0.14, 0.34).toFixed(2) + ")";
      x.beginPath(); x.ellipse(rand(0, 512), rand(0, 512), rand(10, 46), rand(4, 14), rand(0, TAU), 0, TAU); x.fill();
    }
    return c;
  }

  function texReed() {
    var c = cvs(128, 256), x = c.getContext("2d"), i;
    x.clearRect(0, 0, 128, 256);
    var cols = ["#3c5f55", "#4b7161", "#2f4d49", "#567a63", "#3a5a50"];
    for (i = 0; i < 13; i++) {
      var bx = 64 + rand(-24, 24), tx = bx + rand(-34, 34), ty = rand(14, 96), w = rand(2.2, 4.6);
      x.strokeStyle = cols[i % cols.length]; x.lineWidth = w; x.lineCap = "round";
      x.beginPath(); x.moveTo(bx, 256); x.quadraticCurveTo(bx + (tx - bx) * 0.35, 160, tx, ty); x.stroke();
      if (i % 4 === 0) {
        x.fillStyle = "#5a4431"; x.beginPath(); x.ellipse(tx, ty + 8, 3.4, 11, rand(-0.4, 0.4), 0, TAU); x.fill();
      }
    }
    x.fillStyle = "rgba(14,28,28,0.55)"; x.beginPath(); x.ellipse(64, 251, 38, 7, 0, 0, TAU); x.fill();
    return c;
  }

  function texBone() {
    var c = cvs(256, 256), x = c.getContext("2d"), i;
    x.fillStyle = "#c9c0a6"; x.fillRect(0, 0, 256, 256);
    for (i = 0; i < 40; i++) {
      var px = rand(0, 256), py = rand(0, 256), pr = rand(16, 70);
      var g = x.createRadialGradient(px, py, 0, px, py, pr);
      g.addColorStop(0, i % 2 ? "rgba(92,82,64,0.24)" : "rgba(235,228,205,0.28)"); g.addColorStop(1, "rgba(190,180,155,0)");
      x.fillStyle = g; x.beginPath(); x.arc(px, py, pr, 0, TAU); x.fill();
    }
    for (i = 0; i < 16; i++) {
      x.strokeStyle = "rgba(70,62,48," + rand(0.25, 0.5).toFixed(2) + ")"; x.lineWidth = rand(0.8, 2.2);
      x.beginPath(); var sx = rand(0, 256), sy = rand(0, 256);
      x.moveTo(sx, sy); x.lineTo(sx + rand(-18, 18), sy + rand(12, 46)); x.lineTo(sx + rand(-28, 28), sy + rand(46, 84)); x.stroke();
    }
    return c;
  }

  function texTarp() {
    var c = cvs(256, 256), x = c.getContext("2d"), i;
    x.clearRect(0, 0, 256, 256);
    x.fillStyle = "#2d3e47"; x.beginPath();
    x.moveTo(10, 24); x.lineTo(70, 8); x.lineTo(148, 18); x.lineTo(226, 6); x.lineTo(246, 72); x.lineTo(232, 150); x.lineTo(246, 238); x.lineTo(184, 232); x.lineTo(116, 246); x.lineTo(48, 226); x.lineTo(14, 236); x.lineTo(22, 156); x.lineTo(6, 84); x.closePath(); x.fill();
    x.strokeStyle = "rgba(140,170,180,0.18)"; x.lineWidth = 1.4;
    for (i = 0; i < 16; i++) { x.beginPath(); x.moveTo(0, i * 16); x.lineTo(256, i * 16 + rand(-4, 4)); x.stroke(); }
    for (i = 0; i < 16; i++) { x.beginPath(); x.moveTo(i * 16, 0); x.lineTo(i * 16 + rand(-4, 4), 256); x.stroke(); }
    x.fillStyle = "rgba(9,16,20,0.45)";
    for (i = 0; i < 14; i++) { x.beginPath(); x.ellipse(rand(24, 232), rand(24, 232), rand(8, 28), rand(5, 18), rand(0, TAU), 0, TAU); x.fill(); }
    x.globalCompositeOperation = "destination-out";
    for (i = 0; i < 9; i++) { x.beginPath(); x.ellipse(rand(24, 232), rand(24, 232), rand(4, 16), rand(3, 12), rand(0, TAU), 0, TAU); x.fill(); }
    x.globalCompositeOperation = "source-over";
    return c;
  }

  function texHull() {
    var c = cvs(512, 512), x = c.getContext("2d"), i, r;
    x.fillStyle = "#122028"; x.fillRect(0, 0, 512, 512);
    var rows = 14, ph = 512 / rows;
    for (r = 0; r < rows; r++) {
      var y0 = r * ph;
      x.fillStyle = ["#1d3039", "#243a43", "#172831", "#20353e"][r % 4]; x.fillRect(0, y0 + 1, 512, ph - 2);
      x.fillStyle = "rgba(5,10,14,0.92)"; x.fillRect(0, y0, 512, 2.4);
      for (i = 0; i < 14; i++) {
        x.strokeStyle = "rgba(" + (i % 2 ? "90,128,142" : "8,16,20") + "," + rand(0.10, 0.28).toFixed(2) + ")";
        x.lineWidth = rand(0.6, 1.7); x.beginPath(); var gy = y0 + rand(4, ph - 4), gx = rand(0, 512), gl = rand(30, 130);
        x.moveTo(gx, gy); x.lineTo(gx + gl, gy + rand(-1, 1)); x.stroke();
      }
      for (i = 0; i < 3; i++) { x.fillStyle = "rgba(130,180,200," + rand(0.05, 0.14).toFixed(2) + ")"; x.fillRect(rand(0, 512), y0 + rand(4, ph - 5), rand(18, 90), rand(1, 2.6)); }
    }
    for (i = 0; i < 26; i++) { x.fillStyle = "rgba(58,92,66," + rand(0.10, 0.28).toFixed(2) + ")"; x.beginPath(); x.ellipse(rand(0, 512), rand(380, 512), rand(12, 48), rand(5, 16), 0, 0, TAU); x.fill(); }
    return c;
  }

  function texMist() {
    var c = cvs(512, 256), x = c.getContext("2d"), i;
    x.clearRect(0, 0, 512, 256);
    for (i = 0; i < 54; i++) {
      var px = rand(-40, 552), py = rand(60, 196), pr = rand(36, 120);
      var g = x.createRadialGradient(px, py, 0, px, py, pr);
      g.addColorStop(0, "rgba(185,215,226," + rand(0.10, 0.24).toFixed(2) + ")");
      g.addColorStop(0.55, "rgba(130,175,195,0.08)");
      g.addColorStop(1, "rgba(110,150,170,0)");
      x.fillStyle = g; x.beginPath(); x.ellipse(px, py, pr, pr * 0.55, 0, 0, TAU); x.fill();
    }
    var vg = x.createLinearGradient(0, 0, 512, 0);
    vg.addColorStop(0, "rgba(0,0,0,0)"); vg.addColorStop(0.18, "rgba(0,0,0,1)"); vg.addColorStop(0.82, "rgba(0,0,0,1)"); vg.addColorStop(1, "rgba(0,0,0,0)");
    x.globalCompositeOperation = "destination-in"; x.fillStyle = vg; x.fillRect(0, 0, 512, 256); x.globalCompositeOperation = "source-over";
    return c;
  }

  function texCrate() {
    var c = cvs(128, 128), x = c.getContext("2d"), i;
    x.fillStyle = "#3f2f22"; x.fillRect(0, 0, 128, 128);
    for (i = 0; i < 5; i++) {
      x.fillStyle = i % 2 ? "#4a3829" : "#3b2c20"; x.fillRect(0, i * 25.6 + 1, 128, 23.6);
      x.fillStyle = "rgba(10,8,6,0.85)"; x.fillRect(0, i * 25.6, 128, 2);
    }
    x.strokeStyle = "#281d15"; x.lineWidth = 10; x.strokeRect(5, 5, 118, 118);
    x.strokeStyle = "#57422f"; x.lineWidth = 7; x.beginPath(); x.moveTo(10, 118); x.lineTo(118, 10); x.stroke();
    x.fillStyle = "rgba(180,160,120,0.5)";
    [[12, 12], [116, 12], [12, 116], [116, 116]].forEach(function (p) { x.beginPath(); x.arc(p[0], p[1], 2.5, 0, TAU); x.fill(); });
    return c;
  }

  function texSheen() {
    var c = cvs(256, 256), x = c.getContext("2d"), i;
    x.clearRect(0, 0, 256, 256);
    for (i = 0; i < 16; i++) {
      var px = rand(10, 246), w = rand(4, 20);
      var g = x.createLinearGradient(px - w, 0, px + w, 0);
      g.addColorStop(0, "rgba(190,225,240,0)"); g.addColorStop(0.5, "rgba(190,225,240," + rand(0.08, 0.24).toFixed(2) + ")"); g.addColorStop(1, "rgba(190,225,240,0)");
      x.fillStyle = g; x.fillRect(px - w, rand(-40, 100), w * 2, rand(100, 260));
    }
    return c;
  }
  /* ============================================================
     场景建造：全部视觉，不改 MAP.obstacles / 移动碰撞
     ============================================================ */
  function buildMireScene(ctx) {
    cvs = ctx.cvs; rand = ctx.rand; TAU = ctx.TAU;
    var THREE = ctx.THREE, MAP = ctx.MAP, world = ctx.world, fixtures = ctx.fixtures, mkTex = ctx.mkTex, SM_FX = ctx.SM_FX || null;
    var B = MAP.enemyBounds, W = B.maxX - B.minX, D = B.maxZ - B.minZ;
    var cx = (B.minX + B.maxX) / 2, cz = (B.minZ + B.maxZ) / 2;
    var SHALLOW = (MAP.visual && MAP.visual.shallow) || MAP.shallow || DATA.shallow || [];
    MAP.shallow = SHALLOW;

    var stats = { meshes: 0, triangles: 0, geometries: 0, materials: 0, textures: 0, fixtures: 0, sprites: 0, lines: 0, points: 0, instances: 0, lights: 0 };
    var geoIds = {};
    MIRE_FX.t = 0; MIRE_FX.flick.length = 0; MIRE_FX.sway.length = 0; MIRE_FX.breathe.length = 0;
    MIRE_FX.waterMats.length = 0; MIRE_FX.mistMats.length = 0;
    MIRE_FX.dust = null; MIRE_FX.dummyDust = null; MIRE_FX.mistTex = null; MIRE_FX.deepTex = null; MIRE_FX.shallowTex = null;
    MIRE_FX.frozen = null; MIRE_FX.tick = null;
    if (MIRE_FX.__mo) { try { MIRE_FX.__mo.disconnect(); } catch (e) {} MIRE_FX.__mo = null; }

    function tex(canvas, rx, ry) { stats.textures++; return mkTex(canvas, rx === undefined ? 1 : rx, ry === undefined ? 1 : ry); }
    function std(o) { stats.materials++; return new THREE.MeshStandardMaterial(o); }
    function bas(o) { stats.materials++; return new THREE.MeshBasicMaterial(o); }
    function countGeo(geo) { if (geo && !geoIds[geo.uuid]) { geoIds[geo.uuid] = 1; stats.geometries++; } }
    function triCount(geo) { return geo.index ? geo.index.count / 3 : (geo.attributes.position ? geo.attributes.position.count / 3 : 0); }
    function addMesh(geo, mat, x, y, z, ry, rx, rz, parent, instCount) {
      countGeo(geo);
      var m = new THREE.Mesh(geo, mat);
      m.position.set(x || 0, y || 0, z || 0);
      if (ry) m.rotation.y = ry; if (rx) m.rotation.x = rx; if (rz) m.rotation.z = rz;
      (parent || world).add(m);
      stats.meshes++;
      stats.triangles += Math.round(triCount(geo) * (instCount || 1));
      if (instCount) stats.instances += instCount;
      return m;
    }
    function addSprite(mat, x, y, z, sx, sy, parent) {
      stats.materials++;
      var s = new THREE.Sprite(mat);
      s.position.set(x, y, z); s.scale.set(sx, sy, 1);
      (parent || world).add(s);
      stats.sprites++; stats.triangles += 2;
      return s;
    }
    function addLine(pts, color, opacity, parent) {
      var g = new THREE.BufferGeometry().setFromPoints(pts);
      var m = new THREE.LineBasicMaterial({ color: color, transparent: true, opacity: opacity === undefined ? 0.7 : opacity });
      stats.materials++; stats.lines++;
      var l = new THREE.Line(g, m); (parent || world).add(l); return l;
    }
    function addFixture(x, y, z, c, i, d) {
      var f = { p: new THREE.Vector3(x, y, z), c: c, i: i, d: d };
      fixtures.push(f); stats.fixtures++; return f;
    }
    function glowSprite(color, opacity, scale, x, y, z, parent) {
      var m = new THREE.SpriteMaterial({ map: T.glow, color: color, transparent: true, opacity: opacity, depthWrite: false, blending: THREE.AdditiveBlending, fog: false });
      return addSprite(m, x, y, z, scale, scale, parent);
    }

    /* ---------------- textures & shared materials ---------------- */
    var TC = {
      sky: texMireSky(), mud: texMud(), plank: texPlankWet(), wall: texWallPlank(),
      roofMetal: texRoofMetal(), roofSlate: texRoofSlate(), window: texWindowWarm(), glow: texGlow(),
      net: texNet(), deep: texWaterDeep(), shallow: texWaterShallow(), reed: texReed(), bone: texBone(),
      tarp: texTarp(), hull: texHull(), mist: texMist(), crate: texCrate(), sheen: texSheen()
    };
    var T = {
      sky: tex(TC.sky, 1, 1), mud: tex(TC.mud, 7, 7), wall: tex(TC.wall, 2, 1),
      roofMetal: tex(TC.roofMetal, 2, 1), roofSlate: tex(TC.roofSlate, 2, 2),
      window: tex(TC.window, 1, 1), glow: tex(TC.glow, 1, 1), net: tex(TC.net, 1, 1),
      deep: tex(TC.deep, 3, 3), shallow: tex(TC.shallow, 3, 3), reed: tex(TC.reed, 1, 1),
      bone: tex(TC.bone, 1, 1), tarp: tex(TC.tarp, 1, 1), hull: tex(TC.hull, 2, 1),
      mist: tex(TC.mist, 2, 1), crate: tex(TC.crate, 1, 1), sheen: tex(TC.sheen, 1, 1)
    };
    MIRE_FX.deepTex = T.deep; MIRE_FX.shallowTex = T.shallow; MIRE_FX.mistTex = T.mist;
    T.plankPlatform = tex(TC.plank, 2, 2);

    var MT = {
      woodDark: std({ color: 0x2b241e, roughness: 0.94 }),
      woodWet: std({ color: 0x3c2e22, roughness: 0.62, metalness: 0.12 }),
      rope: std({ color: 0x8e7f64, roughness: 0.96 }),
      bone: std({ map: T.bone, color: 0xe6dfc8, roughness: 0.82 }),
      mud: std({ map: T.mud, color: 0xb9c8c6, roughness: 0.95 }),
      rock: std({ map: T.mud, color: 0x7f9390, roughness: 0.96 }),
      wall: std({ map: T.wall, color: 0xd0dde0, roughness: 0.88 }),
      wallDark: std({ map: T.wall, color: 0x8ea3a9, roughness: 0.92 }),
      roofSlate: std({ map: T.roofSlate, color: 0xb6c8cc, roughness: 0.8 }),
      roofMetal: std({ map: T.roofMetal, color: 0xbacace, roughness: 0.7, metalness: 0.18 }),
      platform: std({ map: T.plankPlatform, color: 0xa7b6b8, roughness: 0.58, metalness: 0.16 }),
      crate: std({ map: T.crate, color: 0xc8baa6, roughness: 0.9 }),
      hull: std({ map: T.hull, color: 0xb2c4ca, roughness: 0.58, metalness: 0.12 }),
      tarp: std({ map: T.tarp, color: 0xa9bcc2, roughness: 0.92, transparent: true, alphaTest: 0.25, side: THREE.DoubleSide }),
      window: bas({ map: T.window }),
      net: std({ map: T.net, color: 0x7f8f8f, transparent: true, opacity: 0.86, alphaTest: 0.15, side: THREE.DoubleSide, roughness: 0.9, depthWrite: false }),
      door: std({ color: 0x17130f, roughness: 0.9 }),
      lanternBody: bas({ color: 0xffd58f }),
      sheen: bas({ map: T.sheen, color: 0xa7d8e8, transparent: true, opacity: 0.16, depthWrite: false, blending: THREE.AdditiveBlending })
    };
    /* 栈道面：湿木板贴图按长度调整重复度 */
    T.plankTopMain = tex(TC.plank, 1, 3.0);
    T.plankTopFar = tex(TC.plank, 1, 1.1);
    MT.deckTopMain = std({ map: T.plankTopMain, color: 0xc4d3d6, roughness: 0.34, metalness: 0.24 });
    MT.deckTopFar = std({ map: T.plankTopFar, color: 0xbac9cc, roughness: 0.36, metalness: 0.22 });
    MT.deckSide = std({ map: T.plankPlatform, color: 0x76888e, roughness: 0.62, metalness: 0.14 });
    MT.deckTop = std({ map: T.plankPlatform, color: 0xb7c7ca, roughness: 0.38, metalness: 0.2 });
    MT.deep = std({ map: T.deep, color: 0xd2e2e8, roughness: 0.18, metalness: 0.42 });
    MT.shallow = std({ map: T.shallow, color: 0xd0e4e6, roughness: 0.2, metalness: 0.2, transparent: true, opacity: 0.72, depthWrite: false });
    MT.puddle = std({ color: 0x123541, roughness: 0.06, metalness: 0.55, transparent: true, opacity: 0.55, depthWrite: false });
    MT.reed = std({ map: T.reed, transparent: true, alphaTest: 0.35, side: THREE.DoubleSide, roughness: 0.9, color: 0xa8c4b2 });
    MIRE_FX.waterMats.push(T.deep, T.shallow);

    /* ---------------- generic builders ---------------- */
    function addLantern(x, y, z, scale, opt) {
      var s = scale || 1, o = opt || {};
      addMesh(new THREE.CylinderGeometry(0.012, 0.012, 0.30 * s, 5), MT.rope, x, y + 0.24 * s, z);
      addMesh(new THREE.BoxGeometry(0.16 * s, 0.24 * s, 0.16 * s), MT.lanternBody, x, y, z);
      addMesh(new THREE.BoxGeometry(0.20 * s, 0.035 * s, 0.20 * s), MT.woodDark, x, y + 0.135 * s, z);
      addMesh(new THREE.BoxGeometry(0.20 * s, 0.035 * s, 0.20 * s), MT.woodDark, x, y - 0.135 * s, z);
      var halo = glowSprite(0xffb35a, 0.36, 1.9 * s, x, y, z);
      var f = addFixture(x, y, z, 0xffb65a, o.i || 8.2, o.d || 10.5);
      MIRE_FX.flick.push({ f: f, halo: halo.material, haloBase: halo.material.opacity, spd: rand(4.5, 7.5), ph: rand(0, TAU), amp: 0.14 });
      return f;
    }

    function addWindowGlow(x, y, z, w, h, i, d, color) {
      addMesh(new THREE.PlaneGeometry(w || 0.62, h || 0.78), MT.window, x, y, z);
      var halo = glowSprite(color || 0xffb45e, 0.24, 1.55, x, y, z + 0.08);
      var f = addFixture(x, y, z + 0.36, color || 0xffb45e, i || 4.2, d || 8.5);
      MIRE_FX.flick.push({ f: f, halo: halo.material, haloBase: halo.material.opacity, spd: rand(1.8, 3.2), ph: rand(0, TAU), amp: 0.08 });
      return f;
    }

    function gableRoof(rx, ry, rz, w, d, rise, roofMat, gableMat, over) {
      var a = w / 2 + (over === undefined ? 0.28 : over), dd = d + (over === undefined ? 0.28 : over) * 2;
      var L = Math.sqrt(a * a + rise * rise), ang = Math.atan2(rise, a);
      addMesh(new THREE.BoxGeometry(L, 0.10, dd), roofMat, rx - a / 2, ry + rise / 2, rz, 0, 0, ang);
      addMesh(new THREE.BoxGeometry(L, 0.10, dd), roofMat, rx + a / 2, ry + rise / 2, rz, 0, 0, -ang);
      addMesh(new THREE.BoxGeometry(0.16, 0.10, dd + 0.06), roofMat, rx, ry + rise + 0.03, rz);
      var sh = new THREE.Shape(); sh.moveTo(-w / 2, 0); sh.lineTo(w / 2, 0); sh.lineTo(0, rise); sh.closePath();
      var gg = new THREE.ShapeGeometry(sh);
      addMesh(gg, gableMat, rx, ry, rz + d / 2 + 0.012);
      addMesh(gg, gableMat, rx, ry, rz - d / 2 - 0.012, Math.PI);
    }

    function buildHouse(cfg) {
      var r = cfg.rect, hx = (r.minX + r.maxX) / 2, hz = (r.minZ + r.maxZ) / 2;
      var w = r.maxX - r.minX, d = r.maxZ - r.minZ, inset = cfg.inset || 0.25;
      var wVis = w - inset * 2, dVis = d - inset * 2;
      var pY = cfg.platformY, wallH = cfg.wallH, wallTop = pY + wallH + 0.05;
      var posts = MAP.obstacles.filter(function (o) {
        return o.type === "circle" && o.kind === cfg.postKind && o.x >= r.minX - 0.01 && o.x <= r.maxX + 0.01 && o.z >= r.minZ - 0.01 && o.z <= r.maxZ + 0.01;
      });
      var i;
      for (i = 0; i < posts.length; i++) {
        var po = posts[i];
        addMesh(new THREE.CylinderGeometry(po.r, po.r * 1.06, pY + 0.10, 8), cfg.postMat, po.x, (pY + 0.10) / 2, po.z);
      }
      addMesh(new THREE.BoxGeometry(w + 0.08, 0.14, d + 0.08), MT.platform, hx, pY, hz);
      addMesh(new THREE.BoxGeometry(wVis + 0.20, 0.09, 0.09), cfg.postMat, hx, pY - 0.42, r.maxZ - 0.26);
      addMesh(new THREE.BoxGeometry(0.09, 0.09, dVis + 0.20), cfg.postMat, r.minX + 0.26, pY - 0.42, hz);
      addMesh(new THREE.BoxGeometry(wVis, wallH, dVis), cfg.wallMat, hx, pY + wallH / 2 + 0.05, hz);
      gableRoof(hx, wallTop, hz, wVis, dVis, cfg.roofRise, cfg.roofMat, cfg.wallMat, 0.28);
      var doorH = Math.min(1.35, wallH - 0.22);
      addMesh(new THREE.PlaneGeometry(0.62, doorH), MT.door, hx + (cfg.doorDx || 0), pY + 0.07 + doorH / 2, hz + dVis / 2 + 0.022);
      var wins = cfg.windows || [];
      for (i = 0; i < wins.length; i++) {
        var wn = wins[i];
        addWindowGlow(hx + wn.dx, pY + wallH * 0.64, hz + dVis / 2 + 0.03, 0.62, 0.78, cfg.winI || 4.2, cfg.winD || 8.5, cfg.winColor || 0xffb45e);
      }
      if (cfg.lantern) addLantern(cfg.lantern.x, cfg.lantern.y, cfg.lantern.z, cfg.lantern.s || 1, { i: cfg.lanI || 8.2, d: cfg.lanD || 10.5 });
      if (cfg.ladder) {
        for (i = 0; i < 3; i++) {
          addMesh(new THREE.BoxGeometry(0.55, 0.08, 0.26), MT.woodWet, hx + (cfg.doorDx || 0), 0.26 + i * 0.30, r.maxZ - 0.24 - i * 0.02);
        }
      }
      if (cfg.net) {
        var nm = addMesh(new THREE.PlaneGeometry(cfg.net.w, cfg.net.h), MT.net, cfg.net.x, cfg.net.y, cfg.net.z, cfg.net.ry || 0);
        MIRE_FX.sway.push({ node: nm.rotation, base: 0, amp: 0.035, spd: rand(0.7, 1.1), ph: rand(0, TAU) });
      }
    }

    function buildStall(cfg) {
      var r = cfg.rect, sx = (r.minX + r.maxX) / 2, sz = (r.minZ + r.maxZ) / 2;
      var w = r.maxX - r.minX, d = r.maxZ - r.minZ, i;
      var posts = MAP.obstacles.filter(function (o) {
        return o.type === "circle" && o.kind === "stall-post" && o.x >= r.minX - 0.01 && o.x <= r.maxX + 0.01 && o.z >= r.minZ - 0.01 && o.z <= r.maxZ + 0.01;
      });
      for (i = 0; i < posts.length; i++) {
        var po = posts[i];
        addMesh(new THREE.CylinderGeometry(po.r, po.r * 1.05, 2.02, 8), MT.woodDark, po.x, 1.01, po.z);
      }
      addMesh(new THREE.BoxGeometry(w - 0.62, 0.95, d - 0.78), MT.crate, sx, 0.50, sz);
      addMesh(new THREE.BoxGeometry(w - 0.42, 0.09, d - 0.58), MT.woodWet, sx, 1.00, sz);
      addMesh(new THREE.BoxGeometry(w - 0.55, 1.18, 0.16), MT.woodDark, sx, 1.12, sz - d / 2 + 0.36);
      addMesh(new THREE.BoxGeometry(w + 0.22, 0.10, d + 0.26), MT.roofMetal, sx, 2.10, sz, 0, 0, cfg.tilt || 0);
      addMesh(new THREE.BoxGeometry(w + 0.10, 0.08, 0.10), MT.woodDark, sx, 2.03, sz + d / 2 + 0.06);
      addLantern(sx, 1.82, sz + d * 0.25, 1.0, { i: 8.8, d: 10.5 });
      addMesh(new THREE.BoxGeometry(0.46, 0.42, 0.46), MT.crate, sx - 0.42, 1.26, sz + 0.10, 0.12);
      addMesh(new THREE.BoxGeometry(0.40, 0.36, 0.40), MT.crate, sx + 0.38, 1.23, sz - 0.10, -0.18);
    }

    function makeHullGeo(w, l, h) {
      var s = new THREE.Shape();
      s.moveTo(0, l * 0.5);
      s.lineTo(-w * 0.30, l * 0.30); s.lineTo(-w * 0.50, l * 0.02); s.lineTo(-w * 0.46, -l * 0.30); s.lineTo(-w * 0.36, -l * 0.5);
      s.lineTo(w * 0.36, -l * 0.5); s.lineTo(w * 0.46, -l * 0.30); s.lineTo(w * 0.50, l * 0.02); s.lineTo(w * 0.30, l * 0.30);
      s.closePath();
      var g = new THREE.ExtrudeGeometry(s, { depth: h, bevelEnabled: false, steps: 1, curveSegments: 1 });
      g.rotateX(-Math.PI / 2);
      g.computeVertexNormals();
      return g;
    }

    function buildBoat(cfg) {
      var g = new THREE.Group(); g.position.set(cfg.x, 0, cfg.z); g.rotation.y = cfg.ry || 0; world.add(g);
      var w = cfg.w, l = cfg.l, h = cfg.h;
      addMesh(makeHullGeo(w, l, h), [MT.deckTop, MT.hull], 0, cfg.y || 0.03, 0, 0, 0, 0, g);
      /* cabin */
      var cz0 = l * 0.19;
      addMesh(new THREE.BoxGeometry(w * 0.46, 0.56, l * 0.27), MT.wallDark, 0, h + 0.28, cz0, 0, 0, 0, g);
      addMesh(new THREE.BoxGeometry(w * 0.52, 0.07, l * 0.31), MT.woodDark, 0, h + 0.59, cz0, 0, 0, 0, g);
      if (!cfg.wreck) {
        addMesh(new THREE.PlaneGeometry(0.34, 0.28), MT.window, 0, h + 0.34, cz0 + l * 0.135 + 0.012, 0, 0, 0, g);
        if (cfg.lit) {
          glowSprite(0xffb45e, 0.24, 1.05, 0, h + 0.36, cz0 + l * 0.135 + 0.10, g);
          addFixture(cfg.x, h + 0.36, cfg.z + cz0 + l * 0.135 + 0.22, 0xffb35a, 3.4, 7.0);
        }
      }
      if (!cfg.wreck) {
        /* mast + boom + rigging */
        addMesh(new THREE.CylinderGeometry(0.045, 0.055, 2.7, 7), MT.woodDark, 0, h + 1.35, -l * 0.10, 0, 0, 0, g);
        addMesh(new THREE.CylinderGeometry(0.028, 0.032, 1.65, 6), MT.woodDark, 0, h + 1.80, l * 0.02, 0, 0.95, 0, g);
        addLine([new THREE.Vector3(0, h + 2.62, -l * 0.10), new THREE.Vector3(0, h + 0.10, -l * 0.50)], 0x9a8b6e, 0.7, g);
        addLine([new THREE.Vector3(0, h + 2.55, -l * 0.10), new THREE.Vector3(w * 0.36, h + 0.10, l * 0.44)], 0x8e8066, 0.65, g);
        addLine([new THREE.Vector3(0, h + 2.55, -l * 0.10), new THREE.Vector3(-w * 0.36, h + 0.10, l * 0.44)], 0x8e8066, 0.65, g);
      } else {
        addMesh(new THREE.CylinderGeometry(0.06, 0.075, 0.85, 6), MT.woodDark, 0.1, h + 0.42, -l * 0.18, 0, 0, 0.24, g);
        for (var rb = 0; rb < 4; rb++) {
          var side = rb % 2 ? 1 : -1, zz = -l * 0.30 + rb * (l * 0.20);
          addMesh(new THREE.BoxGeometry(0.09, 0.95, 0.12), MT.woodDark, side * w * 0.36, h + 0.38, zz, 0, 0, side * (0.18 + rb * 0.05), g);
        }
        addMesh(new THREE.BoxGeometry(0.12, 0.08, l * 0.46), MT.woodWet, 0.08, h + 0.36, l * 0.14, 0.12, 0, 0, g);
      }
      /* torn tarp */
      addMesh(new THREE.PlaneGeometry(w * (cfg.wreck ? 0.78 : 0.62), l * (cfg.wreck ? 0.42 : 0.34), 4, 3), MT.tarp, 0.0, h + 0.19, l * 0.14, 0.04, -Math.PI / 2 + 0.07, 0, g);
      if (!cfg.wreck) {
        addMesh(new THREE.BoxGeometry(0.42, 0.38, 0.42), MT.crate, -w * 0.16, h + 0.20, -l * 0.26, 0.2, 0, 0, g);
        addMesh(new THREE.BoxGeometry(0.36, 0.32, 0.36), MT.crate, w * 0.16, h + 0.17, -l * 0.28, -0.15, 0, 0, g);
      }
    }

    function addSkull(x, y, z, sc, parent) {
      sc = sc || 1;
      addMesh(new THREE.SphereGeometry(0.17 * sc, 8, 6), MT.bone, x, y, z, 0, 0, 0, parent);
      addMesh(new THREE.BoxGeometry(0.16 * sc, 0.12 * sc, 0.14 * sc), MT.bone, x, y - 0.17 * sc, z + 0.03 * sc, 0, 0, 0, parent);
      addMesh(new THREE.ConeGeometry(0.055 * sc, 0.50 * sc, 6), MT.bone, x - 0.22 * sc, y + 0.14 * sc, z, 0, 0, 1.24, parent);
      addMesh(new THREE.ConeGeometry(0.055 * sc, 0.50 * sc, 6), MT.bone, x + 0.22 * sc, y + 0.14 * sc, z, 0, 0, -1.24, parent);
    }

    function buildBoneIslet() {
      var bo = null, i;
      for (i = 0; i < MAP.obstacles.length; i++) if (MAP.obstacles[i].kind === "bone-islet") bo = MAP.obstacles[i];
      var bx = bo ? bo.x : 7.8, bz = bo ? bo.z : 1.2, br = bo ? bo.r : 2.0;
      addMesh(new THREE.CylinderGeometry(br, br, 0.28, 32), MT.rock, bx, 0.14, bz);
      addMesh(new THREE.CylinderGeometry(br * 0.86, br * 0.90, 0.06, 32), MT.mud, bx, 0.30, bz);
      var N = 12;
      for (i = 0; i < N; i++) {
        var a = (i / N) * TAU + 0.18, rr = br * 0.86, hh = 0.62 + (i % 3) * 0.22;
        var sx = bx + Math.cos(a) * rr, sz = bz + Math.sin(a) * rr;
        addMesh(new THREE.CylinderGeometry(0.085, 0.105, hh, 6), MT.woodDark, sx, 0.30 + hh / 2, sz);
        if (i % 3 === 0) addSkull(sx, 0.30 + hh + 0.13, sz, 0.62);
      }
      /* central totem */
      addMesh(new THREE.CylinderGeometry(0.38, 0.42, 0.46, 10), MT.woodDark, bx, 0.53, bz);
      addMesh(new THREE.CylinderGeometry(0.24, 0.27, 2.05, 8), MT.woodWet, bx, 1.74, bz);
      addMesh(new THREE.CylinderGeometry(0.31, 0.31, 0.16, 8), MT.woodDark, bx, 2.20, bz);
      addSkull(bx, 2.95, bz, 1.55);
      addMesh(new THREE.BoxGeometry(0.12, 0.62, 0.04), MT.tarp, bx - 0.36, 2.25, bz + 0.04, 0, 0, 0.18);
      addMesh(new THREE.BoxGeometry(0.10, 0.48, 0.04), MT.tarp, bx + 0.34, 2.10, bz - 0.03, 0, 0, -0.22);
      /* large ribs */
      var ribs = [[1.12, -0.48, 0.25], [0.94, 0.02, -0.15], [1.22, 0.50, 0.12]];
      for (i = 0; i < ribs.length; i++) {
        var tg = new THREE.TorusGeometry(ribs[i][0], 0.06, 6, 16, Math.PI);
        addMesh(tg, MT.bone, bx, 0.36, bz + ribs[i][1], ribs[i][2]);
      }
      /* landmark glow ring + cool fixture + warm charm */
      var ringMat = bas({ color: 0x5fd8c5, transparent: true, opacity: 0.22, blending: THREE.AdditiveBlending, depthWrite: false, side: THREE.DoubleSide });
      var ring = addMesh(new THREE.RingGeometry(br * 0.62, br * 1.01, 36), ringMat, bx, 0.31, bz, 0, -Math.PI / 2);
      MIRE_FX.breathe.push({ mat: ringMat, base: 0.22, spd: 0.85, ph: 0.4 });
      var halo = glowSprite(0x72e0cc, 0.30, 3.6, bx, 3.05, bz);
      MIRE_FX.breathe.push({ mat: halo.material, base: 0.30, spd: 0.65, ph: 1.1 });
      addFixture(bx, 2.55, bz, 0x72e0cf, 7.5, 11.5);
      addLantern(bx - 1.32, 1.34, bz + 1.02, 0.78, { i: 4.6, d: 7.5 });
    }

    function addReeds(points) {
      var geo = new THREE.PlaneGeometry(0.78, 1.24);
      var count = points.length * 2;
      var im = new THREE.InstancedMesh(geo, MT.reed, count);
      var dummy = new THREE.Object3D(), n = 0;
      for (var i = 0; i < points.length; i++) {
        var sc = points[i][2] || rand(0.75, 1.15);
        for (var k = 0; k < 2; k++) {
          dummy.position.set(points[i][0] + rand(-0.14, 0.14), 0.60 * sc, points[i][1] + rand(-0.14, 0.14));
          dummy.rotation.set(0, k * Math.PI / 2 + rand(-0.35, 0.35), 0);
          dummy.scale.set(sc, sc, sc); dummy.updateMatrix();
          im.setMatrixAt(n++, dummy.matrix);
        }
      }
      im.instanceMatrix.needsUpdate = true; im.frustumCulled = false;
      world.add(im); countGeo(geo); stats.meshes++; stats.triangles += count * 2; stats.instances += count;
    }

    function addBarnacles(posts) {
      var geo = new THREE.TetrahedronGeometry(0.055, 0);
      var count = posts.length * 8;
      var mat = std({ color: 0xb7b19b, roughness: 0.95 });
      var im = new THREE.InstancedMesh(geo, mat, count);
      var dummy = new THREE.Object3D(), n = 0;
      for (var i = 0; i < posts.length; i++) {
        var po = posts[i];
        for (var k = 0; k < 8; k++) {
          var a = rand(0, TAU), y = rand(0.16, 1.02), rr = po.r + 0.03;
          dummy.position.set(po.x + Math.cos(a) * rr, y, po.z + Math.sin(a) * rr);
          dummy.rotation.set(rand(0, TAU), rand(0, TAU), rand(0, TAU));
          var s = rand(0.7, 1.4); dummy.scale.set(s, s * 0.8, s); dummy.updateMatrix();
          im.setMatrixAt(n++, dummy.matrix);
        }
      }
      im.instanceMatrix.needsUpdate = true; im.frustumCulled = false;
      world.add(im); countGeo(geo); stats.meshes++; stats.triangles += count * 4; stats.instances += count;
    }
    /* ============================================================
       1) 天穹 / 泥地 / 浅水 / 深水 / 积水
       ============================================================ */
    var skyMat = bas({ map: T.sky, side: THREE.BackSide, fog: false, depthWrite: false });
    var sky = addMesh(new THREE.SphereGeometry(185, 28, 14), skyMat, 0, 0, 0);
    sky.renderOrder = -10; sky.frustumCulled = false; sky.rotation.y = 2.05;

    addMesh(new THREE.PlaneGeometry(W + 8, D + 8), MT.mud, cx, -0.006, cz, 0, -Math.PI / 2);

    /* 浅水/泥地：由 DATA.visual.shallow 驱动，可走，仅视觉 */
    var si;
    for (si = 0; si < SHALLOW.length; si++) {
      var sr = SHALLOW[si].rect, sw = sr.maxX - sr.minX, sd = sr.maxZ - sr.minZ;
      addMesh(new THREE.PlaneGeometry(sw, sd), MT.shallow, (sr.minX + sr.maxX) / 2, 0.026, (sr.minZ + sr.maxZ) / 2, 0, -Math.PI / 2);
    }
    /* 深水：与 deep-water obstacles 同矩形，不透明盖在浅水之上 */
    var deeps = MAP.obstacles.filter(function (o) { return o.kind === "deep-water"; });
    for (si = 0; si < deeps.length; si++) {
      var dw = deeps[si], ww = dw.maxX - dw.minX, wd = dw.maxZ - dw.minZ;
      addMesh(new THREE.PlaneGeometry(ww, wd), MT.deep, (dw.minX + dw.maxX) / 2, 0.050 + si * 0.003, (dw.minZ + dw.maxZ) / 2, 0, -Math.PI / 2);
    }
    /* 可走区积水：湿反光 + 呼吸缩放（reducedEffects 冻结） */
    var puddles = [[-10.6, 3.1, 1.2, 0.62], [-1.8, 8.2, 1.4, 0.58], [-2.2, -8.6, 1.1, 0.60], [1.5, -9.8, 1.3, 0.56], [-12.0, 2.2, 0.9, 0.55], [6.0, 11.4, 1.25, 0.56], [9.45, 3.35, 0.85, 0.55]];
    for (si = 0; si < puddles.length; si++) {
      var pu = puddles[si];
      var pm = addMesh(new THREE.CircleGeometry(pu[2], 20), MT.puddle, pu[0], 0.024, pu[1], 0, -Math.PI / 2);
      pm.scale.set(1, pu[3], 1);
      MIRE_FX.breathe.push({ mesh: pm, sx: 1, sy: pu[3], amp: 0.035, spd: rand(0.5, 0.8), ph: rand(0, TAU) });
    }

    /* ============================================================
       2) 中央斜向长木栈道 + 远栈桥
       ============================================================ */
    var mainDeckLen = 0, di;
    for (di = 0; di < DECKS.length; di++) {
      var dk = DECKS[di], ddx = dk.bx - dk.ax, ddz = dk.bz - dk.az;
      var dLen = Math.sqrt(ddx * ddx + ddz * ddz);
      if (di === 0) mainDeckLen = dLen;
      var dg = new THREE.Group();
      dg.position.set((dk.ax + dk.bx) / 2, 0, (dk.az + dk.bz) / 2);
      dg.rotation.y = Math.atan2(ddx, ddz);
      addMesh(new THREE.BoxGeometry(dk.w, 0.14, dLen), MT.deckSide, 0, 0.075, 0, 0, 0, 0, dg);
      addMesh(new THREE.PlaneGeometry(dk.w - 0.04, dLen - 0.04), di === 0 ? MT.deckTopMain : MT.deckTopFar, 0, 0.151, 0, 0, -Math.PI / 2, 0, dg);
      addMesh(new THREE.BoxGeometry(0.11, 0.12, dLen), MT.woodWet, -dk.w / 2 + 0.035, 0.165, 0, 0, 0, 0, dg);
      addMesh(new THREE.BoxGeometry(0.11, 0.12, dLen), MT.woodWet, dk.w / 2 - 0.035, 0.165, 0, 0, 0, 0, dg);
      var sheenMat = bas({ map: T.sheen, color: 0xa7d8e8, transparent: true, opacity: 0.15, depthWrite: false, blending: THREE.AdditiveBlending, side: THREE.DoubleSide });
      addMesh(new THREE.PlaneGeometry(dk.w * 0.58, dLen * 0.92), sheenMat, 0.08, 0.158, 0, 0, -Math.PI / 2, 0, dg);
      MIRE_FX.breathe.push({ mat: sheenMat, base: 0.15, spd: 0.65 + di * 0.2, ph: 0.8 + di * 1.6 });
      world.add(dg);
    }
    /* 栈道边桩（与 obstacles 同位置）+ 藤壶 + 绳索 */
    var bwPosts = MAP.obstacles.filter(function (o) { return o.type === "circle" && o.kind === "boardwalk-edge"; });
    for (si = 0; si < bwPosts.length; si++) {
      var bp = bwPosts[si];
      addMesh(new THREE.CylinderGeometry(bp.r, bp.r * 1.06, 1.0, 8), MT.woodDark, bp.x, 0.5, bp.z);
      addMesh(new THREE.CylinderGeometry(bp.r * 0.72, bp.r * 0.82, 0.045, 8), MT.woodWet, bp.x, 1.018, bp.z);
    }
    addBarnacles(bwPosts.filter(function (p, k) { return k % 2 === 0; }));
    var ropePairs = 0;
    for (si = 0; si < bwPosts.length; si++) {
      for (var sj = si + 1; sj < bwPosts.length; sj++) {
        var dpx = bwPosts[si].x - bwPosts[sj].x, dpz = bwPosts[si].z - bwPosts[sj].z, dp = Math.sqrt(dpx * dpx + dpz * dpz);
        if (dp > 1.5 && dp < 2.5) {
          var pa = new THREE.Vector3(bwPosts[si].x, 1.02, bwPosts[si].z);
          var pb = new THREE.Vector3(bwPosts[sj].x, 1.02, bwPosts[sj].z);
          var pmd = pa.clone().add(pb).multiplyScalar(0.5); pmd.y = 0.86;
          var curve = new THREE.CatmullRomCurve3([pa, pmd, pb]);
          addMesh(new THREE.TubeGeometry(curve, 6, 0.022, 4, false), MT.rope, 0, 0, 0);
          ropePairs++;
        }
      }
    }

    /* ============================================================
       3) 左上高脚木屋群（SH1–SH3）
       ============================================================ */
    buildHouse({ rect: { minX: -18.0, maxX: -13.6, minZ: -15.1, maxZ: -11.4 }, postKind: "stilt-post", postMat: MT.woodDark, platformY: 1.14, wallH: 1.68, roofRise: 0.86, wallMat: MT.wall, roofMat: MT.roofSlate, doorDx: 0.55, windows: [{ dx: -0.68 }], lantern: { x: -13.95, y: 2.02, z: -11.32, s: 1.0 }, ladder: true, net: { x: -17.15, y: 1.72, z: -11.37, w: 1.06, h: 1.36, ry: 0 } });
    buildHouse({ rect: { minX: -11.8, maxX: -7.2, minZ: -15.0, maxZ: -10.8 }, postKind: "stilt-post", postMat: MT.woodDark, platformY: 1.16, wallH: 1.72, roofRise: 0.90, wallMat: MT.wall, roofMat: MT.roofSlate, doorDx: 0.55, windows: [{ dx: -0.68 }], lantern: { x: -7.48, y: 2.06, z: -10.68, s: 1.0 }, ladder: true, net: { x: -11.18, y: 1.74, z: -10.86, w: 1.10, h: 1.42, ry: 0 } });
    buildHouse({ rect: { minX: -18.0, maxX: -13.8, minZ: -9.0, maxZ: -5.4 }, postKind: "stilt-post", postMat: MT.woodDark, platformY: 1.12, wallH: 1.64, roofRise: 0.82, wallMat: MT.wall, roofMat: MT.roofSlate, doorDx: 0.52, windows: [{ dx: -0.70 }], lantern: { x: -14.0, y: 2.0, z: -5.28, s: 0.96 }, ladder: true, net: { x: -17.22, y: 1.70, z: -5.62, w: 1.0, h: 1.36, ry: 0 } });

    /* ============================================================
       4) 左下波纹棚顶摊位 / 棚屋（ST1–ST3）
       ============================================================ */
    buildStall({ rect: { minX: -18.0, maxX: -15.0, minZ: 7.4, maxZ: 11.6 }, tilt: 0.025 });
    buildStall({ rect: { minX: -13.2, maxX: -10.0, minZ: 7.0, maxZ: 11.8 }, tilt: -0.03 });
    buildStall({ rect: { minX: -8.2, maxX: -5.0, minZ: 7.6, maxZ: 11.2 }, tilt: 0.02 });

    /* ============================================================
       5) 上中 / 远处雾中屋群（FG-A / FG-B）+ 远景剪影
       ============================================================ */
    buildHouse({ rect: { minX: -2.2, maxX: 2.6, minZ: -14.7, maxZ: -11.8 }, inset: 0.22, postKind: "fog-post", postMat: MT.woodDark, platformY: 0.56, wallH: 1.56, roofRise: 0.72, wallMat: MT.wallDark, roofMat: MT.roofSlate, doorDx: 0.0, windows: [{ dx: -0.80 }, { dx: 0.82 }], lantern: { x: 2.28, y: 1.78, z: -11.70, s: 0.9 }, winI: 4.6, winD: 9.0, lanI: 7.4, lanD: 10.5 });
    buildHouse({ rect: { minX: 4.6, maxX: 8.8, minZ: -15.0, maxZ: -12.0 }, inset: 0.22, postKind: "fog-post", postMat: MT.woodDark, platformY: 0.58, wallH: 1.62, roofRise: 0.78, wallMat: MT.wallDark, roofMat: MT.roofSlate, doorDx: 0.0, windows: [{ dx: -0.66 }, { dx: 0.74 }], lantern: { x: 8.40, y: 1.80, z: -11.90, s: 0.9 }, winI: 4.8, winD: 9.0, lanI: 8.0, lanD: 10.5 });

    /* 北边界外远景屋群：纯背景剪影 + 暖窗点，不可达、无碰撞 */
    var bgMat = std({ color: 0x0c1a22, roughness: 1 });
    var bgRoof = std({ color: 0x09141b, roughness: 1 });
    var bgWin = bas({ color: 0xffb45e });
    var bgs = [[-9.2, -21.6, 3.8, 2.7, 3.0, 0.18], [-2.4, -22.8, 4.3, 2.9, 3.2, -0.10], [5.6, -21.4, 3.5, 2.5, 2.8, 0.12], [11.4, -20.4, 3.0, 2.2, 2.6, -0.16]];
    for (si = 0; si < bgs.length; si++) {
      var bgo = bgs[si];
      addMesh(new THREE.BoxGeometry(bgo[2], bgo[3], bgo[4]), bgMat, bgo[0], bgo[3] / 2, bgo[1], bgo[5]);
      addMesh(new THREE.BoxGeometry(bgo[2] + 0.6, 0.22, bgo[4] + 0.5), bgRoof, bgo[0], bgo[3] + 0.10, bgo[1], bgo[5]);
      addMesh(new THREE.PlaneGeometry(0.34, 0.42), bgWin, bgo[0] + 0.55, bgo[3] * 0.62, bgo[1] + 1.53, bgo[5]);
    }

    /* ============================================================
       6) 木箱（贴靠父障碍，视觉略缩进）
       ============================================================ */
    var crates = [[-8.5, -10.3, 0.95, 0.70, 0.95], [-7.3, 7.1, 0.95, 0.70, 0.95], [5.3, -11.5, 0.95, 0.70, 0.95]];
    for (si = 0; si < crates.length; si++) {
      var cr = crates[si];
      addMesh(new THREE.BoxGeometry(cr[2], cr[3], cr[4]), MT.crate, cr[0], cr[3] / 2, cr[1], (si - 1) * 0.09);
    }

    /* ============================================================
       7) 中右骨图腾 / 木桩小岛
       ============================================================ */
    buildBoneIslet();

    /* ============================================================
       8) 停泊渔船 2 艘 + 前景破船
       ============================================================ */
    buildBoat({ x: 12.3, z: 7.0, w: 2.55, l: 3.25, h: 0.62, y: 0.035, ry: 0, lit: true });
    buildBoat({ x: 16.0, z: -6.2, w: 2.40, l: 3.50, h: 0.58, y: 0.035, ry: 0, lit: false });
    buildBoat({ x: 5.3, z: 15.6, w: 2.15, l: 4.60, h: 0.48, y: 0.035, ry: Math.PI / 2, wreck: true });

    /* ============================================================
       9) 芦苇 / 水草（InstancedMesh，visual only）
       ============================================================ */
    /* 阶段 3 校验修正：东北湾 / 骨岛东侧水汊的水草移进深水边、骨岛东岸水草贴岛脚，
       避免水草视觉压窄 2.0 m（雾屋 B 东侧）与 2.4 m（骨岛东侧）通道、遮挡 far-dock / bone-back 刷怪区 */
    var reedPts = [
      [11.36, -12.7, 0.9], [11.4, -14.1, 1.0], [11.34, -15.5, 0.85], [11.42, -16.5, 0.95],
      [12.75, -11.2, 1.0], [12.9, -9.6, 0.95], [12.78, -4.0, 1.05], [12.74, -2.95, 0.85], [12.76, -1.25, 0.88],
      [12.86, 1.55, 1.0], [12.92, 4.25, 0.95], [13.0, 9.55, 1.05], [13.86, 10.6, 0.9], [14.02, 12.55, 1.0],
      [14.0, 13.85, 0.95], [13.72, 15.75, 1.05], [12.72, -3.25, 0.8], [12.74, 0.55, 0.82],
      [6.02, 2.72, 0.8], [6.02, -0.2, 0.82], [9.08, -0.42, 0.86], [9.12, 2.82, 0.8]
    ];
    addReeds(reedPts);

    /* ============================================================
       10) 薄雾 / 尘埃（reducedEffects 冻结）
       ============================================================ */
    var mists = [[0.0, -12.2, 17, 7.2, 1.0, 0.115], [11.8, -2.5, 12.5, 10.0, 0.66, 0.10], [-2.0, 7.4, 16, 7.0, 0.82, 0.08], [4.2, -17.6, 22, 6.2, 1.15, 0.13]];
    for (si = 0; si < mists.length; si++) {
      var mi = mists[si];
      var miMat = bas({ map: T.mist, color: 0x9fc6d6, transparent: true, opacity: mi[5], depthWrite: false, side: THREE.DoubleSide });
      addMesh(new THREE.PlaneGeometry(mi[2], mi[3]), miMat, mi[0], mi[4], mi[1], 0, -Math.PI / 2);
      MIRE_FX.mistMats.push({ mat: miMat, base: mi[5], spd: rand(0.25, 0.5), ph: rand(0, TAU) });
    }

    var DUST_N = 150, dpos = new Float32Array(DUST_N * 3);
    for (si = 0; si < DUST_N; si++) {
      dpos[si * 3] = rand(-17.2, 17.2); dpos[si * 3 + 1] = rand(0.35, 3.8); dpos[si * 3 + 2] = rand(-16.2, 16.2);
    }
    var dgeo = new THREE.BufferGeometry(); dgeo.setAttribute("position", new THREE.BufferAttribute(dpos, 3));
    var dmat = new THREE.PointsMaterial({ map: T.glow, color: 0xa8d8e8, size: 0.05, transparent: true, opacity: 0.32, depthWrite: false, sizeAttenuation: true, blending: THREE.AdditiveBlending });
    stats.materials++;
    var dust = new THREE.Points(dgeo, dmat); dust.frustumCulled = false; world.add(dust); stats.points += DUST_N;
    MIRE_FX.dust = dust;

    var dg2 = new THREE.BufferGeometry(); dg2.setAttribute("position", new THREE.BufferAttribute(new Float32Array(3), 3));
    var dummyMat = new THREE.PointsMaterial({ size: 0.01, transparent: true, opacity: 0 });
    var dummyDust = new THREE.Points(dg2, dummyMat); dummyDust.frustumCulled = false; MIRE_FX.dummyDust = dummyDust;

    /* ============================================================
       11) 每帧动画 + reducedEffects 冻结（借用 SM_FX 驱动钩子）
       ============================================================ */
    function reduced() {
      try { return document.body.classList.contains("reduced-effects"); } catch (e) { return false; }
    }

    window.updateMireFX = function (dt) {
      MIRE_FX.t += dt; var t = MIRE_FX.t, i;
      for (i = 0; i < MIRE_FX.flick.length; i++) {
        var fl = MIRE_FX.flick[i], s = 0.5 + 0.5 * Math.sin(t * fl.spd + fl.ph);
        fl.f.k = 1 - fl.amp * s;
        if (fl.halo) fl.halo.opacity = fl.haloBase * (0.86 + 0.14 * (1 - s));
      }
      for (i = 0; i < MIRE_FX.sway.length; i++) {
        var sw2 = MIRE_FX.sway[i];
        sw2.node.z = sw2.base + Math.sin(t * sw2.spd + sw2.ph) * sw2.amp;
      }
      for (i = 0; i < MIRE_FX.breathe.length; i++) {
        var br = MIRE_FX.breathe[i], q = 0.5 + 0.5 * Math.sin(t * br.spd + br.ph);
        if (br.mat) br.mat.opacity = br.base * (0.72 + 0.28 * q);
        if (br.mesh) {
          var kk = 1 + (br.amp || 0.03) * Math.sin(t * br.spd + br.ph);
          br.mesh.scale.set((br.sx || 1) * kk, (br.sy || 1) * kk, 1);
        }
      }
      if (T.deep) { T.deep.offset.x = (t * 0.006) % 1; T.deep.offset.y = Math.sin(t * 0.22) * 0.012; }
      if (T.shallow) { T.shallow.offset.x = (-t * 0.004) % 1; T.shallow.offset.y = Math.cos(t * 0.18) * 0.010; }
      if (T.mist) { T.mist.offset.x = (t * 0.005) % 1; }
      for (i = 0; i < MIRE_FX.mistMats.length; i++) {
        var mm = MIRE_FX.mistMats[i];
        mm.mat.opacity = mm.base * (0.78 + 0.22 * (0.5 + 0.5 * Math.sin(t * mm.spd + mm.ph)));
      }
    };

    function freezeMire(state) {
      MIRE_FX.frozen = state; var i;
      if (state) {
        if (SM_FX) SM_FX.dust = MIRE_FX.dummyDust;
        for (i = 0; i < MIRE_FX.flick.length; i++) {
          var fl = MIRE_FX.flick[i]; fl.f.k = 1; if (fl.halo) fl.halo.opacity = fl.haloBase;
        }
        for (i = 0; i < MIRE_FX.sway.length; i++) MIRE_FX.sway[i].node.z = MIRE_FX.sway[i].base;
        for (i = 0; i < MIRE_FX.breathe.length; i++) {
          var br = MIRE_FX.breathe[i];
          if (br.mat) br.mat.opacity = br.base;
          if (br.mesh) br.mesh.scale.set(br.sx || 1, br.sy || 1, 1);
        }
        if (T.deep) T.deep.offset.set(0, 0);
        if (T.shallow) T.shallow.offset.set(0, 0);
        if (T.mist) T.mist.offset.set(0, 0);
        for (i = 0; i < MIRE_FX.mistMats.length; i++) MIRE_FX.mistMats[i].mat.opacity = MIRE_FX.mistMats[i].base;
      } else if (SM_FX) {
        SM_FX.dust = MIRE_FX.dust;
      }
    }

    MIRE_FX.tick = function () {
      var now = reduced();
      if (now !== MIRE_FX.frozen) freezeMire(now);
      if (now) return;
      if (window.updateMireFX) window.updateMireFX(1 / 60);
    };

    if (SM_FX && SM_FX.sway) {
      var sw = SM_FX.sway, q;
      for (q = sw.length - 1; q >= 0; q--) if (sw[q] && sw[q].__mire) sw.splice(q, 1);
      var node = { rotation: { z: 0 } }, _z = 0;
      Object.defineProperty(node.rotation, "z", {
        get: function () { return _z; },
        set: function (v) { _z = v; if (MIRE_FX.tick) MIRE_FX.tick(); }
      });
      sw.push({ __mire: true, node: node, base: 0, amp: 0, spd: 0, ph: 0 });
      SM_FX.dust = MIRE_FX.dust;
      SM_FX.fog = null;
      if (reduced()) freezeMire(true);
      try {
        var mo = new MutationObserver(function () { var now = reduced(); if (now !== MIRE_FX.frozen) freezeMire(now); });
        mo.observe(document.body, { attributes: true, attributeFilter: ["class"] });
        MIRE_FX.__mo = mo;
      } catch (e) {}
    }

    MIRE_FX.stats = stats;
    if (typeof location !== "undefined" && /[?&]probe=1/.test(location.search)) {
      window.__mireStats = stats;
      window.__mireFX = MIRE_FX;
    }
  }
  M["mire"] = {
    id: "mire",
    version: 1,
    data: DATA,
    build: function (ctx) { buildMireScene(ctx); }
  };
})();
