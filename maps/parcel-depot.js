(function () {
  "use strict";
  var M = (window.__MAP_MODULES__ = window.__MAP_MODULES__ || {});
  var DATA = {
  "version": 1,
  "id": "parcel-depot",
  "name": "Ashworth Parcel Depot",
  "env": {
    "background": "#070d16",
    "fog": {
      "color": "#0d1724",
      "density": 0.0165
    },
    "ambient": {
      "color": "#33414f",
      "intensity": 0.64
    },
    "hemi": {
      "sky": "#5c7288",
      "ground": "#171a1d",
      "intensity": 0.52
    }
  },
  "play": {
    "playerBounds": {
      "minX": -19,
      "maxX": 19,
      "minZ": -17,
      "maxZ": 17
    },
    "enemyBounds": {
      "minX": -19,
      "maxX": 19,
      "minZ": -17,
      "maxZ": 17
    },
    "playerSpawn": {
      "x": 0.0,
      "y": 0,
      "z": 12.0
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
        "name": "nw-dock-yard",
        "weight": 2,
        "rect": {
          "minX": -16.4,
          "maxX": -11.6,
          "minZ": -15.6,
          "maxZ": -11.4
        }
      },
      {
        "name": "north-backlot",
        "weight": 2,
        "rect": {
          "minX": -2.2,
          "maxX": 2.4,
          "minZ": -16.8,
          "maxZ": -12.8
        }
      },
      {
        "name": "ne-cage-pile",
        "weight": 1,
        "rect": {
          "minX": 11.6,
          "maxX": 16.4,
          "minZ": -15.6,
          "maxZ": -11.4
        }
      },
      {
        "name": "east-freight-lane",
        "weight": 1,
        "rect": {
          "minX": 15.0,
          "maxX": 17.8,
          "minZ": -1.7,
          "maxZ": 1.7
        }
      },
      {
        "name": "west-dock-alley",
        "weight": 1,
        "rect": {
          "minX": -17.3,
          "maxX": -14.9,
          "minZ": -1.7,
          "maxZ": 1.7
        }
      }
    ],
    "obstacles": [
      {
        "type": "box",
        "kind": "pillar",
        "minX": -5.4,
        "maxX": -4.6,
        "minZ": -5.6,
        "maxZ": -4.8,
        "y0": 0,
        "h": 4.2
      },
      {
        "type": "box",
        "kind": "pillar",
        "minX": 3.4,
        "maxX": 4.2,
        "minZ": -5.6,
        "maxZ": -4.8,
        "y0": 0,
        "h": 4.2
      },
      {
        "type": "box",
        "kind": "pillar",
        "minX": -5.4,
        "maxX": -4.6,
        "minZ": -0.2,
        "maxZ": 0.6,
        "y0": 0,
        "h": 4.2
      },
      {
        "type": "box",
        "kind": "pillar",
        "minX": 5.0,
        "maxX": 5.8,
        "minZ": -0.2,
        "maxZ": 0.6,
        "y0": 0,
        "h": 4.2
      },
      {
        "type": "box",
        "kind": "pillar",
        "minX": -5.4,
        "maxX": -4.6,
        "minZ": 4.4,
        "maxZ": 5.2,
        "y0": 0,
        "h": 4.2
      },
      {
        "type": "box",
        "kind": "pillar",
        "minX": 2.2,
        "maxX": 3.0,
        "minZ": 4.6,
        "maxZ": 5.4,
        "y0": 0,
        "h": 4.2
      },
      {
        "type": "box",
        "kind": "gatehouse-wall",
        "minX": 2.0,
        "maxX": 2.4,
        "minZ": 7.0,
        "maxZ": 10.0,
        "y0": 0,
        "h": 3.2
      },
      {
        "type": "box",
        "kind": "gatehouse-wall",
        "minX": 6.6,
        "maxX": 7.0,
        "minZ": 7.0,
        "maxZ": 11.6,
        "y0": 0,
        "h": 3.2
      },
      {
        "type": "box",
        "kind": "gatehouse-wall",
        "minX": 2.0,
        "maxX": 7.0,
        "minZ": 11.6,
        "maxZ": 12.0,
        "y0": 0,
        "h": 3.2
      },
      {
        "type": "box",
        "kind": "gatehouse-doorstub",
        "minX": 2.0,
        "maxX": 3.6,
        "minZ": 7.0,
        "maxZ": 7.4,
        "y0": 0,
        "h": 3.4
      },
      {
        "type": "box",
        "kind": "hall-wall",
        "minX": -9.0,
        "maxX": 2.0,
        "minZ": 7.0,
        "maxZ": 7.4,
        "y0": 0,
        "h": 3.8
      },
      {
        "type": "box",
        "kind": "hall-wall",
        "minX": 7.0,
        "maxX": 9.0,
        "minZ": 7.0,
        "maxZ": 7.4,
        "y0": 0,
        "h": 3.8
      },
      {
        "type": "box",
        "kind": "hall-wall",
        "minX": -9.0,
        "maxX": -1.8,
        "minZ": -9.4,
        "maxZ": -9.0,
        "y0": 0,
        "h": 3.8
      },
      {
        "type": "box",
        "kind": "hall-wall",
        "minX": 1.8,
        "maxX": 13.0,
        "minZ": -9.4,
        "maxZ": -9.0,
        "y0": 0,
        "h": 3.8
      },
      {
        "type": "box",
        "kind": "chute-wall",
        "minX": -1.0,
        "maxX": 2.6,
        "minZ": -1.8,
        "maxZ": -1.0,
        "y0": 0,
        "h": 2.8
      },
      {
        "type": "box",
        "kind": "chute-wall",
        "minX": -0.6,
        "maxX": 0.2,
        "minZ": -6.2,
        "maxZ": -1.8,
        "y0": 0,
        "h": 2.8
      },
      {
        "type": "box",
        "kind": "office-wall",
        "minX": 8.6,
        "maxX": 9.0,
        "minZ": -9.0,
        "maxZ": -2.8,
        "y0": 0,
        "h": 3.0
      },
      {
        "type": "box",
        "kind": "office-wall",
        "minX": 8.6,
        "maxX": 9.0,
        "minZ": -1.2,
        "maxZ": 5.4,
        "y0": 0,
        "h": 3.0
      },
      {
        "type": "box",
        "kind": "office-wall",
        "minX": 12.6,
        "maxX": 13.0,
        "minZ": -9.0,
        "maxZ": -2.8,
        "y0": 0,
        "h": 3.0
      },
      {
        "type": "box",
        "kind": "office-wall",
        "minX": 12.6,
        "maxX": 13.0,
        "minZ": -1.2,
        "maxZ": 5.4,
        "y0": 0,
        "h": 3.0
      },
      {
        "type": "box",
        "kind": "office-wall",
        "minX": 9.0,
        "maxX": 13.0,
        "minZ": 5.0,
        "maxZ": 5.4,
        "y0": 0,
        "h": 3.0
      },
      {
        "type": "box",
        "kind": "office-partition",
        "minX": 9.0,
        "maxX": 11.0,
        "minZ": -5.2,
        "maxZ": -4.8,
        "y0": 0,
        "h": 2.8
      },
      {
        "type": "box",
        "kind": "office-partition",
        "minX": 10.8,
        "maxX": 12.6,
        "minZ": 0.8,
        "maxZ": 1.2,
        "y0": 0,
        "h": 2.8
      },
      {
        "type": "box",
        "kind": "truck-body",
        "minX": -14.2,
        "maxX": -12.2,
        "minZ": -7.2,
        "maxZ": -5.0,
        "y0": 0,
        "h": 3.4
      },
      {
        "type": "box",
        "kind": "truck-body",
        "minX": -14.2,
        "maxX": -12.2,
        "minZ": -1.1,
        "maxZ": 1.1,
        "y0": 0,
        "h": 3.4
      },
      {
        "type": "box",
        "kind": "truck-body",
        "minX": -14.2,
        "maxX": -12.2,
        "minZ": 5.0,
        "maxZ": 7.2,
        "y0": 0,
        "h": 3.4
      },
      {
        "type": "box",
        "kind": "truck-body",
        "minX": 5.4,
        "maxX": 9.4,
        "minZ": -15.3,
        "maxZ": -13.3,
        "y0": 0,
        "h": 3.2
      },
      {
        "type": "box",
        "kind": "dock-rack",
        "minX": -10.6,
        "maxX": -9.8,
        "minZ": -7.6,
        "maxZ": -4.6,
        "y0": 0,
        "h": 2.6
      },
      {
        "type": "box",
        "kind": "cage-cart",
        "minX": 5.8,
        "maxX": 7.0,
        "minZ": -9.0,
        "maxZ": -8.4,
        "y0": 0,
        "h": 1.8
      },
      {
        "type": "box",
        "kind": "parcel-locker",
        "minX": 10.8,
        "maxX": 12.6,
        "minZ": -9.0,
        "maxZ": -8.4,
        "y0": 0,
        "h": 2.0
      },
      {
        "type": "box",
        "kind": "pallet-stack",
        "minX": -10.6,
        "maxX": -9.4,
        "minZ": -15.4,
        "maxZ": -14.4,
        "y0": 0,
        "h": 1.0
      },
      {
        "type": "box",
        "kind": "pallet-stack",
        "minX": -8.0,
        "maxX": -6.8,
        "minZ": 10.0,
        "maxZ": 11.0,
        "y0": 0,
        "h": 1.0
      },
      {
        "type": "box",
        "kind": "pallet-stack",
        "minX": 16.2,
        "maxX": 17.4,
        "minZ": -4.6,
        "maxZ": -3.6,
        "y0": 0,
        "h": 1.0
      },
      {
        "type": "box",
        "kind": "pallet-stack",
        "minX": -4.6,
        "maxX": -3.4,
        "minZ": -13.0,
        "maxZ": -12.0,
        "y0": 0,
        "h": 1.0
      },
      {
        "type": "box",
        "kind": "carton-stack",
        "minX": -3.4,
        "maxX": -2.2,
        "minZ": 6.1,
        "maxZ": 7.0,
        "y0": 0,
        "h": 1.0
      },
      {
        "type": "box",
        "kind": "carton-stack",
        "minX": 7.0,
        "maxX": 8.2,
        "minZ": 7.4,
        "maxZ": 8.3,
        "y0": 0,
        "h": 1.0
      },
      {
        "type": "box",
        "kind": "carton-stack",
        "minX": 9.4,
        "maxX": 10.6,
        "minZ": -10.3,
        "maxZ": -9.4,
        "y0": 0,
        "h": 1.0
      },
      {
        "type": "box",
        "kind": "carton-stack",
        "minX": -8.8,
        "maxX": -7.6,
        "minZ": 6.1,
        "maxZ": 7.0,
        "y0": 0,
        "h": 1.0
      },
      {
        "type": "box",
        "kind": "sorting-bench",
        "minX": -4.4,
        "maxX": -2.4,
        "minZ": -9.0,
        "maxZ": -8.2,
        "y0": 0,
        "h": 0.9
      },
      {
        "type": "box",
        "kind": "cage-trolley",
        "minX": 5.9,
        "maxX": 7.1,
        "minZ": 2.2,
        "maxZ": 2.8,
        "y0": 0,
        "h": 1.0
      },
      {
        "type": "box",
        "kind": "cage-trolley",
        "minX": -8.6,
        "maxX": -7.4,
        "minZ": -9.0,
        "maxZ": -8.4,
        "y0": 0,
        "h": 1.0
      },
      {
        "type": "box",
        "kind": "scrap-pile",
        "minX": -8.4,
        "maxX": -7.0,
        "minZ": 3.4,
        "maxZ": 4.4,
        "y0": 0,
        "h": 0.95
      },
      {
        "type": "box",
        "kind": "scrap-pile",
        "minX": -7.6,
        "maxX": -6.2,
        "minZ": -12.0,
        "maxZ": -11.0,
        "y0": 0,
        "h": 0.95
      },
      {
        "type": "box",
        "kind": "scrap-pile",
        "minX": 10.0,
        "maxX": 11.4,
        "minZ": 10.0,
        "maxZ": 11.0,
        "y0": 0,
        "h": 0.95
      },
      {
        "type": "box",
        "kind": "cart-wreck",
        "minX": -12.0,
        "maxX": -11.0,
        "minZ": 10.0,
        "maxZ": 10.7,
        "y0": 0,
        "h": 1.0
      },
      {
        "type": "box",
        "kind": "cart-wreck",
        "minX": -7.6,
        "maxX": -6.6,
        "minZ": 6.3,
        "maxZ": 7.0,
        "y0": 0,
        "h": 1.0
      },
      {
        "type": "box",
        "kind": "forklift-wreck",
        "minX": 8.6,
        "maxX": 10.2,
        "minZ": 12.6,
        "maxZ": 13.6,
        "y0": 0,
        "h": 1.2
      },
      {
        "type": "box",
        "kind": "conveyor-low",
        "minX": -8.0,
        "maxX": -7.2,
        "minZ": -3.4,
        "maxZ": 1.6,
        "y0": 0,
        "h": 0.5
      },
      {
        "type": "box",
        "kind": "dock-step",
        "minX": -10.4,
        "maxX": -9.2,
        "minZ": 2.4,
        "maxZ": 3.6,
        "y0": 0,
        "h": 0.4
      }
    ]
  },
  "visual": {}
};

/* ===== Parcel Depot — shared state & canvas helpers ===== */
var THREE, MAP, world, fixtures, SM_FX, TAU, rand, cvs, mkTex, addNormal, chamferBox, addHit, addNormalFn;
var MP = Math.PI, MF = Math.floor, MX = Math.max, MN = Math.min, MS = Math.sin, MC = Math.cos, MR = Math.random, MA = Math.atan2, MQ = Math.sqrt, MB = Math.abs, MO = Math.round;
var T = {}, MT = {}, X = {};
var U = { t: 0, frozen: null, tick: null, beacons: [], puddles: [], flick: [], dust: null, dummyDust: null, tubeRow: null, props: [], propRoots: [], papers: [], beams: [] };
var _q, _p, _e, _v;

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

/* ===== Parcel Depot — canvas textures (all procedural) ===== */

function texSky() {
  var w = 1024, h = 256, c = cvs(w, h), x = c.getContext('2d'), i;
  var g = x.createLinearGradient(0, 0, 0, h);
  g.addColorStop(0, '#04080f'); g.addColorStop(0.42, '#0a1421'); g.addColorStop(0.72, '#142335'); g.addColorStop(1, '#1c2c3f');
  x.fillStyle = g; x.fillRect(0, 0, w, h);
  // stars
  for (i = 0; i < 260; i++) {
    x.fillStyle = 'rgba(200,220,244,' + rand(0.18, 0.72) + ')';
    x.fillRect(rand(0, w), rand(0, h * 0.55), rand(0.8, 1.8), rand(0.8, 1.8));
  }
  // waning moon with soft halo
  var mg = x.createRadialGradient(742, 74, 4, 742, 74, 92);
  mg.addColorStop(0, 'rgba(214,228,250,0.55)'); mg.addColorStop(0.28, 'rgba(150,178,214,0.22)'); mg.addColorStop(1, 'rgba(90,120,160,0)');
  x.fillStyle = mg; x.fillRect(600, 0, 300, 210);
  x.fillStyle = '#d9e6f8'; x.beginPath(); x.arc(742, 74, 17, 0, TAU); x.fill();
  x.fillStyle = 'rgba(160,180,205,0.35)'; x.beginPath(); x.arc(738, 70, 5, 0, TAU); x.fill(); x.beginPath(); x.arc(748, 80, 3.4, 0, TAU); x.fill();
  // cloud bands
  for (i = 0; i < 46; i++) {
    var cx = rand(0, w), cy = rand(40, h * 0.78), cw = rand(60, 240), ch = rand(8, 26);
    x.save(); x.globalAlpha = rand(0.08, 0.26); x.fillStyle = MR() < 0.55 ? '#1a2a3c' : '#2a3d54';
    x.beginPath(); x.ellipse(cx, cy, cw, ch, 0, 0, TAU); x.fill(); x.restore();
  }
  // low haze band near horizon
  var gr = x.createLinearGradient(0, h * 0.66, 0, h);
  gr.addColorStop(0, 'rgba(30,48,68,0)'); gr.addColorStop(1, 'rgba(46,66,88,0.55)');
  x.fillStyle = gr; x.fillRect(0, h * 0.66, w, h * 0.34);
  grain(c, 6); return c;
}

function texAsphalt() {
  var w = 512, h = 512, c = cvs(w, h), x = c.getContext('2d'), i;
  x.fillStyle = '#2c353d'; x.fillRect(0, 0, w, h);
  for (i = 0; i < 110; i++) blob(x, rand(0, w), rand(0, h), rand(16, 82), MR() < 0.5 ? '#37424b' : '#222a31', rand(0.07, 0.19), i);
  for (i = 0; i < 8; i++) {
    var px = rand(20, w - 140), py = rand(20, h - 120), pw = rand(50, 150), ph = rand(30, 100);
    x.save(); x.globalAlpha = rand(0.12, 0.26); x.fillStyle = MR() < 0.5 ? '#1f272e' : '#3d4953'; x.fillRect(px, py, pw, ph); x.restore();
    x.strokeStyle = 'rgba(14,18,22,0.4)'; x.lineWidth = 2; x.strokeRect(px, py, pw, ph);
  }
  // wet sheen patches
  for (i = 0; i < 14; i++) blob(x, rand(0, w), rand(0, h), rand(24, 78), '#5b7186', rand(0.08, 0.2), 400 + i);
  for (i = 0; i < 24; i++) crack(x, rand(0, w), rand(0, h), rand(45, 170), 'rgba(10,14,17,0.62)', rand(1, 2.6));
  for (i = 0; i < 7; i++) {
    x.save(); x.globalAlpha = 0.1; x.strokeStyle = '#080c10'; x.lineWidth = rand(8, 20);
    var sy = rand(20, h - 20); x.beginPath(); x.moveTo(0, sy); x.bezierCurveTo(160, sy + rand(-20, 20), 340, sy + rand(-20, 20), w, sy + rand(-14, 14)); x.stroke(); x.restore();
  }
  specks(x, w, h, 3600, 58, 142, 0.32); grain(c, 16); return c;
}

function texSlab() {
  var w = 512, h = 512, c = cvs(w, h), x = c.getContext('2d'), i;
  x.fillStyle = '#6d767a'; x.fillRect(0, 0, w, h);
  for (i = 0; i < 90; i++) blob(x, rand(0, w), rand(0, h), rand(14, 80), MR() < 0.5 ? '#7d8689' : '#596367', rand(0.06, 0.16), i);
  // saw-cut joints (2x2 slab grid) + lighter edge highlight
  x.strokeStyle = 'rgba(32,38,42,0.55)'; x.lineWidth = 3;
  x.beginPath(); x.moveTo(0, 256); x.lineTo(w, 256); x.moveTo(256, 0); x.lineTo(256, h); x.stroke();
  x.strokeStyle = 'rgba(160,170,174,0.14)'; x.lineWidth = 1;
  x.beginPath(); x.moveTo(0, 259); x.lineTo(w, 259); x.moveTo(259, 0); x.lineTo(259, h); x.stroke();
  // oil & forklift tire marks
  for (i = 0; i < 16; i++) {
    var ox = rand(35, w - 35), oz = rand(35, h - 35), or = rand(16, 56);
    for (var k = 0; k < 4; k++) blob(x, ox + rand(-10, 10), oz + rand(-10, 10), or * rand(0.5, 1), '#16191c', rand(0.12, 0.28), i * 7 + k);
  }
  for (i = 0; i < 9; i++) {
    x.save(); x.globalAlpha = 0.24; x.strokeStyle = '#15181b'; x.lineWidth = rand(3, 8); x.beginPath();
    var tx = rand(30, w - 30), ty = rand(20, h - 20); x.moveTo(tx, ty); x.quadraticCurveTo(tx + rand(25, 80), ty + rand(-14, 14), tx + rand(80, 170), ty + rand(-8, 8)); x.stroke(); x.restore();
  }
  for (i = 0; i < 22; i++) blob(x, rand(0, w), rand(0, h), rand(10, 34), '#9aa29f', rand(0.05, 0.13), 800 + i);
  for (i = 0; i < 12; i++) crack(x, rand(0, w), rand(0, h), rand(35, 130), 'rgba(24,29,32,0.5)', rand(1, 2.2));
  specks(x, w, h, 1600, 62, 148, 0.28); grain(c, 11); return c;
}

function texWallConc() {
  var w = 512, h = 512, c = cvs(w, h), x = c.getContext('2d'), i, py;
  x.fillStyle = '#55626b'; x.fillRect(0, 0, w, h);
  for (py = 0; py < h; py += 102) {
    x.fillStyle = 'rgba(26,34,40,0.42)'; x.fillRect(0, py, w, 3);
    x.fillStyle = 'rgba(170,186,194,0.14)'; x.fillRect(0, py + 3, w, 2);
    if (py + 102 < h) { x.fillStyle = 'rgba(120,136,146,0.16)'; x.fillRect(0, py + 4, w, 98); }
  }
  // form-tie holes
  for (py = 51; py < h; py += 102) for (i = 64; i < w; i += 128) {
    x.fillStyle = 'rgba(16,22,27,0.62)'; x.beginPath(); x.arc(i, py, 3.2, 0, TAU); x.fill();
    x.fillStyle = 'rgba(150,163,170,0.2)'; x.beginPath(); x.arc(i - 1, py - 1, 1.2, 0, TAU); x.fill();
  }
  for (i = 0; i < 60; i++) blob(x, rand(0, w), rand(0, h), rand(12, 60), MR() < 0.58 ? '#6a7880' : '#3e4a52', rand(0.08, 0.22), i);
  for (i = 0; i < 26; i++) drip(x, rand(0, w), rand(0, h * 0.5), rand(60, 230), rand(3, 14), '118,70,40', rand(0.08, 0.24));
  for (i = 0; i < 16; i++) drip(x, rand(0, w), rand(0, h * 0.4), rand(40, 170), rand(2, 12), '22,28,31', rand(0.08, 0.22));
  for (i = 0; i < 10; i++) blob(x, rand(0, w), rand(h * 0.55, h), rand(20, 70), '#2c363b', rand(0.1, 0.24), 500 + i);
  specks(x, w, h, 900, 36, 104, 0.24); grain(c, 12); return c;
}

function texCorrugated() {
  var w = 512, h = 512, c = cvs(w, h), x = c.getContext('2d'), i, px;
  x.fillStyle = '#4d5a62'; x.fillRect(0, 0, w, h);
  for (px = 0; px < w; px += 16) {
    var g = x.createLinearGradient(px, 0, px + 16, 0);
    g.addColorStop(0, 'rgba(16,23,28,0.62)'); g.addColorStop(0.36, 'rgba(152,170,180,0.34)');
    g.addColorStop(0.64, 'rgba(96,113,122,0.2)'); g.addColorStop(1, 'rgba(14,20,25,0.64)');
    x.fillStyle = g; x.fillRect(px, 0, 16, h);
  }
  for (i = 0; i < 3; i++) { x.fillStyle = 'rgba(14,19,23,0.5)'; x.fillRect(0, i * 170 + 60, w, 4); x.fillStyle = 'rgba(150,166,174,0.16)'; x.fillRect(0, i * 170 + 64, w, 2); }
  for (i = 0; i < 44; i++) blob(x, rand(0, w), rand(0, h), rand(12, 64), MR() < 0.55 ? '#7a5236' : '#2b363c', rand(0.1, 0.3), i);
  for (i = 0; i < 24; i++) drip(x, rand(0, w), rand(0, h * 0.3), rand(55, 190), rand(3, 12), '116,68,38', rand(0.09, 0.24));
  specks(x, w, h, 700, 40, 110, 0.2); grain(c, 11); return c;
}

function texShutter() {
  var w = 512, h = 512, c = cvs(w, h), x = c.getContext('2d'), i, py;
  x.fillStyle = '#48545b'; x.fillRect(0, 0, w, h);
  for (py = 0; py < h; py += 22) {
    var g = x.createLinearGradient(0, py, 0, py + 22);
    g.addColorStop(0, 'rgba(150,168,178,0.34)'); g.addColorStop(0.28, 'rgba(96,112,122,0.16)');
    g.addColorStop(0.78, 'rgba(28,36,42,0.4)'); g.addColorStop(1, 'rgba(10,14,17,0.68)');
    x.fillStyle = g; x.fillRect(0, py, w, 22);
  }
  // guide rails
  x.fillStyle = 'rgba(18,24,29,0.68)'; x.fillRect(0, 0, 22, h); x.fillRect(w - 22, 0, 22, h);
  x.fillStyle = 'rgba(130,146,156,0.24)'; x.fillRect(20, 0, 4, h); x.fillRect(w - 24, 0, 4, h);
  for (i = 0; i < 40; i++) blob(x, rand(0, w), rand(0, h), rand(10, 56), MR() < 0.55 ? '#7b5337' : '#2c373d', rand(0.1, 0.3), i);
  for (i = 0; i < 18; i++) drip(x, rand(24, w - 30), rand(h * 0.4, h), rand(40, 150), rand(4, 16), '120,72,42', rand(0.1, 0.26));
  // dents
  for (i = 0; i < 6; i++) { var dx = rand(60, w - 60), dy = rand(60, h - 60); x.strokeStyle = 'rgba(10,13,16,0.46)'; x.lineWidth = 3; x.beginPath(); x.arc(dx, dy, rand(18, 44), rand(0, 2), rand(2.4, 5.2)); x.stroke(); }
  specks(x, w, h, 600, 40, 110, 0.2); grain(c, 11); return c;
}

function texRoofDeck() {
  var w = 512, h = 512, c = cvs(w, h), x = c.getContext('2d'), i, px;
  x.fillStyle = '#323c43'; x.fillRect(0, 0, w, h);
  for (px = 0; px < w; px += 24) {
    var g = x.createLinearGradient(px, 0, px + 24, 0);
    g.addColorStop(0, 'rgba(10,14,18,0.62)'); g.addColorStop(0.4, 'rgba(124,142,152,0.26)');
    g.addColorStop(0.7, 'rgba(74,90,100,0.2)'); g.addColorStop(1, 'rgba(8,12,15,0.66)');
    x.fillStyle = g; x.fillRect(px, 0, 24, h);
  }
  for (i = 0; i < 46; i++) blob(x, rand(0, w), rand(0, h), rand(14, 70), MR() < 0.6 ? '#6c452e' : '#242f35', rand(0.1, 0.32), i);
  for (i = 0; i < 20; i++) drip(x, rand(0, w), rand(0, h * 0.35), rand(55, 190), rand(3, 13), '112,66,38', rand(0.09, 0.24));
  specks(x, w, h, 700, 32, 92, 0.2); grain(c, 11); return c;
}

function texCardboard() {
  var w = 512, h = 512, c = cvs(w, h), x = c.getContext('2d'), i;
  x.fillStyle = '#a67c50'; x.fillRect(0, 0, w, h);
  for (i = 0; i < 90; i++) blob(x, rand(0, w), rand(0, h), rand(14, 84), MR() < 0.5 ? '#b68a5c' : '#8e6840', rand(0.08, 0.2), i);
  // corrugation fiber lines
  for (i = 0; i < 90; i++) {
    x.strokeStyle = 'rgba(96,68,40,' + rand(0.08, 0.2) + ')'; x.lineWidth = 1;
    var y = rand(0, h); x.beginPath(); x.moveTo(0, y); x.lineTo(w, y + rand(-3, 3)); x.stroke();
  }
  // edge darkening
  var eg = x.createLinearGradient(0, 0, w, 0);
  eg.addColorStop(0, 'rgba(60,40,22,0.42)'); eg.addColorStop(0.06, 'rgba(60,40,22,0)');
  eg.addColorStop(0.94, 'rgba(60,40,22,0)'); eg.addColorStop(1, 'rgba(60,40,22,0.42)');
  x.fillStyle = eg; x.fillRect(0, 0, w, h);
  // packing tape
  x.fillStyle = 'rgba(210,190,150,0.72)'; x.fillRect(0, 244, w, 24);
  x.fillStyle = 'rgba(120,96,62,0.35)'; x.fillRect(0, 244, w, 2); x.fillRect(0, 266, w, 2);
  // label with barcode
  x.fillStyle = 'rgba(226,220,204,0.88)'; x.fillRect(44, 60, 150, 96);
  x.fillStyle = 'rgba(40,42,44,0.72)'; x.fillRect(54, 70, 70, 8); x.fillRect(54, 86, 120, 5); x.fillRect(54, 98, 96, 5);
  for (i = 0; i < 22; i++) { x.fillStyle = 'rgba(30,32,34,0.78)'; x.fillRect(56 + i * 6, 114, (i % 3 === 0 ? 3 : 1.5), 30); }
  // grime bottom
  var bg = x.createLinearGradient(0, h * 0.72, 0, h);
  bg.addColorStop(0, 'rgba(50,36,22,0)'); bg.addColorStop(1, 'rgba(44,32,20,0.42)');
  x.fillStyle = bg; x.fillRect(0, h * 0.72, w, h * 0.28);
  for (i = 0; i < 12; i++) blob(x, rand(0, w), rand(h * 0.5, h), rand(10, 40), '#6a4c2e', rand(0.1, 0.26), 700 + i);
  specks(x, w, h, 900, 70, 140, 0.2); grain(c, 13); return c;
}

function texPallet() {
  var w = 256, h = 256, c = cvs(w, h), x = c.getContext('2d'), i, py;
  x.fillStyle = '#6e5232'; x.fillRect(0, 0, w, h);
  for (py = 0; py < h; py += 52) {
    var g = x.createLinearGradient(0, py, 0, py + 52);
    g.addColorStop(0, '#94714a'); g.addColorStop(0.5, '#836340'); g.addColorStop(0.86, '#7a5c3a'); g.addColorStop(1, '#3d2d1b');
    x.fillStyle = g; x.fillRect(0, py + 4, w, 44);
    for (i = 0; i < 10; i++) {
      x.strokeStyle = 'rgba(58,40,22,' + rand(0.14, 0.34) + ')'; x.lineWidth = 1;
      var yy = py + rand(8, 44); x.beginPath(); x.moveTo(0, yy); x.bezierCurveTo(80, yy + rand(-3, 3), 170, yy + rand(-3, 3), w, yy + rand(-2, 2)); x.stroke();
    }
    x.fillStyle = 'rgba(30,22,14,0.72)'; x.fillRect(0, py, w, 4);
    x.fillStyle = '#2b2b2c'; x.beginPath(); x.arc(16, py + 26, 2.6, 0, TAU); x.fill(); x.beginPath(); x.arc(w - 16, py + 26, 2.6, 0, TAU); x.fill();
  }
  for (i = 0; i < 14; i++) blob(x, rand(0, w), rand(0, h), rand(8, 36), MR() < 0.5 ? '#5d4529' : '#3c2c1a', rand(0.1, 0.28), i);
  specks(x, w, h, 600, 50, 120, 0.24); grain(c, 12); return c;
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
  // diagonal reflections
  for (i = 0; i < 5; i++) {
    x.save(); x.globalAlpha = rand(0.08, 0.2); x.fillStyle = '#9fc3e2'; x.translate(rand(-40, w), 0); x.rotate(-0.62); x.fillRect(0, 0, rand(10, 34), h * 1.8); x.restore();
  }
  // shattered cracks radiating from a hit point
  var hx = rand(70, 180), hy = rand(70, 180);
  for (i = 0; i < 12; i++) {
    var a = i / 12 * TAU + rand(-0.2, 0.2), rl = rand(40, 150);
    x.strokeStyle = 'rgba(190,214,234,' + rand(0.24, 0.62) + ')'; x.lineWidth = rand(0.8, 1.8);
    x.beginPath(); x.moveTo(hx, hy); var mx = hx + MC(a) * rl * 0.5 + rand(-10, 10), my = hy + MS(a) * rl * 0.5 + rand(-10, 10); x.lineTo(mx, my); x.lineTo(hx + MC(a) * rl, hy + MS(a) * rl); x.stroke();
    if (i % 3 === 0) { x.beginPath(); x.arc(hx, hy, rl * rand(0.32, 0.6), a - 0.3, a + 0.3); x.stroke(); }
  }
  // dark missing shard
  x.fillStyle = 'rgba(4,7,10,0.86)'; x.beginPath(); x.moveTo(hx, hy); x.lineTo(hx + 54, hy - 15); x.lineTo(hx + 34, hy + 44); x.lineTo(hx + 5, hy + 28); x.closePath(); x.fill();
  grain(c, 8); return c;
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

function texChute() {
  var w = 512, h = 256, c = cvs(w, h), x = c.getContext('2d'), i, k;
  x.fillStyle = '#46545c'; x.fillRect(0, 0, w, h);
  for (i = 0; i < 40; i++) blob(x, rand(0, w), rand(0, h), rand(10, 48), MR() < 0.5 ? '#57676f' : '#333f46', rand(0.1, 0.24), i);
  // 6 columns x 2 rows of chute openings with flap labels
  var cols = 6, rows = 2, cw = 72, ch = 92, gx = 12, gy = 14, ox = 16, oy = 20;
  for (k = 0; k < rows; k++) for (i = 0; i < cols; i++) {
    var px = ox + i * (cw + gx), py = oy + k * (ch + gy);
    x.fillStyle = '#1c2429'; x.fillRect(px - 3, py - 3, cw + 6, ch + 6);
    x.fillStyle = '#070b0e'; x.fillRect(px, py, cw, ch);
    var gr = x.createLinearGradient(0, py, 0, py + ch);
    gr.addColorStop(0, 'rgba(60,76,86,0.5)'); gr.addColorStop(0.3, 'rgba(8,12,15,0)'); gr.addColorStop(1, 'rgba(4,6,8,0.7)');
    x.fillStyle = gr; x.fillRect(px, py, cw, ch);
    x.fillStyle = 'rgba(150,168,178,0.32)'; x.fillRect(px, py, cw, 2);
    // label plate
    x.fillStyle = 'rgba(212,176,70,0.92)'; x.fillRect(px + 10, py + ch - 22, cw - 20, 14);
    x.fillStyle = 'rgba(24,26,28,0.9)'; x.fillRect(px + 16, py + ch - 18, cw - 40, 5);
  }
  for (i = 0; i < 14; i++) drip(x, rand(0, w), rand(0, h * 0.5), rand(40, 150), rand(3, 10), '112,68,40', rand(0.1, 0.24));
  specks(x, w, h, 500, 34, 96, 0.2); grain(c, 10); return c;
}

function texOfficeWall() {
  var w = 512, h = 512, c = cvs(w, h), x = c.getContext('2d'), i;
  x.fillStyle = '#787f78'; x.fillRect(0, 0, w, h);
  for (i = 0; i < 80; i++) blob(x, rand(0, w), rand(0, h), rand(16, 76), MR() < 0.5 ? '#8a9189' : '#646c66', rand(0.06, 0.16), i);
  // lower wainscot band
  x.fillStyle = '#35504f'; x.fillRect(0, 370, w, 142);
  x.fillStyle = 'rgba(12,20,20,0.55)'; x.fillRect(0, 366, w, 6);
  x.fillStyle = 'rgba(180,198,192,0.2)'; x.fillRect(0, 372, w, 2);
  for (i = 0; i < 22; i++) blob(x, rand(0, w), rand(380, h), rand(10, 46), MR() < 0.5 ? '#476663' : '#263c3b', rand(0.12, 0.28), i);
  for (i = 0; i < 12; i++) blob(x, rand(0, w), rand(0, 350), rand(18, 62), '#8a5f42', rand(0.08, 0.2), 300 + i);
  for (i = 0; i < 16; i++) crack(x, rand(0, w), rand(0, h), rand(30, 110), 'rgba(48,54,50,0.42)', rand(0.8, 1.8));
  for (i = 0; i < 16; i++) drip(x, rand(0, w), rand(0, h * 0.4), rand(40, 160), rand(3, 12), '92,64,44', rand(0.06, 0.18));
  // scuff marks
  for (i = 0; i < 12; i++) { x.strokeStyle = 'rgba(26,30,30,' + rand(0.12, 0.3) + ')'; x.lineWidth = rand(1, 3); x.beginPath(); var sx = rand(0, w), sy = rand(300, h); x.moveTo(sx, sy); x.lineTo(sx + rand(20, 80), sy + rand(-8, 8)); x.stroke(); }
  specks(x, w, h, 800, 60, 130, 0.2); grain(c, 11); return c;
}

function texTruckSide() {
  var w = 512, h = 256, c = cvs(w, h), x = c.getContext('2d'), i;
  x.fillStyle = '#8a979c'; x.fillRect(0, 0, w, h);
  for (i = 0; i < 64; i++) { x.fillStyle = 'rgba(40,54,62,0.2)'; x.fillRect(i * 8, 0, 2, h); x.fillStyle = 'rgba(210,224,230,0.16)'; x.fillRect(i * 8 + 2, 0, 2, h); }
  // livery stripe
  x.fillStyle = '#1f4a5c'; x.fillRect(0, 172, w, 30);
  x.fillStyle = '#d8a52a'; x.fillRect(0, 202, w, 8);
  // logo text
  x.fillStyle = 'rgba(24,52,68,0.88)'; x.font = 'bold 52px Arial, sans-serif'; x.textBaseline = 'middle';
  x.fillText('ASHWORTH', 34, 62);
  x.font = 'bold 46px Arial, sans-serif'; x.fillText('EXPRESS', 40, 116);
  x.fillStyle = 'rgba(24,52,68,0.72)'; x.font = 'bold 22px Arial, sans-serif'; x.fillText('PARCEL · 快递', 300, 96);
  // panel seams & rivets
  for (i = 1; i < 4; i++) { x.fillStyle = 'rgba(30,40,46,0.42)'; x.fillRect(i * 128 - 1, 0, 3, h); x.fillStyle = 'rgba(196,210,216,0.2)'; x.fillRect(i * 128 + 2, 0, 1.5, h); }
  for (i = 0; i < 30; i++) { x.fillStyle = 'rgba(40,52,60,0.5)'; x.beginPath(); x.arc(12 + (i % 15) * 34, i < 15 ? 12 : 240, 2, 0, TAU); x.fill(); }
  for (i = 0; i < 40; i++) blob(x, rand(0, w), rand(0, h), rand(10, 48), MR() < 0.55 ? '#6e4a30' : '#4d5b62', rand(0.1, 0.28), i);
  for (i = 0; i < 20; i++) drip(x, rand(0, w), rand(0, h * 0.3), rand(40, 150), rand(3, 12), '116,70,40', rand(0.1, 0.26));
  // grime bottom
  var bg = x.createLinearGradient(0, h - 60, 0, h);
  bg.addColorStop(0, 'rgba(30,36,38,0)'); bg.addColorStop(1, 'rgba(26,30,30,0.6)');
  x.fillStyle = bg; x.fillRect(0, h - 60, w, 60);
  grain(c, 12); return c;
}

function texSign(title, sub, opt) {
  opt = opt || {};
  var w = 1024, h = 256, c = cvs(w, h), x = c.getContext('2d'), i;
  x.fillStyle = opt.bg || '#1d3d47'; x.fillRect(0, 0, w, h);
  for (i = 0; i < 40; i++) blob(x, rand(0, w), rand(0, h), rand(20, 90), MR() < 0.5 ? '#27505c' : '#132a32', rand(0.12, 0.3), i);
  x.strokeStyle = 'rgba(216,186,96,0.7)'; x.lineWidth = 8; x.strokeRect(14, 14, w - 28, h - 28);
  x.fillStyle = 'rgba(232,224,200,0.92)'; x.textAlign = 'center'; x.textBaseline = 'middle';
  var tf = 92; x.font = 'bold ' + tf + 'px Arial, sans-serif';
  while (tf > 30 && x.measureText(title).width > w - 110) { tf -= 4; x.font = 'bold ' + tf + 'px Arial, sans-serif'; }
  x.fillText(title, w / 2, 100);
  var sf = 44; x.font = 'bold ' + sf + 'px "Microsoft YaHei", Arial, sans-serif';
  while (sf > 20 && x.measureText(sub).width > w - 90) { sf -= 2; x.font = 'bold ' + sf + 'px "Microsoft YaHei", Arial, sans-serif'; }
  x.fillStyle = 'rgba(224,190,96,0.92)'; x.fillText(sub, w / 2, 190);
  for (i = 0; i < 16; i++) drip(x, rand(20, w - 20), rand(0, h * 0.4), rand(30, 120), rand(3, 10), '20,28,30', rand(0.1, 0.28));
  for (i = 0; i < 8; i++) blob(x, rand(0, w), rand(h * 0.6, h), rand(14, 50), '#6b452c', rand(0.12, 0.3), 500 + i);
  grain(c, 10); return c;
}

function texWallMark() {
  // painted hall sign on corrugated wall: "SORTING HALL 分拣大厅 / 01-05"
  var w = 1024, h = 256, c = cvs(w, h), x = c.getContext('2d'), i;
  x.clearRect(0, 0, w, h);
  x.fillStyle = 'rgba(216,168,44,0.86)'; x.textAlign = 'center'; x.textBaseline = 'middle';
  x.font = 'bold 104px Arial, sans-serif'; x.fillText('SORTING HALL', w / 2, 92);
  x.font = 'bold 58px "Microsoft YaHei", Arial, sans-serif'; x.fillText('分拣大厅  ·  BAY 01-05', w / 2, 190);
  // chipped paint
  x.globalCompositeOperation = 'destination-out';
  for (i = 0; i < 120; i++) blob(x, rand(0, w), rand(0, h), rand(4, 20), '#000', rand(0.3, 0.9), i);
  x.globalCompositeOperation = 'source-over';
  return c;
}

/* ===== Parcel Depot — textures/material registry, sky, instancing helpers ===== */

function buildTextures() {
  T.asphalt = mkTex(texAsphalt(), 1, 1);
  T.slab = mkTex(texSlab(), 1, 1);
  T.wall = mkTex(texWallConc(), 1, 1);
  T.corr = mkTex(texCorrugated(), 1, 1);
  T.shutter = mkTex(texShutter(), 1, 1);
  T.roof = mkTex(texRoofDeck(), 1, 1);
  T.card = mkTex(texCardboard(), 1, 1);
  T.pallet = mkTex(texPallet(), 1, 1);
  T.hazard = mkTex(texHazard(), 1, 1);
  T.glass = mkTex(texGlass(), 1, 1);
  T.paper = mkTex(texPaper(), 1, 1);
  T.chute = mkTex(texChute(), 1, 1);
  T.office = mkTex(texOfficeWall(), 1, 1);
  T.truck = mkTex(texTruckSide(), 1, 1);
  T.signDepot = mkTex(texSign('ASHWORTH PARCEL DEPOT', '阿什沃斯快递分拣站 · 分拣大厅'), 1, 1);
  T.signSec = mkTex(texSign('SECURITY', '值班室 · 安检口', { bg: '#2b3338' }), 1, 1);
  T.wallMark = mkTex(texWallMark(), 1, 1);
  T.sky = mkTex(texSky(), 1, 1);
  T.glow = mkTex(texRadial([[0, 'rgba(255,255,255,0.96)'], [0.32, 'rgba(255,255,255,0.34)'], [1, 'rgba(255,255,255,0)']]), 1, 1);
  T.oil = mkTex(texRadial([[0, 'rgba(7,8,9,0.82)'], [0.52, 'rgba(14,14,13,0.4)'], [1, 'rgba(18,18,18,0)']]), 1, 1);
  T.puddle = mkTex(texRadial([[0, 'rgba(126,186,226,0.64)'], [0.58, 'rgba(86,140,180,0.3)'], [1, 'rgba(62,102,134,0)']]), 1, 1);
  T.wet = mkTex(texRadial([[0, 'rgba(58,78,96,0.42)'], [0.6, 'rgba(44,60,76,0.22)'], [1, 'rgba(34,48,62,0)']]), 1, 1);
}

function buildSky() {
  var sky = new THREE.Mesh(new THREE.SphereGeometry(88, 28, 14), bas({ map: T.sky, side: THREE.BackSide, depthWrite: false, fog: false }));
  sky.position.set(0, 0, 0); world.add(sky);
  // distant industrial skyline beyond the depot fence
  var blocks = [
    [-30, -16, 14, 9.5, 7.0, 0x131e28], [29, -15, 13, 11.2, 7.5, 0x101a23], [-33, 4, 12, 8.4, 6.5, 0x14202a],
    [31, 7, 15, 9.8, 7.0, 0x111b24], [-24, -58, 22, 6.2, 6.0, 0x0f1820], [26, -58, 24, 7.2, 6.0, 0x111b24], [-20, 31, 16, 9.2, 6.5, 0x131e27],
    [21, 32, 18, 10.4, 6.5, 0x101a22], [-36, -24, 9, 12.5, 7.0, 0x0e171f]
  ];
  blocks.forEach(function (b, bi) {
    ib(b[0], b[3] / 2, b[1], b[2], b[3], b[4], 0, 0, 0, b[5]);
    // sparse lit windows on the inward face
    for (var k = 0; k < 6; k++) {
      var wx = b[0] - b[2] * 0.32 + k * b[2] * 0.12;
      var wy = b[3] * (0.42 + 0.1 * (k % 4));
      var zFace = b[1] + (b[1] > 18 ? -b[4] / 2 - 0.02 : (b[1] < -18 ? b[4] / 2 + 0.02 : 0));
      if (zFace) ib(wx, wy, zFace, 0.5, 0.62, 0.04, 0, 0, 0, k % 3 ? 0xc09a66 : 0x8fa8b2);
    }
  });
  // two distant parcel-hub light masts + red aviation beacons (static silhouettes)
  [[-24, -22], [24, -6]].forEach(function (p, i) {
    ib(p[0], 6.2, p[1], 0.22, 12.4, 0.22, 0, 0, 0, 0x1b252d);
    ib(p[0], 12.3, p[1], 2.4, 0.16, 0.22, 0, 0, 0, 0x222d35);
    ib(p[0], 12.15, p[1] - 0.7, 0.5, 0.16, 0.4, 0, 0, 0, 0xd9e6ff);
    ib(p[0], 12.15, p[1] + 0.7, 0.5, 0.16, 0.4, 0, 0, 0, 0xd9e6ff);
    ib(p[0], 12.75, p[1], 0.18, 0.18, 0.18, 0, 0, 0, i ? 0xff5a3c : 0xff6a46);
  });
}

function buildMaterials() {
  MT.slab = nrm(std({ map: rndTex(T.slab, 6.2, 5.6), color: 0xa9b1b4, roughness: 0.78, metalness: 0.05 }), 0.42);
  MT.officeFloor = nrm(std({ map: rndTex(T.slab, 1.9, 1.9), color: 0x98a5a2, roughness: 0.8, metalness: 0.04 }), 0.32);
  MT.gateFloor = nrm(std({ map: rndTex(T.slab, 2.1, 2.0), color: 0xa9b1ad, roughness: 0.78, metalness: 0.05 }), 0.32);
  MT.asphalt = nrm(std({ map: rndTex(T.asphalt, 11, 10), color: 0x98a4ad, roughness: 0.92, metalness: 0.04 }), 0.36);
  MT.apron = nrm(std({ map: rndTex(T.asphalt, 4.4, 7.2), color: 0x8b97a0, roughness: 0.86, metalness: 0.05 }), 0.36);
  MT.wall = nrm(std({ map: rndTex(T.wall, 2.2, 1.4), color: 0xa7b4bc, roughness: 0.82, metalness: 0.1 }), 0.38);
  MT.corr = nrm(std({ map: rndTex(T.corr, 2.2, 1.2), color: 0xa5b3bb, roughness: 0.6, metalness: 0.42 }), 0.34);
  MT.corrFence = nrm(std({ map: rndTex(T.corr, 2.6, 1.1), color: 0x93a1a9, roughness: 0.68, metalness: 0.36 }), 0.34);
  MT.shutter = nrm(std({ map: rndTex(T.shutter, 1.15, 1.0), color: 0xadb6ba, roughness: 0.56, metalness: 0.46 }), 0.32);
  MT.roof = nrm(std({ map: rndTex(T.roof, 2.4, 2.0), color: 0x9aa6ad, roughness: 0.68, metalness: 0.38, side: THREE.DoubleSide }), 0.36);
  MT.card = nrm(std({ map: T.card, color: 0xffffff, roughness: 0.88, metalness: 0.02 }), 0.3);
  MT.pallet = nrm(std({ map: T.pallet, color: 0xffffff, roughness: 0.9, metalness: 0.02 }), 0.3);
  MT.glass = std({ map: T.glass, color: 0x9fc4d8, roughness: 0.22, metalness: 0.24, emissive: 0x5a86a8, emissiveMap: T.glass, emissiveIntensity: 0.6 });
  MT.paper = std({ map: T.paper, color: 0xffffff, roughness: 0.9, metalness: 0, side: THREE.DoubleSide });
  MT.chute = nrm(std({ map: T.chute, color: 0xb4bfc4, roughness: 0.62, metalness: 0.32 }), 0.3);
  MT.office = nrm(std({ map: rndTex(T.office, 1.9, 1.35), color: 0xa8b0aa, roughness: 0.86, metalness: 0.04 }), 0.32);
  MT.truck = nrm(std({ map: T.truck, color: 0xc6d2d6, roughness: 0.56, metalness: 0.34 }), 0.32);
  MT.hazard = nrm(std({ map: T.hazard, color: 0xe2dccc, roughness: 0.72, metalness: 0.08 }), 0.25);
  MT.signDepot = std({ map: T.signDepot, color: 0xd8d8d8, roughness: 0.7, metalness: 0.08, emissive: 0x223038, emissiveMap: T.signDepot, emissiveIntensity: 0.24 });
  MT.signSec = std({ map: T.signSec, color: 0xd8d8d8, roughness: 0.7, metalness: 0.08, emissive: 0x202629, emissiveMap: T.signSec, emissiveIntensity: 0.2 });
  MT.wallMark = bas({ map: T.wallMark, transparent: true, opacity: 0.86, depthWrite: false, polygonOffset: true, polygonOffsetFactor: -1 });
  MT.oil = bas({ map: T.oil, transparent: true, opacity: 0.86, depthWrite: false });
  MT.wet = bas({ map: T.wet, transparent: true, opacity: 0.8, depthWrite: false });
  MT.puddle = std({ map: T.puddle, color: 0xa4c8e2, roughness: 0.06, metalness: 0.46, transparent: true, opacity: 0.76, depthWrite: false });
  MT.rubber = std({ color: 0x14181b, roughness: 0.95, metalness: 0 });
  MT.belt = std({ color: 0x1e2429, roughness: 0.82, metalness: 0.06 });
  MT.dark = bas({ color: 0x04070a });
  MT.hit = new THREE.MeshBasicMaterial({ visible: false });
  // instanced vertex-colour families
  MT.matte = std({ color: 0xffffff, roughness: 0.8, metalness: 0.14 });
  MT.metal = std({ color: 0xffffff, roughness: 0.46, metalness: 0.5 });
  MT.glassDark = std({ color: 0x1b2a36, roughness: 0.22, metalness: 0.3, emissive: 0x0f1c26, emissiveIntensity: 0.5 });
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
  X.boxC = makeInst(new THREE.BoxGeometry(1, 1, 1), MT.card);
  X.boxW = makeInst(new THREE.BoxGeometry(1, 1, 1), MT.pallet);
  X.boxP = makeInst(new THREE.BoxGeometry(1, 1, 1), MT.paper);
  X.cyl = makeInst(new THREE.CylinderGeometry(1, 1, 1, 10, 1), MT.metal);
  X.cylD = makeInst(new THREE.CylinderGeometry(1, 1, 1, 8, 1), MT.matte);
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
// grid of thin painted floor strokes (instanced boxes, colour per stroke)
function floorLine(x0, x1, z0, z1, color, y) {
  ib((x0 + x1) / 2, y === undefined ? 0.034 : y, (z0 + z1) / 2, Math.abs(x1 - x0) < 0.02 ? 0.05 : (x1 - x0), 0.008, Math.abs(z1 - z0) < 0.02 ? 0.05 : (z1 - z0), 0, 0, 0, color);
}
function ib(x, y, z, sx, sy, sz, ry, rx, rz, color) { X.box.box(x, y, z, sx, sy, sz, ry, rx, rz, color); }
function cyl(x, y, z, r, h, ry, rx, rz, color) { X.cylD.add(mBox(x, y, z, r, h, r, ry, rx, rz), color); }

/* ===== Parcel Depot — ground, painted lines, decals, puddles ===== */

function buildGround() {
  var g, i;
  function flatGeo() { var p = new THREE.PlaneGeometry(1, 1); p.rotateX(-MP / 2); return p; }
  X.oil = makeInst(flatGeo(), MT.oil);
  X.wet = makeInst(flatGeo(), MT.wet);
  X.haz = makeInst(flatGeo(), MT.hazard);
  X.paperD = makeInst(flatGeo(), MT.paper);

  // base yard asphalt (wet night yard)
  var yard = new THREE.Mesh(new THREE.PlaneGeometry(48, 44), MT.asphalt);
  yard.rotation.x = -MP / 2; yard.position.set(0, 0, 0); world.add(yard);

  // hall + office structural slab
  plane(22.2, 16.8, MT.slab, 2.0, 0.02, -1.2, 0, -MP / 2);
  // office tiled floor
  plane(3.6, 14.0, MT.officeFloor, 10.8, 0.026, -2.0, 0, -MP / 2);
  // gatehouse floor + pad under its walls
  plane(5.2, 5.2, MT.gateFloor, 4.5, 0.022, 9.5, 0, -MP / 2);
  plane(5.0, 5.0, MT.slab, 4.5, 0.02, 9.5, 0, -MP / 2);
  // west dock apron (wet, oil-stained concrete)
  plane(10.0, 16.8, MT.apron, -14.0, 0.015, -1.0, 0, -MP / 2);
  // north backlot concrete pad outside the hall roll-up door
  plane(4.4, 1.8, MT.slab, 0.0, 0.023, -10.3, 0, -MP / 2);
  // front-yard pedestrian apron toward gatehouse
  plane(6.6, 3.2, MT.slab, 4.5, 0.019, 12.6, 0, -MP / 2);
  // east corridor concrete strip
  plane(2.4, 14.4, MT.apron, 14.3, 0.017, -1.8, 0, -MP / 2);

  // ---------- puddles (rippling, frozen under reduced-effects) ----------
  addPuddle(-14.6, -3.5, 2.4, 1.5, 0.028, 0.7, 0.3);
  addPuddle(-13.4, 8.4, 2.0, 1.3, 0.028, 0.62, 1.6);
  addPuddle(-16.6, 3.8, 1.7, 1.1, 0.028, 0.58, 2.7);
  addPuddle(-0.4, -13.6, 2.2, 1.4, 0.024, 0.56, 3.4);
  addPuddle(8.6, -13.2, 1.8, 1.15, 0.024, 0.5, 4.1);
  addPuddle(1.6, 14.1, 2.5, 1.4, 0.024, 0.52, 5.0);
  addPuddle(-7.2, 13.6, 1.9, 1.2, 0.024, 0.48, 5.8);
  addPuddle(16.0, -8.8, 1.5, 1.7, 0.024, 0.46, 0.9);

  // ---------- oil / grime stains ----------
  [[-4.8, 1.6, 2.2, 1.5, 0.55], [2.4, -0.2, 2.4, 1.6, 0.52], [4.6, -3.4, 1.8, 1.2, 0.44], [-6.1, -6.8, 1.5, 1.3, 0.5],
   [6.8, 3.4, 1.6, 1.05, 0.46], [-13.8, 1.2, 1.8, 1.25, 0.58], [-12.4, -5.6, 1.7, 1.2, 0.55], [9.6, -5.6, 1.3, 1.0, 0.42],
   [11.8, 1.2, 1.4, 1.0, 0.42], [4.2, 13.6, 2.2, 1.2, 0.5], [-2.6, -11.6, 1.7, 1.0, 0.46], [13.8, 10.6, 1.6, 1.0, 0.44],
   [-15.6, 12.4, 1.8, 1.1, 0.46], [8.0, -14.8, 1.5, 0.9, 0.44]].forEach(function (o) {
    X.oil.add(mBox(o[0], 0.031, o[1], o[2], 1, o[3], rand(-0.6, 0.6)), 0xffffff);
  });

  // wet sheen patches
  [[-15.2, -6.8, 3.4, 3.0], [-12.8, 4.6, 3.0, 2.6], [0.8, -12.4, 4.4, 3.0], [-3.2, 13.4, 4.0, 2.8], [10.4, 13.8, 3.4, 2.6], [15.6, 0.6, 2.6, 4.8], [-16.4, -1.2, 2.6, 4.2], [6.0, -15.0, 3.4, 2.4]].forEach(function (o) {
    X.wet.add(mBox(o[0], 0.03, o[1], o[2], 1, o[3], rand(-0.4, 0.4)), 0xffffff);
  });

  // ---------- painted floor markings: hall sorting lane ----------
  var yel = 0xd8ae35, wht = 0xd6d9d2, dark = 0x39424a, grn = 0x3f6b5e, org = 0xd27a32;
  function L(x0, x1, z0, z1, c, y) { floorLine(x0, x1, z0, z1, c, y); }
  // main east-west walkway lane between pillars (z 1.6 .. 2.6)
  L(-8.9, -5.9, 1.62, 1.72, yel); L(-3.9, 1.4, 1.62, 1.72, yel); L(3.0, 8.5, 1.62, 1.72, yel);
  L(-8.9, -5.9, 2.48, 2.58, yel); L(-3.9, 1.4, 2.48, 2.58, yel); L(3.0, 8.5, 2.48, 2.58, yel);
  for (i = 0; i < 14; i++) { var dx = -8.6 + i * 1.24; if ((dx > -6.0 && dx < -3.8) || (dx > 1.4 && dx < 3.0)) continue; L(dx, dx + 0.62, 2.05, 2.15, wht); }
  // dock bay threshold hazard + bay guide lines (painted on apron)
  [-6.1, 0.0, 6.1].forEach(function (bz, bi) {
    X.haz.add(mBox(-9.35, 0.036, bz, 0.62, 1, 2.05, MP / 2), 0xffffff);
    L(-17.4, -12.4, bz - 2.2, bz - 2.12, yel, 0.03); L(-17.4, -12.4, bz + 2.12, bz + 2.2, yel, 0.03);
    L(-17.4, -17.32, bz - 2.2, bz + 2.2, yel, 0.03);
    L(-12.45, -12.37, bz - 2.2, bz + 2.2, wht, 0.03);
    // bay number blocks (three short bars = 01/02/03 code)
    for (var k = 0; k <= bi; k++) L(-16.6, -16.2, bz - 0.75 + k * 0.5, bz - 0.25 + k * 0.5, wht, 0.03);
  });
  // sorting line around the conveyor + low platform
  L(-8.42, -8.36, -3.8, 2.0, yel); L(-6.86, -6.8, -3.8, 2.0, yel);
  for (i = 0; i < 8; i++) L(-7.78, -7.42, -3.4 + i * 0.72, -3.1 + i * 0.72, wht);
  // chute zone footprint outline
  L(-1.7, 3.4, -6.8, -6.72, wht); L(-1.7, 3.4, -0.55, -0.47, wht);
  L(-1.78, -1.7, -6.8, -0.47, wht); L(3.4, 3.48, -6.8, -0.47, wht);
  // storage grid bays along north wall (west half)
  [-8.9, -8.0, -7.1].forEach(function (gx) { L(gx, gx + 0.08, -9.0, -8.1, wht); });
  L(-8.9, -7.02, -8.18, -8.1, wht);
  // office door thresholds + corridor edge dashes
  X.haz.add(mBox(8.8, 0.036, -2.0, 0.4, 1, 1.3, MP / 2), 0xffffff);
  X.haz.add(mBox(12.8, 0.036, -2.0, 0.4, 1, 1.3, MP / 2), 0xffffff);
  for (i = 0; i < 8; i++) { if (i === 3) continue; L(13.2, 13.26, -8.0 + i * 1.62, -7.4 + i * 1.62, 0x8f9da4, 0.03); L(13.42, 13.47, -8.0 + i * 1.62, -7.4 + i * 1.62, yel, 0.03); }
  // gatehouse door + hall south door approach hazard
  X.haz.add(mBox(5.1, 0.036, 7.0, 2.8, 1, 0.36, 0), 0xffffff);
  X.haz.add(mBox(4.5, 0.036, 11.7, 1.4, 1, 0.34, 0), 0xffffff);
  X.haz.add(mBox(0.0, 0.036, -9.2, 3.2, 1, 0.34, 0), 0xffffff);
  // front yard parking bays
  [7.9, 10.6, 13.3].forEach(function (px) { L(px - 0.04, px + 0.04, 13.0, 16.6, yel, 0.028); });
  L(7.86, 13.34, 16.56, 16.64, yel, 0.028);
  // crosswalk from yard to gatehouse door
  for (i = 0; i < 5; i++) L(3.4 + i * 0.55, 3.82 + i * 0.55, 12.4, 13.6, wht, 0.026);
  // dock step yellow nose
  X.haz.add(mBox(-9.8, 0.40, 3.0, 1.15, 1, 0.14, 0), 0xffffff);
  // backlot loading grid
  for (i = 0; i < 5; i++) L(-9.0 + i * 4.5, -8.9 + i * 4.5, -16.4, -15.6, 0x9aa4aa, 0.026);

  // ---------- scattered cardboard flats / labels on the ground ----------
  [[-3.4, 12.6, 0.9, 0.6, 0.5], [1.4, 15.2, 0.7, 0.5, -0.8], [8.2, 11.4, 0.8, 0.55, 0.3], [-11.2, 9.4, 0.75, 0.5, 1.1],
   [-14.0, -9.8, 0.9, 0.6, -0.4], [-5.6, -11.8, 0.7, 0.5, 0.9], [2.2, -14.6, 0.85, 0.55, 0.2], [11.6, -13.8, 0.65, 0.45, -1.2],
   [16.4, 6.4, 0.8, 0.5, 0.7], [5.8, 14.8, 0.7, 0.45, -0.3], [-1.8, -7.4, 0.6, 0.4, 0.4], [3.4, -4.2, 0.55, 0.38, -0.9],
   [15.8, -3.2, 0.6, 0.4, 0.3], [-16.2, -11.4, 0.7, 0.5, 1.3], [9.8, 16.2, 0.66, 0.44, 0.6]].forEach(function (p) {
    X.paperD.add(mBox(p[0], 0.038, p[1], p[2], 1, p[3], p[4]), 0xd9c9aa);
  });
  // a few loose small boxes/debris handled by prop builder
}

/* ===== Parcel Depot — perimeter, hall shell, roof, dock, office, gatehouse ===== */

var OBS = [];
function byKind(k) { var r = [], i; for (i = 0; i < OBS.length; i++) if (OBS[i].kind === k) r.push(OBS[i]); return r; }
function bbox(o) { return { x: (o.minX + o.maxX) / 2, z: (o.minZ + o.maxZ) / 2, w: o.maxX - o.minX, d: o.maxZ - o.minZ, h: o.h === undefined ? 2.6 : o.h, y0: o.y0 || 0 }; }
function boxMesh(x0, x1, y0, y1, z0, z1, mat) {
  var m = new THREE.Mesh(new THREE.BoxGeometry(x1 - x0, y1 - y0, z1 - z0), mat);
  m.position.set((x0 + x1) / 2, (y0 + y1) / 2, (z0 + z1) / 2); world.add(m); return m;
}
function wmat(name, rx, ry, color, rough, metal, extra) {
  var o = { map: rndTex(T[name], rx, ry), color: color === undefined ? 0xaab6bd : color, roughness: rough === undefined ? 0.8 : rough, metalness: metal === undefined ? 0.12 : metal };
  if (extra) for (var k in extra) o[k] = extra[k];
  return nrm(std(o), 0.36);
}
function wallFromObs(o, tex, rx, ry, color, rough, metal) {
  var b = bbox(o), mt = wmat(tex, rx, ry, color, rough, metal);
  return boxMesh(o.minX, o.maxX, b.y0, b.y0 + b.h, o.minZ, o.maxZ, mt);
}
// glazed window: pane plane + dark frame bars (visual only, flush on an obstacle face)
function addWindow(x, y, z, w, h, ry, broken) {
  var nx = MS(ry), nz = MC(ry), col = 0x222a30, bw = 0.09, bd = 0.12;
  var pane = new THREE.Mesh(new THREE.PlaneGeometry(w, h), MT.glass);
  pane.position.set(x + nx * 0.012, y, z + nz * 0.012); pane.rotation.y = ry; world.add(pane);
  var fx = x + nx * 0.04, fz = z + nz * 0.04, alongX = MB(MS(ry)) < 0.5;
  if (alongX) {
    ib(fx, y + h / 2 + bw / 2, fz, w + 0.18, bw, bd, 0, 0, 0, col);
    ib(fx, y - h / 2 - bw / 2, fz, w + 0.18, bw, bd, 0, 0, 0, col);
    ib(fx - w / 2 - bw / 2, y, fz, bw, h, bd, 0, 0, 0, col);
    ib(fx + w / 2 + bw / 2, y, fz, bw, h, bd, 0, 0, 0, col);
    ib(fx, y, fz, 0.05, h, bd, 0, 0, 0, col);
  } else {
    ib(fx, y + h / 2 + bw / 2, fz, bd, bw, w + 0.18, 0, 0, 0, col);
    ib(fx, y - h / 2 - bw / 2, fz, bd, bw, w + 0.18, 0, 0, 0, col);
    ib(fx, y, fz - w / 2 - bw / 2, bd, h, bw, 0, 0, 0, col);
    ib(fx, y, fz + w / 2 + bw / 2, bd, h, bw, 0, 0, 0, col);
    ib(fx, y, fz, bd, h, 0.05, 0, 0, 0, col);
  }
  return pane;
}

function buildPerimeter() {
  var wallMatS = wmat('wall', 15, 1.5, 0x9aa8b0, 0.84, 0.1);
  // ---- south boundary: solid concrete wall + corrugated topper (sealed behind spawn) ----
  boxMesh(-19.4, 19.4, 0, 3.4, 17.05, 17.4, wallMatS);
  boxMesh(-19.4, 19.4, 3.4, 4.5, 17.1, 17.32, wmat('corr', 15, 0.6, 0x8d9ba2, 0.66, 0.34));
  // gate piers + closed steel gate (painted, no opening)
  [-2.4, 2.4].forEach(function (gx) { boxMesh(gx - 0.24, gx + 0.24, 0, 4.9, 16.94, 17.32, wmat('wall', 0.3, 1.9, 0xa2afb6, 0.82, 0.1)); ib(gx, 4.98, 17.13, 0.62, 0.16, 0.54, 0, 0, 0, 0x2c363c); });
  boxMesh(-2.16, 2.16, 0.12, 3.6, 17.12, 17.24, wmat('corr', 3.2, 1.4, 0x6f7d85, 0.6, 0.42));
  ib(0, 1.9, 17.06, 4.3, 0.16, 0.1, 0, 0, 0, 0x1d252a);
  ib(0, 2.9, 17.06, 4.3, 0.16, 0.1, 0, 0, 0, 0x1d252a);
  // faded gate notice board
  var gs = new THREE.Mesh(new THREE.PlaneGeometry(1.5, 0.4), bas({ map: T.signSec, color: 0xb9c2c2, transparent: true, opacity: 0.9 }));
  gs.position.set(0, 3.05, 17.03); world.add(gs);
  // south wall rust streaks as thin grime boxes
  for (var i = 0; i < 14; i++) { var sx = rand(-18.4, 18.4); ib(sx, rand(0.6, 2.6), 17.035, rand(0.2, 0.6), rand(0.6, 2.0), 0.02, 0, 0, 0, 0x3c4448); }

  // ---- north / east / west: 4.0 m corrugated security fence with posts + wire ----
  function fenceRun(axis, fixed, a0, a1, h, seg, gap) {
    var pos = a0, k = 0;
    while (pos < a1 - 0.05) {
      var segLen = Math.min(seg, a1 - pos);
      if (gap && pos + segLen > gap[0] && pos < gap[1]) { pos += segLen; k++; continue; }
      var mt = wmat('corr', segLen / 1.6, h / 2.2, k % 2 ? 0x94a2aa : 0x8b99a1, 0.68, 0.36);
      if (axis === 'x') boxMesh(pos, pos + segLen, 0.22, h, fixed - 0.09, fixed + 0.09, mt);
      else boxMesh(fixed - 0.09, fixed + 0.09, 0.22, h, pos, pos + segLen, mt);
      // plinth + top rail + post
      if (axis === 'x') {
        boxMesh(pos, pos + segLen, 0, 0.24, fixed - 0.16, fixed + 0.16, MT.wall);
        ib(pos + segLen / 2, h + 0.03, fixed, segLen, 0.07, 0.12, 0, 0, 0, 0x4a555c);
        ib(pos + segLen / 2, h + 0.14, fixed, segLen, 0.025, 0.025, 0, 0, 0, 0x6d7a82);
        ib(pos + segLen / 2, h + 0.22, fixed + 0.05, segLen, 0.02, 0.02, 0, 0, 0.03, 0x606d75);
        ib(pos + 0.07, (h + 0.3) / 2, fixed, 0.15, h + 0.3, 0.15, 0, 0, 0, 0x39444b);
        // corrugation seams
        for (var s = 1; s < segLen / 1.6; s++) ib(pos + s * 1.6, h / 2 + 0.1, fixed + (fixed > 0 ? -0.095 : 0.095), 0.045, h - 0.2, 0.02, 0, 0, 0, 0x4c585f);
      } else {
        boxMesh(fixed - 0.16, fixed + 0.16, 0, 0.24, pos, pos + segLen, MT.wall);
        ib(fixed, h + 0.03, pos + segLen / 2, 0.12, 0.07, segLen, 0, 0, 0, 0x4a555c);
        ib(fixed, h + 0.14, pos + segLen / 2, 0.025, 0.025, segLen, 0, 0, 0, 0x6d7a82);
        ib(fixed + 0.05, h + 0.22, pos + segLen / 2, 0.02, 0.02, segLen, 0, 0, 0.03, 0x606d75);
        ib(fixed, (h + 0.3) / 2, pos + 0.07, 0.15, h + 0.3, 0.15, 0, 0, 0, 0x39444b);
        for (var t = 1; t < segLen / 1.6; t++) ib(fixed + (fixed > 0 ? -0.095 : 0.095), h / 2 + 0.1, pos + t * 1.6, 0.02, h - 0.2, 0.045, 0, 0, 0, 0x4c585f);
      }
      pos += segLen; k++;
    }
  }
  var H = 4.0;
  fenceRun('x', -17.12, -19.25, 19.25, H, 3.2, [-2.2, 3.0]);   // north fence with broken gap
  fenceRun('z', -19.12, -17.0, 17.0, H, 3.4);                  // west fence
  fenceRun('z', 19.12, -17.0, 17.0, H, 3.4);                   // east fence
  // corner posts
  [[-19.12, -17.12], [19.12, -17.12], [-19.12, 17.05], [19.12, 17.05]].forEach(function (p) {
    ib(p[0], 2.3, p[1], 0.26, 4.6, 0.26, 0, 0, 0, 0x323c42);
    ib(p[0], 4.66, p[1], 0.34, 0.1, 0.34, 0, 0, 0, 0x4c585f);
  });
  // ---- broken north fence gap: bent panels + fallen sheet (spawn gap for the backlot) ----
  var bend1 = boxMesh(-2.6, -1.1, 0.2, 3.5, -17.2, -17.1, wmat('corr', 1.0, 1.6, 0x89979f, 0.68, 0.36));
  bend1.position.set(-2.05, 1.75, -16.9); bend1.rotation.set(0.16, 0.5, 0.34);
  var bend2 = boxMesh(3.0, 4.3, 0.15, 3.3, -17.2, -17.1, wmat('corr', 0.9, 1.5, 0x89979f, 0.68, 0.36));
  bend2.position.set(3.6, 1.7, -16.86); bend2.rotation.set(-0.1, -0.42, -0.3);
  var fallen = boxMesh(-0.6, 1.4, 0.02, 0.06, -16.98, -16.3, wmat('corr', 1.3, 1.2, 0x7f8d95, 0.7, 0.34));
  fallen.position.set(0.5, 0.05, -16.55); fallen.rotation.set(0.06, 0.22, 0.02);
  // dark scrub beyond the gap
  boxMesh(-5, 8, 0, 0.17, -18.3, -17.35, std({ color: 0x131a1e, roughness: 0.98, metalness: 0 }));
  // flood masts outside the yard (silhouette)
  [[-21.5, -15.5, 8.6], [21.3, -13.0, 9.2], [21.4, 11.0, 8.2]].forEach(function (m) {
    ib(m[0], m[2] / 2, m[1], 0.26, m[2], 0.26, 0, 0, 0, 0x1e262c);
    boxMesh(m[0] - 1.2, m[0] + 1.2, m[2], m[2] + 0.16, m[1] - 0.28, m[1] + 0.1, std({ color: 0x2a343b, roughness: 0.6, metalness: 0.4 }));
    var fl = new THREE.Mesh(new THREE.PlaneGeometry(0.7, 0.3), bas({ color: 0xdfe9ff }));
    fl.position.set(m[0] - 0.6, m[2] - 0.12, m[1] + 0.12); world.add(fl);
    var fl2 = new THREE.Mesh(new THREE.PlaneGeometry(0.7, 0.3), bas({ color: 0xdfe9ff }));
    fl2.position.set(m[0] + 0.6, m[2] - 0.12, m[1] + 0.12); world.add(fl2);
  });
}

function buildHallShell() {
  var i, o, b;
  // ---- four hall walls (concrete) ----
  var hw = byKind('hall-wall');
  for (i = 0; i < hw.length; i++) {
    o = hw[i]; b = bbox(o);
    var isX = b.w > b.d;
    wallFromObs(o, 'wall', isX ? b.w / 2.6 : 1.2, b.h / 2.6, 0xa6b3bb, 0.82, 0.1);
    // top coping
    ib(b.x, b.h + 0.05, b.z, isX ? b.w + 0.1 : b.w + 0.14, 0.12, isX ? b.d + 0.14 : b.d + 0.1, 0, 0, 0, 0x8e9aa1);
  }
  // south wall windows (facing front yard +Z) on h1
  addWindow(-6.4, 2.32, 7.4, 1.8, 1.15, 0, true);
  addWindow(-3.6, 2.32, 7.4, 1.8, 1.15, 0, true);
  addWindow(-0.8, 2.32, 7.4, 1.8, 1.15, 0, true);
  // big depot sign on the south wall exterior
  var sign1 = new THREE.Mesh(new THREE.PlaneGeometry(5.6, 1.4), MT.signDepot);
  sign1.position.set(-4.2, 2.86, 7.415); world.add(sign1);
  // gatehouse link band between h1/h2 and gatehouse (visual transom above door opening)
  boxMesh(2.0, 7.0, 3.3, 3.82, 7.0, 7.4, wmat('wall', 1.8, 0.2, 0xa6b3bb, 0.82, 0.1));
  // hall north wall interior painted sign
  var wm = new THREE.Mesh(new THREE.PlaneGeometry(6.4, 1.6), MT.wallMark);
  wm.position.set(-4.5, 2.86, -8.988); world.add(wm);
  // north wall high windows on h4
  addWindow(4.6, 3.05, -9.0, 1.5, 0.8, 0, true);
  addWindow(9.8, 3.05, -9.0, 1.5, 0.8, 0, true);
  // backlot roll-up door frame on north gap (x -1.8..1.8)
  boxMesh(-2.0, 2.0, 3.36, 3.88, -9.5, -8.92, wmat('shutter', 1.4, 0.35, 0x8f9aa0, 0.56, 0.46));
  ib(-1.86, 1.68, -9.22, 0.12, 3.36, 0.2, 0, 0, 0, 0x3c474e);
  ib(1.86, 1.68, -9.22, 0.12, 3.36, 0.2, 0, 0, 0, 0x3c474e);
  // half-lowered broken shutter hanging from the lintel (bottom at 2.25 m)
  var shd = boxMesh(-1.8, 1.8, 2.25, 3.5, -9.28, -9.2, wmat('shutter', 1.4, 0.6, 0x9aa5aa, 0.58, 0.44));
  shd.rotation.x = 0.03;
  // dangling torn shutter slat
  var slat = boxMesh(-0.2, 0.9, 2.0, 2.3, -9.24, -9.2, wmat('shutter', 0.6, 0.2, 0x8e999e, 0.6, 0.42));
  slat.position.set(0.35, 2.16, -9.18); slat.rotation.set(0.2, 0.1, -0.42);

  // ---- concrete pillars (6) with hazard base band + steel brackets ----
  var pl = byKind('pillar');
  for (i = 0; i < pl.length; i++) {
    o = pl[i]; b = bbox(o);
    var pm = nrm(std({ map: rndTex(T.wall, 0.4, 1.5), color: 0xa9b5bc, roughness: 0.86, metalness: 0.06 }), 0.36);
    var pg = chamferBox(b.w, b.h, b.d, 0.035);
    var pmesh = new THREE.Mesh(pg, pm);
    pmesh.position.set(b.x, b.h / 2, b.z); world.add(pmesh);
    // hazard band (4 faces)
    for (var s = 0; s < 4; s++) {
      var ry = s * MP / 2, nx = MS(ry), nz = MC(ry);
      var hz = new THREE.Mesh(new THREE.PlaneGeometry(s % 2 ? b.w : b.d, 0.62), MT.hazard);
      hz.position.set(b.x + nx * (b.w / 2 + 0.012), 0.62, b.z + nz * (b.d / 2 + 0.012)); hz.rotation.y = ry; world.add(hz);
    }
    // capital + base collars
    ib(b.x, 0.05, b.z, b.w + 0.12, 0.1, b.d + 0.12, 0, 0, 0, 0x7c878d);
    ib(b.x, b.h - 0.12, b.z, b.w + 0.16, 0.16, b.d + 0.16, 0, 0, 0, 0x3a444a);
    // top steel bracket to roof beam
    ib(b.x, b.h - 0.02, b.z, 0.14, 0.22, b.d + 0.5, 0, 0, 0, 0x4a565d);
    // scuff stripes on shaft
    ib(b.x, 1.7, b.z, b.w + 0.02, 0.05, b.d + 0.02, 0, 0, 0, 0x8d989e);
  }

  // ---- sorting chute walls (2) with chute-grid faces + slide lips ----
  var cw = byKind('chute-wall');
  for (i = 0; i < cw.length; i++) {
    o = cw[i]; b = bbox(o);
    boxMesh(o.minX, o.maxX, 0, b.h, o.minZ, o.maxZ, nrm(std({ map: rndTex(T.corr, b.w > b.d ? 1.4 : 0.8, 1.2), color: 0x7f8f98, roughness: 0.56, metalness: 0.42 }), 0.32));
    // top cap
    ib(b.x, b.h + 0.04, b.z, b.w + 0.08, 0.08, b.d + 0.08, 0, 0, 0, 0x3c474e);
  }
  // c1 (-1.0..2.6, -1.8..-1.0): chute face on south (+Z)
  var ch1 = new THREE.Mesh(new THREE.PlaneGeometry(3.56, 2.5), MT.chute);
  ch1.position.set(0.8, 1.45, -0.992); world.add(ch1);
  // c2 (-0.6..0.2, -6.2..-1.8): chute face on east (+X)
  var ch2 = new THREE.Mesh(new THREE.PlaneGeometry(4.36, 2.5), MT.chute);
  ch2.position.set(0.212, 1.45, -4.0); ch2.rotation.y = MP / 2; world.add(ch2);
  // chute slide lips (stay within 0.26 m of the wall face so blocked players never clip)
  for (i = 0; i < 3; i++) {
    var lz = -2.5 - i * 1.25;
    var lip = boxMesh(0.22, 0.42, 0.96, 1.02, lz - 0.42, lz + 0.42, nrm(std({ map: rndTex(T.corr, 0.3, 0.3), color: 0x95a3ab, roughness: 0.5, metalness: 0.46 }), 0.3));
    lip.rotation.z = 0.34;
  }
  // sorting-line label board on chute wall c1 north-facing bracket (overhead, y>2.1)
  ib(0.8, 2.55, -1.45, 2.6, 0.44, 0.06, 0, 0, 0, 0x2c363c);
  ib(0.8, 2.55, -1.41, 2.4, 0.3, 0.03, 0, 0, 0, 0xc9a53a);
}

function buildRoof() {
  var i;
  // ---- roof trusses over sorting hall (y ~3.95-4.2) ----
  var beamM = std({ color: 0x3d484f, roughness: 0.66, metalness: 0.42 });
  [-5.2, 0.2, 4.8].forEach(function (bz) {
    boxMesh(-9.1, 8.9, 3.9, 4.14, bz - 0.09, bz + 0.09, beamM);
    // gusset plates at pillars
    ib(-5.0, 3.98, bz, 0.5, 0.22, 0.3, 0, 0, 0, 0x4a565d);
    ib(3.8, 3.98, bz, 0.5, 0.22, 0.3, 0, 0, 0, 0x4a565d);
  });
  [-8.4, -5.0, -1.4, 2.2, 5.8, 8.4].forEach(function (bx) {
    boxMesh(bx - 0.07, bx + 0.07, 4.08, 4.26, -9.4, 7.2, beamM);
  });
  // dangling broken truss over the collapsed bay
  var d1 = boxMesh(-2.8, 0.2, 3.5, 3.62, -5.5, -5.38, beamM); d1.rotation.set(0, 0.4, 0.5); d1.position.set(-1.3, 3.5, -5.4);
  // ---- roof deck panels (two collapsed holes) ----
  function deck(x0, x1, z0, z1, ry, rz, yy) {
    var mt = nrm(std({ map: rndTex(T.roof, (x1 - x0) / 2.2, (z1 - z0) / 2.2), color: 0x88959c, roughness: 0.68, metalness: 0.36, side: THREE.DoubleSide }), 0.36);
    return boxMesh(x0, x1, (yy || 4.28), (yy || 4.28) + 0.08, z0, z1, mt);
  }
  deck(-9.25, -3.4, -9.55, 7.25);
  deck(5.4, 8.85, -9.55, 7.25);
  deck(-3.4, 5.4, 2.6, 7.25);
  deck(-3.4, 5.4, -9.55, -7.0);
  deck(0.2, 5.4, -7.0, -3.4);
  deck(-3.4, 5.4, -3.4, -1.0);
  deck(-3.4, 1.8, -1.0, 2.6);
  // torn sagging edge panels around the holes
  var torn1 = boxMesh(-3.4, -1.6, 4.28, 4.36, -3.4, -1.2, wmat('roof', 0.8, 1.0, 0x8a979e, 0.68, 0.36, { side: THREE.DoubleSide }));
  torn1.position.set(-2.5, 4.08, -2.3); torn1.rotation.z = 0.22; torn1.rotation.x = 0.12;
  // skylight remains over hole 2 (part of it still glazed)
  var skyM = std({ color: 0x8fb6d4, emissive: 0x4a7396, emissiveIntensity: 0.6, roughness: 0.25, metalness: 0.2, transparent: true, opacity: 0.42, side: THREE.DoubleSide });
  var sk = new THREE.Mesh(new THREE.PlaneGeometry(3.4, 1.6), skyM);
  sk.rotation.x = MP / 2; sk.position.set(3.5, 4.3, -0.2); world.add(sk);
  // skylight frame bars
  [1.8, 3.5, 5.2].forEach(function (fx) { ib(fx, 4.32, -0.2, 0.07, 0.1, 1.6, 0, 0, 0, 0x3b464d); });
  ib(3.5, 4.32, -1.0, 3.8, 0.09, 0.08, 0, 0, 0, 0x3b464d);
  // moonlight pool under the open skylight bay
  var pool = new THREE.Mesh(new THREE.PlaneGeometry(4.6, 3.4), bas({ map: T.glow, color: 0x9dc0e6, transparent: true, opacity: 0.2, blending: THREE.AdditiveBlending, depthWrite: false }));
  pool.rotation.x = -MP / 2; pool.position.set(3.2, 0.04, 0.9); world.add(pool);
  // faint volumetric shaft (reduced-effects keeps static opacity)
  var shaftM = bas({ color: 0x9fc4ea, transparent: true, opacity: 0.032, blending: THREE.AdditiveBlending, depthWrite: false, side: THREE.DoubleSide });
  var shaft = new THREE.Mesh(new THREE.CylinderGeometry(1.5, 3.0, 4.2, 12, 1, true), shaftM);
  shaft.position.set(3.2, 2.15, 0.9); world.add(shaft);
  U.beams.push({ mat: shaftM, base: 0.032 });
  // dangling cable + broken strap in the collapsed bay
  var cy = [2.1, 2.5, 2.8, 2.3];
  [-2.2, -1.0, 0.3, 1.3].forEach(function (cx, k) { ib(cx, cy[k], -5.2 + k * 0.5, 0.03, 1.2, 0.03, 0, 0.12, k % 2 ? 0.22 : -0.18, 0x1a2126); });

  // ---- office roof deck + rooftop plant ----
  boxMesh(8.45, 13.15, 3.02, 3.14, -9.55, 5.6, wmat('roof', 2.0, 6.0, 0x7f8c93, 0.68, 0.36, { side: THREE.DoubleSide }));
  // parapet
  ib(10.8, 3.22, -9.56, 4.7, 0.2, 0.1, 0, 0, 0, 0x4a565d);
  ib(10.8, 3.22, 5.62, 4.7, 0.2, 0.1, 0, 0, 0, 0x4a565d);
  // rooftop AC condenser + vent stacks (visual, above roof)
  boxMesh(9.4, 10.5, 3.14, 3.68, -7.6, -6.6, nrm(std({ map: rndTex(T.corr, 0.5, 0.3), color: 0x8e9ba2, roughness: 0.56, metalness: 0.42 }), 0.3));
  ib(9.95, 3.7, -7.1, 0.86, 0.05, 0.7, 0, 0, 0, 0x1c2328);
  ib(12.3, 3.5, -2.4, 0.34, 0.72, 0.34, 0, 0, 0, 0x59666e);
  ib(12.3, 3.88, -2.4, 0.5, 0.08, 0.5, 0, 0, 0, 0x3d484f);
  // conduit runs along the office roof edge
  ib(10.8, 3.2, 5.3, 4.4, 0.06, 0.06, 0, 0, 0, 0x2b343a);

  // ---- gatehouse roof slab + small parapet ----
  boxMesh(1.82, 7.2, 3.2, 3.32, 6.82, 12.18, wmat('roof', 1.6, 1.6, 0x7e8b92, 0.68, 0.36, { side: THREE.DoubleSide }));
  ib(4.5, 3.4, 6.84, 5.4, 0.16, 0.1, 0, 0, 0, 0x4a565d);
  ib(4.5, 3.4, 12.16, 5.4, 0.16, 0.1, 0, 0, 0, 0x4a565d);
  ib(1.84, 3.4, 9.5, 0.1, 0.16, 5.3, 0, 0, 0, 0x4a565d);
  ib(7.18, 3.4, 9.5, 0.1, 0.16, 5.3, 0, 0, 0, 0x4a565d);
  // small roof hatch over the gatehouse
  boxMesh(5.6, 6.6, 3.32, 3.62, 8.8, 9.8, std({ color: 0x3f4b52, roughness: 0.7, metalness: 0.3 }));
}

/* ===== Parcel Depot — gatehouse, office, dock, trailers, waist/high props, clutter, Sculta props ===== */

var CARD_TINTS = [0xf6ead8, 0xe8d6bd, 0xd4bea2, 0xc7ab8a, 0xeddfc8, 0xbfa586];
function carton(x, y0, z, w, h, d, ry, tint) {
  X.boxC.box(x, y0 + h / 2, z, w, h, d, ry || 0, 0, 0, tint === undefined ? CARD_TINTS[MF(rand(0, CARD_TINTS.length))] : tint);
}
function plank(x, y0, z, w, h, d, ry, tint, rx, rz) {
  X.boxW.box(x, y0 + h / 2, z, w, h, d, ry || 0, rx || 0, rz || 0, tint === undefined ? 0xdfc7a8 : tint);
}
function steel(x, y0, z, w, h, d, ry, col, rx, rz) {
  X.box.box(x, y0 + h / 2, z, w, h, d, ry || 0, rx || 0, rz || 0, col === undefined ? 0x8f9aa1 : col);
}
function wheelX(x, y, z, r, w, col) {
  X.cylD.add(mBox(x, y, z, r, w, r, 0, 0, MP / 2), col === undefined ? 0x161b1f : col);
}

/* ---------------- gatehouse ---------------- */
function buildGatehouse() {
  var i, o, b, k;
  var gw = byKind('gatehouse-wall'), gd = byKind('gatehouse-doorstub');
  gw.forEach(function (o) {
    b = bbox(o); var isX = b.w > b.d;
    wallFromObs(o, 'wall', isX ? b.w / 2.6 : 0.5, b.h / 2.6, 0xa8b4bc, 0.84, 0.08);
    ib(b.x, b.h + 0.045, b.z, isX ? b.w + 0.08 : b.w + 0.1, 0.09, isX ? b.d + 0.1 : b.d + 0.08, 0, 0, 0, 0x8c989f);
  });
  gd.forEach(function (o) { b = bbox(o); wallFromObs(o, 'wall', b.w / 2.6, b.h / 2.6, 0xa8b4bc, 0.84, 0.08); ib(b.x, b.h + 0.05, b.z, b.w + 0.08, 0.1, b.d + 0.08, 0, 0, 0, 0x8c989f); });
  // inner wall lining strip (painted teal dado) on g1/g2 inner faces
  var dado = 0x35504f;
  ib(2.42, 0.55, 8.5, 0.02, 1.0, 2.4, 0, 0, 0, dado);
  ib(6.58, 0.55, 9.2, 0.02, 1.0, 4.2, 0, 0, 0, dado);
  ib(4.5, 0.55, 11.58, 4.0, 1.0, 0.02, 0, 0, 0, dado);
  // windows (east, south, west faces)
  addWindow(7.0, 1.9, 8.3, 1.2, 1.0, MP / 2, true);
  addWindow(7.0, 1.9, 10.3, 1.2, 1.0, MP / 2, true);
  addWindow(3.5, 1.95, 12.0, 1.5, 1.05, 0, true);
  addWindow(5.5, 1.95, 12.0, 1.5, 1.05, 0, true);
  addWindow(2.0, 1.9, 8.5, 1.0, 0.95, -MP / 2, true);
  // west opening (z 10.0..11.6) lintel + steel trim
  boxMesh(2.0, 2.4, 2.92, 3.2, 10.0, 11.6, wmat('wall', 0.2, 0.14, 0xa0acb4, 0.84, 0.08));
  ib(2.02, 2.9, 10.0, 0.1, 2.9, 0.1, 0, 0, 0, 0x4a565d);
  ib(2.02, 2.9, 11.6, 0.1, 2.9, 0.1, 0, 0, 0, 0x4a565d);
  // north doorway into hall (x 3.6..6.6) header + jambs
  boxMesh(3.6, 6.6, 2.98, 3.4, 7.0, 7.4, wmat('wall', 1.2, 0.16, 0xa0acb4, 0.84, 0.08));
  // SECURITY sign on the south face
  var sg = new THREE.Mesh(new THREE.PlaneGeometry(2.3, 0.6), MT.signSec);
  sg.position.set(4.9, 2.76, 12.012); world.add(sg);
  // interior: reception counter along the south wall, monitors, wall board
  var cM = nrm(std({ map: rndTex(T.office, 1.4, 0.4), color: 0x98a29c, roughness: 0.84, metalness: 0.06 }), 0.32);
  boxMesh(2.6, 6.2, 0, 0.92, 11.06, 11.58, cM);
  boxMesh(2.5, 6.3, 0.92, 0.98, 11.02, 11.6, std({ color: 0x4a565d, roughness: 0.5, metalness: 0.34 }));
  ib(3.05, 1.14, 11.3, 0.5, 0.32, 0.06, 0.25, 0, 0, 0x1a2024);
  ib(3.05, 1.05, 11.44, 0.3, 0.12, 0.22, 0.25, 0, 0, 0x222a2f);
  ib(3.6, 1.2, 11.34, 0.46, 0.3, 0.05, 0.2, 0, 0, 0x1b2226);
  ib(4.4, 0.99, 11.3, 0.36, 0.02, 0.26, 0.1, 0, 0, 0xb9b39f);
  ib(5.4, 0.99, 11.3, 0.28, 0.03, 0.22, -0.12, 0, 0, 0xc9c3ad);
  // small washing machine / locker against g2 inner face (visual, flush against wall)
  steel(6.28, 0, 7.9, 0.56, 1.15, 0.62, 0, 0x55626a);
  ib(6.27, 0.72, 7.9, 0.05, 0.36, 0.36, 0, 0, 0, 0x1d2429);
  ib(6.28, 0.86, 8.222, 0.44, 0.11, 0.025, 0, 0, 0, 0x28323a);
  ib(6.28, 0.58, 8.218, 0.34, 0.30, 0.04, 0, 0, 0, 0x1b2328);
  ib(6.28, 1.09, 8.2, 0.5, 0.03, 0.025, 0, 0, 0, 0x8d99a1);
  // wire basket tray on wall
  ib(6.56, 2.2, 9.9, 0.06, 0.36, 0.64, 0, 0, 0, 0x4d5a62);
  ib(6.56, 2.2, 9.9, 0.06, 0.05, 0.66, 0, 0, 0, 0x8d9aa1);
}

/* ---------------- east office / changing rooms ---------------- */
function buildOffice() {
  var ow = byKind('office-wall'), op = byKind('office-partition');
  function wall(o) {
    var b = bbox(o), isX = b.w > b.d;
    boxMesh(o.minX, o.maxX, 0, b.h, o.minZ, o.maxZ, wmat('office', isX ? b.w / 2.2 : 0.75, b.h / 2.3, 0xa9b1ab, 0.86, 0.04));
    ib(b.x, b.h + 0.04, b.z, isX ? b.w + 0.06 : b.w + 0.08, 0.08, isX ? b.d + 0.08 : b.d + 0.06, 0, 0, 0, 0x5d686b);
  }
  ow.forEach(wall); op.forEach(wall);
  // west windows looking into the sorting hall (x = 8.6 face)
  addWindow(8.6, 1.8, -7.7, 1.3, 1.05, -MP / 2, true);
  addWindow(8.6, 1.8, -5.6, 1.3, 1.05, -MP / 2, true);
  addWindow(8.6, 1.8, 1.4, 1.3, 1.05, -MP / 2, true);
  addWindow(8.6, 1.8, 3.6, 1.3, 1.05, -MP / 2, true);
  // east corridor windows (x = 13.0 face)
  addWindow(13.0, 1.75, -7.4, 1.2, 1.0, MP / 2, true);
  addWindow(13.0, 1.75, -5.2, 1.2, 1.0, MP / 2, true);
  addWindow(13.0, 1.75, 0.1, 1.2, 1.0, MP / 2, true);
  addWindow(13.0, 1.75, 2.6, 1.2, 1.0, MP / 2, true);
  // south wall window (z = 5.4 face)
  addWindow(11.0, 1.8, 5.4, 1.6, 1.0, 0, true);
  // door frames on the west opening (x 8.6..9.0, z -2.8..-1.2) and east opening (x 12.6..13.0)
  function doorFrame(x0, x1, z0, z1) {
    var cx = (x0 + x1) / 2;
    boxMesh(x0, x1, 2.42, 2.72, z0, z1, wmat('office', 0.4, 0.14, 0x8f9892, 0.86, 0.04));
    ib(x0 + 0.04, 1.2, z0 + 0.045, x1 - x0 + 0.04, 2.42, 0.09, 0, 0, 0, 0x4e5a5c);
    ib(x0 + 0.04, 1.2, z1 - 0.045, x1 - x0 + 0.04, 2.42, 0.09, 0, 0, 0, 0x4e5a5c);
  }
  doorFrame(8.64, 8.96, -2.8, -1.2);
  doorFrame(12.64, 12.96, -2.8, -1.2);
  // interior fittings (flush against partitions/walls, no floor obstruction)
  // changing-room bench along the north end (thin, against the north wall)
  steel(10.8, 0, -8.72, 1.7, 0.45, 0.42, 0, 0x5d686a);
  plank(10.8, 0.45, -8.72, 1.74, 0.06, 0.46, 0, 0xcfb692);
  // coat hooks strip on partition p1 (north face)
  ib(10.0, 2.2, -5.22, 1.4, 0.07, 0.05, 0, 0, 0, 0x39444a);
  for (var h = 0; h < 4; h++) ib(9.45 + h * 0.36, 2.12, -5.18, 0.03, 0.16, 0.03, 0, 0, 0, 0x8d989e);
  // notice board on office partition p2 (west face)
  ib(10.79, 1.7, 1.0, 0.04, 0.62, 0.9, 0, 0, 0, 0x3a4448);
  ib(10.77, 1.7, 1.0, 0.03, 0.52, 0.8, 0, 0, 0, 0xc7bfa6);
  // stacked changing lockers along east wall inside store room (z -3.4..-2.0, x 12.2..12.58)
  steel(12.36, 0, -3.2, 0.42, 1.72, 1.5, 0, 0x3f5a5c);
  ib(12.14, 0.92, -3.2, 0.02, 0.14, 1.44, 0, 0, 0, 0x1e282a);
  for (var l = 0; l < 3; l++) { ib(12.145, 0.92, -3.75 + l * 0.55, 0.03, 0.2, 0.03, 0, 0, 0, 0x96a2a6); ib(12.145, 1.5, -3.75 + l * 0.55, 0.02, 0.03, 0.5, 0, 0, 0, 0x22302f); }
  // office shelving along south wall inside (x 9.2..10.6, z 4.68..4.98)
  steel(9.9, 0, 4.8, 1.4, 0.06, 0.32, 0, 0x4d5a60);
  steel(9.9, 0.85, 4.8, 1.4, 0.05, 0.32, 0, 0x4d5a60);
  ib(9.3, 0.85, 4.8, 0.06, 1.75, 0.3, 0, 0, 0, 0x4d5a60);
  ib(10.5, 0.85, 4.8, 0.06, 1.75, 0.3, 0, 0, 0, 0x4d5a60);
  carton(9.6, 0.06, 4.8, 0.42, 0.34, 0.3, 0, 0xe8d6bd);
  carton(10.2, 0.06, 4.8, 0.46, 0.5, 0.3, 0, 0xd4bea2);
  carton(9.75, 0.9, 4.8, 0.5, 0.3, 0.28, 0, 0xf1e0c9);
  // conduit + fuse box on north office wall
  ib(9.8, 2.55, -8.98, 2.6, 0.06, 0.05, 0, 0, 0, 0x2c363b);
  ib(11.0, 2.4, -8.97, 0.36, 0.5, 0.12, 0, 0, 0, 0x566369);
}

/* ---------------- dock canopy, shutters, trailers ---------------- */
function buildDock() {
  var i, bz;
  // steel edge beam along the open west side of the hall (x = -9), high above head
  boxMesh(-9.32, -9.1, 3.56, 3.82, -9.2, 7.2, std({ color: 0x3b464d, roughness: 0.62, metalness: 0.42 }));
  // canopy slabs over the three loading bays + truss struts back to the hall wall
  [-6.1, 0.0, 6.1].forEach(function (cz, k) {
    var cm = nrm(std({ map: rndTex(T.corr, 1.8, 1.3), color: 0x8f9da4, roughness: 0.66, metalness: 0.36, side: THREE.DoubleSide }), 0.34);
    var c = boxMesh(-12.55, -9.0, 3.9, 3.98, cz - 2.75, cz + 2.75, cm);
    c.rotation.z = -0.075; c.position.y = 3.98;
    ib(-9.5, 3.72, cz, 0.5, 0.1, 5.3, 0, 0, 0, 0x39444b);
    for (var s = -1; s <= 1; s += 2) {
      ib(-10.75, 3.78, cz + s * 2.4, 3.5, 0.09, 0.09, 0, 0, -0.2, 0x39444b);
      ib(-12.3, 3.62, cz + s * 2.4, 0.08, 0.5, 0.08, 0, 0, 0, 0x39444b);
    }
    // roll-up shutter housing + hanging shutter slats at x = -9.05
    boxMesh(-9.22, -8.9, 3.32, 3.86, cz - 1.4, cz + 1.4, wmat('shutter', 1.2, 0.3, 0x818d93, 0.6, 0.42));
    if (k === 0) {
      var s0 = boxMesh(-9.14, -9.06, 2.62, 3.36, cz - 1.26, cz + 1.26, wmat('shutter', 1.1, 0.5, 0x8d989d, 0.58, 0.44));
      s0.rotation.z = 0.02;
    } else if (k === 1) {
      // bay 02 wide open: twisted shutter bundle at the top
      var s1 = boxMesh(-9.16, -9.04, 3.02, 3.38, cz - 1.2, cz + 1.2, wmat('shutter', 1.0, 0.24, 0x8b969b, 0.58, 0.44));
      s1.rotation.x = 0.07;
      var sl = boxMesh(-9.18, -9.06, 2.44, 3.05, cz + 0.5, cz + 1.2, wmat('shutter', 0.5, 0.2, 0x889398, 0.6, 0.42));
      sl.rotation.set(0, 0.18, -0.24);
    } else {
      var s2 = boxMesh(-9.14, -9.06, 1.94, 3.36, cz - 1.26, cz + 1.26, wmat('shutter', 1.1, 0.8, 0x8d989d, 0.58, 0.44));
      s2.rotation.z = -0.025;
    }
  });
  // bumper pads along the hall wall edge between bays (rubber, instanced dark boxes)
  [-8.9, -3.5, 3.5, 8.6].forEach(function (z) { steel(-9.05, 0.85, z, 0.22, 0.34, 0.6, 0, 0x1a2024); steel(-9.05, 0.55, z, 0.16, 0.2, 0.44, 0, 0x222a2e); });
  // drain channel along the apron (dark grate strip, flat)
  boxMesh(-9.75, -9.5, 0.02, 0.052, -8.6, 8.2, std({ color: 0x1b2126, roughness: 0.8, metalness: 0.3 }));
  for (i = 0; i < 22; i++) ib(-9.62, 0.055, -8.4 + i * 0.76, 0.16, 0.012, 0.34, 0, 0, 0, 0x3c474e);

  // ---- 4 trailer bodies ----
  var tb = byKind('truck-body');
  tb.forEach(function (o, idx) {
    var b = bbox(o);
    var longZ = b.d > b.w;
    var sideM = wmat('truck', longZ ? b.d / 2.2 : b.w / 2.8, b.h / 2.6, 0xc2ced2, 0.56, 0.34);
    // main body inset 0.06 on the door (+X) side; recessed chassis gap under 0.55
    boxMesh(o.minX, o.maxX - 0.06, 0.55, b.h, o.minZ, o.maxZ, sideM);
    // roof cap
    boxMesh(o.minX - 0.03, o.maxX - 0.03, b.h, b.h + 0.05, o.minZ - 0.03, o.maxZ + 0.03, std({ color: 0x7c8990, roughness: 0.7, metalness: 0.3 }));
    // roll-up rear door (+X)
    var dm = wmat('shutter', longZ ? 1.2 : 1.4, 1.1, 0xa7b1b5, 0.58, 0.44);
    var door = boxMesh(o.maxX - 0.06, o.maxX, 0.62, b.h - 0.1, o.minZ + 0.06, o.maxZ - 0.06, dm);
    // door guide rails + bottom bar
    ib(o.maxX - 0.03, 1.9, o.minZ + 0.05, 0.1, 2.6, 0.1, 0, 0, 0, 0x3c474e);
    ib(o.maxX - 0.03, 1.9, o.maxZ - 0.05, 0.1, 2.6, 0.1, 0, 0, 0, 0x3c474e);
    ib(o.maxX - 0.02, 0.66, b.z, 0.06, 0.14, b.d - 0.2, 0, 0, 0, 0x262f34);
    // under-frame rails + axle + wheels
    ib(b.x, 0.5, b.z, b.w - 0.3, 0.16, b.d - 0.3, 0, 0, 0, 0x232b30);
    if (longZ) {
      [-0.62, 0.62].forEach(function (dz) { wheelX(b.x, 0.4, b.z + dz, 0.4, 0.3); });
      ib(b.x, 0.4, b.z, 0.12, 0.12, 1.5, 0, 0, 0, 0x1c2327);
    } else {
      [b.minX + 0.8, b.maxX - 1.0].forEach(function (wx) { wheelX(wx, 0.28, o.minZ + 0.18, 0.28, 0.22); wheelX(wx, 0.28, o.maxZ - 0.18, 0.28, 0.22); });
    }
    // tail lamps + plate
    ib(o.maxX - 0.01, 0.86, o.minZ + 0.22, 0.04, 0.12, 0.22, 0, 0, 0, 0x7a2a22);
    ib(o.maxX - 0.01, 0.86, o.maxZ - 0.22, 0.04, 0.12, 0.22, 0, 0, 0, 0x7a2a22);
    // roof ribs
    for (var r = 0; r < (longZ ? 3 : 5); r++) ib(o.minX + (longZ ? 0.1 : 0.4 + r * 0.7), b.h + 0.06, longZ ? o.minZ + 0.45 + r * 0.65 : b.z, longZ ? 0.08 : 0.5, 0.03, longZ ? 0.5 : 0.08, 0, 0, 0, 0x5f6c73);
    // dock mirror arm / mud flap details
    if (idx === 3) {
      // backlot wreck: bent side panel + open tear in the body side facing the yard
      var tear = boxMesh(o.minX - 0.014, o.minX - 0.006, 1.2, 2.5, o.minZ + 0.35, o.maxZ - 0.55, bas({ color: 0x070b0e }));
      var flap = boxMesh(o.minX - 0.06, o.minX + 0.03, 1.3, 2.5, o.minZ + 0.2, o.maxZ - 0.4, wmat('truck', 1.4, 0.7, 0x8f9da2, 0.6, 0.32));
      flap.position.set(o.minX - 0.02, 1.9, b.z); flap.rotation.z = -0.16; flap.rotation.y = 0.07;
    }
  });
}

/* ---------------- waist / high obstacle props ---------------- */
function buildObstacleProps() {
  var i, o, b;
  // ---- pallet stacks (4): 2 pallets + cartons to h = 1.0 ----
  byKind('pallet-stack').forEach(function (o) {
    var b = bbox(o), x = b.x, z = b.z, w = b.w - 0.06, d = b.d - 0.06;
    plank(x, 0, z, w, 0.13, d, 0, 0xd9c2a0);
    plank(x + 0.03, 0.13, z - 0.02, w, 0.13, d, 0.03, 0xcfb692);
    // cartons on top up to 1.0
    carton(x - 0.27, 0.27, z - 0.18, w * 0.46, 0.42, d * 0.55, 0.02, 0xead9c0);
    carton(x + 0.27, 0.27, z + 0.16, w * 0.46, 0.42, d * 0.55, -0.03, 0xd8c3a8);
    carton(x - 0.24, 0.27, z + 0.26, w * 0.42, 0.42, d * 0.4, 0.05, 0xc7ab8a);
    carton(x + 0.1, 0.70, z - 0.06, w * 0.6, 0.285, d * 0.62, 0.06, 0xf1e0c9);
  });
  // ---- carton stacks (4): irregular parcel piles to h = 1.0 ----
  byKind('carton-stack').forEach(function (o, k) {
    var b = bbox(o), x = b.x, z = b.z, w = b.w - 0.05, d = b.d - 0.05;
    carton(x - w * 0.25, 0, z - d * 0.02, w * 0.48, 0.4, d * 0.92, 0.02, CARD_TINTS[k % 6]);
    carton(x + w * 0.25, 0, z + d * 0.04, w * 0.48, 0.46, d * 0.82, -0.03, CARD_TINTS[(k + 2) % 6]);
    carton(x + w * 0.02, 0.4, z - d * 0.06, w * 0.62, 0.36, d * 0.72, 0.07, CARD_TINTS[(k + 4) % 6]);
    carton(x - w * 0.1, 0.76, z + d * 0.04, w * 0.46, 0.24, d * 0.54, -0.05, CARD_TINTS[(k + 1) % 6]);
    // loose packing tape roll + flat label
    X.boxC.box(x + w * 0.3, 0.015, z - d * 0.36, 0.3, 0.02, 0.22, 0.4, 0, 0, 0xe9dcc2);
  });
  // ---- scrap / parcel piles (3): flattened cartons, broken pallet boards, crumpled paper to ~0.95 ----
  byKind('scrap-pile').forEach(function (o, k) {
    var b = bbox(o), x = b.x, z = b.z, w = b.w - 0.06, d = b.d - 0.06;
    plank(x - 0.1, 0.02, z - 0.1, w * 0.9, 0.08, 0.18, 0.3 + k * 0.2, 0xcdb693, 0.18, 0.06);
    plank(x + 0.12, 0.08, z + 0.12, w * 0.85, 0.08, 0.16, -0.4 + k * 0.15, 0xbca37f, -0.2, -0.08);
    plank(x, 0.16, z, w * 0.8, 0.07, 0.2, 0.12, 0xd6bd98, 0.1, 0.35);
    carton(x - 0.14, 0.2, z + 0.12, w * 0.6, 0.42, d * 0.5, 0.24, CARD_TINTS[(k + 1) % 6]);
    carton(x + 0.18, 0.24, z - 0.1, w * 0.55, 0.34, d * 0.5, -0.32, CARD_TINTS[(k + 3) % 6]);
    carton(x - 0.02, 0.58, z - 0.04, w * 0.6, 0.26, d * 0.46, 0.5, CARD_TINTS[(k + 5) % 6]);
    X.boxC.box(x + 0.1, 0.86, z + 0.02, 0.34, 0.14, 0.28, 0.7, 0.1, 0.1, 0xe4d2b8);
    X.boxC.box(x - 0.3, 0.7, z - 0.16, 0.3, 0.22, 0.3, -0.5, 0.25, -0.2, 0xd8c3a8);
  });
  // ---- cart wrecks (2): tipped hand truck + sliding parcels to 1.0 ----
  byKind('cart-wreck').forEach(function (o, k) {
    var b = bbox(o), x = b.x, z = b.z, w = b.w - 0.04, d = b.d - 0.04;
    // tipped frame (two rails + cross bars + toe plate), leaning ~35°
    steel(x - 0.05, 0.06, z, w * 0.9, 0.1, 0.08, 0.3, 0x4c5a63, 0, 0.62);
    steel(x + 0.1, 0.06, z + 0.06, w * 0.86, 0.09, 0.08, 0.32, 0x4c5a63, 0, 0.62);
    steel(x + 0.02, 0.38, z, w * 0.76, 0.08, 0.72, 0.28, 0x5d6b74, 0, 0.98);
    steel(x - 0.1, 0.02, z, 0.5, 0.06, d * 0.7, 0.3, 0x39444b);
    wheelX(x + 0.16, 0.26, z - d * 0.26, 0.24, 0.12);
    wheelX(x + 0.16, 0.26, z + d * 0.26, 0.24, 0.12);
    carton(x - 0.1, 0.2, z + d * 0.05, w * 0.56, 0.42, d * 0.66, 0.4, CARD_TINTS[(k + 2) % 6]);
    carton(x - 0.02, 0.6, z - d * 0.06, w * 0.48, 0.3, d * 0.58, -0.2, CARD_TINTS[(k + 5) % 6]);
    carton(x + 0.02, 0.88, z + 0.02, w * 0.4, 0.115, d * 0.5, 0.8, 0xe8d6bd);
  });
  // ---- forklift wreck (1.6 × 1.0, h = 1.2): yellow body + tilted mast + forks ----
  byKind('forklift-wreck').forEach(function (o) {
    var b = bbox(o), x = b.x, z = b.z, yel = 0xc99a28, dk = 0x2a3338;
    steel(x - 0.28, 0.22, z, b.w * 0.62, 0.52, b.d * 0.82, 0, yel, 0, 0.03);
    steel(x - 0.4, 0.6, z, 0.52, 0.7, b.d * 0.7, 0, dk);
    // counterweight
    steel(x - 0.68, 0.16, z, 0.24, 0.74, b.d * 0.8, 0, 0x39434a);
    // overhead guard (collapsed low)
    steel(x - 0.3, 0.98, z - b.d * 0.3, 0.76, 0.06, 0.06, 0, dk, 0, 0.06);
    steel(x - 0.3, 0.98, z + b.d * 0.3, 0.76, 0.06, 0.06, 0, dk, 0, 0.06);
    steel(x, 0.86, z - b.d * 0.26, 0.44, 0.34, 0.05, 0, dk, 0, 0.06);
    // wheels (rear small, front bigger)
    wheelX(x - 0.42, 0.24, z - b.d * 0.42, 0.24, 0.2);
    wheelX(x - 0.42, 0.24, z + b.d * 0.42, 0.24, 0.2);
    wheelX(x + 0.24, 0.3, z - b.d * 0.38, 0.3, 0.24);
    wheelX(x + 0.24, 0.3, z + b.d * 0.38, 0.3, 0.24);
    // mast tilted forward + lift chains + forks (top = 1.2)
    steel(x + 0.4, 0.1, z - 0.26, 0.1, 1.1, 0.1, 0, 0x333d43, 0, -0.24);
    steel(x + 0.4, 0.1, z + 0.26, 0.1, 1.1, 0.1, 0, 0x333d43, 0, -0.24);
    steel(x + 0.5, 0.1, z, 0.08, 0.14, 0.56, 0, 0x4b575e, 0, -0.24);
    steel(x + 0.58, 0.02, z - 0.2, 0.5, 0.05, 0.1, 0.0, 0x6a767c, 0.04, 0);
    steel(x + 0.58, 0.02, z + 0.2, 0.5, 0.05, 0.1, 0.0, 0x6a767c, 0.04, 0);
    ib(x - 0.1, 0.9, z, 0.3, 0.08, 0.22, 0, 0, 0, 0x181d21);
  });
  // ---- low cage trolleys (2): 1.2 × 0.6, h = 1.0 ----
  byKind('cage-trolley').forEach(function (o, k) {
    var b = bbox(o), x = b.x, z = b.z, w = b.w - 0.06, d = b.d - 0.06, col = 0x9aa4a9, dk = 0x3f4a51;
    steel(x, 0.18, z, w, 0.04, d, 0, dk);
    steel(x, 0.05, z, w - 0.2, 0.04, d - 0.16, 0, 0x2a3237);
    [[-1, -1], [1, -1], [-1, 1], [1, 1]].forEach(function (s) {
      steel(x + s[0] * w * 0.46, 0.04, z + s[1] * d * 0.44, 0.035, 0.94, 0.035, 0, col);
      wheelX(x + s[0] * w * 0.42, 0.06, z + s[1] * d * 0.4, 0.055, 0.05);
    });
    // horizontal rails (front/back/left/right) + top rim exactly 1.0
    [0.42, 0.68, 0.95].forEach(function (yy) {
      steel(x, yy, z - d * 0.44, w * 0.94, 0.03, 0.03, 0, col);
      steel(x, yy, z + d * 0.44, w * 0.94, 0.03, 0.03, 0, col);
      steel(x - w * 0.46, yy, z, 0.03, 0.03, d * 0.9, 0, col);
      steel(x + w * 0.46, yy, z, 0.03, 0.03, d * 0.9, 0, col);
    });
    // parcels inside
    carton(x - 0.18, 0.22, z, 0.48, 0.38, d * 0.7, 0.1, CARD_TINTS[k % 6]);
    carton(x + 0.24, 0.22, z - 0.03, 0.42, 0.3, d * 0.62, -0.14, CARD_TINTS[(k + 3) % 6]);
    carton(x + 0.05, 0.6, z + 0.02, 0.5, 0.3, d * 0.58, 0.22, CARD_TINTS[(k + 4) % 6]);
  });
  // ---- conveyor-low (0.8 × 5.0, h = 0.5): belt table along the sorting line ----
  byKind('conveyor-low').forEach(function (o) {
    var b = bbox(o), x = b.x, z = b.z, w = b.w - 0.04, d = b.d - 0.04, fr = 0x44525a, yl = 0xc9a02c;
    // legs
    [o.minZ + 0.35, b.z, o.maxZ - 0.35].forEach(function (lz) { steel(x - w * 0.42, 0, lz, 0.09, 0.42, 0.09, 0, fr); steel(x + w * 0.42, 0, lz, 0.09, 0.42, 0.09, 0, fr); });
    // side rails
    steel(x - w * 0.44, 0.4, z, 0.08, 0.1, d, 0, fr);
    steel(x + w * 0.44, 0.4, z, 0.08, 0.1, d, 0, fr);
    // belt surface (top = 0.47) + return rollers
    steel(x, 0.42, z, w * 0.8, 0.05, d, 0, 0x22292e);
    for (var r = 0; r < 9; r++) steel(x, 0.35, o.minZ + 0.35 + r * 0.54, w * 0.7, 0.05, 0.05, 0, 0x59666d);
    // yellow end rollers + guide flaps
    steel(x, 0.44, o.minZ + 0.04, w * 0.84, 0.1, 0.08, 0, yl);
    steel(x, 0.44, o.maxZ - 0.04, w * 0.84, 0.1, 0.08, 0, yl);
    // two flat envelopes riding the belt (≤ 0.5 m)
    X.boxC.box(x - 0.06, 0.485, z - 1.35, 0.5, 0.03, 0.36, 0.12, 0, 0, 0xe8d6bd);
    X.boxC.box(x + 0.04, 0.485, z + 1.4, 0.46, 0.03, 0.34, -0.18, 0, 0, 0xd4bea2);
    // side motor box (inside obstacle bounds)
    steel(x + w * 0.3, 0.1, z - 1.9, 0.22, 0.26, 0.3, 0, 0x2f3a40);
  });
  // ---- dock-step (1.2 × 1.2, h = 0.4): tread plate loading step ----
  byKind('dock-step').forEach(function (o) {
    var b = bbox(o), x = b.x, z = b.z, w = b.w - 0.04, d = b.d - 0.04;
    boxMesh(x - w / 2, x + w / 2, 0.02, 0.36, z - d / 2, z + d / 2, nrm(std({ map: rndTex(T.shutter, 0.6, 0.6), color: 0x8c979c, roughness: 0.56, metalness: 0.46 }), 0.32));
    boxMesh(x - w / 2, x + w / 2, 0.36, 0.4, z - d / 2, z + d / 2, nrm(std({ map: rndTex(T.hazard, 1.4, 1), color: 0xd8d2c2, roughness: 0.7, metalness: 0.1 }), 0.25));
    steel(x, 0, z, w - 0.18, 0.04, d - 0.18, 0, 0x2a3237);
  });
  // ---- high rack (0.8 × 3.0, h = 2.6) with cartons ----
  byKind('dock-rack').forEach(function (o) {
    var b = bbox(o), x = b.x, z = b.z, up = 0x2e5466, bm = 0xc98f2a;
    [-1, 1].forEach(function (sx) {
      [-1, 1].forEach(function (sz) {
        steel(x + sx * (b.w / 2 - 0.05), 0, z + sz * (b.d / 2 - 0.05), 0.08, b.h, 0.08, 0, up);
      });
      // horizontal beams at three levels
      [0.95, 1.72, 2.48].forEach(function (yy) {
        steel(x + sx * (b.w / 2 - 0.05), yy, z, 0.07, 0.1, b.d - 0.14, 0, bm);
      });
    });
    // side bracing
    ib(x - b.w / 2 + 0.05, 1.3, z - 1.0, 0.04, 0.06, 2.0, 0.7, 0, 0, up);
    ib(x + b.w / 2 - 0.05, 1.3, z + 1.0, 0.04, 0.06, 2.0, 0.7, 0, 0, up);
    // shelf decks (wood) + cartons on each level (top level top ≈ 2.6)
    [[0.95, 0.92], [1.72, 0.92], [2.48, 0.0]].forEach(function (lv, k) {
      if (k < 2) { plank(x, lv + 0.05, z, b.w - 0.14, 0.04, b.d - 0.16, 0, 0xc4ab88); }
    });
    // cartons level 1
    carton(x, 1.05, z - 0.95, 0.6, 0.5, 0.7, 0.03, 0xe8d6bd);
    carton(x, 1.05, z - 0.1, 0.6, 0.42, 0.66, -0.03, 0xd4bea2);
    carton(x, 1.05, z + 0.85, 0.6, 0.56, 0.72, 0.02, 0xf1e0c9);
    // cartons level 2
    carton(x, 1.82, z - 1.0, 0.58, 0.48, 0.66, 0.04, 0xd8c3a8);
    carton(x, 1.82, z - 0.15, 0.58, 0.38, 0.6, -0.05, 0xead9c0);
    carton(x, 1.82, z + 0.8, 0.6, 0.52, 0.7, 0.02, 0xc7ab8a);
    // top level cartons (h to 2.6)
    carton(x, 2.53, z - 0.8, 0.56, 0.07, 0.5, 0.03, 0xe0cdb2);
  });
}

/* ---------------- loose clutter (small, low, wall-hugging) ---------------- */
function buildClutter() {
  var i;
  // small cartons & parcels against walls (≤0.34 tall so nothing reads as a solid obstacle)
  [[-8.72, 2.6, 0.3, 0.26, 0.34], [-8.66, -4.2, 0.34, 0.22, 0.3], [-8.7, 4.1, 0.28, 0.2, 0.28],
   [8.5, -3.4, 0.3, 0.24, 0.3], [8.48, 4.6, 0.34, 0.28, 0.32], [-0.5, 6.66, 0.42, 0.22, 0.28],
   [1.0, 6.68, 0.3, 0.2, 0.24], [6.7, -8.7, 0.4, 0.26, 0.34], [12.4, -8.64, 0.34, 0.24, 0.3],
   [16.8, -12.8, 0.42, 0.32, 0.36], [15.4, -14.9, 0.38, 0.3, 0.34], [-11.6, -10.4, 0.36, 0.26, 0.3],
   [-7.8, -14.6, 0.4, 0.3, 0.34], [2.4, -15.8, 0.36, 0.28, 0.3], [-17.8, 2.4, 0.4, 0.3, 0.34],
   [13.2, 10.2, 0.36, 0.26, 0.3], [-4.2, 16.6, 0.42, 0.3, 0.32]].forEach(function (c, k) {
    carton(c[0], 0, c[1], c[2], c[4], c[3], rand(-0.5, 0.5), CARD_TINTS[k % 6]);
  });
  // loose pallet leaning against the north fence + stray boards
  plank(-15.6, 0.02, -16.72, 1.15, 0.1, 1.0, 0.2, 0xc9b08c);
  plank(-14.2, 0.02, -16.62, 1.1, 0.12, 0.95, -0.26, 0xb99e7a);
  // flattened cartons in the backlot's sorting discard area (low)
  X.boxC.box(-3.6, 0.05, -14.6, 1.2, 0.06, 0.8, 0.4, 0, 0, 0xd4bea2);
  X.boxC.box(-3.2, 0.1, -14.3, 1.0, 0.05, 0.7, -0.2, 0.04, 0, 0xead9c0);
  X.boxC.box(11.2, 0.06, -14.6, 1.0, 0.08, 0.72, 0.9, 0, 0, 0xc7ab8a);
  // shrink-wrap rolls + bale of flattened cartons in NE corner (against fence, low)
  steel(17.6, 0, -15.8, 0.7, 0.5, 0.9, 0.2, 0xd8cf9a);
  ib(17.6, 0.36, -15.8, 0.72, 0.06, 0.92, 0.2, 0, 0, 0x5d6b74);
  // a few bottles/cans near office door (tiny)
  for (i = 0; i < 5; i++) {
    var bx = 8.55 + rand(-0.12, 0.12), bz = -0.4 + i * 0.3;
    X.cylD.add(mBox(bx, 0.06, bz, 0.035, 0.12, 0.035, 0, 0, 0), i % 2 ? 0x4f7a5e : 0x7a5236);
  }
  // Stacked spare trolley wheels & a coiled strap near the dock edge
  for (i = 0; i < 3; i++) wheelX(-18.4, 0.07 + i * 0.14, -8.4, 0.26, 0.1);
}

/* ---------------- Sculta GLB props (3) ---------------- */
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
          if (o.isMesh) { o.castShadow = false; o.receiveShadow = false; o.updateMatrix(); }
        });
        world.add(root); U.propRoots.push(root);
      }, undefined, function () {});
    });
  }).catch(function () {});
}

