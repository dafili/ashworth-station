(function () {
  "use strict";
  var M = (window.__MAP_MODULES__ = window.__MAP_MODULES__ || {});
  var DATA = {
    "version": 1,
    "id": "repair-yard",
    "name": "Ashworth Repair Yard",
    "env": {
      "background": "#0a0f14",
      "fog": {
        "color": "#0e151c",
        "density": 0.0165
      },
      "ambient": {
        "color": "#2f3a43",
        "intensity": 0.66
      },
      "hemi": {
        "sky": "#566b7c",
        "ground": "#17191b",
        "intensity": 0.56
      }
    },
    "play": {
      "playerBounds": {
        "minX": -18,
        "maxX": 18,
        "minZ": -17,
        "maxZ": 17
      },
      "enemyBounds": {
        "minX": -18,
        "maxX": 18,
        "minZ": -17,
        "maxZ": 17
      },
      "playerSpawn": {
        "x": 10.2,
        "y": 0,
        "z": 12.2
      },
      "floor": {
        "bands": [
          {
            "to": 1000000000,
            "y": 0
          }
        ]
      },
      "spawnZones": [
        {
          "name": "nw-wreck-yard",
          "weight": 2,
          "rect": {
            "minX": -16.6,
            "maxX": -12.8,
            "minZ": -15,
            "maxZ": -13
          }
        },
        {
          "name": "north-backyard",
          "weight": 2,
          "rect": {
            "minX": -3.8,
            "maxX": -0.2,
            "minZ": -16.2,
            "maxZ": -14.2
          }
        },
        {
          "name": "west-parts-shed",
          "weight": 1,
          "rect": {
            "minX": -17.8,
            "maxX": -16.2,
            "minZ": 1.2,
            "maxZ": 2.8
          }
        },
        {
          "name": "ne-wreck-pile",
          "weight": 1,
          "rect": {
            "minX": 12.6,
            "maxX": 16.2,
            "minZ": -14,
            "maxZ": -12.2
          }
        },
        {
          "name": "sw-broken-fence",
          "weight": 1,
          "rect": {
            "minX": -15.8,
            "maxX": -12.2,
            "minZ": 11,
            "maxZ": 13.2
          }
        }
      ],
      "obstacles": [
        {
          "type": "box",
          "kind": "workshop-wall",
          "minX": -8.4,
          "maxX": -1.5,
          "minZ": 7,
          "maxZ": 7.4,
          "y0": 0,
          "h": 3.6
        },
        {
          "type": "box",
          "kind": "workshop-wall",
          "minX": 1.5,
          "maxX": 8.4,
          "minZ": 7,
          "maxZ": 7.4,
          "y0": 0,
          "h": 3.6
        },
        {
          "type": "box",
          "kind": "workshop-wall",
          "minX": -8.4,
          "maxX": -3.5,
          "minZ": -11,
          "maxZ": -10.6,
          "y0": 0,
          "h": 3.6
        },
        {
          "type": "box",
          "kind": "workshop-wall",
          "minX": -0.5,
          "maxX": 8.4,
          "minZ": -11,
          "maxZ": -10.6,
          "y0": 0,
          "h": 3.6
        },
        {
          "type": "box",
          "kind": "workshop-wall",
          "minX": -8.4,
          "maxX": -8,
          "minZ": -11,
          "maxZ": 4.7,
          "y0": 0,
          "h": 3.6
        },
        {
          "type": "box",
          "kind": "workshop-wall",
          "minX": 8,
          "maxX": 8.4,
          "minZ": -11,
          "maxZ": 5,
          "y0": 0,
          "h": 3.6
        },
        {
          "type": "box",
          "kind": "reception-wall",
          "minX": 13,
          "maxX": 18,
          "minZ": 12.7,
          "maxZ": 13,
          "y0": 0,
          "h": 2.8
        },
        {
          "type": "box",
          "kind": "reception-wall",
          "minX": 12.7,
          "maxX": 13,
          "minZ": 13,
          "maxZ": 15.4,
          "y0": 0,
          "h": 2.8
        },
        {
          "type": "box",
          "kind": "office-wall",
          "minX": 8.4,
          "maxX": 15.1,
          "minZ": -9,
          "maxZ": -8.7,
          "y0": 0,
          "h": 3
        },
        {
          "type": "box",
          "kind": "office-wall",
          "minX": 8.4,
          "maxX": 15.1,
          "minZ": 4.7,
          "maxZ": 5,
          "y0": 0,
          "h": 3
        },
        {
          "type": "box",
          "kind": "office-wall",
          "minX": 14.8,
          "maxX": 15.1,
          "minZ": -8.7,
          "maxZ": -6.4,
          "y0": 0,
          "h": 3
        },
        {
          "type": "box",
          "kind": "office-wall",
          "minX": 14.8,
          "maxX": 15.1,
          "minZ": -4.35,
          "maxZ": 2.9,
          "y0": 0,
          "h": 3
        },
        {
          "type": "box",
          "kind": "office-partition",
          "minX": 8.4,
          "maxX": 11.5,
          "minZ": -4.6,
          "maxZ": -4.35,
          "y0": 0,
          "h": 3
        },
        {
          "type": "box",
          "kind": "office-partition",
          "minX": 13,
          "maxX": 14.8,
          "minZ": -4.6,
          "maxZ": -4.35,
          "y0": 0,
          "h": 3
        },
        {
          "type": "box",
          "kind": "office-partition",
          "minX": 10,
          "maxX": 14.8,
          "minZ": 0,
          "maxZ": 0.25,
          "y0": 0,
          "h": 3
        },
        {
          "type": "box",
          "kind": "lift-post",
          "minX": -5.1,
          "maxX": -4.4,
          "minZ": -6.2,
          "maxZ": -5.5,
          "y0": 0,
          "h": 3.8
        },
        {
          "type": "box",
          "kind": "lift-post",
          "minX": -1,
          "maxX": -0.3,
          "minZ": -6.2,
          "maxZ": -5.5,
          "y0": 0,
          "h": 3.8
        },
        {
          "type": "box",
          "kind": "lift-post",
          "minX": -5.1,
          "maxX": -4.4,
          "minZ": -1.9,
          "maxZ": -1.2,
          "y0": 0,
          "h": 3.8
        },
        {
          "type": "box",
          "kind": "lift-post",
          "minX": -1,
          "maxX": -0.3,
          "minZ": -1.9,
          "maxZ": -1.2,
          "y0": 0,
          "h": 3.8
        },
        {
          "type": "box",
          "kind": "column",
          "minX": 4.5,
          "maxX": 5.2,
          "minZ": -6.2,
          "maxZ": -5.5,
          "y0": 0,
          "h": 3.8
        },
        {
          "type": "box",
          "kind": "column",
          "minX": 4.5,
          "maxX": 5.2,
          "minZ": -1.9,
          "maxZ": -1.2,
          "y0": 0,
          "h": 3.8
        },
        {
          "type": "box",
          "kind": "wreck-shell",
          "minX": -12.2,
          "maxX": -8.2,
          "minZ": -15,
          "maxZ": -13.2,
          "y0": 0,
          "h": 2.8
        },
        {
          "type": "box",
          "kind": "wreck-shell",
          "minX": -10.2,
          "maxX": -8.4,
          "minZ": -13.2,
          "maxZ": -9,
          "y0": 0,
          "h": 2.8
        },
        {
          "type": "box",
          "kind": "wreck-shell",
          "minX": 6,
          "maxX": 10.2,
          "minZ": -15,
          "maxZ": -13.2,
          "y0": 0,
          "h": 2.8
        },
        {
          "type": "box",
          "kind": "wreck-shell",
          "minX": 8.4,
          "maxX": 10.2,
          "minZ": -13.2,
          "maxZ": -9,
          "y0": 0,
          "h": 2.8
        },
        {
          "type": "box",
          "kind": "shed-frame",
          "minX": -16,
          "maxX": -14.8,
          "minZ": -5,
          "maxZ": 4,
          "y0": 0,
          "h": 2.8
        },
        {
          "type": "box",
          "kind": "shed-frame",
          "minX": -12,
          "maxX": -10.8,
          "minZ": -2,
          "maxZ": 13.2,
          "y0": 0,
          "h": 2.8
        },
        {
          "type": "box",
          "kind": "repair-parts-rack",
          "minX": -14.8,
          "maxX": -14.2,
          "minZ": 0.5,
          "maxZ": 2.3,
          "y0": 0,
          "h": 2
        },
        {
          "type": "circle",
          "kind": "tire-stack",
          "x": 7.6,
          "z": 12.2,
          "r": 0.55,
          "y0": 0,
          "h": 1.05
        },
        {
          "type": "circle",
          "kind": "tire-stack",
          "x": -4.2,
          "z": 10.4,
          "r": 0.55,
          "y0": 0,
          "h": 1.05
        },
        {
          "type": "circle",
          "kind": "tire-stack",
          "x": -12.55,
          "z": 5.2,
          "r": 0.55,
          "y0": 0,
          "h": 1.05
        },
        {
          "type": "circle",
          "kind": "tire-stack",
          "x": 10.75,
          "z": -11.8,
          "r": 0.55,
          "y0": 0,
          "h": 1.05
        },
        {
          "type": "box",
          "kind": "oil-drum-cluster",
          "minX": -14.8,
          "maxX": -13.6,
          "minZ": -3.7,
          "maxZ": -2.5,
          "y0": 0,
          "h": 1.15
        },
        {
          "type": "box",
          "kind": "oil-drum-cluster",
          "minX": -10.8,
          "maxX": -10,
          "minZ": -0.9,
          "maxZ": 0.3,
          "y0": 0,
          "h": 1.15
        },
        {
          "type": "box",
          "kind": "oil-drum-cluster",
          "minX": 7.2,
          "maxX": 8,
          "minZ": -4,
          "maxZ": -2.8,
          "y0": 0,
          "h": 1.15
        },
        {
          "type": "box",
          "kind": "oil-drum-cluster",
          "minX": 14.2,
          "maxX": 15.4,
          "minZ": -17,
          "maxZ": -15.8,
          "y0": 0,
          "h": 1.15
        },
        {
          "type": "box",
          "kind": "atlas-cabinet",
          "minX": -8,
          "maxX": -7,
          "minZ": -0.2,
          "maxZ": 1.8,
          "y0": 0,
          "h": 1.15
        },
        {
          "type": "box",
          "kind": "repair-workbench",
          "minX": 3,
          "maxX": 5,
          "minZ": -10.6,
          "maxZ": -9.8,
          "y0": 0,
          "h": 0.9
        },
        {
          "type": "box",
          "kind": "tool-cart",
          "minX": 7.2,
          "maxX": 8,
          "minZ": 1.4,
          "maxZ": 2.9,
          "y0": 0,
          "h": 1.05
        },
        {
          "type": "box",
          "kind": "scrap-pile",
          "minX": -14.8,
          "maxX": -14,
          "minZ": -1,
          "maxZ": 0.5,
          "y0": 0,
          "h": 1.1
        },
        {
          "type": "box",
          "kind": "scrap-pile",
          "minX": -10.8,
          "maxX": -10,
          "minZ": 2.8,
          "maxZ": 4.2,
          "y0": 0,
          "h": 1.1
        },
        {
          "type": "box",
          "kind": "scrap-pile",
          "minX": -8.4,
          "maxX": -6.8,
          "minZ": -14.8,
          "maxZ": -13.2,
          "y0": 0,
          "h": 1.1
        },
        {
          "type": "box",
          "kind": "car-remnant",
          "minX": 3.5,
          "maxX": 5.3,
          "minZ": 9.8,
          "maxZ": 13.8,
          "y0": 0,
          "h": 1.15
        },
        {
          "type": "box",
          "kind": "car-remnant",
          "minX": -16,
          "maxX": -14.4,
          "minZ": -6.8,
          "maxZ": -5,
          "y0": 0,
          "h": 1.15
        },
        {
          "type": "box",
          "kind": "engine-pallet",
          "minX": -8,
          "maxX": -6.8,
          "minZ": -8.8,
          "maxZ": -7.4,
          "y0": 0,
          "h": 1
        },
        {
          "type": "box",
          "kind": "inspection-platform",
          "minX": -4.4,
          "maxX": -1,
          "minZ": -5.5,
          "maxZ": -1.9,
          "y0": 0,
          "h": 0.24
        },
        {
          "type": "box",
          "kind": "loading-step",
          "minX": -18,
          "maxX": -16.2,
          "minZ": 11.6,
          "maxZ": 13,
          "y0": 0,
          "h": 0.38
        }
      ]
    },
    "visual": {
      "theme": "abandoned-repair-yard",
      "accent": "#ffb347",
      "cool": "#8fb8d8",
      "rust": "#8a4b2a",
      "seed": 6042
    }
  };

var THREE, MAP, world, fixtures, SM_FX, TAU, rand, cvs, mkTex, addNormal, addHit;
var MP = Math.PI, MF = Math.floor, MX = Math.max, MN = Math.min, MS = Math.sin, MC = Math.cos;
var MR = Math.random, MA = Math.atan2, MQ = Math.sqrt, MB = Math.abs, MO = Math.round;
var T = {}, MT = {}, X = {};
var U = {
  t: 0, frozen: null, tick: null, beacons: [], puddles: [], flick: [], dust: null,
  dummyDust: null, tubeRow: null, props: [], propRoots: []
};
var _d, _q, _p, _up, _e;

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
    g = Math.floor(rand(lo, hi));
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
function texAsphalt() {
  var w = 512, h = 512, c = cvs(w, h), x = c.getContext('2d'), i;
  x.fillStyle = '#3b454d'; x.fillRect(0, 0, w, h);
  for (i = 0; i < 100; i++) blob(x, rand(0, w), rand(0, h), rand(18, 86), MR() < 0.52 ? '#48535b' : '#303941', rand(0.07, 0.18), i);
  for (i = 0; i < 8; i++) {
    var px = rand(30, w - 150), py = rand(30, h - 130), pw = rand(50, 160), ph = rand(30, 100);
    x.save(); x.globalAlpha = rand(0.14, 0.3); x.fillStyle = MR() < 0.5 ? '#2d363d' : '#4e5860'; x.fillRect(px, py, pw, ph); x.restore();
    x.strokeStyle = 'rgba(20,25,29,0.36)'; x.lineWidth = 2; x.strokeRect(px, py, pw, ph);
  }
  for (i = 0; i < 24; i++) crack(x, rand(0, w), rand(0, h), rand(45, 180), 'rgba(14,18,22,0.62)', rand(1, 2.8));
  for (i = 0; i < 14; i++) blob(x, rand(0, w), rand(0, h), rand(10, 46), '#161b20', rand(0.12, 0.32), 300 + i);
  for (i = 0; i < 5; i++) {
    x.save(); x.globalAlpha = 0.11; x.strokeStyle = '#0d1115'; x.lineWidth = rand(8, 18);
    var sy = rand(20, h - 20); x.beginPath(); x.moveTo(0, sy); x.bezierCurveTo(160, sy + rand(-22, 22), 340, sy + rand(-22, 22), w, sy + rand(-16, 16)); x.stroke(); x.restore();
  }
  specks(x, w, h, 3600, 62, 150, 0.34); grain(c, 16); return c;
}
function texSlab() {
  var w = 512, h = 512, c = cvs(w, h), x = c.getContext('2d'), i;
  x.fillStyle = '#6d767a'; x.fillRect(0, 0, w, h);
  for (i = 0; i < 90; i++) blob(x, rand(0, w), rand(0, h), rand(14, 78), MR() < 0.5 ? '#7c8588' : '#5a6468', rand(0.06, 0.16), i);
  x.strokeStyle = 'rgba(34,40,44,0.5)'; x.lineWidth = 3;
  x.beginPath(); x.moveTo(0, 256); x.lineTo(w, 256); x.moveTo(256, 0); x.lineTo(256, h); x.stroke();
  x.strokeStyle = 'rgba(155,164,168,0.15)'; x.lineWidth = 1;
  x.beginPath(); x.moveTo(0, 259); x.lineTo(w, 259); x.moveTo(259, 0); x.lineTo(259, h); x.stroke();
  for (i = 0; i < 15; i++) {
    var ox = rand(35, w - 35), oz = rand(35, h - 35), or = rand(16, 58);
    for (var k = 0; k < 4; k++) blob(x, ox + rand(-10, 10), oz + rand(-10, 10), or * rand(0.5, 1), '#16191c', rand(0.12, 0.3), i * 7 + k);
  }
  for (i = 0; i < 8; i++) {
    x.save(); x.globalAlpha = 0.28; x.strokeStyle = '#1b1f22'; x.lineWidth = rand(3, 7); x.beginPath();
    var tx = rand(30, w - 30), ty = rand(20, h - 20); x.moveTo(tx, ty); x.quadraticCurveTo(tx + rand(25, 80), ty + rand(-10, 10), tx + rand(80, 160), ty + rand(-6, 6)); x.stroke(); x.restore();
  }
  for (i = 0; i < 12; i++) crack(x, rand(0, w), rand(0, h), rand(35, 130), 'rgba(24,29,32,0.52)', rand(1, 2.2));
  specks(x, w, h, 1800, 65, 150, 0.3); grain(c, 12); return c;
}
function texWall() {
  var w = 512, h = 512, c = cvs(w, h), x = c.getContext('2d'), i, px;
  x.fillStyle = '#5b6870'; x.fillRect(0, 0, w, h);
  for (px = 0; px < w; px += 24) {
    var g = x.createLinearGradient(px, 0, px + 24, 0);
    g.addColorStop(0, 'rgba(22,29,34,0.48)'); g.addColorStop(0.36, 'rgba(162,177,184,0.34)');
    g.addColorStop(0.64, 'rgba(122,138,146,0.2)'); g.addColorStop(1, 'rgba(18,24,29,0.52)');
    x.fillStyle = g; x.fillRect(px, 0, 24, h);
  }
  [116, 248, 376].forEach(function (yy) {
    x.fillStyle = 'rgba(20,26,31,0.46)'; x.fillRect(0, yy, w, 5);
    x.fillStyle = 'rgba(175,186,190,0.18)'; x.fillRect(0, yy + 5, w, 2);
    for (var rx = 22; rx < w; rx += 60) { x.fillStyle = 'rgba(24,30,35,0.56)'; x.beginPath(); x.arc(rx, yy - 6, 2.4, 0, TAU); x.fill(); }
  });
  for (i = 0; i < 42; i++) blob(x, rand(0, w), rand(0, h), rand(12, 62), MR() < 0.58 ? '#7a5338' : '#48565e', rand(0.08, 0.25), i);
  for (i = 0; i < 30; i++) drip(x, rand(0, w), rand(0, h * 0.55), rand(50, 220), rand(3, 13), '124,72,38', rand(0.09, 0.27));
  for (i = 0; i < 13; i++) drip(x, rand(0, w), rand(0, h * 0.35), rand(40, 160), rand(2, 10), '25,30,32', rand(0.08, 0.22));
  specks(x, w, h, 850, 36, 100, 0.25); grain(c, 12); return c;
}
function texPlaster() {
  var w = 512, h = 512, c = cvs(w, h), x = c.getContext('2d'), i;
  x.fillStyle = '#858b84'; x.fillRect(0, 0, w, h);
  for (i = 0; i < 80; i++) blob(x, rand(0, w), rand(0, h), rand(18, 86), MR() < 0.5 ? '#959b93' : '#737a74', rand(0.06, 0.16), i);
  for (i = 0; i < 8; i++) {
    var bx = rand(0, w - 100), by = rand(40, h - 90), bw = rand(38, 110), bh = rand(22, 72);
    x.save(); x.globalAlpha = rand(0.14, 0.32); x.fillStyle = '#8a5e48'; x.fillRect(bx, by, bw, bh); x.restore();
    x.strokeStyle = 'rgba(54,58,53,0.32)'; x.lineWidth = 2; x.strokeRect(bx, by, bw, bh);
  }
  for (i = 0; i < 26; i++) crack(x, rand(0, w), rand(0, h), rand(35, 140), 'rgba(52,57,53,0.45)', rand(1, 2));
  for (i = 0; i < 26; i++) drip(x, rand(0, w), rand(0, h * 0.55), rand(45, 190), rand(4, 15), '92,62,42', rand(0.05, 0.17));
  var gr = x.createLinearGradient(0, h * 0.55, 0, h);
  gr.addColorStop(0, 'rgba(24,30,30,0)'); gr.addColorStop(1, 'rgba(22,28,28,0.55)'); x.fillStyle = gr; x.fillRect(0, h * 0.55, w, h * 0.45);
  specks(x, w, h, 1200, 70, 145, 0.25); grain(c, 12); return c;
}
function texRoof() {
  var w = 512, h = 512, c = cvs(w, h), x = c.getContext('2d'), i, px;
  x.fillStyle = '#3e484f'; x.fillRect(0, 0, w, h);
  for (px = 0; px < w; px += 18) {
    var g = x.createLinearGradient(px, 0, px + 18, 0);
    g.addColorStop(0, 'rgba(14,19,23,0.62)'); g.addColorStop(0.4, 'rgba(131,148,156,0.3)');
    g.addColorStop(0.7, 'rgba(84,101,110,0.2)'); g.addColorStop(1, 'rgba(12,17,21,0.64)');
    x.fillStyle = g; x.fillRect(px, 0, 18, h);
  }
  for (i = 0; i < 46; i++) blob(x, rand(0, w), rand(0, h), rand(14, 72), MR() < 0.6 ? '#6c452e' : '#2b3439', rand(0.1, 0.32), i);
  for (i = 0; i < 24; i++) drip(x, rand(0, w), rand(0, h * 0.35), rand(55, 190), rand(3, 13), '112,66,38', rand(0.09, 0.25));
  specks(x, w, h, 1100, 30, 100, 0.3); grain(c, 12); return c;
}
function texRust() {
  var w = 512, h = 512, c = cvs(w, h), x = c.getContext('2d'), i;
  x.fillStyle = '#6c4a33'; x.fillRect(0, 0, w, h);
  for (i = 0; i < 100; i++) blob(x, rand(0, w), rand(0, h), rand(10, 68), [ '#8a5b37', '#4b3326', '#a06b40', '#3c3d3d' ][i % 4], rand(0.1, 0.3), i);
  for (i = 0; i < 34; i++) drip(x, rand(0, w), rand(0, h * 0.5), rand(40, 170), rand(2, 9), '46,28,18', rand(0.1, 0.27));
  for (i = 0; i < 16; i++) specks(x, w, h, 40, 30, 70, 0.3);
  grain(c, 16); return c;
}
function texDirt() {
  var w = 512, h = 512, c = cvs(w, h), x = c.getContext('2d'), i;
  x.fillStyle = '#514d46'; x.fillRect(0, 0, w, h);
  for (i = 0; i < 110; i++) blob(x, rand(0, w), rand(0, h), rand(14, 70), MR() < 0.55 ? '#635e54' : '#3d3b37', rand(0.08, 0.22), i);
  for (i = 0; i < 12; i++) blob(x, rand(0, w), rand(0, h), rand(12, 48), '#1c2022', rand(0.12, 0.34), i + 90);
  specks(x, w, h, 2600, 55, 150, 0.4);
  for (i = 0; i < 12; i++) crack(x, rand(0, w), rand(0, h), rand(30, 120), 'rgba(26,24,21,0.5)', rand(1, 2));
  grain(c, 18); return c;
}
function texMetal() {
  var w = 256, h = 256, c = cvs(w, h), x = c.getContext('2d'), i;
  x.fillStyle = '#77838b'; x.fillRect(0, 0, w, h);
  for (i = 0; i < 240; i++) {
    x.strokeStyle = 'rgba(' + (MR() < 0.5 ? '194,205,212' : '62,73,80') + ',' + rand(0.07, 0.26) + ')';
    x.lineWidth = rand(0.5, 1.5); var sy = rand(0, h); x.beginPath(); x.moveTo(0, sy); x.lineTo(w, sy + rand(-2, 2)); x.stroke();
  }
  for (i = 0; i < 12; i++) blob(x, rand(0, w), rand(0, h), rand(8, 38), '#5f4a39', rand(0.06, 0.2), i);
  grain(c, 9); return c;
}
function texWreck() {
  var w = 512, h = 512, c = cvs(w, h), x = c.getContext('2d'), i;
  x.fillStyle = '#59676c'; x.fillRect(0, 0, w, h);
  for (i = 0; i < 90; i++) blob(x, rand(0, w), rand(0, h), rand(14, 72), MR() < 0.55 ? '#7b8586' : '#414d52', rand(0.08, 0.22), i);
  for (i = 0; i < 42; i++) blob(x, rand(0, w), rand(0, h), rand(10, 65), MR() < 0.7 ? '#8a5835' : '#2f2c2a', rand(0.1, 0.38), i + 120);
  for (i = 0; i < 18; i++) drip(x, rand(0, w), rand(0, h * 0.5), rand(50, 180), rand(3, 12), '112,62,32', rand(0.1, 0.3));
  x.strokeStyle = 'rgba(20,27,31,0.5)'; x.lineWidth = 3;
  x.beginPath(); x.moveTo(0, 142); x.lineTo(w, 142); x.moveTo(0, 360); x.lineTo(w, 360); x.stroke();
  x.strokeStyle = 'rgba(205,214,216,0.18)'; x.lineWidth = 2;
  x.beginPath(); x.moveTo(0, 146); x.lineTo(w, 146); x.moveTo(0, 364); x.lineTo(w, 364); x.stroke();
  for (i = 0; i < 35; i++) {
    x.strokeStyle = 'rgba(210,208,196,' + rand(0.08, 0.28) + ')'; x.lineWidth = rand(0.6, 2.4);
    var sx = rand(0, w), sy = rand(0, h), ll = rand(20, 130); x.beginPath(); x.moveTo(sx, sy); x.lineTo(sx + rand(-12, 12), sy + ll); x.stroke();
  }
  specks(x, w, h, 700, 36, 110, 0.26); grain(c, 12); return c;
}
function texDrum() {
  var w = 256, h = 256, c = cvs(w, h), x = c.getContext('2d'), i;
  x.fillStyle = '#aab0b2'; x.fillRect(0, 0, w, h);
  [42, 104, 166, 220].forEach(function (yy) {
    var g = x.createLinearGradient(0, yy - 6, 0, yy + 7);
    g.addColorStop(0, 'rgba(30,36,40,0.64)'); g.addColorStop(0.45, 'rgba(225,232,234,0.32)'); g.addColorStop(1, 'rgba(25,30,33,0.58)');
    x.fillStyle = g; x.fillRect(0, yy - 6, w, 13);
  });
  for (i = 0; i < 28; i++) blob(x, rand(0, w), rand(0, h), rand(8, 34), MR() < 0.66 ? '#70462f' : '#4c575c', rand(0.12, 0.38), i);
  for (i = 0; i < 16; i++) drip(x, rand(0, w), rand(0, h * 0.4), rand(20, 85), rand(2, 8), '95,55,31', rand(0.1, 0.28));
  for (i = 0; i < 50; i++) { x.fillStyle = 'rgba(220,224,222,' + rand(0.08, 0.26) + ')'; x.fillRect(rand(0, w), rand(0, h), rand(1, 3), rand(1, 2)); }
  grain(c, 10); return c;
}
function texGlass() {
  var w = 256, h = 256, c = cvs(w, h), x = c.getContext('2d'), i;
  var g = x.createLinearGradient(0, 0, w, h); g.addColorStop(0, '#6d8999'); g.addColorStop(0.45, '#9cb8c7'); g.addColorStop(1, '#405665');
  x.fillStyle = g; x.fillRect(0, 0, w, h);
  for (i = 0; i < 36; i++) blob(x, rand(0, w), rand(0, h), rand(8, 42), MR() < 0.5 ? '#c8d6de' : '#526672', rand(0.06, 0.2), i);
  for (i = 0; i < 12; i++) drip(x, rand(0, w), rand(0, h * 0.4), rand(30, 120), rand(2, 8), '67,80,86', rand(0.08, 0.22));
  x.strokeStyle = 'rgba(232,241,246,0.25)'; x.lineWidth = 2;
  for (i = 0; i < 4; i++) { x.beginPath(); x.moveTo(rand(0, w * 0.5), 0); x.lineTo(rand(w * 0.5, w), h); x.stroke(); }
  grain(c, 8); return c;
}
function texBroken() {
  var w = 256, h = 256, c = cvs(w, h), x = c.getContext('2d'), i;
  var g = x.createLinearGradient(0, 0, w, h); g.addColorStop(0, '#243746'); g.addColorStop(0.48, '#6f97ad'); g.addColorStop(1, '#172631');
  x.fillStyle = g; x.fillRect(0, 0, w, h);
  for (i = 0; i < 24; i++) blob(x, rand(0, w), rand(0, h), rand(12, 52), MR() < 0.55 ? '#a6c2d0' : '#263e4e', rand(0.06, 0.18), i);
  x.save(); x.fillStyle = 'rgba(3,7,10,0.92)'; x.beginPath();
  x.moveTo(122, 88); x.lineTo(156, 74); x.lineTo(181, 104); x.lineTo(169, 137); x.lineTo(188, 168);
  x.lineTo(147, 189); x.lineTo(116, 166); x.lineTo(95, 177); x.lineTo(88, 136); x.lineTo(104, 113); x.closePath(); x.fill(); x.restore();
  x.strokeStyle = 'rgba(205,228,236,0.58)'; x.lineWidth = 1.5;
  for (i = 0; i < 13; i++) {
    var a = i / 13 * TAU + rand(-0.2, 0.2); x.beginPath(); x.moveTo(137 + MC(a) * 28, 131 + MS(a) * 28);
    x.lineTo(137 + MC(a + rand(-0.25, 0.25)) * rand(80, 150), 131 + MS(a + rand(-0.25, 0.25)) * rand(80, 150)); x.stroke();
  }
  for (i = 0; i < 10; i++) drip(x, rand(0, w), rand(0, h * 0.45), rand(35, 110), rand(2, 7), '30,38,40', rand(0.1, 0.25));
  grain(c, 7); return c;
}
function texSky() {
  var w = 1024, h = 256, c = cvs(w, h), x = c.getContext('2d'), i;
  var g = x.createLinearGradient(0, 0, 0, h);
  g.addColorStop(0, '#03060b'); g.addColorStop(0.34, '#08131e'); g.addColorStop(0.68, '#152a39'); g.addColorStop(1, '#243943');
  x.fillStyle = g; x.fillRect(0, 0, w, h);
  for (i = 0; i < 190; i++) {
    var sy = rand(4, h * 0.62), a = rand(0.18, 0.76) * (1 - sy / (h * 0.86));
    x.fillStyle = 'rgba(' + (MR() < 0.25 ? '255,225,190' : '205,224,242') + ',' + a + ')';
    var ss = rand(0.5, 1.7); x.fillRect(rand(0, w), sy, ss, ss);
  }
  for (i = 0; i < 28; i++) {
    var cy = rand(35, h * 0.68), cw = rand(70, 230), ch = rand(8, 27);
    x.save(); x.globalAlpha = rand(0.05, 0.18); x.fillStyle = MR() < 0.5 ? '#31485b' : '#12202c';
    x.beginPath(); x.ellipse(rand(0, w), cy, cw, ch, 0, 0, TAU); x.fill(); x.restore();
  }
  var mg = x.createRadialGradient(790, 96, 2, 790, 96, 36);
  mg.addColorStop(0, 'rgba(218,231,240,0.62)'); mg.addColorStop(0.2, 'rgba(177,203,222,0.28)'); mg.addColorStop(1, 'rgba(140,176,204,0)');
  x.fillStyle = mg; x.fillRect(750, 56, 80, 80);
  x.fillStyle = '#d2dee3'; x.beginPath(); x.arc(790, 96, 7.2, 0, TAU); x.fill();
  x.fillStyle = 'rgba(123,145,159,0.45)'; x.beginPath(); x.arc(787, 94, 3, 0, TAU); x.fill();
  return c;
}
function texTread() {
  var w = 256, h = 256, c = cvs(w, h), x = c.getContext('2d'), i, j;
  x.fillStyle = '#424b51'; x.fillRect(0, 0, w, h);
  for (i = 0; i < 12; i++) blob(x, rand(0, w), rand(0, h), rand(10, 46), MR() < 0.5 ? '#536069' : '#333c42', rand(0.08, 0.18), i);
  for (i = -h; i < w + h; i += 24) {
    for (j = 0; j < h; j += 24) {
      x.strokeStyle = 'rgba(186,198,204,0.22)'; x.lineWidth = 2; x.beginPath();
      x.moveTo(i + j * 0.0, j + 3); x.lineTo(i + 11, j + 10); x.stroke();
      x.beginPath(); x.moveTo(i + 12, j + 13); x.lineTo(i + 1, j + 21); x.stroke();
    }
  }
  for (i = 0; i < 16; i++) blob(x, rand(0, w), rand(0, h), rand(8, 34), '#161b1e', rand(0.12, 0.3), 60 + i);
  grain(c, 12); return c;
}
function texTile() {
  var w = 512, h = 512, c = cvs(w, h), x = c.getContext('2d'), i, j, g, n;
  x.fillStyle = '#30383c'; x.fillRect(0, 0, w, h);
  for (j = 0; j < 8; j++) for (i = 0; i < 8; i++) {
    n = Math.floor(rand(-13, 13));
    x.fillStyle = 'rgb(' + (108 + n) + ',' + (119 + n) + ',' + (112 + n) + ')';
    x.fillRect(i * 64 + 2, j * 64 + 2, 60, 60);
  }
  for (i = 0; i < 40; i++) blob(x, rand(0, w), rand(0, h), rand(12, 62), '#1b2325', rand(0.08, 0.24), i);
  for (i = 0; i < 10; i++) crack(x, rand(0, w), rand(0, h), rand(30, 120), 'rgba(31,36,36,0.5)', rand(1, 2));
  specks(x, w, h, 1400, 60, 140, 0.25); grain(c, 10); return c;
}
function texCrackDecal() {
  var w = 512, h = 512, c = cvs(w, h), x = c.getContext('2d'), i;
  x.clearRect(0, 0, w, h);
  for (i = 0; i < 19; i++) {
    var ox = rand(30, w - 30), oy = rand(30, h - 30);
    crack(x, ox, oy, rand(45, 190), 'rgba(12,15,18,' + rand(0.46, 0.78) + ')', rand(1.1, 3.2));
    if (i % 3 === 0) { x.save(); x.globalAlpha = 0.16; x.fillStyle = '#9aa3a7'; x.beginPath(); x.ellipse(ox + 8, oy + 5, rand(8, 22), rand(4, 11), rand(0, 3), 0, TAU); x.fill(); x.restore(); }
  }
  return c;
}
function carPaintTone(base, f) {
  return 'rgb(' + MN(255, MO(base[0] * f)) + ',' + MN(255, MO(base[1] * f)) + ',' + MN(255, MO(base[2] * f)) + ')';
}
function rustPatch(x, cx, cy, r, col, a, seed) {
  x.save(); x.fillStyle = col; x.globalAlpha = a;
  for (var k = 0; k < 6; k++) {
    var ang = seed * 1.9 + k * 2.4, d = r * (0.18 + 0.36 * ((k * 3 + seed) % 4) / 3);
    x.beginPath();
    x.ellipse(cx + MC(ang) * d, cy + MS(ang) * d * 0.72, r * (0.42 + 0.24 * ((k + seed) % 3) / 2), r * (0.22 + 0.18 * ((k * 2 + seed) % 4) / 3), ang * 0.7, 0, TAU);
    x.fill();
  }
  x.restore();
}
function texCarPaint(base, opt) {
  opt = opt || {};
  var w = 512, h = 512, c = cvs(w, h), x = c.getContext('2d'), i;
  var gr = x.createLinearGradient(0, 0, w, h);
  gr.addColorStop(0, carPaintTone(base, 0.88)); gr.addColorStop(0.42, carPaintTone(base, 1.03)); gr.addColorStop(1, carPaintTone(base, 0.78));
  x.fillStyle = gr; x.fillRect(0, 0, w, h);
  // sun-bleached panels and old repaint patches
  for (i = 0; i < 9; i++) {
    x.save(); x.globalAlpha = rand(0.035, 0.10);
    x.fillStyle = i % 3 === 0 ? carPaintTone(base, 1.28) : (i % 3 === 1 ? carPaintTone(base, 0.64) : '#b8ad96');
    x.fillRect(rand(-30, w - 70), rand(-20, h - 60), rand(70, 210), rand(32, 130)); x.restore();
  }
  for (i = 0; i < 130; i++) blob(x, rand(0, w), rand(0, h), rand(8, 38), MR() < 0.52 ? carPaintTone(base, 1.12) : carPaintTone(base, 0.8), rand(0.04, 0.12), i);
  // water streaks and wiped grime
  for (i = 0; i < 28; i++) drip(x, rand(0, w), rand(0, h * 0.55), rand(35, 150), rand(2, 8), MR() < 0.65 ? '40,34,29' : '84,83,71', rand(0.04, 0.14));
  // scuffed primer and long scratches
  for (i = 0; i < 38; i++) {
    var sx = rand(0, w), sy = rand(0, h), ll = rand(20, 145), ang = rand(-0.35, 0.35);
    x.strokeStyle = i % 4 === 0 ? 'rgba(196,184,157,' + rand(0.16, 0.38) + ')' : 'rgba(28,24,22,' + rand(0.12, 0.34) + ')';
    x.lineWidth = rand(0.6, 2.2); x.beginPath(); x.moveTo(sx, sy); x.lineTo(sx + MC(ang) * ll, sy + MS(ang) * ll); x.stroke();
  }
  // chipped paint rings fading into primer then rust
  var rustN = opt.rust || 30;
  for (i = 0; i < rustN; i++) {
    var lowbias = i < rustN * 0.68;
    var cx = rand(0, w), cy = lowbias ? rand(h * 0.42, h) : rand(0, h * 0.55);
    var rr = rand(6, 30) + (i % 7 === 0 ? rand(8, 20) : 0);
    rustPatch(x, cx, cy, rr * 1.58, '#a79a85', rand(0.08, 0.19), i);
    rustPatch(x, cx + rand(-3, 3), cy + rand(-3, 3), rr * 1.25, i % 3 ? '#60402d' : '#6b4630', rand(0.35, 0.62), i + 3);
    rustPatch(x, cx + rand(-3, 3), cy + rand(-3, 3), rr * 0.76, '#402a20', rand(0.38, 0.66), i + 5);
    if (i % 3 === 0) rustPatch(x, cx + rand(-3, 3), cy + rand(-3, 3), rr * 0.34, '#241b17', rand(0.34, 0.62), i + 7);
    if (i % 3 === 0) drip(x, cx + rand(-rr, rr), cy, rand(24, 90), rand(1.5, 5), '82,51,32', rand(0.10, 0.28));
  }
  for (i = 0; i < 190; i++) {
    var px = rand(0, w), py = rand(0, h), pr = rand(0.6, 2.6);
    x.fillStyle = MR() < 0.55 ? 'rgba(98,58,36,' + rand(0.18, 0.48) + ')' : 'rgba(193,183,161,' + rand(0.12, 0.32) + ')';
    x.fillRect(px, py, pr, pr * rand(0.5, 1.3));
  }
  // road grime at the sill and a few pale oxidation blooms
  var dirt = x.createLinearGradient(0, h * 0.68, 0, h);
  dirt.addColorStop(0, 'rgba(32,30,26,0)'); dirt.addColorStop(1, 'rgba(27,27,23,0.62)');
  x.fillStyle = dirt; x.fillRect(0, h * 0.68, w, h * 0.32);
  for (i = 0; i < 11; i++) blob(x, rand(0, w), rand(h * 0.12, h * 0.6), rand(12, 34), '#a4a594', rand(0.03, 0.09), 900 + i);
  grain(c, 14); return c;
}
function texCarGlass() {
  var w = 512, h = 512, c = cvs(w, h), x = c.getContext('2d');
  for (var k = 0; k < 4; k++) {
    var ox = (k % 2) * 256, oy = MF(k / 2) * 256, i, cx = ox + 128, cy = oy + 132;
    var g = x.createLinearGradient(ox, oy, ox + 256, oy + 256);
    g.addColorStop(0, k === 3 ? '#0b1115' : '#243842'); g.addColorStop(0.46, k === 3 ? '#1a282f' : '#55717a'); g.addColorStop(1, '#152229');
    x.fillStyle = g; x.fillRect(ox, oy, 256, 256);
    for (i = 0; i < 16; i++) blob(x, rand(ox, ox + 256), rand(oy, oy + 256), rand(8, 42), MR() < 0.5 ? '#8ea6ac' : '#142026', rand(0.06, 0.19), k * 31 + i);
    for (i = 0; i < 8; i++) drip(x, rand(ox, ox + 256), rand(oy, oy + 92), rand(30, 120), rand(2, 8), '25,35,38', rand(0.1, 0.3));
    if (k === 0) {
      x.strokeStyle = 'rgba(205,226,230,0.48)'; x.lineWidth = 1.35;
      for (i = 0; i < 5; i++) { var a = i * 1.3 + 0.3; x.beginPath(); x.moveTo(cx, cy); x.lineTo(cx + MC(a) * rand(75, 160), cy + MS(a) * rand(55, 130)); x.stroke(); }
    } else if (k === 1) {
      x.fillStyle = 'rgba(4,8,10,0.92)'; x.beginPath(); x.moveTo(cx - 18, cy - 12); x.lineTo(cx + 14, cy - 28); x.lineTo(cx + 38, cy + 3); x.lineTo(cx + 24, cy + 25); x.lineTo(cx + 36, cy + 48); x.lineTo(cx - 4, cy + 54); x.lineTo(cx - 24, cy + 30); x.lineTo(cx - 43, cy + 12); x.closePath(); x.fill();
      x.strokeStyle = 'rgba(209,231,236,0.62)'; x.lineWidth = 1.5;
      for (i = 0; i < 12; i++) { var b = i / 12 * TAU + rand(-0.16, 0.16); x.beginPath(); x.moveTo(cx + MC(b) * 22, cy + MS(b) * 22); x.lineTo(cx + MC(b + rand(-0.2, 0.2)) * rand(82, 145), cy + MS(b + rand(-0.2, 0.2)) * rand(82, 145)); x.stroke(); }
    } else if (k === 2) {
      x.fillStyle = 'rgba(9,15,18,0.82)'; x.beginPath(); x.moveTo(ox + 154, oy + 150); x.lineTo(ox + 201, oy + 118); x.lineTo(ox + 239, oy + 136); x.lineTo(ox + 228, oy + 185); x.lineTo(ox + 247, oy + 224); x.lineTo(ox + 191, oy + 242); x.lineTo(ox + 150, oy + 205); x.closePath(); x.fill();
      x.strokeStyle = 'rgba(199,222,228,0.44)'; x.lineWidth = 1.2;
      for (i = 0; i < 7; i++) { var c2 = i * 0.9 + 0.2; x.beginPath(); x.moveTo(ox + 165, oy + 158); x.lineTo(ox + 194 + MC(c2) * 65, oy + 143 + MS(c2) * 70); x.stroke(); }
    } else {
      x.fillStyle = 'rgba(3,6,8,0.9)'; x.beginPath(); x.moveTo(ox + 88, oy + 142); x.lineTo(ox + 122, oy + 96); x.lineTo(ox + 181, oy + 110); x.lineTo(ox + 206, oy + 90); x.lineTo(ox + 225, oy + 166); x.lineTo(ox + 192, oy + 190); x.lineTo(ox + 205, oy + 232); x.lineTo(ox + 136, oy + 224); x.lineTo(ox + 104, oy + 183); x.closePath(); x.fill();
      x.strokeStyle = 'rgba(188,211,220,0.34)'; x.lineWidth = 1.2;
      x.beginPath(); x.moveTo(ox + 76, oy + 112); x.lineTo(ox + 122, oy + 148); x.lineTo(ox + 178, oy + 246); x.stroke();
    }
    grain2Region(x, ox, oy, 256, 256, 7);
  }
  return c;
}
function grain2Region(x, ox, oy, w, h, amt) {
  var id = x.getImageData(ox, oy, w, h), d = id.data, i, n;
  for (i = 0; i < d.length; i += 4) { n = (MR() - 0.5) * amt; d[i] += n; d[i + 1] += n; d[i + 2] += n; }
  x.putImageData(id, ox, oy);
}
function texHazard() {
  var w = 256, h = 256, c = cvs(w, h), x = c.getContext('2d'), i;
  x.fillStyle = '#d8a12c'; x.fillRect(0, 0, w, h); x.fillStyle = '#1b1e21';
  for (i = -h; i < w + h; i += 64) {
    x.beginPath(); x.moveTo(i, 0); x.lineTo(i + 32, 0); x.lineTo(i + 32 + h, h); x.lineTo(i + h, h); x.closePath(); x.fill();
  }
  for (i = 0; i < 42; i++) blob(x, rand(0, w), rand(0, h), rand(8, 40), '#3a3428', rand(0.06, 0.22), i);
  grain(c, 15); return c;
}
function texSign(lines, opt) {
  opt = opt || {};
  var w = opt.w || 512, h = opt.h || 256, c = cvs(w, h), x = c.getContext('2d'), i;
  x.fillStyle = opt.bg || '#1c2328'; x.fillRect(0, 0, w, h);
  if (opt.border !== false) { x.strokeStyle = opt.bc || '#d8a12c'; x.lineWidth = MX(4, h * 0.035); x.strokeRect(h * 0.045, h * 0.045, w - h * 0.09, h - h * 0.09); }
  var n = lines.length, lh = h / (n + 0.9);
  for (i = 0; i < n; i++) {
    var fs = MF(lh * (i === 0 ? (opt.big === false ? 0.62 : 0.82) : 0.46));
    var f = 'bold ' + fs + 'px "Microsoft YaHei","PingFang SC","Noto Sans CJK SC",sans-serif';
    x.font = f;
    while (x.measureText(lines[i]).width > w * 0.86 && fs > 8) { fs -= 2; x.font = 'bold ' + fs + 'px "Microsoft YaHei","PingFang SC","Noto Sans CJK SC",sans-serif'; }
    x.fillStyle = i === 0 ? (opt.fg || '#f2e6c8') : (opt.fg2 || '#c9a24a');
    x.textAlign = 'center'; x.textBaseline = 'middle'; x.fillText(lines[i], w / 2, lh * (i + 0.55));
  }
  for (i = 0; i < 26; i++) blob(x, rand(0, w), rand(0, h), rand(10, 50), '#3c443c', rand(0.05, 0.18), i);
  for (i = 0; i < 12; i++) drip(x, rand(0, w), rand(0, h * 0.3), rand(30, 120), rand(3, 12), '90,62,36', rand(0.08, 0.24));
  grain(c, 10); return c;
}

function rndTex(base, rx, ry) {
  var t = base.clone(); t.repeat.set(rx, ry); t.needsUpdate = true; return t;
}
function std(o) { return new THREE.MeshStandardMaterial(o); }
function bas(o) { return new THREE.MeshBasicMaterial(o); }
function nrm(m, s) { return addNormal(m, s === undefined ? 0.3 : s); }

function buildTextures() {
  T.asphalt = mkTex(texAsphalt(), 1, 1);
  T.slab = mkTex(texSlab(), 1, 1);
  T.wall = mkTex(texWall(), 1, 1);
  T.plaster = mkTex(texPlaster(), 1, 1);
  T.roof = mkTex(texRoof(), 1, 1);
  T.rust = mkTex(texRust(), 1, 1);
  T.dirt = mkTex(texDirt(), 1, 1);
  T.metal = mkTex(texMetal(), 1, 1);
  T.wreck = mkTex(texWreck(), 1, 1);
  T.drum = mkTex(texDrum(), 1, 1);
  T.glass = mkTex(texGlass(), 1, 1);
  T.broken = mkTex(texBroken(), 1, 1);
  T.sky = mkTex(texSky(), 1, 1);
  T.tread = mkTex(texTread(), 1, 1);
  T.tile = mkTex(texTile(), 1, 1);
  T.crack = mkTex(texCrackDecal(), 1, 1);
  T.carGlass = mkTex(texCarGlass(), 1, 1);
  T.hazard = mkTex(texHazard(), 1, 1);
  T.glow = mkTex(texRadial([[0, 'rgba(255,255,255,0.96)'], [0.32, 'rgba(255,255,255,0.36)'], [1, 'rgba(255,255,255,0)']]), 1, 1);
  T.oil = mkTex(texRadial([[0, 'rgba(9,10,11,0.78)'], [0.52, 'rgba(15,14,13,0.38)'], [1, 'rgba(18,18,18,0)']]), 1, 1);
  T.puddle = mkTex(texRadial([[0, 'rgba(134,192,230,0.66)'], [0.58, 'rgba(92,146,184,0.32)'], [1, 'rgba(68,108,140,0)']]), 1, 1);
}

function buildSky() {
  var sky = new THREE.Mesh(new THREE.SphereGeometry(82, 28, 14), bas({ map: T.sky, side: THREE.BackSide, depthWrite: false, fog: false }));
  sky.position.set(0, 0, 0); world.add(sky);
  // far city silhouettes beyond the impound walls
  [[-27, -13, 11, 8.5, 5.0], [26, -11, 12, 9.4, 5.5], [-29, 5, 13, 7.6, 5.0], [27, 9, 11, 8.2, 5.0], [1, -29, 26, 10.5, 5.2], [-18, 27, 13, 8.2, 5.0], [19, 28, 16, 9.3, 5.0]].forEach(function (b, bi) {
    ib(b[0], b[3] / 2, b[1], b[2], b[3], b[4], 0, 0, 0, bi % 2 ? 0x17222b : 0x111a22);
    // sparse lit windows on the inward face
    for (var k = 0; k < 4; k++) {
      var wx = b[0] - b[2] * 0.25 + k * b[2] * 0.16;
      var wy = b[3] * (0.48 + 0.11 * (k % 3));
      var zFace = b[1] + (b[1] > 15 ? -b[4] / 2 - 0.02 : (b[1] < -15 ? b[4] / 2 + 0.02 : 0));
      if (zFace) ib(wx, wy, zFace, 0.42, 0.55, 0.04, 0, 0, 0, k % 2 ? 0xc39a66 : 0x8ca6ad);
    }
  });
}

function buildMaterials() {
  MT.asphalt = nrm(std({ map: rndTex(T.asphalt, 10, 9.5), color: 0x8f9aa3, roughness: 0.95, metalness: 0.02 }), 0.35);
  MT.slab = nrm(std({ map: rndTex(T.slab, 4.2, 4.6), color: 0xb0b7b9, roughness: 0.78, metalness: 0.05 }), 0.42);
  MT.dirt = nrm(std({ map: rndTex(T.dirt, 3.2, 6.6), color: 0x9a968c, roughness: 0.96, metalness: 0.02 }), 0.35);
  MT.tile = nrm(std({ map: rndTex(T.tile, 2.2, 4.4), color: 0xb6beb8, roughness: 0.82, metalness: 0.04 }), 0.3);
  MT.receptionTile = nrm(std({ map: rndTex(T.tile, 1.8, 1.45), color: 0xb2bab4, roughness: 0.82, metalness: 0.04 }), 0.3);
  MT.wall = nrm(std({ map: rndTex(T.wall, 2.4, 1.35), color: 0xa9b6be, roughness: 0.76, metalness: 0.12 }), 0.38);
  MT.plaster = nrm(std({ map: rndTex(T.plaster, 1.7, 1.25), color: 0xa6aca4, roughness: 0.92, metalness: 0.02 }), 0.34);
  MT.roof = nrm(std({ map: rndTex(T.roof, 2.2, 2.0), color: 0x9aa6ad, roughness: 0.72, metalness: 0.34, side: THREE.DoubleSide }), 0.38);
  MT.rust = nrm(std({ map: rndTex(T.rust, 1, 1), color: 0xb79a82, roughness: 0.88, metalness: 0.22 }), 0.4);
  MT.metal = nrm(std({ map: rndTex(T.metal, 1, 1), color: 0xb5bfc5, roughness: 0.5, metalness: 0.55 }), 0.24);
  MT.glass = std({ map: T.glass, color: 0x9fbcd0, roughness: 0.17, metalness: 0.28, emissive: 0x283f4d, emissiveIntensity: 0.55 });
  MT.window = std({ map: T.broken, color: 0x9fc4d8, roughness: 0.26, metalness: 0.22, emissive: 0x6a98b7, emissiveMap: T.broken, emissiveIntensity: 0.72 });
  MT.carGlass = std({ map: T.carGlass, color: 0xa7bec4, roughness: 0.24, metalness: 0.18, emissive: 0x17252c, emissiveIntensity: 0.35, side: THREE.DoubleSide });
  MT.carVoid = bas({ color: 0x070b0e, side: THREE.DoubleSide });
  MT.tread = nrm(std({ map: rndTex(T.tread, 2.4, 2.2), color: 0xa9b3b8, roughness: 0.62, metalness: 0.36 }), 0.32);
  MT.hazard = nrm(std({ map: rndTex(T.hazard, 1, 1), color: 0xd9d4c4, roughness: 0.72, metalness: 0.08 }), 0.25);
  MT.drum = nrm(std({ map: T.drum, color: 0xffffff, roughness: 0.66, metalness: 0.34 }), 0.25);
  MT.oil = bas({ map: T.oil, transparent: true, opacity: 0.85, depthWrite: false });
  MT.crack = bas({ map: T.crack, transparent: true, opacity: 0.88, depthWrite: false });
  MT.puddle = std({ map: T.puddle, color: 0xa6cbe4, roughness: 0.05, metalness: 0.48, transparent: true, opacity: 0.78, depthWrite: false });
  MT.rubber = std({ color: 0x161a1d, roughness: 0.96, metalness: 0 });
  MT.dark = bas({ color: 0x04070a });
  MT.matte = std({ color: 0xffffff, roughness: 0.82, metalness: 0.13 });
  MT.cyl = std({ color: 0xffffff, roughness: 0.58, metalness: 0.36 });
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
function ib(x, y, z, sx, sy, sz, ry, rx, rz, color) { X.box.box(x, y, z, sx, sy, sz, ry, rx, rz, color); }
function cyl(x, y, z, r, h, ry, rx, rz, color) { X.cyl.add(mBox(x, y, z, r, h, r, ry, rx, rz), color); }
function buildInst() {
  _d = new THREE.Vector3(); _q = new THREE.Quaternion(); _p = new THREE.Vector3(); _up = new THREE.Vector3(0, 1, 0); _e = new THREE.Euler();
  X.box = makeInst(new THREE.BoxGeometry(1, 1, 1), MT.matte);
  X.cyl = makeInst(new THREE.CylinderGeometry(1, 1, 1, 10, 1), MT.cyl);
  var tg = new THREE.TorusGeometry(0.38, 0.17, 8, 18); tg.rotateX(MP / 2);
  X.tire = makeInst(tg, MT.rubber);
  X.drum = makeInst(new THREE.CylinderGeometry(1, 1, 1, 14, 1), MT.drum);
  U.props = [
    { kind: 'atlas-cabinet', x: -7.5, y: 0, z: 0.8, ry: MP / 2 },
    { kind: 'repair-workbench', x: 4.0, y: 0, z: -10.2, ry: 0 },
    { kind: 'repair-parts-rack', x: -14.5, y: 0, z: 1.4, ry: MP / 2 }
  ];
}
function fix(x, y, z, c, i, d) { fixtures.push({ p: new THREE.Vector3(x, y, z), c: c, i: i, d: d }); }
function plane(w, h, mat, x, y, z, ry, rx) {
  var m = new THREE.Mesh(new THREE.PlaneGeometry(w, h), mat);
  m.position.set(x, y, z); if (ry) m.rotation.y = ry; if (rx) m.rotation.x = rx;
  world.add(m); return m;
}
function decal(tex, x, y, z, w, d, color, op, blend) {
  var m = bas({ map: tex, color: color === undefined ? 0xffffff : color, transparent: true, opacity: op === undefined ? 1 : op, depthWrite: false, blending: blend ? THREE.AdditiveBlending : THREE.NormalBlending });
  var p = new THREE.Mesh(new THREE.PlaneGeometry(w, d), m);
  p.rotation.x = -MP / 2; p.position.set(x, y, z); world.add(p); return p;
}

function buildGround() {
  var i, yard = new THREE.Mesh(new THREE.PlaneGeometry(48, 46), MT.asphalt);
  yard.rotation.x = -MP / 2; yard.position.set(0, 0, 0); world.add(yard);

  var slab = new THREE.Mesh(new THREE.PlaneGeometry(16, 17.6), MT.slab);
  slab.rotation.x = -MP / 2; slab.position.set(0, 0.02, -1.8); world.add(slab);

  var parts = new THREE.Mesh(new THREE.PlaneGeometry(9.25, 19.8), MT.dirt);
  parts.rotation.x = -MP / 2; parts.position.set(-13.025, 0.012, 3.5); world.add(parts);

  var office = new THREE.Mesh(new THREE.PlaneGeometry(6.4, 13.4), MT.tile);
  office.rotation.x = -MP / 2; office.position.set(11.6, 0.024, -2.0); world.add(office);

  var rec = new THREE.Mesh(new THREE.PlaneGeometry(5.0, 4.0), MT.receptionTile);
  rec.rotation.x = -MP / 2; rec.position.set(15.5, 0.028, 15.0); world.add(rec);

  // Cracked concrete in the front yard, patched in different directions.
  [[8.6, 14.6, 7.2, 4.0], [-1.6, 14.4, 7.0, 4.2], [-8.6, 9.2, 4.6, 3.4], [15.6, 9.0, 3.4, 3.2], [16.2, -11.6, 2.8, 4.0], [-15.0, -8.0, 4.0, 3.0]].forEach(function (c) {
    decal(T.crack, c[0], 0.012, c[1], c[2], c[3], 0xffffff, 0.9, false);
  });

  // Oil and coolant spills: workshop bays, front apron, shed and NE drum corner.
  [[-4.8, 2.5, 2.2, 1.5, 0.58], [2.3, -1.0, 2.4, 1.6, 0.55], [4.4, -7.1, 1.8, 1.25, 0.46], [-5.7, -7.7, 1.5, 1.4, 0.5], [6.3, 3.8, 1.6, 1.05, 0.47], [0.9, -3.2, 1.7, 1.3, 0.42], [-14.2, 4.0, 1.7, 1.2, 0.46], [4.1, 13.3, 2.5, 1.3, 0.56], [14.0, -15.2, 1.5, 0.85, 0.5], [9.3, 6.1, 1.4, 0.9, 0.4], [15.8, 7.8, 1.3, 1.0, 0.38]].forEach(function (o) {
    decal(T.oil, o[0], groundY(o[0], o[1]), o[1], o[2], o[3], 0xffffff, o[4], false);
  });

  // Wet spots: the lift platform pit, workshop aisle, front yard, shed and NE corner.
  [[-2.7, -3.7, 1.55, 1.75, 0.246, 0.72, 0.2], [-1.1, 2.4, 1.35, 0.95, 0.035, 0.62, 1.4], [0.4, 14.9, 2.0, 1.15, 0.036, 0.5, 2.6], [16.0, 8.6, 1.65, 1.15, 0.034, 0.56, 3.3], [-13.5, 8.0, 1.8, 1.25, 0.029, 0.58, 4.2], [-0.4, -12.1, 1.35, 0.9, 0.032, 0.42, 5.1], [13.8, -15.0, 1.45, 0.9, 0.032, 0.5, 0.9], [10.2, 10.2, 1.2, 0.75, 0.033, 0.38, 1.9]].forEach(function (p) {
    addPuddle(p[0], p[1], p[2], p[3], p[4], p[5], p[6]);
  });

  // Garage floor paint: two service bay outlines and door clear-zone hatching.
  var paintY = 0xc89b2e, pale = 0xbfc5bd;
  [-6.25, 0.05].forEach(function (lx) { ib(lx, 0.027, -3.3, 0.075, 0.009, 8.4, 0, 0, 0, paintY); });
  [-6.7, 1.15].forEach(function (lz) {
    ib(-3.1, 0.027, lz, 6.3, 0.009, 0.075, 0, 0, 0, paintY);
  });
  [1.0, 2.2, 3.4].forEach(function (lx) { ib(lx, 0.027, -3.3, 0.045, 0.008, 7.8, 0, 0, 0, pale); });
  decal(T.hazard, 0, 0.032, 4.55, 2.6, 0.42, 0xffffff, 0.78, false);
  decal(T.hazard, 0, 0.032, 6.15, 2.6, 0.28, 0xffffff, 0.72, false);
  decal(T.hazard, -1.8, 0.032, -9.6, 2.7, 0.34, 0xffffff, 0.7, false);
  decal(T.hazard, 7.35, 0.032, 6.0, 0.75, 1.55, 0xffffff, 0.72, false);

  // Parking bay around the front-yard wreck.
  [3.22, 5.58].forEach(function (lx) { ib(lx, 0.024, 11.95, 0.08, 0.008, 4.5, 0, 0, 0, paintY); });
  ib(4.4, 0.024, 14.2, 2.44, 0.008, 0.08, 0, 0, 0, paintY);
  // Tire stops, painted only (no collision, no hit).
  [3.6, 5.2].forEach(function (lx) { ib(lx, 0.035, 14.05, 0.55, 0.03, 0.12, 0, 0, 0, 0x9a7723); });
  // Walkway dashes along the east office corridor.
  for (i = 0; i < 9; i++) {
    if (i === 4) continue;
    ib(16.55, 0.022, -8.0 + i * 1.55, 0.10, 0.008, 0.62, 0, 0, 0, 0x8f9da4);
    ib(16.55, 0.022, -8.0 + i * 1.55, 0.06, 0.008, 0.38, 0, 0, 0, paintY);
  }
  // Shed bay marks under the canopy.
  [-4.5, -1.2, 2.4, 5.8, 9.4].forEach(function (lz) {
    ib(-13.4, 0.026, lz, 2.0, 0.008, 0.07, 0, 0, 0, 0x9b8040);
  });
}

function groundY(x, z) {
  if (x > -8.0 && x < 8.0 && z > -10.7 && z < 7.05) return 0.033;
  if (x > -17.65 && x < -8.4 && z > -6.4 && z < 13.4) return 0.025;
  if (x > 8.4 && x < 14.8 && z > -8.7 && z < 4.7) return 0.034;
  if (x > 13.0 && x < 18.0 && z > 13.0 && z < 17.0) return 0.035;
  return 0.017;
}

function addPuddle(x, z, w, d, y, op, ph) {
  var mat = MT.puddle.clone(); mat.opacity = op;
  var p = new THREE.Mesh(new THREE.PlaneGeometry(w, d), mat);
  p.rotation.x = -MP / 2; p.position.set(x, y, z); world.add(p);
  U.puddles.push({ o: p, base: op, ph: ph || 0 });
}

function buildPerimeter() {
  var matB = std({ map: rndTex(T.wall, 3.4, 1.3), color: 0x8f9ea6, roughness: 0.82, metalness: 0.16 });
  function edge(x0, x1, z0, z1) {
    var w = x1 - x0, d = z1 - z0, cx = (x0 + x1) / 2, cz = (z0 + z1) / 2;
    var m = new THREE.Mesh(new THREE.BoxGeometry(w, 3.05, d), matB);
    m.position.set(cx, 1.525, cz); world.add(m);
  }
  // Outside the walkable bounds: surfaces sit exactly on x=+-18 / z=+-17.
  edge(-18.3, 18.3, 17.0, 17.36);
  edge(-18.3, 18.3, -17.36, -17.0);
  edge(18.0, 18.36, -17.0, 17.0);
  edge(-18.36, -18.0, -17.0, 17.0);

  // Coping, posts, barbed wire and rust streaks.
  ib(0, 3.10, 17.18, 36.6, 0.10, 0.42, 0, 0, 0, 0x4a555c);
  ib(0, 3.10, -17.18, 36.6, 0.10, 0.42, 0, 0, 0, 0x4a555c);
  ib(18.18, 3.10, 0, 0.42, 0.10, 34.2, 0, 0, 0, 0x4a555c);
  ib(-18.18, 3.10, 0, 0.42, 0.10, 34.2, 0, 0, 0, 0x4a555c);
  var p;
  for (p = -17.4; p <= 17.5; p += 2.9) {
    ib(p, 3.27, 17.18, 0.10, 3.3, 0.10, 0, 0, 0, 0x394247);
    ib(p, 3.27, -17.18, 0.10, 3.3, 0.10, 0, 0, 0, 0x394247);
    ib(p + 0.45, 3.34, 17.19, 0.04, 0.04, 0.04, 0, 0, 0.4, 0x69737a);
    ib(p - 0.45, 3.34, -17.19, 0.04, 0.04, 0.04, 0, 0, -0.4, 0x69737a);
  }
  for (p = -15.6; p <= 15.7; p += 2.9) {
    ib(18.18, 3.27, p, 0.10, 3.3, 0.10, 0, 0, 0, 0x394247);
    ib(-18.18, 3.27, p, 0.10, 3.3, 0.10, 0, 0, 0, 0x394247);
  }
  // Razor wire strands, thin instanced rods along the walls.
  [3.38, 3.50, 3.62].forEach(function (wy, wi) {
    ib(0, wy, 17.19, 36.2, 0.022, 0.022, 0, 0, 0.02 * wi, 0x7b858b);
    ib(0, wy, -17.19, 36.2, 0.022, 0.022, 0, 0, -0.02 * wi, 0x7b858b);
    ib(18.19, wy, 0, 0.022, 0.022, 34.0, 0, 0.02 * wi, 0, 0x7b858b);
    ib(-18.19, wy, 0, 0.022, 0.022, 34.0, 0, -0.02 * wi, 0, 0x7b858b);
  });
  // Sealed main gate behind spawn: purely visual, bounds still do the blocking.
  var gate = new THREE.Mesh(new THREE.BoxGeometry(4.6, 3.35, 0.12), std({ map: rndTex(T.metal, 2.6, 1.7), color: 0x4c5c64, roughness: 0.58, metalness: 0.42 }));
  gate.position.set(9.5, 1.675, 16.91); world.add(gate);
  for (var gy = 0.28; gy < 3.25; gy += 0.29) {
    ib(9.5, gy, 16.84, 4.46, 0.034, 0.035, 0, 0, 0, 0x89959b);
  }
  [6.98, 12.02].forEach(function (gx) { ib(gx, 1.8, 16.82, 0.22, 3.6, 0.28, 0, 0, 0, 0x394247); });
  ib(9.5, 3.35, 16.82, 5.1, 0.18, 0.3, 0, 0, 0, 0x30393f);
  ib(9.5, 0.23, 16.80, 4.52, 0.18, 0.06, 0, 0, 0, 0xc49726);
  [7.55, 8.65, 10.35, 11.45].forEach(function (gx) { ib(gx, 0.23, 16.80, 0.44, 0.17, 0.065, 0.5, 0, 0, 0x1b1e21); });
}

function buildWalls() {
  var O = MAP.obstacles || [], i, o, w, d, cx, cz;
  for (i = 0; i < O.length; i++) {
    o = O[i];
    if (o.kind !== 'workshop-wall' && o.kind !== 'reception-wall' && o.kind !== 'office-wall' && o.kind !== 'office-partition') continue;
    w = o.maxX - o.minX; d = o.maxZ - o.minZ; cx = (o.minX + o.maxX) / 2; cz = (o.minZ + o.maxZ) / 2;
    var isShop = o.kind === 'workshop-wall';
    var mat = isShop ? MT.wall : MT.plaster;
    var mesh = new THREE.Mesh(new THREE.BoxGeometry(w, o.h, d), mat);
    mesh.position.set(cx, o.h / 2, cz); world.add(mesh);
    ib(cx, o.h + 0.035, cz, w + 0.035, 0.07, d + 0.035, 0, 0, 0, isShop ? 0x3d484f : 0x555b56);
    if (isShop) {
      ib(cx, 0.16, cz, w + 0.025, 0.32, d + 0.025, 0, 0, 0, 0x2e383f);
      // exposed steel patch straps at irregular heights
      if (o.maxX - o.minX > 2 || o.maxZ - o.minZ > 2) {
        ib(cx, 2.36, cz, w + 0.028, 0.075, d + 0.028, 0, 0, 0, 0x493b32);
      }
    } else {
      ib(cx, 0.13, cz, w + 0.018, 0.26, d + 0.018, 0, 0, 0, 0x4d514b);
    }
  }

  // Visual lintels above the passage gaps (all above head height; not obstacles, not hits).
  ib(0, 3.34, 7.2, 3.25, 0.42, 0.34, 0, 0, 0, 0x343d43);
  var shutter = new THREE.Mesh(new THREE.BoxGeometry(2.96, 0.62, 0.08), MT.metal);
  shutter.position.set(0, 2.98, 7.17); world.add(shutter);
  ib(0, 2.65, 7.12, 2.96, 0.09, 0.10, 0, 0, 0, 0xc89b2e);
  [-1.47, 1.47].forEach(function (sx) { ib(sx, 2.28, 7.14, 0.10, 1.1, 0.13, 0, 0, 0, 0x4b565c); });
  ib(-8.2, 3.38, 5.85, 0.4, 0.34, 2.3, 0, 0, 0, 0x3d484f);
  ib(-2.0, 3.38, -10.72, 3.0, 0.34, 0.4, 0, 0, 0, 0x3d484f);
  ib(8.2, 3.38, 6.0, 0.4, 0.34, 2.0, 0, 0, 0, 0x3d484f);
  ib(12.85, 2.61, 16.2, 0.31, 0.27, 1.66, 0, 0, 0, 0x747a74);
  // Office / reception visual lintels.
  ib(12.25, 2.58, -4.475, 1.52, 0.34, 0.28, 0, 0, 0, 0x888d87);
  ib(9.2, 2.58, 0.125, 1.66, 0.34, 0.27, 0, 0, 0, 0x888d87);
  ib(14.95, 2.58, -5.5, 0.32, 0.34, 1.84, 0, 0, 0, 0x888d87);
  ib(14.95, 2.58, 3.8, 0.32, 0.34, 1.84, 0, 0, 0, 0x888d87);

  // Door kick plates / worn edges.
  [[-1.54, 7.13, 0.11, 2.9, 0.13], [1.54, 7.13, 0.11, 2.9, 0.13]].forEach(function (q) {
    ib(q[0], 1.45, q[1], q[2], q[3], q[4], 0, 0, 0, 0xc59a2e);
  });
  // Reception room number plaque, painted stripe, and a bench-back mounted rail above head height.
  ib(15.4, 1.05, 13.03, 4.2, 0.13, 0.035, 0, 0, 0, 0xc59a2e);
  ib(15.4, 2.14, 13.04, 3.8, 0.07, 0.035, 0, 0, 0, 0x6f7773);
}

function addWindow(wx, wy, wz, ry, width, height, face) {
  var m = new THREE.Mesh(new THREE.PlaneGeometry(width, height), MT.window);
  m.position.set(wx, wy, wz); m.rotation.y = ry; world.add(m);
  // frame built in world space; face is the outward normal axis
  if (face === 'w' || face === 'e') {
    var fx = face === 'e' ? wx + 0.025 : wx - 0.025;
    ib(fx, wy, wz - width / 2 - 0.04, 0.07, height + 0.16, 0.09, 0, 0, 0, 0x252c31);
    ib(fx, wy, wz + width / 2 + 0.04, 0.07, height + 0.16, 0.09, 0, 0, 0, 0x252c31);
    ib(fx, wy + height / 2 + 0.045, wz, 0.07, 0.09, width + 0.17, 0, 0, 0, 0x252c31);
    ib(fx, wy - height / 2 - 0.045, wz, 0.07, 0.10, width + 0.17, 0, 0, 0, 0x252c31);
    ib(fx, wy, wz, 0.055, height + 0.1, 0.055, 0, 0, 0, 0x252c31);
  } else {
    var fz = face === 's' ? wz + 0.025 : wz - 0.025;
    ib(wx - width / 2 - 0.04, wy, fz, 0.09, height + 0.16, 0.07, 0, 0, 0, 0x252c31);
    ib(wx + width / 2 + 0.04, wy, fz, 0.09, height + 0.16, 0.07, 0, 0, 0, 0x252c31);
    ib(wx, wy + height / 2 + 0.045, fz, width + 0.17, 0.09, 0.07, 0, 0, 0, 0x252c31);
    ib(wx, wy - height / 2 - 0.045, fz, width + 0.17, 0.10, 0.07, 0, 0, 0, 0x252c31);
    ib(wx, wy, fz, 0.055, height + 0.1, 0.055, 0, 0, 0, 0x252c31);
  }
}

function buildWindows() {
  // Three smashed panes in the shared workshop / east-office wall, both faces.
  [-6.55, -2.15, 2.45].forEach(function (wz) {
    addWindow(7.986, 2.04, wz, -MP / 2, 1.55, 1.02, 'w');
    addWindow(8.416, 2.04, wz, MP / 2, 1.55, 1.02, 'e');
    // cool spill on the workshop floor below each window
    decal(T.glow, 6.2, 0.036, wz, 3.5, 2.2, 0x8fc4ea, 0.14, true);
  });
  // Reception: broken north/west windows visible from the front yard and both inside faces.
  addWindow(15.35, 1.93, 12.694, MP, 1.55, 1.05, 'n');
  addWindow(15.35, 1.93, 13.006, 0, 1.55, 1.05, 's');
  addWindow(12.694, 1.95, 14.2, -MP / 2, 1.55, 1.05, 'w');
  addWindow(13.006, 1.95, 14.2, MP / 2, 1.55, 1.05, 'e');
  decal(T.glow, 14.5, 0.04, 11.9, 3.2, 2.2, 0x8fc4ea, 0.11, true);
}

function buildColumns() {
  (MAP.obstacles || []).forEach(function (o) {
    if (o.kind !== 'lift-post' && o.kind !== 'column') return;
    var w = o.maxX - o.minX, d = o.maxZ - o.minZ, cx = (o.minX + o.maxX) / 2, cz = (o.minZ + o.maxZ) / 2, h = o.h;
    if (o.kind === 'lift-post') {
      ib(cx, 0.12, cz, 0.68, 0.24, 0.68, 0, 0, 0, 0x3f484e);
      ib(cx, h / 2 + 0.06, cz, 0.58, h - 0.30, 0.58, 0, 0, 0, 0x3e5562);
      ib(cx - 0.305, h / 2 + 0.08, cz, 0.045, h * 0.82, 0.16, 0, 0, 0, 0x26333b);
      ib(cx + 0.305, h / 2 + 0.08, cz, 0.045, h * 0.82, 0.16, 0, 0, 0, 0x26333b);
      ib(cx, h - 0.12, cz, 0.66, 0.20, 0.66, 0, 0, 0, 0x303a40);
      ib(cx, 2.42, cz, 0.665, 0.14, 0.665, 0, 0, 0, 0x26333b);
      ib(cx, 1.72, cz, 0.665, 0.09, 0.665, 0, 0, 0, 0x4b9179);
      var band = new THREE.Mesh(new THREE.BoxGeometry(0.655, 0.42, 0.655), MT.hazard);
      band.position.set(cx, 0.86, cz); world.add(band);
      // Small hydraulic hose bundle tucked against each lift post.
      cyl(cx + 0.19, 0.45, cz + 0.32, 0.028, 0.7, 0, 0, 0.12, 0x171d21);
      cyl(cx + 0.25, 0.45, cz + 0.31, 0.022, 0.7, 0, 0, 0.12, 0x982f24);
    } else {
      ib(cx, 0.12, cz, 0.68, 0.24, 0.68, 0, 0, 0, 0x535d62);
      ib(cx, h / 2 + 0.02, cz, 0.64, h - 0.22, 0.64, 0, 0, 0, 0x727c81);
      ib(cx - 0.19, h * 0.62, cz + 0.326, 0.16, h * 0.5, 0.018, 0, 0, 0, 0x4d4b45);
      ib(cx + 0.09, h * 0.35, cz + 0.326, 0.09, 0.42, 0.018, 0, 0, 0.3, 0x4b3a2e);
      ib(cx, h - 0.12, cz, 0.70, 0.22, 0.70, 0, 0, 0, 0x4b555b);
      var band2 = new THREE.Mesh(new THREE.BoxGeometry(0.655, 0.42, 0.655), MT.hazard);
      band2.position.set(cx, 0.86, cz); world.add(band2);
    }
  });
}

function tintHex(base, f) {
  return (MN(255, MO(base[0] * f)) << 16) | (MN(255, MO(base[1] * f)) << 8) | MN(255, MO(base[2] * f));
}
function carBaseMatrix(cx, cz, alongX) {
  var m = new THREE.Matrix4().makeRotationY(alongX ? 0 : MP / 2);
  m.setPosition(cx, 0, cz);
  return m;
}
function vBox(v, lx, ly, lz, sx, sy, sz, ry, rx, rz, color) {
  X.box.add(v.base.clone().multiply(mBox(lx, ly, lz, sx, sy, sz, ry || 0, rx || 0, rz || 0)), color);
}
function vCylRaw(v, lx, ly, lz, sx, sy, sz, rx, rz, color) {
  X.cyl.add(v.base.clone().multiply(mBox(lx, ly, lz, sx, sy, sz, 0, rx || 0, rz || 0)), color);
}
function carArch(cx, by, halfW, hh) {
  return [
    [cx - halfW, by], [cx - halfW * 0.79, by + hh * 0.5], [cx - halfW * 0.43, by + hh * 0.88],
    [cx, by + hh], [cx + halfW * 0.43, by + hh * 0.88], [cx + halfW * 0.79, by + hh * 0.5], [cx + halfW, by]
  ];
}
function extrudeCarBody(points, width, bevel) {
  var shape = new THREE.Shape(), i;
  shape.moveTo(points[0][0], points[0][1]);
  for (i = 1; i < points.length; i++) shape.lineTo(points[i][0], points[i][1]);
  shape.closePath();
  var g = new THREE.ExtrudeGeometry(shape, { depth: width, steps: 1, bevelEnabled: true, bevelSegments: 2, bevelSize: bevel, bevelThickness: bevel, curveSegments: 4 });
  g.translate(0, 0, -width / 2);
  return g;
}
function carGlassQuad(v, pts, variant, missing) {
  var buf = missing ? U.carVoidBuf : U.carGlassBuf, i;
  var col = variant % 2, row = MF(variant / 2) % 2, u0 = col * 0.5, v0 = row === 0 ? 0.5 : 0.0;
  var uv = [[u0, v0], [u0 + 0.5, v0], [u0 + 0.5, v0 + 0.5], [u0, v0 + 0.5]];
  for (i = 0; i < 4; i++) {
    var wp = new THREE.Vector3(pts[i][0], pts[i][1], pts[i][2]).applyMatrix4(v.base);
    buf.pos.push(wp.x, wp.y, wp.z);
    if (!missing) buf.uv.push(uv[i][0], uv[i][1]);
  }
  var idx = [0, 1, 2, 0, 2, 3];
  for (i = 0; i < 6; i++) (missing ? U.carVoidIdx : U.carGlassIdx).push(buf.pos.length / 3 - 4 + idx[i]);
}
function sidePane(v, pts, side, variant, missing) {
  var z = side * (v.W / 2 - (missing ? 0.018 : 0.011)), q = [], i;
  for (i = 0; i < 4; i++) q.push([pts[i][0], pts[i][1], z]);
  carGlassQuad(v, q, variant, missing);
}
function flushCarMeshes() {
  function add(buf, idx, mat, name) {
    if (!buf.pos.length) return;
    var g = new THREE.BufferGeometry();
    g.setAttribute('position', new THREE.Float32BufferAttribute(buf.pos, 3));
    if (buf.uv.length) g.setAttribute('uv', new THREE.Float32BufferAttribute(buf.uv, 2));
    g.setIndex(idx);
    g.computeVertexNormals();
    var m = new THREE.Mesh(g, mat); m.name = name; m.frustumCulled = false; world.add(m);
  }
  add(U.carGlassBuf, U.carGlassIdx, MT.carGlass, 'vehicle-glass-merged');
  add(U.carVoidBuf, U.carVoidIdx, MT.carVoid, 'vehicle-dark-openings');
}
function addVehicleWheel(v, lx, side, r, w, state, hub) {
  var z = side * (v.W / 2 - w / 2 - 0.011), vr;
  if (state === 'missing') {
    vCylRaw(v, lx, r * 0.69, z - side * 0.012, r * 0.45, w * 0.36, r * 0.45, MP / 2, 0, 0x3b2a21);
    vCylRaw(v, lx, r * 0.69, z - side * 0.028, r * 0.17, w * 0.23, r * 0.17, MP / 2, 0, 0x1e1c1b);
    return;
  }
  vr = state === 'flat' ? r * 0.71 : r;
  vCylRaw(v, lx, vr, z, r, w, vr, MP / 2, 0, 0x111518);
  vCylRaw(v, lx, vr, z, r * 0.86, w + 0.012, vr * 0.86, MP / 2, 0, 0x1b2023);
  if (hub !== 'none') {
    vCylRaw(v, lx, vr, z, r * 0.46, w + 0.016, vr * 0.46, MP / 2, 0, hub === 'rusty' ? 0x70533f : 0x60696c);
    vCylRaw(v, lx, vr, z, r * 0.17, w + 0.024, vr * 0.17, MP / 2, 0, 0x242a2d);
  } else {
    vCylRaw(v, lx, vr, z, r * 0.26, w + 0.014, vr * 0.26, MP / 2, 0, 0x2e2622);
  }
}
function carBody(v, type, paint, opts) {
  var width = v.W - 0.14, geo = extrudeCarBody(v.points, width, 0.035);
  var tex = mkTex(texCarPaint(paint, opts), 0.46, 0.46);
  var mat = std({ map: tex, color: 0xffffff, roughness: 0.83, metalness: 0.18 });
  var mesh = new THREE.Mesh(geo, mat);
  mesh.name = 'vehicle-body-' + type;
  mesh.position.set(v.cx, 0, v.cz); mesh.rotation.y = v.alongX ? 0 : MP / 2;
  world.add(mesh);
}
function seam(v, lx, y0, y1, side, color) {
  vBox(v, lx, (y0 + y1) / 2, side * (v.W / 2 - 0.011), 0.022, y1 - y0, 0.018, 0, 0, 0, color || 0x241f1c);
}
function handle(v, lx, ly, side, color) {
  vBox(v, lx, ly, side * (v.W / 2 - 0.011), 0.16, 0.038, 0.032, 0, 0, 0, color || 0x6e7677);
  vBox(v, lx - 0.02, ly + 0.02, side * (v.W / 2 - 0.004), 0.10, 0.016, 0.036, 0, 0, 0, 0x9aa09d);
}
function buildWrecks() {
  U.carGlassBuf = { pos: [], uv: [] }; U.carGlassIdx = [];
  U.carVoidBuf = { pos: [], uv: [] }; U.carVoidIdx = [];
  var cfgs = [
    { type: 'van', paint: [82, 98, 88], rust: 38, fade: 1.2 },
    { type: 'pickup', paint: [94, 66, 52], rust: 36, fade: 1.1 },
    { type: 'wagon', paint: [82, 95, 98], rust: 35, fade: 1.35 },
    { type: 'cabover', paint: [95, 63, 58], rust: 37, fade: 1.08 }
  ];
  (MAP.obstacles || []).filter(function (o) { return o.kind === 'wreck-shell'; }).forEach(function (o, wi) {
    var w = o.maxX - o.minX, d = o.maxZ - o.minZ, alongX = w > d, cfg = cfgs[wi % cfgs.length];
    var v = {
      o: o, cx: (o.minX + o.maxX) / 2, cz: (o.minZ + o.maxZ) / 2, L: MX(w, d), W: MN(w, d), h: o.h,
      alongX: alongX, type: cfg.type, paint: cfg.paint, base: null
    };
    v.base = carBaseMatrix(v.cx, v.cz, v.alongX);
    buildCarVisual(v, cfg);
  });
}

function buildShedFrames() {
  var stockCols = [0x4a5c64, 0x6e4b38, 0x3e4850, 0x76674c, 0x51493f, 0x7a593c];
  (MAP.obstacles || []).filter(function (o) { return o.kind === 'shed-frame'; }).forEach(function (o, fi) {
    var w = o.maxX - o.minX, d = o.maxZ - o.minZ, cx = (o.minX + o.maxX) / 2, cz = (o.minZ + o.maxZ) / 2, h = o.h;
    var longZ = d > w;
    var postX = cx + (w / 2 - 0.06) * -1, postX2 = cx + (w / 2 - 0.06);
    var step = 1.85, n = Math.max(2, Math.floor((d - 0.12) / step));
    for (var j = 0; j <= n; j++) {
      var pz = o.minZ + 0.06 + j * ((d - 0.12) / n);
      if (!longZ) {
        ib(postX, h / 2, pz, 0.11, h, 0.11, 0, 0, 0, 0x3c474e);
        ib(postX2, h / 2, pz, 0.11, h, 0.11, 0, 0, 0, 0x3c474e);
        ib(postX, h / 2, pz + 0.09, 0.54, h, 0.07, 0, 0, 0, 0x4a3d34);
        ib(postX2, h / 2, pz + 0.09, 0.54, h, 0.07, 0, 0, 0, 0x4a3d34);
      }
    }
    var levels = [0.18, 0.84, 1.50, 2.14, 2.72];
    levels.forEach(function (sy, li) {
      ib(cx, sy, cz, w - 0.12, 0.07, d - 0.14, 0, 0, 0, li % 2 ? 0x5b4739 : 0x4a3e35);
      if (li < levels.length - 1) {
        var nStock = Math.floor(d / 0.86);
        for (var s = 0; s < nStock; s++) {
          if ((s + li + fi) % 4 === 0) continue;
          var sz = o.minZ + 0.42 + s * 0.83;
          var sw = w * (0.34 + 0.08 * ((s + li) % 3));
          var sh = 0.24 + 0.07 * ((s * 3 + li) % 4);
          var sd = 0.44 + 0.09 * ((s + li * 2) % 3);
          var ox = ((s + li) % 2 ? -1 : 1) * (w * 0.08);
          ib(cx + ox, sy + 0.035 + sh / 2, sz, sw, sh, sd, 0.10 * ((s % 3) - 1), 0, 0, stockCols[(s + li + fi) % stockCols.length]);
          if ((s + li) % 3 === 0) ib(cx + ox, sy + 0.04 + sh + 0.025, sz, sw * 0.9, 0.045, sd * 0.9, 0.10 * ((s % 3) - 1), 0, 0, 0x9c7e4d);
        }
      }
    });
    ib(cx, h - 0.04, cz, w, 0.08, d, 0, 0, 0, 0x2e383e);
  });
}

function buildTireStacks() {
  (MAP.obstacles || []).filter(function (o) { return o.kind === 'tire-stack'; }).forEach(function (o, ti) {
    for (var k = 0; k < 3; k++) {
      X.tire.add(mBox(o.x, 0.17 + k * 0.35, o.z, 1, 1, 1, ti * 0.73 + k * 0.41, 0, 0), 0xffffff);
    }
  });
}

function buildDrums() {
  var cols = [0x71838a, 0x965c40, 0x566c74, 0x8c7152];
  var di = 0;
  (MAP.obstacles || []).filter(function (o) { return o.kind === 'oil-drum-cluster'; }).forEach(function (o) {
    var w = o.maxX - o.minX, d = o.maxZ - o.minZ, cx = (o.minX + o.maxX) / 2, cz = (o.minZ + o.maxZ) / 2;
    var ox = w / 2 - 0.26, oz = d / 2 - 0.26;
    [-1, 1].forEach(function (sx) {
      [-1, 1].forEach(function (sz) {
        var dx = cx + sx * ox, dz = cz + sz * oz;
        X.drum.add(mBox(dx, 0.55, dz, 0.24, 1.10, 0.24, di * 0.61, 0, 0), cols[di % cols.length]);
        cyl(dx, 1.125, dz, 0.065, 0.05, 0, 0, 0, 0x262d31);
        if (di % 3 === 0) ib(dx + 0.12, 0.89, dz - 0.10, 0.2, 0.04, 0.08, 0.3, 0, 0, 0x2a2f32);
        di++;
      });
    });
  });
}

function buildToolCart() {
  var cx = 7.56, cz = 2.15;
  [[cx - 0.22, cz - 0.54], [cx + 0.22, cz - 0.54], [cx - 0.22, cz + 0.54], [cx + 0.22, cz + 0.54]].forEach(function (w) {
    cyl(w[0], 0.07, w[1], 0.07, 0.08, 0, 0, 0, 0x111519);
  });
  ib(cx, 0.56, cz, 0.60, 0.86, 1.30, 0, 0, 0, 0x8a3d2d);
  ib(cx + 0.03, 1.00, cz, 0.66, 0.08, 1.38, 0, 0, 0, 0x343f46);
  for (var k = 0; k < 4; k++) {
    ib(7.248, 0.30 + k * 0.18, cz, 0.025, 0.145, 1.10, 0, 0, 0, k % 2 ? 0xa44932 : 0x93422f);
    ib(7.228, 0.30 + k * 0.18, cz, 0.028, 0.032, 0.62, 0, 0, 0, 0xb9c0c2);
  }
  ib(7.25, 0.95, cz - 0.42, 0.03, 0.09, 0.16, 0, 0, 0, 0xc59a2e);
  ib(7.25, 0.95, cz + 0.42, 0.03, 0.09, 0.16, 0, 0, 0, 0xc59a2e);
  ib(7.44, 0.83, cz + 0.67, 0.05, 0.05, 0.24, 0.24, 0, 0, 0x9aa3a7);
}

function buildScrapPiles() {
  var cols = [0x684a37, 0x7b563c, 0x4a555c, 0x3d474d, 0x806745, 0x5d4435];
  var levels = [0, 0, 0, 0, 1, 1, 1, 2, 2, 2];
  (MAP.obstacles || []).filter(function (o) { return o.kind === 'scrap-pile'; }).forEach(function (o, pi) {
    var w = o.maxX - o.minX, d = o.maxZ - o.minZ, cx = (o.minX + o.maxX) / 2, cz = (o.minZ + o.maxZ) / 2, h = o.h;
    for (var i = 0; i < 10; i++) {
      var sx = w * (0.26 + 0.22 * (((i * 13 + pi * 3) % 5) / 4));
      var sz = d * (0.24 + 0.24 * (((i * 7 + pi * 5) % 5) / 4));
      var sy = h * (0.24 + 0.24 * (((i * 5 + pi) % 4) / 3));
      var lev = levels[i];
      var fx = (((i * 11 + pi * 7) % 7) - 3) / 3;
      var fz = (((i * 17 + pi * 3) % 7) - 3) / 3;
      var x = cx + fx * MX(0, (w - sx) / 2 - 0.03);
      var z = cz + fz * MX(0, (d - sz) / 2 - 0.03);
      var y = sy / 2 + lev * h * 0.27;
      if (y + sy / 2 > h) y = h - sy / 2;
      ib(x, y, z, sx, sy, sz, 0.16 * (((i + pi) % 5) - 2), 0.1 * (((i * 2 + pi) % 3) - 1), 0, cols[(i + pi) % cols.length]);
    }
    // bent pipes / axles
    for (var q = 0; q < 3; q++) {
      var py2 = h * (0.38 + q * 0.13);
      var col = q === 1 ? 0x8a5a36 : 0x4a555c;
      if (d >= w) {
        var px = cx + (((q + pi) % 2) ? 1 : -1) * w * 0.12;
        var rz = cz + ((q % 2) ? 1 : -1) * d * 0.04;
        cyl(px, py2, rz, 0.045 + q * 0.012, MN(d * 0.82, d - 0.12), 0, MP / 2, 0, col);
      } else {
        var pz2 = cz + ((q % 2) ? 1 : -1) * d * 0.13;
        var rx = cx + ((q + pi) % 2 ? 1 : -1) * w * 0.04;
        cyl(rx, py2, pz2, 0.045 + q * 0.012, MN(w * 0.82, w - 0.12), 0, 0, MP / 2, col);
      }
    }
  });
}

function carVan(v, cfg) {
  var p = [[-1.88, 0.43]];
  p = p.concat(carArch(-1.28, 0.43, 0.52, 0.48));
  p = p.concat(carArch(1.28, 0.43, 0.52, 0.48));
  p = p.concat([[1.86, 0.43], [1.87, 0.82], [1.83, 1.00], [1.60, 1.12], [1.46, 1.22], [0.78, 2.48], [0.50, 2.64], [0.05, 2.69], [-1.45, 2.68], [-1.72, 2.55], [-1.83, 2.38], [-1.85, 1.50], [-1.84, 0.78]]);
  v.points = p; carBody(v, 'van', v.paint, { rust: cfg.rust });
  // cracked windshield + stripped/missing door glass
  carGlassQuad(v, [[1.433, 1.29, -0.72], [1.433, 1.29, 0.72], [0.849, 2.442, 0.64], [0.849, 2.442, -0.64]], 1, false);
  var cabWin = [[1.00, 1.42], [0.66, 2.32], [0.08, 2.34], [0.08, 1.42]];
  sidePane(v, cabWin, -1, 2, false);
  sidePane(v, cabWin, 1, 1, false);
  var bx = -1.915;
  carGlassQuad(v, [[bx, 1.73, -0.66], [bx, 1.73, -0.10], [bx, 2.35, -0.10], [bx, 2.35, -0.66]], 2, false);
  carGlassQuad(v, [[bx, 1.73, 0.10], [bx, 1.73, 0.66], [bx, 2.35, 0.66], [bx, 2.35, 0.10]], 3, true);
  // bent bumpers, grille slats, mismatched dead lamps, plates
  vBox(v, 1.886, 0.53, 0, 0.15, 0.15, 1.56, 0, 0, 0.035, 0x4b504e);
  vBox(v, -1.892, 0.54, 0, 0.14, 0.15, 1.55, 0, 0, -0.02, 0x654c39);
  vBox(v, 1.875, 0.78, 0, 0.06, 0.17, 0.66, 0, 0, 0, 0x161c1f);
  for (var gs = 0; gs < 4; gs++) vBox(v, 1.907, 0.72 + gs * 0.04, 0, 0.018, 0.018, 0.58, 0, 0, 0, 0x596165);
  vBox(v, 1.862, 0.855, -0.57, 0.065, 0.17, 0.27, 0, 0, 0.01, 0xa7a180);
  vBox(v, 1.862, 0.855, 0.57, 0.065, 0.17, 0.27, 0, 0, -0.02, 0x443a31);
  vBox(v, 1.862, 0.855, -0.72, 0.072, 0.20, 0.055, 0, 0, 0, 0x22282a);
  vBox(v, 1.862, 0.855, 0.42, 0.072, 0.20, 0.055, 0, 0, 0, 0x22282a);
  vBox(v, -1.887, 1.07, -0.60, 0.06, 0.19, 0.22, 0, 0, 0, 0x7d2f24);
  vBox(v, -1.887, 1.07, 0.60, 0.06, 0.19, 0.22, 0, 0, 0, 0x3d1d1a);
  vBox(v, 1.914, 0.53, 0, 0.022, 0.115, 0.34, 0, 0, 0, 0xa8a38f);
  vBox(v, -1.976, 0.57, 0, 0.022, 0.115, 0.34, 0, 0, 0, 0x777566);
  // raised hood skin, door seams and handles
  vBox(v, 1.63, 1.185, 0, 0.43, 0.036, 1.24, 0, 0, 0.105, tintHex(v.paint, 1.22));
  [1.08, 0.16, -0.15, -1.58].forEach(function (sx, si) { seam(v, sx, si > 0 && si < 3 ? 0.49 : 0.47, si === 1 || si === 2 ? 2.36 : (si === 0 ? 1.35 : 2.38), -1, 0x261f1b); seam(v, sx, si > 0 && si < 3 ? 0.49 : 0.47, si === 1 || si === 2 ? 2.36 : (si === 0 ? 1.35 : 2.38), 1, 0x261f1b); });
  [-1, 1].forEach(function (sd) { handle(v, 0.28, 1.30, sd, sd < 0 ? 0x676f70 : 0x594b3d); handle(v, -0.38, 1.29, sd, 0x5d5b50); });
  // wheels: one flat, one stripped to the drum
  addVehicleWheel(v, -1.28, -1, 0.415, 0.27, 'flat', 'rusty');
  addVehicleWheel(v, -1.28, 1, 0.415, 0.27, 'ok', 'rusty');
  addVehicleWheel(v, 1.28, -1, 0.415, 0.27, 'ok', 'ok');
  addVehicleWheel(v, 1.28, 1, 0.415, 0.27, 'missing', 'none');
}

function carPickup(v, cfg) {
  var p = [[-2.00, 0.48]];
  p = p.concat(carArch(-1.30, 0.48, 0.54, 0.50));
  p = p.concat(carArch(1.30, 0.48, 0.54, 0.50));
  p = p.concat([[1.98, 0.48], [1.99, 0.92], [1.94, 1.18], [1.72, 1.30], [1.06, 1.40], [0.52, 2.02], [0.36, 2.08], [-0.30, 2.09], [-0.48, 2.00], [-0.64, 1.48], [-0.70, 1.38], [-1.94, 1.38], [-1.98, 1.28], [-1.99, 0.82]]);
  v.points = p; carBody(v, 'pickup', v.paint, { rust: cfg.rust });
  carGlassQuad(v, [[1.068, 1.445, -0.72], [1.068, 1.445, 0.72], [0.569, 2.013, 0.64], [0.569, 2.013, -0.64]], 2, false);
  var door = [[0.88, 1.51], [0.56, 1.96], [0.02, 1.99], [-0.02, 1.51]];
  sidePane(v, door, -1, 1, false);
  sidePane(v, door, 1, 2, false);
  var quarter = [[-0.09, 1.51], [-0.09, 1.985], [-0.24, 1.99], [-0.24, 1.51]];
  sidePane(v, quarter, -1, 0, false);
  sidePane(v, quarter, 1, 3, true);
  carGlassQuad(v, [[-0.655, 1.535, -0.62], [-0.655, 1.535, 0.62], [-0.504, 2.015, 0.54], [-0.504, 2.015, -0.54]], 3, false);
  // bumpers, grille, lamps, plates
  vBox(v, 1.946, 0.65, 0, 0.16, 0.17, 1.58, 0, 0, 0.03, 0x4a4d4b);
  vBox(v, -1.958, 0.66, 0, 0.15, 0.16, 1.58, 0, 0, -0.025, 0x644a36);
  vBox(v, 1.931, 0.96, 0, 0.055, 0.20, 0.66, 0, 0, 0, 0x151b1e);
  for (var gs = 0; gs < 4; gs++) vBox(v, 1.964, 0.90 + gs * 0.045, 0, 0.016, 0.02, 0.58, 0, 0, 0, 0x596165);
  vBox(v, 1.923, 1.035, -0.56, 0.06, 0.17, 0.27, 0, 0, 0.02, 0xaaa58a);
  vBox(v, 1.923, 1.035, 0.56, 0.06, 0.17, 0.27, 0, 0, -0.02, 0x443a31);
  vBox(v, 1.977, 0.72, 0, 0.022, 0.115, 0.35, 0, 0, 0, 0xa39d88);
  vBox(v, -1.997, 1.09, 0, 0.022, 0.12, 0.35, 0, 0, 0, 0x787362);
  // popped hood, door seams/handles, tailgate hardware
  vBox(v, 1.40, 1.415, 0, 0.52, 0.038, 1.28, 0, 0, 0.12, tintHex(v.paint, 1.20));
  [1.04, -0.29].forEach(function (sx) { [-1, 1].forEach(function (sd) { seam(v, sx, 0.51, sx < 0 ? 1.99 : 1.38, sd, 0x241c18); handle(v, sx - 0.24, 1.39, sd, sd < 0 ? 0x6e7372 : 0x5a4b3d); }); });
  [-1.80, -1.28, -0.82].forEach(function (sx) { [-1, 1].forEach(function (sd) { vBox(v, sx, 1.36, sd * 0.895, 0.11, 0.12, 0.03, 0, 0, 0, 0x5d5142); }); });
  vBox(v, -1.992, 1.03, 0, 0.045, 0.075, 0.30, 0, 0, 0, 0x777d7d);
  vBox(v, -1.995, 1.20, 0, 0.026, 0.06, 0.74, 0, 0, 0, 0x3d322b);
  // tall rusted ladder rack / cargo cage fills the old full-cover height
  var rackCol = [0x4a3b31, 0x594635, 0x403a35, 0x5b4333];
  [-1.86, -0.82].forEach(function (rx, ri) {
    [-1, 1].forEach(function (sd) {
      vBox(v, rx, 2.04, sd * 0.75, 0.075, 1.30, 0.075, 0, 0, ri ? 0.025 : -0.018, rackCol[(ri + (sd > 0 ? 1 : 0)) % rackCol.length]);
      vBox(v, rx, 2.685, sd * 0.75, 0.10, 0.095, 0.10, 0, 0, 0, 0x392f29);
    });
  });
  vBox(v, -1.34, 2.705, -0.75, 1.13, 0.072, 0.072, 0, 0, 0.018, 0x584231);
  vBox(v, -1.34, 2.705, 0.75, 1.13, 0.072, 0.072, 0, 0, -0.02, 0x4a3d34);
  [-1.86, -1.34, -0.82].forEach(function (rx, ri) { vBox(v, rx, 2.705, 0, 0.07, 0.07, 1.55, 0, 0, 0, rackCol[ri % rackCol.length]); });
  vBox(v, -1.36, 1.55, 0.02, 0.86, 0.27, 1.16, 0.06, 0, -0.035, 0x5e5342);
  vBox(v, -1.52, 1.56, 0.02, 0.055, 0.31, 1.20, 0.06, 0, -0.035, 0x2c2c28);
  vBox(v, -1.18, 1.57, 0.02, 0.055, 0.31, 1.20, 0.06, 0, -0.035, 0x2f2d28);
  addVehicleWheel(v, -1.30, -1, 0.43, 0.28, 'flat', 'rusty');
  addVehicleWheel(v, -1.30, 1, 0.43, 0.28, 'ok', 'rusty');
  addVehicleWheel(v, 1.30, -1, 0.43, 0.28, 'ok', 'ok');
  addVehicleWheel(v, 1.30, 1, 0.43, 0.28, 'ok', 'none');
}

function carWagon(v, cfg) {
  var p = [[-1.96, 0.40]];
  p = p.concat(carArch(-1.30, 0.40, 0.54, 0.48));
  p = p.concat(carArch(1.30, 0.40, 0.54, 0.48));
  p = p.concat([[1.98, 0.40], [1.99, 0.82], [1.95, 1.00], [1.72, 1.10], [1.24, 1.16], [0.60, 2.10], [0.36, 2.18], [-1.32, 2.18], [-1.58, 2.10], [-1.92, 1.22], [-1.97, 1.10], [-1.98, 0.75]]);
  v.points = p; carBody(v, 'wagon', v.paint, { rust: cfg.rust });
  carGlassQuad(v, [[1.231, 1.223, -0.74], [1.231, 1.223, 0.74], [0.655, 2.069, 0.66], [0.655, 2.069, -0.66]], 0, false);
  var fw = [[0.93, 1.28], [0.59, 2.03], [0.02, 2.07], [0.02, 1.28]];
  var rw = [[-0.06, 1.28], [-0.06, 2.07], [-0.62, 2.08], [-0.85, 1.28]];
  var qw = [[-0.72, 1.28], [-0.70, 2.08], [-1.20, 2.08], [-1.58, 1.28]];
  sidePane(v, fw, -1, 1, false); sidePane(v, fw, 1, 0, false);
  sidePane(v, rw, -1, 0, false); sidePane(v, rw, 1, 2, false);
  sidePane(v, qw, -1, 3, false); sidePane(v, qw, 1, 3, true);
  carGlassQuad(v, [[-1.950, 1.320, -0.64], [-1.950, 1.320, 0.64], [-1.617, 2.050, 0.58], [-1.617, 2.050, -0.58]], 2, false);
  vBox(v, 1.958, 0.51, 0, 0.16, 0.15, 1.57, 0, 0, 0.03, 0x484b4c);
  vBox(v, -1.958, 0.52, 0, 0.15, 0.15, 1.57, 0, 0, -0.025, 0x5c5144);
  vBox(v, 1.945, 0.80, 0, 0.055, 0.17, 0.68, 0, 0, 0, 0x141a1d);
  for (var gs = 0; gs < 4; gs++) vBox(v, 1.978, 0.745 + gs * 0.035, 0, 0.016, 0.018, 0.60, 0, 0, 0, 0x566064);
  vBox(v, 1.934, 0.88, -0.56, 0.06, 0.17, 0.27, 0, 0, 0.015, 0xa7a184);
  vBox(v, 1.934, 0.88, 0.56, 0.06, 0.17, 0.27, 0, 0, -0.015, 0x423a32);
  vBox(v, -1.936, 0.96, -0.59, 0.06, 0.17, 0.23, 0, 0, 0, 0x7b3026);
  vBox(v, -1.936, 0.96, 0.59, 0.06, 0.17, 0.23, 0, 0, 0, 0x391f1b);
  vBox(v, 1.982, 0.57, 0, 0.022, 0.11, 0.34, 0, 0, 0, 0x9b9682);
  vBox(v, -1.993, 0.59, 0, 0.022, 0.11, 0.34, 0, 0, 0, 0x756f61);
  vBox(v, 1.48, 1.134, 0, 0.48, 0.036, 1.28, 0, 0, 0.14, tintHex(v.paint, 1.18));
  [1.12, 0.02, -0.72, -1.54].forEach(function (sx) {
    [-1, 1].forEach(function (sd) {
      seam(v, sx, 0.43, sx < -1.0 ? 2.14 : 1.16, sd, 0x241d1a);
      if (sx === 0.02 || sx === -0.72) handle(v, sx - 0.25, 1.09, sd, sd < 0 ? 0x677071 : 0x5a4d41);
    });
  });
  // roof rack with tarp roll, crate and strapped case
  [-1, 1].forEach(function (sd) {
    vBox(v, -0.45, 2.255, sd * 0.67, 1.56, 0.065, 0.065, 0, 0, 0, 0x4e4a44);
    [0.30, -0.10, -0.55, -0.98].forEach(function (rx) { vBox(v, rx, 2.225, sd * 0.67, 0.065, 0.10, 0.065, 0, 0, 0, 0x514540); });
  });
  [0.30, -0.10, -0.55, -0.98].forEach(function (rx) { vBox(v, rx, 2.265, 0, 0.07, 0.055, 1.40, 0, 0, 0, 0x4a443f); });
  vCylRaw(v, 0.05, 2.435, 0.02, 0.185, 1.08, 0.185, MP / 2, 0, 0x615747);
  vBox(v, 0.05, 2.435, 0.02, 0.045, 0.40, 1.10, 0, 0, 0, 0x302c27);
  vBox(v, -0.57, 2.39, -0.10, 0.76, 0.31, 0.98, 0.03, 0, 0, 0x5e5040);
  vBox(v, -0.57, 2.39, -0.10, 0.055, 0.34, 1.02, 0.03, 0, 0, 0x2d2c29);
  vBox(v, -0.30, 2.575, 0.12, 0.62, 0.17, 0.72, -0.04, 0, 0.015, 0x3f4c50);
  vBox(v, -0.30, 2.575, 0.12, 0.07, 0.20, 0.75, -0.04, 0, 0.015, 0x222829);
  addVehicleWheel(v, -1.30, -1, 0.405, 0.265, 'ok', 'rusty');
  addVehicleWheel(v, -1.30, 1, 0.405, 0.265, 'flat', 'rusty');
  addVehicleWheel(v, 1.30, -1, 0.405, 0.265, 'ok', 'ok');
  addVehicleWheel(v, 1.30, 1, 0.405, 0.265, 'ok', 'rusty');
}

function carCabover(v, cfg) {
  var p = [[-1.96, 0.43]];
  p = p.concat(carArch(-1.30, 0.43, 0.54, 0.47));
  p = p.concat(carArch(1.30, 0.43, 0.54, 0.47));
  p = p.concat([[1.98, 0.43], [1.99, 0.70], [1.95, 1.05], [1.86, 1.22], [1.72, 1.30], [1.26, 2.52], [1.04, 2.66], [0.70, 2.72], [-1.35, 2.70], [-1.66, 2.60], [-1.86, 2.38], [-1.95, 2.10], [-1.97, 1.30]]);
  v.points = p; carBody(v, 'cabover', v.paint, { rust: cfg.rust });
  carGlassQuad(v, [[1.728, 1.359, -0.76], [1.728, 1.359, 0.76], [1.304, 2.481, 0.70], [1.304, 2.481, -0.70]], 1, false);
  var frontPane = [[1.48, 1.46], [1.06, 2.43], [0.80, 2.46], [0.82, 1.46]];
  var slidePane = [[0.74, 1.46], [0.72, 2.46], [0.20, 2.50], [0.24, 1.46]];
  sidePane(v, frontPane, -1, 0, false); sidePane(v, frontPane, 1, 2, false);
  sidePane(v, slidePane, -1, 2, false); sidePane(v, slidePane, 1, 1, false);
  var bx = -2.014;
  carGlassQuad(v, [[bx, 1.68, -0.67], [bx, 1.68, -0.10], [bx, 2.40, -0.10], [bx, 2.40, -0.67]], 2, false);
  carGlassQuad(v, [[bx, 1.68, 0.10], [bx, 1.68, 0.67], [bx, 2.40, 0.67], [bx, 2.40, 0.10]], 3, true);
  vBox(v, 1.913, 0.54, 0, 0.15, 0.16, 1.58, 0, 0, 0.04, 0x4b504f);
  vBox(v, -1.958, 0.55, 0, 0.14, 0.15, 1.57, 0, 0, -0.025, 0x664832);
  vBox(v, 1.892, 0.84, 0, 0.06, 0.17, 0.66, 0, 0, 0, 0x171c1f);
  for (var gs = 0; gs < 4; gs++) vBox(v, 1.925, 0.78 + gs * 0.04, 0, 0.016, 0.018, 0.58, 0, 0, 0, 0x576064);
  vBox(v, 1.852, 1.00, -0.57, 0.07, 0.18, 0.27, 0, 0, 0.01, 0xa7a082);
  vBox(v, 1.852, 1.00, 0.57, 0.07, 0.18, 0.27, 0, 0, -0.02, 0x3e362e);
  vBox(v, 1.904, 0.58, 0, 0.022, 0.11, 0.34, 0, 0, 0, 0xa29c88);
  vBox(v, -1.984, 0.61, 0, 0.022, 0.11, 0.34, 0, 0, 0, 0x716c5f);
  vBox(v, -1.987, 1.05, 0, 0.04, 0.07, 0.32, 0, 0, 0, 0x807a68);
  vBox(v, -2.012, 1.33, 0, 0.025, 1.82, 0.036, 0, 0, 0, 0x221c19);
  [-1, 1].forEach(function (sd) {
    vBox(v, 1.80, 1.335, sd * 0.555, 0.34, 0.034, 1.06, 0, 0, 0.10, tintHex(v.paint, 1.19));
    vBox(v, -0.58, 1.08, sd * 0.586, 0.065, 0.18, 0.17, 0, 0, 0, sd < 0 ? 0x743128 : 0x341d1a);
  });
  [1.42, 0.78, 0.14].forEach(function (sx, si) {
    [-1, 1].forEach(function (sd) {
      seam(v, sx, 0.46, si === 0 ? 1.46 : 2.43, sd, 0x241c19);
      if (si === 1) handle(v, sx + 0.28, 1.32, sd, sd < 0 ? 0x697071 : 0x5a4a3d);
    });
  });
  addVehicleWheel(v, -1.30, -1, 0.405, 0.265, 'flat', 'rusty');
  addVehicleWheel(v, -1.30, 1, 0.405, 0.265, 'ok', 'rusty');
  addVehicleWheel(v, 1.30, -1, 0.405, 0.265, 'missing', 'none');
  addVehicleWheel(v, 1.30, 1, 0.405, 0.265, 'ok', 'ok');
}

function carSedanLow(v, cfg) {
  var p = [[-1.88, 0.29]];
  p = p.concat(carArch(-1.22, 0.29, 0.40, 0.36));
  p = p.concat(carArch(1.20, 0.29, 0.40, 0.36));
  p = p.concat([[1.86, 0.29], [1.87, 0.47], [1.82, 0.64], [1.66, 0.72], [0.55, 0.83], [0.16, 1.05], [-0.74, 1.07], [-1.20, 0.86], [-1.68, 0.81], [-1.83, 0.75], [-1.87, 0.53]]);
  v.points = p; carBody(v, 'sedan', v.paint, { rust: cfg.rust });
  carGlassQuad(v, [[0.535, 0.855, -0.72], [0.535, 0.855, 0.72], [0.176, 1.033, 0.67], [0.176, 1.033, -0.67]], 0, false);
  var fw = [[0.40, 0.865], [0.12, 1.025], [-0.30, 1.035], [-0.30, 0.865]];
  var rw = [[-0.38, 0.865], [-0.38, 1.035], [-0.70, 1.03], [-1.12, 0.865]];
  sidePane(v, fw, -1, 1, false); sidePane(v, fw, 1, 0, false);
  sidePane(v, rw, -1, 3, true); sidePane(v, rw, 1, 2, false);
  carGlassQuad(v, [[-0.745, 1.035, -0.65], [-0.745, 1.035, 0.65], [-1.165, 0.878, 0.60], [-1.165, 0.878, -0.60]], 2, false);
  vBox(v, 1.755, 0.365, 0, 0.14, 0.115, 1.50, 0, 0, 0.035, 0x4e5353);
  vBox(v, -1.755, 0.36, 0, 0.14, 0.11, 1.50, 0, 0, -0.022, 0x604c3b);
  vBox(v, 1.735, 0.535, 0, 0.055, 0.13, 0.64, 0, 0, 0, 0x141a1c);
  for (var gs = 0; gs < 3; gs++) vBox(v, 1.768, 0.50 + gs * 0.035, 0, 0.016, 0.014, 0.55, 0, 0, 0, 0x565f63);
  vBox(v, 1.722, 0.585, -0.55, 0.06, 0.125, 0.23, 0, 0, 0.012, 0xa9a385);
  vBox(v, 1.722, 0.585, 0.55, 0.06, 0.125, 0.23, 0, 0, -0.018, 0x443a31);
  vBox(v, -1.742, 0.625, -0.56, 0.06, 0.13, 0.23, 0, 0, 0, 0x772e25);
  vBox(v, -1.742, 0.625, 0.56, 0.06, 0.13, 0.23, 0, 0, 0, 0x381d1a);
  vBox(v, 1.807, 0.40, 0, 0.022, 0.085, 0.30, 0, 0, 0, 0x9b9581);
  vBox(v, -1.806, 0.40, 0, 0.022, 0.085, 0.30, 0, 0, 0, 0x766f60);
  vBox(v, 1.20, 0.785, 0, 0.50, 0.032, 1.20, 0, 0, 0.12, tintHex(v.paint, 1.2));
  [0.52, -0.34, -1.12].forEach(function (sx, si) {
    [-1, 1].forEach(function (sd) {
      seam(v, sx, 0.325, si === 0 ? 0.82 : 0.86, sd, 0x241f1c);
      if (si < 2) handle(v, sx - 0.27, 0.785, sd, sd < 0 ? 0x676f70 : 0x594b3f);
    });
  });
  addVehicleWheel(v, -1.22, -1, 0.292, 0.22, 'flat', 'rusty');
  addVehicleWheel(v, -1.22, 1, 0.292, 0.22, 'ok', 'rusty');
  addVehicleWheel(v, 1.20, -1, 0.292, 0.22, 'ok', 'ok');
  addVehicleWheel(v, 1.20, 1, 0.292, 0.22, 'missing', 'none');
}

function carFrontClip(v, cfg) {
  var p = [[-0.78, 0.30], [0.04, 0.30]];
  p = p.concat(carArch(0.38, 0.30, 0.34, 0.34));
  p = p.concat([[0.84, 0.30], [0.86, 0.55], [0.81, 0.72], [0.72, 0.79], [0.08, 0.86], [-0.42, 1.08], [-0.55, 1.07], [-0.64, 1.00], [-0.56, 0.90], [-0.68, 0.76], [-0.62, 0.62], [-0.73, 0.50], [-0.70, 0.38]]);
  v.points = p; carBody(v, 'front-clip', v.paint, { rust: cfg.rust });
  carGlassQuad(v, [[0.066, 0.895, -0.70], [0.066, 0.895, 0.70], [-0.384, 1.093, 0.60], [-0.384, 1.093, -0.60]], 2, false);
  var side = [[0.04, 0.89], [-0.30, 1.055], [-0.38, 1.055], [-0.38, 0.89]];
  sidePane(v, side, -1, 1, false);
  sidePane(v, side, 1, 2, false);
  // torn firewall / exposed dark cut edge and loose wiring
  vBox(v, -0.655, 0.64, 0, 0.085, 0.62, 1.25, 0, 0, 0, 0x1b1715);
  vBox(v, -0.60, 0.57, -0.34, 0.035, 0.26, 0.22, 0, 0, -0.15, 0x3d2c22);
  vCylRaw(v, -0.67, 0.82, 0.38, 0.018, 0.62, 0.018, 0, 0.55, 0x2a2521);
  vCylRaw(v, -0.66, 0.72, -0.44, 0.016, 0.54, 0.016, 0, -0.35, 0x642e23);
  vBox(v, 0.77, 0.38, 0, 0.14, 0.115, 1.42, 0, 0, -0.035, 0x4d5252);
  vBox(v, 0.765, 0.56, 0, 0.055, 0.135, 0.62, 0, 0, 0, 0x141a1d);
  for (var gs = 0; gs < 3; gs++) vBox(v, 0.798, 0.525 + gs * 0.037, 0, 0.016, 0.015, 0.53, 0, 0, 0, 0x586165);
  vBox(v, 0.752, 0.625, -0.53, 0.06, 0.13, 0.23, 0, 0, 0.015, 0xa8a183);
  vBox(v, 0.752, 0.625, 0.53, 0.06, 0.13, 0.23, 0, 0, -0.02, 0x42382f);
  vBox(v, 0.838, 0.425, 0, 0.022, 0.085, 0.28, 0, 0, 0, 0x97917d);
  vBox(v, 0.55, 0.812, 0, 0.48, 0.032, 1.16, 0, 0, 0.13, tintHex(v.paint, 1.18));
  seam(v, 0.52, 0.33, 0.81, -1, 0x241f1c); seam(v, 0.52, 0.33, 0.81, 1, 0x241f1c);
  handle(v, 0.24, 0.80, -1, 0x667071); handle(v, 0.24, 0.80, 1, 0x5a4a3d);
  addVehicleWheel(v, 0.38, -1, 0.292, 0.22, 'flat', 'rusty');
  addVehicleWheel(v, 0.38, 1, 0.292, 0.22, 'missing', 'none');
}

function buildCarVisual(v, cfg) {
  if (v.type === 'van') carVan(v, cfg);
  else if (v.type === 'pickup') carPickup(v, cfg);
  else if (v.type === 'wagon') carWagon(v, cfg);
  else if (v.type === 'cabover') carCabover(v, cfg);
  else if (v.type === 'sedan') carSedanLow(v, cfg);
  else if (v.type === 'front-clip') carFrontClip(v, cfg);
}

function buildCarRemnants() {
  var cfgs = [
    { type: 'sedan', paint: [102, 115, 100], rust: 34 },
    { type: 'front-clip', paint: [76, 86, 90], rust: 41 }
  ];
  (MAP.obstacles || []).filter(function (o) { return o.kind === 'car-remnant'; }).forEach(function (o, ci) {
    var w = o.maxX - o.minX, d = o.maxZ - o.minZ, alongX = w > d, cfg = cfgs[ci % cfgs.length];
    var v = {
      o: o, cx: (o.minX + o.maxX) / 2, cz: (o.minZ + o.maxZ) / 2, L: MX(w, d), W: MN(w, d), h: o.h,
      alongX: alongX, type: cfg.type, paint: cfg.paint, base: null
    };
    v.base = carBaseMatrix(v.cx, v.cz, v.alongX);
    buildCarVisual(v, cfg);
  });
  flushCarMeshes();
}

function buildEnginePallet() {
  var cx = -7.4, cz = -8.1;
  // Timber pallet
  for (var s = 0; s < 5; s++) ib(cx, 0.10, cz - 0.56 + s * 0.28, 1.14, 0.10, 0.19, 0, 0, 0, s % 2 ? 0x776443 : 0x67563b);
  [cz - 0.54, cz, cz + 0.54].forEach(function (rz) { ib(cx, 0.035, rz, 1.16, 0.07, 0.10, 0, 0, 0, 0x564733); });
  // Engine block, head, oil pan and accessories all inside 1.2 x 1.4 x 1.0.
  ib(cx, 0.39, cz - 0.02, 0.86, 0.36, 0.98, 0, 0, 0, 0x343e44);
  ib(cx, 0.66, cz - 0.02, 0.74, 0.24, 0.86, 0, 0, 0, 0x48545c);
  ib(cx, 0.82, cz - 0.02, 0.78, 0.10, 0.72, 0, 0, 0, 0x5d6870);
  ib(cx, 0.925, cz - 0.02, 0.66, 0.13, 0.60, 0, 0, 0, 0x8c3b2b);
  [cx - 0.22, cx, cx + 0.22].forEach(function (px, pi) {
    cyl(px, 0.985, cz + 0.27, 0.045, 0.04, 0, 0, 0, 0x909ba1);
    cyl(px, 0.94, cz - 0.32, 0.055, 0.12, 0, 0, 0, 0x6f7a80);
    ib(px, 0.57, cz + 0.43, 0.07, 0.16, 0.10, 0, 0, 0, pi === 1 ? 0x242c30 : 0x77838a);
  });
  cyl(cx - 0.34, 0.53, cz + 0.38, 0.14, 0.12, 0, 0, MP / 2, 0x59666d);
  cyl(cx + 0.31, 0.43, cz - 0.36, 0.11, 0.18, 0.5, 0, 0, 0x2c3439);
  cyl(cx - 0.26, 0.84, cz - 0.30, 0.018, 0.42, 0.7, 0.2, 0.25, 0x242a2e);
  // loose belt and a small parts tray
  ib(cx + 0.42, 0.30, cz + 0.22, 0.28, 0.15, 0.38, -0.2, 0, 0, 0x542f27);
  ib(cx - 0.38, 0.24, cz - 0.38, 0.26, 0.28, 0.24, 0.3, 0, 0, 0x465259);
}

function buildLowObstacles() {
  var O = MAP.obstacles || [], i, o;
  for (i = 0; i < O.length; i++) {
    o = O[i];
    if (o.kind === 'inspection-platform') {
      var w = o.maxX - o.minX, d = o.maxZ - o.minZ, cx = (o.minX + o.maxX) / 2, cz = (o.minZ + o.maxZ) / 2;
      var m = new THREE.Mesh(new THREE.BoxGeometry(w, o.h, d), MT.tread);
      m.position.set(cx, o.h / 2, cz); world.add(m);
      var py = o.h + 0.006;
      // hazard edge band, thin paint on the top perimeter
      [cx - w / 2 + 0.08, cx + w / 2 - 0.08].forEach(function (lx) {
        ib(lx, py, cz, 0.09, 0.008, d - 0.12, 0, 0, 0, 0xc59a2e);
        for (var k = 0; k < 7; k++) ib(lx, py + 0.003, cz - d / 2 + 0.35 + k * 0.47, 0.10, 0.008, 0.23, 0, 0, 0, 0x1b1e21);
      });
      [cz - d / 2 + 0.08, cz + d / 2 - 0.08].forEach(function (lz) {
        ib(cx, py, lz, w - 0.12, 0.008, 0.09, 0, 0, 0, 0xc59a2e);
        for (var k = 0; k < 7; k++) ib(cx - w / 2 + 0.36 + k * 0.46, py + 0.003, lz, 0.22, 0.008, 0.10, 0, 0, 0, 0x1b1e21);
      });
      // central drain slot and lifting hook holes
      ib(cx, py + 0.004, cz + d * 0.29, 0.86, 0.01, 0.12, 0, 0, 0, 0x12171a);
      for (var dg = 0; dg < 5; dg++) ib(cx - 0.32 + dg * 0.16, py + 0.005, cz + d * 0.29, 0.05, 0.01, 0.16, 0, 0, 0, 0x2d363b);
    } else if (o.kind === 'loading-step') {
      var w2 = o.maxX - o.minX, d2 = o.maxZ - o.minZ, cx2 = (o.minX + o.maxX) / 2, cz2 = (o.minZ + o.maxZ) / 2;
      var step = new THREE.Mesh(new THREE.BoxGeometry(w2, o.h, d2), MT.plaster);
      step.position.set(cx2, o.h / 2, cz2); world.add(step);
      ib(cx2 + w2 / 2 - 0.04, o.h + 0.006, cz2, 0.09, 0.01, d2 - 0.1, 0, 0, 0, 0xc59a2e);
      for (var s = 0; s < 5; s++) ib(cx2 + w2 / 2 - 0.04, o.h + 0.009, cz2 - d2 / 2 + 0.24 + s * 0.26, 0.10, 0.01, 0.13, 0, 0, 0, 0x1b1e21);
      ib(cx2, o.h - 0.025, cz2, w2 - 0.12, 0.025, 0.35, 0, 0, 0, 0x2e3539);
    }
  }
}

function roofSlab(x, y, z, w, d, rz, rx) {
  var m = new THREE.Mesh(new THREE.BoxGeometry(w, 0.10, d), MT.roof);
  m.position.set(x, y, z); if (rz) m.rotation.z = rz; if (rx) m.rotation.x = rx;
  world.add(m); return m;
}

function buildRoofs() {
  // Workshop wall plates and half-collapsed steel trusses.
  ib(0, 3.69, 7.12, 16.8, 0.16, 0.18, 0, 0, 0, 0x354148);
  ib(0, 3.69, -10.72, 16.8, 0.16, 0.18, 0, 0, 0, 0x354148);
  ib(-8.12, 3.69, -1.8, 0.18, 0.16, 17.6, 0, 0, 0, 0x354148);
  ib(8.12, 3.69, -1.8, 0.18, 0.16, 17.6, 0, 0, 0, 0x354148);
  [-9.35, -5.75, 1.35, 4.95].forEach(function (tz, ti) {
    ib(0, 3.94, tz, 16.7, 0.16, 0.16, 0, 0, 0, ti % 2 ? 0x3e4b52 : 0x37434a);
    ib(0, 4.39, tz, 16.7, 0.14, 0.15, 0, 0, 0, 0x46535a);
    for (var k = 0; k < 12; k++) {
      var wx = -7.6 + k * 1.38;
      var slant = k % 2 ? 0.62 : -0.62;
      ib(wx, 4.16, tz, 0.065, 0.72, 0.07, 0, 0, slant, k % 3 ? 0x58646a : 0x6c533f);
    }
    ib(-8.02, 4.16, tz, 0.14, 0.62, 0.14, 0, 0, 0, 0x39464d);
    ib(8.02, 4.16, tz, 0.14, 0.62, 0.14, 0, 0, 0, 0x39464d);
  });
  // Snapped center truss: west half intact, east half sagging.
  var tz2 = -2.15;
  ib(-3.75, 3.94, tz2, 9.1, 0.16, 0.17, 0, 0, 0, 0x39464d);
  ib(-3.75, 4.38, tz2, 9.1, 0.14, 0.15, 0, 0, 0, 0x46535a);
  for (var c = 0; c < 7; c++) {
    ib(-7.5 + c * 1.28, 4.16, tz2, 0.075, 0.68, 0.075, 0, 0, c % 2 ? 0.58 : -0.58, c % 2 ? 0x6c533f : 0x57636a);
  }
  ib(4.75, 3.55, tz2, 6.9, 0.17, 0.17, 0, 0, -0.14, 0x4b4c48);
  ib(4.6, 3.88, tz2, 6.3, 0.11, 0.12, 0, 0, -0.23, 0x6f4f38);
  ib(1.45, 3.74, tz2, 0.18, 0.42, 0.18, 0, 0, 0.2, 0x39464d);
  ib(7.65, 3.12, tz2, 0.20, 0.56, 0.2, 0, 0, -0.3, 0x4a4038);
  // Broken dangling strap and severed conduit beneath the collapse.
  ib(2.1, 3.10, tz2 + 0.12, 0.06, 1.18, 0.05, 0, 0, -0.34, 0x7c5d45);
  cyl(3.05, 3.44, tz2 - 0.14, 0.035, 0.95, 0, 0, 0.70, 0x242b2f);

  // Only part of the workshop still has roof sheeting; the middle is open to the sky.
  roofSlab(-4.15, 4.47, -7.15, 7.7, 5.9, 0.012, 0);
  roofSlab(5.25, 4.48, -8.65, 6.0, 3.75, -0.018, 0.01);
  roofSlab(-4.75, 4.47, 2.05, 6.55, 9.1, -0.014, -0.008);
  roofSlab(6.15, 4.46, 5.45, 3.75, 2.85, 0.025, 0.015);
  roofSlab(2.65, 4.04, -1.2, 2.65, 3.25, -0.17, 0.12);
  // corrugated ridge caps / flashing
  ib(-4.15, 4.54, -4.18, 7.65, 0.06, 0.16, 0, 0, 0.012, 0x59646a);
  ib(-4.75, 4.54, -2.52, 6.5, 0.06, 0.15, 0, 0, -0.014, 0x59646a);
  // patch rivets along intact eaves
  for (var rv = 0; rv < 8; rv++) {
    ib(-8.0 + rv * 2.25, 4.56, -10.05, 0.10, 0.07, 0.10, 0, 0, 0, 0x8d603a);
    ib(-8.0 + rv * 2.25, 4.56, -4.25, 0.10, 0.07, 0.10, 0, 0, 0, 0x6b523c);
  }

  // West parts shed: skeletal steel beams with worn, partly missing roof sheets.
  [-4.95, -1.2, 2.55, 6.3, 10.0, 13.15].forEach(function (sz, si) {
    ib(-13.4, 3.05, sz, 6.0, 0.14, 0.14, 0, 0, 0, si % 2 ? 0x4a3d34 : 0x3d464c);
    for (var q = 0; q < 4; q++) {
      ib(-15.65 + q * 1.52, 3.24, sz, 0.07, 0.48, 0.07, 0, 0, q % 2 ? 0.68 : -0.68, 0x66513d);
    }
  });
  [-16.38, -13.15, -10.42].forEach(function (bx) { ib(bx, 3.08, 4.0, 0.12, 0.16, 18.4, 0, 0, 0, 0x3a4246); });
  roofSlab(-14.75, 3.24, -0.45, 3.18, 9.15, 0.012, 0.012);
  roofSlab(-11.8, 3.24, -1.65, 2.68, 6.75, -0.022, 0);
  roofSlab(-14.75, 3.24, 8.72, 3.18, 9.05, -0.015, -0.01);
  roofSlab(-11.8, 3.24, 10.15, 2.68, 6.25, 0.018, 0.012);
  // torn, drooping sheet over the open bay
  roofSlab(-12.35, 3.07, 4.7, 1.85, 2.75, 0.18, 0.06);
  // hanging tarp / loose conduit at the south lip
  ib(-15.95, 2.55, 13.33, 0.04, 1.28, 0.05, 0, 0, 0.08, 0x56636a);
  ib(-13.25, 2.62, 13.35, 0.045, 1.2, 0.05, 0, 0, -0.12, 0x6e4d36);

  // Office roof slab and reception roof slab.
  var offRoof = new THREE.Mesh(new THREE.BoxGeometry(6.9, 0.16, 14.0), MT.roof);
  offRoof.position.set(11.75, 3.08, -2.0); world.add(offRoof);
  ib(11.75, 3.18, -8.96, 7.0, 0.12, 0.18, 0, 0, 0, 0x39454c);
  ib(11.75, 3.18, 4.96, 7.0, 0.12, 0.18, 0, 0, 0, 0x39454c);
  ib(15.17, 3.16, -2.0, 0.16, 0.14, 13.9, 0, 0, 0, 0x444c4e);
  var recRoof = new THREE.Mesh(new THREE.BoxGeometry(5.15, 0.16, 4.15), MT.roof);
  recRoof.position.set(15.5, 2.86, 15.0); world.add(recRoof);
  ib(15.5, 2.955, 13.0, 5.05, 0.08, 0.16, 0, 0, 0, 0x444c4e);
}

function addSign(lines, opt, w, h, x, y, z, ry) {
  var tex = mkTex(texSign(lines, opt), 1, 1);
  var mat = std({ map: tex, roughness: 0.78, metalness: 0.05, emissive: 0xffffff, emissiveMap: tex, emissiveIntensity: 0.14 });
  return plane(w, h, mat, x, y, z, ry || 0);
}

function buildSigns() {
  addSign(['ASHWORTH REPAIR YARD', '阿什沃斯汽修大院 · EST. 1978'], { bg: '#1a2429', fg: '#f1e2bf', fg2: '#d6a532', bc: '#bf9226', w: 768, h: 256 }, 4.15, 0.80, 4.92, 2.93, 7.438, 0);
  addSign(['RECEPTION / SECURITY', '门卫 · 接待处'], { bg: '#1f292b', fg: '#efe1bd', fg2: '#d3a84c', bc: '#8a7638', w: 512, h: 256 }, 2.75, 0.62, 15.35, 2.27, 12.684, MP);
  addSign(['SERVICE BAYS 01–02', '举升工位 · 禁止入内'], { bg: '#212a2c', fg: '#ece1c6', fg2: '#d5a43a', bc: '#6e806f', w: 512, h: 256 }, 2.75, 0.62, -5.72, 2.54, -10.575, 0);
  addSign(['高压危险', 'DANGER · HIGH VOLTAGE'], { bg: '#b78f20', fg: '#181a1a', fg2: '#29251a', bc: '#1a1b1a', w: 512, h: 256 }, 1.75, 0.50, 7.975, 2.37, -4.35, -MP / 2);
  addSign(['严禁烟火', 'NO SMOKING · OIL STORE'], { bg: '#252c2d', fg: '#eadcc0', fg2: '#db805e', bc: '#8d4035', w: 512, h: 256 }, 1.95, 0.50, 4.82, 2.42, 6.975, MP);
  // Hanging shed sign with backing board and rods.
  ib(-13.1, 2.62, 4.12, 2.64, 0.61, 0.065, 0, 0, 0, 0x1b2427);
  [-14.15, -12.05].forEach(function (hx) { cyl(hx, 2.97, 4.12, 0.022, 0.62, 0, 0, 0, 0x283136); });
  addSign(['PARTS & SALVAGE', '零件 · 轮胎 · 废料'], { bg: '#202a2c', fg: '#ecdfbf', fg2: '#d0a044', bc: '#957337', w: 512, h: 256 }, 2.5, 0.55, -13.1, 2.62, 4.158, 0);
  addSign(['OFFICE', '办公 · 调度'], { bg: '#24343a', fg: '#e7e1cd', fg2: '#b7c5bb', bc: '#698b91', w: 512, h: 256, big: false }, 0.93, 0.31, 15.117, 2.58, -5.5, MP / 2);
  addSign(['CHANGING', '更衣间'], { bg: '#26332f', fg: '#e6e2d0', fg2: '#aec4ad', bc: '#6b8b78', w: 512, h: 256, big: false }, 1.08, 0.34, 15.112, 2.36, -1.0, MP / 2);
  addSign(['STORE', '小库房'], { bg: '#302d29', fg: '#ece0c6', fg2: '#c7a168', bc: '#8d744c', w: 512, h: 256, big: false }, 0.93, 0.31, 15.117, 2.58, 3.8, MP / 2);
  addSign(['MAIN GATE SEALED', '主大门 · 永久封闭'], { bg: '#2b201b', fg: '#e9d5ac', fg2: '#d29151', bc: '#8b5d32', w: 512, h: 256 }, 2.5, 0.62, 9.5, 2.36, 16.812, MP);
  addSign(['易燃物品', 'FLAMMABLE · NO OPEN FLAME'], { bg: '#b58c20', fg: '#181a1a', fg2: '#2b261b', bc: '#1b1c1b', w: 512, h: 256, big: false }, 1.55, 0.53, 12.85, 1.96, -16.978, 0);
  addSign(['WRECK YARD', '报废车暂存区'], { bg: '#242b2d', fg: '#e3d8bc', fg2: '#b79865', bc: '#776341', w: 512, h: 256, big: false }, 1.95, 0.53, -3.2, 2.03, -16.978, 0);
}

function addHangingLamp(x, y, z, color, intensity, dist, opt) {
  opt = opt || {};
  var w = opt.w || 0.38, d = opt.d || 0.22, halo = opt.halo === undefined ? 0.27 : opt.halo;
  var mat = std({ color: 0xfff3da, emissive: color, emissiveIntensity: opt.e || 1.1, roughness: 0.34, metalness: 0.05 });
  var lens = new THREE.Mesh(new THREE.BoxGeometry(w, 0.055, d), mat);
  lens.position.set(x, y, z); world.add(lens);
  ib(x, y + 0.075, z, w + 0.12, 0.075, d + 0.12, 0, 0, 0, 0x273035);
  ib(x, y + 0.135, z, 0.12, 0.06, 0.12, 0, 0, 0, 0x424d53);
  var top = opt.top || 3.25;
  cyl(x, (y + top) / 2 + 0.07, z, 0.017, MX(0.06, top - y - 0.07), 0, 0, 0, 0x20282c);
  var sm = new THREE.SpriteMaterial({ map: T.glow, color: color, transparent: true, opacity: halo, blending: THREE.AdditiveBlending, depthWrite: false, fog: false });
  var spr = new THREE.Sprite(sm); spr.position.set(x, y, z); var hs = opt.hs || 1.55; spr.scale.set(hs, hs, 1); world.add(spr);
  fix(x, y, z, color, intensity, dist);
  return { mat: mat, spr: spr, base: halo, baseI: opt.e || 1.1 };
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
  ib(x + nx * 0.055, y, z + nz * 0.055, 0.36, 0.24, 0.24, ry, 0, 0, 0x272f34);
  ib(x + nx * 0.11, y - 0.075, z + nz * 0.11, 0.42, 0.045, 0.30, ry, 0, -0.18, 0x384348);
  var mat = std({ color: 0xfff4dc, emissive: color, emissiveIntensity: opt.e || 1.2, roughness: 0.32, metalness: 0.06 });
  var lens = new THREE.Mesh(new THREE.BoxGeometry(0.30, 0.075, 0.16), mat);
  lens.position.set(x + nx * 0.19, y - 0.04, z + nz * 0.19); lens.rotation.y = ry; world.add(lens);
  var halo = opt.halo === undefined ? 0.22 : opt.halo;
  var sm = new THREE.SpriteMaterial({ map: T.glow, color: color, transparent: true, opacity: halo, blending: THREE.AdditiveBlending, depthWrite: false, fog: false });
  var spr = new THREE.Sprite(sm); spr.position.set(x + nx * 0.24, y - 0.03, z + nz * 0.24);
  var hs = opt.hs || 2.05; spr.scale.set(hs, hs, 1); world.add(spr);
  if (opt.gw) groundGlow(opt.gx, opt.gz, opt.gw, opt.gd, color, opt.gop || 0.09);
  fix(x + nx * 0.30, y - 0.03, z + nz * 0.30, color, intensity, dist);
  return { mat: mat, spr: spr, base: halo, baseI: opt.e || 1.2 };
}

function addBeacon(x, y, z, color, spd, ph, size, intensity, halo) {
  halo = halo === undefined ? 0.38 : halo;
  var mat = std({ color: 0xffe1b0, emissive: color, emissiveIntensity: intensity, roughness: 0.32, metalness: 0.06 });
  var lens = new THREE.Mesh(new THREE.SphereGeometry(0.12, 12, 8), mat);
  lens.position.set(x, y, z); world.add(lens);
  ib(x, y - 0.10, z, 0.24, 0.10, 0.24, 0, 0, 0, 0x252d31);
  var sm = new THREE.SpriteMaterial({ map: T.glow, color: color, transparent: true, opacity: halo, blending: THREE.AdditiveBlending, depthWrite: false, fog: false });
  var spr = new THREE.Sprite(sm); spr.position.set(x, y, z); spr.scale.set(size, size, 1); world.add(spr);
  U.beacons.push({ mat: mat, spr: spr, baseI: intensity, baseH: halo, spd: spd, ph: ph });
}

function addFlick(lamp, spd, ph, amp) {
  U.flick.push({ mat: lamp.mat, spr: lamp.spr, baseI: lamp.baseI, base: lamp.base, spd: spd, ph: ph, amp: amp });
}

function buildLights() {
  // Workshop work lights and emergency lamps.
  var l1 = addHangingLamp(-4.2, 3.17, 4.5, 0xffb45c, 18, 14, { top: 3.92, w: 0.46, d: 0.22, halo: 0.26, hs: 1.8, e: 1.1 });
  addFlick(l1, 1.7, 0.2, 0.08);
  var l2 = addHangingLamp(4.4, 3.2, 4.7, 0xdcebff, 15, 13, { top: 3.92, w: 0.65, d: 0.18, halo: 0.28, hs: 1.9, e: 1.15 });
  U.tubeRow = { t: 0.4, mat: l2.mat, k: 1, spr: l2.spr, base: l2.base, baseI: l2.baseI };
  var l3 = addHangingLamp(-5.8, 3.05, -7.2, 0xffc17a, 13, 11, { top: 3.92, w: 0.44, d: 0.22, halo: 0.23, hs: 1.65, e: 1.08 });
  addFlick(l3, 7.4, 1.7, 0.15);
  var l4 = addHangingLamp(4.8, 3.1, -7.6, 0xc7ddff, 13, 12, { top: 3.92, w: 0.62, d: 0.18, halo: 0.26, hs: 1.8, e: 1.1 });
  addFlick(l4, 3.3, 2.6, 0.06);
  var l5 = addHangingLamp(1.3, 2.96, -0.55, 0xff7b45, 9, 9, { top: 3.88, w: 0.36, d: 0.24, halo: 0.3, hs: 1.55, e: 1.1 });
  addFlick(l5, 8.3, 0.7, 0.22);
  addBeacon(7.72, 3.02, -3.45, 0xff593a, 2.8, 0.3, 1.65, 0.95, 0.34);
  addBeacon(0.0, 3.0, 6.86, 0xff4b3a, 2.25, 1.5, 1.2, 0.85, 0.28);

  // Front-yard floods.
  var f1 = addWallFlood(-3.1, 3.08, 7.48, 0, 1, 0xffd7a2, 26, 20, { e: 1.25, halo: 0.22, hs: 2.1, gw: 12.0, gd: 8.5, gx: -2.2, gz: 10.2, gop: 0.10 });
  addFlick(f1, 2.1, 0.4, 0.055);
  addWallFlood(15.35, 2.68, 12.66, 0, -1, 0xffc47a, 19, 17, { e: 1.18, halo: 0.22, hs: 2.0, gw: 9.5, gd: 8.0, gx: 14.5, gz: 10.2, gop: 0.09 });
  var f3 = addHangingLamp(-12.6, 2.86, 10.6, 0xffb45c, 16, 14, { top: 3.27, w: 0.42, d: 0.25, halo: 0.27, hs: 1.85, e: 1.12 });
  addFlick(f3, 5.2, 1.1, 0.11);
  addWallFlood(9.5, 3.38, 16.78, 0, -1, 0xaecfff, 14, 14, { e: 1.2, halo: 0.2, hs: 1.95, gw: 8.0, gd: 7.0, gx: 9.5, gz: 13.4, gop: 0.08 });
  groundGlow(-12.2, 8.9, 9.0, 7.0, 0xffb45c, 0.075);

  // Parts shed work lamps.
  addHangingLamp(-14.6, 2.86, 1.6, 0xffb45c, 13, 11, { top: 3.22, w: 0.4, d: 0.22, halo: 0.24, hs: 1.6, e: 1.1 });
  var p2 = addHangingLamp(-14.8, 2.86, -3.4, 0xff9955, 11, 10, { top: 3.22, w: 0.4, d: 0.22, halo: 0.25, hs: 1.6, e: 1.08 });
  addFlick(p2, 6.8, 2.0, 0.16);
  addHangingLamp(-14.8, 2.86, 8.8, 0xffc57c, 10, 10, { top: 3.22, w: 0.42, d: 0.22, halo: 0.22, hs: 1.5, e: 1.05 });
  groundGlow(-5.4, -5.8, 8.0, 8.0, 0xffc17a, 0.05);

  // East corridor bulkheads and the three office/changing/store rooms.
  var e1 = addWallFlood(15.12, 2.56, -3.3, 1, 0, 0xb8d8ff, 11, 10, { e: 1.12, halo: 0.2, hs: 1.65, gw: 4.8, gd: 7.0, gx: 16.0, gz: -3.0, gop: 0.075 });
  addFlick(e1, 4.2, 0.7, 0.09);
  addWallFlood(15.12, 2.48, 2.25, 1, 0, 0xffb45c, 9, 8, { e: 1.08, halo: 0.17, hs: 1.45, gw: 4.2, gd: 5.4, gx: 16.0, gz: 2.2, gop: 0.065 });
  var oa = addHangingLamp(11.5, 2.76, -6.5, 0xffcb8a, 8, 6.5, { top: 3.0, w: 0.4, d: 0.2, halo: 0.18, hs: 1.15, e: 1.05 });
  addFlick(oa, 7.9, 1.1, 0.12);
  addHangingLamp(11.5, 2.76, -2.0, 0xcfe6dc, 5, 5.5, { top: 3.0, w: 0.38, d: 0.18, halo: 0.14, hs: 1.0, e: 0.95 });
  addHangingLamp(11.0, 2.76, 2.45, 0xffb86b, 7, 6.0, { top: 3.0, w: 0.38, d: 0.2, halo: 0.17, hs: 1.1, e: 1.05 });
  groundGlow(11.5, -6.3, 4.2, 3.4, 0xffcb8a, 0.045);
  groundGlow(11.0, 2.5, 4.0, 3.3, 0xffb86b, 0.04);

  // Reception lamp.
  var rec = addHangingLamp(15.5, 2.5, 15.0, 0xffc47a, 9, 7, { top: 2.8, w: 0.42, d: 0.22, halo: 0.22, hs: 1.3, e: 1.1 });
  addFlick(rec, 5.6, 2.3, 0.1);
  groundGlow(15.5, 15.0, 3.8, 3.2, 0xffc47a, 0.055);

  // North yard: two wall floods, office north bulkhead, NW perimeter lamp and NE hazard beacon.
  addWallFlood(-5.8, 3.05, -11.08, 0, -1, 0xcfe0ff, 17, 14, { e: 1.2, halo: 0.21, hs: 2.0, gw: 9.5, gd: 7.0, gx: -5.8, gz: -13.0, gop: 0.075 });
  var n2 = addWallFlood(4.2, 3.05, -11.08, 0, -1, 0xffc47a, 15, 13, { e: 1.14, halo: 0.21, hs: 1.95, gw: 8.0, gd: 6.8, gx: 4.2, gz: -13.0, gop: 0.07 });
  addFlick(n2, 3.8, 0.9, 0.06);
  addWallFlood(11.8, 2.66, -9.04, 0, -1, 0xb8d8ff, 10, 10, { e: 1.12, halo: 0.18, hs: 1.7, gw: 6.0, gd: 5.5, gx: 11.8, gz: -11.6, gop: 0.06 });
  addWallFlood(-14.8, 2.9, -16.88, 0, 1, 0xffb45c, 12, 12, { e: 1.1, halo: 0.2, hs: 1.8, gw: 7.5, gd: 6.5, gx: -14.8, gz: -14.4, gop: 0.065 });
  addBeacon(15.0, 2.68, -16.84, 0xff7f42, 3.1, 2.2, 1.55, 0.9, 0.32);
  groundGlow(0.0, -13.5, 10.0, 5.2, 0x9fb6d0, 0.04);
}

function buildFx() {
  var N = 190, pos = new Float32Array(N * 3), col = new Float32Array(N * 3), i, c;
  for (i = 0; i < N; i++) {
    if (i < N * 0.46) {
      pos[i * 3] = rand(-7.7, 7.7); pos[i * 3 + 1] = rand(0.3, 3.55); pos[i * 3 + 2] = rand(-10.2, 6.6);
      c = [0.72, 0.8, 0.88];
    } else {
      pos[i * 3] = rand(-17.4, 17.4); pos[i * 3 + 1] = rand(0.25, 4.1); pos[i * 3 + 2] = rand(-16.2, 16.2);
      c = [0.58, 0.67, 0.76];
    }
    col[i * 3] = c[0]; col[i * 3 + 1] = c[1]; col[i * 3 + 2] = c[2];
  }
  var g = new THREE.BufferGeometry();
  g.setAttribute('position', new THREE.BufferAttribute(pos, 3));
  g.setAttribute('color', new THREE.BufferAttribute(col, 3));
  var pm = new THREE.PointsMaterial({ map: T.glow, size: 0.11, sizeAttenuation: true, vertexColors: true, transparent: true, opacity: 0.38, depthWrite: false, blending: THREE.AdditiveBlending });
  var pts = new THREE.Points(g, pm); pts.frustumCulled = false; world.add(pts); U.dust = pts;
  var dg = new THREE.BufferGeometry(); dg.setAttribute('position', new THREE.BufferAttribute(new Float32Array(0), 3));
  U.dummyDust = new THREE.Points(dg, new THREE.PointsMaterial({ size: 0, transparent: true, opacity: 0 }));
  if (SM_FX) {
    SM_FX.dust = U.dust; SM_FX.fog = null;
    if (U.tubeRow) SM_FX.flicker.push(U.tubeRow);
    var node = { rotation: { z: 0 } }, zz = 0;
    Object.defineProperty(node.rotation, 'z', { get: function () { return zz; }, set: function (v) { zz = v; if (U.tick) U.tick(); } });
    SM_FX.sway.push({ __repairYard: true, node: node, base: 0, amp: 0, spd: 0, ph: 0 });
  }
  U.tick = tickRepair;
}

function rdn() { return typeof document !== 'undefined' && document.body && document.body.classList.contains('reduced-effects'); }

function freezeFx(state) {
  var i, f, b, p;
  if (state) {
    if (SM_FX) {
      SM_FX.dust = U.dummyDust;
      if (U.tubeRow) {
        for (i = SM_FX.flicker.length - 1; i >= 0; i--) if (SM_FX.flicker[i] === U.tubeRow) SM_FX.flicker.splice(i, 1);
      }
    }
    for (i = 0; i < U.flick.length; i++) { f = U.flick[i]; if (f.mat) f.mat.emissiveIntensity = f.baseI; if (f.spr) f.spr.material.opacity = f.base; }
    if (U.tubeRow) { U.tubeRow.mat.emissiveIntensity = U.tubeRow.baseI; U.tubeRow.spr.material.opacity = U.tubeRow.base; }
    for (i = 0; i < U.beacons.length; i++) { b = U.beacons[i]; b.mat.emissiveIntensity = b.baseI * 0.72; b.spr.material.opacity = b.baseH * 0.72; }
  } else {
    if (SM_FX) {
      SM_FX.dust = U.dust;
      if (U.tubeRow) { U.tubeRow.t = 0.35; SM_FX.flicker.push(U.tubeRow); }
    }
  }
  for (i = 0; i < U.puddles.length; i++) {
    p = U.puddles[i]; p.o.material.opacity = p.base; p.o.scale.set(1, 1, 1);
  }
}

function tickRepair() {
  var reduced = rdn();
  if (reduced !== U.frozen) { U.frozen = reduced; freezeFx(reduced); }
  if (reduced) return;
  U.t += 1 / 60; var t = U.t, i, f, k, b, p;
  for (i = 0; i < U.flick.length; i++) {
    f = U.flick[i];
    k = 1 - f.amp * (0.5 + 0.5 * MS(t * f.spd + f.ph) * MS(t * 0.39 + f.ph * 0.73));
    f.mat.emissiveIntensity = f.baseI * k;
    f.spr.material.opacity = f.base * (0.78 + 0.28 * k);
  }
  if (U.tubeRow) U.tubeRow.spr.material.opacity = U.tubeRow.base * (0.58 + 0.48 * MN(1.2, U.tubeRow.mat.emissiveIntensity));
  for (i = 0; i < U.beacons.length; i++) {
    b = U.beacons[i]; k = 0.5 + 0.5 * MS(t * b.spd + b.ph);
    b.mat.emissiveIntensity = b.baseI * (0.38 + 0.68 * k * k);
    b.spr.material.opacity = b.baseH * (0.42 + 0.64 * k);
  }
  for (i = 0; i < U.puddles.length; i++) {
    p = U.puddles[i];
    p.o.material.opacity = p.base * (0.88 + 0.09 * MS(t * 0.72 + p.ph) * MS(t * 0.21 + p.ph * 0.7));
    p.o.scale.x = 1 + 0.012 * MS(t * 1.25 + p.ph);
    p.o.scale.y = 1 + 0.012 * MC(t * 1.07 + p.ph * 0.6);
  }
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
        root.traverse(function (o) {
          if (o.isMesh) {
            o.castShadow = false; o.receiveShadow = false;
            if (o.material && o.material.map) o.material.map.anisotropy = 1;
            o.updateMatrix();
          }
        });
        world.add(root); U.propRoots.push(root);
      }, undefined, function () {});
    });
  }).catch(function () {});
}

