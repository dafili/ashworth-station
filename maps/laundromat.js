(function () {
  "use strict";
  var M = (window.__MAP_MODULES__ = window.__MAP_MODULES__ || {});
  var DATA = {
  "version": 1,
  "id": "laundromat",
  "name": "Ashworth Laundromat",
  "env": {
    "background": "#070d12",
    "fog": {
      "color": "#0c161d",
      "density": 0.016
    },
    "ambient": {
      "color": "#34414a",
      "intensity": 0.62
    },
    "hemi": {
      "sky": "#5c7182",
      "ground": "#15191c",
      "intensity": 0.5
    }
  },
  "play": {
    "playerBounds": {
      "minX": -16.0,
      "maxX": 16.0,
      "minZ": -15.0,
      "maxZ": 15.0
    },
    "enemyBounds": {
      "minX": -16.0,
      "maxX": 16.0,
      "minZ": -15.0,
      "maxZ": 15.0
    },
    "playerSpawn": {
      "x": 0.0,
      "y": 0,
      "z": 11.3
    },
    "spawnZones": [
      {
        "name": "nw-service-yard",
        "rect": {
          "minX": -11.8,
          "maxX": -8.2,
          "minZ": -14.2,
          "maxZ": -12.2
        },
        "weight": 2
      },
      {
        "name": "north-trash-alley",
        "rect": {
          "minX": -1.6,
          "maxX": 1.6,
          "minZ": -14.4,
          "maxZ": -12.4
        },
        "weight": 2
      },
      {
        "name": "ne-supply-corner",
        "rect": {
          "minX": 8.2,
          "maxX": 11.8,
          "minZ": -14.2,
          "maxZ": -12.2
        },
        "weight": 1
      },
      {
        "name": "east-rear-corridor",
        "rect": {
          "minX": 14.6,
          "maxX": 15.5,
          "minZ": -0.6,
          "maxZ": 0.6
        },
        "weight": 1
      },
      {
        "name": "west-boiler-corridor",
        "rect": {
          "minX": -15.5,
          "maxX": -14.6,
          "minZ": -0.6,
          "maxZ": 0.6
        },
        "weight": 1
      }
    ],
    "obstacles": [
      {
        "type": "box",
        "kind": "north-wall",
        "minX": -16.0,
        "maxX": -14.9,
        "minZ": -8.0,
        "maxZ": -7.7,
        "y0": 0,
        "h": 3.1
      },
      {
        "type": "box",
        "kind": "north-wall",
        "minX": -12.9,
        "maxX": 3.2,
        "minZ": -8.0,
        "maxZ": -7.7,
        "y0": 0,
        "h": 3.1
      },
      {
        "type": "box",
        "kind": "north-wall",
        "minX": 5.2,
        "maxX": 12.8,
        "minZ": -8.0,
        "maxZ": -7.7,
        "y0": 0,
        "h": 3.1
      },
      {
        "type": "box",
        "kind": "north-wall",
        "minX": 14.8,
        "maxX": 16.0,
        "minZ": -8.0,
        "maxZ": -7.7,
        "y0": 0,
        "h": 3.1
      },
      {
        "type": "box",
        "kind": "west-wing-wall",
        "minX": -10.2,
        "maxX": -9.9,
        "minZ": -7.7,
        "maxZ": -1.0,
        "y0": 0,
        "h": 3.1
      },
      {
        "type": "box",
        "kind": "west-wing-wall",
        "minX": -10.2,
        "maxX": -9.9,
        "minZ": 1.0,
        "maxZ": 7.7,
        "y0": 0,
        "h": 3.1
      },
      {
        "type": "box",
        "kind": "east-wing-wall",
        "minX": 10.2,
        "maxX": 10.5,
        "minZ": -7.7,
        "maxZ": -1.0,
        "y0": 0,
        "h": 3.1
      },
      {
        "type": "box",
        "kind": "east-wing-wall",
        "minX": 10.2,
        "maxX": 10.5,
        "minZ": 1.0,
        "maxZ": 7.7,
        "y0": 0,
        "h": 3.1
      },
      {
        "type": "box",
        "kind": "south-hall-wall",
        "minX": -10.2,
        "maxX": 1.8,
        "minZ": 7.7,
        "maxZ": 8.0,
        "y0": 0,
        "h": 3.1
      },
      {
        "type": "box",
        "kind": "south-hall-wall",
        "minX": 3.8,
        "maxX": 10.2,
        "minZ": 7.7,
        "maxZ": 8.0,
        "y0": 0,
        "h": 3.1
      },
      {
        "type": "box",
        "kind": "column",
        "minX": -5.4,
        "maxX": -4.8,
        "minZ": -5.4,
        "maxZ": -4.8,
        "y0": 0,
        "h": 3.2
      },
      {
        "type": "box",
        "kind": "column",
        "minX": -5.4,
        "maxX": -4.8,
        "minZ": -0.3,
        "maxZ": 0.3,
        "y0": 0,
        "h": 3.2
      },
      {
        "type": "box",
        "kind": "column",
        "minX": -5.4,
        "maxX": -4.8,
        "minZ": 4.8,
        "maxZ": 5.4,
        "y0": 0,
        "h": 3.2
      },
      {
        "type": "box",
        "kind": "column",
        "minX": 4.8,
        "maxX": 5.4,
        "minZ": -5.4,
        "maxZ": -4.8,
        "y0": 0,
        "h": 3.2
      },
      {
        "type": "box",
        "kind": "column",
        "minX": 4.8,
        "maxX": 5.4,
        "minZ": -0.3,
        "maxZ": 0.3,
        "y0": 0,
        "h": 3.2
      },
      {
        "type": "box",
        "kind": "column",
        "minX": 4.8,
        "maxX": 5.4,
        "minZ": 4.8,
        "maxZ": 5.4,
        "y0": 0,
        "h": 3.2
      },
      {
        "type": "box",
        "kind": "dryer-stack",
        "minX": -9.9,
        "maxX": -8.7,
        "minZ": -6.2,
        "maxZ": -5.3,
        "y0": 0,
        "h": 2.0
      },
      {
        "type": "box",
        "kind": "dryer-stack",
        "minX": -9.9,
        "maxX": -8.7,
        "minZ": -5.3,
        "maxZ": -4.4,
        "y0": 0,
        "h": 2.0
      },
      {
        "type": "box",
        "kind": "dryer-stack",
        "minX": 9.0,
        "maxX": 10.2,
        "minZ": -3.0,
        "maxZ": -2.1,
        "y0": 0,
        "h": 2.0
      },
      {
        "type": "box",
        "kind": "dryer-stack",
        "minX": 9.0,
        "maxX": 10.2,
        "minZ": -2.1,
        "maxZ": -1.2,
        "y0": 0,
        "h": 2.0
      },
      {
        "type": "box",
        "kind": "storage-rack",
        "minX": 10.5,
        "maxX": 11.4,
        "minZ": -7.7,
        "maxZ": -5.3,
        "y0": 0,
        "h": 2.2
      },
      {
        "type": "box",
        "kind": "storage-rack",
        "minX": 10.5,
        "maxX": 11.4,
        "minZ": 1.2,
        "maxZ": 3.8,
        "y0": 0,
        "h": 2.2
      },
      {
        "type": "box",
        "kind": "storage-rack",
        "minX": -11.4,
        "maxX": -10.2,
        "minZ": 3.8,
        "maxZ": 6.2,
        "y0": 0,
        "h": 2.2
      },
      {
        "type": "box",
        "kind": "boiler",
        "minX": -12.3,
        "maxX": -10.2,
        "minZ": -7.7,
        "maxZ": -5.9,
        "y0": 0,
        "h": 2.8
      },
      {
        "type": "box",
        "kind": "electrical-cabinet",
        "minX": -11.4,
        "maxX": -10.2,
        "minZ": -4.4,
        "maxZ": -3.4,
        "y0": 0,
        "h": 2.2
      },
      {
        "type": "box",
        "kind": "equipment-cabinet",
        "minX": -11.6,
        "maxX": -10.2,
        "minZ": 1.2,
        "maxZ": 2.3,
        "y0": 0,
        "h": 2.4
      },
      {
        "type": "box",
        "kind": "dumpster",
        "minX": -7.6,
        "maxX": -5.2,
        "minZ": -9.4,
        "maxZ": -8.0,
        "y0": 0,
        "h": 2.2
      },
      {
        "type": "box",
        "kind": "dumpster",
        "minX": 8.6,
        "maxX": 11.0,
        "minZ": -9.4,
        "maxZ": -8.0,
        "y0": 0,
        "h": 2.2
      },
      {
        "type": "box",
        "kind": "washer-bank",
        "minX": -2.4,
        "maxX": 0.0,
        "minZ": -3.2,
        "maxZ": -2.2,
        "y0": 0,
        "h": 0.9
      },
      {
        "type": "box",
        "kind": "washer-bank",
        "minX": 0.0,
        "maxX": 2.4,
        "minZ": -3.2,
        "maxZ": -2.2,
        "y0": 0,
        "h": 0.9
      },
      {
        "type": "box",
        "kind": "washer-bank",
        "minX": -2.4,
        "maxX": 0.0,
        "minZ": 2.0,
        "maxZ": 3.0,
        "y0": 0,
        "h": 0.9
      },
      {
        "type": "box",
        "kind": "washer-bank",
        "minX": 0.0,
        "maxX": 2.4,
        "minZ": 2.0,
        "maxZ": 3.0,
        "y0": 0,
        "h": 0.9
      },
      {
        "type": "box",
        "kind": "washer-bank",
        "minX": -2.4,
        "maxX": 0.0,
        "minZ": 6.7,
        "maxZ": 7.7,
        "y0": 0,
        "h": 0.9
      },
      {
        "type": "box",
        "kind": "folding-table",
        "minX": -0.9,
        "maxX": 0.9,
        "minZ": -0.7,
        "maxZ": 0.0,
        "y0": 0,
        "h": 0.9
      },
      {
        "type": "box",
        "kind": "folding-table",
        "minX": 6.9,
        "maxX": 8.7,
        "minZ": 4.4,
        "maxZ": 5.1,
        "y0": 0,
        "h": 0.9
      },
      {
        "type": "box",
        "kind": "folding-table",
        "minX": -9.9,
        "maxX": -8.1,
        "minZ": 3.2,
        "maxZ": 3.9,
        "y0": 0,
        "h": 0.9
      },
      {
        "type": "box",
        "kind": "laundry-cart",
        "minX": 12.0,
        "maxX": 13.2,
        "minZ": 6.0,
        "maxZ": 6.7,
        "y0": 0,
        "h": 1.0
      },
      {
        "type": "box",
        "kind": "laundry-cart",
        "minX": 5.2,
        "maxX": 6.4,
        "minZ": 7.0,
        "maxZ": 7.7,
        "y0": 0,
        "h": 1.0
      },
      {
        "type": "box",
        "kind": "cleaning-cart",
        "minX": -7.5,
        "maxX": -6.3,
        "minZ": 12.8,
        "maxZ": 13.5,
        "y0": 0,
        "h": 1.0
      },
      {
        "type": "box",
        "kind": "rag-pile",
        "minX": -11.2,
        "maxX": -9.2,
        "minZ": -10.9,
        "maxZ": -9.5,
        "y0": 0,
        "h": 1.2
      },
      {
        "type": "box",
        "kind": "rag-pile",
        "minX": -16.0,
        "maxX": -14.4,
        "minZ": -4.6,
        "maxZ": -3.4,
        "y0": 0,
        "h": 1.2
      },
      {
        "type": "box",
        "kind": "carton-pile",
        "minX": 5.6,
        "maxX": 7.0,
        "minZ": -9.6,
        "maxZ": -8.0,
        "y0": 0,
        "h": 1.1
      },
      {
        "type": "box",
        "kind": "pallet-stack",
        "minX": -3.6,
        "maxX": -2.4,
        "minZ": -9.2,
        "maxZ": -8.0,
        "y0": 0,
        "h": 1.0
      },
      {
        "type": "box",
        "kind": "pallet-stack",
        "minX": -12.4,
        "maxX": -11.2,
        "minZ": 11.8,
        "maxZ": 13.0,
        "y0": 0,
        "h": 1.0
      },
      {
        "type": "box",
        "kind": "cart-wreck",
        "minX": -16.0,
        "maxX": -14.6,
        "minZ": -10.8,
        "maxZ": -10.0,
        "y0": 0,
        "h": 1.1
      },
      {
        "type": "box",
        "kind": "drain-grate",
        "minX": 8.0,
        "maxX": 10.5,
        "minZ": 14.7,
        "maxZ": 15.0,
        "y0": 0,
        "h": 0.15
      },
      {
        "type": "box",
        "kind": "low-step",
        "minX": 8.0,
        "maxX": 10.2,
        "minZ": 7.2,
        "maxZ": 7.7,
        "y0": 0,
        "h": 0.25
      }
    ]
  },
  "visual": {}
};

/* ===== Ashworth Laundromat — shared state & canvas helpers ===== */
var THREE, MAP, world, fixtures, SM_FX, TAU, rand, cvs, mkTex, addNormal, chamferBox, addHit;
var MP = Math.PI, MF = Math.floor, MX = Math.max, MN = Math.min, MS = Math.sin, MC = Math.cos, MR = Math.random, MA = Math.atan2, MQ = Math.sqrt, MB = Math.abs, MO = Math.round;
var T = {}, MT = {}, X = {}, OBS = [];
var U = { t: 0, frozen: null, tick: null, beacons: [], puddles: [], flick: [], dust: null, dummyDust: null, tubeRow: null, props: [], propRoots: [], papers: [], beams: [], steam: [], drips: [] };
var _q, _p, _e;
var HALLX0 = -9.9, HALLX1 = 10.2, WALLZ = 7.7, XW0 = -16.0, XW1 = 16.0, NORTHZ = -8.0, SOUTHZ = 8.0;

function grain(c, amt) {
  var x = c.getContext('2d'), id = x.getImageData(0, 0, c.width, c.height), d = id.data, i, n;
  for (i = 0; i < d.length; i += 4) {
    n = (MR() - 0.5) * amt;
    d[i] += n; d[i + 1] += n; d[i + 2] += n;
  }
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
    if (MR() < 0.3) {
      var bx = px, by = py, ba = a + rand(1.2, 2.2);
      x.lineTo(bx + MC(ba) * len * 0.2, by + MS(ba) * len * 0.2); x.moveTo(px, py);
    }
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
function rndTex(base, rx, ry) {
  var t = base.clone(); t.repeat.set(rx, ry); t.needsUpdate = true; return t;
}
function std(o) { return new THREE.MeshStandardMaterial(o); }
function bas(o) { return new THREE.MeshBasicMaterial(o); }
function nrm(m, s) { return addNormal(m, s === undefined ? 0.3 : s); }

/* ===== Ashworth Laundromat — canvas textures (all procedural) ===== */

function texSky() {
  var w = 1024, h = 256, c = cvs(w, h), x = c.getContext('2d'), i;
  var g = x.createLinearGradient(0, 0, 0, h);
  g.addColorStop(0, '#03060c'); g.addColorStop(0.42, '#081120'); g.addColorStop(0.72, '#122238'); g.addColorStop(1, '#1a2c45');
  x.fillStyle = g; x.fillRect(0, 0, w, h);
  for (i = 0; i < 240; i++) {
    x.fillStyle = 'rgba(200,220,244,' + rand(0.16, 0.66) + ')';
    x.fillRect(rand(0, w), rand(0, h * 0.55), rand(0.8, 1.7), rand(0.8, 1.7));
  }
  var mg = x.createRadialGradient(700, 84, 4, 700, 84, 96);
  mg.addColorStop(0, 'rgba(206,224,250,0.5)'); mg.addColorStop(0.3, 'rgba(140,170,210,0.2)'); mg.addColorStop(1, 'rgba(80,110,150,0)');
  x.fillStyle = mg; x.fillRect(560, 0, 300, 220);
  x.fillStyle = '#d5e2f6'; x.beginPath(); x.arc(700, 84, 16, 0, TAU); x.fill();
  x.fillStyle = 'rgba(160,180,205,0.32)'; x.beginPath(); x.arc(696, 80, 5, 0, TAU); x.fill(); x.beginPath(); x.arc(706, 90, 3.2, 0, TAU); x.fill();
  for (i = 0; i < 46; i++) {
    var cx = rand(0, w), cy = rand(44, h * 0.78), cw = rand(60, 240), ch = rand(8, 26);
    x.save(); x.globalAlpha = rand(0.08, 0.24); x.fillStyle = MR() < 0.55 ? '#152538' : '#24374f';
    x.beginPath(); x.ellipse(cx, cy, cw, ch, 0, 0, TAU); x.fill(); x.restore();
  }
  var gr = x.createLinearGradient(0, h * 0.68, 0, h);
  gr.addColorStop(0, 'rgba(28,46,68,0)'); gr.addColorStop(1, 'rgba(44,64,88,0.5)');
  x.fillStyle = gr; x.fillRect(0, h * 0.68, w, h * 0.32);
  grain(c, 6); return c;
}

function texTile() {
  var w = 512, h = 512, c = cvs(w, h), x = c.getContext('2d'), i, tx, ty, ts = 64;
  x.fillStyle = '#262f35'; x.fillRect(0, 0, w, h);
  var tints = ['#5d6c74', '#57656d', '#63727a', '#525f66', '#5a6870', '#66757c', '#4e5b62', '#5f6e75'];
  for (ty = 0; ty < 8; ty++) for (tx = 0; tx < 8; tx++) {
    var px = tx * ts, py = ty * ts, col = tints[(tx * 3 + ty * 5 + MF(rand(0, 3))) % 8];
    x.fillStyle = col; x.fillRect(px + 2, py + 2, ts - 4, ts - 4);
    x.fillStyle = 'rgba(190,212,226,' + rand(0.03, 0.09).toFixed(3) + ')'; x.fillRect(px + 2, py + 2, ts - 4, 3);
    x.fillStyle = 'rgba(10,14,17,0.18)'; x.fillRect(px + 2, py + ts - 8, ts - 4, 6);
  }
  for (i = 0; i < 70; i++) blob(x, rand(0, w), rand(0, h), rand(14, 70), MR() < 0.5 ? '#6f7f86' : '#3f4b52', rand(0.05, 0.14), i);
  for (i = 0; i < 26; i++) blob(x, rand(0, w), rand(0, h), rand(10, 46), '#243036', rand(0.08, 0.2), 300 + i);
  for (i = 0; i < 16; i++) {
    x.save(); x.globalAlpha = rand(0.05, 0.13); x.strokeStyle = '#c8d6d8'; x.lineWidth = rand(6, 22); x.lineCap = 'round';
    var sx = rand(0, w), sy = rand(0, h); x.beginPath(); x.moveTo(sx, sy); x.quadraticCurveTo(sx + rand(20, 60), sy + rand(-20, 20), sx + rand(50, 140), sy + rand(-14, 14)); x.stroke(); x.restore();
  }
  for (i = 0; i < 12; i++) crack(x, rand(0, w), rand(0, h), rand(30, 110), 'rgba(14,19,22,0.55)', rand(1, 2));
  for (i = 0; i < 5; i++) {
    var mx = MF(rand(0, 8)) * ts, my = MF(rand(0, 8)) * ts;
    x.fillStyle = 'rgba(26,33,37,0.82)'; x.fillRect(mx + 3, my + 3, ts - 6, ts - 6);
    x.fillStyle = 'rgba(74,86,92,0.6)'; x.fillRect(mx + 8, my + 8, ts - 16, ts - 16);
  }
  specks(x, w, h, 1500, 60, 140, 0.22); grain(c, 9); return c;
}

function texWallTile() {
  var w = 512, h = 512, c = cvs(w, h), x = c.getContext('2d'), i, tx, ty, tw = 64, th = 32;
  x.fillStyle = '#36444a'; x.fillRect(0, 0, w, h);
  var tints = ['#9fb2a9', '#96aaa1', '#a8b9b0', '#8fa39b', '#a2b3aa', '#9aada4'];
  for (ty = 0; ty < 16; ty++) for (tx = 0; tx < 8; tx++) {
    var px = tx * tw, py = ty * th;
    x.fillStyle = tints[(tx + ty * 3 + MF(rand(0, 2))) % 6];
    x.fillRect(px + 2, py + 2, tw - 4, th - 4);
    x.fillStyle = 'rgba(235,245,240,0.10)'; x.fillRect(px + 2, py + 2, tw - 4, 2);
    x.fillStyle = 'rgba(20,28,30,0.14)'; x.fillRect(px + 2, py + th - 5, tw - 4, 3);
  }
  for (i = 0; i < 50; i++) blob(x, rand(0, w), rand(0, h), rand(14, 64), MR() < 0.55 ? '#b9c7bd' : '#6f8078', rand(0.06, 0.16), i);
  // water / rust drips
  for (i = 0; i < 22; i++) drip(x, rand(0, w), rand(0, h * 0.45), rand(60, 240), rand(4, 16), '96,72,44', rand(0.08, 0.22));
  for (i = 0; i < 14; i++) drip(x, rand(0, w), rand(0, h * 0.4), rand(50, 200), rand(3, 12), '28,38,40', rand(0.08, 0.2));
  // missing tiles
  for (i = 0; i < 6; i++) {
    var mx = MF(rand(0, 8)) * tw, my = MF(rand(0, 16)) * th;
    x.fillStyle = 'rgba(34,43,47,0.86)'; x.fillRect(mx + 3, my + 3, tw - 6, th - 6);
    x.fillStyle = 'rgba(72,84,86,0.5)'; x.fillRect(mx + 8, my + 7, tw - 16, th - 14);
  }
  for (i = 0; i < 10; i++) crack(x, rand(0, w), rand(0, h), rand(30, 100), 'rgba(24,32,34,0.5)', rand(1, 1.8));
  // scum along the bottom
  var bg = x.createLinearGradient(0, h - 90, 0, h);
  bg.addColorStop(0, 'rgba(30,40,42,0)'); bg.addColorStop(1, 'rgba(26,34,34,0.55)');
  x.fillStyle = bg; x.fillRect(0, h - 90, w, 90);
  specks(x, w, h, 700, 60, 130, 0.18); grain(c, 10); return c;
}

function texConc() {
  var w = 512, h = 512, c = cvs(w, h), x = c.getContext('2d'), i, py;
  x.fillStyle = '#46535b'; x.fillRect(0, 0, w, h);
  for (py = 0; py < h; py += 128) {
    x.fillStyle = 'rgba(18,25,30,0.45)'; x.fillRect(0, py, w, 3);
    x.fillStyle = 'rgba(160,178,188,0.12)'; x.fillRect(0, py + 3, w, 2);
  }
  for (i = 0; i < 64; i++) blob(x, rand(0, w), rand(0, h), rand(14, 66), MR() < 0.56 ? '#5a686f' : '#333f46', rand(0.08, 0.22), i);
  for (i = 0; i < 26; i++) drip(x, rand(0, w), rand(0, h * 0.5), rand(60, 240), rand(4, 16), '104,66,40', rand(0.08, 0.22));
  for (i = 0; i < 18; i++) drip(x, rand(0, w), rand(0, h * 0.4), rand(40, 180), rand(3, 12), '18,24,27', rand(0.08, 0.22));
  // splash zone near base
  for (i = 0; i < 12; i++) blob(x, rand(0, w), rand(h * 0.62, h), rand(24, 80), '#26323a', rand(0.12, 0.26), 500 + i);
  for (i = 0; i < 8; i++) crack(x, rand(0, w), rand(0, h), rand(40, 130), 'rgba(14,19,22,0.55)', rand(1, 2));
  specks(x, w, h, 900, 36, 100, 0.22); grain(c, 12); return c;
}

function texAlley() {
  var w = 512, h = 512, c = cvs(w, h), x = c.getContext('2d'), i;
  x.fillStyle = '#222b32'; x.fillRect(0, 0, w, h);
  for (i = 0; i < 110; i++) blob(x, rand(0, w), rand(0, h), rand(16, 84), MR() < 0.5 ? '#2e3942' : '#161d23', rand(0.1, 0.24), i);
  for (i = 0; i < 9; i++) {
    var px = rand(20, w - 140), py = rand(20, h - 120), pw = rand(50, 150), ph = rand(30, 100);
    x.save(); x.globalAlpha = rand(0.1, 0.22); x.fillStyle = MR() < 0.5 ? '#131a20' : '#3a4853'; x.fillRect(px, py, pw, ph); x.restore();
    x.strokeStyle = 'rgba(10,14,17,0.4)'; x.lineWidth = 2; x.strokeRect(px, py, pw, ph);
  }
  for (i = 0; i < 16; i++) blob(x, rand(0, w), rand(0, h), rand(20, 72), '#55708a', rand(0.08, 0.2), 400 + i);
  for (i = 0; i < 26; i++) crack(x, rand(0, w), rand(0, h), rand(40, 150), 'rgba(8,12,15,0.62)', rand(1, 2.4));
  for (i = 0; i < 10; i++) blob(x, rand(0, w), rand(0, h), rand(14, 40), '#0c1014', rand(0.14, 0.3), 700 + i);
  specks(x, w, h, 2400, 44, 120, 0.26); grain(c, 13); return c;
}

function texFore() {
  var w = 512, h = 512, c = cvs(w, h), x = c.getContext('2d'), i;
  x.fillStyle = '#454f56'; x.fillRect(0, 0, w, h);
  for (i = 0; i < 70; i++) blob(x, rand(0, w), rand(0, h), rand(14, 74), MR() < 0.5 ? '#525e66' : '#364148', rand(0.06, 0.18), i);
  // 2x2 slab joints
  x.strokeStyle = 'rgba(18,24,28,0.62)'; x.lineWidth = 3;
  x.beginPath(); x.moveTo(0, 256); x.lineTo(w, 256); x.moveTo(256, 0); x.lineTo(256, h); x.stroke();
  x.strokeStyle = 'rgba(150,164,172,0.12)'; x.lineWidth = 1;
  x.beginPath(); x.moveTo(0, 260); x.lineTo(w, 260); x.moveTo(260, 0); x.lineTo(260, h); x.stroke();
  for (i = 0; i < 14; i++) blob(x, rand(0, w), rand(0, h), rand(24, 90), '#26323c', rand(0.1, 0.24), 200 + i);
  for (i = 0; i < 12; i++) blob(x, rand(0, w), rand(0, h), rand(18, 56), '#5d7386', rand(0.07, 0.18), 300 + i);
  for (i = 0; i < 10; i++) crack(x, rand(0, w), rand(0, h), rand(40, 130), 'rgba(12,17,20,0.55)', rand(1, 2.2));
  specks(x, w, h, 1600, 50, 120, 0.22); grain(c, 11); return c;
}

function texCeil() {
  var w = 256, h = 256, c = cvs(w, h), x = c.getContext('2d'), i, tx, ty, ts = 64;
  x.fillStyle = '#1b2226'; x.fillRect(0, 0, w, h);
  for (ty = 0; ty < 4; ty++) for (tx = 0; tx < 4; tx++) {
    var px = tx * ts, py = ty * ts, miss = MR() < 0.14;
    x.fillStyle = miss ? '#070b0e' : (MR() < 0.5 ? '#8a9496' : '#828d90');
    x.fillRect(px + 2, py + 2, ts - 4, ts - 4);
    if (!miss) {
      // perforations + water ring stain
      for (i = 0; i < 10; i++) { x.fillStyle = 'rgba(40,48,52,0.35)'; x.fillRect(px + 6 + (i % 5) * 11, py + 8 + MF(i / 5) * 28, 3, 3); }
      if (MR() < 0.55) {
        var ringR = rand(7, 19), arc0 = rand(0, TAU), arcL = rand(1.6, 3.6);
        x.strokeStyle = 'rgba(110,86,52,' + rand(0.2, 0.42).toFixed(2) + ')'; x.lineWidth = rand(1.4, 3);
        x.beginPath(); x.arc(px + 32 + rand(-5, 5), py + 32 + rand(-5, 5), ringR, arc0, arc0 + arcL); x.stroke();
        blob(x, px + 32 + rand(-8, 8), py + 32 + rand(-8, 8), rand(7, 17), '#6e5a3c', rand(0.06, 0.16), tx * 5 + ty);
      }
    }
  }
  grain(c, 9); return c;
}

function texPanel() {
  var w = 256, h = 256, c = cvs(w, h), x = c.getContext('2d'), i;
  x.fillStyle = '#d6dad4'; x.fillRect(0, 0, w, h);
  for (i = 0; i < 30; i++) {
    x.fillStyle = 'rgba(255,255,255,' + rand(0.04, 0.12).toFixed(3) + ')';
    x.fillRect(0, rand(0, h), w, rand(1, 3));
  }
  for (i = 0; i < 18; i++) blob(x, rand(0, w), rand(0, h), rand(12, 50), MR() < 0.5 ? '#e4e7e0' : '#b3bab4', rand(0.1, 0.24), i);
  // vertical grime runs
  for (i = 0; i < 16; i++) drip(x, rand(0, w), rand(0, h * 0.5), rand(40, 160), rand(3, 9), '70,62,50', rand(0.06, 0.16));
  // scratches
  for (i = 0; i < 14; i++) {
    x.strokeStyle = 'rgba(84,90,86,' + rand(0.16, 0.34).toFixed(2) + ')'; x.lineWidth = rand(0.6, 1.4);
    var sx = rand(0, w), sy = rand(0, h), a = rand(-0.5, 0.5), l = rand(10, 44);
    x.beginPath(); x.moveTo(sx, sy); x.lineTo(sx + MC(a) * l, sy + MS(a) * l); x.stroke();
  }
  // bottom splash grime
  var bg = x.createLinearGradient(0, h - 56, 0, h);
  bg.addColorStop(0, 'rgba(60,56,48,0)'); bg.addColorStop(1, 'rgba(56,52,44,0.42)');
  x.fillStyle = bg; x.fillRect(0, h - 56, w, 56);
  for (i = 0; i < 10; i++) blob(x, rand(0, w), rand(h - 26, h), rand(4, 14), '#6b4e34', rand(0.14, 0.34), 400 + i);
  grain(c, 8); return c;
}

function texHazard() {
  var w = 256, h = 64, c = cvs(w, h), x = c.getContext('2d'), i;
  x.fillStyle = '#d8a52a'; x.fillRect(0, 0, w, h);
  x.fillStyle = '#15181a';
  for (i = -h; i < w + h; i += 44) {
    x.beginPath(); x.moveTo(i, 0); x.lineTo(i + 22, 0); x.lineTo(i + 22 + h, h); x.lineTo(i + h, h); x.closePath(); x.fill();
  }
  for (i = 0; i < 16; i++) blob(x, rand(0, w), rand(0, h), rand(5, 20), '#3a3630', rand(0.12, 0.34), i);
  for (i = 0; i < 8; i++) { x.strokeStyle = 'rgba(20,22,24,0.4)'; x.lineWidth = rand(1, 2.4); x.beginPath(); x.moveTo(rand(0, w), rand(0, h)); x.lineTo(rand(0, w), rand(0, h)); x.stroke(); }
  grain(c, 10); return c;
}

function texGlass() {
  var w = 256, h = 256, c = cvs(w, h), x = c.getContext('2d'), i;
  x.fillStyle = '#0a141d'; x.fillRect(0, 0, w, h);
  var g = x.createLinearGradient(0, 0, w, h);
  g.addColorStop(0, 'rgba(48,82,112,0.55)'); g.addColorStop(0.45, 'rgba(16,30,44,0.2)'); g.addColorStop(1, 'rgba(60,96,128,0.36)');
  x.fillStyle = g; x.fillRect(0, 0, w, h);
  for (i = 0; i < 5; i++) {
    x.save(); x.globalAlpha = rand(0.08, 0.2); x.fillStyle = '#9fc3e2'; x.translate(rand(-40, w), 0); x.rotate(-0.62); x.fillRect(0, 0, rand(10, 34), h * 1.8); x.restore();
  }
  var hx = rand(70, 180), hy = rand(70, 180);
  for (i = 0; i < 12; i++) {
    var a = i / 12 * TAU + rand(-0.2, 0.2), rl = rand(40, 150);
    x.strokeStyle = 'rgba(190,214,234,' + rand(0.24, 0.62) + ')'; x.lineWidth = rand(0.8, 1.8);
    x.beginPath(); x.moveTo(hx, hy); var mx = hx + MC(a) * rl * 0.5 + rand(-10, 10), my = hy + MS(a) * rl * 0.5 + rand(-10, 10); x.lineTo(mx, my); x.lineTo(hx + MC(a) * rl, hy + MS(a) * rl); x.stroke();
    if (i % 3 === 0) { x.beginPath(); x.arc(hx, hy, rl * rand(0.32, 0.6), a - 0.3, a + 0.3); x.stroke(); }
  }
  x.fillStyle = 'rgba(4,7,10,0.86)'; x.beginPath(); x.moveTo(hx, hy); x.lineTo(hx + 54, hy - 15); x.lineTo(hx + 34, hy + 44); x.lineTo(hx + 5, hy + 28); x.closePath(); x.fill();
  grain(c, 8); return c;
}

function texBrokenHole() {
  // transparent decal: ragged black hole + radiating cracks (broken window looking through)
  var w = 128, h = 128, c = cvs(w, h), x = c.getContext('2d'), i;
  x.clearRect(0, 0, w, h);
  var pts = [], n = 22;
  for (i = 0; i < n; i++) {
    var a = i / n * TAU, rr = 28 + 12 * MS(i * 1.7) + rand(-5, 9);
    pts.push([64 + MC(a) * rr * 1.15, 64 + MS(a) * rr * 0.95]);
  }
  x.fillStyle = 'rgba(3,5,7,0.96)'; x.beginPath(); x.moveTo(pts[0][0], pts[0][1]);
  for (i = 1; i < n; i++) x.lineTo(pts[i][0], pts[i][1]);
  x.closePath(); x.fill();
  for (i = 0; i < 16; i++) {
    var a2 = rand(0, TAU), r0 = rand(20, 34), r1 = rand(44, 62);
    x.strokeStyle = 'rgba(176,204,228,' + rand(0.3, 0.7).toFixed(2) + ')'; x.lineWidth = rand(0.8, 1.8);
    x.beginPath(); x.moveTo(64 + MC(a2) * r0, 64 + MS(a2) * r0); x.lineTo(64 + MC(a2) * r1, 64 + MS(a2) * r1); x.stroke();
  }
  // glass shards around the rim
  for (i = 0; i < 10; i++) {
    var a3 = rand(0, TAU), r2 = rand(30, 40), sx = 64 + MC(a3) * r2, sy = 64 + MS(a3) * r2;
    x.fillStyle = 'rgba(150,186,214,' + rand(0.35, 0.7).toFixed(2) + ')';
    x.beginPath(); x.moveTo(sx, sy); x.lineTo(sx + rand(-7, 7), sy + rand(-7, 7)); x.lineTo(sx + rand(-7, 7), sy + rand(-7, 7)); x.closePath(); x.fill();
  }
  return c;
}

function texPaper() {
  var w = 256, h = 256, c = cvs(w, h), x = c.getContext('2d'), i;
  x.fillStyle = '#cfc9ba'; x.fillRect(0, 0, w, h);
  for (i = 0; i < 20; i++) blob(x, rand(0, w), rand(0, h), rand(12, 50), MR() < 0.5 ? '#ddd8ca' : '#b5ad9c', rand(0.1, 0.3), i);
  x.fillStyle = 'rgba(48,50,54,0.72)'; x.fillRect(24, 26, 120, 12);
  for (i = 0; i < 9; i++) { x.fillStyle = 'rgba(66,68,72,' + rand(0.3, 0.55) + ')'; x.fillRect(24, 56 + i * 16, rand(90, 200), 5); }
  for (i = 0; i < 26; i++) { x.fillStyle = 'rgba(28,30,32,0.8)'; x.fillRect(30 + i * 6, 200, i % 3 ? 2 : 3.4, 34); }
  x.strokeStyle = 'rgba(120,60,40,0.4)'; x.lineWidth = 2; x.strokeRect(160, 26, 64, 44);
  grain(c, 12); return c;
}

function texCard() {
  var w = 256, h = 256, c = cvs(w, h), x = c.getContext('2d'), i;
  x.fillStyle = '#8a7354'; x.fillRect(0, 0, w, h);
  for (i = 0; i < 30; i++) blob(x, rand(0, w), rand(0, h), rand(14, 64), MR() < 0.5 ? '#9a8462' : '#6f5a3f', rand(0.1, 0.26), i);
  // flap seam + tape
  x.fillStyle = 'rgba(40,30,20,0.5)'; x.fillRect(0, 0, w, 4);
  x.fillStyle = 'rgba(198,186,150,0.75)'; x.fillRect(88, 0, 34, 128);
  // wet stains
  for (i = 0; i < 9; i++) blob(x, rand(0, w), rand(0, h), rand(16, 52), '#4a3d2c', rand(0.14, 0.32), 400 + i);
  // label
  x.fillStyle = 'rgba(228,220,200,0.86)'; x.fillRect(150, 140, 76, 56);
  for (i = 0; i < 4; i++) { x.fillStyle = 'rgba(40,40,44,0.7)'; x.fillRect(158, 150 + i * 10, rand(30, 58), 3); }
  specks(x, w, h, 300, 40, 110, 0.2); grain(c, 11); return c;
}

function texWood() {
  var w = 256, h = 256, c = cvs(w, h), x = c.getContext('2d'), i;
  x.fillStyle = '#9a8058'; x.fillRect(0, 0, w, h);
  for (i = 0; i < 20; i++) { x.fillStyle = 'rgba(60,44,26,' + rand(0.1, 0.24).toFixed(2) + ')'; x.fillRect(0, rand(0, h), w, rand(1, 3.4)); }
  for (i = 0; i < 16; i++) blob(x, rand(0, w), rand(0, h), rand(8, 40), MR() < 0.5 ? '#ad9268' : '#755f40', rand(0.14, 0.3), i);
  for (i = 0; i < 5; i++) { x.strokeStyle = 'rgba(54,38,22,0.5)'; x.lineWidth = 1.6; x.beginPath(); x.arc(rand(20, 236), rand(20, 236), rand(5, 12), 0, TAU); x.stroke(); }
  // plank seam
  x.fillStyle = 'rgba(28,20,12,0.6)'; x.fillRect(0, 126, w, 4);
  specks(x, w, h, 400, 50, 110, 0.2); grain(c, 10); return c;
}

function texPoster() {
  var w = 256, h = 256, c = cvs(w, h), x = c.getContext('2d'), i;
  x.fillStyle = '#5e4630'; x.fillRect(0, 0, w, h);
  for (i = 0; i < 40; i++) blob(x, rand(0, w), rand(0, h), rand(6, 22), MR() < 0.5 ? '#6f5439' : '#4a3624', rand(0.14, 0.3), i);
  var notes = [[14, 14, 98, 120, '#e8e2d0', '#b8442e'], [124, 18, 112, 84, '#dfe6e2', '#2f6a78'], [14, 148, 84, 94, '#eee6c8', '#c08a24'], [110, 114, 60, 60, '#e6d6c4', '#8a3a2a'], [178, 116, 62, 96, '#dbe4dc', '#3c6a3f'], [112, 186, 130, 56, '#e9e0cc', '#4a4a54']];
  notes.forEach(function (n, k) {
    x.save(); x.translate(n[0] + n[2] / 2, n[1] + n[3] / 2); x.rotate(rand(-0.05, 0.05));
    x.fillStyle = n[4]; x.fillRect(-n[2] / 2, -n[3] / 2, n[2], n[3]);
    x.fillStyle = n[5]; x.fillRect(-n[2] / 2, -n[3] / 2, n[2], 12);
    for (var j = 0; j < 4; j++) { x.fillStyle = 'rgba(60,60,64,0.5)'; x.fillRect(-n[2] / 2 + 6, -n[3] / 2 + 20 + j * 10, n[2] * rand(0.45, 0.8), 3); }
    x.restore();
  });
  // torn corner + glass glare
  x.fillStyle = 'rgba(10,12,14,0.85)'; x.beginPath(); x.moveTo(256, 0); x.lineTo(226, 0); x.lineTo(256, 34); x.closePath(); x.fill();
  x.save(); x.globalAlpha = 0.1; x.fillStyle = '#cfe4f4'; x.beginPath(); x.moveTo(20, 0); x.lineTo(76, 0); x.lineTo(30, 256); x.lineTo(0, 256); x.lineTo(0, 80); x.closePath(); x.fill(); x.restore();
  grain(c, 8); return c;
}

function texVending() {
  var w = 128, h = 256, c = cvs(w, h), x = c.getContext('2d'), i, k;
  x.fillStyle = '#131c22'; x.fillRect(0, 0, w, h);
  // lit glass window with drink rows
  var g = x.createLinearGradient(0, 18, 0, 150);
  g.addColorStop(0, '#dff2ff'); g.addColorStop(1, '#a8cee6');
  x.fillStyle = g; x.fillRect(12, 18, 104, 132);
  var cans = ['#d84a3c', '#e0a02a', '#3c8a5a', '#2f6ea8', '#e6e2d6', '#7a4a9a', '#c8642a'];
  for (k = 0; k < 5; k++) {
    x.fillStyle = 'rgba(20,30,38,0.36)'; x.fillRect(12, 36 + k * 25, 104, 3);
    for (i = 0; i < 7; i++) { x.fillStyle = cans[(k * 3 + i) % 7]; x.fillRect(16 + i * 14, 22 + k * 25, 10, 15); x.fillStyle = 'rgba(255,255,255,0.4)'; x.fillRect(16 + i * 14, 22 + k * 25, 2, 15); }
  }
  x.fillStyle = 'rgba(10,16,20,0.75)'; x.fillRect(12, 18, 104, 6);
  // header strip
  x.fillStyle = '#1d3a4a'; x.fillRect(8, 4, 112, 12);
  x.fillStyle = '#ffd36a'; x.font = 'bold 9px Arial, sans-serif'; x.textAlign = 'center'; x.fillText('COLD DRINKS', 64, 13);
  // coin panel + buttons
  x.fillStyle = '#0a1014'; x.fillRect(16, 160, 52, 30);
  x.fillStyle = '#7dffa8'; x.fillRect(20, 164, 26, 8);
  x.fillStyle = '#c8ced2'; for (i = 0; i < 4; i++) x.fillRect(80 + (i % 2) * 16, 162 + MF(i / 2) * 12, 12, 8);
  // dispense slot
  x.fillStyle = '#05090c'; x.fillRect(14, 204, 100, 30);
  x.fillStyle = 'rgba(120,150,170,0.35)'; x.fillRect(14, 204, 100, 3);
  for (i = 0; i < 12; i++) blob(x, rand(0, w), rand(160, h), rand(6, 20), '#2a3a44', rand(0.1, 0.3), i);
  grain(c, 8); return c;
}

function texSign(title, sub, opt) {
  opt = opt || {};
  var w = 1024, h = 256, c = cvs(w, h), x = c.getContext('2d'), i;
  x.fillStyle = opt.bg || '#1d3d47'; x.fillRect(0, 0, w, h);
  for (i = 0; i < 44; i++) blob(x, rand(0, w), rand(0, h), rand(20, 90), MR() < 0.5 ? '#2a5664' : '#12262e', rand(0.1, 0.26), i);
  x.strokeStyle = opt.frame || 'rgba(216,186,96,0.75)'; x.lineWidth = 9; x.strokeRect(14, 14, w - 28, h - 28);
  x.fillStyle = 'rgba(238,232,210,0.95)'; x.textAlign = 'center'; x.textBaseline = 'middle';
  var tf = 100; x.font = 'bold ' + tf + 'px Arial, sans-serif';
  while (tf > 30 && x.measureText(title).width > w - 120) { tf -= 4; x.font = 'bold ' + tf + 'px Arial, sans-serif'; }
  x.fillText(title, w / 2, 100);
  var sf = 46; x.font = 'bold ' + sf + 'px "Microsoft YaHei", Arial, sans-serif';
  while (sf > 18 && x.measureText(sub).width > w - 100) { sf -= 2; x.font = 'bold ' + sf + 'px "Microsoft YaHei", Arial, sans-serif'; }
  x.fillStyle = opt.accent || 'rgba(228,190,92,0.95)'; x.fillText(sub, w / 2, 192);
  for (i = 0; i < 14; i++) drip(x, rand(20, w - 20), rand(0, h * 0.4), rand(30, 120), rand(3, 10), '16,24,26', rand(0.08, 0.24));
  for (i = 0; i < 8; i++) blob(x, rand(0, w), rand(h * 0.6, h), rand(14, 50), '#5e4028', rand(0.1, 0.24), 500 + i);
  grain(c, 10); return c;
}

function texWallMark() {
  // transparent painted wall lettering: WASH · DRY · FOLD / 洗·烘·叠
  var w = 1024, h = 256, c = cvs(w, h), x = c.getContext('2d'), i;
  x.clearRect(0, 0, w, h);
  x.textAlign = 'center'; x.textBaseline = 'middle';
  x.fillStyle = 'rgba(214,172,60,0.88)';
  x.font = 'bold 104px Arial, sans-serif'; x.fillText('WASH · DRY · FOLD', w / 2, 92);
  x.font = 'bold 60px "Microsoft YaHei", Arial, sans-serif'; x.fillText('洗  ·  烘  ·  叠   24H 自助洗衣', w / 2, 192);
  // chipped paint
  x.globalCompositeOperation = 'destination-out';
  for (i = 0; i < 130; i++) blob(x, rand(0, w), rand(0, h), rand(4, 20), '#000', rand(0.3, 0.9), i);
  x.globalCompositeOperation = 'source-over';
  return c;
}

function texFoam() {
  var w = 256, h = 256, c = cvs(w, h), x = c.getContext('2d'), i;
  x.clearRect(0, 0, w, h);
  for (i = 0; i < 26; i++) blob(x, 128 + rand(-70, 70), 128 + rand(-70, 70), rand(16, 46), '#e6eef0', rand(0.16, 0.38), i);
  for (i = 0; i < 90; i++) {
    var a = rand(0, TAU), rr = rand(10, 100), bx = 128 + MC(a) * rr, by = 128 + MS(a) * rr, br = rand(2, 9);
    x.fillStyle = 'rgba(232,242,244,' + rand(0.25, 0.7).toFixed(2) + ')'; x.beginPath(); x.arc(bx, by, br, 0, TAU); x.fill();
    x.fillStyle = 'rgba(90,110,116,0.3)'; x.beginPath(); x.arc(bx + br * 0.25, by + br * 0.25, br * 0.45, 0, TAU); x.fill();
  }
  var g = x.createRadialGradient(128, 128, 30, 128, 128, 124);
  g.addColorStop(0, 'rgba(0,0,0,0)'); g.addColorStop(1, 'rgba(0,0,0,0.92)');
  x.globalCompositeOperation = 'destination-out'; x.fillStyle = g; x.fillRect(0, 0, w, h); x.globalCompositeOperation = 'source-over';
  return c;
}

function texDet() {
  var w = 256, h = 256, c = cvs(w, h), x = c.getContext('2d'), i;
  x.clearRect(0, 0, w, h);
  for (i = 0; i < 12; i++) blob(x, 128 + rand(-46, 46), 128 + rand(-46, 46), rand(30, 68), MR() < 0.5 ? '#2b7a92' : '#1e5f78', rand(0.2, 0.42), i);
  for (i = 0; i < 22; i++) blob(x, 128 + rand(-80, 80), 128 + rand(-80, 80), rand(6, 20), '#54b2c4', rand(0.16, 0.36), 100 + i);
  for (i = 0; i < 26; i++) {
    var a = rand(0, TAU), rr = rand(40, 96), bx = 128 + MC(a) * rr, by = 128 + MS(a) * rr;
    x.strokeStyle = 'rgba(214,236,240,' + rand(0.2, 0.5).toFixed(2) + ')'; x.lineWidth = rand(1, 2.4); x.beginPath(); x.arc(bx, by, rand(3, 8), 0, TAU); x.stroke();
  }
  var g = x.createRadialGradient(128, 128, 36, 128, 128, 126);
  g.addColorStop(0, 'rgba(0,0,0,0)'); g.addColorStop(1, 'rgba(0,0,0,0.94)');
  x.globalCompositeOperation = 'destination-out'; x.fillStyle = g; x.fillRect(0, 0, w, h); x.globalCompositeOperation = 'source-over';
  return c;
}

function texSteam() {
  var c = cvs(64, 64), x = c.getContext('2d'), g = x.createRadialGradient(32, 32, 2, 32, 32, 30);
  g.addColorStop(0, 'rgba(226,238,246,0.62)'); g.addColorStop(0.5, 'rgba(206,224,236,0.26)'); g.addColorStop(1, 'rgba(190,210,224,0)');
  x.fillStyle = g; x.fillRect(0, 0, 64, 64); return c;
}

/* ===== Ashworth Laundromat — texture / material registry, sky, instancing helpers ===== */

function buildTextures() {
  T.sky = mkTex(texSky(), 1, 1);
  T.tile = mkTex(texTile(), 1, 1);
  T.wallTile = mkTex(texWallTile(), 1, 1);
  T.conc = mkTex(texConc(), 1, 1);
  T.alley = mkTex(texAlley(), 1, 1);
  T.fore = mkTex(texFore(), 1, 1);
  T.ceil = mkTex(texCeil(), 1, 1);
  T.panel = mkTex(texPanel(), 1, 1);
  T.hazard = mkTex(texHazard(), 1, 1);
  T.glass = mkTex(texGlass(), 1, 1);
  T.paper = mkTex(texPaper(), 1, 1);
  T.card = mkTex(texCard(), 1, 1);
  T.wood = mkTex(texWood(), 1, 1);
  T.poster = mkTex(texPoster(), 1, 1);
  T.vending = mkTex(texVending(), 1, 1);
  T.hole = mkTex(texBrokenHole(), 1, 1);
  T.foam = mkTex(texFoam(), 1, 1);
  T.det = mkTex(texDet(), 1, 1);
  T.steam = mkTex(texSteam(), 1, 1);
  T.signMain = mkTex(texSign('ASHWORTH LAUNDROMAT', '阿什沃斯自助洗衣房 · 24H', { bg: '#102632', frame: '#e0b64a', accent: '#f0c860' }), 1, 1);
  T.signBack = mkTex(texSign('STAFF ONLY', '员工通道 · 闲人免进', { bg: '#26323a', frame: '#8fa3ad' }), 1, 1);
  T.signBoiler = mkTex(texSign('BOILER ROOM', '锅炉房 · 高压危险', { bg: '#3a1e1a', frame: '#d0a040' }), 1, 1);
  T.signWait = mkTex(texSign('WAITING AREA', '等候区 · 请勿吸烟', { bg: '#233038', frame: '#c8b070' }), 1, 1);
  T.signWash = mkTex(texSign('WASH · DRY · FOLD', '洗 · 烘 · 叠 · 自助洗衣', { bg: '#16262e', frame: '#d9b23a' }), 1, 1);
  T.signExit = mkTex(texSign('EXIT', '出口 →', { bg: '#10301f', frame: '#7dffa8', accent: '#9dffbc' }), 1, 1);
  T.signChange = mkTex(texSign('CHANGE', '换币机 · 纸币 / 硬币', { bg: '#20281a', frame: '#d9c24a' }), 1, 1);
  T.signDeliver = mkTex(texSign('DELIVERY', '卸货区 · 后门', { bg: '#2a3026', frame: '#a8b488' }), 1, 1);
  T.wallMark = mkTex(texWallMark(), 1, 1);
  T.glow = mkTex(texRadial([[0, 'rgba(255,255,255,0.96)'], [0.32, 'rgba(255,255,255,0.34)'], [1, 'rgba(255,255,255,0)']]), 1, 1);
  T.oil = mkTex(texRadial([[0, 'rgba(7,8,9,0.82)'], [0.52, 'rgba(14,14,13,0.4)'], [1, 'rgba(18,18,18,0)']]), 1, 1);
  T.puddle = mkTex(texRadial([[0, 'rgba(126,186,226,0.62)'], [0.58, 'rgba(86,140,180,0.28)'], [1, 'rgba(62,102,134,0)']]), 1, 1);
  T.wet = mkTex(texRadial([[0, 'rgba(62,84,102,0.42)'], [0.6, 'rgba(46,64,80,0.22)'], [1, 'rgba(36,50,64,0)']]), 1, 1);
}

function buildSky() {
  var sky = new THREE.Mesh(new THREE.SphereGeometry(78, 26, 14), bas({ map: T.sky, side: THREE.BackSide, depthWrite: false, fog: false }));
  sky.position.set(0, 0, 0); world.add(sky);
  // distant city / industrial silhouettes beyond the lot
  var blocks = [
    [-27, -19, 13, 8.2, 8, 0x111c27], [25, -21, 14, 10.4, 9, 0x0f1923], [-29, -3, 12, 7.4, 8, 0x131f2a],
    [28, 2, 13, 9.0, 8, 0x101b25], [-25, 20, 15, 8.6, 8, 0x121d27], [24, 21, 14, 7.8, 8, 0x0f1a24],
    [-8, -27, 22, 6.0, 9, 0x0e1822], [12, -29, 20, 7.0, 9, 0x101b25], [0, 29, 26, 6.4, 8, 0x0d1620]
  ];
  blocks.forEach(function (b, bi) {
    ib(b[0], b[3] / 2, b[1], b[2], b[3], b[4], 0, 0, 0, b[5]);
    for (var k = 0; k < 6; k++) {
      var wx = b[0] - b[2] * 0.3 + k * b[2] * 0.12;
      var wy = b[3] * (0.4 + 0.11 * (k % 4));
      var zFace = b[1] > 18 ? -b[4] / 2 - 0.02 : (b[1] < -18 ? b[4] / 2 + 0.02 : 0);
      if (zFace && MR() < 0.7) ib(wx, wy, b[1] + zFace, 0.5, 0.6, 0.04, 0, 0, 0, k % 3 ? 0xc09a66 : 0x8fa8b2);
    }
  });
  // street lamps beyond the north fence + red aviation light on a far mast
  [[-10.5, -18.6], [8.6, -18.8], [20.5, 12.0]].forEach(function (p, i) {
    ib(p[0], 3.6, p[1], 0.16, 7.2, 0.16, 0, 0, 0, 0x1b262e);
    ib(p[0], 7.22, p[1], 1.5, 0.12, 0.16, 0, 0, 0, 0x222d35);
    ib(p[0] + 0.62, 7.08, p[1], 0.5, 0.12, 0.34, 0, 0, 0, 0xffd9a0);
  });
  [[-18, -24], [22, -14]].forEach(function (p, i) {
    ib(p[0], 5.8, p[1], 0.2, 11.6, 0.2, 0, 0, 0, 0x18222a);
    ib(p[0], 11.66, p[1], 0.16, 0.16, 0.16, 0, 0, 0, i ? 0xff5a3c : 0xff6a46);
  });
}

function buildMaterials() {
  MT.tile = nrm(std({ map: rndTex(T.tile, 8.7, 6.7), color: 0xb6c2c6, roughness: 0.4, metalness: 0.14 }), 0.38);
  MT.concFloor = nrm(std({ map: rndTex(T.conc, 3.4, 3.4), color: 0x96a3a8, roughness: 0.72, metalness: 0.06 }), 0.34);
  MT.alley = nrm(std({ map: rndTex(T.alley, 9.6, 2.2), color: 0x9daab3, roughness: 0.62, metalness: 0.06 }), 0.4);
  MT.fore = nrm(std({ map: rndTex(T.fore, 11.6, 2.7), color: 0xa2afb6, roughness: 0.62, metalness: 0.06 }), 0.4);
  MT.base = std({ color: 0x0c1319, roughness: 0.96, metalness: 0 });
  MT.ceil = nrm(std({ map: rndTex(T.ceil, 8.4, 6.4), color: 0xa8b2b2, roughness: 0.88, metalness: 0.03, side: THREE.DoubleSide }), 0.26);
  MT.ceilWing = std({ map: rndTex(T.conc, 4.5, 4.2), color: 0x5f6c72, roughness: 0.9, metalness: 0.05, side: THREE.DoubleSide });
  MT.roof = std({ map: rndTex(T.conc, 9, 4.4), color: 0x5a666c, roughness: 0.9, metalness: 0.05 });
  MT.panel = std({ map: T.panel, color: 0xffffff, roughness: 0.5, metalness: 0.14 });
  MT.matte = std({ color: 0xffffff, roughness: 0.76, metalness: 0.1 });
  MT.matteLow = std({ color: 0xffffff, roughness: 0.9, metalness: 0.02 });
  MT.metal = std({ color: 0xffffff, roughness: 0.44, metalness: 0.5 });
  MT.dark = std({ color: 0xffffff, roughness: 0.85, metalness: 0.05 });
  MT.card = nrm(std({ map: T.card, color: 0xffffff, roughness: 0.88, metalness: 0.02 }), 0.3);
  MT.wood = nrm(std({ map: T.wood, color: 0xffffff, roughness: 0.86, metalness: 0.02 }), 0.3);
  MT.hazard = nrm(std({ map: T.hazard, color: 0xe2dccc, roughness: 0.72, metalness: 0.08 }), 0.25);
  MT.glass = std({ map: T.glass, color: 0x9fc4d8, roughness: 0.22, metalness: 0.24, emissive: 0x4a7696, emissiveMap: T.glass, emissiveIntensity: 0.3, transparent: true, opacity: 0.86, side: THREE.DoubleSide });
  MT.hole = bas({ map: T.hole, transparent: true, depthWrite: false });
  MT.poster = std({ map: T.poster, color: 0xd8d8d2, roughness: 0.8, metalness: 0.03 });
  MT.vending = std({ map: T.vending, color: 0xffffff, roughness: 0.42, metalness: 0.12, emissive: 0xffffff, emissiveMap: T.vending, emissiveIntensity: 0.8 });
  MT.signMain = std({ map: T.signMain, color: 0xe8e8e2, roughness: 0.52, metalness: 0.08, emissive: 0xffffff, emissiveMap: T.signMain, emissiveIntensity: 0.66 });
  MT.signBack = std({ map: T.signBack, color: 0xd8d8d2, roughness: 0.62, metalness: 0.06, emissive: 0xffffff, emissiveMap: T.signBack, emissiveIntensity: 0.34 });
  MT.signBoiler = std({ map: T.signBoiler, color: 0xd8d8d2, roughness: 0.62, metalness: 0.06, emissive: 0xffffff, emissiveMap: T.signBoiler, emissiveIntensity: 0.34 });
  MT.signWait = std({ map: T.signWait, color: 0xd8d8d2, roughness: 0.62, metalness: 0.06, emissive: 0xffffff, emissiveMap: T.signWait, emissiveIntensity: 0.3 });
  MT.signWash = std({ map: T.signWash, color: 0xd8d8d2, roughness: 0.58, metalness: 0.06, emissive: 0xffffff, emissiveMap: T.signWash, emissiveIntensity: 0.42 });
  MT.signExit = std({ map: T.signExit, color: 0xffffff, roughness: 0.48, metalness: 0.05, emissive: 0xffffff, emissiveMap: T.signExit, emissiveIntensity: 0.85 });
  MT.signChange = std({ map: T.signChange, color: 0xd8d8d2, roughness: 0.6, metalness: 0.06, emissive: 0xffffff, emissiveMap: T.signChange, emissiveIntensity: 0.4 });
  MT.signDeliver = std({ map: T.signDeliver, color: 0xd8d8d2, roughness: 0.62, metalness: 0.06, emissive: 0xffffff, emissiveMap: T.signDeliver, emissiveIntensity: 0.3 });
  MT.wallMark = bas({ map: T.wallMark, transparent: true, opacity: 0.74, depthWrite: false, polygonOffset: true, polygonOffsetFactor: -1 });
  MT.oil = bas({ map: T.oil, transparent: true, opacity: 0.85, depthWrite: false });
  MT.wet = bas({ map: T.wet, transparent: true, opacity: 0.72, depthWrite: false });
  MT.foam = bas({ map: T.foam, transparent: true, opacity: 0.82, depthWrite: false });
  MT.det = bas({ map: T.det, transparent: true, opacity: 0.76, depthWrite: false });
  MT.paper = std({ map: T.paper, color: 0xffffff, roughness: 0.9, metalness: 0, side: THREE.DoubleSide });
  MT.puddle = std({ map: T.puddle, color: 0x9fc4dd, roughness: 0.06, metalness: 0.46, transparent: true, opacity: 0.7, depthWrite: false });
  MT.glassDark = std({ color: 0x16232c, roughness: 0.2, metalness: 0.3, emissive: 0x0d1922, emissiveIntensity: 0.35 });
  MT.led = bas({ color: 0xffffff });
  MT.hit = new THREE.MeshBasicMaterial({ visible: false });
}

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
function buildInst() {
  _q = new THREE.Quaternion(); _p = new THREE.Vector3(); _e = new THREE.Euler();
  X.box = makeInst(new THREE.BoxGeometry(1, 1, 1), MT.matte);
  X.boxP = makeInst(new THREE.BoxGeometry(1, 1, 1), MT.panel);
  X.boxM = makeInst(new THREE.BoxGeometry(1, 1, 1), MT.metal);
  X.boxD = makeInst(new THREE.BoxGeometry(1, 1, 1), MT.dark);
  X.boxC = makeInst(new THREE.BoxGeometry(1, 1, 1), MT.card);
  X.boxW = makeInst(new THREE.BoxGeometry(1, 1, 1), MT.wood);
  X.boxS = makeInst(new THREE.BoxGeometry(1, 1, 1), MT.matteLow);
  X.cyl = makeInst(new THREE.CylinderGeometry(1, 1, 1, 10, 1), MT.metal);
  X.cylD = makeInst(new THREE.CylinderGeometry(1, 1, 1, 10, 1), MT.matte);
  X.cylS = makeInst(new THREE.CylinderGeometry(1, 1, 1, 12, 1), MT.matteLow);
  X.led = makeInst(new THREE.BoxGeometry(1, 1, 1), MT.led);
  X.steamPts = null;
}

function fix(x, y, z, c, i, d) { fixtures.push({ p: new THREE.Vector3(x, y, z), c: c, i: i, d: d }); }
function plane(w, h, mat, x, y, z, ry, rx) {
  var m = new THREE.Mesh(new THREE.PlaneGeometry(w, h), mat);
  m.position.set(x, y, z); if (ry) m.rotation.y = ry; if (rx) m.rotation.x = rx;
  world.add(m); return m;
}
function decal(tex, x, y, z, w, d, color, op, blend, ry) {
  var m = bas({ map: tex, color: color === undefined ? 0xffffff : color, transparent: true, opacity: op === undefined ? 1 : op, depthWrite: false, blending: blend ? THREE.AdditiveBlending : THREE.NormalBlending });
  var p = new THREE.Mesh(new THREE.PlaneGeometry(w, d), m);
  p.rotation.x = -MP / 2; if (ry) p.rotation.z = ry; p.position.set(x, y, z); world.add(p); return p;
}
function addPuddle(x, z, w, d, y, op, ph) {
  var mat = MT.puddle.clone(); mat.opacity = op;
  var p = new THREE.Mesh(new THREE.PlaneGeometry(w, d), mat);
  p.rotation.x = -MP / 2; p.position.set(x, y, z); world.add(p);
  U.puddles.push({ o: p, base: op, ph: ph || 0 });
}
function floorLine(x0, x1, z0, z1, color, y) {
  ib((x0 + x1) / 2, y === undefined ? 0.034 : y, (z0 + z1) / 2, Math.abs(x1 - x0) < 0.02 ? 0.05 : (x1 - x0), 0.008, Math.abs(z1 - z0) < 0.02 ? 0.05 : (z1 - z0), 0, 0, 0, color);
}
function ib(x, y, z, sx, sy, sz, ry, rx, rz, color) { X.box.box(x, y, z, sx, sy, sz, ry, rx, rz, color); }
function cyl(x, y, z, r, h, ry, rx, rz, color) { X.cylD.add(mBox(x, y, z, r, h, r, ry, rx, rz), color); }
function pipe(x, y, z, r, len, ry, rx, rz, color) { X.cyl.add(mBox(x, y, z, r, len, r, ry, rx, rz), color); }

function boxMesh(x0, x1, y0, y1, z0, z1, mat) {
  var m = new THREE.Mesh(new THREE.BoxGeometry(x1 - x0, y1 - y0, z1 - z0), mat);
  m.position.set((x0 + x1) / 2, (y0 + y1) / 2, (z0 + z1) / 2); world.add(m); return m;
}
function wmat(name, rx, ry, color, rough, metal, extra) {
  var o = { map: rndTex(T[name], rx, ry), color: color === undefined ? 0xaab6bd : color, roughness: rough === undefined ? 0.8 : rough, metalness: metal === undefined ? 0.1 : metal };
  if (extra) for (var k in extra) o[k] = extra[k];
  return nrm(std(o), 0.32);
}
function bbox(o) { return { x: (o.minX + o.maxX) / 2, z: (o.minZ + o.maxZ) / 2, w: o.maxX - o.minX, d: o.maxZ - o.minZ, h: o.h === undefined ? 2.6 : o.h, y0: o.y0 || 0 }; }
function byKind(k) { var r = [], i; for (i = 0; i < OBS.length; i++) if (OBS[i].kind === k) r.push(OBS[i]); return r; }
function wallFromObs(o, tex, color, rough, metal, yTop) {
  var b = bbox(o), h = (yTop === undefined ? b.h : yTop) - b.y0, isX = b.w >= b.d, mat;
  if (isX) mat = wmat(tex, b.w / 2.2, h / 2.2, color, rough, metal);
  else mat = wmat(tex, b.d / 2.2, h / 2.2, color, rough, metal);
  return boxMesh(o.minX, o.maxX, b.y0, b.y0 + h, o.minZ, o.maxZ, mat);
}
function addWindow(x, y, z, w, h, ry, opt) {
  opt = opt || {};
  var nx = MS(ry), nz = MC(ry), alongX = MB(nz) > 0.5;
  var col = opt.col === undefined ? 0x232b30 : opt.col, bw = 0.08, bd = 0.1;
  var pane = new THREE.Mesh(new THREE.PlaneGeometry(w, h), opt.hole ? MT.hole : MT.glass);
  pane.position.set(x + nx * 0.02, y, z + nz * 0.02); pane.rotation.y = ry; world.add(pane);
  var fx = x + nx * 0.055, fz = z + nz * 0.055;
  if (alongX) {
    ib(fx, y + h / 2 + bw / 2, fz, w + 0.16, bw, bd, 0, 0, 0, col);
    ib(fx, y - h / 2 - bw / 2, fz, w + 0.16, bw, bd, 0, 0, 0, col);
    ib(fx - w / 2 - bw / 2, y, fz, bw, h, bd, 0, 0, 0, col);
    ib(fx + w / 2 + bw / 2, y, fz, bw, h, bd, 0, 0, 0, col);
    ib(fx, y, fz, 0.045, h, bd, 0, 0, 0, col);
    if (opt.bars) ib(fx, y, fz, w, 0.045, bd, 0, 0, 0, col);
  } else {
    ib(fx, y + h / 2 + bw / 2, fz, bd, bw, w + 0.16, 0, 0, 0, col);
    ib(fx, y - h / 2 - bw / 2, fz, bd, bw, w + 0.16, 0, 0, 0, col);
    ib(fx, y, fz - w / 2 - bw / 2, bd, h, bw, 0, 0, 0, col);
    ib(fx, y, fz + w / 2 + bw / 2, bd, h, bw, 0, 0, 0, col);
    ib(fx, y, fz, bd, h, 0.045, 0, 0, 0, col);
    if (opt.bars) ib(fx, y, fz, bd, 0.045, w, 0, 0, 0, col);
  }
  return pane;
}

/* ===== Ashworth Laundromat — ground, decals, puddles, floor markings ===== */

function buildGround() {
  var i, k;
  function flatGeo() { var p = new THREE.PlaneGeometry(1, 1); p.rotateX(-MP / 2); return p; }
  X.oil = makeInst(flatGeo(), MT.oil);
  X.wet = makeInst(flatGeo(), MT.wet);
  X.foam = makeInst(flatGeo(), MT.foam);
  X.det = makeInst(flatGeo(), MT.det);
  X.haz = makeInst(flatGeo(), MT.hazard);
  X.paperD = makeInst(flatGeo(), MT.paper);

  // dark base far beyond the lot
  var base = new THREE.Mesh(new THREE.PlaneGeometry(72, 68), MT.base);
  base.rotation.x = -MP / 2; base.position.set(0, -0.012, 0); world.add(base);

  // main building floor: hall tile + wing service concrete
  plane(20.9, 16.06, MT.tile, 0.15, 0.022, 0, 0, -MP / 2);
  plane(5.86, 16.06, MT.concFloor, -13.14, 0.019, 0, 0, -MP / 2);
  plane(5.6, 16.06, MT.concFloor, 13.24, 0.019, 0, 0, -MP / 2);
  // north alley wet asphalt + south forecourt slabs
  plane(32.9, 7.8, MT.alley, 0, 0.012, -11.55, 0, -MP / 2);
  plane(32.9, 7.86, MT.fore, 0, 0.012, 11.62, 0, -MP / 2);

  // ---------- rippling puddles (frozen under reduced-effects) ----------
  addPuddle(3.4, 5.6, 2.2, 1.3, 0.032, 0.6, 0.3);
  addPuddle(-4.6, 2.6, 2.0, 1.2, 0.032, 0.55, 1.4);
  addPuddle(7.4, -5.6, 2.2, 1.4, 0.032, 0.58, 2.2);
  addPuddle(-7.0, -6.0, 1.8, 1.2, 0.032, 0.5, 3.1);
  addPuddle(0.6, -5.4, 2.0, 1.1, 0.032, 0.52, 4.0);
  addPuddle(-13.2, -1.6, 2.4, 1.6, 0.03, 0.62, 0.7);
  addPuddle(-14.4, 4.6, 1.8, 1.3, 0.03, 0.5, 1.9);
  addPuddle(13.2, -2.4, 2.2, 1.5, 0.03, 0.55, 2.7);
  addPuddle(13.8, 3.6, 1.7, 1.1, 0.03, 0.48, 3.6);
  addPuddle(-7.2, -11.6, 2.6, 1.5, 0.024, 0.58, 1.1);
  addPuddle(2.4, -12.9, 2.2, 1.4, 0.024, 0.54, 2.4);
  addPuddle(10.6, -11.0, 2.0, 1.3, 0.024, 0.52, 3.3);
  addPuddle(1.4, 12.2, 2.6, 1.5, 0.03, 0.6, 0.5);
  addPuddle(-7.4, 12.2, 2.2, 1.4, 0.03, 0.52, 1.6);
  addPuddle(10.2, 12.6, 2.0, 1.3, 0.03, 0.5, 2.9);

  // ---------- oil / grime stains ----------
  [[-4.2, 6.4, 2.0, 1.4], [3.0, -5.8, 1.8, 1.2], [7.6, 1.0, 1.6, 1.1], [-7.4, -1.8, 1.8, 1.2],
   [-13.6, -2.2, 2.2, 1.6], [-12.2, 5.6, 1.8, 1.3], [-14.6, 2.2, 1.6, 1.2], [13.4, -6.0, 1.6, 1.2], [14.6, 3.2, 1.8, 1.3],
   [-6.0, -11.2, 2.4, 1.4], [4.0, -10.6, 2.0, 1.2], [11.6, -12.0, 1.8, 1.2], [-13.0, -9.6, 1.8, 1.2],
   [5.0, 12.6, 2.0, 1.4], [-6.0, 11.4, 1.8, 1.2], [-12.0, 13.0, 2.0, 1.3]].forEach(function (o) {
    X.oil.add(mBox(o[0], 0.033, o[1], o[2], 1, o[3], rand(-0.6, 0.6)), 0xffffff);
  });
  // ---------- wet sheen patches ----------
  [[-2.0, 5.4, 3.4, 2.4], [4.6, -2.8, 3.0, 2.2], [-6.6, -4.2, 2.8, 2.2], [0.8, -6.4, 3.0, 1.8], [8.2, 5.8, 2.6, 2.0],
   [-13.2, 0.4, 3.4, 3.6], [13.2, -1.6, 3.2, 4.2], [0, -11.4, 6.4, 2.6], [-11, -11.0, 4.4, 2.4], [10, -11.4, 4.6, 2.6],
   [0.6, 12.0, 6.4, 3.2], [-10.6, 11.6, 4.4, 2.8], [11.0, 11.8, 4.4, 2.8]].forEach(function (o) {
    X.wet.add(mBox(o[0], 0.03, o[1], o[2], 1, o[3], rand(-0.4, 0.4)), 0xffffff);
  });
  // ---------- soap suds + detergent spills around the machines ----------
  [[1.2, 3.6, 1.7, 1.15], [-1.3, 3.5, 1.4, 1.0], [-1.2, -3.8, 1.6, 1.05], [1.2, -3.7, 1.4, 0.95],
   [-1.2, 6.15, 1.5, 0.95], [0.3, 0.55, 1.35, 0.8], [7.8, 3.95, 1.5, 0.9]].forEach(function (o) {
    X.foam.add(mBox(o[0], 0.035, o[1], o[2], 1, o[3], rand(-0.5, 0.5)), 0xffffff);
  });
  [[2.6, 3.5, 1.4, 1.0], [-2.8, -2.9, 1.2, 0.9], [-1.0, 4.2, 1.1, 0.8], [0.4, -3.6, 1.0, 0.8], [5.4, 6.4, 1.2, 0.8],
   [-8.6, 4.8, 1.1, 0.8], [13.4, 1.0, 1.2, 0.85]].forEach(function (o) {
    X.det.add(mBox(o[0], 0.034, o[1], o[2], 1, o[3], rand(-0.6, 0.6)), 0xffffff);
  });
  // ---------- hazard floor patches (boiler, electrical cabinet, low step) ----------
  [[-11.25, -5.76, 2.1, 0.14, 0], [-11.25, -7.84, 2.1, 0.14, 0], [-12.34, -6.8, 0.14, 2.0, 0], [-10.8, -3.3, 1.2, 0.14, 0],
   [-10.9, 1.3, 1.4, 0.14, 0], [9.1, 7.44, 2.0, 0.12, 0], [-6.4, -7.96, 2.5, 0.1, 0], [9.8, -7.96, 2.5, 0.1, 0]].forEach(function (o) {
    X.haz.add(mBox(o[0], 0.033, o[1], o[2], 1, o[3], 0), 0xffffff);
  });
  // ---------- scattered paper sheets on the floor ----------
  [[4.8, 13.6, 0.5], [3.2, 12.2, 0.42], [-2.6, 12.8, 0.48], [5.2, 2.2, 0.44], [-3.4, -3.2, 0.4], [8.2, -4.4, 0.42],
   [-1.2, 9.4, 0.46], [1.4, -10.4, 0.48], [-8.6, -12.4, 0.5], [-12.6, -1.0, 0.4], [12.8, 0.6, 0.42]].forEach(function (o) {
    X.paperD.add(mBox(o[0], 0.036, o[1], o[2], 1, o[2] * 1.35, rand(0, TAU)), 0xffffff);
  });

  // ---------- painted floor lines ----------
  var yel = 0xd2a92e, wht = 0xc8ccc4, grn = 0x39695c, dgy = 0x2c353b;
  function L(x0, x1, z0, z1, c, y) { floorLine(x0, x1, z0, z1, c, y); }
  // yellow keep-clear border around the central machine island
  L(-2.95, 2.95, -3.86, -3.77, yel); L(-2.95, 2.95, 3.30, 3.39, yel);
  L(-3.03, -2.94, -3.86, 3.39, yel); L(2.94, 3.03, -3.86, 3.39, yel);
  // hatched keep-clear box in front of the hall back door (door B: x 3.2..5.2)
  L(3.15, 5.25, -7.72, -7.64, yel); L(3.15, 5.25, -6.62, -6.70, yel);
  L(3.15, 3.23, -7.7, -6.62, yel); L(5.17, 5.25, -7.7, -6.62, yel);
  for (i = 0; i < 5; i++) L(3.4 + i * 0.4, 3.48 + i * 0.4, -7.5, -7.3, yel, 0.036);
  // machine bay guide lines under the washer rows (hall)
  L(-2.4, 0.0, -3.62, -3.56, wht); L(0.0, 2.4, -3.62, -3.56, wht);
  L(-2.4, 0.0, 3.14, 3.2, wht); L(0.0, 2.4, 3.14, 3.2, wht);
  L(-2.4, 0.0, 6.52, 6.58, wht);
  // service bay border in the west wing (around the boiler)
  L(-12.9, -10.1, -4.7, -4.62, dgy); L(-12.9, -10.1, 0.9, 0.98, dgy);
  L(-12.9, -12.82, -4.7, 0.98, dgy);
  // faded forecourt drop-off line + lobby door threshold strip
  L(-9.0, -3.0, 13.9, 13.97, 0x6e6434); L(4.4, 9.4, 13.9, 13.97, 0x6e6434);
  L(1.7, 3.9, 7.9, 8.02, 0x9a9482, 0.03);
  // alley loading zone line along the building wall
  L(-4.6, -2.0, -9.9, -9.84, 0x6e6434); L(5.6, 8.2, -10.1, -10.04, 0x6e6434);
  // green exit guide arrows in the hall pointing to lobby door (3 chevrons)
  for (i = 0; i < 3; i++) {
    var az = 5.2 + i * 0.75;
    L(2.6, 3.0, az, az + 0.08, grn, 0.036); L(3.0, 3.4, az, az + 0.08, grn, 0.036);
  }
}

/* ===== Ashworth Laundromat — site perimeter, walls, doors, windows, ceiling & roof ===== */

function buildPerimeter() {
  var i;
  // ---- west / east / south site walls (sit just outside the playable bounds) ----
  boxMesh(-16.38, -16.02, 0, 3.64, -15.34, 15.4, wmat('conc', 14, 1.7, 0x99a7af, 0.88, 0.06));
  boxMesh(16.02, 16.38, 0, 3.64, -15.34, 15.4, wmat('conc', 14, 1.7, 0x99a7af, 0.88, 0.06));
  boxMesh(-16.38, 16.38, 0, 3.42, 15.06, 15.44, wmat('conc', 15, 1.6, 0x9ba9b1, 0.86, 0.06));
  // coping caps
  ib(-16.2, 3.67, 0.03, 0.46, 0.1, 30.9, 0, 0, 0, 0x6c7a82);
  ib(16.2, 3.67, 0.03, 0.46, 0.1, 30.9, 0, 0, 0, 0x6c7a82);
  ib(0, 3.46, 15.25, 32.96, 0.1, 0.44, 0, 0, 0, 0x6c7a82);

  // wall clutter: downspouts, conduit, meter boxes, grime streaks
  [[-15.98, 4.4, 0.07, 4.2, 0x5c686e], [-15.98, 12.6, 0.07, 3.2, 0x5c686e], [15.98, -5.2, 0.07, 4.0, 0x5c686e],
   [15.98, 11.2, 0.07, 3.4, 0x5c686e], [-12.0, 15.04, 0.07, 4.0, 0x5c686e], [13.4, 15.04, 0.07, 4.0, 0x5c686e]].forEach(function (p, k) {
    if (k < 4) pipe(p[0], p[3] / 2 + 0.1, p[1], p[2], p[3], 0, 0, 0, p[4]);
    else { pipe(p[0], p[3] / 2 + 0.1, 15.02, p[2], p[3], 0, 0, 0, p[4]); }
  });
  [[-15.94, 1.55, 9.0, 0.42, 0.58, 0.2, 0x4e5c63], [15.94, 1.5, 6.6, 0.42, 0.58, 0.2, 0x4e5c63], [15.94, 1.6, 9.4, 0.34, 0.46, 0.2, 0x39454b],
   [-6.8, 1.5, 15.0, 0.46, 0.62, 0.2, 0x4e5c63], [9.6, 1.5, 15.0, 0.46, 0.62, 0.2, 0x4e5c63]].forEach(function (b) {
    ib(b[0], b[1], b[2], b[5], b[4], b[3], 0, 0, 0, b[6]);
    ib(b[0], b[1] + 0.02, b[2] + (b[2] > 0 ? -0.13 : 0.13), 0.16, 0.16, 0.03, 0, 0, 0, 0x1c2428);
  });
  for (i = 0; i < 26; i++) {
    var sy = rand(0.2, 3.2), side = MF(rand(0, 4));
    ib(side < 2 ? (side ? 16.01 : -16.01) : rand(-15.8, 15.8), sy, side < 2 ? rand(-14.6, 14.6) : 15.05, side < 2 ? 0.04 : rand(0.2, 0.5), rand(0.5, 1.6), side < 2 ? rand(0.2, 0.5) : 0.04, 0, 0, 0, 0x33414a);
  }

  // ---- north boundary: concrete plinth + corrugated fence with 3 broken spawn gaps ----
  var segs = [[-16.38, -12.2], [-7.8, -2.2], [2.2, 7.8], [12.2, 16.38]];
  segs.forEach(function (s, k) {
    var x0 = s[0], x1 = s[1], len = x1 - x0, mid = (x0 + x1) / 2;
    boxMesh(x0, x1, 0, 0.5, -15.34, -15.06, wmat('conc', len / 2, 0.3, 0x8f9ca3, 0.9, 0.05));
    boxMesh(x0, x1, 0.5, 2.92, -15.26, -15.14, wmat('panel', len / 1.2, 1.15, 0x8f9ea6, 0.58, 0.34));
    ib(mid, 2.97, -15.2, len, 0.08, 0.14, 0, 0, 0, 0x4a555c);
    ib(mid, 3.1, -15.2, len, 0.025, 0.025, 0, 0, 0, 0x6d7a82);
    ib(mid, 3.2, -15.14, len, 0.02, 0.02, 0, 0, 0.03, 0x606d75);
    for (i = 0; i <= MF(len / 2.3); i++) {
      ib(x0 + 0.07 + i * 2.3, 1.55, -15.2, 0.12, 3.1, 0.12, 0, 0, 0, 0x39444b);
    }
    for (i = 1; i < MF(len / 1.2); i++) ib(x0 + i * 1.2, 1.7, -15.265, 0.045, 2.3, 0.025, 0, 0, 0, 0x4c585f);
  });
  // bent panels hanging into the 3 gaps + fallen sheet
  function bentPanel(x0, x1, y0, y1, z, ry, rx, rz, col) {
    var m = boxMesh(x0, x1, y0, y1, z - 0.05, z + 0.05, wmat('panel', 1.1, 1.1, col, 0.6, 0.34));
    m.rotation.set(rx, ry, rz); m.position.set((x0 + x1) / 2 + 0.3, (y0 + y1) / 2, z); return m;
  }
  bentPanel(-12.7, -11.5, 1.5, 2.8, -15.1, 0.45, 0.12, 0.35, 0x8a99a1);
  bentPanel(-8.5, -7.5, 1.2, 2.7, -15.15, -0.4, -0.1, -0.3, 0x87969e);
  bentPanel(2.6, 3.9, 1.6, 2.85, -15.1, 0.38, 0.1, 0.4, 0x8a99a1);
  bentPanel(7.3, 8.5, 1.4, 2.75, -15.12, -0.36, -0.08, -0.34, 0x87969e);
  bentPanel(12.6, 13.8, 1.5, 2.8, -15.1, 0.44, 0.12, 0.32, 0x8a99a1);
  var fallen = boxMesh(-0.9, 1.3, 0, 0.07, -16.6, -15.2, wmat('panel', 1.6, 0.9, 0x7d8c94, 0.64, 0.32));
  fallen.position.set(0.4, 0.06, -15.95); fallen.rotation.set(0.05, 0.2, 0.03);
  boxMesh(-3.0, 2.6, 0, 0.06, -15.95, -15.2, wmat('alley', 2.2, 1.0, 0x232c34, 0.9, 0.04));
  // dark back-alley depth beyond the fence (low wall + a few dim windows)
  boxMesh(-20, 20, 0, 2.4, -18.9, -18.5, wmat('conc', 16, 1.2, 0x39454e, 0.92, 0.04));
  [[-11.5, 1.5], [-3.4, 1.62], [0.8, 1.5], [9.6, 1.58], [13.2, 1.44]].forEach(function (p) {
    ib(p[0], p[1], -18.47, 0.9, 0.5, 0.04, 0, 0, 0, 0x7a94a4);
  });
  // hazard beacons on fence corner post (NE) + mid post
  ib(16.16, 3.3, -15.2, 0.1, 0.5, 0.1, 0, 0, 0, 0x39444b);
}

function buildWalls() {
  var i, b, FT = 0x2e3a40, DOOR = 0x4d635d, KICK = 0x8f9aa0;
  // ---- wall bodies from the 10 interior wall obstacles (visual height 3.42 to meet the ceiling) ----
  ['north-wall', 'west-wing-wall', 'east-wing-wall', 'south-hall-wall'].forEach(function (k) {
    byKind(k).forEach(function (o) { wallFromObs(o, 'conc', 0xaebbc2, 0.86, 0.08, 3.42); });
  });
  // ---- glazed tile linings on the interior faces (1.5 cm proud of the wall face) ----
  function liningX(x0, x1, z, ry) {
    var w = x1 - x0;
    plane(w, 3.42, wmat('wallTile', w / 2.2, 1.6, 0xbcc9c1, 0.52, 0.08), (x0 + x1) / 2, 1.71, z, ry);
  }
  function liningZ(z0, z1, x, ry) {
    var d = z1 - z0;
    plane(d, 3.42, wmat('wallTile', d / 2.2, 1.6, 0xbcc9c1, 0.52, 0.08), x, 1.71, (z0 + z1) / 2, ry);
  }
  // north wall: hall face (2 segments) + west/east wing faces
  liningX(-9.9, 3.2, -7.68, 0); liningX(5.2, 10.2, -7.68, 0);
  liningX(-16.0, -14.9, -7.68, 0); liningX(-12.9, -10.2, -7.68, 0);
  liningX(10.5, 12.8, -7.68, 0); liningX(14.8, 16.0, -7.68, 0);
  // west wing wall: hall face (x -9.9)
  liningZ(-7.7, -1.0, -9.88, MP / 2); liningZ(1.0, 7.7, -9.88, MP / 2);
  // east wing wall: hall face (x 10.2)
  liningZ(-7.7, -1.0, 10.18, -MP / 2); liningZ(1.0, 7.7, 10.18, -MP / 2);
  // south hall wall: hall face (z 7.7) + lobby stucco (z 8.0)
  liningX(-10.2, 1.8, 7.68, MP); liningX(3.8, 10.2, 7.68, MP);
  plane(12.0, 3.42, wmat('conc', 5.6, 1.6, 0xb4c0c6, 0.86, 0.06), -4.2, 1.71, 8.02, 0);
  plane(6.4, 3.42, wmat('conc', 3.0, 1.6, 0xb4c0c6, 0.86, 0.06), 7.0, 1.71, 8.02, 0);

  // ---- door lintels + steel frames (clear height >= 2.25 m; purely visual) ----
  function lintelX(x0, x1, z0, z1, yb) {
    boxMesh(x0 - 0.015, x1 + 0.015, yb, 3.42, z0 - 0.012, z1 + 0.012, wmat('conc', (x1 - x0) / 2.2, (3.42 - yb) / 2, 0xaebbc2, 0.86, 0.08));
  }
  function lintelZ(z0, z1, x0, x1, yb) {
    boxMesh(x0 - 0.012, x1 + 0.012, yb, 3.42, z0 - 0.015, z1 + 0.015, wmat('conc', (z1 - z0) / 2.2, (3.42 - yb) / 2, 0xaebbc2, 0.86, 0.08));
  }
  // north doors A (x -14.9..-12.9), B (3.2..5.2), C (12.8..14.8) in wall z -8..-7.7
  [[-14.9, -12.9], [3.2, 5.2], [12.8, 14.8]].forEach(function (d) {
    lintelX(d[0], d[1], -8.0, -7.7, 2.28);
    ib(d[0] + 0.04, 1.14, -7.85, 0.08, 2.28, 0.36, 0, 0, 0, FT);
    ib(d[1] - 0.04, 1.14, -7.85, 0.08, 2.28, 0.36, 0, 0, 0, FT);
    ib((d[0] + d[1]) / 2, 2.24, -7.85, d[1] - d[0], 0.08, 0.36, 0, 0, 0, FT);
  });
  // north wall base skirting inside the hall
  ib(-3.35, 0.11, -7.66, 13.1, 0.22, 0.05, 0, 0, 0, 0x2c3a40);
  ib(7.7, 0.11, -7.66, 5.0, 0.22, 0.05, 0, 0, 0, 0x2c3a40);
  // wing doors in the x-running walls (z -1..1): west (-10.2..-9.9), east (10.2..10.5)
  lintelZ(-1.0, 1.0, -10.2, -9.9, 2.2); lintelZ(-1.0, 1.0, 10.2, 10.5, 2.2);
  [[-10.05, -1], [-10.05, 1], [10.05, -1], [10.05, 1]].forEach(function (p) {
    ib((p[0] < 0 ? -10.05 : 10.35), 1.1, p[1] * 0.96, 0.36, 2.2, 0.08, 0, 0, 0, FT);
  });
  [[-10.05, -1], [-10.05, 1]].forEach(function (p) { ib(p[0], 2.16, p[1] * 0.5, 0.36, 0.08, 1.04, 0, 0, 0, FT); });
  [[10.35, -1], [10.35, 1]].forEach(function (p) { ib(p[0], 2.16, p[1] * 0.5, 0.36, 0.08, 1.04, 0, 0, 0, FT); });
  // south lobby door (x 1.8..3.8) in wall z 7.7..8.0
  lintelX(1.8, 3.8, 7.7, 8.0, 2.32);
  ib(1.84, 1.16, 7.85, 0.08, 2.32, 0.36, 0, 0, 0, FT); ib(3.76, 1.16, 7.85, 0.08, 2.32, 0.36, 0, 0, 0, FT);
  ib(2.8, 2.28, 7.85, 2.0, 0.08, 0.36, 0, 0, 0, FT);
  // skirting along the south wall hall face, wing walls, east wing
  ib(-4.2, 0.11, 7.66, 12.0, 0.22, 0.05, 0, 0, 0, 0x2c3a40); ib(7.0, 0.11, 7.66, 6.4, 0.22, 0.05, 0, 0, 0, 0x2c3a40);
  ib(-9.86, 0.11, -4.35, 0.05, 0.22, 6.7, 0, 0, 0, 0x2c3a40); ib(-9.86, 0.11, 4.35, 0.05, 0.22, 6.7, 0, 0, 0, 0x2c3a40);
  ib(10.16, 0.11, -4.35, 0.05, 0.22, 6.7, 0, 0, 0, 0x2c3a40); ib(10.16, 0.11, 4.35, 0.05, 0.22, 6.7, 0, 0, 0, 0x2c3a40);
  ib(-13.1, 0.11, -7.66, 5.8, 0.22, 0.05, 0, 0, 0, 0x2c3a40); ib(13.25, 0.11, -7.66, 5.5, 0.22, 0.05, 0, 0, 0, 0x2c3a40);

  // ---- door leaves (all swung fully open, 0.9 m clear leaf resting on the wall side) ----
  function steelLeaf(x, z, w, h, ry) {
    // leaf: w wide, h tall, 0.05 thick; ry=0 → lies along +Z from z; ry=1 → lies along X
    if (ry) ib(x + w / 2, h / 2 + 0.04, z, w, h, 0.05, 0, 0, 0, DOOR);
    else ib(x, h / 2 + 0.04, z + w / 2, 0.05, h, w, 0, 0, 0, DOOR);
    // kick plate + push bar + hinge blocks
    if (ry) { ib(x + w / 2, 0.22, z, w - 0.1, 0.26, 0.065, 0, 0, 0, KICK); ib(x + w / 2, 1.05, z, w - 0.16, 0.05, 0.1, 0, 0, 0, KICK); }
    else { ib(x, 0.22, z + w / 2, 0.065, 0.26, w - 0.1, 0, 0, 0, KICK); ib(x, 1.05, z + w / 2, 0.1, 0.05, w - 0.16, 0, 0, 0, KICK); }
  }
  steelLeaf(-14.82, -7.72, 0.9, 2.18, 0);   // door A leaf (into west wing)
  steelLeaf(3.26, -7.72, 0.88, 2.18, 0);    // door B left leaf (into hall)
  steelLeaf(5.14, -7.72, 0.88, 2.18, 0);    // door B right leaf
  steelLeaf(14.72, -7.72, 0.9, 2.18, 0);    // door C leaf (into east wing)
  steelLeaf(-9.86, 1.08, 0.9, 2.14, 0);     // west wing door leaf (against hall wall)
  steelLeaf(10.16, 1.08, 0.9, 2.14, 0);     // east wing door leaf

  // ---- lobby glass double doors, both leaves open 90° into the lobby ----
  function glassLeaf(x, z0, z1) {
    var zc = (z0 + z1) / 2, len = z1 - z0;
    plane(len - 0.14, 1.86, MT.glass, x, 1.2, zc, MP / 2);
    ib(x, 2.24, zc, 0.055, 0.08, len, 0, 0, 0, FT); ib(x, 0.14, zc, 0.055, 0.22, len, 0, 0, 0, FT);
    ib(x, 1.14, z0 + 0.035, 0.055, 2.18, 0.07, 0, 0, 0, FT); ib(x, 1.14, z1 - 0.035, 0.055, 2.18, 0.07, 0, 0, 0, FT);
    ib(x, 1.05, zc, 0.055, 0.06, len, 0, 0, 0, FT);
    ib(x + (x < 2.8 ? 0.06 : -0.06), 1.12, z1 - 0.12, 0.03, 0.5, 0.04, 0, 0, 0, 0xc8d0d2);
  }
  glassLeaf(1.88, 8.02, 8.94);
  glassLeaf(3.72, 8.02, 8.94);
  // door closer boxes + overhead transom bars on the lobby door
  ib(1.96, 2.3, 7.98, 0.2, 0.1, 0.14, 0, 0, 0, 0x262f34); ib(3.64, 2.3, 7.98, 0.2, 0.1, 0.14, 0, 0, 0, 0x262f34);

  // ---- windows ----
  // east wing wall: broken windows looking from the east wing into the hall (two places)
  addWindow(10.2, 1.95, 4.6, 1.6, 1.1, -MP / 2, { bars: true });
  addWindow(10.5, 1.95, 4.6, 1.6, 1.1, MP / 2, { hole: true });
  addWindow(10.2, 1.95, -5.5, 1.6, 1.1, -MP / 2, { bars: true });
  addWindow(10.5, 1.95, -5.5, 1.6, 1.1, MP / 2, { hole: true });
  // north wall: high hall windows letting cold night light in
  addWindow(-6.0, 2.78, -7.7, 1.5, 0.8, 0, { bars: true });
  addWindow(7.6, 2.78, -7.7, 1.5, 0.8, 0, { bars: true });
  // south hall wall: lobby-side windows either side of the entrance
  addWindow(-5.2, 2.35, 8.0, 1.5, 1.0, 0, { bars: true });
  addWindow(7.0, 2.35, 8.0, 1.5, 1.0, 0, { bars: true });
  // west perimeter wall: wing-side windows
  addWindow(-16.0, 2.3, -3.2, 1.5, 0.9, MP / 2, { bars: true });
  addWindow(-16.0, 2.3, 3.6, 1.5, 0.9, MP / 2, { bars: true });
  // south perimeter wall: forecourt-side windows
  addWindow(-6.4, 2.35, 15.06, 1.6, 0.9, MP, { bars: true });
  addWindow(6.4, 2.35, 15.06, 1.6, 0.9, MP, { bars: true });

  // ---- signs on walls ----
  // main lobby sign above the hall door (south face of the hall wall, facing the forecourt)
  plane(4.8, 1.2, MT.signMain, 2.8, 2.82, 8.045, 0);
  ib(2.8, 3.43, 8.03, 5.0, 0.07, 0.12, 0, 0, 0, 0x2c363c);
  // staff-only above the north doors (alley face z -8.01, facing -Z)
  plane(1.7, 0.42, MT.signBack, -13.9, 2.68, -8.02, MP);
  plane(1.7, 0.42, MT.signBack, 13.8, 2.68, -8.02, MP);
  plane(1.9, 0.46, MT.signDeliver, 4.2, 2.68, -8.02, MP);
  // boiler room sign on the hall side of the west wing wall, above the door
  plane(1.7, 0.42, MT.signBoiler, -9.86, 2.6, -0.45, MP / 2);
  // exit sign above the east wing door (hall side) + above lobby door
  plane(1.1, 0.3, MT.signExit, 10.16, 2.56, 0.0, -MP / 2);
  plane(1.1, 0.3, MT.signExit, 2.8, 2.5, 7.66, MP);
  // waiting-area sign on the lobby side, left of the entrance
  plane(1.8, 0.44, MT.signWait, -0.9, 2.55, 8.045, 0);
  // big painted sign on the south site wall facing the forecourt
  var sw = plane(9.0, 2.25, MT.signMain, 0, 2.05, 15.04, MP);
  // hall wall mark on the north wall interior + lobby wall mark
  plane(5.6, 1.4, MT.wallMark, -3.2, 2.2, -7.64, 0);
  plane(3.4, 0.85, MT.signWash, 8.2, 2.45, 8.045, 0);

  // ---- east service bay: open roll-up door between east wing and forecourt (x 10.5..16.0, z ~8.0) ----
  // rolled shutter drum + header box above the clear opening (2.84 m clear)
  ib(13.25, 3.12, 8.04, 5.52, 0.34, 0.3, 0, 0, 0, 0x46525a);
  pipe(13.25, 2.94, 7.96, 0.125, 5.36, 0, 0, MP / 2, 0x7d898f);
  ib(13.25, 2.8, 7.9, 5.4, 0.05, 0.05, 0, 0, 0, 0x303a40);
  // guide rails
  ib(10.57, 1.44, 8.02, 0.1, 2.88, 0.14, 0, 0, 0, 0x4a565c);
  ib(15.93, 1.44, 8.02, 0.1, 2.88, 0.14, 0, 0, 0, 0x4a565c);
  ib(10.57, 2.82, 8.02, 0.16, 0.1, 0.2, 0, 0, 0, 0x2f3a40);
  ib(15.93, 2.82, 8.02, 0.16, 0.1, 0.2, 0, 0, 0, 0x2f3a40);
  // hazard stripes at the bay threshold + a hanging bay number plate
  ib(13.25, 0.022, 8.06, 5.4, 0.012, 0.16, 0, 0, 0, 0xc8a234);
  for (i = 0; i < 9; i++) ib(10.9 + i * 0.58, 0.03, 8.06, 0.24, 0.014, 0.16, 0, 0, 0.6, 0x2a3034);
  ib(13.25, 2.62, 8.15, 0.9, 0.34, 0.05, 0, 0, 0, 0x2a343a);
  ib(12.94, 2.86, 8.11, 0.03, 0.2, 0.03, 0, 0, 0, 0x303a40);
  ib(13.56, 2.86, 8.11, 0.03, 0.2, 0.03, 0, 0, 0, 0x303a40);
  plane(0.82, 0.28, MT.signDeliver, 13.25, 2.62, 8.178, 0);
}

function buildCeiling() {
  // ---- ceilings: dropped acoustic tile in the hall, bare concrete soffit in the wings ----
  plane(20.1, 15.4, MT.ceil, 0.15, 3.42, 0, 0, MP / 2);
  plane(5.8, 15.4, MT.ceilWing, -13.1, 3.42, 0, 0, MP / 2);
  plane(5.5, 15.4, MT.ceilWing, 13.25, 3.42, 0, 0, MP / 2);
  // dark missing ceiling panels (recessed void) + one hanging panel
  var holeMat = bas({ color: 0x05080b });
  [[3.2, -2.4, 1.2, 0.6], [-4.4, 3.0, 0.6, 0.6], [7.2, -5.2, 0.6, 1.2], [-1.6, -6.2, 1.2, 0.6], [5.0, 5.2, 0.6, 0.6]].forEach(function (p) {
    var m = new THREE.Mesh(new THREE.PlaneGeometry(p[2], p[3]), holeMat);
    m.rotation.x = MP / 2; m.position.set(p[0], 3.415, p[1]); world.add(m);
  });
  // dangling cable stubs below the holes
  [[3.2, -2.4], [-4.4, 3.0], [7.2, -5.2]].forEach(function (p, i) {
    ib(p[0] + 0.1, 3.22, p[1] + 0.06, 0.025, 0.44 + i * 0.1, 0.025, 0, 0, 0.12, 0x14191d);
    ib(p[0] - 0.14, 3.28, p[1] - 0.04, 0.022, 0.3, 0.022, 0, 0, -0.2, 0x14191d);
  });
  // one panel hanging down on a corner
  var hang = new THREE.Mesh(new THREE.PlaneGeometry(1.2, 0.6), MT.ceil.clone());
  hang.material.map = T.ceil; hang.material.color.set(0x8e9898);
  hang.position.set(0.8, 3.06, 1.0); hang.rotation.set(MP / 2 - 0.62, 0.2, 0.3); world.add(hang);
  // roof slab + fascia + parapet lip
  boxMesh(-16.42, 16.42, 3.42, 3.6, -8.42, 8.42, MT.roof);
  ib(0, 3.68, -8.38, 32.96, 0.2, 0.14, 0, 0, 0, 0x7c8990);
  ib(0, 3.68, 8.38, 32.96, 0.2, 0.14, 0, 0, 0, 0x7c8990);
  ib(-16.38, 3.68, 0, 0.14, 0.2, 16.9, 0, 0, 0, 0x7c8990);
  ib(16.38, 3.68, 0, 0.14, 0.2, 16.9, 0, 0, 0, 0x7c8990);
  // roof exhaust stack + turbine vent (seen from the alley)
  boxMesh(-5.6, -4.8, 3.6, 4.9, -7.0, -6.2, wmat('panel', 0.5, 0.9, 0x8a969c, 0.56, 0.34));
  ib(-5.2, 4.96, -6.6, 1.0, 0.1, 1.0, 0, 0, 0, 0x4a555c);
  cyl(-5.2, 5.0, -6.6, 0.1, 0.12, 0, 0, 0, 0x2f3a40);
  pipe(6.4, 4.1, -5.8, 0.28, 0.8, 0, 0, 0, 0x8a969c);
  cyl(6.4, 4.55, -5.8, 0.42, 0.24, 0, 0, 0, 0x5d6a70);
  pipe(1.2, 4.0, -6.6, 0.18, 0.62, 0, 0, 0, 0x8a969c);
  cyl(1.2, 4.34, -6.6, 0.3, 0.1, 0, 0, 0, 0x6a777e);
  // overhead service pipes along the hall ceiling (west + north side)
  pipe(-9.4, 3.1, 0.0, 0.055, 15.0, 0, MP / 2, 0, 0x5f6c72);
  pipe(-9.15, 3.08, 0.0, 0.045, 15.0, 0, MP / 2, 0, 0x8a5a3c);
  pipe(-3.0, 3.12, -7.2, 0.05, 13.0, 0, 0, MP / 2, 0x5f6c72);
  // ceiling supply duct running west-east + branch + hangers + diffusers
  ib(0.5, 3.08, -6.55, 18.4, 0.42, 0.56, 0, 0, 0, 0x8f9aa0);
  for (var i = 0; i < 7; i++) ib(-8.0 + i * 2.7, 3.08, -6.55, 0.07, 0.46, 0.62, 0, 0, 0, 0x6f7b82);
  ib(6.9, 3.12, -1.9, 0.42, 0.34, 8.9, 0, 0, 0, 0x8f9aa0);
  ib(6.9, 3.12, -6.0, 0.48, 0.38, 0.08, 0, 0, 0, 0x6f7b82);
  [[6.9, 2.94, -4.4], [6.9, 2.94, -1.2], [6.9, 2.94, 2.1], [-4.3, 2.9, -6.55], [1.8, 2.9, -6.55], [7.9, 2.9, -6.55]].forEach(function (p) {
    ib(p[0], p[1], p[2], 0.5, 0.05, 0.5, 0, 0, 0, 0x4b575e);
    ib(p[0], p[1] - 0.03, p[2], 0.36, 0.02, 0.36, 0, 0, 0, 0x1a2126);
  });
  // duct hanger rods
  [[-6.6, -6.55], [-1.2, -6.55], [4.2, -6.55], [8.2, -6.55], [6.9, -3.0], [6.9, 0.6], [6.9, 4.2]].forEach(function (p) {
    ib(p[0], 3.26, p[1], 0.03, 0.32, 0.03, 0, 0, 0, 0x30393f);
  });
}

/* ===== Ashworth Laundromat — obstacle visuals (procedural; 3 GLB instances skipped here) ===== */

var GLB_WASHER_AT = [1.2, 2.5], GLB_TABLE_AT = [0.0, -0.35], GLB_CART_AT = [12.6, 6.35];
var MACH_TINTS = [0xb9c4b2, 0xc8cbb9, 0xa8b8b0, 0xd2cfc0, 0x9fb2ac, 0xc2c8b8];
var CLOTH_TINTS = [0x6a5f58, 0x7c6e60, 0x55606a, 0x8a7a68, 0x4f5b52, 0x8f6a5c, 0x5f6a78];

function discZ(x, y, z, r, len, color) { X.cylD.add(mBox(x, y, z, r, len, r, 0, MP / 2, 0), color); }
function discX(x, y, z, r, len, color) { X.cylD.add(mBox(x, y, z, r, len, r, 0, 0, MP / 2), color); }
function near(x, z, a, b) { return MB(x - a[0]) < 0.02 && MB(z - a[1]) < 0.02; }

/* ---- columns: tiled square pillars with plinth + painted band ---- */
function buildColumns() {
  byKind('column').forEach(function (o, k) {
    var b = bbox(o), mt = wmat('wallTile', 0.32, 1.55, 0xb4c2ba, 0.54, 0.08);
    boxMesh(o.minX, o.maxX, 0.22, 3.42, o.minZ, o.maxZ, mt);
    X.boxD.box(b.x, 0.11, b.z, 0.70, 0.22, 0.70, 0, 0, 0, 0x2b353a);
    X.box.box(b.x, 1.02, b.z, 0.625, 0.12, 0.625, 0, 0, 0, 0x3c6a5c);
    X.box.box(b.x, 3.28, b.z, 0.68, 0.14, 0.68, 0, 0, 0, 0x9aa6a6);
  });
}

/* ---- stacked dryers (toward hall), 2 units tall, front faces fx ---- */
function buildDryerStack(o, fx, idx) {
  var b = bbox(o), cz = b.z, tint = MACH_TINTS[idx % MACH_TINTS.length];
  function fX(off) { return fx > 0 ? o.maxX - off : o.minX + off; }
  X.boxP.box(fX(0.11) - fx * 0.50, 0.54, cz, 1.00, 0.92, 0.84, 0, 0, 0, tint);
  X.boxP.box(fX(0.11) - fx * 0.50, 1.48, cz, 1.00, 0.92, 0.84, 0, 0, 0, tint);
  X.boxP.box(fX(0.06) - fx * 0.54, 1.965, cz, 1.08, 0.07, 0.90, 0, 0, 0, 0xc9cdc2);
  X.boxD.box(fX(0.11) - fx * 0.50, 0.04, cz, 1.00, 0.08, 0.80, 0, 0, 0, 0x15191c);
  [0.56, 1.50].forEach(function (hy, k) {
    discX(fX(0.07), hy, cz, 0.27, 0.05, 0xbcc3c5);
    discX(fX(0.04), hy, cz, 0.175, 0.03, 0x0f1417);
    X.boxD.box(fX(0.036), hy + 0.36, cz, 0.036, 0.09, 0.68, 0, 0, 0, 0x2b3338);
    X.led.box(fX(0.02), hy + 0.36, cz - 0.26, 0.012, 0.03, 0.05, 0, 0, 0, 0x86ffb0);
    X.led.box(fX(0.02), hy + 0.36, cz + 0.22, 0.012, 0.03, 0.05, 0, 0, 0, k ? 0xffb14a : 0xff6a4a);
  });
}

/* ---- steel storage racks with detergent boxes / bottles ---- */
function buildRack(o, idx) {
  var b = bbox(o), alongX = b.w > b.d, x = b.x, z = b.z;
  var long = alongX ? b.w : b.d, short = alongX ? b.d : b.w, frameCol = 0x6f7d84;
  function P(u, y, v, lu, h, lv, col, ry) {
    if (alongX) ib(x + u, y, z + v, lu, h, lv, ry || 0, 0, 0, col);
    else ib(x + v, y, z + u, lv, h, lu, ry || 0, 0, 0, col);
  }
  function PB(u, y, v, lu, h, lv, col) {
    X.boxP.box(alongX ? x + u : x + v, y, alongX ? z + v : z + u, alongX ? lu : lv, h, alongX ? lv : lu, 0, 0, 0, col);
  }
  [-1, 1].forEach(function (su) { [-1, 1].forEach(function (sv) { P(su * (long / 2 - 0.045), b.h / 2, sv * (short / 2 - 0.045), 0.07, b.h, 0.07, frameCol); }); });
  // diagonal back braces
  P(0, b.h * 0.5, -1 * (short / 2 - 0.045), long - 0.1, 0.035, 0.035, frameCol);
  [0.2, 0.78, 1.36, 1.94].forEach(function (yy) { P(0, yy, 0, long - 0.08, 0.035, short - 0.06, 0x8f9aa0); });
  var goods = [0xc9a94a, 0x4a8f9a, 0xd0d3c8, 0x9a5a4a, 0x5a8f5f, 0x7a8fa8, 0xd8c8a0, 0x8a6a4a];
  var lvs = [0.22, 0.80, 1.38, 1.96];
  for (var lv = 0; lv < 4; lv++) {
    var yy = lvs[lv];
    for (var k = 0; k < 4; k++) {
      var u = -long / 2 + 0.32 + k * ((long - 0.64) / 3) + rand(-0.03, 0.03), col = goods[(lv * 3 + k + idx * 2) % 8];
      var md = (lv + k) % 3;
      if (md === 0) PB(u, yy + 0.16, rand(-0.04, 0.04), 0.28, 0.30, short * 0.56, 0xd2d4c6);
      else if (md === 1) P(u, yy + 0.15, rand(-0.05, 0.05), 0.15, 0.30, 0.15, col);
      else { P(u, yy + 0.14, 0, 0.30, 0.28, short * 0.5, col); P(u - 0.06, yy + 0.35, 0, 0.15, 0.14, 0.15, goods[(k + lv + 3) % 8]); }
    }
  }
}

/* ---- boiler (west wing): vertical tank + burner + flue + pipes + gauges ---- */
function buildBoiler(o) {
  var b = bbox(o), x = b.x - 0.1, z = b.z - 0.05;
  X.boxD.box(b.x, 0.11, b.z, b.w - 0.08, 0.22, b.d - 0.08, 0, 0, 0, 0x2a3236);
  var tankMat = wmat('panel', 1.4, 2.2, 0x66727a, 0.5, 0.32);
  var tank = new THREE.Mesh(new THREE.CylinderGeometry(0.60, 0.60, 2.0, 20), tankMat);
  tank.position.set(x, 1.28, z); world.add(tank);
  var cap = new THREE.Mesh(new THREE.CylinderGeometry(0.46, 0.60, 0.24, 20), tankMat);
  cap.position.set(x, 2.40, z); world.add(cap);
  // flue up to ceiling
  pipe(x + 0.1, 3.0, z - 0.1, 0.115, 1.0, 0, 0, 0, 0x4f5b62);
  // burner box on the alley-facing front (-Z)
  X.boxP.box(b.x + 0.15, 0.56, o.maxZ - 0.28, 0.82, 0.86, 0.5, 0, 0, 0, 0x3d474d);
  X.boxD.box(b.x + 0.15, 0.98, o.maxZ - 0.02, 0.56, 0.07, 0.04, 0, 0, 0, 0x1c2327);
  X.led.box(b.x - 0.14, 0.82, o.maxZ - 0.015, 0.05, 0.03, 0.02, 0, 0, 0, 0xff6a3c);
  X.led.box(b.x - 0.05, 0.82, o.maxZ - 0.015, 0.05, 0.03, 0.02, 0, 0, 0, 0x86ffb0);
  // gauges + hazard tag on the tank front
  discZ(x - 0.26, 1.52, z + 0.585, 0.085, 0.03, 0xe8e4d2); discZ(x + 0.1, 1.62, z + 0.59, 0.095, 0.03, 0xe8e4d2);
  X.box.box(x - 0.1, 1.16, z + 0.595, 0.2, 0.16, 0.02, 0, 0, 0, 0xd8b02c);
  // header pipes along the wing's north wall + valve wheel
  pipe(x - 0.15, 2.72, -7.42, 0.075, 2.0, 0, 0, MP / 2, 0x8a5a3c);
  pipe(b.x - 0.95, 2.2, -7.42, 0.075, 1.1, 0, 0, 0, 0x8a5a3c);
  discZ(x - 0.15, 2.42, -7.34, 0.16, 0.035, 0xb84a32);
  pipe(x - 0.5, 1.75, -7.5, 0.05, 2.0, 0, 0, MP / 2, 0x56636a);
}

/* ---- electrical cabinet (front faces -X into the wing) ---- */
function buildElecCab(o) {
  var b = bbox(o), x = b.x + 0.02, z = b.z;
  X.boxD.box(x, 0.03, z, b.w - 0.1, 0.06, b.d - 0.1, 0, 0, 0, 0x14191c);
  X.boxP.box(x, 1.11, z, b.w - 0.04, 2.1, b.d - 0.04, 0, 0, 0, 0x78857e);
  X.boxD.box(o.minX + 0.01, 1.11, z, 0.03, 1.96, 0.03, 0, 0, 0, 0x2b3338);
  X.boxD.box(o.minX + 0.012, 1.11, z - 0.26, 0.028, 1.86, 0.028, 0, 0, 0, 0x2b3338);
  X.boxD.box(o.minX + 0.012, 1.11, z + 0.26, 0.028, 1.86, 0.028, 0, 0, 0, 0x2b3338);
  X.boxM.box(o.minX + 0.0, 1.12, z - 0.07, 0.03, 0.28, 0.05, 0, 0, 0, 0xb8c0c2);
  X.boxM.box(o.minX + 0.0, 1.12, z + 0.07, 0.03, 0.28, 0.05, 0, 0, 0, 0xb8c0c2);
  for (var i = 0; i < 4; i++) X.boxD.box(o.minX + 0.008, 0.38 + i * 0.06, z, 0.02, 0.025, 0.62, 0, 0, 0, 0x171d21);
  X.box.box(o.minX - 0.006, 1.78, z - 0.28, 0.02, 0.22, 0.18, 0, 0, 0, 0xd8b02c);
  // conduits up to the ceiling
  [[-0.24, 0.05], [0.0, 0.04], [0.24, 0.045]].forEach(function (p) {
    pipe(x - 0.18, 2.86, z + p[0], p[1], 1.2, 0, 0, 0, 0x5f6b72);
  });
  X.led.box(o.minX - 0.008, 2.0, z + 0.3, 0.02, 0.04, 0.06, 0, 0, 0, 0xff5a40);
}

/* ---- equipment cabinet (olive; front faces -X) ---- */
function buildEquipCab(o) {
  var b = bbox(o), x = b.x + 0.02, z = b.z;
  X.boxD.box(x, 0.03, z, b.w - 0.1, 0.06, b.d - 0.1, 0, 0, 0, 0x14191c);
  X.boxP.box(x, 1.22, z, b.w - 0.04, 2.28, b.d - 0.04, 0, 0, 0, 0x7e8468);
  X.boxP.box(x, 2.38, z, b.w - 0.02, 0.05, b.d - 0.02, 0, 0, 0, 0x8f9578);
  X.boxD.box(o.minX + 0.01, 1.22, z, 0.03, 2.1, 0.03, 0, 0, 0, 0x2b3028);
  X.boxM.box(o.minX - 0.005, 1.24, z - 0.2, 0.03, 0.3, 0.04, 0, 0, 0, 0xb8c0c2);
  X.boxD.box(o.minX + 0.008, 0.42, z, 0.02, 0.03, 0.7, 0, 0, 0, 0x1c211c);
  X.boxD.box(o.minX + 0.008, 0.52, z, 0.02, 0.03, 0.7, 0, 0, 0, 0x1c211c);
  X.boxD.box(o.minX + 0.008, 0.62, z, 0.02, 0.03, 0.7, 0, 0, 0, 0x1c211c);
  X.boxD.box(o.minX + 0.01, 1.9, z + 0.18, 0.025, 0.3, 0.26, 0, 0, 0, 0x1a201c);
  X.led.box(o.minX - 0.004, 1.9, z + 0.18, 0.012, 0.06, 0.14, 0, 0, 0, 0x7de0a0);
  [[-0.26, 0.06], [0.26, 0.06]].forEach(function (p) { pipe(x - 0.2, 2.92, z + p[0], p[1], 1.1, 0, 0, 0, 0x6a5a4a); });
}

/* ---- dumpsters in the north alley (front faces -Z, back to wall) ---- */
function buildDumpster(o, idx) {
  var b = bbox(o), x = b.x, z = b.z, body = idx ? 0x2f4741 : 0x34483a, lid = idx ? 0x263a35 : 0x2a3b30;
  var i;
  // casters + skirt
  [[-1, -1], [1, -1], [-1, 1], [1, 1]].forEach(function (s) {
    discZ(x + s[0] * (b.w / 2 - 0.24), 0.09, z + s[1] * (b.d / 2 - 0.2), 0.09, 0.07, 0x14181b);
  });
  X.boxP.box(x, 0.34, z, b.w - 0.1, 0.34, b.d - 0.14, 0, 0, 0, 0x2b3b34);
  X.boxP.box(x, 1.28, z + 0.02, b.w - 0.05, 1.5, b.d - 0.1, 0, 0, 0, body);
  // vertical ribs on the front face
  for (i = -2; i <= 2; i++) X.boxD.box(x + i * 0.42, 1.3, o.minZ + 0.03, 0.07, 1.36, 0.05, 0, 0, 0, lid);
  // side lifting sleeves
  [-1, 1].forEach(function (s) { X.boxD.box(x + s * (b.w / 2 - 0.02), 1.5, z, 0.05, 0.14, 0.5, 0, 0, 0, 0x1c2320); });
  // lid slightly ajar + hinge bar
  var lidM = mBox(x, 2.09, z - 0.02, b.w - 0.02, 0.07, b.d - 0.06, 0, 0.07, 0, lid);
  X.boxP.add(lidM, lid);
  X.boxD.box(x, 1.99, z + b.d / 2 - 0.1, b.w - 0.16, 0.08, 0.1, 0, 0, 0, 0x151b1a);
  // trash bags peeking over the rim
  X.boxS.box(x - 0.55, 2.16, z + 0.05, 0.56, 0.2, 0.5, 0.2, 0, 0.1, 0x1d2327);
  X.boxS.box(x + 0.42, 2.18, z - 0.08, 0.5, 0.2, 0.46, -0.3, 0, -0.08, 0x232a2f);
  X.boxS.box(x + 0.1, 2.22, z + 0.22, 0.36, 0.16, 0.34, 0.5, 0, 0.2, 0x181e22);
  // faded label
  X.boxD.box(x - 0.62, 1.72, o.minZ + 0.012, 0.42, 0.24, 0.02, 0, 0, 0, 0xc9b462);
  // bags piled at the end
  X.boxS.box(o.maxX + 0.14, 0.22, z + 0.2, 0.42, 0.44, 0.46, 0.28, 0, 0.05, 0x1e2428);
}

/* ---- washer banks (procedural; GLB instance skipped) ---- */
function buildWasherProc(o, fz, tIdx) {
  var b = bbox(o), cx = b.x, cz = b.z;
  function fZ(off) { return fz > 0 ? o.maxZ - off : o.minZ + off; }
  X.boxP.box(cx, 0.88, cz, 2.4, 0.04, 1.0, 0, 0, 0, 0xcfd3c8);
  var xs = [cx - 0.81, cx, cx + 0.81];
  for (var k = 0; k < 3; k++) {
    var tint = MACH_TINTS[(tIdx + k) % MACH_TINTS.length];
    X.boxP.box(xs[k], 0.46, fZ(0.06) - fz * 0.45, 0.78, 0.80, 0.90, 0, 0, 0, tint);
    discZ(xs[k], 0.40, fZ(0.035), 0.24, 0.05, 0xbcc3c5);
    discZ(xs[k], 0.40, fZ(0.014), 0.155, 0.028, 0x0f1417);
    X.boxD.box(xs[k] + 0.25, 0.42, fZ(0.03), 0.05, 0.12, 0.06, 0, 0, 0, 0xb8c0c2);
    X.boxD.box(xs[k], 0.77, fZ(0.03), 0.70, 0.14, 0.04, 0, 0, 0, 0x2b3338);
    X.boxD.box(xs[k] - 0.15, 0.77, fZ(0.018), 0.20, 0.07, 0.025, 0, 0, 0, 0x8f989c);
    X.boxD.box(xs[k] + 0.24, 0.77, fZ(0.012), 0.055, 0.055, 0.03, 0, 0, 0, 0xc6ccce);
    X.boxD.box(xs[k] + 0.07, 0.77, fZ(0.008), 0.11, 0.055, 0.016, 0, 0, 0, 0x10151a);
    X.led.box(xs[k] - 0.28, 0.795, fZ(0.006), 0.032, 0.022, 0.012, 0, 0, 0, k % 2 ? 0x86ffb0 : 0xffb14a);
    X.led.box(xs[k] + 0.14, 0.795, fZ(0.006), 0.026, 0.018, 0.012, 0, 0, 0, 0x86ffb0);
    [0.31, -0.31].forEach(function (dx) {
      X.boxD.box(xs[k] + dx, 0.03, fZ(0.12), 0.10, 0.06, 0.10, 0, 0, 0, 0x14181b);
      X.boxD.box(xs[k] + dx, 0.03, fZ(0.90), 0.10, 0.06, 0.10, 0, 0, 0, 0x14181b);
    });
  }
}

/* ---- folding tables (procedural) ---- */
function buildTableProc(o, fz, tIdx) {
  var b = bbox(o), cx = b.x, cz = b.z, tint = 0xcdd2c6;
  function fZ(off) { return fz > 0 ? o.maxZ - off : o.minZ + off; }
  X.boxP.box(cx, 0.88, cz, 1.8, 0.04, 0.7, 0, 0, 0, tint);
  [[-0.83, -1], [0.83, -1], [-0.83, 1], [0.83, 1]].forEach(function (p) {
    var pz = p[1] > 0 ? o.maxZ - 0.05 : o.minZ + 0.05;
    X.boxD.box(cx + p[0], 0.45, pz, 0.06, 0.82, 0.06, 0, 0, 0, 0x2f3a40);
    X.boxD.box(cx + p[0], 0.02, pz, 0.09, 0.04, 0.09, 0, 0, 0, 0x14181b);
  });
  X.box.box(cx, 0.81, fZ(0.05), 1.68, 0.10, 0.03, 0, 0, 0, 0xb9c0bc);
  X.box.box(cx, 0.81, fZ(0.65), 1.68, 0.10, 0.03, 0, 0, 0, 0xb9c0bc);
  X.box.box(cx, 0.315, cz, 1.70, 0.035, 0.58, 0, 0, 0, 0xa9b2ae);
  // laundry baskets on the lower shelf
  X.boxS.box(cx - 0.44, 0.435, cz, 0.62, 0.20, 0.44, 0.03, 0, 0, 0xa8b3bd);
  X.boxS.box(cx + 0.42, 0.405, cz + 0.02, 0.50, 0.15, 0.36, -0.04, 0, 0, 0xb8a98f);
  // towel rail + label plate on the front
  X.cyl.add(mBox(cx - 0.3, 0.69, fZ(0.03), 0.012, 0.9, 0.012, 0, 0, MP / 2), 0xb9c0c2);
  X.boxD.box(cx - 0.62, 0.69, fZ(0.025), 0.05, 0.03, 0.03, 0, 0, 0, 0x2f3a40);
  X.boxD.box(cx + 0.02, 0.69, fZ(0.025), 0.05, 0.03, 0.03, 0, 0, 0, 0x2f3a40);
  X.boxD.box(cx + 0.55, 0.795, fZ(0.02), 0.30, 0.07, 0.016, 0, 0, 0, 0xc9b462);
}

/* ---- laundry cart (procedural, hall instance) ---- */
function buildCartProc(o) {
  var b = bbox(o), x = b.x, z = b.z;
  X.box.box(x, 0.135, z, 1.04, 0.03, 0.62, 0, 0, 0, 0x5d706a);
  [[-0.52, -0.31], [0.52, -0.31], [-0.52, 0.31], [0.52, 0.31]].forEach(function (p) {
    X.cylS.add(mBox(x + p[0], 0.54, z + p[1], 0.02, 0.84, 0.02, 0, 0, 0), 0x5d706a);
    X.cylS.add(mBox(x + p[0] * 0.85, 0.045, z + p[1] * 0.78, 0.045, 0.05, 0.045, 0, 0, 0), 0x14181b);
    X.boxD.box(x + p[0] * 0.85, 0.10, z + p[1] * 0.78, 0.07, 0.09, 0.045, 0, 0, 0, 0x1e2428);
  });
  X.cylS.add(mBox(x, 0.96, z - 0.33, 0.02, 1.04, 0.02, 0, 0, MP / 2), 0x5d706a);
  X.cylS.add(mBox(x, 0.96, z + 0.33, 0.02, 1.04, 0.02, 0, 0, MP / 2), 0x5d706a);
  X.cylS.add(mBox(x - 0.52, 0.96, z, 0.02, 0.66, 0.02, 0, MP / 2, 0), 0x5d706a);
  X.cylS.add(mBox(x + 0.52, 0.96, z, 0.02, 0.66, 0.02, 0, MP / 2, 0), 0x5d706a);
  X.cylS.add(mBox(x + 0.58, 0.98, z, 0.02, 0.66, 0.02, 0, MP / 2, 0), 0x4f625c);
  X.cylS.add(mBox(x + 0.545, 0.968, z - 0.33, 0.018, 0.08, 0.018, 0, 0, MP / 2), 0x5d706a);
  X.cylS.add(mBox(x + 0.545, 0.968, z + 0.33, 0.018, 0.08, 0.018, 0, 0, MP / 2), 0x5d706a);
  X.cylS.add(mBox(x - 0.58, 0.70, z, 0.02, 0.66, 0.02, 0, MP / 2, 0), 0x4f625c);
  X.cylS.add(mBox(x - 0.545, 0.70, z - 0.33, 0.018, 0.07, 0.018, 0, 0, MP / 2), 0x5d706a);
  X.cylS.add(mBox(x - 0.545, 0.70, z + 0.33, 0.018, 0.07, 0.018, 0, 0, MP / 2), 0x5d706a);
  X.boxS.box(x, 0.525, z, 1.0, 0.75, 0.6, 0, 0, 0, 0x7d8a99);
  X.boxS.box(x + 0.02, 0.895, z, 0.82, 0.08, 0.42, 0, 0, 0, 0x9aa5b2);
}

/* ---- cleaning cart (lobby) ---- */
function buildCleaningCart(o) {
  var b = bbox(o), x = b.x, z = b.z;
  X.box.box(x, 0.26, z, 1.08, 0.06, 0.62, 0, 0, 0, 0x39444b);
  [[-0.46, -0.25], [0.46, -0.25], [-0.46, 0.25], [0.46, 0.25]].forEach(function (p) {
    discZ(x + p[0], 0.05, z + p[1], 0.05, 0.05, 0x14181b);
    X.boxD.box(x + p[0], 0.11, z + p[1], 0.07, 0.1, 0.05, 0, 0, 0, 0x1e2428);
  });
  // push frame
  X.cylS.add(mBox(x - 0.5, 0.62, z - 0.26, 0.02, 0.74, 0.02, 0, 0, 0), 0x586a72);
  X.cylS.add(mBox(x - 0.5, 0.62, z + 0.26, 0.02, 0.74, 0.02, 0, 0, 0), 0x586a72);
  X.cylS.add(mBox(x - 0.5, 0.98, z, 0.02, 0.6, 0.02, 0, MP / 2, 0), 0x586a72);
  // yellow mop bucket + wringer
  X.boxP.box(x + 0.26, 0.5, z - 0.06, 0.46, 0.42, 0.42, 0, 0, 0, 0xd4ac2c);
  X.boxD.box(x + 0.26, 0.67, z - 0.06, 0.36, 0.05, 0.32, 0, 0, 0, 0x1a1f22);
  X.boxP.box(x + 0.3, 0.78, z - 0.16, 0.18, 0.16, 0.2, 0, 0, 0, 0xbf9a24);
  // mop leaning in the bucket
  X.cylS.add(mBox(x + 0.22, 0.78, z + 0.12, 0.018, 1.25, 0.018, 0, 0, 0.2), 0xb59a78);
  X.boxS.box(x + 0.34, 0.42, z + 0.12, 0.26, 0.14, 0.2, 0.3, 0.1, 0.2, 0xb4ae9e);
  // black trash bag + spray bottle
  X.boxS.box(x - 0.24, 0.56, z + 0.02, 0.42, 0.54, 0.44, 0, 0, 0.04, 0x22282d);
  X.boxD.box(x - 0.1, 0.4, z - 0.24, 0.1, 0.2, 0.1, 0, 0, 0, 0x2f6a7a);
  X.boxD.box(x - 0.1, 0.53, z - 0.24, 0.04, 0.07, 0.04, 0, 0, 0, 0x1a2024);
}

/* ---- rag piles (piled cloths to h) ---- */
function buildRagPile(o, k) {
  var b = bbox(o), x = b.x, z = b.z, i, j;
  var layers = MF((b.h - 0.16) / 0.2);
  for (i = 0; i < layers; i++) {
    var yy = 0.12 + i * 0.2, n = 2 + (i % 2);
    for (j = 0; j < n; j++) {
      var w = b.w * rand(0.44, 0.68), d = b.d * rand(0.42, 0.62);
      X.boxS.box(x + rand(-0.5, 0.5) * (b.w - w), yy, z + rand(-0.5, 0.5) * (b.d - d), w, rand(0.16, 0.22), d,
        rand(-0.55, 0.55), rand(-0.14, 0.14), rand(-0.1, 0.1), CLOTH_TINTS[(i * 3 + j + k * 2) % 7]);
    }
  }
  X.boxS.box(x, b.h - 0.06, z, b.w * 0.64, 0.12, b.d * 0.54, rand(-0.3, 0.3), 0.07, 0.06, CLOTH_TINTS[(k + 3) % 7]);
  X.boxS.box(x + b.w * 0.2, b.h - 0.13, z - b.d * 0.16, b.w * 0.32, 0.12, b.d * 0.3, 0.4, -0.12, 0.1, CLOTH_TINTS[(k + 5) % 7]);
}

/* ---- carton pile (wet flattened boxes + cartons to h) ---- */
function buildCartonPile(o, k) {
  var b = bbox(o), x = b.x, z = b.z;
  var tints = [0x8a7a62, 0x9a886c, 0x6f614e, 0x7d6c54, 0xa39174];
  X.boxC.box(x, 0.16, z, b.w - 0.08, 0.32, b.d - 0.08, 0.04, 0, 0.02, tints[k % 5]);
  X.boxC.box(x - 0.1, 0.44, z + 0.04, b.w * 0.72, 0.28, b.d * 0.74, -0.06, 0, -0.04, tints[(k + 2) % 5]);
  X.boxC.box(x + 0.14, 0.62, z - 0.1, b.w * 0.52, 0.36, b.d * 0.56, 0.1, 0, 0.08, tints[(k + 3) % 5]);
  X.boxC.box(x - 0.08, 0.86, z + 0.08, b.w * 0.58, 0.28, b.d * 0.52, -0.12, 0, 0.1, tints[(k + 1) % 5]);
  X.boxC.box(x + 0.06, 1.05, z - 0.04, b.w * 0.34, 0.1, b.d * 0.34, 0.3, 0.05, 0.05, tints[(k + 4) % 5]);
  X.boxC.box(x - 0.3, 0.02, z + b.d * 0.3, 0.6, 0.03, 0.46, 0.5, 0, 0, 0xb09a7c);
}

/* ---- pallet stacks ---- */
function pallet(x, y0, z, w, d, ry, col) {
  var i;
  for (i = 0; i < 3; i++) X.boxW.box(x + (i - 1) * (w * 0.42), y0 + 0.015, z, w, 0.03, d * 0.14, ry, 0, 0, col);
  for (i = 0; i < 3; i++) X.boxW.box(x + (i - 1) * (w * 0.42), y0 + 0.065, z, w * 0.12, 0.07, d, ry, 0, 0, col);
  for (i = 0; i < 5; i++) X.boxW.box(x, y0 + 0.115, z + (i - 2) * (d * 0.2), w, 0.02, d * 0.13, ry, 0, 0, col);
}
function buildPalletStack(o, k) {
  var b = bbox(o), x = b.x, z = b.z, w = b.w - 0.06, d = b.d - 0.06, i;
  var woods = [0xa98d64, 0x9a7f58, 0xb2956c, 0x8f7550];
  var layers = 5;
  for (i = 0; i < layers; i++) pallet(x + rand(-0.04, 0.04), i * 0.13, z + rand(-0.04, 0.04), w, d, rand(-0.09, 0.09), woods[i % 4]);
  // top: flattened cartons + a rolled tarp to reach 1.0
  X.boxC.box(x - 0.08, 0.69, z + 0.04, w * 0.74, 0.05, d * 0.78, 0.14, 0, 0, 0x9a886c);
  X.boxC.box(x + 0.1, 0.76, z - 0.05, w * 0.66, 0.05, d * 0.7, -0.2, 0, 0, 0x8a7a62);
  X.boxS.box(x - 0.02, 0.86, z + 0.02, w * 0.62, 0.16, d * 0.5, 0.2, 0, 0.04, 0x4f5a62);
  X.boxC.box(x + 0.06, 0.94, z - 0.02, w * 0.36, 0.1, d * 0.34, -0.1, 0, 0, 0xb09a7c);
}

/* ---- wrecked laundry cart (tipped, spilling) ---- */
function buildCartWreck(o, k) {
  var b = bbox(o), x = b.x, z = b.z;
  // tipped tubular frame (leaning)
  X.boxM.box(x - 0.1, 0.38, z, b.w * 0.86, 0.05, 0.05, 0, 0, 0.72, 0x5d706a);
  X.boxM.box(x + 0.1, 0.36, z - 0.22, b.w * 0.8, 0.05, 0.05, 0, 0.2, 0.66, 0x5d706a);
  X.boxM.box(x + 0.14, 0.52, z + 0.22, b.w * 0.74, 0.05, 0.05, 0, -0.2, 0.62, 0x4f625c);
  X.boxM.box(x + 0.3, 0.74, z - 0.22, b.w * 0.52, 0.045, 0.045, 0, 0.16, 0.48, 0x5d706a);
  X.cylS.add(mBox(x + 0.44, 0.16, z + 0.24, 0.045, 0.05, 0.045, 0, 0, 0), 0x14181b);
  discZ(x - 0.5, 0.045, z + 0.26, 0.045, 0.05, 0x14181b);
  // collapsed linen bag + spilled cloths to h ~1.1
  X.boxS.box(x - 0.08, 0.44, z + 0.02, b.w * 0.72, 0.7, b.d * 0.86, 0.22, 0, 0.1, 0x7d8a99);
  X.boxS.box(x + 0.16, 0.94, z - 0.04, 0.52, 0.2, 0.42, -0.2, 0.1, 0.16, 0x9aa5b2);
  X.boxS.box(x - 0.28, 0.72, z + 0.2, 0.44, 0.24, 0.4, 0.4, 0.14, 0.2, CLOTH_TINTS[(k + 4) % 7]);
  X.boxS.box(x + 0.2, 0.16, z - 0.3, 0.5, 0.18, 0.36, 0.6, 0, 0, CLOTH_TINTS[(k + 1) % 7]);
  X.boxS.box(x - 0.34, 0.14, z - 0.24, 0.46, 0.16, 0.4, -0.3, 0, 0, CLOTH_TINTS[(k + 2) % 7]);
}

/* ---- low obstacles ---- */
function buildLowProps() {
  byKind('drain-grate').forEach(function (o) {
    var b = bbox(o), i;
    boxMesh(o.minX, o.maxX, 0.0, 0.12, o.minZ + 0.01, o.maxZ - 0.01, wmat('panel', 1.6, 0.2, 0x4a555c, 0.5, 0.4));
    ib(b.x, 0.1, b.z, b.w - 0.06, 0.02, b.d - 0.08, 0, 0, 0, 0x06090c);
    ib(b.x, 0.135, o.minZ + 0.045, b.w, 0.03, 0.05, 0, 0, 0, 0x3a444a);
    ib(b.x, 0.135, o.maxZ - 0.045, b.w, 0.03, 0.05, 0, 0, 0, 0x3a444a);
    for (i = 0; i < 12; i++) {
      var gx = o.minX + 0.12 + i * ((b.w - 0.24) / 11);
      ib(gx, 0.133, b.z, 0.085, 0.035, b.d - 0.12, 0, 0, 0, 0x6f7b82);
    }
  });
  byKind('low-step').forEach(function (o) {
    boxMesh(o.minX, o.maxX, 0, 0.25, o.minZ, o.maxZ, wmat('tile', 1.05, 0.2, 0x99a6aa, 0.55, 0.1));
    ib((o.minX + o.maxX) / 2, 0.15, o.minZ + 0.025, o.maxX - o.minX, 0.05, 0.05, 0, 0, 0, 0xd9b23a);
    ib((o.minX + o.maxX) / 2, 0.128, o.minZ + 0.06, o.maxX - o.minX, 0.04, 0.05, 0, 0, 0, 0x1c2226);
    // stack of old newspapers on top (inside footprint)
    X.boxS.box(o.minX + 0.42, 0.30, o.minZ + 0.28, 0.5, 0.1, 0.34, 0.12, 0, 0.02, 0xb9b2a0);
    X.boxS.box(o.minX + 0.46, 0.38, o.minZ + 0.3, 0.48, 0.06, 0.3, -0.08, 0, 0.04, 0xc4bda8);
  });
}

function buildObstacleProps() {
  buildColumns();
  // stacked dryers: west pair faces +X, east pair faces -X
  byKind('dryer-stack').forEach(function (o, k) { buildDryerStack(o, o.maxX > 0 ? -1 : 1, k + 1); });
  byKind('storage-rack').forEach(function (o, k) { buildRack(o, k); });
  byKind('boiler').forEach(function (o) { buildBoiler(o); });
  byKind('electrical-cabinet').forEach(function (o) { buildElecCab(o); });
  byKind('equipment-cabinet').forEach(function (o) { buildEquipCab(o); });
  byKind('dumpster').forEach(function (o, k) { buildDumpster(o, k); });
  // washer banks: south row faces +Z, north row faces -Z, wall unit faces -Z; one GLB instance at (1.2, 2.5)
  byKind('washer-bank').forEach(function (o, k) {
    var b = bbox(o);
    if (near(b.x, b.z, GLB_WASHER_AT)) return;
    var fz = b.z < 0 ? 1 : -1;
    buildWasherProc(o, fz, k * 2);
  });
  byKind('folding-table').forEach(function (o, k) {
    var b = bbox(o);
    if (near(b.x, b.z, GLB_TABLE_AT)) return;
    buildTableProc(o, 1, k);
  });
  byKind('laundry-cart').forEach(function (o) {
    var b = bbox(o);
    if (near(b.x, b.z, GLB_CART_AT)) return;
    buildCartProc(o);
  });
  byKind('cleaning-cart').forEach(function (o) { buildCleaningCart(o); });
  byKind('rag-pile').forEach(function (o, k) { buildRagPile(o, k); });
  byKind('carton-pile').forEach(function (o, k) { buildCartonPile(o, k); });
  byKind('pallet-stack').forEach(function (o, k) { buildPalletStack(o, k); });
  byKind('cart-wreck').forEach(function (o, k) { buildCartWreck(o, k); });
  buildLowProps();
}

/* ===== Ashworth Laundromat — lobby furniture, clutter, Sculta GLB props ===== */

function wetSign(x, z, ry) {
  ry = ry || 0;
  var c = MC(ry), s = MS(ry);
  X.box.box(x - s * 0.11, 0.3, z + c * 0.11, 0.32, 0.6, 0.025, ry, 0.3, 0, 0xe0b62c);
  X.box.box(x + s * 0.11, 0.3, z - c * 0.11, 0.32, 0.6, 0.025, ry, -0.3, 0, 0xd4aa24);
  X.boxD.box(x, 0.52, z, 0.24, 0.07, 0.14, ry, 0, 0, 0x1c2226);
}

function buildLobby() {
  var i;
  // ---- waiting benches along the south wall + west wall ----
  function bench(x, z, alongX, back) {
    var w = 1.9, d = 0.48, W = 0xa98f68, S = 0x3c464c;
    if (alongX) {
      [-1, 1].forEach(function (s) {
        X.boxD.box(x + s * (w / 2 - 0.12), 0.23, z, 0.07, 0.46, d - 0.08, 0, 0, 0, S);
        X.boxD.box(x + s * (w / 2 - 0.12), 0.72, z + back * (d / 2 - 0.05), 0.05, 0.54, 0.05, 0, 0, 0, S);
        X.boxD.box(x + s * (w / 2 - 0.01), 0.62, z, 0.06, 0.05, d, 0, 0, 0, S);
      });
      for (i = 0; i < 3; i++) X.boxW.box(x, 0.47, z - back * (0.14 - i * 0.14), w, 0.035, 0.115, 0, 0, 0, W);
      X.boxW.box(x, 0.73, z + back * (d / 2 - 0.02), w, 0.11, 0.03, 0, back * -0.16, 0, W);
      X.boxW.box(x, 0.91, z + back * (d / 2 + 0.055), w, 0.11, 0.03, 0, back * -0.16, 0, W);
    } else {
      [-1, 1].forEach(function (s) {
        X.boxD.box(x, 0.23, z + s * (w / 2 - 0.12), d - 0.08, 0.46, 0.07, 0, 0, 0, S);
        X.boxD.box(x + back * (d / 2 - 0.05), 0.72, z + s * (w / 2 - 0.12), 0.05, 0.54, 0.05, 0, 0, 0, S);
        X.boxD.box(x, 0.62, z + s * (w / 2 - 0.01), d, 0.05, 0.06, 0, 0, 0, S);
      });
      for (i = 0; i < 3; i++) X.boxW.box(x - back * (0.14 - i * 0.14), 0.47, z, 0.115, 0.035, w, 0, 0, 0, W);
      X.boxW.box(x + back * (d / 2 - 0.02), 0.73, z, 0.03, 0.11, w, 0, back * -0.16, 0, W);
      X.boxW.box(x + back * (d / 2 + 0.055), 0.91, z, 0.03, 0.11, w, 0, back * -0.16, 0, W);
    }
  }
  bench(-6.3, 14.56, true, 1);
  bench(-3.8, 14.56, true, 1);
  bench(6.9, 14.56, true, 1);
  bench(-15.6, 11.3, false, -1);
  bench(-15.6, 13.6, false, -1);

  // ---- vending machines against the south wall (emissive fronts) ----
  function vending(x, z, body) {
    var w = 0.94, h = 1.92, d = 0.72;
    X.boxP.box(x, h / 2 + 0.05, z, w, h, d, 0, 0, 0, body);
    X.boxD.box(x, 0.025, z, w - 0.1, 0.05, d - 0.1, 0, 0, 0, 0x0e1215);
    X.boxD.box(x, h + 0.07, z, w + 0.02, 0.05, d + 0.02, 0, 0, 0, 0x2a3338);
    X.boxD.box(x - w / 2 - 0.004, 1.0, z, 0.025, h - 0.12, d - 0.1, 0, 0, 0, 0x1a2227);
    X.boxD.box(x + w / 2 + 0.004, 1.0, z, 0.025, h - 0.12, d - 0.1, 0, 0, 0, 0x1a2227);
    plane(w - 0.12, h - 0.22, MT.vending, x, 1.07, z - d / 2 - 0.006, MP);
  }
  vending(-1.66, 14.6, 0x2a3a44);
  vending(-0.66, 14.6, 0x3a3038);

  // ---- change machine ----
  X.boxP.box(3.15, 0.93, 14.62, 0.86, 1.72, 0.62, 0, 0, 0, 0x4f523d);
  X.boxD.box(3.15, 0.04, 14.62, 0.8, 0.06, 0.56, 0, 0, 0, 0x0e1215);
  X.boxD.box(3.15, 1.82, 14.62, 0.9, 0.05, 0.66, 0, 0, 0, 0x2a3028);
  plane(0.72, 0.3, MT.signChange, 3.15, 1.52, 14.3, MP);
  X.boxD.box(3.15, 1.2, 14.3, 0.44, 0.24, 0.04, 0, 0, 0, 0x12171a);
  X.led.box(3.03, 1.22, 14.275, 0.2, 0.07, 0.015, 0, 0, 0, 0x6fe0a8);
  X.boxM.box(3.35, 1.22, 14.275, 0.12, 0.05, 0.02, 0, 0, 0, 0x8f989c);
  X.boxD.box(3.15, 0.86, 14.3, 0.36, 0.1, 0.05, 0, 0, 0, 0x0b0f12);
  X.boxM.box(3.15, 0.86, 14.28, 0.3, 0.03, 0.02, 0, 0, 0, 0x5a6266);

  // ---- bulletin board on the south wall ----
  X.boxD.box(5.6, 1.62, 14.99, 1.74, 1.22, 0.07, 0, 0, 0, 0x3a3026);
  plane(1.56, 1.04, MT.poster, 5.6, 1.62, 14.95, MP);

  // ---- trash bin, wet floor signs, floor ashtray ----
  X.cylD.add(mBox(4.35, 0.36, 14.45, 0.22, 0.72, 0.22), 0x3a454b);
  X.cylD.add(mBox(4.35, 0.71, 14.45, 0.24, 0.04, 0.24), 0x232b30);
  discZ(4.35, 0.735, 14.45, 0.17, 0.02, 0x07090b);
  wetSign(1.15, 9.7, 0.3);
  wetSign(8.7, 2.55, 0.6);
  // stacked newspapers / free flyers rack? small box beside the bench
  X.boxW.box(-2.1, 0.2, 14.68, 0.42, 0.4, 0.36, 0.1, 0, 0, 0x6f5d42);
  X.boxS.box(-2.1, 0.44, 14.66, 0.4, 0.06, 0.3, 0.1, 0, 0, 0xc4bda8);
}

function buildClutter() {
  var i;
  // ---- hall: taped "out of order" notes on machines + trash bin ----
  plane(0.26, 0.2, MT.paper, -0.78, 0.6, 2.052, MP);
  plane(0.26, 0.2, MT.paper, -1.48, 0.62, 6.752, MP);
  plane(0.26, 0.2, MT.paper, 1.52, 0.62, -2.252, 0);
  X.cylD.add(mBox(9.7, 0.34, 6.95, 0.2, 0.68, 0.2), 0x3a454b);
  discZ(9.7, 0.69, 6.95, 0.16, 0.02, 0x07090b);
  // detergent boxes left on a folding table lower shelf edge (inside footprint) + on the low step
  X.boxP.box(-9.0 + 0.3, 0.43, 3.55, 0.26, 0.2, 0.2, 0.2, 0, 0, 0xd8c25a);
  X.boxP.box(-9.0 - 0.36, 0.41, 3.52, 0.24, 0.16, 0.26, -0.1, 0, 0, 0x4a9ab0);

  // ---- east wing: wall shelf with towels + detergent, glass shards, bucket ----
  X.boxD.box(15.86, 1.72, 4.1, 0.28, 0.04, 4.4, 0, 0, 0, 0x6a767c);
  X.boxD.box(15.86, 2.16, 4.1, 0.28, 0.04, 4.4, 0, 0, 0, 0x6a767c);
  [[2.4, 1.72], [4.0, 0.0], [5.6, 0.0], [2.4, 2.16], [5.4, 2.16]].forEach(function (b) {
    X.boxD.box(15.9, b[1] - 0.1, b[0], 0.04, 0.2, 0.045, 0, 0, 0, 0x39444b);
  });
  var tow = [0xb9c6cc, 0xc9c2b0, 0xa8b8b0, 0xd0c8b8, 0x9fb0bd, 0xbfb6a4];
  for (i = 0; i < 6; i++) {
    var tz = 2.2 + i * 0.56;
    X.boxS.box(15.86, 1.84, tz, 0.24, 0.2, 0.44, rand(-0.06, 0.06), 0, 0, tow[i % 6]);
    if (i % 2 === 0) X.boxS.box(15.86, 2.25, tz, 0.22, 0.14, 0.34, rand(-0.08, 0.08), 0, 0, tow[(i + 2) % 6]);
    else X.boxP.box(15.88, 2.27, tz, 0.14, 0.18, 0.24, rand(-0.2, 0.2), 0, 0, [0x4a8f9a, 0xd0d3c8, 0xc9a94a][i % 3]);
  }
  // broken glass shards under the windows (east wing side)
  for (i = 0; i < 10; i++) {
    var sx = 10.62 + rand(0, 0.5), sz = 4.3 + rand(0, 0.6);
    X.boxS.box(sx, 0.024, sz, rand(0.05, 0.14), 0.012, rand(0.04, 0.1), rand(0, TAU), 0, 0, i % 2 ? 0xa8c8da : 0xc4dcea);
  }
  for (i = 0; i < 6; i++) {
    var sx2 = 10.62 + rand(0, 0.4), sz2 = -5.8 + rand(0, 0.5);
    X.boxS.box(sx2, 0.024, sz2, rand(0.05, 0.12), 0.012, rand(0.04, 0.1), rand(0, TAU), 0, 0, i % 2 ? 0xa8c8da : 0xc4dcea);
  }
  X.boxP.box(10.96, 0.2, -2.1, 0.36, 0.36, 0.36, 0.3, 0, 0, 0xc9a72c);
  X.boxD.box(10.96, 0.38, -2.1, 0.3, 0.04, 0.3, 0.3, 0, 0, 0x1a2024);
  wetSign(12.9, -1.4, 1.2);

  // ---- west wing: leak bucket, wall pipes, extinguisher, gauge board ----
  X.boxD.box(-13.9, 0.17, -2.0, 0.34, 0.34, 0.34, 0.2, 0, 0, 0x3a464c);
  X.boxD.box(-13.9, 0.33, -2.0, 0.28, 0.04, 0.28, 0.2, 0, 0, 0x1a2024);
  pipe(-15.84, 2.5, 0.0, 0.07, 14.6, 0, MP / 2, 0, 0x6a767c);
  pipe(-15.84, 2.72, 0.0, 0.045, 14.6, 0, MP / 2, 0, 0x8a5a3c);
  for (i = 0; i < 6; i++) X.boxD.box(-15.84, 2.62, -6.4 + i * 2.6, 0.2, 0.42, 0.06, 0, 0, 0, 0x2c353a);
  X.boxD.box(-15.95, 1.55, 2.2, 0.06, 0.5, 0.7, 0, 0, 0, 0x4a565c);
  discX(-15.89, 1.55, 2.06, 0.11, 0.025, 0xe8e4d2); discX(-15.89, 1.55, 2.36, 0.11, 0.025, 0xe8e4d2);
  // fire extinguisher on the wing wall by the door
  X.boxP.box(-10.28, 1.25, 2.9, 0.16, 0.46, 0.16, 0, 0, 0, 0xc23a2a);
  X.boxD.box(-10.28, 1.52, 2.9, 0.07, 0.1, 0.07, 0, 0, 0, 0x1a2024);
  X.boxD.box(-10.3, 1.62, 2.9, 0.05, 0.12, 0.05, 0, 0, 0, 0x1a2024);

  // ---- north alley: wall vents, exhaust fan, duct, pipes, traffic cones, pallets, bags ----
  function louver(x, y, z, w, h, col) {
    X.boxP.box(x, y, z, w, h, 0.12, 0, 0, 0, col);
    for (var k = 0; k < 4; k++) X.boxD.box(x, y - h / 2 + 0.1 + k * ((h - 0.16) / 3.6), z - 0.068, w - 0.1, 0.035, 0.02, 0, 0.4, 0, 0x0c1114);
  }
  louver(-7.2, 2.3, -8.05, 1.0, 0.62, 0x8f9aa0);
  louver(0.6, 2.38, -8.05, 0.9, 0.56, 0x8f9aa0);
  louver(11.6, 2.25, -8.05, 1.1, 0.66, 0x8f9aa0);
  louver(-13.9, 2.95, -8.03, 0.8, 0.4, 0x7f8a90);
  // exhaust fan box (spinning blades are static instanced boxes)
  X.boxP.box(6.9, 2.68, -8.14, 1.05, 1.05, 0.34, 0, 0, 0, 0x7a868c);
  X.boxD.box(6.9, 2.68, -8.31, 0.86, 0.86, 0.04, 0, 0, 0, 0x0a0e11);
  discZ(6.9, 2.68, -8.31, 0.1, 0.05, 0x4a555c);
  for (i = 0; i < 4; i++) X.boxD.box(6.9, 2.68, -8.32, 0.72, 0.09, 0.02, 0, 0, i * 0.785, 0x59666d);
  for (i = 0; i < 5; i++) X.boxD.box(6.9, 2.28 + i * 0.2, -8.35, 0.96, 0.025, 0.02, 0, 0, 0, 0x3c474e);
  // duct run along the wall above the doors
  X.boxM.box(-3.2, 3.1, -8.18, 9.6, 0.36, 0.3, 0, 0, 0, 0x8f9aa0);
  for (i = 0; i < 4; i++) X.boxD.box(-7.4 + i * 2.8, 3.1, -8.18, 0.07, 0.42, 0.36, 0, 0, 0, 0x6f7b82);
  X.boxM.box(-8.44, 2.9, -8.14, 0.42, 1.0, 0.34, 0, 0, 0, 0x8f9aa0);
  // wall pipes near door A
  pipe(-15.2, 2.4, -8.1, 0.06, 1.5, 0, 0, 0, 0x6a767c);
  pipe(-12.0, 2.5, -8.1, 0.05, 2.4, 0, 0, 0, 0x8a5a3c);
  pipe(-10.7, 2.3, -8.1, 0.045, 2.8, 0, MP / 2, 0, 0x6a767c);
  // traffic cones
  function cone(x, z, ry) {
    var g = new THREE.Group(); g.position.set(x, 0, z); g.rotation.y = ry || 0;
    var c1 = new THREE.Mesh(new THREE.ConeGeometry(0.17, 0.52, 10), std({ color: 0xd2602a, roughness: 0.7, metalness: 0.05 }));
    c1.position.y = 0.29; g.add(c1);
    var b = new THREE.Mesh(new THREE.BoxGeometry(0.36, 0.04, 0.36), std({ color: 0xc2551f, roughness: 0.8, metalness: 0.05 }));
    b.position.y = 0.02; g.add(b);
    var band = new THREE.Mesh(new THREE.CylinderGeometry(0.105, 0.125, 0.09, 10), std({ color: 0xd8d6cc, roughness: 0.6, metalness: 0.05 }));
    band.position.y = 0.32; g.add(band);
    world.add(g);
  }
  cone(2.4, -9.5, 0.4); cone(11.6, -9.0, 1.1); cone(-8.6, -13.8, 2.0);
  // bags & flat cardboard by the fence gaps
  X.boxS.box(-11.8, 0.24, -14.5, 0.56, 0.48, 0.5, 0.3, 0, 0.08, 0x1e2428);
  X.boxS.box(-8.3, 0.2, -14.6, 0.5, 0.4, 0.46, -0.2, 0, 0, 0x232a2f);
  X.boxS.box(0.9, 0.26, -14.5, 0.6, 0.52, 0.54, 0.5, 0, 0.06, 0x1c2226);
  X.boxC.box(-0.8, 0.03, -13.9, 0.9, 0.05, 0.6, 0.4, 0, 0, 0x9a886c);
  X.boxS.box(8.1, 0.22, -14.5, 0.52, 0.44, 0.48, -0.3, 0, 0.05, 0x232a2f);
  X.boxC.box(11.4, 0.03, -14.2, 0.8, 0.05, 0.55, -0.3, 0, 0, 0x8a7a62);
  // tarp bundle near the west yard
  X.boxS.box(-14.4, 0.22, -12.9, 1.1, 0.42, 0.8, 0.5, 0, 0.04, 0x4f5a62);

  // ---- forecourt: bags by the wall, bollards by the door, signs ----
  X.boxS.box(-9.4, 0.22, 14.6, 0.52, 0.44, 0.46, 0.2, 0, 0.06, 0x1f2529);
  X.boxS.box(12.6, 0.2, 14.6, 0.46, 0.4, 0.44, -0.3, 0, 0, 0x232a2f);
  // wall-mounted menu / price board next to lobby door
  X.boxD.box(4.95, 1.8, 8.06, 0.9, 0.62, 0.08, 0, 0, 0, 0x2a3338);
  plane(0.78, 0.5, MT.poster, 4.95, 1.8, 8.105, 0);
}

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

/* ===== Ashworth Laundromat — lights, FX, reduced-effects, hit targets, build entry ===== */

function addHangingLamp(x, y, z, color, intensity, dist, opt) {
  opt = opt || {};
  var w = opt.w || 0.9, d = opt.d || 0.2, halo = opt.halo === undefined ? 0.24 : opt.halo;
  var mat = std({ color: 0xf4f6f2, emissive: color, emissiveIntensity: opt.e || 1.12, roughness: 0.34, metalness: 0.05 });
  var lens = new THREE.Mesh(new THREE.BoxGeometry(w, 0.05, d), mat);
  lens.position.set(x, y, z); world.add(lens);
  // batten housing + end caps + two hanger rods
  ib(x, y + 0.062, z, w + 0.1, 0.075, d + 0.1, 0, 0, 0, 0x273035);
  ib(x - w / 2 - 0.02, y + 0.062, z, 0.07, 0.1, d + 0.12, 0, 0, 0, 0x39444b);
  ib(x + w / 2 + 0.02, y + 0.062, z, 0.07, 0.1, d + 0.12, 0, 0, 0, 0x39444b);
  var top = opt.top || 3.42;
  cyl(x - w * 0.32, (y + top) / 2 + 0.09, z, 0.015, MX(0.02, top - y - 0.1), 0, 0, 0, 0x20282c);
  cyl(x + w * 0.32, (y + top) / 2 + 0.09, z, 0.015, MX(0.02, top - y - 0.1), 0, 0, 0, 0x20282c);
  var sm = new THREE.SpriteMaterial({ map: T.glow, color: color, transparent: true, opacity: halo, blending: THREE.AdditiveBlending, depthWrite: false, fog: false });
  var spr = new THREE.Sprite(sm); spr.position.set(x, y - 0.03, z); var hs = opt.hs || 1.7; spr.scale.set(hs, hs * 0.72, 1); world.add(spr);
  fix(x, y - 0.08, z, color, intensity, dist);
  return { mat: mat, spr: spr, base: halo, baseI: opt.e || 1.12 };
}

function groundGlow(x, z, w, d, color, op) {
  var mat = bas({ map: T.glow, color: color, transparent: true, opacity: op, blending: THREE.AdditiveBlending, depthWrite: false });
  var m = new THREE.Mesh(new THREE.PlaneGeometry(w, d), mat);
  m.rotation.x = -MP / 2; m.position.set(x, 0.044, z); world.add(m);
  return m;
}

function addWallFlood(x, y, z, nx, nz, color, intensity, dist, opt) {
  opt = opt || {};
  var ry = MA(nx, nz);
  ib(x + nx * 0.055, y, z + nz * 0.055, 0.34, 0.22, 0.22, ry, 0, 0, 0x272f34);
  ib(x + nx * 0.1, y - 0.07, z + nz * 0.1, 0.4, 0.045, 0.28, ry, 0, -0.16, 0x384348);
  var mat = std({ color: 0xfff4dc, emissive: color, emissiveIntensity: opt.e || 1.15, roughness: 0.32, metalness: 0.06 });
  var lens = new THREE.Mesh(new THREE.BoxGeometry(0.3, 0.075, 0.16), mat);
  lens.position.set(x + nx * 0.19, y - 0.04, z + nz * 0.19); lens.rotation.y = ry; world.add(lens);
  var halo = opt.halo === undefined ? 0.2 : opt.halo;
  var sm = new THREE.SpriteMaterial({ map: T.glow, color: color, transparent: true, opacity: halo, blending: THREE.AdditiveBlending, depthWrite: false, fog: false });
  var spr = new THREE.Sprite(sm); spr.position.set(x + nx * 0.24, y - 0.03, z + nz * 0.24);
  var hs = opt.hs || 1.95; spr.scale.set(hs, hs, 1); world.add(spr);
  if (opt.gw) groundGlow(opt.gx, opt.gz, opt.gw, opt.gd, color, opt.gop || 0.08);
  fix(x + nx * 0.3, y - 0.03, z + nz * 0.3, color, intensity, dist);
  return { mat: mat, spr: spr, base: halo, baseI: opt.e || 1.15 };
}

function addBeacon(x, y, z, color, spd, ph, size, intensity, halo) {
  halo = halo === undefined ? 0.36 : halo;
  var mat = std({ color: 0xffe1b0, emissive: color, emissiveIntensity: intensity, roughness: 0.32, metalness: 0.06 });
  var lens = new THREE.Mesh(new THREE.SphereGeometry(0.11, 12, 8), mat);
  lens.position.set(x, y, z); world.add(lens);
  ib(x, y - 0.1, z, 0.22, 0.1, 0.22, 0, 0, 0, 0x252d31);
  var sm = new THREE.SpriteMaterial({ map: T.glow, color: color, transparent: true, opacity: halo, blending: THREE.AdditiveBlending, depthWrite: false, fog: false });
  var spr = new THREE.Sprite(sm); spr.position.set(x, y, z); spr.scale.set(size, size, 1); world.add(spr);
  U.beacons.push({ mat: mat, spr: spr, baseI: intensity, baseH: halo, spd: spd, ph: ph });
}

function addFlick(lamp, spd, ph, amp) {
  U.flick.push({ mat: lamp.mat, spr: lamp.spr, baseI: lamp.baseI, base: lamp.base, spd: spd, ph: ph, amp: amp });
}

/* wall-bracket yard lamp reaching out over the north alley (lights the dumpster fronts from ahead) */
function addBracketLamp(x, zWall, color, intensity, dist, opt) {
  opt = opt || {};
  var arm = opt.arm || 1.7, dir = opt.dir || -1, hy = opt.y || 3.34, hx = x + (opt.dx || 0);
  ib(x, hy, zWall + dir * 0.03, 0.26, 0.3, 0.08, 0, 0, 0, 0x272f34);
  ib(x, hy, zWall + dir * arm / 2, 0.07, 0.07, arm, 0, 0, 0, 0x2c363c);
  ib(hx, hy - 0.03, zWall + dir * arm, 0.34, 0.03, 0.03, 0, 0, 0, 0x2c363c);
  ib(hx, hy - 0.12, zWall + dir * arm, 0.4, 0.14, 0.26, 0, 0.16, 0, 0x272f34);
  var mat = std({ color: 0xfff3da, emissive: color, emissiveIntensity: opt.e || 1.18, roughness: 0.34, metalness: 0.05 });
  var lens = new THREE.Mesh(new THREE.BoxGeometry(0.32, 0.045, 0.18), mat);
  lens.position.set(hx, hy - 0.195, zWall + dir * arm); world.add(lens);
  var halo = opt.halo === undefined ? 0.24 : opt.halo;
  var sm = new THREE.SpriteMaterial({ map: T.glow, color: color, transparent: true, opacity: halo, blending: THREE.AdditiveBlending, depthWrite: false, fog: false });
  var spr = new THREE.Sprite(sm); spr.position.set(hx, hy - 0.22, zWall + dir * arm); spr.scale.set(2.1, 1.5, 1); world.add(spr);
  groundGlow(hx, zWall + dir * (arm + 0.5), 7.4, 6.0, color, opt.gop || 0.075);
  fix(hx, hy - 0.26, zWall + dir * (arm + 0.08), color, intensity, dist);
  return { mat: mat, spr: spr, base: halo, baseI: opt.e || 1.18 };
}

function buildLights() {
  var CW = 0xd8e8ff, WW = 0xffe3bc, WG = 0xffc98a, CL = 0xbcd4ff;
  // ---- main hall: suspended fluorescent battens under the acoustic ceiling ----
  var h1 = addHangingLamp(-6.0, 3.04, -3.2, CW, 18, 13, { w: 1.0, d: 0.2, halo: 0.26, hs: 1.9, e: 1.14 });
  addFlick(h1, 1.4, 0.4, 0.08);
  addHangingLamp(-6.0, 3.04, 3.4, CW, 15, 12, { w: 0.95, d: 0.2, halo: 0.23, hs: 1.7, e: 1.1 });
  var h3 = addHangingLamp(0.5, 3.04, -5.3, CW, 15, 12, { w: 0.95, d: 0.2, halo: 0.23, hs: 1.7, e: 1.1 });
  addFlick(h3, 3.3, 1.7, 0.07);
  addHangingLamp(-1.3, 3.04, 1.55, CW, 16, 13, { w: 1.05, d: 0.2, halo: 0.25, hs: 1.85, e: 1.13 });
  var h5 = addHangingLamp(6.1, 3.04, -3.3, CW, 15, 12, { w: 0.95, d: 0.2, halo: 0.24, hs: 1.75, e: 1.12 });
  U.tubeRow = { t: 0.4, mat: h5.mat, k: 1, spr: h5.spr, base: h5.base, baseI: h5.baseI };
  var h6 = addHangingLamp(6.2, 3.04, 3.2, CW, 15, 12, { w: 0.95, d: 0.2, halo: 0.23, hs: 1.7, e: 1.1 });
  addFlick(h6, 2.2, 0.9, 0.07);
  var h7 = addHangingLamp(8.1, 3.04, 6.0, WW, 11, 9.5, { w: 0.85, d: 0.2, halo: 0.2, hs: 1.5, e: 1.06 });
  addFlick(h7, 5.4, 2.3, 0.05);

  // ---- west wing (boiler / service) ----
  var w1 = addHangingLamp(-12.8, 2.9, -4.5, WG, 14, 11, { w: 0.9, d: 0.2, halo: 0.24, hs: 1.6, e: 1.1 });
  addFlick(w1, 6.2, 1.3, 0.17);
  addHangingLamp(-12.7, 2.9, 3.1, CL, 13, 11, { w: 0.9, d: 0.2, halo: 0.23, hs: 1.55, e: 1.08 });

  // ---- east wing (service corridor) ----
  var e1 = addHangingLamp(13.2, 2.9, -4.4, CL, 14, 11, { w: 0.9, d: 0.2, halo: 0.24, hs: 1.6, e: 1.08 });
  addFlick(e1, 4.1, 0.6, 0.09);
  addHangingLamp(13.6, 2.9, 2.8, WG, 13, 11, { w: 0.9, d: 0.2, halo: 0.23, hs: 1.55, e: 1.08 });
  addHangingLamp(14.25, 2.88, 6.7, WW, 15, 11, { w: 0.85, d: 0.2, halo: 0.21, hs: 1.5, e: 1.06 });

  // ---- forecourt: floods on the building face (flanking the main sign) + the south perimeter wall ----
  var f1 = addWallFlood(-1.7, 3.12, 8.02, 0, 1, 0xffd9a8, 15, 16, { e: 1.18, halo: 0.22, hs: 2.1, gw: 12.0, gd: 7.6, gx: 2.4, gz: 11.6, gop: 0.08 });
  addFlick(f1, 1.9, 0.5, 0.05);
  addWallFlood(7.3, 3.12, 8.02, 0, 1, 0xffd9a8, 15, 16, { e: 1.18, halo: 0.22, hs: 2.1 });
  addWallFlood(-8.6, 3.2, 15.0, 0, -1, CL, 15, 15, { e: 1.08, halo: 0.2, hs: 1.95, gw: 9.4, gd: 7.0, gx: -8.6, gz: 12.2, gop: 0.07 });
  addWallFlood(11.4, 3.2, 15.0, 0, -1, 0xffc47a, 14, 14, { e: 1.06, halo: 0.19, hs: 1.85, gw: 9.0, gd: 6.6, gx: 11.4, gz: 12.3, gop: 0.07 });
  // forecourt lamp over the vending alcove (west end, wall-hung on the perimeter)
  addWallFlood(-13.4, 2.95, 15.0, 0, -1, WW, 10, 11, { e: 1.04, halo: 0.16, hs: 1.55, gw: 5.6, gd: 4.6, gx: -13.4, gz: 12.6, gop: 0.06 });

  // ---- north service alley (mounted below the wall duct so fixtures stay visible) ----
  addWallFlood(-4.5, 2.58, -8.0, 0, -1, CL, 16, 14, { e: 1.12, halo: 0.21, hs: 2.0, gw: 10.0, gd: 6.8, gx: -4.5, gz: -11.4, gop: 0.075 });
  var n1b = addBracketLamp(-6.4, -8.0, 0xffd2a2, 13, 12, { arm: 1.75, y: 3.35, e: 1.14, halo: 0.2, gop: 0.06 });
  addFlick(n1b, 5.2, 1.1, 0.05);
  var n2 = addWallFlood(8.3, 2.95, -8.0, 0, -1, 0xffc47a, 14, 13, { e: 1.08, halo: 0.2, hs: 1.9, gw: 9.0, gd: 6.2, gx: 7.9, gz: -11.3, gop: 0.07 });
  addFlick(n2, 3.4, 0.9, 0.06);
  addWallFlood(15.98, 3.0, -11.6, -1, 0, 0xffb45c, 10, 11, { e: 1.05, halo: 0.17, hs: 1.6, gw: 6.0, gd: 8.2, gx: 13.4, gz: -11.6, gop: 0.06 });
  addWallFlood(-15.98, 3.0, -12.0, 1, 0, CL, 10, 11, { e: 1.05, halo: 0.17, hs: 1.6, gw: 6.0, gd: 8.2, gx: -13.6, gz: -12.0, gop: 0.06 });

  // ---- emergency beacons ----
  cyl(4.2, 3.3, -7.32, 0.014, 0.34, 0, 0, 0, 0x20282c);
  addBeacon(4.2, 3.04, -7.32, 0xff563c, 2.4, 0.3, 1.35, 0.95, 0.3);
  addBeacon(16.16, 3.62, -15.2, 0xff8a3c, 3.0, 1.1, 1.5, 0.9, 0.28);
}

function buildFx() {
  var N = 160, pos = new Float32Array(N * 3), col = new Float32Array(N * 3), i, c;
  for (i = 0; i < N; i++) {
    if (i < N * 0.55) {
      // indoors: hall + both wings
      pos[i * 3] = rand(-15.4, 15.4); pos[i * 3 + 1] = rand(0.3, 3.25); pos[i * 3 + 2] = rand(-7.2, 7.2);
      c = [0.74, 0.82, 0.9];
    } else {
      // forecourt + north alley
      pos[i * 3] = rand(-15.6, 15.6); pos[i * 3 + 1] = rand(0.25, 4.0); pos[i * 3 + 2] = rand(-14.6, 14.6);
      c = [0.6, 0.69, 0.78];
    }
    col[i * 3] = c[0]; col[i * 3 + 1] = c[1]; col[i * 3 + 2] = c[2];
  }
  var g = new THREE.BufferGeometry();
  g.setAttribute('position', new THREE.BufferAttribute(pos, 3));
  g.setAttribute('color', new THREE.BufferAttribute(col, 3));
  var pm = new THREE.PointsMaterial({ map: T.glow, size: 0.1, sizeAttenuation: true, vertexColors: true, transparent: true, opacity: 0.34, depthWrite: false, blending: THREE.AdditiveBlending });
  var pts = new THREE.Points(g, pm); pts.frustumCulled = false; world.add(pts); U.dust = pts;
  var dg = new THREE.BufferGeometry(); dg.setAttribute('position', new THREE.BufferAttribute(new Float32Array(0), 3));
  U.dummyDust = new THREE.Points(dg, new THREE.PointsMaterial({ size: 0, transparent: true, opacity: 0 }));

  // ---- drifting paper scraps / laundry slips ----
  [[-6.2, 1.1, -4.4], [-1.4, 1.6, 2.4], [2.8, 0.9, -5.2], [5.6, 1.4, 3.0], [-4.0, 1.8, -1.0],
   [0.6, 1.0, -12.2], [-6.8, 1.5, 11.4], [9.2, 1.2, 9.6]].forEach(function (p, k) {
    var m = new THREE.SpriteMaterial({ map: T.paper, color: 0xd8cfba, transparent: true, opacity: 0.85, depthWrite: false, rotation: rand(0, TAU) });
    var s = new THREE.Sprite(m); s.position.set(p[0], p[1], p[2]); s.scale.set(0.17, 0.13, 1); world.add(s);
    U.papers.push({ spr: s, x0: p[0], y0: p[1], z0: p[2], ph: k * 0.9, spd: rand(0.5, 0.9), amp: rand(0.35, 0.8), rot: rand(-0.7, 0.7) });
  });

  // ---- steam / dryer vapour plumes ----
  var steamSrc = [
    [-11.25, 2.78, -6.25, 0.95, 0.55, 0.2], [9.6, 2.16, -2.55, 0.8, 0.5, 0.17], [1.9, 1.02, 2.55, 0.42, 0.4, 0.14],
    [6.9, 2.86, -8.5, 1.1, 0.6, 0.18], [2.4, 0.55, 13.2, 0.9, 0.42, 0.13]
  ];
  steamSrc.forEach(function (p, k) {
    var m = new THREE.SpriteMaterial({ map: T.steam, color: 0xdde7ee, transparent: true, opacity: p[5], depthWrite: false, fog: true });
    var s = new THREE.Sprite(m); s.position.set(p[0], p[1], p[2]); s.scale.set(p[3], p[4] * 1.5, 1); world.add(s);
    U.steam.push({ spr: s, x0: p[0], y0: p[1], z0: p[2], base: p[5], ph: k * 1.3, spd: rand(0.28, 0.42), amp: rand(0.08, 0.16), hs: p[3], vs: p[4] });
  });

  // ---- ceiling / pipe leaks ----
  var dripSrc = [
    [3.2, 3.34, -2.4], [-4.4, 3.34, 3.0], [7.2, 3.34, -5.2], [-13.9, 2.42, -2.0], [-8.2, 2.9, -8.1], [13.2, 3.36, 4.6]
  ];
  var dripBot = [0.05, 0.05, 0.05, 0.38, 0.03, 0.05];
  dripSrc.forEach(function (p, k) {
    var m = new THREE.SpriteMaterial({ map: T.glow, color: 0xa8cce6, transparent: true, opacity: 0.72, depthWrite: false, blending: THREE.AdditiveBlending });
    var s = new THREE.Sprite(m); s.position.set(p[0], p[1], p[2]); s.scale.set(0.07, 0.14, 1); world.add(s);
    U.drips.push({ spr: s, x: p[0], y: p[1], z: p[2], top: p[1], bot: dripBot[k], spd: 1.4 + k * 0.15, ph: k * 0.31, base: 0.72 });
  });

  // ---- light spill pools from the two open doorways into the hall ----
  [[2.8, 5.3, 3.4, 5.4, 0xffd9a8, 0.08], [4.2, -6.0, 2.8, 3.0, 0xbcd4ff, 0.065], [-13.8, 0.0, 4.4, 2.2, 0xbfe0ff, 0.05]].forEach(function (p) {
    var m = groundGlow(p[0], p[1], p[2], p[3], p[4], p[5]);
    U.beams.push({ mat: m.material, base: p[5] });
  });

  if (SM_FX) {
    SM_FX.dust = U.dust; SM_FX.fog = null;
    if (U.tubeRow) SM_FX.flicker.push(U.tubeRow);
    var node = { rotation: { z: 0 } }, zz = 0;
    Object.defineProperty(node.rotation, 'z', { get: function () { return zz; }, set: function (v) { zz = v; if (U.tick) U.tick(); } });
    SM_FX.sway.push({ __laundromat: true, node: node, base: 0, amp: 0, spd: 0, ph: 0 });
  }
  U.tick = tickLaundry;
}

function rdn() { return typeof document !== 'undefined' && document.body && document.body.classList.contains('reduced-effects'); }

function freezeFx(state) {
  var i, f, b, p;
  if (state) {
    if (SM_FX) {
      SM_FX.dust = U.dummyDust;
      if (U.tubeRow) { for (i = SM_FX.flicker.length - 1; i >= 0; i--) if (SM_FX.flicker[i] === U.tubeRow) SM_FX.flicker.splice(i, 1); }
    }
    for (i = 0; i < U.flick.length; i++) { f = U.flick[i]; if (f.mat) f.mat.emissiveIntensity = f.baseI; if (f.spr) f.spr.material.opacity = f.base; }
    if (U.tubeRow) { U.tubeRow.mat.emissiveIntensity = U.tubeRow.baseI; U.tubeRow.spr.material.opacity = U.tubeRow.base; }
    for (i = 0; i < U.beacons.length; i++) { b = U.beacons[i]; b.mat.emissiveIntensity = b.baseI * 0.72; b.spr.material.opacity = b.baseH * 0.72; }
    for (i = 0; i < U.beams.length; i++) { U.beams[i].mat.opacity = U.beams[i].base; }
    for (i = 0; i < U.papers.length; i++) { p = U.papers[i]; p.spr.position.set(p.x0, p.y0, p.z0); p.spr.material.rotation = p.ph; }
    for (i = 0; i < U.steam.length; i++) { p = U.steam[i]; p.spr.position.set(p.x0, p.y0, p.z0); p.spr.scale.set(p.hs, p.vs * 1.5, 1); p.spr.material.opacity = p.base; }
    for (i = 0; i < U.drips.length; i++) { p = U.drips[i]; p.spr.position.set(p.x, p.top, p.z); p.spr.material.opacity = p.base; p.spr.visible = false; }
  } else {
    if (SM_FX) {
      SM_FX.dust = U.dust;
      if (U.tubeRow) { U.tubeRow.t = 0.35; SM_FX.flicker.push(U.tubeRow); }
    }
    for (i = 0; i < U.drips.length; i++) U.drips[i].spr.visible = true;
  }
  for (i = 0; i < U.puddles.length; i++) { p = U.puddles[i]; p.o.material.opacity = p.base; p.o.scale.set(1, 1, 1); }
}

function tickLaundry() {
  var reduced = rdn();
  if (reduced !== U.frozen) { U.frozen = reduced; freezeFx(reduced); }
  if (reduced) return;
  U.t += 1 / 60; var t = U.t, i, f, k, b, p, u;
  // flickering battens
  for (i = 0; i < U.flick.length; i++) {
    f = U.flick[i];
    k = 1 - f.amp * (0.5 + 0.5 * MS(t * f.spd + f.ph) * MS(t * 0.39 + f.ph * 0.73));
    f.mat.emissiveIntensity = f.baseI * k;
    f.spr.material.opacity = f.base * (0.78 + 0.28 * k);
  }
  if (U.tubeRow) U.tubeRow.spr.material.opacity = U.tubeRow.base * (0.58 + 0.48 * MN(1.2, U.tubeRow.mat.emissiveIntensity));
  // beacons
  for (i = 0; i < U.beacons.length; i++) {
    b = U.beacons[i]; k = 0.5 + 0.5 * MS(t * b.spd + b.ph);
    b.mat.emissiveIntensity = b.baseI * (0.38 + 0.68 * k * k);
    b.spr.material.opacity = b.baseH * (0.42 + 0.64 * k);
  }
  // puddles
  for (i = 0; i < U.puddles.length; i++) {
    p = U.puddles[i];
    p.o.material.opacity = p.base * (0.88 + 0.09 * MS(t * 0.72 + p.ph) * MS(t * 0.21 + p.ph * 0.7));
    p.o.scale.x = 1 + 0.012 * MS(t * 1.25 + p.ph);
    p.o.scale.y = 1 + 0.012 * MC(t * 1.07 + p.ph * 0.6);
  }
  // paper scraps
  for (i = 0; i < U.papers.length; i++) {
    p = U.papers[i];
    p.spr.position.set(p.x0 + MS(t * p.spd + p.ph) * p.amp, p.y0 + MS(t * p.spd * 0.7 + p.ph * 1.3) * 0.22, p.z0 + MC(t * p.spd * 0.8 + p.ph) * p.amp * 0.6);
    p.spr.material.rotation = p.ph + MS(t * p.spd * 0.6 + p.rot) * 0.5;
  }
  // steam plumes drift up and fade in a loop
  for (i = 0; i < U.steam.length; i++) {
    p = U.steam[i]; u = (t * p.spd + p.ph) % 1;
    p.spr.position.set(p.x0 + MS(t * 0.7 + p.ph * 2.0) * p.amp, p.y0 + u * p.amp * 5.5, p.z0 + MC(t * 0.55 + p.ph) * p.amp * 0.8);
    p.spr.scale.set(p.hs * (0.8 + u * 0.9), p.vs * 1.5 * (0.8 + u * 1.0), 1);
    p.spr.material.opacity = p.base * MS(MN(1, u * 1.15) * MP) * 0.95;
  }
  // drips fall from ceiling holes to the floor puddles
  for (i = 0; i < U.drips.length; i++) {
    p = U.drips[i]; u = (t * p.spd + p.ph) % 1;
    p.spr.position.set(p.x, p.top - (p.top - p.bot) * u * u, p.z);
    p.spr.material.opacity = p.base * (0.35 + 0.65 * u);
  }
  // doorway light-spill pools breathe slightly
  for (i = 0; i < U.beams.length; i++) U.beams[i].mat.opacity = U.beams[i].base * (0.86 + 0.22 * MS(t * 0.5 + i));
}

/* ---- invisible per-obstacle hit volumes: exactly 1 addHit per obstacle with h >= 0.9 ---- */
function buildObstacleHits(ctx) {
  var O = MAP.obstacles || [], i, o, h, y0, m, hitMat = MT.hit;
  for (i = 0; i < O.length; i++) {
    o = O[i]; h = o.h === undefined ? 2.6 : o.h; y0 = o.y0 || 0;
    if (h < 0.9) continue;
    if (o.type === 'circle') {
      m = new THREE.Mesh(new THREE.CylinderGeometry(o.r, o.r, h, 14), hitMat);
      m.position.set(o.x, y0 + h / 2, o.z);
    } else {
      m = new THREE.Mesh(new THREE.BoxGeometry(o.maxX - o.minX, h, o.maxZ - o.minZ), hitMat);
      m.position.set((o.minX + o.maxX) / 2, y0 + h / 2, (o.minZ + o.maxZ) / 2);
    }
    m.userData.hitKind = o.kind || '';
    world.add(m); addHit(m);
  }
}

function buildMap(ctx) {
  THREE = ctx.THREE; MAP = ctx.MAP; world = ctx.world; fixtures = ctx.fixtures; SM_FX = ctx.SM_FX || null;
  TAU = ctx.TAU; rand = ctx.rand; cvs = ctx.cvs; mkTex = ctx.mkTex; addNormal = ctx.addNormal; chamferBox = ctx.chamferBox; addHit = ctx.addHit;
  T = {}; MT = {}; X = {};
  U.t = 0; U.frozen = null; U.tick = null;
  U.beacons.length = 0; U.puddles.length = 0; U.flick.length = 0; U.papers.length = 0; U.beams.length = 0;
  U.steam.length = 0; U.drips.length = 0; U.dust = null; U.dummyDust = null; U.tubeRow = null; U.props = []; U.propRoots = [];
  if (SM_FX) { SM_FX.sway.length = 0; SM_FX.flicker.length = 0; SM_FX.dust = null; SM_FX.fog = null; }
  OBS = MAP.obstacles || [];

  buildTextures();
  buildMaterials();
  buildInst();
  buildSky();
  buildGround();
  buildPerimeter();
  buildWalls();
  buildCeiling();
  buildObstacleProps();
  buildLobby();
  buildClutter();
  buildLights();
  buildFx();

  X.box.flush(); X.boxC.flush(); X.boxW.flush(); X.boxP.flush(); X.boxD.flush(); X.boxM.flush(); X.boxS.flush();
  X.cyl.flush(); X.cylD.flush(); X.cylS.flush(); X.led.flush();
  X.oil.flush(); X.wet.flush(); X.foam.flush(); X.det.flush(); X.haz.flush(); X.paperD.flush();

  buildObstacleHits(ctx);

  // 3 Sculta GLB props (one instance per kind); every other same-kind obstacle stays procedural
  U.props = [
    { kind: 'washer-bank', x: 1.2, y: 0, z: 2.5, ry: MP },
    { kind: 'folding-table', x: 0.0, y: 0, z: -0.35, ry: 0 },
    { kind: 'laundry-cart', x: 12.6, y: 0, z: 6.35, ry: 0 }
  ];
  buildProps();
}

  M["laundromat"] = { id: "laundromat", version: 1, data: DATA, build: buildMap };
})();