/* ===== Parcel Depot — lights, FX, reduced-effects, build entry, hit targets ===== */

function addHangingLamp(x, y, z, color, intensity, dist, opt) {
  opt = opt || {};
  var w = opt.w || 0.4, d = opt.d || 0.22, halo = opt.halo === undefined ? 0.26 : opt.halo;
  var mat = std({ color: 0xfff3da, emissive: color, emissiveIntensity: opt.e || 1.1, roughness: 0.34, metalness: 0.05 });
  var lens = new THREE.Mesh(new THREE.BoxGeometry(w, 0.055, d), mat);
  lens.position.set(x, y, z); world.add(lens);
  ib(x, y + 0.075, z, w + 0.12, 0.08, d + 0.12, 0, 0, 0, 0x273035);
  ib(x, y + 0.14, z, 0.12, 0.07, 0.12, 0, 0, 0, 0x424d53);
  var top = opt.top || 4.24;
  cyl(x, (y + top) / 2 + 0.06, z, 0.018, MX(0.06, top - y - 0.06), 0, 0, 0, 0x20282c);
  var sm = new THREE.SpriteMaterial({ map: T.glow, color: color, transparent: true, opacity: halo, blending: THREE.AdditiveBlending, depthWrite: false, fog: false });
  var spr = new THREE.Sprite(sm); spr.position.set(x, y, z); var hs = opt.hs || 1.6; spr.scale.set(hs, hs, 1); world.add(spr);
  fix(x, y - 0.05, z, color, intensity, dist);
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

function buildLights() {
  // ---- sorting hall high-bay lamps ----
  var l1 = addHangingLamp(-2.2, 3.72, 0.7, 0xffd6a0, 22, 15, { top: 4.28, w: 0.52, d: 0.26, halo: 0.27, hs: 1.95, e: 1.12 });
  addFlick(l1, 1.5, 0.3, 0.1);
  var l2 = addHangingLamp(4.0, 3.72, -4.4, 0xd6e6ff, 18, 14, { top: 4.28, w: 0.7, d: 0.2, halo: 0.26, hs: 1.9, e: 1.12 });
  U.tubeRow = { t: 0.4, mat: l2.mat, k: 1, spr: l2.spr, base: l2.base, baseI: l2.baseI };
  var l3 = addHangingLamp(-5.2, 3.68, -6.2, 0xffcf92, 14, 12, { top: 4.28, w: 0.46, d: 0.22, halo: 0.22, hs: 1.65, e: 1.05 });
  addFlick(l3, 6.4, 1.6, 0.2);
  var l4 = addHangingLamp(-3.8, 3.7, 4.4, 0xffe0b4, 14, 12, { top: 4.28, w: 0.5, d: 0.24, halo: 0.24, hs: 1.7, e: 1.1 });
  addFlick(l4, 3.1, 2.2, 0.07);
  // emergency beacon hanging over the sorting chutes
  cyl(1.4, 3.8, -0.3, 0.014, 0.9, 0, 0, 0, 0x20282c);
  addBeacon(1.4, 3.3, -0.3, 0xff563c, 2.7, 0.4, 1.5, 0.95, 0.3);

  // ---- dock canopy lamps (west loading bays) ----
  var d1 = addHangingLamp(-10.6, 3.56, -6.1, 0xffb45c, 18, 14, { top: 3.94, w: 0.42, d: 0.24, halo: 0.26, hs: 1.85, e: 1.1 });
  addFlick(d1, 2.2, 0.6, 0.07);
  addHangingLamp(-10.6, 3.56, 0.0, 0xffc070, 15, 12, { top: 3.94, w: 0.42, d: 0.24, halo: 0.24, hs: 1.75, e: 1.08 });
  addHangingLamp(-10.6, 3.56, 6.1, 0xffb45c, 14, 12, { top: 3.94, w: 0.42, d: 0.24, halo: 0.23, hs: 1.7, e: 1.06 });
  groundGlow(-14.2, 0.0, 10.0, 9.0, 0xffb45c, 0.06);

  // ---- east office / changing rooms ----
  var o1 = addHangingLamp(10.2, 2.72, -6.6, 0xffc98a, 9, 7, { top: 3.02, w: 0.42, d: 0.2, halo: 0.18, hs: 1.2, e: 1.06 });
  addFlick(o1, 7.8, 1.1, 0.12);
  addHangingLamp(11.2, 2.72, -2.8, 0xd6e8dc, 6, 6, { top: 3.02, w: 0.4, d: 0.18, halo: 0.15, hs: 1.05, e: 0.96 });
  addHangingLamp(11.0, 2.72, 2.6, 0xffb96e, 8, 6.5, { top: 3.02, w: 0.42, d: 0.2, halo: 0.17, hs: 1.15, e: 1.05 });
  groundGlow(10.9, -6.2, 3.6, 4.2, 0xffc98a, 0.045);
  groundGlow(11.0, 2.6, 3.6, 3.6, 0xffb96e, 0.04);

  // ---- gatehouse (security) ----
  var g1 = addHangingLamp(4.5, 2.78, 9.4, 0xffc07a, 12, 8.5, { top: 3.2, w: 0.44, d: 0.22, halo: 0.22, hs: 1.4, e: 1.1 });
  addFlick(g1, 3.7, 0.8, 0.06);
  groundGlow(4.5, 9.4, 4.0, 3.6, 0xffc07a, 0.05);

  // ---- front yard ----
  var f1 = addWallFlood(3.2, 3.05, 12.02, 0, 1, 0xffd7a2, 20, 18, { e: 1.2, halo: 0.22, hs: 2.1, gw: 12.0, gd: 8.0, gx: 2.8, gz: 14.4, gop: 0.09 });
  addFlick(f1, 2.0, 0.5, 0.05);
  addWallFlood(-8.4, 3.0, 17.04, 0, -1, 0xbcd4ff, 14, 14, { e: 1.05, halo: 0.2, hs: 1.9, gw: 9.0, gd: 7.0, gx: -8.4, gz: 14.4, gop: 0.07 });
  addWallFlood(12.4, 3.0, 17.04, 0, -1, 0xffc47a, 12, 12, { e: 1.05, halo: 0.18, hs: 1.7, gw: 8.0, gd: 6.5, gx: 12.4, gz: 14.4, gop: 0.065 });

  // ---- north backlot ----
  addWallFlood(-5.0, 3.1, -9.42, 0, -1, 0xcfe0ff, 16, 14, { e: 1.12, halo: 0.21, hs: 2.0, gw: 9.0, gd: 6.8, gx: -5.0, gz: -12.2, gop: 0.075 });
  var n2 = addWallFlood(5.4, 3.1, -9.42, 0, -1, 0xffc47a, 14, 12, { e: 1.08, halo: 0.2, hs: 1.9, gw: 8.5, gd: 6.4, gx: 5.4, gz: -12.0, gop: 0.07 });
  addFlick(n2, 3.4, 0.9, 0.06);
  addWallFlood(10.2, 3.32, -17.04, 0, 1, 0xffb45c, 13, 12, { e: 1.08, halo: 0.2, hs: 1.85, gw: 8.5, gd: 6.0, gx: 10.2, gz: -14.6, gop: 0.065 });
  // NE corner hazard beacon on the fence post
  ib(17.92, 3.05, -16.4, 0.08, 0.9, 0.08, 0, 0, 0, 0x39444b);
  addBeacon(17.92, 3.6, -16.4, 0xff6a3c, 3.0, 1.2, 1.6, 0.92, 0.3);

  // ---- east corridor ----
  var e1 = addWallFlood(13.04, 2.56, -5.6, 1, 0, 0xb8d8ff, 10, 9.5, { e: 1.08, halo: 0.18, hs: 1.7, gw: 4.6, gd: 6.6, gx: 15.2, gz: -5.6, gop: 0.07 });
  addFlick(e1, 4.6, 0.7, 0.09);
  addWallFlood(13.04, 2.36, 2.8, 1, 0, 0xffb45c, 9, 8.5, { e: 1.05, halo: 0.17, hs: 1.55, gw: 4.2, gd: 5.6, gx: 15.2, gz: 2.8, gop: 0.065 });
  addWallFlood(19.0, 3.12, 0.0, -1, 0, 0xffb45c, 12, 12, { e: 1.06, halo: 0.19, hs: 1.8, gw: 5.5, gd: 8.0, gx: 16.4, gz: 0.0, gop: 0.06 });
}

function buildFx() {
  var N = 170, pos = new Float32Array(N * 3), col = new Float32Array(N * 3), i, c;
  for (i = 0; i < N; i++) {
    if (i < N * 0.45) {
      pos[i * 3] = rand(-8.6, 8.4); pos[i * 3 + 1] = rand(0.3, 3.9); pos[i * 3 + 2] = rand(-9.0, 6.8);
      c = [0.72, 0.8, 0.88];
    } else {
      pos[i * 3] = rand(-18.4, 18.4); pos[i * 3 + 1] = rand(0.25, 4.4); pos[i * 3 + 2] = rand(-16.4, 16.4);
      c = [0.58, 0.67, 0.76];
    }
    col[i * 3] = c[0]; col[i * 3 + 1] = c[1]; col[i * 3 + 2] = c[2];
  }
  var g = new THREE.BufferGeometry();
  g.setAttribute('position', new THREE.BufferAttribute(pos, 3));
  g.setAttribute('color', new THREE.BufferAttribute(col, 3));
  var pm = new THREE.PointsMaterial({ map: T.glow, size: 0.11, sizeAttenuation: true, vertexColors: true, transparent: true, opacity: 0.36, depthWrite: false, blending: THREE.AdditiveBlending });
  var pts = new THREE.Points(g, pm); pts.frustumCulled = false; world.add(pts); U.dust = pts;
  var dg = new THREE.BufferGeometry(); dg.setAttribute('position', new THREE.BufferAttribute(new Float32Array(0), 3));
  U.dummyDust = new THREE.Points(dg, new THREE.PointsMaterial({ size: 0, transparent: true, opacity: 0 }));
  // drifting paper scraps (hall + backlot + yard)
  [[-6.2, 1.1, -4.4], [-1.4, 1.6, 2.4], [2.8, 0.9, -6.2], [5.6, 1.4, 3.0], [-4.0, 1.8, -1.0],
   [0.6, 1.0, -13.2], [-6.8, 1.5, 12.4], [10.2, 1.2, 9.6]].forEach(function (p, k) {
    var m = new THREE.SpriteMaterial({ map: T.paper, color: 0xd8cfba, transparent: true, opacity: 0.86, depthWrite: false, rotation: rand(0, TAU) });
    var s = new THREE.Sprite(m); s.position.set(p[0], p[1], p[2]); s.scale.set(0.17, 0.13, 1); world.add(s);
    U.papers.push({ spr: s, x0: p[0], y0: p[1], z0: p[2], ph: k * 0.9, spd: rand(0.5, 0.9), amp: rand(0.35, 0.8), rot: rand(-0.7, 0.7) });
  });
  if (SM_FX) {
    SM_FX.dust = U.dust; SM_FX.fog = null;
    if (U.tubeRow) SM_FX.flicker.push(U.tubeRow);
    var node = { rotation: { z: 0 } }, zz = 0;
    Object.defineProperty(node.rotation, 'z', { get: function () { return zz; }, set: function (v) { zz = v; if (U.tick) U.tick(); } });
    SM_FX.sway.push({ __parcelDepot: true, node: node, base: 0, amp: 0, spd: 0, ph: 0 });
  }
  U.tick = tickParcel;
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
  } else {
    if (SM_FX) {
      SM_FX.dust = U.dust;
      if (U.tubeRow) { U.tubeRow.t = 0.35; SM_FX.flicker.push(U.tubeRow); }
    }
  }
  for (i = 0; i < U.puddles.length; i++) { p = U.puddles[i]; p.o.material.opacity = p.base; p.o.scale.set(1, 1, 1); }
}