function buildMap(ctx) {
  THREE = ctx.THREE; MAP = ctx.MAP; world = ctx.world; fixtures = ctx.fixtures; SM_FX = ctx.SM_FX || null;
  TAU = ctx.TAU; rand = ctx.rand; cvs = ctx.cvs; mkTex = ctx.mkTex; addNormal = ctx.addNormal; addHit = ctx.addHit;
  T = {}; MT = {}; X = {};
  U.t = 0; U.frozen = null; U.tick = null; U.beacons.length = 0; U.puddles.length = 0; U.flick.length = 0;
  U.dust = null; U.dummyDust = null; U.tubeRow = null; U.props = []; U.propRoots = [];
  if (SM_FX) { SM_FX.sway.length = 0; SM_FX.flicker.length = 0; SM_FX.dust = null; SM_FX.fog = null; }
  buildTextures();
  buildMaterials();
  buildInst();
  buildSky();
  buildGround();
  buildPerimeter();
  buildWalls();
  buildWindows();
  buildColumns();
  buildWrecks();
  buildShedFrames();
  buildTireStacks();
  buildDrums();
  buildToolCart();
  buildScrapPiles();
  buildCarRemnants();
  buildEnginePallet();
  buildLowObstacles();
  buildRoofs();
  buildSigns();
  buildLights();
  buildFx();
  X.box.flush(); X.cyl.flush(); X.tire.flush(); X.drum.flush();
  buildObstacleHits(ctx);
  buildProps();
}

function buildObstacleHits(ctx) {
  var O = MAP.obstacles || [], i, o, h, y0, m;
  var hitMat = new THREE.MeshBasicMaterial({ visible: false });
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
    world.add(m);
    ctx.addHit(m);
  }
}

  M["repair-yard"] = { id: "repair-yard", version: 1, data: DATA, build: buildMap };
})();
