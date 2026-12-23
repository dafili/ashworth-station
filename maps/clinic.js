/* maps/clinic.js — Ashworth Clinic（废弃诊所）
   经典脚本：加载后注册到 window.__MAP_MODULES__["clinic"]。
   data 喂 makeMap；build(ctx) 只做视觉，碰撞始终走 MAP.obstacles。
   坐标：x 向东（右）为正，z 向南（下）为正；34 x 34 m，边界 ±17。单位米。
   ---- 阶段 2：程序化贴图 + 场景视觉（canvas 生成，零外部图片） ----
   约定：墙/楼梯井/大件/隔帘的视觉都与 MAP.obstacles 的矩形/circle 同位置同尺寸；
   隔帘可穿（帘布不进 obstacles、不进 hitTargets）；实光只来自 fixtures（引擎只点亮最近的 6 盏）。 */
(function () {
  "use strict";
  var M = (window.__MAP_MODULES__ = window.__MAP_MODULES__ || {});
  var cvs, rand, TAU;

  var DATA = {
  "version": 1,
  "id": "clinic",
  "name": "Ashworth Clinic",
  "env": {
    "background": "#1b2b28",
    "fog": {
      "color": "#16261f",
      "density": 0.016
    },
    "ambient": {
      "color": "#5a6e68",
      "intensity": 0.95
    },
    "hemi": {
      "sky": "#6f8a84",
      "ground": "#222d2a",
      "intensity": 0.82
    }
  },
  "play": {
    "playerBounds": {
      "minX": -17.0,
      "maxX": 17.0,
      "minZ": -17.0,
      "maxZ": 17.0
    },
    "enemyBounds": {
      "minX": -17.0,
      "maxX": 17.0,
      "minZ": -17.0,
      "maxZ": 17.0
    },
    "playerSpawn": {
      "x": -15.6,
      "y": 0.0,
      "z": 15.2
    },
    "floor": {
      "bands": [
        {
          "to": 1000000000.0,
          "y": 0
        }
      ]
    },
    "obstacles": [
      {
        "type": "box",
        "kind": "wall",
        "minX": -7.6,
        "maxX": -7.2,
        "minZ": -17.0,
        "maxZ": -1.2
      },
      {
        "type": "box",
        "kind": "wall",
        "minX": -7.6,
        "maxX": -7.2,
        "minZ": 0.6,
        "maxZ": 11.6
      },
      {
        "type": "box",
        "kind": "wall",
        "minX": -7.6,
        "maxX": -7.2,
        "minZ": 13.2,
        "maxZ": 17.0
      },
      {
        "type": "box",
        "kind": "wall",
        "minX": -17.0,
        "maxX": -12.8,
        "minZ": -17.0,
        "maxZ": -16.4
      },
      {
        "type": "box",
        "kind": "wall",
        "minX": -11.2,
        "maxX": -2.0,
        "minZ": -17.0,
        "maxZ": -16.4
      },
      {
        "type": "box",
        "kind": "wall",
        "minX": 2.0,
        "maxX": 17.0,
        "minZ": -17.0,
        "maxZ": -16.4
      },
      {
        "type": "box",
        "kind": "wall",
        "minX": 2.6,
        "maxX": 3.0,
        "minZ": -16.4,
        "maxZ": -9.6
      },
      {
        "type": "box",
        "kind": "wall",
        "minX": 2.6,
        "maxX": 3.0,
        "minZ": -8.0,
        "maxZ": -5.3
      },
      {
        "type": "box",
        "kind": "wall",
        "minX": 2.6,
        "maxX": 17.0,
        "minZ": -5.3,
        "maxZ": -4.9
      },
      {
        "type": "box",
        "kind": "wall",
        "minX": 2.6,
        "maxX": 3.0,
        "minZ": -4.9,
        "maxZ": 2.0
      },
      {
        "type": "box",
        "kind": "wall",
        "minX": 2.6,
        "maxX": 3.0,
        "minZ": 3.6,
        "maxZ": 4.9
      },
      {
        "type": "box",
        "kind": "wall",
        "minX": 2.6,
        "maxX": 4.0,
        "minZ": 4.9,
        "maxZ": 5.3
      },
      {
        "type": "box",
        "kind": "wall",
        "minX": 5.6,
        "maxX": 17.0,
        "minZ": 4.9,
        "maxZ": 5.3
      },
      {
        "type": "box",
        "kind": "wall",
        "minX": 2.6,
        "maxX": 3.0,
        "minZ": 5.3,
        "maxZ": 10.0
      },
      {
        "type": "box",
        "kind": "wall",
        "minX": 2.6,
        "maxX": 3.0,
        "minZ": 11.6,
        "maxZ": 17.0
      },
      {
        "type": "box",
        "kind": "wall",
        "minX": 16.6,
        "maxX": 17.0,
        "minZ": -16.4,
        "maxZ": 17.0
      },
      {
        "type": "box",
        "kind": "wall",
        "minX": -17.0,
        "maxX": 17.0,
        "minZ": 16.6,
        "maxZ": 17.0
      },
      {
        "type": "box",
        "kind": "wall",
        "minX": -17.0,
        "maxX": -16.6,
        "minZ": -16.4,
        "maxZ": 17.0
      },
      {
        "type": "box",
        "kind": "stairwell-wall",
        "minX": -5.7,
        "maxX": -0.2,
        "minZ": 5.2,
        "maxZ": 5.6
      },
      {
        "type": "box",
        "kind": "stairwell-wall",
        "minX": -5.7,
        "maxX": -0.2,
        "minZ": 15.0,
        "maxZ": 15.4
      },
      {
        "type": "box",
        "kind": "stairwell-wall",
        "minX": -5.7,
        "maxX": -5.3,
        "minZ": 5.6,
        "maxZ": 15.0
      },
      {
        "type": "box",
        "kind": "stairwell-wall",
        "minX": -0.6,
        "maxX": -0.2,
        "minZ": 5.6,
        "maxZ": 15.0
      },
      {
        "type": "circle",
        "kind": "stairwell-hole",
        "x": -3.4,
        "z": 7.4,
        "r": 1.9
      },
      {
        "type": "circle",
        "kind": "stairwell-hole",
        "x": -3.4,
        "z": 10.3,
        "r": 1.9
      },
      {
        "type": "circle",
        "kind": "stairwell-hole",
        "x": -3.4,
        "z": 13.2,
        "r": 1.9
      },
      {
        "type": "box",
        "kind": "ambulance",
        "minX": -13.3,
        "maxX": -10.7,
        "minZ": -8.2,
        "maxZ": -3.2
      },
      {
        "type": "box",
        "kind": "stretcher",
        "minX": -13.5,
        "maxX": -12.3,
        "minZ": -1.6,
        "maxZ": 0.6
      },
      {
        "type": "box",
        "kind": "dumpster",
        "minX": -16.4,
        "maxX": -14.8,
        "minZ": 2.4,
        "maxZ": 3.8
      },
      {
        "type": "box",
        "kind": "dumpster",
        "minX": -16.4,
        "maxX": -14.8,
        "minZ": 5.4,
        "maxZ": 6.8
      },
      {
        "type": "box",
        "kind": "bin",
        "minX": -10.0,
        "maxX": -9.4,
        "minZ": -15.6,
        "maxZ": -15.0
      },
      {
        "type": "box",
        "kind": "exam-bed",
        "minX": -6.6,
        "maxX": -5.6,
        "minZ": 0.4,
        "maxZ": 3.0
      },
      {
        "type": "box",
        "kind": "cabinet",
        "minX": 1.2,
        "maxX": 2.4,
        "minZ": -7.3,
        "maxZ": -6.5
      },
      {
        "type": "box",
        "kind": "hospital-bed",
        "minX": 7.2,
        "maxX": 8.2,
        "minZ": -3.6,
        "maxZ": -1.4
      },
      {
        "type": "box",
        "kind": "hospital-bed",
        "minX": 11.6,
        "maxX": 12.6,
        "minZ": 1.4,
        "maxZ": 3.6
      },
      {
        "type": "circle",
        "kind": "iv-stand",
        "x": 9.4,
        "z": 0.6,
        "r": 0.2
      },
      {
        "type": "circle",
        "kind": "iv-stand",
        "x": 13.2,
        "z": -2.4,
        "r": 0.2
      },
      {
        "type": "box",
        "kind": "cart",
        "minX": 5.2,
        "maxX": 6.6,
        "minZ": -3.6,
        "maxZ": -2.4
      },
      {
        "type": "box",
        "kind": "cart",
        "minX": 9.8,
        "maxX": 11.2,
        "minZ": 3.2,
        "maxZ": 4.3
      },
      {
        "type": "box",
        "kind": "surgery-table",
        "minX": 7.6,
        "maxX": 9.4,
        "minZ": -13.4,
        "maxZ": -11.6
      },
      {
        "type": "circle",
        "kind": "surgical-lamp",
        "x": 10.4,
        "z": -13.6,
        "r": 0.3
      },
      {
        "type": "box",
        "kind": "instrument-cabinet",
        "minX": 13.6,
        "maxX": 15.6,
        "minZ": -16.4,
        "maxZ": -15.6
      },
      {
        "type": "box",
        "kind": "instrument-cabinet",
        "minX": 15.6,
        "maxX": 16.4,
        "minZ": -15.4,
        "maxZ": -10.6
      },
      {
        "type": "box",
        "kind": "cabinet",
        "minX": 3.4,
        "maxX": 4.2,
        "minZ": -16.4,
        "maxZ": -15.0
      },
      {
        "type": "box",
        "kind": "cart",
        "minX": 12.2,
        "maxX": 13.2,
        "minZ": -10.2,
        "maxZ": -9.2
      },
      {
        "type": "box",
        "kind": "file-cabinet",
        "minX": 6.6,
        "maxX": 16.6,
        "minZ": 5.5,
        "maxZ": 6.3
      },
      {
        "type": "box",
        "kind": "hospital-bed",
        "minX": 14.2,
        "maxX": 16.4,
        "minZ": 8.4,
        "maxZ": 9.4
      },
      {
        "type": "box",
        "kind": "hospital-bed",
        "minX": 4.0,
        "maxX": 6.2,
        "minZ": 12.6,
        "maxZ": 13.6
      },
      {
        "type": "box",
        "kind": "cabinet",
        "minX": 15.4,
        "maxX": 16.4,
        "minZ": 12.4,
        "maxZ": 14.0
      },
      {
        "type": "box",
        "kind": "cart",
        "minX": 8.6,
        "maxX": 10.0,
        "minZ": 11.6,
        "maxZ": 12.6
      }
    ],
    "spawnZones": [
      {
        "name": "lane-north",
        "rect": {
          "minX": -16.4,
          "maxX": -14.2,
          "minZ": -15.6,
          "maxZ": -13.4
        },
        "weight": 2
      },
      {
        "name": "room-north",
        "rect": {
          "minX": -4.4,
          "maxX": -2.2,
          "minZ": -6.6,
          "maxZ": -4.8
        },
        "weight": 2
      },
      {
        "name": "or-east",
        "rect": {
          "minX": 13.0,
          "maxX": 15.0,
          "minZ": -14.6,
          "maxZ": -12.6
        },
        "weight": 2
      },
      {
        "name": "ward-east",
        "rect": {
          "minX": 14.6,
          "maxX": 16.2,
          "minZ": 14.6,
          "maxZ": 16.2
        },
        "weight": 2
      },
      {
        "name": "north-gate",
        "rect": {
          "minX": -1.6,
          "maxX": 1.6,
          "minZ": -16.0,
          "maxZ": -14.6
        },
        "weight": 2
      }
    ]
  }
};

  /* 可穿隔帘（纯视觉，不进 obstacles）：[x0, z0, x1, z1]，两端与 curtain-post 帘柱对齐 */
  var CURTAINS = [
    [-4.8, -6.4, -4.0, -6.4], [-4.0, -6.4, -4.0, -4.4],
    [-6.9, 0.6, -6.9, 3.0],
    [8.7, -2.6, 8.7, -0.4], [12.1, 0.4, 12.1, 1.4], [9.6, 4.7, 11.4, 4.7],
    [3.4, -9.4, 4.8, -9.4],
    [13.9, 10.4, 13.9, 11.8]
  ];

/* ============================================================= STAGE 2: textures + FX state
   Ashworth Clinic — 全部贴图用 canvas 程序化生成（零外部图片/URL）。
   cvs/rand/TAU 由 build(ctx) 注入模块作用域；下面的助手是本模块拷贝（与 index.html 同名函数同义）。 */
var CL_FX = { t: 0, flick: [], drops: [], beams: [], steam: null, dust: null, hole: null, neon: [], rain: null };
var CL_TEX = null;
var CL_SM_FX = null;   /* ctx.SM_FX：index.html 每帧唯一对地图开放的开关（通过它挂本图 FX 驱动） */

function clClamp(v, a, b) { return v < a ? a : (v > b ? b : v); }
function clNoise(x, w, h, amt) {
  var id = x.getImageData(0, 0, w, h), d = id.data, i, n;
  for (i = 0; i < d.length; i += 4) {
    n = (Math.random() - 0.5) * amt;
    d[i] = clClamp(d[i] + n, 0, 255); d[i + 1] = clClamp(d[i + 1] + n, 0, 255); d[i + 2] = clClamp(d[i + 2] + n, 0, 255);
  }
  x.putImageData(id, 0, 0);
}
function clBlot(x, cx, cy, r, color, alpha, seg) {
  x.save(); x.globalAlpha = alpha; x.fillStyle = color; x.beginPath();
  var n = seg || 9, i, a, rr;
  for (i = 0; i <= n; i++) {
    a = i / n * TAU; rr = r * (0.6 + Math.random() * 0.6);
    if (i === 0) x.moveTo(cx + Math.cos(a) * rr, cy + Math.sin(a) * rr * 0.75);
    else x.lineTo(cx + Math.cos(a) * rr, cy + Math.sin(a) * rr * 0.75);
  }
  x.closePath(); x.fill(); x.restore();
}
function clLine(x, x0, y0, x1, y1) { x.beginPath(); x.moveTo(x0, y0); x.lineTo(x1, y1); x.stroke(); }
function clText(x, s, px, py, size, color, align, bold) {
  x.save(); x.fillStyle = color; x.font = (bold ? 'bold ' : '') + size + 'px sans-serif';
  x.textAlign = align || 'center'; x.textBaseline = 'middle'; x.fillText(s, px, py); x.restore();
}
/* ---- 1) 室外车道：潮湿沥青 ---- */
function texClAsphalt() {
  var W = 512, H = 512, c = cvs(W, H), x = c.getContext('2d'), i, k;
  x.fillStyle = '#1c2222'; x.fillRect(0, 0, W, H);
  for (i = 0; i < 90; i++) clBlot(x, rand(0, W), rand(0, H), rand(20, 90), Math.random() < .5 ? '#232a2a' : '#171c1c', rand(.08, .22), 8);
  for (i = 0; i < 5; i++) {
    x.save(); x.translate(rand(0, W), rand(0, H)); x.rotate(rand(-.3, .3));
    x.fillStyle = 'rgba(12,15,15,' + rand(.3, .55).toFixed(2) + ')';
    x.fillRect(0, 0, rand(60, 140), rand(40, 90)); x.restore();
  }
  for (i = 0; i < 26; i++) {
    var px = rand(0, W), py = rand(0, H), ang = rand(0, TAU);
    x.strokeStyle = 'rgba(6,8,8,' + rand(.4, .7).toFixed(2) + ')'; x.lineWidth = rand(.6, 1.4);
    x.beginPath(); x.moveTo(px, py);
    for (k = 0; k < 8; k++) { ang += rand(-.5, .5); px += Math.cos(ang) * rand(5, 14); py += Math.sin(ang) * rand(5, 14); x.lineTo(px, py); }
    x.stroke();
  }
  x.globalCompositeOperation = 'lighter';
  for (i = 0; i < 16; i++) {
    x.fillStyle = 'rgba(70,96,92,' + rand(.03, .09).toFixed(2) + ')';
    x.beginPath(); x.ellipse(rand(0, W), rand(0, H), rand(30, 80), rand(6, 16), rand(-.3, .3), 0, TAU); x.fill();
  }
  x.globalCompositeOperation = 'source-over';
  clNoise(x, W, H, 14);
  return c;
}
/* ---- 2) 室内地面：冷灰湿水泥（4×4 大砖，积水污斑） ---- */
function texClFloor() {
  var W = 512, H = 512, c = cvs(W, H), x = c.getContext('2d'), i, j, n = 4, s = W / n;
  x.fillStyle = '#3a4441'; x.fillRect(0, 0, W, H);
  for (i = 0; i < n; i++) for (j = 0; j < n; j++) {
    var v = rand(-10, 10);
    x.fillStyle = 'rgb(' + Math.round(74 + v) + ',' + Math.round(84 + v) + ',' + Math.round(80 + v) + ')';
    x.fillRect(i * s + 2, j * s + 2, s - 4, s - 4);
  }
  x.strokeStyle = 'rgba(14,18,18,0.75)'; x.lineWidth = 3;
  for (i = 0; i <= n; i++) { clLine(x, i * s, 0, i * s, H); clLine(x, 0, i * s, W, i * s); }
  for (i = 0; i < 46; i++) clBlot(x, rand(0, W), rand(0, H), rand(10, 60), Math.random() < .55 ? '#1c2423' : '#39433f', rand(.08, .25), 8);
  for (i = 0; i < 16; i++) {
    var px = rand(0, W), py = rand(0, H), a = rand(0, TAU), k;
    x.strokeStyle = 'rgba(10,14,14,' + rand(.25, .5).toFixed(2) + ')'; x.lineWidth = 1;
    x.beginPath(); x.moveTo(px, py);
    for (k = 0; k < 7; k++) { a += rand(-.6, .6); px += Math.cos(a) * rand(6, 18); py += Math.sin(a) * rand(6, 18); x.lineTo(px, py); }
    x.stroke();
  }
  /* 污渍（并入贴图，不额外贴花）：暗血 / 水渍 / 油渍 */
  for (i = 0; i < 7; i++) clBlot(x, rand(0, W), rand(0, H), rand(14, 30), '#2a1712', rand(.32, .55), 8);
  for (i = 0; i < 9; i++) clBlot(x, rand(0, W), rand(0, H), rand(18, 44), '#161f1d', rand(.25, .45), 8);
  for (i = 0; i < 6; i++) clBlot(x, rand(0, W), rand(0, H), rand(16, 34), '#3e4a36', rand(.12, .25), 8);
  clNoise(x, W, H, 12);
  return c;
}
/* ---- 3) 墙体：旧化混凝土（水痕 / 锈流 / 剥落漆 / 墙脚霉） ---- */
function texClWall() {
  var W = 512, H = 512, c = cvs(W, H), x = c.getContext('2d'), i, j;
  x.fillStyle = '#5a6662'; x.fillRect(0, 0, W, H);
  x.strokeStyle = 'rgba(20,26,26,0.55)'; x.lineWidth = 2;
  [0, 128, 256, 384].forEach(function (y) { clLine(x, 0, y, W, y); });
  [0, 170, 340].forEach(function (px) { clLine(x, px, 0, px, H); });
  for (i = 0; i < 26; i++) clBlot(x, rand(0, W), rand(0, H), rand(24, 90), Math.random() < .5 ? '#3c4643' : '#5b6662', rand(.12, .3), 7);
  for (i = 0; i < 14; i++) {
    var px = rand(0, W), py = rand(0, H), r = rand(12, 34), k = Math.floor(rand(5, 9));
    x.save(); x.globalAlpha = rand(.25, .6); x.fillStyle = '#7d8a7f'; x.beginPath();
    for (j = 0; j <= k; j++) { var a = j / k * TAU, rr = r * (0.5 + Math.random()); if (j === 0) x.moveTo(px + Math.cos(a) * rr, py + Math.sin(a) * rr * .8); else x.lineTo(px + Math.cos(a) * rr, py + Math.sin(a) * rr * .8); }
    x.closePath(); x.fill(); x.restore();
  }
  for (i = 0; i < 22; i++) {
    var sx = rand(0, W), sy = rand(0, H * .6), len = rand(40, 180);
    var g = x.createLinearGradient(0, sy, 0, sy + len);
    var rust = Math.random() < .45;
    g.addColorStop(0, rust ? 'rgba(120,74,40,0.45)' : 'rgba(18,24,24,0.5)');
    g.addColorStop(1, 'rgba(18,24,24,0)');
    x.fillStyle = g; x.fillRect(sx, sy, rand(2, 7), len);
  }
  var gb = x.createLinearGradient(0, H * .68, 0, H);
  gb.addColorStop(0, 'rgba(10,14,14,0)'); gb.addColorStop(1, 'rgba(8,12,12,0.62)');
  x.fillStyle = gb; x.fillRect(0, H * .68, W, H * .32);
  clNoise(x, W, H, 16);
  return c;
}
/* ---- 4) 室内墙裙：上部灰绿漆 + 下部旧瓷砖（越低越脏） ---- */
function texClWallWainscot() {
  var W = 256, H = 256, c = cvs(W, H), x = c.getContext('2d'), i, j;
  x.fillStyle = '#566a5c'; x.fillRect(0, 0, W, H * 0.36);
  x.fillStyle = '#3b4a44'; x.fillRect(0, H * 0.36, W, H * 0.54);
  for (j = 0; j < 6; j++) for (i = 0; i < 6; i++) {
    var v = rand(-10, 8);
    x.fillStyle = 'rgb(' + Math.round(96 + v) + ',' + Math.round(112 + v) + ',' + Math.round(104 + v) + ')';
    x.fillRect(i * (W / 6) + 2, H * 0.36 + j * (H * 0.54 / 6) + 2, W / 6 - 3, H * 0.54 / 6 - 3);
  }
  x.fillStyle = '#1a2320'; x.fillRect(0, H * 0.345, W, 5);
  x.fillStyle = 'rgba(30,40,36,0.6)'; x.fillRect(0, H * 0.9, W, H * 0.1);
  for (i = 0; i < 12; i++) {
    var sx = rand(0, W), sy = rand(0, 60), len = rand(40, 120), g = x.createLinearGradient(0, sy, 0, sy + len);
    g.addColorStop(0, 'rgba(20,28,24,0.5)'); g.addColorStop(1, 'rgba(20,28,24,0)'); x.fillStyle = g; x.fillRect(sx, sy, rand(2, 5), len);
  }
  clNoise(x, W, H, 14);
  return c;
}
/* ---- 5) 天花板：脏白吊顶 + 水渍圈 + 破洞 ---- */
function texClCeil() {
  var W = 512, H = 512, c = cvs(W, H), x = c.getContext('2d'), i, j;
  x.fillStyle = '#7f847a'; x.fillRect(0, 0, W, H);
  for (i = 0; i < 4; i++) for (j = 0; j < 4; j++) {
    var v = rand(-12, 10);
    x.fillStyle = 'rgb(' + Math.round(128 + v) + ',' + Math.round(132 + v) + ',' + Math.round(122 + v) + ')';
    x.fillRect(i * 128 + 3, j * 128 + 3, 122, 122);
  }
  x.strokeStyle = 'rgba(40,46,42,0.8)'; x.lineWidth = 5;
  for (i = 0; i <= 4; i++) { clLine(x, i * 128, 0, i * 128, H); clLine(x, 0, i * 128, W, i * 128); }
  for (i = 0; i < 18; i++) {
    var cx = rand(0, W), cy = rand(0, H), r = rand(20, 70);
    x.strokeStyle = 'rgba(74,80,66,' + rand(.25, .5).toFixed(2) + ')'; x.lineWidth = rand(2, 5);
    x.beginPath(); x.ellipse(cx, cy, r, r * .7, rand(0, TAU), 0, TAU); x.stroke();
    x.fillStyle = 'rgba(84,84,70,' + rand(.08, .2).toFixed(2) + ')'; x.fill();
  }
  for (i = 0; i < 5; i++) clBlot(x, rand(0, W), rand(0, H), rand(14, 34), '#0a0d0c', rand(.85, 1), 6);
  clNoise(x, W, H, 14);
  return c;
}
/* ---- 5b) 停车场夜空：天顶冷黑 → 地平线微亮的冷绿，带星点、淡月、低云（贴天球内壁） ---- */
function texClSky() {
  var W = 1024, H = 512, c = cvs(W, H), x = c.getContext('2d'), i;
  var g = x.createLinearGradient(0, 0, 0, H);
  g.addColorStop(0.0, '#02080b');
  g.addColorStop(0.42, '#07161b');
  g.addColorStop(0.66, '#0c2320');
  g.addColorStop(1.0, '#123028');
  x.fillStyle = g; x.fillRect(0, 0, W, H);
  /* 星点：只在天顶到中天，稀疏冷白（别太靠极点，避免拉成线） */
  for (i = 0; i < 150; i++) {
    var px = rand(0, W), py = rand(H * 0.05, H * 0.58), r = rand(.5, 1.5);
    x.fillStyle = 'rgba(200,232,226,' + rand(.3, .95).toFixed(2) + ')';
    x.beginPath(); x.arc(px, py, r, 0, TAU); x.fill();
  }
  /* 淡月（左上） */
  var mg = x.createRadialGradient(W * 0.26, H * 0.22, 0, W * 0.26, H * 0.22, H * 0.36);
  mg.addColorStop(0, 'rgba(196,226,216,0.26)'); mg.addColorStop(1, 'rgba(196,226,216,0)');
  x.fillStyle = mg; x.fillRect(0, 0, W, H);
  /* 低云：地平线附近横条，暗 */
  for (i = 0; i < 12; i++) {
    var cy = rand(H * 0.62, H * 0.9), cw = rand(140, 360), ch = rand(12, 30);
    x.fillStyle = 'rgba(24,50,46,' + rand(.15, .34).toFixed(2) + ')';
    x.beginPath(); x.ellipse(rand(0, W), cy, cw / 2, ch / 2, 0, 0, TAU); x.fill();
  }
  /* 地平线冷光晕：宽软雾带 + 底部亮条 */
  var hz = x.createLinearGradient(0, H * 0.6, 0, H);
  hz.addColorStop(0, 'rgba(40,84,74,0)'); hz.addColorStop(1, 'rgba(64,116,102,0.30)');
  x.fillStyle = hz; x.fillRect(0, H * 0.6, W, H * 0.4);
  var hg = x.createLinearGradient(0, H * 0.84, 0, H);
  hg.addColorStop(0, 'rgba(54,98,88,0)'); hg.addColorStop(1, 'rgba(86,142,124,0.44)');
  x.fillStyle = hg; x.fillRect(0, H * 0.84, W, H * 0.16);
  clNoise(x, W, H, 5);
  return c;
}
/* ---- 6) 积水反光面（径向椭圆亮斑 + 波纹） ---- */
function texClPuddle() {
  var S = 128, c = cvs(S, S), x = c.getContext('2d');
  x.clearRect(0, 0, S, S);
  var g = x.createRadialGradient(64, 64, 4, 64, 64, 62);
  g.addColorStop(0, 'rgba(150,190,200,0.72)'); g.addColorStop(.55, 'rgba(80,120,130,0.42)');
  g.addColorStop(.86, 'rgba(50,70,80,0.14)'); g.addColorStop(1, 'rgba(40,54,64,0)');
  x.fillStyle = g; x.beginPath(); x.ellipse(64, 64, 62, 58, 0, 0, TAU); x.fill();
  x.globalCompositeOperation = 'lighter';
  for (var i = 0; i < 4; i++) {
    x.strokeStyle = 'rgba(190,220,230,' + rand(.08, .2).toFixed(2) + ')'; x.lineWidth = rand(1.2, 2.4);
    var yy = rand(34, 94); clLine(x, rand(16, 40), yy, rand(88, 112), yy + rand(-5, 5));
  }
  x.globalCompositeOperation = 'source-over';
  return c;
}
/* ---- 7) 径向光晕（灯罩 halo / 洒地光斑 / 天窗光柱） ---- */
function texClGlow() {
  var S = 128, c = cvs(S, S), x = c.getContext('2d');
  var g = x.createRadialGradient(64, 64, 0, 64, 64, 64);
  g.addColorStop(0, 'rgba(255,255,255,1)'); g.addColorStop(.28, 'rgba(255,255,255,.62)');
  g.addColorStop(.6, 'rgba(255,255,255,.18)'); g.addColorStop(1, 'rgba(255,255,255,0)');
  x.fillStyle = g; x.fillRect(0, 0, S, S);
  return c;
}
/* ---- 8) 渐变光柱（天窗漏光：上亮下淡的竖向渐变 + 两边虚化） ---- */
function texClBeam() {
  var W = 64, H = 256, c = cvs(W, H), x = c.getContext('2d');
  var g = x.createLinearGradient(0, 0, 0, H);
  g.addColorStop(0, 'rgba(200,232,230,0.85)'); g.addColorStop(.45, 'rgba(170,208,206,0.4)');
  g.addColorStop(1, 'rgba(140,180,180,0)');
  x.fillStyle = g; x.fillRect(0, 0, W, H);
  /* 两侧衰减 */
  var g2 = x.createLinearGradient(0, 0, W, 0);
  g2.addColorStop(0, 'rgba(0,0,0,1)'); g2.addColorStop(.3, 'rgba(0,0,0,0)');
  g2.addColorStop(.7, 'rgba(0,0,0,0)'); g2.addColorStop(1, 'rgba(0,0,0,1)');
  x.globalCompositeOperation = 'destination-out'; x.fillStyle = g2; x.fillRect(0, 0, W, H);
  x.globalCompositeOperation = 'source-over';
  return c;
}

/* ---- 9) 帘布：旧白布（竖向褶皱 + 下摆污渍） ---- */
function texClCurtain() {
  var W = 256, H = 256, c = cvs(W, H), x = c.getContext('2d'), i;
  x.fillStyle = '#cfd6c8'; x.fillRect(0, 0, W, H);
  for (i = 0; i < W; i += 8) {
    var a = 0.06 + 0.1 * Math.abs(Math.sin(i * 0.11));
    x.fillStyle = 'rgba(60,72,66,' + a.toFixed(2) + ')'; x.fillRect(i, 0, 3, H);
    x.fillStyle = 'rgba(255,255,250,0.12)'; x.fillRect(i + 3, 0, 2, H);
  }
  var g = x.createLinearGradient(0, H * .6, 0, H);
  g.addColorStop(0, 'rgba(66,78,66,0)'); g.addColorStop(1, 'rgba(40,52,44,0.55)');
  x.fillStyle = g; x.fillRect(0, H * .6, W, H * .4);
  for (i = 0; i < 10; i++) clBlot(x, rand(0, W), rand(H * .55, H), rand(8, 26), '#5a5a46', rand(.15, .3), 7);
  clNoise(x, W, H, 10);
  return c;
}
/* ---- 10) 救护车侧面：脏白车身 + 红十字 + 红腰线 ---- */
function texClAmbulanceSide() {
  var W = 512, H = 256, c = cvs(W, H), x = c.getContext('2d'), i;
  x.fillStyle = '#c9cfc9'; x.fillRect(0, 0, W, H);
  var g = x.createLinearGradient(0, 0, 0, H);
  g.addColorStop(0, 'rgba(255,255,255,0.25)'); g.addColorStop(.5, 'rgba(180,190,186,0)'); g.addColorStop(1, 'rgba(60,70,66,0.5)');
  x.fillStyle = g; x.fillRect(0, 0, W, H);
  x.fillStyle = '#9a2b24'; x.fillRect(0, H * 0.46, W, H * 0.09);
  var cx = W * 0.62, cy = H * 0.30, r = 26;
  x.fillStyle = '#b02a22';
  x.fillRect(cx - r / 3, cy - r, r * 2 / 3, r * 2);
  x.fillRect(cx - r, cy - r / 3, r * 2, r * 2 / 3);
  x.strokeStyle = 'rgba(60,70,68,0.55)'; x.lineWidth = 3;
  x.strokeRect(W * 0.80, H * 0.12, W * 0.16, H * 0.72);
  x.fillStyle = '#1a2424'; x.fillRect(W * 0.08, H * 0.18, W * 0.2, H * 0.30);
  for (i = 0; i < 18; i++) clBlot(x, rand(0, W), rand(0, H), rand(6, 30), Math.random() < .5 ? '#5a4a36' : '#6a6e66', rand(.08, .22), 7);
  x.fillStyle = 'rgba(30,36,34,0.42)'; x.fillRect(0, H * 0.86, W, H * 0.14);
  clNoise(x, W, H, 10);
  return c;
}
/* ---- 11) 救护车车顶：白 + 红十字 + 警灯条（低饱和，不过曝） ---- */
function texClAmbulanceTop() {
  var W = 256, H = 256, c = cvs(W, H), x = c.getContext('2d'), i;
  x.fillStyle = '#c3cac5'; x.fillRect(0, 0, W, H);
  x.strokeStyle = 'rgba(50,60,58,0.5)'; x.lineWidth = 4; x.strokeRect(8, 8, W - 16, H - 16);
  var cx = W * 0.5, cy = H * 0.5, r = 44;
  x.fillStyle = '#b02a22';
  x.fillRect(cx - r / 3, cy - r, r * 2 / 3, r * 2);
  x.fillRect(cx - r, cy - r / 3, r * 2, r * 2 / 3);
  x.fillStyle = '#3a4446'; x.fillRect(W * .2, H * .08, W * .6, 16);
  x.fillStyle = '#b13a32'; x.fillRect(W * .22, H * .10, W * .26, 10);
  x.fillStyle = '#2b5a8a'; x.fillRect(W * .52, H * .10, W * .26, 10);
  for (i = 0; i < 10; i++) clBlot(x, rand(0, W), rand(0, H), rand(10, 30), '#6a6e66', rand(.08, .2), 7);
  clNoise(x, W, H, 10);
  return c;
}
/* ---- 12) 金属抽屉柜正面（文件柜/器械柜通用） ---- */
function texClCabinet() {
  var W = 256, H = 512, c = cvs(W, H), x = c.getContext('2d'), i;
  x.fillStyle = '#5b6668'; x.fillRect(0, 0, W, H);
  var rows = 6, rh = H / rows;
  for (i = 0; i < rows; i++) {
    var y0 = i * rh;
    x.fillStyle = 'rgba(30,38,40,0.55)'; x.fillRect(6, y0 + 4, W - 12, rh - 8);
    x.fillStyle = 'rgb(' + Math.round(98 + rand(-8, 8)) + ',' + Math.round(108 + rand(-8, 8)) + ',' + Math.round(112 + rand(-8, 8)) + ')';
    x.fillRect(8, y0 + 6, W - 16, rh - 12);
    x.fillStyle = 'rgba(220,222,204,0.6)'; x.fillRect(W * 0.30, y0 + 14, W * 0.4, 12);
    x.fillStyle = '#2a3336'; x.fillRect(W * 0.36, y0 + rh - 22, W * 0.28, 6);
    x.fillStyle = 'rgba(200,210,208,0.18)'; x.fillRect(8, y0 + 6, W - 16, 3);
  }
  for (i = 0; i < 22; i++) clBlot(x, rand(0, W), rand(0, H), rand(4, 18), Math.random() < .5 ? '#6a4a30' : '#3a4444', rand(.1, .28), 6);
  for (i = 0; i < 14; i++) { x.strokeStyle = 'rgba(190,200,200,' + rand(.05, .16).toFixed(2) + ')'; x.lineWidth = 1; clLine(x, rand(0, W), rand(0, H), rand(0, W), rand(0, H)); }
  clNoise(x, W, H, 12);
  return c;
}
/* ---- 13) 病床床单（脏白 + 褶皱 + 少量血渍） ---- */
function texClSheet() {
  var W = 256, H = 256, c = cvs(W, H), x = c.getContext('2d'), i;
  x.fillStyle = '#c6cabb'; x.fillRect(0, 0, W, H);
  for (i = 0; i < 40; i++) {
    x.strokeStyle = 'rgba(90,96,86,' + rand(.08, .22).toFixed(2) + ')'; x.lineWidth = rand(1, 3);
    var yy = rand(0, H); clLine(x, rand(0, W * .5), yy, rand(W * .5, W), yy + rand(-16, 16));
  }
  for (i = 0; i < 14; i++) clBlot(x, rand(0, W), rand(0, H), rand(10, 40), '#6c7064', rand(.08, .2), 7);
  for (i = 0; i < 5; i++) clBlot(x, rand(20, W - 20), rand(20, H - 20), rand(6, 18), '#5a2a22', rand(.35, .6), 7);
  var g = x.createLinearGradient(0, 0, 0, H);
  g.addColorStop(0, 'rgba(40,46,42,0.28)'); g.addColorStop(.2, 'rgba(40,46,42,0)');
  g.addColorStop(.8, 'rgba(40,46,42,0)'); g.addColorStop(1, 'rgba(30,36,32,0.42)');
  x.fillStyle = g; x.fillRect(0, 0, W, H);
  clNoise(x, W, H, 10);
  return c;
}
/* ---- 15) 门扇：旧绿漆 + 观察窗 + 踢板 + 把手 ---- */
function texClDoor() {
  var W = 256, H = 512, c = cvs(W, H), x = c.getContext('2d'), i;
  x.fillStyle = '#3f5a4e'; x.fillRect(0, 0, W, H);
  x.fillStyle = '#33493f'; x.fillRect(14, 14, W - 28, H - 28);
  x.strokeStyle = 'rgba(16,24,20,0.7)'; x.lineWidth = 4; x.strokeRect(14, 14, W - 28, H - 28);
  x.fillStyle = '#0e1816'; x.fillRect(W * .22, H * .12, W * .56, H * .26);
  x.strokeStyle = 'rgba(180,200,190,0.35)'; x.lineWidth = 3; x.strokeRect(W * .22, H * .12, W * .56, H * .26);
  x.fillStyle = '#58645c'; x.fillRect(20, H * .72, W - 40, H * .2);
  x.fillStyle = 'rgba(20,28,24,0.5)'; x.fillRect(20, H * .72, W - 40, 6);
  x.fillStyle = '#9aa4a0'; x.fillRect(W - 52, H * .50, 30, 10);
  x.fillStyle = '#2a3330'; x.fillRect(W - 56, H * .485, 8, 40);
  for (i = 0; i < 18; i++) clBlot(x, rand(0, W), rand(0, H), rand(8, 30), Math.random() < .5 ? '#6a4a30' : '#1e2a24', rand(.1, .26), 7);
  var g = x.createLinearGradient(0, H * .8, 0, H);
  g.addColorStop(0, 'rgba(10,14,12,0)'); g.addColorStop(1, 'rgba(10,14,12,0.6)');
  x.fillStyle = g; x.fillRect(0, H * .8, W, H * .2);
  clNoise(x, W, H, 10);
  return c;
}
/* ---- 16) 手术室小方砖墙（带血渍） ---- */
function texClTiles() {
  var W = 256, H = 256, c = cvs(W, H), x = c.getContext('2d'), i, j;
  x.fillStyle = '#1e2a28'; x.fillRect(0, 0, W, H);
  for (j = 0; j < 8; j++) for (i = 0; i < 8; i++) {
    var v = rand(-10, 8);
    x.fillStyle = 'rgb(' + Math.round(160 + v) + ',' + Math.round(172 + v) + ',' + Math.round(164 + v) + ')';
    x.fillRect(i * 32 + 1.5, j * 32 + 1.5, 29, 29);
  }
  for (i = 0; i < 16; i++) clBlot(x, rand(0, W), rand(0, H), rand(8, 30), Math.random() < .4 ? '#5a2a22' : '#2e3a36', rand(.1, .3), 7);
  var g = x.createLinearGradient(0, H * .75, 0, H);
  g.addColorStop(0, 'rgba(16,22,20,0)'); g.addColorStop(1, 'rgba(12,18,16,0.55)');
  x.fillStyle = g; x.fillRect(0, H * .75, W, H * .25);
  clNoise(x, W, H, 12);
  return c;
}

/* ---- 17) 器械柜玻璃门：不锈钢框 + 玻璃高光 + 器械剪影 ---- */
function texClInstrCab() {
  var W = 256, H = 256, c = cvs(W, H), x = c.getContext('2d'), i;
  x.fillStyle = '#5a6668'; x.fillRect(0, 0, W, H);
  x.fillStyle = '#16201e'; x.fillRect(16, 16, W - 32, H - 32);
  var g = x.createLinearGradient(0, 0, W, H);
  g.addColorStop(0, 'rgba(200,220,220,0.22)'); g.addColorStop(.35, 'rgba(200,220,220,0.04)');
  g.addColorStop(.55, 'rgba(200,220,220,0.16)'); g.addColorStop(1, 'rgba(200,220,220,0)');
  x.fillStyle = g; x.fillRect(16, 16, W - 32, H - 32);
  for (i = 0; i < 3; i++) {
    var y = 60 + i * 64;
    x.fillStyle = 'rgba(150,170,168,0.5)'; x.fillRect(20, y, W - 40, 3);
  }
  x.strokeStyle = 'rgba(200,210,206,0.55)'; x.lineWidth = 4;
  clLine(x, 40, 60, 90, 48); clLine(x, 120, 124, 160, 110);
  clLine(x, 60, 188, 100, 200); clLine(x, 150, 188, 200, 180);
  for (i = 0; i < 12; i++) clBlot(x, rand(16, W - 16), rand(16, H - 16), rand(6, 22), '#1a2422', rand(.15, .3), 6);
  clNoise(x, W, H, 10);
  return c;
}
/* ---- 18) 双开门上方出口标牌（EXIT 绿色） ---- */
function texClExit() {
  var W = 128, H = 48, c = cvs(W, H), x = c.getContext('2d');
  x.fillStyle = '#0e1a14'; x.fillRect(0, 0, W, H);
  x.fillStyle = '#2a7a4a'; x.fillRect(3, 3, W - 6, H - 6);
  clText(x, 'EXIT', W / 2, H / 2 + 1, 26, '#e6f4ea', 'center', true);
  clNoise(x, W, H, 8);
  return c;
}
/* ---- 19) 地面污渍贴花：暗血 / 水渍（透明底，随机泼溅） ---- */
function texClStain(color) {
  var S = 128, c = cvs(S, S), x = c.getContext('2d'), i;
  x.clearRect(0, 0, S, S);
  for (i = 0; i < 7; i++) clBlot(x, 64 + rand(-24, 24), 64 + rand(-24, 24), rand(10, 30), color, rand(.3, .6), 8);
  for (i = 0; i < 22; i++) {
    var a = rand(0, TAU), r = rand(18, 58);
    x.fillStyle = color; x.globalAlpha = rand(.3, .7);
    x.beginPath(); x.arc(64 + Math.cos(a) * r, 64 + Math.sin(a) * r, rand(1, 4), 0, TAU); x.fill();
  }
  x.globalAlpha = 1;
  return c;
}
/* ---- 20) 纸箱 / 杂物堆（推车、边柜上的箱子） ---- */
function texClCardboard() {
  var W = 128, H = 128, c = cvs(W, H), x = c.getContext('2d'), i;
  x.fillStyle = '#6a5a44'; x.fillRect(0, 0, W, H);
  x.strokeStyle = 'rgba(30,22,14,0.7)'; x.lineWidth = 3; x.strokeRect(3, 3, W - 6, H - 6);
  x.fillStyle = 'rgba(200,190,160,0.55)'; x.fillRect(0, H * .44, W, 12);
  x.fillStyle = 'rgba(210,200,170,0.5)'; x.fillRect(W * .36, H * .62, W * .3, H * .22);
  for (i = 0; i < 12; i++) clBlot(x, rand(0, W), rand(0, H), rand(6, 20), '#4a3c28', rand(.1, .25), 6);
  clNoise(x, W, H, 10);
  return c;
}
/* ---- 21) 玻璃反光面（水面 / 玻璃门高光条） ---- */
function texClShine() {
  var W = 128, H = 128, c = cvs(W, H), x = c.getContext('2d');
  x.clearRect(0, 0, W, H);
  var g = x.createLinearGradient(0, 0, W, H);
  g.addColorStop(0, 'rgba(210,230,230,0)'); g.addColorStop(.45, 'rgba(210,230,230,0.30)');
  g.addColorStop(.55, 'rgba(210,230,230,0.06)'); g.addColorStop(1, 'rgba(210,230,230,0)');
  x.fillStyle = g; x.fillRect(0, 0, W, H);
  return c;
}
/* ---- 22) 血迹贴花（更大一版，墙/地） ---- */
function texClBloodSplat() {
  var S = 256, c = cvs(S, S), x = c.getContext('2d'), i;
  x.clearRect(0, 0, S, S);
  for (i = 0; i < 14; i++) clBlot(x, 128 + rand(-50, 50), 128 + rand(-50, 50), rand(14, 46), '#4a1c18', rand(.3, .65), 9);
  for (i = 0; i < 40; i++) {
    var a = rand(0, TAU), r = rand(20, 110);
    x.fillStyle = '#4a1c18'; x.globalAlpha = rand(.3, .8);
    x.beginPath(); x.arc(128 + Math.cos(a) * r, 128 + Math.sin(a) * r, rand(1, 5), 0, TAU); x.fill();
  }
  x.globalAlpha = 1;
  return c;
}
/* ---- 23) 血手印（墙面上，可选装饰） ---- */
function texClHandprint() {
  var S = 96, c = cvs(S, S), x = c.getContext('2d'), i;
  x.clearRect(0, 0, S, S);
  x.fillStyle = 'rgba(92,30,24,0.75)';
  x.beginPath(); x.ellipse(48, 60, 16, 20, 0, 0, TAU); x.fill();
  for (i = 0; i < 4; i++) {
    x.beginPath(); x.ellipse(34 + i * 9, 30 - (i % 2) * 4, 4, 12, -0.3 + i * 0.2, 0, TAU); x.fill();
  }
  x.beginPath(); x.ellipse(70, 56, 5, 11, 0.9, 0, TAU); x.fill();
  x.fillStyle = 'rgba(92,30,24,0.35)'; x.fillRect(40, 78, 3, 14); x.fillRect(52, 78, 3, 18);
  return c;
}

/* ---- 24) 墙面大面积剥落 / 露筋 / 锈斑（透明底贴花，盖在墙上） ---- */
function texClWallDamage() {
  var W = 256, H = 256, c = cvs(W, H), x = c.getContext('2d'), i, j;
  x.clearRect(0, 0, W, H);
  /* 剥落：不规则浅灰块（露底） */
  for (i = 0; i < 5; i++) {
    var px = rand(20, W - 20), py = rand(20, H - 20), r = rand(26, 52), k = 7;
    x.save(); x.globalAlpha = rand(.5, .8); x.fillStyle = '#a7b0a4'; x.beginPath();
    for (j = 0; j <= k; j++) { var a = j / k * TAU, rr = r * (0.45 + Math.random() * 0.6); if (j === 0) x.moveTo(px + Math.cos(a) * rr, py + Math.sin(a) * rr * 1.5); else x.lineTo(px + Math.cos(a) * rr, py + Math.sin(a) * rr * 1.5); }
    x.closePath(); x.fill(); x.restore();
    x.strokeStyle = 'rgba(30,36,34,0.55)'; x.lineWidth = 2; x.stroke();
  }
  /* 锈带（竖向长条） */
  for (i = 0; i < 4; i++) {
    var sx = rand(10, W - 10), sy = rand(0, H * .3), len = rand(60, 140);
    var g = x.createLinearGradient(0, sy, 0, sy + len);
    g.addColorStop(0, 'rgba(140,84,42,0.75)'); g.addColorStop(1, 'rgba(140,84,42,0)');
    x.fillStyle = g; x.fillRect(sx, sy, rand(3, 9), len);
  }
  /* 裂缝 */
  for (i = 0; i < 9; i++) {
    var cx = rand(0, W), cy = rand(0, H), an = rand(0, TAU);
    x.strokeStyle = 'rgba(14,18,16,0.6)'; x.lineWidth = rand(1, 2.2); x.beginPath(); x.moveTo(cx, cy);
    for (j = 0; j < 8; j++) { an += rand(-.7, .7); cx += Math.cos(an) * rand(6, 16); cy += Math.sin(an) * rand(6, 16); x.lineTo(cx, cy); }
    x.stroke();
  }
  /* 露筋：两段锈红短横条 */
  x.strokeStyle = 'rgba(150,74,36,0.8)'; x.lineWidth = 3;
  clLine(x, 60, 160, 110, 162); clLine(x, 150, 90, 190, 86);
  return c;
}

/* ================================================================ STAGE 2 BUILD
   buildClinicScene(ctx) — visual only; collision stays strictly MAP.obstacles.
   Every piece is anchored on the MAP.obstacles rectangles/circles so visuals and
   collision share one source of truth. Real lights are only fixtures candidates
   (the engine light pool lights the nearest 6). */
function buildClinicScene(ctx) {
  cvs = ctx.cvs; rand = ctx.rand; TAU = ctx.TAU;
  var THREE = ctx.THREE, MAP = ctx.MAP, world = ctx.world, fixtures = ctx.fixtures,
      addHit = ctx.addHit, addNormal = ctx.addNormal, mkTex = ctx.mkTex;
  CL_SM_FX = ctx.SM_FX || null;
  var B = MAP.enemyBounds, D = B.maxZ - B.minZ;
  var CEIL = 3.0, WS = 3.0;

  CL_FX.t = 0; CL_FX.flick.length = 0; CL_FX.drops.length = 0; CL_FX.beams.length = 0;
  CL_FX.steam = null; CL_FX.dust = null; CL_FX.hole = null; CL_FX.neon.length = 0; CL_FX.rain = null;

  /* ================================================================ 0) textures */
  var T = CL_TEX = {
    asphalt: mkTex(texClAsphalt(), 1, 1), floor: mkTex(texClFloor(), 1, 1),
    wall: mkTex(texClWall(), 1, 1), wains: mkTex(texClWallWainscot(), 1, 1),
    ceil: mkTex(texClCeil(), 1, 1), puddle: mkTex(texClPuddle(), 1, 1),
    glow: mkTex(texClGlow(), 1, 1), beam: mkTex(texClBeam(), 1, 1),
    curtain: mkTex(texClCurtain(), 1, 1), ambSide: mkTex(texClAmbulanceSide(), 1, 1),
    ambTop: mkTex(texClAmbulanceTop(), 1, 1), cabinet: mkTex(texClCabinet(), 1, 1),
    sheet: mkTex(texClSheet(), 1, 1), door: mkTex(texClDoor(), 1, 1),
    tiles: mkTex(texClTiles(), 1, 1), instrCab: mkTex(texClInstrCab(), 1, 1),
    exit: mkTex(texClExit(), 1, 1), stain: mkTex(texClStain('#161010'), 1, 1),
    wet: mkTex(texClStain('#23393a'), 1, 1), card: mkTex(texClCardboard(), 1, 1),
    shine: mkTex(texClShine(), 1, 1), splat: mkTex(texClBloodSplat(), 1, 1),
    hand: mkTex(texClHandprint(), 1, 1),
    wallDmg: mkTex(texClWallDamage(), 1, 1)
  };
  /* 合成贴图：光晕 sprite + 湿地面（texClFloorWet / texClGlowSprite 见 05x_compose） */
  T.glowSprite = mkTex(texClGlowSprite(), 1, 1);
  T.fieldWet = mkTex(texClFloorWet(), 1, 1);
  function rTex(base, rx, ry) { var t = base.clone(); t.repeat.set(rx, ry); t.needsUpdate = true; return t; }

  /* ================================================================ 0b) 停车场夜空：天穹
      室内吊顶会挡住它（只在空中车道上方抬头可见）；半径远大于场地，BackSide 贴内壁，
      fog:false 不受雾影响，renderOrder -10 垫底，不写深度。 */
  var CX = (B.minX + B.maxX) / 2, CZ = (B.minZ + B.maxZ) / 2;
  var sky = new THREE.Mesh(new THREE.SphereGeometry(170, 32, 18),
    new THREE.MeshBasicMaterial({ map: mkTex(texClSky(), 1, 1), side: THREE.BackSide, fog: false, depthWrite: false }));
  sky.position.set(CX, 0, CZ); sky.renderOrder = -10; sky.frustumCulled = false; world.add(sky);

  /* ================================================================ helpers */
  function std(o) { return new THREE.MeshStandardMaterial(o); }
  function bas(o) { return new THREE.MeshBasicMaterial(o); }
  function nrm(o, s) { return addNormal(o, s === undefined ? 0.3 : s); }
  function box(w, h, d, m, x, y, z, hit, ry) {
    var o = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), m);
    o.position.set(x, y, z); if (ry) o.rotation.y = ry;
    if (hit) addHit(o); world.add(o); return o;
  }
  function cyl(r0, r1, h, seg, m, x, y, z, hit) {
    var o = new THREE.Mesh(new THREE.CylinderGeometry(r0, r1, h, seg || 10), m);
    o.position.set(x, y, z); if (hit) addHit(o); world.add(o); return o;
  }
  function plane(w, h, m, x, y, z, rx, ry, rz) {
    var o = new THREE.Mesh(new THREE.PlaneGeometry(w, h), m);
    o.position.set(x, y, z); o.rotation.set(rx || 0, ry || 0, rz || 0); world.add(o); return o;
  }
  function decal(tex, x, z, w, d, rot, op, y) {
    var o = plane(w, d, bas({ map: tex, transparent: true, opacity: op, depthWrite: false }), x, y === undefined ? 0.014 : y, z, -Math.PI / 2, 0, 0);
    o.rotation.z = rot || 0; return o;
  }
  function glowMat(col, op) {
    return bas({ map: T.glow, color: col, transparent: true, opacity: op, blending: THREE.AdditiveBlending, depthWrite: false, fog: false });
  }
  function glowFloor(col, op, x, z, w, d) {
    return plane(w, d, glowMat(col, op), x, 0.018, z, -Math.PI / 2, 0, 0);
  }
  function obsAll(kind) {
    var a = [], i; for (i = 0; i < MAP.obstacles.length; i++) if (MAP.obstacles[i].kind === kind) a.push(MAP.obstacles[i]); return a;
  }
  function obsOne(kind) { return obsAll(kind)[0] || null; }
  function bc(o) { return { x: (o.minX + o.maxX) / 2, z: (o.minZ + o.maxZ) / 2, w: o.maxX - o.minX, d: o.maxZ - o.minZ, ns: (o.maxX - o.minX) > (o.maxZ - o.minZ) }; }

  /* ================================================================ shared materials */
  var M = {
    steel: std({ color: 0x8b969c, roughness: .45, metalness: .65 }),
    darkSteel: std({ color: 0x1d2427, roughness: .6, metalness: .5 }),
    chrome: std({ color: 0xb9c3c7, roughness: .22, metalness: .9 }),
    glass: std({ color: 0x0c1615, roughness: .12, metalness: .4 }),
    rubber: std({ color: 0x101313, roughness: .92, metalness: 0 }),
    whitePaint: std({ color: 0xcfd5cb, roughness: .8, metalness: .05 }),
    redPaint: std({ color: 0x9c2d25, roughness: .62, metalness: .05 }),
    greenPaint: std({ color: 0x3d584b, roughness: .78, metalness: .05 }),
    chromeWarm: std({ color: 0x8a7a5a, roughness: .4, metalness: .6 }),
    black: bas({ color: 0x050808 })
  };
  var M_sheet = nrm(std({ map: T.sheet, color: 0xc6cec2, roughness: .95 }), .25);
  var M_pillow = nrm(std({ map: T.sheet, color: 0xdfe2d4, roughness: .95 }), .2);
  var M_card = nrm(std({ map: T.card, color: 0xa4966f, roughness: .95 }), .2);
  var M_cab = nrm(std({ map: rTex(T.cabinet, 1, 1), color: 0xaab4b6, roughness: .62, metalness: .3 }), .3);

  /* ================================================================ 1) ground */
  /* 车道湿沥青：重复平铺；加重斑驳让近景有变化 */
  var laneT = rTex(T.asphalt, 9.4 / 5, 34 / 5);
  var laneMat = nrm(std({ map: laneT, color: 0xb4bebc, roughness: .46, metalness: .1 }), .3);
  addHit(plane(9.4, 34, laneMat, -12.3, 0, 0, -Math.PI / 2, 0, 0));

  /* 室内水泥地：主走廊/手术室/病房用同一张“湿地面”合成贴图（水膜 + 渍并入贴图，减少透明贴花） */
  var inT = rTex(T.fieldWet, 24.2 / 5, 34 / 5);
  addHit(plane(24.2, 34, nrm(std({ map: inT, color: 0xc0ccc6, roughness: .48, metalness: .12 }), .35), 4.9, 0.002, 0, -Math.PI / 2, 0, 0));
  /* 中下楼梯井地面已黑（16_stair 里单独画），这里把井口内地面盖黑避免被走廊地面污染：由 stw 壁包围，下面再压一块黑面 */
  plane(130, 130, std({ color: 0x0c1413, roughness: 1 }), 0, -0.05, 0, -Math.PI / 2, 0, 0);

  /* 车道标线（褪色黄虚线 + 边线） */
  (function () {
    var c = cvs(128, 512), x = c.getContext('2d'), i;
    x.clearRect(0, 0, 128, 512);
    x.fillStyle = 'rgba(170,150,90,0.55)';
    for (i = 0; i < 6; i++) x.fillRect(58, 20 + i * 84, 12, 46);
    x.fillStyle = 'rgba(170,150,90,0.42)'; x.fillRect(4, 0, 8, 512); x.fillRect(116, 0, 8, 512);
    /* 磨损：随机缺口 */
    for (i = 0; i < 60; i++) { x.clearRect(rand(0, 128), rand(0, 512), rand(3, 12), rand(4, 16)); }
    var t = mkTex(c, 1, 34 / 4.2);
    var m = new THREE.MeshBasicMaterial({ map: t, transparent: true, opacity: .8, depthWrite: false });
    plane(3.6, 34, m, -12.3, 0.012, 0, -Math.PI / 2, 0, 0);
  })();
  /* 车道边路缘（视觉，不碰撞） */
  box(0.14, 0.1, 33.6, M.darkSteel, -16.88, 0.05, 0);

  /* 少量亮积水贴花（加法混合，只在 6 个关键位置：走廊中轴 / 房间门 / 病房门 / 手术室门口 / 出生点前 / 车道中段） */
  function puddle(x, z, w, d, rot, op) {
    var m = bas({ map: T.glowSprite, color: 0x5fb0b8, transparent: true, opacity: op, depthWrite: false, blending: THREE.AdditiveBlending });
    var o = plane(w, d, m, x, 0.013, z, -Math.PI / 2, 0, 0); o.rotation.z = rot;
    CL_FX.drops.push({ mesh: o, spd: rand(.4, 1.0), ph: rand(0, TAU), base: op });
    return o;
  }
  puddle(10.6, 0.4, 6.4, 3.6, .25, .22);
  puddle(12.4, -3.0, 3.6, 2.2, 1.0, .18);
  puddle(4.8, 2.6, 3.2, 2.2, .4, .18);
  puddle(6.2, -9.4, 3.0, 2.2, .8, .16);
  puddle(-15.2, 11.6, 3.4, 2.2, .2, .16);
  puddle(-12.4, -2.6, 3.2, 2.0, .6, .16);
  /* ================================================================ 2) walls (obstacles wall + stairwell-wall) */
  var wallH = 3.0;
  var wallMatCache = {};
  function wallMat(len, h) {
    var rx = Math.max(1, Math.ceil(len / 3)), ry = Math.max(1, Math.ceil(h / 3)), key = rx + '_' + ry;
    if (!wallMatCache[key]) wallMatCache[key] = nrm(std({ map: rTex(T.wall, rx, ry), color: 0xc6d0ca, roughness: .95 }), .32);
    return wallMatCache[key];
  }
  var stwMat = nrm(std({ map: T.wall, color: 0x869693, roughness: .95 }), .3);
  var capM = nrm(std({ map: rTex(T.wall, 2, 1), color: 0xc6d0ca, roughness: .92 }), .25);
  obsAll('wall').forEach(function (o) {
    var c = bc(o), len = Math.max(c.w, c.d);
    var m = new THREE.Mesh(new THREE.BoxGeometry(c.w, wallH, c.d), wallMat(len, wallH));
    m.position.set(c.x, wallH / 2, c.z); addHit(m); world.add(m);
    var cap = new THREE.Mesh(new THREE.BoxGeometry(c.w + 0.04, 0.07, c.d + 0.04), capM);
    cap.position.set(c.x, wallH + 0.035, c.z); world.add(cap);
  });
  obsAll('stairwell-wall').forEach(function (o) {
    var c = bc(o);
    /* 楼梯井改成 1.05m 矮墙/护栏：井口可见（不再是站不进去又看不见的黑箱），
       碰撞仍是 2D 盒子，玩家翻不过去，但能看清里面是个开放楼梯井。 */
    var m = new THREE.Mesh(new THREE.BoxGeometry(c.w, 1.05, c.d), stwMat);
    m.position.set(c.x, 0.525, c.z); addHit(m); world.add(m);
    var cap = new THREE.Mesh(new THREE.BoxGeometry(c.w + 0.1, 0.08, c.d + 0.1), capM);
    cap.position.set(c.x, 1.09, c.z); world.add(cap);
  });

  /* 全图门洞统一处理（纯视觉，碰撞不动，门洞本来就能走）：
     ① 净高统一 2.6m（原来西墙 2.06m 比 brute 还矮）；
     ② 门楣贴图按「门洞长度换算 repeat.x + 竖向 2.6/3.0 取相位」生成，纵向采样带与两侧墙面同一条，
        不再出现原来 0.94m 高的补丁贴图与墙面比例/相位都对不上的问题；
     ③ 门框柱收在洞口内侧，门洞四周读作一樘真正的门。 */
  var DOOR_H = 2.6;
  function doorLintelMat(len) {
    var rx = Math.max(1, Math.ceil(len / 3));
    var t = rTex(T.wall, rx, 0.4 / wallH);
    t.offset.set(0, DOOR_H / wallH);
    return nrm(std({ map: t, color: 0xc6d0ca, roughness: .95 }), .32);
  }
  /* axis 'z'：墙沿 z 展开（厚 thick，门在 x=at、z∈[a0,a1]）；axis 'x'：墙沿 x 展开（门在 z=at） */
  function doorGap(axis, at, a0, a1, thick) {
    var len = a1 - a0, mid = (a0 + a1) / 2, j = 0.05;
    if (axis === 'z') {
      box(thick, 0.4, len + 0.004, doorLintelMat(len), at, DOOR_H + 0.2, mid);   /* 门楣 */
      box(thick + 0.04, 0.07, len + 0.04, capM, at, wallH + 0.035, mid);         /* 墙顶压条补段 */
      box(0.14, DOOR_H, 0.10, M.darkSteel, at, DOOR_H / 2, a0 + j);              /* 门框柱 */
      box(0.14, DOOR_H, 0.10, M.darkSteel, at, DOOR_H / 2, a1 - j);
      box(0.14, 0.10, len - 0.2, M.darkSteel, at, DOOR_H - 0.05, mid);           /* 门楣下横梁 */
    } else {
      box(len + 0.004, 0.4, thick, doorLintelMat(len), mid, DOOR_H + 0.2, at);
      box(len + 0.04, 0.07, thick + 0.04, capM, mid, wallH + 0.035, at);
      box(0.10, DOOR_H, 0.14, M.darkSteel, a0 + j, DOOR_H / 2, at);
      box(0.10, DOOR_H, 0.14, M.darkSteel, a1 - j, DOOR_H / 2, at);
      box(len - 0.2, 0.10, 0.14, M.darkSteel, mid, DOOR_H - 0.05, at);
    }
  }
  doorGap('z', -7.4, -1.2, 0.6, 0.4);     /* 西墙北门（走廊西端） */
  doorGap('z', -7.4, 11.6, 13.2, 0.4);    /* 西墙南门（病房西端） */
  doorGap('z', 2.8, -9.6, -8.0, 0.4);     /* 走廊隔墙 · 手术室门 */
  doorGap('z', 2.8, 2.0, 3.6, 0.4);       /* 走廊隔墙 · 检查室门 */
  doorGap('z', 2.8, 10.0, 11.6, 0.4);     /* 走廊隔墙 · 病房门 */
  doorGap('x', 5.1, 4.0, 5.6, 0.4);       /* 病房北墙门 */
  doorGap('x', -16.7, -12.8, -11.2, 0.6); /* 北墙 · 救护车通道门 */

  /* 合成贴图：灯晕（sprite 用）+ 主走廊地面（基础地面 + 湿亮水膜 + 暗渍，3100x4360 比例 0.6mm/px） */
  function texClGlowSprite() {
    var S = 64, c = cvs(S, S), x = c.getContext('2d');
    var g = x.createRadialGradient(S / 2, S / 2, 0, S / 2, S / 2, S / 2);
    g.addColorStop(0, 'rgba(255,255,255,1)'); g.addColorStop(.35, 'rgba(255,255,255,.55)');
    g.addColorStop(.7, 'rgba(255,255,255,.12)'); g.addColorStop(1, 'rgba(255,255,255,0)');
    x.fillStyle = g; x.fillRect(0, 0, S, S);
    return c;
  }
  /* 主走廊地面合成：把水泥砖地 + 湿亮水膜 + 暗渍/血渍画进一张 512 贴图，repeat 后不再叠几十片贴花 */
  function texClFloorWet() {
    var W = 512, H = 512, c = cvs(W, H), x = c.getContext('2d'), i;
    var base = texClFloor();
    x.drawImage(base, 0, 0);
    /* 水膜：大块椭圆暗亮 + 高光条 */
    for (i = 0; i < 5; i++) {
      var cx = rand(40, W - 40), cy = rand(40, H - 40), rx = rand(50, 120), ry = rand(30, 70);
      var g = x.createRadialGradient(cx, cy, 2, cx, cy, rx);
      g.addColorStop(0, 'rgba(110,150,150,0.34)'); g.addColorStop(.6, 'rgba(70,100,100,0.18)'); g.addColorStop(1, 'rgba(40,60,60,0)');
      x.save(); x.translate(cx, cy); x.rotate(rand(-.5, .5)); x.translate(-cx, -cy);
      x.fillStyle = g; x.beginPath(); x.ellipse(cx, cy, rx, ry, 0, 0, TAU); x.fill(); x.restore();
      x.save(); x.globalCompositeOperation = 'lighter';
      for (var k = 0; k < 2; k++) { x.strokeStyle = 'rgba(170,200,200,' + rand(.06, .14).toFixed(2) + ')'; x.lineWidth = rand(1.0, 2.0); var yy = cy + rand(-ry * .5, ry * .5); clLine(x, cx - rx * .4, yy, cx + rx * .4, yy + rand(-4, 4)); }
      x.restore();
    }
    /* 暗渍/血渍 */
    for (i = 0; i < 6; i++) clBlot(x, rand(0, W), rand(0, H), rand(10, 26), '#2c1612', rand(.32, .55), 8);
    for (i = 0; i < 10; i++) clBlot(x, rand(0, W), rand(0, H), rand(14, 40), '#131c1a', rand(.22, .42), 8);
    clNoise(x, W, H, 10);
    return c;
  }

  /* ================================================================ 3) ceiling (interior -7.2..17) with damaged skylights */
  var ceilM = std({ map: rTex(T.ceil, 24.2 / 6, 34 / 6), color: 0x9aa29c, roughness: .97 });
  plane(24.2, 34, ceilM, 4.9, CEIL, 0, Math.PI / 2, 0, 0);
  /* skylight / ceiling hole: black opening + rim + two crossed light shafts + cold floor pool + fixture */
  function skylight(x, z, w, d, fI) {
    var h = plane(w, d, M.black, x, CEIL - 0.015, z, Math.PI / 2, 0, 0);
    var rimM = bas({ color: 0x93aeab, transparent: true, opacity: .85 });
    box(w + 0.14, 0.05, 0.07, rimM, x, CEIL - 0.03, z - d / 2);
    box(w + 0.14, 0.05, 0.07, rimM, x, CEIL - 0.03, z + d / 2);
    box(0.07, 0.05, d + 0.14, rimM, x - w / 2, CEIL - 0.03, z);
    box(0.07, 0.05, d + 0.14, rimM, x + w / 2, CEIL - 0.03, z);
    var bm = bas({ map: T.beam, color: 0xbfe6e8, transparent: true, opacity: .30, blending: THREE.AdditiveBlending, depthWrite: false, side: THREE.DoubleSide, fog: false });
    var bh = CEIL - 0.08;
    var p1 = plane(w * 0.95, bh, bm, x, bh / 2 + 0.02, z, 0, 0, 0);
    var p2 = plane(w * 0.95, bh, bm, x, bh / 2 + 0.02, z, 0, Math.PI / 2, 0);
    CL_FX.beams.push(bm);
    var pool = glowFloor(0x9fd8d0, .26, x, z, w * 3.0, d * 2.6);
    fixtures.push({ p: new THREE.Vector3(x, CEIL - 0.35, z), c: 0xb9e0e0, i: fI || 9, d: 13 });
  }
  skylight(9.8, -1.2, 1.9, 1.5, 10);    /* main corridor big hole */
  skylight(5.4, 3.0, 1.2, 1.0, 7);      /* corridor, near room door */
  skylight(-2.2, 1.6, 1.1, 0.9, 7);     /* mid-left room hole */
  skylight(8.6, 9.4, 1.2, 1.0, 7);      /* ward hole */
  skylight(10.2, -14.6, 1.1, 0.9, 7);   /* surgery hole */
  skylight(0.0, 12.4, 1.0, 1.0, 6);     /* corridor north of stairwell */

  /* （地面水膜/污渍已并入 texField 合成贴图；04 不再单铺大量透明贴花） */

  /* ================================================================ 5) lighting helpers
     fixtures entries are the only "real light" source: the engine pool lights the closest 6. */
  function fixture(x, y, z, col, i, d, flick) {
    var f = { p: new THREE.Vector3(x, y, z), c: col, i: i, d: d };
    fixtures.push(f);
    return f;
  }
  /* fluorescent tube bar (ceiling mounted): housing + emissive tube + halo quad + fixture */
  function tubeBar(x, z, rotY, len, col, i, d, flick, flickAmp) {
    var g = new THREE.Group();
    var hous = new THREE.Mesh(new THREE.BoxGeometry(len + 0.16, 0.10, 0.22), M.darkSteel); g.add(hous);
    var tubeMat = bas({ color: col }); /* emissive white tube as MeshBasicMaterial */
    var tube = new THREE.Mesh(new THREE.BoxGeometry(len, 0.06, 0.10), tubeMat); tube.position.y = -0.07; g.add(tube);
    var halo = new THREE.Mesh(new THREE.PlaneGeometry(len * 2.4, 2.2), glowMat(col, flick ? .34 : .26)); halo.rotation.x = Math.PI / 2; halo.position.y = -0.12; g.add(halo);
    var spill = new THREE.Mesh(new THREE.PlaneGeometry(len * 2.6, len * 2.6), glowMat(col, .14)); spill.rotation.x = -Math.PI / 2; spill.position.y = -(CEIL - 0.04); g.add(spill);
    g.position.set(x, CEIL - 0.12, z); if (rotY) g.rotation.y = rotY; world.add(g);
    var f = fixture(x, CEIL - 0.35, z, col, i, d, flick);
    if (flick) CL_FX.flick.push({ mat: tubeMat, base: tubeMat.color.clone(), k: 1, t: rand(.2, 3), amp: flickAmp || .6, fix: f, halo: halo.material, haloBase: halo.material.opacity });
    return f;
  }
  /* wall sconce warm bulb (side wall mounted): fixture as real light + glow sphere */
  function wallBulb(x, y, z, col, i, d, big) {
    var bulb = new THREE.Mesh(new THREE.SphereGeometry(big ? 0.09 : 0.06, 8, 6), glowMat(col, .95)); bulb.position.set(x, y, z); world.add(bulb);
    var halo = new THREE.Mesh(new THREE.PlaneGeometry(big ? 1.6 : 1.1, big ? 1.6 : 1.1), glowMat(col, .34)); halo.position.set(x, y, z); halo.rotation.y = Math.PI / 2; world.add(halo);
    var cage = new THREE.Mesh(new THREE.CylinderGeometry(0.11, 0.11, 0.025, 8), M.darkSteel); cage.position.set(x, y + 0.05, z); cage.rotation.z = Math.PI / 2; world.add(cage);
    return fixture(x, y, z, col, i, d);
  }
  /* floor glow under a light, to keep playable space readable */
  function spill(x, z, w, d, col, op) { return glowFloor(col, op, x, z, w, d); }

  /* ---- 6a) ambulance (obstacles: x -13.3..-10.7, z -8.2..-3.2, nose north) ---- */
  (function () {
    var o = obsOne('ambulance'); if (!o) return;
    var c = bc(o), Wd = c.w, L = c.d;
    var g = new THREE.Group(); g.position.set(c.x, 0, c.z); world.add(g);
    function P(w, h, d, m, x, y, z, ry) { var p = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), m); p.position.set(x, y, z); if (ry) p.rotation.y = ry; g.add(p); return p; }
    /* 车漆：脏白（高 roughness）+ 红十字/腰线 贴图 */
    var paint = nrm(std({ map: T.sheet, color: 0xd9dfd6, roughness: .62, metalness: .06 }), .2);
    var sideM = nrm(std({ map: T.ambSide, color: 0xd9dfd6, roughness: .62, metalness: .06 }), .22);
    var topM = nrm(std({ map: T.ambTop, color: 0xd9dfd6, roughness: .62, metalness: .06 }), .2);
    var rearL = 3.5, cabL = L - rearL;                /* 后舱 3.5 m，驾驶室 1.5 m */
    /* 后舱：X 向细长；用 sideM 贴在东/西两侧，顶面用 topM（十字+警灯条），前后用 paint */
    var boxMats = [sideM, sideM, topM, paint, paint, paint];   /* +x, -x, +y, -y, +z, -z */
    var body = new THREE.Mesh(new THREE.BoxGeometry(Wd, 1.92, rearL), boxMats);
    body.position.set(0, 0.34 + 0.96, L / 2 - rearL / 2); g.add(body);
    /* 驾驶室：更窄更低 + 风挡 */
    var cab = new THREE.Mesh(new THREE.BoxGeometry(Wd - 0.14, 1.42, cabL), paint); cab.position.set(0, 0.34 + 0.71, -L / 2 + cabL / 2); g.add(cab);
    var wind = new THREE.Mesh(new THREE.BoxGeometry(Wd - 0.3, 0.56, 0.04), M.glass); wind.position.set(0, 1.42, -L / 2 + 0.02); wind.rotation.x = -0.22; g.add(wind);
    var sideWin = new THREE.Mesh(new THREE.BoxGeometry(Wd - 0.12, 0.46, cabL * 0.5), M.glass); sideWin.position.set(0, 1.46, -L / 2 + cabL * 0.5); g.add(sideWin);
    /* 引擎盖 */
    P(Wd - 0.5, 0.34, 0.5, paint, 0, 0.82, -L / 2 + 0.1);
    /* 保险杠 / 格栅 */
    P(Wd - 0.16, 0.16, 0.12, M.darkSteel, 0, 0.42, -L / 2 - 0.02);
    P(0.9, 0.26, 0.05, M.darkSteel, 0, 0.72, -L / 2 + 0.01);
    /* 警灯条：深灰座 + 红/蓝灯罩（不发光材质，低饱和，避免过曝） */
    P(1.3, 0.12, 0.3, M.darkSteel, 0, 2.36, -L / 2 + 1.25);
    P(0.5, 0.11, 0.22, std({ color: 0x9a3a32, roughness: .4 }), -0.34, 2.42, -L / 2 + 1.25);
    P(0.5, 0.11, 0.22, std({ color: 0x2f5a86, roughness: .4 }), 0.34, 2.42, -L / 2 + 1.25);
    /* 车顶行李架/通风件 */
    P(0.5, 0.08, 0.5, M.darkSteel, 0, 2.30, L / 2 - 0.7);
    /* 轮子（4） */
    [[-Wd / 2 + 0.03, -L / 2 + 0.95], [Wd / 2 - 0.03, -L / 2 + 0.95], [-Wd / 2 + 0.03, L / 2 - 1.2], [Wd / 2 - 0.03, L / 2 - 1.2]].forEach(function (q) {
      var wh = new THREE.Mesh(new THREE.CylinderGeometry(0.36, 0.36, 0.24, 14), M.rubber); wh.rotation.z = Math.PI / 2; wh.position.set(q[0], 0.36, q[1]); g.add(wh);
      var hub = new THREE.Mesh(new THREE.CylinderGeometry(0.16, 0.16, 0.26, 10), M.steel); hub.rotation.z = Math.PI / 2; hub.position.set(q[0], 0.36, q[1]); g.add(hub);
    });
    /* 后门 */
    P(Wd - 0.1, 1.5, 0.05, nrm(std({ map: T.door, color: 0xc2cac0, roughness: .7 }), .2), 0, 1.3, L / 2 + 0.03);
    P(Wd - 0.2, 0.14, 0.1, M.darkSteel, 0, 0.44, L / 2 + 0.03);
    /* 车头灯光斑（暖白，低强度） */
    glowFloor(0xffe4b0, .14, c.x, c.z - L / 2 - 1.2, 3.0, 2.4);
    world.add(g); addHit(g);
  })();

  /* ---- 6b) stretcher (x -13.5..-12.3, z -1.6..0.6) ---- */
  (function () {
    var o = obsOne('stretcher'); if (!o) return;
    var c = bc(o);
    var g = new THREE.Group(); g.position.set(c.x, 0, c.z); g.rotation.y = 0.14; world.add(g);
    var pad = new THREE.Mesh(new THREE.BoxGeometry(c.w - 0.12, 0.10, c.d - 0.22), M_sheet); pad.position.y = 0.68; g.add(pad);
    var frame = new THREE.Mesh(new THREE.BoxGeometry(c.w, 0.06, c.d), M.steel); frame.position.y = 0.60; g.add(frame);
    [[-1, -1], [1, -1], [-1, 1], [1, 1]].forEach(function (s) {
      var leg = new THREE.Mesh(new THREE.BoxGeometry(0.045, 0.58, 0.045), M.steel);
      leg.position.set(s[0] * (c.w / 2 - 0.07), 0.29, s[1] * (c.d / 2 - 0.15)); g.add(leg);
    });
    [[-1], [1]].forEach(function (s) {
      var rail = new THREE.Mesh(new THREE.BoxGeometry(0.03, 0.03, c.d - 0.3), M.chrome);
      rail.position.set(s[0] * (c.w / 2 - 0.02), 0.86, 0); g.add(rail);
    });
    var pil = new THREE.Mesh(new THREE.BoxGeometry(c.w - 0.3, 0.1, 0.36), M_pillow); pil.position.set(0, 0.78, -c.d / 2 + 0.32); g.add(pil);
    world.add(g); addHit(g);
  })();

  /* ---- 6c) dumpsters x2 (x -16.4..-14.8): steel bin with lid, trash bags ---- */
  obsAll('dumpster').forEach(function (o, k) {
    var c = bc(o);
    var g = new THREE.Group(); g.position.set(c.x, 0, c.z); world.add(g);
    var bodyM = nrm(std({ map: T.wall, color: 0x8a7c46, roughness: .75, metalness: .3 }), .25);
    var body = new THREE.Mesh(new THREE.BoxGeometry(c.w - 0.06, 0.95, c.d - 0.06), bodyM); body.position.y = 0.55; g.add(body);
    var lid = new THREE.Mesh(new THREE.BoxGeometry(c.w + 0.04, 0.08, c.d + 0.04), M.darkSteel); lid.position.y = 1.06; lid.rotation.x = k ? -0.06 : 0.05; g.add(lid);
    var rim = new THREE.Mesh(new THREE.BoxGeometry(c.w, 0.05, c.d), M.steel); rim.position.y = 1.01; g.add(rim);
    /* trash bags bulging out */
    for (var b = 0; b < 3; b++) {
      var bag = new THREE.Mesh(new THREE.SphereGeometry(0.26, 8, 6), std({ color: 0x14181a, roughness: .55, metalness: .1 }));
      bag.scale.set(1.0, 0.8, 1.0); bag.position.set(rand(-0.4, 0.4), 1.14, rand(-0.35, 0.35)); g.add(bag);
    }
    /* wheels */
    [[-1, -1], [1, -1], [-1, 1], [1, 1]].forEach(function (s) {
      var wh = new THREE.Mesh(new THREE.CylinderGeometry(0.09, 0.09, 0.06, 8), M.rubber);
      wh.rotation.z = Math.PI / 2; wh.position.set(s[0] * (c.w / 2 - 0.12), 0.09, s[1] * (c.d / 2 - 0.12)); g.add(wh);
    });
    /* graffiti / rust decal on the lane-facing side (west) */
    var dec = new THREE.Mesh(new THREE.PlaneGeometry(0.9, 0.6), bas({ map: T.stain, color: 0x5a3a24, transparent: true, opacity: .5, depthWrite: false }));
    dec.position.set(-c.w / 2 - 0.01, 0.6, 0.1); dec.rotation.y = -Math.PI / 2; g.add(dec);
    world.add(g); addHit(g);
  });
  /* ---- 6d) bin (x -10.0..-9.4) : round metal can ---- */
  (function () {
    var o = obsOne('bin'); if (!o) return;
    var c = bc(o);
    cyl(c.w / 2 - 0.02, c.w / 2 - 0.08, 0.8, 12, nrm(std({ map: T.wall, color: 0x5a6a62, roughness: .7, metalness: .4 }), .25), c.x, 0.4, c.z, true);
    cyl(c.w / 2 + 0.01, c.w / 2 + 0.01, 0.05, 12, M.steel, c.x, 0.82, c.z, false);
    var bag = new THREE.Mesh(new THREE.SphereGeometry(0.22, 8, 6), std({ color: 0x14181a, roughness: .55 })); bag.scale.y = .8; bag.position.set(c.x, 0.86, c.z); world.add(bag);
  })();

  /* ---- 6e) beds (hospital-bed ×4, exam-bed ×1): steel frame + mattress + pillow + headboard ---- */
  function bed(o, opt) {
    opt = opt || {};
    var c = bc(o);
    var g = new THREE.Group(); g.position.set(c.x, 0, c.z); world.add(g);
    var L = Math.max(c.w, c.d), Wd = Math.min(c.w, c.d), alongX = c.ns;
    if (alongX) g.rotation.y = Math.PI / 2;    /* build along local z, rotate when the bed runs east-west */
    var z0 = -L / 2, z1 = L / 2;
    var matt = new THREE.Mesh(new THREE.BoxGeometry(Wd - 0.14, 0.16, L - 0.3), nrm(std({ map: T.sheet, color: 0xdde3d6, roughness: .95 }), .2)); matt.position.y = 0.62; g.add(matt);
    var frame = new THREE.Mesh(new THREE.BoxGeometry(Wd, 0.07, L), M.steel); frame.position.y = 0.50; g.add(frame);
    [[-1, 0], [1, 0]].forEach(function (s) {          /* side rails */
      var r = new THREE.Mesh(new THREE.BoxGeometry(0.04, 0.05, L - 0.2), M.chrome);
      r.position.set(s[0] * (Wd / 2 - 0.02), 0.42, 0); g.add(r);
    });
    [[-1, 0], [1, 0]].forEach(function (s) {          /* legs */
      var leg = new THREE.Mesh(new THREE.BoxGeometry(0.05, 0.46, 0.05), M.steel);
      leg.position.set(s[0] * (Wd / 2 - 0.08), 0.23, z0 + 0.16); g.add(leg);
      var leg2 = new THREE.Mesh(new THREE.BoxGeometry(0.05, 0.46, 0.05), M.steel);
      leg2.position.set(s[0] * (Wd / 2 - 0.08), 0.23, z1 - 0.16); g.add(leg2);
    });
    /* headboard (north end) + footboard */
    var hb = new THREE.Mesh(new THREE.BoxGeometry(Wd, 0.62, 0.05), M.steel); hb.position.set(0, 0.80, z0 + 0.04); g.add(hb);
    var fb = new THREE.Mesh(new THREE.BoxGeometry(Wd, 0.34, 0.05), M.steel); fb.position.set(0, 0.70, z1 - 0.04); g.add(fb);
    var pil = new THREE.Mesh(new THREE.BoxGeometry(Wd - 0.3, 0.12, 0.42), M_pillow); pil.position.set(0, 0.76, z0 + 0.32); g.add(pil);
    /* rumpled blanket lump */
    var bl = new THREE.Mesh(new THREE.BoxGeometry(Wd - 0.22, 0.10, L * 0.45), M_sheet); bl.position.set(rand(-.04, .04), 0.73, z1 - L * 0.3); bl.rotation.y = rand(-.06, .06); g.add(bl);
    if (opt.blood) {
      var st = new THREE.Mesh(new THREE.PlaneGeometry(Wd * .7, L * .5), bas({ map: T.splat, transparent: true, opacity: .55, depthWrite: false }));
      st.rotation.x = -Math.PI / 2; st.position.set(0, 0.725, z1 - L * 0.4); g.add(st);
    }
    world.add(g); addHit(g);
  }
  obsAll('hospital-bed').forEach(function (o, i) { bed(o, { blood: i === 1 || i === 3 }); });
  obsAll('exam-bed').forEach(function (o) { bed(o, {}); });

  /* ---- 6f) carts (4): stainless tray cart with drawers + boxes ---- */
  obsAll('cart').forEach(function (o, i) {
    var c = bc(o);
    var g = new THREE.Group(); g.position.set(c.x, 0, c.z); world.add(g);
    var m = nrm(std({ map: T.cabinet, color: 0x9fb0b4, roughness: .4, metalness: .55 }), .2);
    var topM = M.steel;
    var h = 0.92;
    var body = new THREE.Mesh(new THREE.BoxGeometry(c.w - 0.08, h - 0.16, c.d - 0.08), m); body.position.y = h / 2 + 0.02; g.add(body);
    var top = new THREE.Mesh(new THREE.BoxGeometry(c.w, 0.05, c.d), topM); top.position.y = h + 0.02; g.add(top);
    /* top rail / handle */
    var rail = new THREE.Mesh(new THREE.BoxGeometry(c.w + 0.04, 0.04, 0.04), M.chrome); rail.position.set(0, h + 0.12, -c.d / 2 + 0.03); g.add(rail);
    [[-1, 0], [1, 0]].forEach(function (s) {
      var post = new THREE.Mesh(new THREE.BoxGeometry(0.03, 0.14, 0.03), M.chrome); post.position.set(s[0] * (c.w / 2 - 0.03), h + 0.06, -c.d / 2 + 0.03); g.add(post);
    });
    /* wheels */
    [[-1, -1], [1, -1], [-1, 1], [1, 1]].forEach(function (s) {
      var wh = new THREE.Mesh(new THREE.CylinderGeometry(0.05, 0.05, 0.04, 8), M.rubber);
      wh.rotation.z = Math.PI / 2; wh.position.set(s[0] * (c.w / 2 - 0.1), 0.05, s[1] * (c.d / 2 - 0.1)); g.add(wh);
    });
    /* clutter on top: little boxes / tray */
    if (i % 2 === 0) {
      var tray = new THREE.Mesh(new THREE.BoxGeometry(c.w * .55, 0.08, c.d * .55), M_card); tray.position.set(rand(-.1, .1), h + 0.08, rand(-.1, .1)); tray.rotation.y = rand(-.3, .3); g.add(tray);
    } else {
      var tr2 = new THREE.Mesh(new THREE.CylinderGeometry(0.14, 0.12, 0.05, 14), M.chrome); tr2.position.set(rand(-.08, .08), h + 0.07, 0); g.add(tr2);
    }
    world.add(g); addHit(g);
  });

  /* ---- 6g) iv stands (2): pole + base + bag ---- */
  obsAll('iv-stand').forEach(function (o, i) {
    var g = new THREE.Group(); g.position.set(o.x, 0, o.z); world.add(g);
    var base = new THREE.Mesh(new THREE.CylinderGeometry(0.05, 0.26, 0.05, 10), M.steel); base.position.y = 0.035; g.add(base);
    var pole = new THREE.Mesh(new THREE.CylinderGeometry(0.016, 0.016, 1.9, 8), M.chrome); pole.position.y = 1.0; g.add(pole);
    var bar = new THREE.Mesh(new THREE.CylinderGeometry(0.012, 0.012, 0.42, 6), M.chrome); bar.rotation.z = Math.PI / 2; bar.position.y = 1.92; g.add(bar);
    /* bag (clear-ish) */
    var bag = new THREE.Mesh(new THREE.BoxGeometry(0.14, 0.26, 0.05), std({ color: 0xbfd4cc, transparent: true, opacity: .62, roughness: .3, metalness: 0 })); bag.position.set(0.15, 1.74, 0); g.add(bag);
    var tube = new THREE.Mesh(new THREE.CylinderGeometry(0.006, 0.006, 0.5, 4), std({ color: 0x2a3330, roughness: .5 })); tube.position.set(0.15, 1.42, 0.02); g.add(tube);
    /* hook */
    cyl(0.03, 0.03, 0.02, 8, M.chrome, 0, 1.98, 0, false).visible = false;
    world.add(g);
    /* collision: pole footprint is the circle obstacle already in MAP.obstacles */
  });

  /* ---- 6h) surgery table + surgical lamp (circle obstacle pole) ---- */
  (function () {
    var o = obsOne('surgery-table'); if (!o) return;
    var c = bc(o);
    var g = new THREE.Group(); g.position.set(c.x, 0, c.z); world.add(g);
    var st = nrm(std({ color: 0x9aa6a8, roughness: .35, metalness: .75 }), .2);
    var top = new THREE.Mesh(new THREE.BoxGeometry(c.w, 0.09, c.d), M_sheet); top.position.y = 0.94; g.add(top);
    /* segmented pads */
    var padM = nrm(std({ map: T.sheet, color: 0xb9c2b8, roughness: .9 }), .2);
    var pad1 = new THREE.Mesh(new THREE.BoxGeometry(c.w - 0.18, 0.09, c.d * .42), padM); pad1.position.y = 1.0; pad1.position.z = -c.d * .24; g.add(pad1);
    var pad2 = new THREE.Mesh(new THREE.BoxGeometry(c.w - 0.18, 0.07, c.d * .3), padM); pad2.position.y = 0.99; pad2.position.z = c.d * .14; g.add(pad2);
    /* column + base */
    var col = new THREE.Mesh(new THREE.CylinderGeometry(0.11, 0.13, 0.86, 10), st); col.position.y = 0.44; g.add(col);
    var base = new THREE.Mesh(new THREE.BoxGeometry(c.w * .9, 0.07, c.d * .5), M.darkSteel); base.position.y = 0.04; g.add(base);
    /* side rails */
    [[-1, 0], [1, 0]].forEach(function (s) {
      var r = new THREE.Mesh(new THREE.BoxGeometry(0.03, 0.04, c.d * .7), M.chrome); r.position.set(s[0] * (c.w / 2 - 0.02), 0.86, 0); g.add(r);
    });
    world.add(g); addHit(g);
  })();
  (function () {
    var o = obsOne('surgical-lamp'); if (!o) return;
    var g = new THREE.Group(); g.position.set(o.x, 0, o.z); world.add(g);
    /* column (its collision footprint is the circle obstacle itself) */
    var col = new THREE.Mesh(new THREE.CylinderGeometry(0.05, 0.07, 2.55, 10), M.chrome); col.position.y = 1.28; g.add(col);
    /* arm reaching to the table */
    var arm = new THREE.Mesh(new THREE.BoxGeometry(0.06, 0.06, 1.1), M.steel); arm.position.set(-0.5, 2.3, 0.25); arm.rotation.y = 0.9; g.add(arm); var arm2 = new THREE.Mesh(new THREE.BoxGeometry(0.05, 0.4, 0.05), M.steel); arm2.position.set(-0.95, 2.2, 0.4); g.add(arm2);
    /* lamp head: big disk of 6 small lenses + ring; keep it round (reference: round shadowless lamp) */
    var head = new THREE.Group(); head.position.set(-0.95, 1.98, 0.4); g.add(head);
    var ring = new THREE.Mesh(new THREE.TorusGeometry(0.50, 0.05, 8, 22), M.steel); ring.rotation.x = Math.PI / 2; head.add(ring);
    var inner = new THREE.Mesh(new THREE.CylinderGeometry(0.44, 0.44, 0.08, 22), M.darkSteel); inner.position.y = 0.02; head.add(inner);
    var lensM = bas({ color: 0xe9f6e6 });
    var lensPos = [[0, 0], [0.2, 0], [-0.2, 0], [0, 0.2], [0, -0.2], [0.14, 0.14], [-0.14, 0.14], [0.14, -0.14], [-0.14, -0.14]];
    lensPos.forEach(function (q) {
      var l = new THREE.Mesh(new THREE.CylinderGeometry(0.075, 0.075, 0.03, 10), lensM); l.position.set(q[0], -0.03, q[1]); head.add(l);
    });
    var halo = new THREE.Mesh(new THREE.PlaneGeometry(3.0, 3.0), glowMat(0xdff6e2, .30)); halo.rotation.x = Math.PI / 2; halo.position.set(-0.95, 1.86, 0.4); g.add(halo);
    world.add(g);
    /* spotlight fixture: bright cold surgical light + floor pool on the table area */
    fixtures.push({ p: new THREE.Vector3(o.x - 0.95, 1.9, o.z + 0.4), c: 0xdff6e2, i: 34, d: 16 });
    spill(o.x - 0.95, o.z + 0.4, 5.0, 5.0, 0xcfeede, .30);
  })();

  /* ---- 6i) cabinets (file-cabinet, instrument-cabinet, cabinet) ---- */
  function drawerCab(o, faceMat, h, faceDir) {
    var c = bc(o);
    var g = new THREE.Group(); g.position.set(c.x, 0, c.z); world.add(g);
    var bodyM = nrm(std({ map: T.wall, color: 0x6c7876, roughness: .75, metalness: .35 }), .25);
    var body = new THREE.Mesh(new THREE.BoxGeometry(c.w, h, c.d), bodyM); body.position.y = h / 2; g.add(body);
    var cap = new THREE.Mesh(new THREE.BoxGeometry(c.w + 0.03, 0.05, c.d + 0.03), M.darkSteel); cap.position.y = h + 0.02; g.add(cap);
    /* drawer face on the long side facing the room */
    var longX = c.w >= c.d;
    var fw = longX ? c.w - 0.04 : 0.02, fd = longX ? 0.02 : c.d - 0.04;
    var fh = h - 0.12;
    var fx = c.x, fz = c.z;
    var face = new THREE.Mesh(new THREE.PlaneGeometry(longX ? c.w - 0.04 : c.d - 0.04, fh), faceMat);
    /* faceDir: which side of the long axis the drawers face: 'n','s','e','w' */
    if (longX) {
      face.rotation.y = (faceDir === 'n' ? Math.PI : 0);
      face.position.set(0, h / 2, (faceDir === 'n' ? -1 : 1) * (c.d / 2 + 0.011));
    } else {
      face.rotation.y = (faceDir === 'w' ? -Math.PI / 2 : Math.PI / 2);
      face.position.set((faceDir === 'w' ? -1 : 1) * (c.w / 2 + 0.011), h / 2, 0);
    }
    g.add(face);
    return g;
  }
  /* file-cabinet: one full wall x 6.6..16.6, z 5.5..6.3, facing south (into ward) */
  (function () {
    var o = obsOne('file-cabinet'); if (!o) return;
    var c = bc(o);
    /* 文件柜正面：自绘一张 10 扇抽屉柜面（x 向平铺 10 列 × 3 行），让正面朝南（-z 墙反侧 -> +z 朝病房） */
    var W = 1024, H = 256, cv = cvs(W, H), x = cv.getContext('2d'), i, j;
    x.fillStyle = '#59656a'; x.fillRect(0, 0, W, H);
    var cols = 10, rows = 3, cw = W / cols, rh = H / rows;
    for (j = 0; j < rows; j++) for (i = 0; i < cols; i++) {
      var v = rand(-10, 10);
      x.fillStyle = 'rgb(' + Math.round(124 + v) + ',' + Math.round(134 + v) + ',' + Math.round(138 + v) + ')';
      x.fillRect(i * cw + 3, j * rh + 3, cw - 6, rh - 6);
      x.strokeStyle = 'rgba(20,28,30,0.7)'; x.lineWidth = 2; x.strokeRect(i * cw + 3, j * rh + 3, cw - 6, rh - 6);
      x.fillStyle = 'rgba(226,228,206,0.7)'; x.fillRect(i * cw + cw * .30, j * rh + 10, cw * .4, 9);
      x.fillStyle = '#252e31'; x.fillRect(i * cw + cw * .34, j * rh + rh - 22, cw * .32, 6);
      x.fillStyle = 'rgba(220,230,230,0.14)'; x.fillRect(i * cw + 3, j * rh + 3, cw - 6, 3);
    }
    for (i = 0; i < 26; i++) clBlot(x, rand(0, W), rand(0, H), rand(8, 30), Math.random() < .5 ? '#6a4a30' : '#33403f', rand(.08, .22), 6);
    clNoise(x, W, H, 10);
    var ft = mkTex(cv, 1, 1);
    var fm = nrm(std({ map: ft, color: 0xb2bcc0, roughness: .55, metalness: .35, emissive: 0x1a2224, emissiveMap: ft, emissiveIntensity: .55 }), .3);
    var g = new THREE.Group(); g.position.set(c.x, 0, c.z); world.add(g);
    var bodyM = nrm(std({ map: rTex(T.wall, 6, 1), color: 0x7a8686, roughness: .75, metalness: .3 }), .25);
    /* 抽屉柜盒：局部 z 0..0.8（贴合障碍矩形 5.5..6.3），正面在局部 z=0.8（= 世界 z 6.3，朝南） */
    var body = new THREE.Mesh(new THREE.BoxGeometry(c.w, 1.95, c.d), bodyM); body.position.set(0, 0.975, c.d / 2); g.add(body);
    /* 正面：用同一个 Box 的南面贴抽屉柜贴图（避免共面 z-fight），整面作为独立薄片放在局部 z=c.d+0.008 */
    var backing = new THREE.Mesh(new THREE.BoxGeometry(c.w - 0.08, 1.88, 0.02), bodyM); backing.position.set(0, 0.96, c.d - 0.005); g.add(backing);
    var face = new THREE.Mesh(new THREE.PlaneGeometry(c.w - 0.06, 1.84), fm); face.position.set(0, 0.96, c.d + 0.012); g.add(face);
    var cap = new THREE.Mesh(new THREE.BoxGeometry(c.w + 0.04, 0.06, c.d + 0.04), M.darkSteel); cap.position.set(0, 1.97, c.d / 2); g.add(cap);
    /* 顶部堆几个纸箱/文件夹 */
    for (i = 0; i < 4; i++) { var bx = new THREE.Mesh(new THREE.BoxGeometry(rand(.5, .9), rand(.18, .34), .5), M_card); bx.position.set(-3.6 + i * 2.3 + rand(-.3, .3), 2.1, c.d / 2 + rand(-.08, .08)); bx.rotation.y = rand(-.2, .2); g.add(bx); }
    world.add(g); addHit(g);
  })();
  /* instrument-cabinets ×2: one against north wall (long X), one against east wall (long Z) */
  obsAll('instrument-cabinet').forEach(function (o, i) {
    var c = bc(o);
    var fm = nrm(std({ map: rTex(T.instrCab, c.w >= c.d ? Math.round(c.w / 1.0) : Math.round(c.d / 1.0), 1), color: 0xaab8b6, roughness: .4, metalness: .5 }), .25);
    drawerCab(o, fm, 1.9, c.w >= c.d ? 's' : 'w');
  });
  /* cabinets: exam room one (small), surgery side, ward */
  obsAll('cabinet').forEach(function (o, i) {
    var c = bc(o);
    var fm = nrm(std({ map: rTex(T.cabinet, Math.max(1, Math.round(Math.max(c.w, c.d) / 0.9)), 1), color: 0x9fa8a6, roughness: .7, metalness: .25 }), .25);
    /* face toward the nearest open side: use long axis; for the exam-room one (x 1.2..2.4) face west (into room) */
    drawerCab(o, fm, i === 0 ? 1.75 : 1.55, c.w >= c.d ? 's' : 'w');
  });

  /* ================================================================ 7) curtains (PASS-THROUGH, visual only) + posts
     Curtain cloth is added to world but NOT to hitTargets and NOT to obstacles — bullets fly through, players walk through.
     Curtain-post circles (obstacle kind curtain-post) get a thin chrome pole + top rail. */
  CURTAINS.forEach(function (q) {
    var x0 = q[0], z0 = q[1], x1 = q[2], z1 = q[3];
    var len = Math.hypot(x1 - x0, z1 - z0), ax = x1 - x0, az = z1 - z0;
    var ang = Math.atan2(ax, az);   /* rotation.y so that local Z runs along the curtain */
    var cloth = new THREE.Mesh(new THREE.PlaneGeometry(Math.min(len, 1.35), 1.92),
      std({ map: rTex(T.curtain, Math.max(1, Math.round(len / 0.7)), 1), color: 0xc8d0c4, roughness: .95, transparent: true, opacity: .9, side: THREE.DoubleSide }));
    cloth.position.set((x0 + x1) / 2, 1.06, (z0 + z1) / 2); cloth.rotation.y = ang + Math.PI / 2;
    world.add(cloth);
    /* top rail */
    var rail = new THREE.Mesh(new THREE.CylinderGeometry(0.018, 0.018, len + 0.12, 6), M.chrome);
    rail.position.set((x0 + x1) / 2, 2.02, (z0 + z1) / 2); rail.rotation.z = Math.PI / 2; rail.rotation.y = -ang + Math.PI / 2;
    /* simpler: rail as thin box aligned to the segment */
    world.remove(rail);
    var rail2 = new THREE.Mesh(new THREE.BoxGeometry(0.03, 0.03, len + 0.1), M.chrome);
    rail2.position.set((x0 + x1) / 2, 2.02, (z0 + z1) / 2); rail2.rotation.y = ang; world.add(rail2);
  });
  /* curtain posts from obstacles (small circles; already thickened to r=0.1 in the data) */
  obsAll('curtain-post').forEach(function (o) {
    cyl(0.05, 0.05, 2.06, 8, M.chrome, o.x, 1.03, o.z, false);
    cyl(0.12, 0.12, 0.03, 8, M.darkSteel, o.x, 0.015, o.z, false);
  });

  /* ================================================================ 8) stairwell: black void + tiny lamp + rail cap */
  (function () {
    var rims = obsAll('stairwell-wall'); if (!rims.length) return;
    var x0 = 1e9, x1 = -1e9, z0 = 1e9, z1 = -1e9;
    rims.forEach(function (o) { x0 = Math.min(x0, o.minX); x1 = Math.max(x1, o.maxX); z0 = Math.min(z0, o.minZ); z1 = Math.max(z1, o.maxZ); });
    /* inner opening = rim box minus 0.4 wall each side */
    var ix0 = x0 + 0.4, ix1 = x1 - 0.4, iz0 = z0 + 0.4, iz1 = z1 - 0.4;
    var cxm = (ix0 + ix1) / 2, czm = (iz0 + iz1) / 2;
    /* black pit: dark floor plane (near-black) + inner walls down 2.5 m so it reads as a hole */
    plane(ix1 - ix0, iz1 - iz0, new THREE.MeshBasicMaterial({ color: 0x000101 }), cxm, 0.012, czm, -Math.PI / 2, 0, 0);
    /* depth cue: darker fill + faint ladder rungs far below */
    var bot = -2.4;
    plane(ix1 - ix0, iz1 - iz0, new THREE.MeshBasicMaterial({ color: 0x000202 }), cxm, bot, czm, -Math.PI / 2, 0, 0);
    var shaftM = std({ color: 0x0a1110, roughness: 1 });
    box(0.03, 2.4, iz1 - iz0, shaftM, ix0 + 0.02, bot / 2, czm);
    box(0.03, 2.4, iz1 - iz0, shaftM, ix1 - 0.02, bot / 2, czm);
    box(ix1 - ix0, 2.4, 0.03, shaftM, cxm, bot / 2, iz0 + 0.02);
    box(ix1 - ix0, 2.4, 0.03, shaftM, cxm, bot / 2, iz1 - 0.02);
    /* far lower landing + narrow ladder (very dark) */
    plane(1.6, 2.4, std({ color: 0x111a18, roughness: 1 }), cxm, bot + 0.01, czm, -Math.PI / 2, 0, 0);
    /* the one small lamp: on the EAST inner wall at y=-0.6, halo faces the corridor (+x) so it reads from outside the pit */
    var lx = ix1 - 0.06, ly = -0.6, lz = czm + 0.4;
    var lamp = new THREE.Mesh(new THREE.SphereGeometry(0.075, 8, 6), bas({ color: 0xdff3e8 })); lamp.position.set(lx, ly, lz); world.add(lamp);
    var lampHalo = new THREE.Mesh(new THREE.PlaneGeometry(1.5, 1.5), glowMat(0xcfeade, .5)); lampHalo.position.set(lx + 0.02, ly, lz); lampHalo.rotation.y = Math.PI / 2; world.add(lampHalo);
    /* a faint halo on the corridor side, floating above the opening at (east rim, y 0.05) so you see a glow from the pit */
    var rimHalo = plane(1.8, 1.0, glowMat(0x9fd8c8, .18), ix1 + 0.12, 0.03, lz, -Math.PI / 2, 0, 0);
    /* fixture for the deep lamp: low intensity, so blackness stays black outside its little halo */
    fixtures.push({ p: new THREE.Vector3(lx + 0.3, 0.15, lz), c: 0xcfeade, i: 3.0, d: 7 });
    /* thin rail bar on rim top */
  })();

  /* ================================================================ 9) top-middle: double door + green fluorescent + stair landing */
  (function () {
    /* double door in the north wall gap x -2.0..2.0, z=-16.4 (wall is -17..-16.4); leaves sit at z=-16.55 */
    var doorM = nrm(std({ map: T.door, color: 0xaab8b0, roughness: .8, metalness: .1 }), .25);
    var frameM = M.darkSteel;
    /* 门洞 x -2..2、墙厚 0.6、净高 2.6：门楣与其它门洞同一套贴图规则，两侧用固定玻璃扇封口
       （原来两扇 0.9m 门叶只盖住中间 1.84m，两侧各 ~1.08m 是透空的黑洞，门上沿也是空的） */
    box(4.0, 0.4, 0.6, doorLintelMat(4.0), 0, DOOR_H + 0.2, -16.7);   /* 门楣 */
    box(4.04, 0.07, 0.64, capM, 0, wallH + 0.035, -16.7);             /* 墙顶压条 */
    box(0.14, 2.6, 0.62, frameM, -1.95, 1.3, -16.7);                  /* 门框立柱 */
    box(0.14, 2.6, 0.62, frameM, 1.95, 1.3, -16.7);
    box(3.76, 0.10, 0.62, frameM, 0, 2.55, -16.7);                    /* 门楣下横梁 */
    /* 中挺 + 两扇活动门叶 */
    box(0.06, 2.50, 0.12, frameM, -0.98, 1.25, -16.66);
    box(0.06, 2.50, 0.12, frameM, 0.98, 1.25, -16.66);
    function leaf(sign) {
      var lf = new THREE.Mesh(new THREE.BoxGeometry(0.93, 2.50, 0.07), doorM);
      lf.position.set(sign * 0.485, 1.25, -16.62);
      lf.rotation.y = sign * 0.06; world.add(lf); addHit(lf);
      return lf;
    }
    leaf(-1); leaf(1);
    /* 两侧固定玻璃扇（贴地 0.12 踢脚 + 1.0m 横撑），把原来两侧的透空洞封上 */
    var sideGlass = std({ color: 0x22322d, roughness: .45, metalness: .15, emissive: 0x081210, emissiveIntensity: 1 });
    [-1, 1].forEach(function (s) {
      box(0.87, 2.50, 0.05, sideGlass, s * 1.445, 1.25, -16.66);
      box(0.87, 0.08, 0.06, frameM, s * 1.445, 1.02, -16.66);
      box(0.87, 0.12, 0.06, frameM, s * 1.445, 0.12, -16.66);
    });
    /* EXIT sign + green fluorescent above the door（现在是贴在实心门楣面上，不再悬在空洞里） */
    var exitSign = plane(0.8, 0.30, bas({ map: T.exit, transparent: true }), 0, 2.82, -16.39, 0, 0, 0);
    var exitGlow = plane(1.6, 0.9, glowMat(0x9fe8c2, .24), 0, 2.80, -16.38, 0, 0, 0);
    var flick = fixture(0, 2.85, -15.7, 0xa6f0c8, 13, 13, true);
    var tubeM = bas({ color: 0xa6f0c8 });
    /* 两根短灯管分列 EXIT 牌两侧（原来一根 1.9m 长管挂在牌子正前方，把牌子遮了一半） */
    [-1, 1].forEach(function (s) {
      box(0.85, 0.06, 0.09, tubeM, s * 1.22, 2.62, -15.9);
      box(0.95, 0.09, 0.16, M.darkSteel, s * 1.22, 2.68, -15.9);
    });
    var tubeHalo = plane(3.4, 1.8, glowMat(0x9fe8c2, .3), 0, 2.6, -15.9, Math.PI / 2, 0, 0);
    spill(0, -14.2, 6.0, 5.0, 0x8fe0bc, .16);
    CL_FX.flick.push({ mat: tubeM, base: tubeM.color.clone(), k: 1, t: rand(.3, 3), amp: .5, fix: flick, halo: tubeHalo.material, haloBase: 0.3 });

    /* stair landing / platform north of the corridor (z -16.4..-13.2 between x -2..2) */
    var landM = nrm(std({ map: T.floor, color: 0x8a9894, roughness: .6 }), .25);
    plane(4.0, 2.6, landM, 0, 0.006, -15.0, -Math.PI / 2, 0, 0);
    /* steps up to the door: 3 low risers (visual only, no collision change) */
    box(2.6, 0.09, 0.3, M.steel, 0, 0.045, -14.6);
    box(2.6, 0.09, 0.3, M.steel, 0, 0.075, -14.86);
    box(2.6, 0.09, 0.3, M.steel, 0, 0.105, -15.12);
    /* landing posts + railings on both sides (thin, non-blocking visual; collision unchanged) */
    [-1, 1].forEach(function (s) {
      [-13.4, -14.2, -15.0].forEach(function (zz) {
        cyl(0.03, 0.03, 0.95, 6, M.steel, s * 1.95, 0.48, zz, false);
      });
      var rail = new THREE.Mesh(new THREE.BoxGeometry(0.04, 0.04, 2.0), M.steel); rail.position.set(s * 1.95, 0.95, -14.2); world.add(rail);
    });
    /* "FLOOR 2 — WARDS / SURGERY" direction board on the wall right of the door (text via canvas) */
  })();

  /* ================================================================ 10) light fixtures (all via fixtures pool; nearest 6 become real lights) */

  /* --- lane: dark-green overhead streetlamp at the lane's north end (cool green, low) --- */
  (function () {
    /* pole at the lane's west curb (non-collision visual; outside walk area edge) */
    var px = -16.3, pz = -12.4;
    cyl(0.06, 0.08, 4.4, 8, M.darkSteel, px, 2.2, pz, false);
    var arm = box(0.05, 0.05, 1.4, M.darkSteel, px, 4.36, pz + 0.62);     /* arm reaches east over the lane */
    box(0.5, 0.10, 0.28, M.darkSteel, px, 4.30, pz + 1.3);                /* lamp housing */
    var bulbM = bas({ color: 0x7fe0a8 }); box(0.4, 0.05, 0.2, bulbM, px, 4.24, pz + 1.3);
    var halo = plane(4.4, 4.4, glowMat(0x7fe0a8, .26), px, 4.2, pz + 1.3, Math.PI / 2, 0, 0);
    spill(px + 1.2, pz + 1.2, 7.5, 7.5, 0x6fd0a0, .16);
    var f = fixture(px, 4.0, pz + 1.3, 0x8fe8b8, 16, 15, true);
    CL_FX.flick.push({ mat: bulbM, base: bulbM.color.clone(), k: 1, t: rand(.2, 2), amp: .45, fix: f, halo: halo.material, haloBase: .26 });
  })();
  /* --- lane: faint cool spill from the north gate + mid-lane fill (keep it moody but readable) --- */
  (function () {
    fixture(-12.4, 3.6, 10.5, 0x9fc4c4, 9, 16);
    fixture(-12.4, 3.6, -9.5, 0x9fc4c4, 8, 15);
    spill(-12.4, 10.8, 7.5, 6.5, 0x8fb8b8, .10);
    spill(-12.4, -9.5, 7.5, 6.5, 0x8fb8b8, .10);
  })();
  /* --- lane: second dim green wall lamp on the clinic's outside wall (x=-7.62 side) --- */
  (function () {
    var x = -7.64, z = 8.0, y = 2.4;
    box(0.12, 0.24, 0.16, M.darkSteel, x - 0.06, y, z);
    var bulbM = bas({ color: 0x86d6a2 }); box(0.10, 0.16, 0.10, bulbM, x - 0.12, y - 0.02, z);
    var halo = plane(1.9, 1.9, glowMat(0x7fd6a0, .28), x - 0.14, y, z, 0, -Math.PI / 2, 0);
    spill(x - 1.4, z, 4.4, 4.4, 0x6fd0a0, .14);
    fixture(x - 0.5, y, z, 0x8fe0b4, 7, 10);
  })();
  /* --- ambulance dome light: small red/blue bar glow (non-blinking or slow; low intensity) --- */
  (function () {
    var o = obsOne('ambulance'); if (!o) return;
    var c = bc(o);
    var halo = plane(1.6, 1.2, glowMat(0xb04a3a, .22), c.x, 2.42, c.z - c.d / 2 + 1.3, Math.PI / 2, 0, 0);
    fixture(c.x, 2.4, c.z - c.d / 2 + 1.3, 0xd07060, 3.0, 7);
  })();

  /* --- mid-left room: two warm wall lamps (reference: warm yellow wall lights) --- */
  (function () {
    /* on the west wall of the mid room (x -7.2 inner face = -7.2) */
    wallBulb(-7.14, 2.05, -3.0, 0xffc878, 12, 11, true);
    wallBulb(-7.14, 2.05, 1.6, 0xffc878, 10, 10, false);
    spill(-6.2, -3.0, 4.6, 4.6, 0xffb868, .20);
    spill(-6.2, 1.6, 4.2, 4.2, 0xffb868, .18);
    /* a small warm lamp also inside the room's mid-east corner */
    wallBulb(2.55, 2.0, 0.2, 0xffd08a, 8, 9, false);
  })();
  /* --- main corridor: ceiling tubes (mixed: 2 working cool-white, 1 flickering) --- */
  (function () {
    tubeBar(8.4, -6.6, 0, 2.2, 0xd6e8ea, 18, 14, true, .55);    /* flickering, near surgery door */
    tubeBar(3.6, -1.6, Math.PI / 2, 2.0, 0xcfe2e4, 13, 12, false);
    tubeBar(4.0, 3.2, Math.PI / 2, 2.0, 0xcfe2e4, 12, 12, false);
    tubeBar(6.6, 4.2, 0, 1.8, 0xb9d8da, 9, 11, true, .6);        /* flickering */
    tubeBar(15.0, -2.4, Math.PI / 2, 2.0, 0xcfe2e4, 11, 11, false);
    tubeBar(14.8, 3.0, Math.PI / 2, 1.8, 0xb9d8da, 9, 10, true, .7);
  })();

  /* --- surgery room (top-right): one big strong cold-white panel + a smaller one --- */
  (function () {
    /* big 2x2 panel over the table */
    var px = 8.6, pz = -12.4;
    var panelM = bas({ color: 0xe4f4ee });
    box(1.8, 0.06, 0.9, panelM, px, CEIL - 0.10, pz);
    box(2.0, 0.10, 1.1, M.darkSteel, px, CEIL - 0.04, pz);
    var halo = plane(5.0, 4.6, glowMat(0xdff2e8, .26), px, CEIL - 0.12, pz, Math.PI / 2, 0, 0);
    spill(px, pz, 6.5, 6.0, 0xcfeade, .2);
    fixture(px, CEIL - 0.3, pz, 0xdff2ea, 22, 14);
    /* secondary tube near the door / cabinets */
    tubeBar(13.6, -13.6, 0, 2.0, 0xdff0e8, 10, 11, false);
    tubeBar(5.2, -14.2, Math.PI / 2, 1.8, 0xcfe2e4, 9, 10, false);
  })();

  /* --- ward (bottom-right): one dim cold tube + one flickering --- */
  (function () {
    tubeBar(9.6, 9.6, 0, 2.4, 0xd8ecec, 20, 14, false);
    spill(10.6, 7.2, 8.0, 4.4, 0xcfe8e6, .20);
    fixture(10.6, 2.2, 7.6, 0xcfe8e8, 17, 13);
    tubeBar(12.8, 13.4, 0, 2.0, 0xcfe6e8, 15, 13, true, .65);
    tubeBar(5.6, 11.0, Math.PI / 2, 1.6, 0xb9d4d8, 7, 9, false);
  })();

  /* --- mid-left room: one cool tube near the door (plus the warm lamps above) --- */
  (function () {
    tubeBar(-1.6, -5.4, 0, 1.8, 0xb9d2d6, 7, 10, true, .55);
  })();

  /* ================================================================ 11) FX: dust motes + drifting haze + beams breathing
     Update hook follows the gas-station/rooftop convention: window.updateClinicFX(dt) called each frame by index.html. */
  (function () {
    /* dust motes (Points) */
    var n = 260, pos = new Float32Array(n * 3), i;
    for (i = 0; i < n; i++) { pos[i * 3] = rand(-16.6, 16.6); pos[i * 3 + 1] = rand(0.2, 2.9); pos[i * 3 + 2] = rand(-16.6, 16.6); }
    var g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.BufferAttribute(pos, 3));
    var dust = new THREE.Points(g, new THREE.PointsMaterial({ color: 0xb8d0cc, size: 0.035, transparent: true, opacity: .32, blending: THREE.AdditiveBlending, depthWrite: false }));
    dust.frustumCulled = false; world.add(dust); CL_FX.dust = dust;
  })();

  window.updateClinicFX = function (dt) {
    if (!CL_FX.dust) return;
    CL_FX.t += dt; var t = CL_FX.t;
    /* flicker: failed tubes + green exit */
    for (var i = 0; i < CL_FX.flick.length; i++) {
      var f = CL_FX.flick[i];
      f.t -= dt;
      if (f.t <= 0) {
        f.t = rand(.06, .9);
        f.k = Math.random() < .22 ? rand(1 - f.amp, 1) : 1;
        f.mat.color.copy(f.base).multiplyScalar(f.k);
        if (f.fix) f.fix.k = f.k;
        if (f.halo) f.halo.opacity = f.haloBase * (0.55 + 0.45 * f.k);
      }
    }
    /* puddles breathe slightly (scale) */
    for (i = 0; i < CL_FX.drops.length; i++) {
      var p = CL_FX.drops[i];
      var k = 1 + 0.05 * Math.sin(t * p.spd + p.ph);
      p.mesh.scale.set(k, k, 1);
    }
    /* skylight beams: slow shimmer (keep __base as the frozen opacity) */
    for (i = 0; i < CL_FX.beams.length; i++) {
      var bm = CL_FX.beams[i]; if (bm.__base === undefined) bm.__base = bm.opacity;
      bm.opacity = bm.__base * (0.86 + 0.2 * Math.sin(t * 0.7 + i * 1.7));
    }
    /* dust motes drift */
    var g = CL_FX.dust.geometry, a = g.attributes.position;
    for (i = 0; i < a.count; i++) {
      a.array[i * 3 + 1] += Math.sin(t * 0.25 + i) * 0.0009;
      a.array[i * 3] += Math.sin(t * 0.17 + i * 1.7) * 0.0011;
      if (a.array[i * 3 + 1] > 2.95) a.array[i * 3 + 1] = 0.15;
    }
    a.needsUpdate = true;
  };

  /* ================================================================ 12) FX driver hook (no index.html edit)
     index.html only calls updateSupermarketFX(dt) each frame (SM_FX.dust gate). We piggy-back on it via ctx.SM_FX:
     - SM_FX.dust   = our dust Points  → index.html drifts it every frame (so dust stops when we null it).
     - SM_FX.flicker: unused by us (index.html would poke mat.emissiveIntensity).
     - SM_FX.sway   : we add ONE dummy entry whose node.rotation.z setter is our per-frame tick().
     reducedEffects: index.html toggles body.reduced-effects (syncComfort). We observe the class + check each tick:
       on → restore steady tube colours, puddle scale 1, beam base opacity; null SM_FX.dust so index.html stops the dust drift;
       off → reattach SM_FX.dust and resume. */
  (function () {
    if (!CL_SM_FX || !CL_SM_FX.sway) return;
    var sw = CL_SM_FX.sway;
    /* remove any previous clinic driver (re-entrant build) */
    for (var i = sw.length - 1; i >= 0; i--) if (sw[i] && sw[i].__clinic) sw.splice(i, 1);
    CL_FX.frozen = null;
    var node = { rotation: { z: 0 } };
    var _z = 0;
    Object.defineProperty(node.rotation, 'z', {
      get: function () { return _z; },
      set: function (v) { _z = v; if (CL_FX.tick) CL_FX.tick(); }
    });
    sw.push({ __clinic: true, node: node, base: 0, amp: 0, spd: 0, ph: 0 });
    CL_SM_FX.dust = CL_FX.dust;          /* non-null: lets updateSupermarketFX run (and drift dust) */
    CL_SM_FX.fog = null;
    /* make sure supermarket's own sway/flicker lists don't leak leftovers (they clear on their own build) */
    function reduced() {
      try { return document.body.classList.contains('reduced-effects'); } catch (e) { return false; }
    }
    /* dummy 0-point dust: keeps SM_FX.dust truthy so the frame tick keeps running, but index.html's drift loop over 0 points does nothing */
    var dummyDust = null;
    try {
      var dg = new THREE.BufferGeometry();
      dg.setAttribute('position', new THREE.BufferAttribute(new Float32Array(3), 3));
      dummyDust = new THREE.Points(dg, new THREE.PointsMaterial({ size: 0.01, transparent: true, opacity: 0 }));
      dummyDust.frustumCulled = false;
    } catch (e) {}
    function freeze(state) {
      CL_FX.frozen = state;
      var i;
      if (state) {
        CL_SM_FX.dust = dummyDust || CL_FX.dust;     /* stop index.html's dust drift but keep the tick alive */
        for (i = 0; i < CL_FX.flick.length; i++) {
          var f = CL_FX.flick[i]; f.k = 1;
          f.mat.color.copy(f.base);
          if (f.fix) f.fix.k = 1;
          if (f.halo) f.halo.opacity = f.haloBase;
        }
        for (i = 0; i < CL_FX.drops.length; i++) CL_FX.drops[i].mesh.scale.set(1, 1, 1);
        for (i = 0; i < CL_FX.beams.length; i++) CL_FX.beams[i].opacity = CL_FX.beams[i].__base || 0.30;
      } else {
        CL_SM_FX.dust = CL_FX.dust;                  /* restore dust drift + full animation */
      }
    }
    /* remember base opacities */
    for (i = 0; i < CL_FX.beams.length; i++) if (CL_FX.beams[i].__base === undefined) CL_FX.beams[i].__base = CL_FX.beams[i].opacity;

    CL_FX.tick = function () {
      var now = reduced();
      if (now !== CL_FX.frozen) freeze(now);
      if (now) return;                               /* frozen: nothing animates */
      if (window.updateClinicFX) window.updateClinicFX(1 / 60);
    };
    /* if page loads with reducedEffects already on, apply immediately */
    if (reduced()) freeze(true);
    try {
      var mo = new MutationObserver(function () { var now = reduced(); if (now !== CL_FX.frozen) freeze(now); });
      mo.observe(document.body, { attributes: true, attributeFilter: ['class'] });
      CL_FX.__mo = mo;
    } catch (e) {}
  })();

}


  M["clinic"] = {
    id: "clinic",
    version: 1,
    data: DATA,
    build: function (ctx) { buildClinicScene(ctx); }
  };
})();