function tickParcel() {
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
  for (i = 0; i < U.papers.length; i++) {
    p = U.papers[i];
    p.spr.position.set(p.x0 + MS(t * p.spd + p.ph) * p.amp, p.y0 + MS(t * p.spd * 0.7 + p.ph * 1.3) * 0.22, p.z0 + MC(t * p.spd * 0.8 + p.ph) * p.amp * 0.6);
    p.spr.material.rotation = p.ph + MS(t * p.spd * 0.6 + p.rot) * 0.5;
  }
  for (i = 0; i < U.beams.length; i++) U.beams[i].mat.opacity = U.beams[i].base * (0.86 + 0.22 * MS(t * 0.5 + i));
}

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

function buildMap(ctx) {
  THREE = ctx.THREE; MAP = ctx.MAP; world = ctx.world; fixtures = ctx.fixtures; SM_FX = ctx.SM_FX || null;
  TAU = ctx.TAU; rand = ctx.rand; cvs = ctx.cvs; mkTex = ctx.mkTex; addNormal = ctx.addNormal; chamferBox = ctx.chamferBox; addHit = ctx.addHit;
  T = {}; MT = {}; X = {};
  U.t = 0; U.frozen = null; U.tick = null; U.beacons.length = 0; U.puddles.length = 0; U.flick.length = 0;
  U.papers.length = 0; U.beams.length = 0; U.dust = null; U.dummyDust = null; U.tubeRow = null; U.props = []; U.propRoots = [];
  if (SM_FX) { SM_FX.sway.length = 0; SM_FX.flicker.length = 0; SM_FX.dust = null; SM_FX.fog = null; }
  OBS = MAP.obstacles || [];
  buildTextures();
  buildMaterials();
  buildInst();
  buildSky();
  buildGround();
  buildPerimeter();
  buildHallShell();
  buildRoof();
  buildGatehouse();
  buildOffice();
  buildDock();
  buildObstacleProps();
  buildClutter();
  buildLights();
  buildFx();
  X.box.flush(); X.boxC.flush(); X.boxW.flush(); X.boxP.flush();
  X.cyl.flush(); X.cylD.flush();
  X.oil.flush(); X.wet.flush(); X.haz.flush(); X.paperD.flush();
  buildObstacleHits(ctx);
  U.props = [
    { kind: 'sorting-bench', x: -3.4, y: 0, z: -8.6, ry: 0 },
    { kind: 'cage-cart', x: 6.4, y: 0, z: -8.7, ry: 0 },
    { kind: 'parcel-locker', x: 11.7, y: 0, z: -8.7, ry: 0 }
  ];
  buildProps();
}

  M["parcel-depot"] = { id: "parcel-depot", version: 1, data: DATA, build: buildMap };
})();
