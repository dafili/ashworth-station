/* Ashworth Ruin (ashworth-ruin) — frozen DATA (mapSha 45d31887) + canvas build(ctx) */
(function () {
  "use strict";
  var M = (window.__MAP_MODULES__ = window.__MAP_MODULES__ || {});
  var DATA = {
  "version": 1,
  "id": "ashworth-ruin",
  "name": "Ashworth Ruin",
  "env": {
    "background": "#060a10",
    "fog": {
      "color": "#0b1218",
      "density": 0.015
    },
    "ambient": {
      "color": "#333f4a",
      "intensity": 0.6
    },
    "hemi": {
      "sky": "#56697a",
      "ground": "#14181c",
      "intensity": 0.48
    }
  },
  "play": {
    "playerBounds": {
      "minX": -16,
      "maxX": 16,
      "minZ": -14,
      "maxZ": 14
    },
    "enemyBounds": {
      "minX": -16,
      "maxX": 16,
      "minZ": -14,
      "maxZ": 14
    },
    "playerSpawn": {
      "x": 0,
      "y": 0,
      "z": 10.1
    },
    "spawnZones": [
      {
        "name": "nw-rear-alley",
        "rect": {
          "minX": -13.4,
          "maxX": -10.6,
          "minZ": -13.4,
          "maxZ": -11.4
        },
        "weight": 2
      },
      {
        "name": "north-breach",
        "rect": {
          "minX": -1.8,
          "maxX": 1.8,
          "minZ": -13.3,
          "maxZ": -11.5
        },
        "weight": 2
      },
      {
        "name": "ne-woodpile",
        "rect": {
          "minX": 10.6,
          "maxX": 13.4,
          "minZ": -13.4,
          "maxZ": -11.4
        },
        "weight": 1
      },
      {
        "name": "east-alley",
        "rect": {
          "minX": 13.9,
          "maxX": 15.7,
          "minZ": -3.6,
          "maxZ": -1.2
        },
        "weight": 1
      },
      {
        "name": "west-alley",
        "rect": {
          "minX": -15.7,
          "maxX": -13.9,
          "minZ": -3.6,
          "maxZ": -1.2
        },
        "weight": 1
      }
    ],
    "obstacles": [
      {
        "type": "box",
        "kind": "north-wall",
        "minX": -9.26,
        "maxX": -1.3,
        "minZ": -10.2,
        "maxZ": -9.9,
        "y0": 0,
        "h": 3.4
      },
      {
        "type": "box",
        "kind": "north-wall",
        "minX": 1.3,
        "maxX": 9.26,
        "minZ": -10.2,
        "maxZ": -9.9,
        "y0": 0,
        "h": 3.4
      },
      {
        "type": "box",
        "kind": "west-wall",
        "minX": -9.6,
        "maxX": -9.3,
        "minZ": -10.2,
        "maxZ": 11.66,
        "y0": 0,
        "h": 3.4
      },
      {
        "type": "box",
        "kind": "east-wall",
        "minX": 9.3,
        "maxX": 9.6,
        "minZ": -10.2,
        "maxZ": 11.66,
        "y0": 0,
        "h": 3.4
      },
      {
        "type": "box",
        "kind": "south-wall",
        "minX": -9.26,
        "maxX": 9.26,
        "minZ": 11.7,
        "maxZ": 12.0,
        "y0": 0,
        "h": 3.4
      },
      {
        "type": "box",
        "kind": "hall-wall",
        "minX": -9.26,
        "maxX": -7.4,
        "minZ": 3.1,
        "maxZ": 3.4,
        "y0": 0,
        "h": 3.2
      },
      {
        "type": "box",
        "kind": "hall-wall",
        "minX": -5.4,
        "maxX": 5.4,
        "minZ": 3.1,
        "maxZ": 3.4,
        "y0": 0,
        "h": 3.2
      },
      {
        "type": "box",
        "kind": "hall-wall",
        "minX": 7.4,
        "maxX": 9.26,
        "minZ": 3.1,
        "maxZ": 3.4,
        "y0": 0,
        "h": 3.2
      },
      {
        "type": "box",
        "kind": "west-partition",
        "minX": -3.5,
        "maxX": -3.2,
        "minZ": -4.36,
        "maxZ": 0.8,
        "y0": 0,
        "h": 3.2
      },
      {
        "type": "box",
        "kind": "west-partition",
        "minX": -3.5,
        "maxX": -3.2,
        "minZ": 2.8,
        "maxZ": 3.06,
        "y0": 0,
        "h": 3.2
      },
      {
        "type": "box",
        "kind": "east-partition",
        "minX": 3.2,
        "maxX": 3.5,
        "minZ": -4.36,
        "maxZ": -2.9,
        "y0": 0,
        "h": 3.2
      },
      {
        "type": "box",
        "kind": "east-partition",
        "minX": 3.2,
        "maxX": 3.5,
        "minZ": -0.9,
        "maxZ": 3.06,
        "y0": 0,
        "h": 3.2
      },
      {
        "type": "box",
        "kind": "stair-baffle",
        "minX": -3.16,
        "maxX": -0.4,
        "minZ": 0.5,
        "maxZ": 0.8,
        "y0": 0,
        "h": 3.2
      },
      {
        "type": "box",
        "kind": "stair-baffle",
        "minX": 0.5,
        "maxX": 3.16,
        "minZ": -0.9,
        "maxZ": -0.6,
        "y0": 0,
        "h": 3.2
      },
      {
        "type": "box",
        "kind": "rear-wall",
        "minX": -9.26,
        "maxX": 1.4,
        "minZ": -4.7,
        "maxZ": -4.4,
        "y0": 0,
        "h": 3.2
      },
      {
        "type": "box",
        "kind": "rear-wall",
        "minX": 3.1,
        "maxX": 9.26,
        "minZ": -4.7,
        "maxZ": -4.4,
        "y0": 0,
        "h": 3.2
      },
      {
        "type": "box",
        "kind": "column",
        "minX": -3.95,
        "maxX": -3.25,
        "minZ": 7.05,
        "maxZ": 7.75,
        "y0": 0,
        "h": 3.3
      },
      {
        "type": "box",
        "kind": "column",
        "minX": 3.25,
        "maxX": 3.95,
        "minZ": 7.05,
        "maxZ": 7.75,
        "y0": 0,
        "h": 3.3
      },
      {
        "type": "box",
        "kind": "column",
        "minX": -7.35,
        "maxX": -6.65,
        "minZ": -6.85,
        "maxZ": -6.15,
        "y0": 0,
        "h": 3.3
      },
      {
        "type": "box",
        "kind": "column",
        "minX": 6.65,
        "maxX": 7.35,
        "minZ": -6.85,
        "maxZ": -6.15,
        "y0": 0,
        "h": 3.3
      },
      {
        "type": "box",
        "kind": "storage-rack",
        "minX": -9.26,
        "maxX": -8.66,
        "minZ": -4.36,
        "maxZ": -2.4,
        "y0": 0,
        "h": 2.8
      },
      {
        "type": "box",
        "kind": "storage-rack",
        "minX": -9.26,
        "maxX": -8.66,
        "minZ": 0.2,
        "maxZ": 2.4,
        "y0": 0,
        "h": 2.8
      },
      {
        "type": "box",
        "kind": "high-crate",
        "minX": -7.24,
        "maxX": -6.04,
        "minZ": -4.36,
        "maxZ": -3.36,
        "y0": 0,
        "h": 2.8
      },
      {
        "type": "box",
        "kind": "old-cabinet",
        "minX": -4.14,
        "maxX": -3.54,
        "minZ": -4.36,
        "maxZ": -3.26,
        "y0": 0,
        "h": 1.2
      },
      {
        "type": "box",
        "kind": "crate-stack",
        "minX": -6.64,
        "maxX": -5.64,
        "minZ": -1.64,
        "maxZ": -0.84,
        "y0": 0,
        "h": 1.0
      },
      {
        "type": "box",
        "kind": "crate-stack",
        "minX": -4.34,
        "maxX": -3.54,
        "minZ": -3.22,
        "maxZ": -2.22,
        "y0": 0,
        "h": 1.0
      },
      {
        "type": "box",
        "kind": "tall-locker",
        "minX": 3.8,
        "maxX": 4.9,
        "minZ": -4.36,
        "maxZ": -3.76,
        "y0": 0,
        "h": 2.8
      },
      {
        "type": "box",
        "kind": "field-bench",
        "minX": 8.56,
        "maxX": 9.26,
        "minZ": -2.6,
        "maxZ": -0.8,
        "y0": 0,
        "h": 0.9
      },
      {
        "type": "box",
        "kind": "field-bench",
        "minX": 8.56,
        "maxX": 9.26,
        "minZ": 1.26,
        "maxZ": 3.06,
        "y0": 0,
        "h": 0.9
      },
      {
        "type": "box",
        "kind": "ammo-crate",
        "minX": 6.4,
        "maxX": 7.6,
        "minZ": -4.36,
        "maxZ": -3.66,
        "y0": 0,
        "h": 0.9
      },
      {
        "type": "box",
        "kind": "ammo-crate",
        "minX": 3.54,
        "maxX": 4.24,
        "minZ": -0.1,
        "maxZ": 1.1,
        "y0": 0,
        "h": 0.9
      },
      {
        "type": "box",
        "kind": "low-cabinet",
        "minX": 3.74,
        "maxX": 4.74,
        "minZ": 2.56,
        "maxZ": 3.06,
        "y0": 0,
        "h": 0.95
      },
      {
        "type": "box",
        "kind": "collapsed-wall",
        "minX": -5.6,
        "maxX": -3.6,
        "minZ": -8.4,
        "maxZ": -8.0,
        "y0": 0,
        "h": 2.8
      },
      {
        "type": "box",
        "kind": "collapsed-wall",
        "minX": 3.6,
        "maxX": 5.6,
        "minZ": -8.4,
        "maxZ": -8.0,
        "y0": 0,
        "h": 2.8
      },
      {
        "type": "box",
        "kind": "high-debris",
        "minX": -9.26,
        "maxX": -8.06,
        "minZ": -9.86,
        "maxZ": -8.66,
        "y0": 0,
        "h": 2.8
      },
      {
        "type": "box",
        "kind": "beam-stack",
        "minX": 7.86,
        "maxX": 9.26,
        "minZ": -9.86,
        "maxZ": -8.66,
        "y0": 0,
        "h": 2.8
      },
      {
        "type": "box",
        "kind": "trash-pile",
        "minX": -3.2,
        "maxX": -2.2,
        "minZ": -5.5,
        "maxZ": -4.74,
        "y0": 0,
        "h": 1.1
      },
      {
        "type": "box",
        "kind": "trash-pile",
        "minX": 4.2,
        "maxX": 5.2,
        "minZ": -5.5,
        "maxZ": -4.74,
        "y0": 0,
        "h": 1.1
      },
      {
        "type": "box",
        "kind": "cot-frame",
        "minX": -9.26,
        "maxX": -7.36,
        "minZ": -5.54,
        "maxZ": -4.74,
        "y0": 0,
        "h": 1.0
      },
      {
        "type": "box",
        "kind": "sofa-broken",
        "minX": -9.26,
        "maxX": -8.16,
        "minZ": 5.4,
        "maxZ": 7.2,
        "y0": 0,
        "h": 0.95
      },
      {
        "type": "box",
        "kind": "sofa-broken",
        "minX": 8.16,
        "maxX": 9.26,
        "minZ": 5.4,
        "maxZ": 7.2,
        "y0": 0,
        "h": 0.95
      },
      {
        "type": "box",
        "kind": "old-table",
        "minX": -0.8,
        "maxX": 0.8,
        "minZ": 6.9,
        "maxZ": 7.7,
        "y0": 0,
        "h": 0.9
      },
      {
        "type": "box",
        "kind": "bench-overturned",
        "minX": -5.0,
        "maxX": -3.2,
        "minZ": 9.2,
        "maxZ": 9.8,
        "y0": 0,
        "h": 0.9
      },
      {
        "type": "box",
        "kind": "bench-overturned",
        "minX": 3.2,
        "maxX": 5.0,
        "minZ": 9.2,
        "maxZ": 9.8,
        "y0": 0,
        "h": 0.9
      },
      {
        "type": "box",
        "kind": "ruin-locker",
        "minX": -1.8,
        "maxX": -0.8,
        "minZ": 3.44,
        "maxZ": 4.04,
        "y0": 0,
        "h": 1.9
      },
      {
        "type": "box",
        "kind": "collapsed-slab",
        "minX": 7.66,
        "maxX": 9.26,
        "minZ": 3.44,
        "maxZ": 4.84,
        "y0": 0,
        "h": 0.3
      },
      {
        "type": "box",
        "kind": "low-step",
        "minX": -2.8,
        "maxX": -1.6,
        "minZ": -4.36,
        "maxZ": -3.56,
        "y0": 0,
        "h": 0.25
      }
    ]
  },
  "visual": {}
};
/* ===== Ashworth Ruin — shared state, constants, canvas helpers ===== */
var THREE, MAP, world, fixtures, SM_FX, TAU, rand, cvs, mkTex, addNormal, chamferBox, addHit;
var MP = Math.PI, MF = Math.floor, MX = Math.max, MN = Math.min, MS = Math.sin, MC = Math.cos, MR = Math.random,
    MA = Math.atan2, MQ = Math.sqrt, MB = Math.abs, MO = Math.round;
var T = {}, MT = {}, X = {}, OBS = [];
var U = {
  t: 0, frozen: null, tick: null, beacons: [], puddles: [], flick: [], dust: null, dummyDust: null,
  tubeRow: null, props: [], propRoots: [], papers: [], beams: [], mist: [], drips: [], stars: null, moon: null
};
var _q, _p, _e;

/* building shell (inside faces) */
var BX0 = -9.3, BX1 = 9.3, BZ0 = -9.9, BZ1 = 11.7;
/* moon direction (north-east, ~39 deg elevation) */
var MOON_POS = [26, 42, -44];
var MDIR = (function () { var l = MQ(26 * 26 + 42 * 42 + 44 * 44); return [26 / l, 42 / l, -44 / l]; })();

/* roof collapse openings (ellipse, jagged edge) — x/z centre + radii */
var HOLES = [
  { cx: 4.6, cz: 8.2, rx: 3.75, rz: 2.95, ph: 0.4 },   /* main hall, over the east aisle */
  { cx: -5.5, cz: -7.2, rx: 3.05, rz: 2.05, ph: 2.1 }, /* rear hall, north-west */
  { cx: 6.4, cz: -0.1, rx: 2.15, rz: 1.85, ph: 4.0 }   /* east room / armoury */
];
function inHole(x, z, grow) {
  var g = grow || 0, i, h, dx, dz, a, j;
  for (i = 0; i < HOLES.length; i++) {
    h = HOLES[i];
    dx = (x - h.cx) / (h.rx + g); dz = (z - h.cz) / (h.rz + g);
    a = dx * dx + dz * dz;
    j = 0.90 + 0.10 * MS(x * 2.3 + z * 1.7 + h.ph);
    if (a < j * j) return true;
  }
  return false;
}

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
  var n = 24, i, ang, rr, px, py, s = seed || 0;
  for (i = 0; i <= n; i++) {
    ang = i / n * TAU;
    rr = r * (0.84 + 0.11 * MS(ang * 2 + s * 1.7) + 0.065 * MS(ang * 3 + s * 2.9 + 0.7) + 0.045 * MS(ang * 5 + s * 0.7));
    px = cx + MC(ang) * rr; py = cy + MS(ang) * rr;
    if (i === 0) x.moveTo(px, py); else x.lineTo(px, py);
  }
  x.closePath(); x.fill(); x.restore();
}
function flake(x, cx, cy, r, col, a, seed, n) {
  x.save(); x.globalAlpha = a; x.fillStyle = col; x.beginPath();
  n = n || 11;
  var i, ang, rr, px, py, s = seed || 0;
  for (i = 0; i <= n; i++) {
    ang = i / n * TAU + 0.3 * MS(s * 1.3);
    rr = r * (0.72 + 0.2 * MS(i * 1.9 + s * 2.1) + 0.08 * MS(i * 3.7 + s * 0.9));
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
/* ===== Ashworth Ruin — procedural canvas textures ===== */

function texSky() {
  var w = 1024, h = 512, c = cvs(w, h), x = c.getContext('2d'), i;
  var g = x.createLinearGradient(0, 0, 0, h);
  g.addColorStop(0, '#02040a'); g.addColorStop(0.34, '#050b16'); g.addColorStop(0.62, '#0a1626');
  g.addColorStop(0.82, '#13273a'); g.addColorStop(1, '#1c3146');
  x.fillStyle = g; x.fillRect(0, 0, w, h);
  // dense star field in the upper sky
  for (i = 0; i < 620; i++) {
    var sy = rand(0, h * 0.68), sa = rand(0.18, 0.86) * (1 - sy / (h * 0.95));
    x.fillStyle = 'rgba(' + MO(rand(190, 236)) + ',' + MO(rand(206, 242)) + ',255,' + sa.toFixed(3) + ')';
    var sz = MR() < 0.08 ? rand(1.7, 2.6) : rand(0.7, 1.5);
    x.fillRect(rand(0, w), sy, sz, sz);
  }
  // a few bright stars with tiny cross flares
  for (i = 0; i < 14; i++) {
    var bx = rand(0, w), by = rand(10, h * 0.5), br = rand(2.0, 3.2);
    x.fillStyle = 'rgba(224,236,255,0.9)'; x.beginPath(); x.arc(bx, by, br * 0.5, 0, TAU); x.fill();
    x.strokeStyle = 'rgba(190,214,244,0.42)'; x.lineWidth = 1;
    x.beginPath(); x.moveTo(bx - br * 3, by); x.lineTo(bx + br * 3, by); x.moveTo(bx, by - br * 3); x.lineTo(bx, by + br * 3); x.stroke();
  }
  // high thin clouds
  for (i = 0; i < 34; i++) {
    var cx = rand(0, w), cy = rand(h * 0.36, h * 0.8), cw = rand(70, 240), ch = rand(8, 26);
    x.save(); x.globalAlpha = rand(0.05, 0.16); x.fillStyle = MR() < 0.6 ? '#14263a' : '#2a3d55';
    x.beginPath(); x.ellipse(cx, cy, cw, ch, 0, 0, TAU); x.fill(); x.restore();
  }
  // horizon glow (so the northern fence never reads as a black wall)
  var hg = x.createLinearGradient(0, h * 0.74, 0, h);
  hg.addColorStop(0, 'rgba(38,66,96,0)'); hg.addColorStop(0.72, 'rgba(46,78,110,0.34)'); hg.addColorStop(1, 'rgba(64,98,128,0.55)');
  x.fillStyle = hg; x.fillRect(0, h * 0.74, w, h * 0.26);
  grain(c, 5); return c;
}

function texMoon() {
  var w = 256, h = 256, c = cvs(w, h), x = c.getContext('2d'), i;
  x.clearRect(0, 0, w, h);
  var g = x.createRadialGradient(112, 106, 9, 128, 128, 122);
  g.addColorStop(0, '#f2f6fb'); g.addColorStop(0.55, '#dbe6f4'); g.addColorStop(0.86, '#b9cce4'); g.addColorStop(1, '#9ab4d2');
  x.fillStyle = g; x.beginPath(); x.arc(128, 128, 120, 0, TAU); x.fill();
  // maria / craters
  var cr = [[86, 84, 24], [154, 104, 30], [120, 158, 22], [170, 154, 14], [70, 138, 13], [118, 70, 10], [148, 188, 12], [188, 110, 9], [58, 104, 8]];
  for (i = 0; i < cr.length; i++) {
    x.save(); x.globalAlpha = rand(0.14, 0.28); x.fillStyle = '#7f9bbb';
    x.beginPath(); x.arc(cr[i][0], cr[i][1], cr[i][2], 0, TAU); x.fill();
    x.globalAlpha = 0.2; x.strokeStyle = '#eef4fb'; x.lineWidth = 2;
    x.beginPath(); x.arc(cr[i][0] - 2, cr[i][1] - 2, cr[i][2] * 0.78, 0, TAU); x.stroke(); x.restore();
  }
  for (i = 0; i < 26; i++) {
    x.fillStyle = 'rgba(120,146,180,' + rand(0.08, 0.2).toFixed(2) + ')';
    x.beginPath(); x.arc(rand(40, 216), rand(40, 216), rand(2, 9), 0, TAU); x.fill();
  }
  // soft limb darkening ring
  x.strokeStyle = 'rgba(176,200,230,0.55)'; x.lineWidth = 4; x.beginPath(); x.arc(128, 128, 117, 0, TAU); x.stroke();
  return c;
}

function texConcrete() {
  var w = 512, h = 512, c = cvs(w, h), x = c.getContext('2d'), i, py, px;
  x.fillStyle = '#47433d'; x.fillRect(0, 0, w, h);
  // 2x2 slab joints
  x.strokeStyle = 'rgba(14,13,12,0.72)'; x.lineWidth = 4;
  x.beginPath(); x.moveTo(0, 256); x.lineTo(w, 256); x.moveTo(256, 0); x.lineTo(256, h); x.stroke();
  x.strokeStyle = 'rgba(150,140,122,0.10)'; x.lineWidth = 1.5;
  x.beginPath(); x.moveTo(0, 260); x.lineTo(w, 260); x.moveTo(260, 0); x.lineTo(260, h); x.stroke();
  // worn paint patch in the centre + stains
  for (i = 0; i < 70; i++) blob(x, rand(0, w), rand(0, h), rand(16, 84), MR() < 0.52 ? '#544f47' : '#35322d', rand(0.08, 0.22), i);
  for (i = 0; i < 26; i++) blob(x, rand(0, w), rand(0, h), rand(18, 66), '#2b2824', rand(0.1, 0.26), 200 + i);
  for (i = 0; i < 18; i++) blob(x, rand(0, w), rand(0, h), rand(12, 46), '#5e584d', rand(0.06, 0.16), 400 + i);
  // damp / water darkened zones
  for (i = 0; i < 14; i++) {
    var g = x.createRadialGradient(rand(0, w), rand(0, h), 4, 128, 128, 1);
    blob(x, rand(0, w), rand(0, h), rand(28, 90), '#23282a', rand(0.12, 0.24), 600 + i);
  }
  // cracks
  for (i = 0; i < 16; i++) crack(x, rand(0, w), rand(0, h), rand(50, 170), 'rgba(10,10,10,0.62)', rand(1, 2.6));
  for (i = 0; i < 8; i++) crack(x, rand(0, w), rand(0, h), rand(30, 90), 'rgba(10,10,10,0.4)', rand(0.8, 1.4));
  // moss in joints and corners
  for (i = 0; i < 26; i++) blob(x, rand(0, w), rand(0, h), rand(8, 34), MR() < 0.6 ? '#38432d' : '#2f3a28', rand(0.14, 0.32), 800 + i);
  // dark stains along the slab joints
  for (i = 0; i < 22; i++) {
    var t = rand(0, 1);
    if (MR() < 0.5) blob(x, MR() < 0.5 ? 258 + rand(-10, 10) : rand(0, w), MR() < 0.5 ? rand(0, h) : 258 + rand(-10, 10), rand(6, 16), '#1b1a18', rand(0.12, 0.3), 900 + i);
  }
  specks(x, w, h, 2200, 34, 108, 0.26); grain(c, 11); return c;
}

function texDirt() {
  var w = 512, h = 512, c = cvs(w, h), x = c.getContext('2d'), i;
  x.fillStyle = '#2b2823'; x.fillRect(0, 0, w, h);
  for (i = 0; i < 120; i++) blob(x, rand(0, w), rand(0, h), rand(16, 90), MR() < 0.5 ? '#36322b' : '#1e1c18', rand(0.1, 0.26), i);
  for (i = 0; i < 42; i++) blob(x, rand(0, w), rand(0, h), rand(14, 60), '#40372c', rand(0.08, 0.2), 150 + i);
  // gravel / pebbles
  for (i = 0; i < 1700; i++) {
    var g = MF(rand(58, 124));
    x.fillStyle = 'rgba(' + g + ',' + (g - 4) + ',' + (g - 12) + ',' + rand(0.16, 0.46).toFixed(2) + ')';
    x.beginPath(); x.arc(rand(0, w), rand(0, h), rand(0.7, 2.2), 0, TAU); x.fill();
  }
  // dried grass / straw flecks
  for (i = 0; i < 300; i++) {
    x.strokeStyle = 'rgba(' + MF(rand(74, 110)) + ',' + MF(rand(72, 98)) + ',' + MF(rand(38, 54)) + ',' + rand(0.14, 0.34).toFixed(2) + ')';
    x.lineWidth = rand(0.7, 1.4); var sx = rand(0, w), sy = rand(0, h), a = rand(0, TAU);
    x.beginPath(); x.moveTo(sx, sy); x.lineTo(sx + MC(a) * rand(3, 9), sy + MS(a) * rand(3, 9)); x.stroke();
  }
  // shallow wet patches
  for (i = 0; i < 12; i++) blob(x, rand(0, w), rand(0, h), rand(24, 80), '#1b2226', rand(0.12, 0.24), 500 + i);
  specks(x, w, h, 1800, 26, 86, 0.24); grain(c, 13); return c;
}

function paintBrickField(x, w, h, bh, bw) {
  var rows = MO(h / bh), cols = MO(w / bw), r, cc, i;
  x.fillStyle = '#33312c'; x.fillRect(0, 0, w, h);
  var pal = ['#5d4236', '#63473a', '#553d33', '#6b4b3c', '#5a433a', '#4c3830', '#70503f', '#60463a', '#584139', '#684a3b'];
  for (r = 0; r < rows; r++) {
    var off = (r % 2) ? bw * 0.5 : 0;
    for (cc = -1; cc <= cols; cc++) {
      var px = cc * bw + off, py = r * bh, idx = ((cc % cols) + cols + r * 3) % pal.length;
      x.fillStyle = pal[idx]; x.fillRect(px + 2, py + 2, bw - 4, bh - 4);
      x.fillStyle = 'rgba(255,236,214,' + rand(0.03, 0.08).toFixed(3) + ')'; x.fillRect(px + 2, py + 2, bw - 4, 2.5);
      x.fillStyle = 'rgba(8,7,6,' + rand(0.12, 0.26).toFixed(2) + ')'; x.fillRect(px + 2, py + bh - 5, bw - 4, 3);
      if (MR() < 0.22) blob(x, px + rand(8, bw - 8), py + rand(6, bh - 6), rand(3, 10), '#2a211d', rand(0.3, 0.55), r * 13 + cc);
      if (MR() < 0.12) blob(x, px + rand(6, bw - 6), py + rand(6, bh - 6), rand(3, 8), '#8a6a56', rand(0.16, 0.34), r * 7 + cc);
      if (MR() < 0.07) { x.fillStyle = 'rgba(12,10,9,0.72)'; x.fillRect(px + rand(4, bw - 22), py + 4, rand(8, 18), bh - 8); }
    }
  }
}

function paintAgeing(x, w, h, seed) {
  var i;
  for (i = 0; i < 60; i++) blob(x, rand(0, w), rand(0, h), rand(20, 90), MR() < 0.5 ? '#241d18' : '#6a5c4c', rand(0.05, 0.16), (seed || 0) + i);
  // soot and water runs from the top
  for (i = 0; i < 34; i++) drip(x, rand(0, w), rand(0, h * 0.32), rand(70, 260), rand(4, 18), '14,14,13', rand(0.08, 0.26));
  for (i = 0; i < 16; i++) drip(x, rand(0, w), rand(0, h * 0.3), rand(50, 180), rand(3, 10), '58,44,30', rand(0.07, 0.18));
  // moss towards the bottom
  for (i = 0; i < 28; i++) blob(x, rand(0, w), rand(h * 0.62, h), rand(8, 30), MR() < 0.55 ? '#3a452e' : '#2c3828', rand(0.12, 0.3), 300 + (seed || 0) + i);
  for (i = 0; i < 12; i++) crack(x, rand(0, w), rand(0, h), rand(40, 150), 'rgba(10,9,8,0.45)', rand(0.8, 1.8));
}

function texBrick() {
  var w = 512, h = 512, c = cvs(w, h), x = c.getContext('2d');
  paintBrickField(x, w, h, 32, 64);
  paintAgeing(x, w, h, 10);
  specks(x, w, h, 1600, 30, 105, 0.2); grain(c, 10); return c;
}

function paintPlaster(x, w, h, seed) {
  var i;
  x.fillStyle = '#6b6659'; x.fillRect(0, 0, w, h);
  for (i = 0; i < 90; i++) blob(x, rand(0, w), rand(0, h), rand(18, 84), MR() < 0.5 ? '#797364' : '#56524a', rand(0.12, 0.28), (seed || 0) + i);
  for (i = 0; i < 40; i++) blob(x, rand(0, w), rand(0, h), rand(12, 50), '#48443b', rand(0.1, 0.26), 200 + (seed || 0) + i);
  for (i = 0; i < 26; i++) crack(x, rand(0, w), rand(0, h), rand(22, 74), 'rgba(26,24,20,0.5)', rand(0.5, 1.3));
  // exposed brick patches where the plaster has fallen away (angular chipped holes, brick courses visible)
  for (i = 0; i < 6; i++) {
    var px = rand(34, w - 34), py = rand(42, h - 42), pr = rand(20, 44), k, q;
    flake(x, px, py, pr * 1.12, '#666153', 0.42, 390 + (seed || 0) + i, 9);
    flake(x, px, py, pr, '#463a31', 0.94, 400 + (seed || 0) + i, 10);
    flake(x, px + rand(-5, 5), py + rand(-5, 5), pr * 0.86, '#573f34', 0.86, 460 + (seed || 0) + i, 9);
    for (k = 0; k < 4; k++) {
      var ly = py - pr * 0.42 + k * pr * 0.28, hw = pr * (0.6 - 0.1 * MB(k - 1.5));
      x.strokeStyle = 'rgba(20,16,13,0.56)'; x.lineWidth = 1.8;
      x.beginPath(); x.moveTo(px - hw, ly); x.lineTo(px + hw, ly); x.stroke();
    }
    for (q = 0; q < 3; q++) {
      var jx = px + (q - 1) * pr * 0.38, y0 = py - pr * 0.42 + (q % 2) * pr * 0.28;
      x.strokeStyle = 'rgba(20,16,13,0.4)'; x.lineWidth = 1.3;
      x.beginPath(); x.moveTo(jx, y0); x.lineTo(jx, y0 + pr * 0.28); x.stroke();
    }
    // chips of plaster flaking around the hole
    for (k = 0; k < 3; k++) {
      var fa = rand(0, TAU);
      flake(x, px + MC(fa) * pr * rand(1.0, 1.3), py + MS(fa) * pr * rand(1.0, 1.3), rand(3.5, 7), '#7a7565', 0.65, 480 + i * 5 + k, 6);
    }
  }
  // water stains & grime running down from above
  for (i = 0; i < 40; i++) drip(x, rand(0, w), rand(0, h * 0.35), rand(60, 230), rand(3, 15), '38,32,25', rand(0.08, 0.24));
  for (i = 0; i < 14; i++) drip(x, rand(0, w), rand(0, h * 0.22), rand(90, 240), rand(8, 22), '20,19,16', rand(0.06, 0.16));
  for (i = 0; i < 20; i++) blob(x, rand(0, w), rand(h * 0.68, h), rand(10, 36), '#3e4632', rand(0.12, 0.28), 500 + (seed || 0) + i);
  specks(x, w, h, 1400, 40, 110, 0.18);
}

function texPlaster() {
  var w = 512, h = 512, c = cvs(w, h), x = c.getContext('2d');
  paintPlaster(x, w, h, 3);
  grain(c, 10); return c;
}

function texRuinWall() {
  var w = 512, h = 512, c = cvs(w, h), x = c.getContext('2d'), i, k;
  paintBrickField(x, w, h, 32, 64);
  // surviving plaster sheets: angular peeling flakes with trowel mottling, the raw render coat showing at broken edges
  var sheets = [[150, 122, 92], [372, 170, 80], [138, 362, 98], [382, 398, 74], [262, 266, 58], [58, 240, 50]];
  for (i = 0; i < sheets.length; i++) {
    var sx = sheets[i][0], sy = sheets[i][1], sr = sheets[i][2], fa, fx, fy;
    // exposed render coat at the broken rim
    flake(x, sx, sy, sr * 1.09, '#463c33', 0.68, 700 + i, 11);
    flake(x, sx + rand(-5, 5), sy + rand(-5, 5), sr, '#716c5d', 0.95, 730 + i, 12);
    // trowel mottling
    for (k = 0; k < 6; k++) {
      flake(x, sx + rand(-sr * 0.42, sr * 0.42), sy + rand(-sr * 0.42, sr * 0.42), sr * rand(0.2, 0.38),
        k % 2 ? '#7c7667' : '#625e53', rand(0.16, 0.28), 760 + i * 9 + k, 7);
    }
    // hairline cracks
    for (k = 0; k < 3; k++) crack(x, sx + rand(-sr * 0.5, sr * 0.5), sy + rand(-sr * 0.5, sr * 0.5), rand(24, 56), 'rgba(28,25,20,0.4)', rand(0.7, 1.4));
    // flake chipped out of the rim (reveals brick below)
    fa = rand(0, TAU);
    fx = sx + MC(fa) * sr * 0.84; fy = sy + MS(fa) * sr * 0.84;
    flake(x, fx, fy, sr * rand(0.2, 0.3), '#4a3e34', 0.86, 800 + i, 8);
    flake(x, fx + rand(-4, 4), fy + rand(-4, 4), sr * rand(0.1, 0.17), '#5a4439', 0.78, 820 + i, 7);
    // small flakes peeled off nearby
    for (k = 0; k < 2; k++) {
      fa = rand(0, TAU);
      flake(x, sx + MC(fa) * sr * rand(1.06, 1.28), sy + MS(fa) * sr * rand(1.06, 1.28), rand(4, 9), '#6f6a5c', 0.66, 840 + i * 3 + k, 6);
    }
  }
  paintAgeing(x, w, h, 60);
  specks(x, w, h, 1500, 34, 106, 0.22); grain(c, 10); return c;
}

function texWood() {
  var w = 512, h = 512, c = cvs(w, h), x = c.getContext('2d'), i, r;
  x.fillStyle = '#2a2118'; x.fillRect(0, 0, w, h);
  for (r = 0; r < 8; r++) {
    var py = r * 64;
    var base = ['#5c4632', '#634c36', '#523e2d', '#6b5239', '#584330', '#4d3a2a'][(r * 3 + 1) % 6];
    x.fillStyle = base; x.fillRect(0, py + 2, w, 60);
    x.fillStyle = 'rgba(230,204,166,0.09)'; x.fillRect(0, py + 2, w, 2);
    x.fillStyle = 'rgba(8,6,4,0.55)'; x.fillRect(0, py, w, 3);
    // grain lines
    for (i = 0; i < 16; i++) {
      x.strokeStyle = 'rgba(' + (MR() < 0.5 ? '30,22,14' : '118,92,62') + ',' + rand(0.12, 0.34).toFixed(2) + ')';
      x.lineWidth = rand(0.6, 1.7);
      var gy = py + rand(6, 56), gx = rand(0, w), gl = rand(40, 200);
      x.beginPath(); x.moveTo(gx, gy); x.bezierCurveTo(gx + gl * 0.3, gy + rand(-4, 4), gx + gl * 0.7, gy + rand(-4, 4), gx + gl, gy + rand(-2, 2)); x.stroke();
    }
    // knots
    if (MR() < 0.7) {
      var kx = rand(30, w - 30), ky = py + rand(16, 48);
      x.strokeStyle = 'rgba(28,20,12,0.6)'; x.lineWidth = 1.6;
      x.beginPath(); x.ellipse(kx, ky, rand(5, 11), rand(3, 6), rand(-0.3, 0.3), 0, TAU); x.stroke();
      x.fillStyle = 'rgba(28,20,12,0.5)'; x.beginPath(); x.ellipse(kx, ky, rand(2, 4), rand(1.4, 2.6), 0, 0, TAU); x.fill();
    }
    // nail heads at plank ends
    for (i = 0; i < 4; i++) { x.fillStyle = 'rgba(20,18,16,0.8)'; x.beginPath(); x.arc(rand(6, 22) + (i % 2) * 468, py + 14 + (i % 2) * 34, 2, 0, TAU); x.fill(); }
    // splits
    for (i = 0; i < 3; i++) {
      x.strokeStyle = 'rgba(10,7,5,0.55)'; x.lineWidth = rand(0.8, 2);
      var sx = rand(0, w), sl = rand(20, 90);
      x.beginPath(); x.moveTo(sx, py + rand(10, 50)); x.lineTo(sx + sl, py + rand(10, 50)); x.stroke();
    }
  }
  for (i = 0; i < 24; i++) blob(x, rand(0, w), rand(0, h), rand(16, 60), MR() < 0.5 ? '#2a2018' : '#7a6144', rand(0.06, 0.16), i);
  for (i = 0; i < 12; i++) drip(x, rand(0, w), rand(0, h * 0.4), rand(40, 150), rand(4, 12), '20,16,12', rand(0.08, 0.2));
  specks(x, w, h, 1200, 30, 90, 0.18); grain(c, 10); return c;
}

function texRoof() {
  var w = 512, h = 512, c = cvs(w, h), x = c.getContext('2d'), i, r;
  x.fillStyle = '#1b1712'; x.fillRect(0, 0, w, h);
  for (r = 0; r < 4; r++) {
    var py = r * 128;
    for (i = 0; i < 3; i++) {
      var px = i * 170 + (r % 2) * 85 - 40;
      x.fillStyle = ['#393127', '#322b22', '#3f372c', '#2c251d', '#443a2d'][(r * 3 + i) % 5];
      x.fillRect(px + 2, py + 2, 166, 124);
      x.fillStyle = 'rgba(210,190,160,0.06)'; x.fillRect(px + 2, py + 2, 166, 3);
      x.fillStyle = 'rgba(6,5,4,0.55)'; x.fillRect(px + 2, py + 124, 166, 4);
      for (var k = 0; k < 12; k++) {
        x.strokeStyle = 'rgba(14,11,8,' + rand(0.16, 0.4).toFixed(2) + ')'; x.lineWidth = rand(0.8, 2);
        x.beginPath(); x.moveTo(px + rand(6, 160), py + rand(8, 118)); x.lineTo(px + rand(6, 160), py + rand(8, 118)); x.stroke();
      }
      if (MR() < 0.45) blob(x, px + rand(20, 140), py + rand(20, 100), rand(10, 34), '#2e3a28', rand(0.12, 0.3), i * 7 + r);
    }
  }
  grain(c, 10); return c;
}

function texPaper() {
  var w = 128, h = 128, c = cvs(w, h), x = c.getContext('2d'), i;
  x.clearRect(0, 0, w, h);
  x.save();
  x.beginPath(); x.moveTo(12, 14); x.lineTo(114, 8); x.lineTo(120, 108); x.lineTo(90, 122); x.lineTo(18, 114); x.closePath(); x.clip();
  x.fillStyle = '#d2c8b0'; x.fillRect(0, 0, w, h);
  x.fillStyle = 'rgba(150,132,100,0.5)'; x.fillRect(0, 0, w, 12);
  for (i = 0; i < 9; i++) { x.fillStyle = 'rgba(74,70,64,0.5)'; x.fillRect(20, 26 + i * 9, rand(46, 86), rand(1.5, 3)); }
  x.fillStyle = 'rgba(160,50,34,0.65)'; x.fillRect(78, 86, 24, 18);
  x.strokeStyle = 'rgba(70,64,56,0.55)'; x.lineWidth = 1.5; x.strokeRect(78, 86, 24, 18);
  for (i = 0; i < 6; i++) blob(x, rand(0, w), rand(0, h), rand(8, 28), '#7d6a4a', rand(0.12, 0.32), i);
  x.restore();
  return c;
}

function texPoster() {
  var w = 256, h = 320, c = cvs(w, h), x = c.getContext('2d'), i;
  x.fillStyle = '#26231d'; x.fillRect(0, 0, w, h);
  x.fillStyle = '#b7ad92'; x.fillRect(10, 10, w - 20, h - 20);
  for (i = 0; i < 40; i++) blob(x, rand(10, w - 10), rand(10, h - 10), rand(10, 44), MR() < 0.5 ? '#9c9279' : '#c8bfa4', rand(0.1, 0.26), i);
  x.fillStyle = '#2e2a22'; x.fillRect(10, 10, w - 20, 54);
  x.fillStyle = '#d8cda9'; x.textAlign = 'center'; x.textBaseline = 'middle';
  x.font = 'bold 20px Arial, sans-serif'; x.fillText('ASHWORTH OUTPOST', w / 2, 28);
  x.font = 'bold 14px "Microsoft YaHei", Arial, sans-serif'; x.fillText('阿什沃斯前哨 · 935', w / 2, 50);
  x.fillStyle = '#3d382e'; x.font = 'bold 15px Arial, sans-serif'; x.fillText('EVACUATION NOTICE', w / 2, 86);
  x.font = '12px "Microsoft YaHei", Arial, sans-serif'; x.fillText('撤离通告 · 即刻执行', w / 2, 106);
  for (i = 0; i < 9; i++) { x.fillStyle = 'rgba(58,54,46,0.55)'; x.fillRect(30, 128 + i * 15, rand(150, 196), 3 + (i % 2)); }
  x.strokeStyle = 'rgba(120,40,28,0.7)'; x.lineWidth = 4; x.strokeRect(176, 250, 44, 34);
  x.fillStyle = 'rgba(120,40,28,0.7)'; x.font = 'bold 16px Arial, sans-serif'; x.fillText('935', 198, 268);
  // torn corner + grime
  x.fillStyle = 'rgba(16,14,12,0.9)'; x.beginPath(); x.moveTo(w, h); x.lineTo(w - 64, h); x.lineTo(w, h - 48); x.closePath(); x.fill();
  x.save(); x.globalAlpha = 0.22; x.fillStyle = '#2c2820'; x.beginPath(); x.moveTo(10, 10); x.lineTo(80, 10); x.lineTo(20, 130); x.lineTo(10, 130); x.closePath(); x.fill(); x.restore();
  for (i = 0; i < 8; i++) drip(x, rand(20, w - 20), rand(60, 160), rand(40, 130), rand(4, 12), '40,34,24', rand(0.1, 0.24));
  grain(c, 9); return c;
}

function texSign(title, sub, opt) {
  opt = opt || {};
  var w = 1024, h = 256, c = cvs(w, h), x = c.getContext('2d'), i;
  x.fillStyle = opt.bg || '#1d2a22'; x.fillRect(0, 0, w, h);
  // painted metal sheet with sun-bleached patches and rust
  for (i = 0; i < 50; i++) blob(x, rand(0, w), rand(0, h), rand(20, 96), MR() < 0.5 ? '#263a2e' : '#141e18', rand(0.1, 0.28), i);
  for (i = 0; i < 22; i++) drip(x, rand(0, w), rand(0, h * 0.4), rand(40, 150), rand(3, 11), '92,58,30', rand(0.08, 0.22));
  for (i = 0; i < 16; i++) blob(x, rand(0, w), rand(0, h), rand(8, 30), '#5a3a22', rand(0.1, 0.26), 300 + i);
  // frame + rivets
  var fr = opt.frame || '#c9a24a';
  x.strokeStyle = fr; x.lineWidth = 10; x.strokeRect(14, 14, w - 28, h - 28);
  x.fillStyle = fr;
  [[30, 30], [w - 30, 30], [30, h - 30], [w - 30, h - 30], [w / 2, 30], [w / 2, h - 30]].forEach(function (p) { x.beginPath(); x.arc(p[0], p[1], 5, 0, TAU); x.fill(); });
  // title (auto-fit, never clipped)
  x.textAlign = 'center'; x.textBaseline = 'middle';
  x.fillStyle = opt.ink || 'rgba(240,232,206,0.96)';
  var tf = 96, maxT = w - 150;
  x.font = 'bold ' + tf + 'px Arial, sans-serif';
  while (tf > 28 && x.measureText(title).width > maxT) { tf -= 3; x.font = 'bold ' + tf + 'px Arial, sans-serif'; }
  x.fillText(title, w / 2, 96);
  // sub line (CJK, auto-fit)
  var sf = 48, maxS = w - 130;
  x.fillStyle = opt.accent || 'rgba(230,196,104,0.95)';
  x.font = 'bold ' + sf + 'px "Microsoft YaHei", Arial, sans-serif';
  while (sf > 16 && x.measureText(sub).width > maxS) { sf -= 2; x.font = 'bold ' + sf + 'px "Microsoft YaHei", Arial, sans-serif'; }
  x.fillText(sub, w / 2, 190);
  // scratches, flaking paint, grime
  for (i = 0; i < 26; i++) {
    x.strokeStyle = 'rgba(16,14,12,' + rand(0.16, 0.4).toFixed(2) + ')'; x.lineWidth = rand(0.8, 2.2);
    var sx = rand(20, w - 20), sy = rand(20, h - 20), a = rand(-0.9, 0.9), l = rand(8, 44);
    x.beginPath(); x.moveTo(sx, sy); x.lineTo(sx + MC(a) * l, sy + MS(a) * l); x.stroke();
  }
  x.globalCompositeOperation = 'destination-out';
  for (i = 0; i < 28; i++) blob(x, rand(0, w), rand(0, h), rand(2, 9), '#000', rand(0.25, 0.7), 700 + i);
  x.globalCompositeOperation = 'source-over';
  for (i = 0; i < 10; i++) blob(x, rand(0, w), rand(h * 0.7, h), rand(10, 34), '#4a3a28', rand(0.12, 0.3), 900 + i);
  grain(c, 9); return c;
}

function texStencilText(text, sub) {
  var w = 512, h = 256, c = cvs(w, h), x = c.getContext('2d'), i;
  x.clearRect(0, 0, w, h);
  x.textAlign = 'center'; x.textBaseline = 'middle';
  x.fillStyle = 'rgba(214,202,170,0.92)';
  var tf = 150; x.font = 'bold ' + tf + 'px Arial, sans-serif';
  while (tf > 40 && x.measureText(text).width > w - 70) { tf -= 4; x.font = 'bold ' + tf + 'px Arial, sans-serif'; }
  x.fillText(text, w / 2, 104);
  if (sub) {
    var sf = 42; x.font = 'bold ' + sf + 'px "Microsoft YaHei", Arial, sans-serif';
    while (sf > 18 && x.measureText(sub).width > w - 70) { sf -= 2; x.font = 'bold ' + sf + 'px "Microsoft YaHei", Arial, sans-serif'; }
    x.fillText(sub, w / 2, 206);
  }
  // paint chipped away
  x.globalCompositeOperation = 'destination-out';
  for (i = 0; i < 120; i++) blob(x, rand(0, w), rand(0, h), rand(2, 11), '#000', rand(0.28, 0.9), i);
  x.globalCompositeOperation = 'source-over';
  return c;
}

function texGlass() {
  var w = 256, h = 256, c = cvs(w, h), x = c.getContext('2d'), i;
  x.fillStyle = '#09121a'; x.fillRect(0, 0, w, h);
  var g = x.createLinearGradient(0, 0, w, h);
  g.addColorStop(0, 'rgba(72,108,140,0.55)'); g.addColorStop(0.5, 'rgba(18,32,46,0.22)'); g.addColorStop(1, 'rgba(66,100,134,0.35)');
  x.fillStyle = g; x.fillRect(0, 0, w, h);
  x.save(); x.globalAlpha = 0.13; x.fillStyle = '#bcd6ee';
  x.translate(60, 0); x.rotate(0.62); x.fillRect(0, 0, 26, 330); x.restore();
  x.save(); x.globalAlpha = 0.08; x.fillStyle = '#bcd6ee';
  x.translate(150, 0); x.rotate(0.62); x.fillRect(0, 0, 14, 330); x.restore();
  // impact hole + radial cracks
  var hx = rand(84, 166), hy = rand(84, 166);
  for (i = 0; i < 16; i++) {
    var a = i / 16 * TAU + rand(-0.22, 0.22), rl = rand(40, 146);
    x.strokeStyle = 'rgba(196,220,240,' + rand(0.28, 0.62).toFixed(2) + ')'; x.lineWidth = rand(0.8, 2);
    x.beginPath(); x.moveTo(hx, hy);
    x.lineTo(hx + MC(a) * rl * 0.5 + rand(-8, 8), hy + MS(a) * rl * 0.5 + rand(-8, 8));
    x.lineTo(hx + MC(a) * rl, hy + MS(a) * rl); x.stroke();
    if (i % 3 === 0) { x.beginPath(); x.arc(hx, hy, rl * rand(0.32, 0.62), a - 0.3, a + 0.3); x.stroke(); }
  }
  x.fillStyle = 'rgba(4,7,11,0.88)'; x.beginPath(); x.moveTo(hx, hy); x.lineTo(hx + 48, hy - 14); x.lineTo(hx + 30, hy + 42); x.lineTo(hx + 4, hy + 26); x.closePath(); x.fill();
  grain(c, 8); return c;
}

function texMoss() {
  var w = 128, h = 128, c = cvs(w, h), x = c.getContext('2d'), i;
  x.clearRect(0, 0, w, h);
  for (i = 0; i < 26; i++) blob(x, 64 + rand(-36, 36), 64 + rand(-36, 36), rand(12, 34), MR() < 0.5 ? '#3a4a2e' : '#2d3a26', rand(0.2, 0.46), i);
  for (i = 0; i < 70; i++) {
    x.fillStyle = 'rgba(' + MF(rand(52, 92)) + ',' + MF(rand(72, 108)) + ',' + MF(rand(36, 60)) + ',' + rand(0.2, 0.5).toFixed(2) + ')';
    x.fillRect(rand(12, 116), rand(12, 116), rand(1, 3), rand(1, 3));
  }
  var g = x.createRadialGradient(64, 64, 24, 64, 64, 62);
  g.addColorStop(0, 'rgba(0,0,0,0)'); g.addColorStop(1, 'rgba(0,0,0,0.95)');
  x.globalCompositeOperation = 'destination-out'; x.fillStyle = g; x.fillRect(0, 0, w, h); x.globalCompositeOperation = 'source-over';
  return c;
}

function texSmoke() {
  var s = 96, c = cvs(s, s), x = c.getContext('2d'), i;
  x.clearRect(0, 0, s, s);
  for (i = 0; i < 18; i++) blob(x, 48 + rand(-18, 18), 48 + rand(-18, 18), rand(12, 30), MR() < 0.6 ? '#9fb2c4' : '#7d90a4', rand(0.07, 0.16), i);
  var g = x.createRadialGradient(48, 48, 10, 48, 48, 46);
  g.addColorStop(0, 'rgba(0,0,0,0)'); g.addColorStop(1, 'rgba(0,0,0,0.96)');
  x.globalCompositeOperation = 'destination-out'; x.fillStyle = g; x.fillRect(0, 0, s, s); x.globalCompositeOperation = 'source-over';
  return c;
}

function texShaft() {
  var w = 64, h = 256, c = cvs(w, h), x = c.getContext('2d');
  var g = x.createLinearGradient(0, 0, 0, h);
  g.addColorStop(0, 'rgba(196,218,248,0.55)'); g.addColorStop(0.45, 'rgba(170,200,236,0.26)'); g.addColorStop(1, 'rgba(140,180,224,0)');
  x.fillStyle = g; x.fillRect(0, 0, w, h);
  var g2 = x.createLinearGradient(0, 0, w, 0);
  g2.addColorStop(0, 'rgba(0,0,0,0)'); g2.addColorStop(0.32, 'rgba(0,0,0,1)'); g2.addColorStop(0.68, 'rgba(0,0,0,1)'); g2.addColorStop(1, 'rgba(0,0,0,0)');
  x.globalCompositeOperation = 'destination-in'; x.fillStyle = g2; x.fillRect(0, 0, w, h); x.globalCompositeOperation = 'source-over';
  return c;
}
/* ===== Ashworth Ruin — texture registry, sky & moon, materials, instancing, helpers ===== */

function buildTextures() {
  T.sky = mkTex(texSky(), 1, 1);
  T.moon = mkTex(texMoon(), 1, 1);
  T.conc = mkTex(texConcrete(), 1, 1);
  T.dirt = mkTex(texDirt(), 1, 1);
  T.brick = mkTex(texBrick(), 1, 1);
  T.ruin = mkTex(texRuinWall(), 1, 1);
  T.plaster = mkTex(texPlaster(), 1, 1);
  T.wood = mkTex(texWood(), 1, 1);
  T.roof = mkTex(texRoof(), 1, 1);
  T.paper = mkTex(texPaper(), 1, 1);
  T.poster = mkTex(texPoster(), 1, 1);
  T.signMain = mkTex(texSign('ASHWORTH 935 OUTPOST', '阿什沃斯废弃据点', { bg: '#1c2a21', frame: '#c9a24a', accent: '#e6c56e' }), 1, 1);
  T.signStair = mkTex(texSign('STAIR B', '楼梯井 · 坍塌危险', { bg: '#2b2520', frame: '#9c8a68', accent: '#d8b778' }), 1, 1);
  T.stencil935 = mkTex(texStencilText('935', 'ASHWORTH OUTPOST'), 1, 1);
  T.glass = mkTex(texGlass(), 1, 1);
  T.moss = mkTex(texMoss(), 1, 1);
  T.smoke = mkTex(texSmoke(), 1, 1);
  T.shaft = mkTex(texShaft(), 1, 1);
  T.glow = mkTex(texRadial([[0, 'rgba(255,255,255,0.96)'], [0.32, 'rgba(255,255,255,0.34)'], [1, 'rgba(255,255,255,0)']]), 1, 1);
  T.puddle = mkTex(texRadial([[0, 'rgba(128,176,220,0.68)'], [0.58, 'rgba(74,116,156,0.3)'], [1, 'rgba(40,68,96,0)']]), 1, 1);
  T.wet = mkTex(texRadial([[0, 'rgba(22,28,34,0.55)'], [0.6, 'rgba(18,24,30,0.25)'], [1, 'rgba(14,20,26,0)']]), 1, 1);
}

function buildSky() {
  // dome
  var sky = new THREE.Mesh(new THREE.SphereGeometry(78, 32, 16), bas({ map: T.sky, side: THREE.BackSide, depthWrite: false, fog: false }));
  sky.position.set(0, -1, 0); world.add(sky);
  // crisp stars on the upper hemisphere (twinkle slightly in tick)
  var N = 190, pos = new Float32Array(N * 3), col = new Float32Array(N * 3), i, az, el, r;
  for (i = 0; i < N; i++) {
    az = rand(0, TAU); el = rand(0.10, 1.35); r = 73;
    pos[i * 3] = MC(el) * MS(az) * r; pos[i * 3 + 1] = 2 + MS(el) * r; pos[i * 3 + 2] = MC(el) * MC(az) * r;
    var b = rand(0.55, 1.0); col[i * 3] = 0.82 * b; col[i * 3 + 1] = 0.89 * b; col[i * 3 + 2] = 1.0 * b;
  }
  var sg = new THREE.BufferGeometry();
  sg.setAttribute('position', new THREE.BufferAttribute(pos, 3)); sg.setAttribute('color', new THREE.BufferAttribute(col, 3));
  var stars = new THREE.Points(sg, new THREE.PointsMaterial({ map: T.glow, size: 0.42, sizeAttenuation: true, vertexColors: true, transparent: true, opacity: 0.9, depthWrite: false, blending: THREE.AdditiveBlending, fog: false }));
  stars.frustumCulled = false; world.add(stars); U.stars = stars;

  // moon disc + halo, positioned along the frozen light direction (north-east, ~39 deg)
  var md = 71, mx = MDIR[0] * md, my = 2 + MDIR[1] * md, mz = MDIR[2] * md;
  var moon = new THREE.Mesh(new THREE.CircleGeometry(4.6, 40), MT.moon);
  moon.position.set(mx, my, mz); moon.lookAt(0, 2, 0); world.add(moon); U.moon = moon;
  var haloMat = new THREE.SpriteMaterial({ map: T.glow, color: 0xa9c8f0, transparent: true, opacity: 0.5, blending: THREE.AdditiveBlending, depthWrite: false, fog: false });
  var halo = new THREE.Sprite(haloMat); halo.position.set(mx, my, mz); halo.scale.set(29, 29, 1); world.add(halo);
  var halo2Mat = new THREE.SpriteMaterial({ map: T.glow, color: 0x6f96c4, transparent: true, opacity: 0.16, blending: THREE.AdditiveBlending, depthWrite: false, fog: false });
  var halo2 = new THREE.Sprite(halo2Mat); halo2.position.set(mx * 0.99, my * 0.99, mz * 0.99); halo2.scale.set(56, 56, 1); world.add(halo2);

  // ---- distant silhouettes beyond the north fence (never a black wall) ----
  // low ridge line blocks
  [[-36, -21, 26, 3.4, 7, 0x14212e], [-12, -25, 22, 2.2, 7, 0x162432], [16, -24, 26, 3.0, 8, 0x131f2c],
   [40, -18, 24, 2.6, 7, 0x14202c], [6, -34, 30, 2.4, 8, 0x111c28], [-28, -34, 28, 2.0, 8, 0x121d29],
   [-30, 6, 16, 3.6, 6, 0x131e2a], [30, 8, 18, 3.2, 7, 0x121d28], [0, 38, 34, 2.6, 8, 0x111b26]].forEach(function (b) {
    ib(b[0], b[3] / 2, b[1], b[2], b[3], b[4], 0, 0, 0, b[5]);
  });
  // distant ruined mill with broken roofline (north-west)
  ib(-23, 4.2, -28, 11, 8.4, 6, 0, 0, 0, 0x101b27);
  ib(-19.4, 9.2, -28, 3.4, 2.2, 6, 0, 0, 0.22, 0x0f1925);
  ib(-27.0, 8.4, -28, 2.6, 1.6, 6, 0, 0, -0.28, 0x111c28);
  ib(-23, 9.0, -28, 0.9, 3.2, 0.9, 0, 0, 0, 0x0e1722);
  // the 935 water tower (north-east, clearly silhouetted against the horizon glow)
  var wx = 18.5, wz = -27;
  ib(wx - 1.7, 4.0, wz - 1.4, 0.28, 8.0, 0.28, 0.06, 0, 0.18, 0x182838);
  ib(wx + 1.7, 4.0, wz - 1.4, 0.28, 8.0, 0.28, 0.06, 0, -0.18, 0x182838);
  ib(wx - 1.7, 4.0, wz + 1.4, 0.28, 8.0, 0.28, -0.06, 0, 0.18, 0x182838);
  ib(wx + 1.7, 4.0, wz + 1.4, 0.28, 8.0, 0.28, -0.06, 0, -0.18, 0x182838);
  ib(wx - 1.2, 4.4, wz - 1.0, 0.12, 7.0, 0.12, 0, 0, 0.85, 0x172635);
  ib(wx + 1.2, 4.4, wz - 1.0, 0.12, 7.0, 0.12, 0, 0, -0.85, 0x172635);
  cyl(wx, 9.1, wz, 2.15, 2.8, 0, 0, 0, 0x162534);
  cyl(wx, 10.75, wz, 2.35, 0.5, 0, 0, 0, 0x1a2b3c);
  cyl(wx, 11.5, wz, 0.85, 1.0, 0, 0, 0, 0x14212f);
  // a few dim windows in the far silhouettes (warm pinpricks)
  [[-25, 3.4, -25.0], [-21, 5.2, -25.0], [15, 2.0, -21.0], [19, 3.4, -21.0], [-8, 1.6, -21.0], [32, 2.4, 6.3], [-29, 2.2, 6.2]].forEach(function (p, k) {
    ib(p[0], p[1], p[2], 0.55, 0.7, 0.12, 0, 0, 0, k % 3 === 0 ? 0x7d5a2e : 0x3a4a58);
  });
  // dead trees outside the fence (bare trunks + angled branches, all leaning)
  function deadTree(x, z, h, lean, col) {
    ib(x, h * 0.5, z, 0.32, h, 0.32, 0, 0, lean, col);
    ib(x - h * 0.18, h * 0.66, z + 0.2, 0.16, h * 0.42, 0.16, 0, 0, lean - 0.85, col);
    ib(x + h * 0.24, h * 0.74, z - 0.2, 0.13, h * 0.38, 0.13, 0, 0, lean + 0.75, col);
    ib(x + h * 0.08, h * 0.9, z + 0.35, 0.09, h * 0.3, 0.09, 0, 0.5, lean + 0.3, col);
  }
  [[-15.5, -19.5, 6.4, 0.12], [-10.2, -21.5, 7.4, -0.08], [-3.4, -20.2, 5.8, 0.16], [3.6, -22.0, 7.0, -0.12],
   [9.2, -19.4, 6.0, 0.1], [14.8, -21.8, 7.6, -0.06], [22.5, -19.0, 6.2, 0.14], [26.0, -23.0, 7.2, -0.1],
   [-22.0, -18.5, 5.4, -0.12], [34.0, -20.0, 6.8, 0.1], [-34.0, -16.0, 6.4, 0.08], [1.2, -26.5, 8.2, -0.04]].forEach(function (t, k) {
    deadTree(t[0], t[1], t[2], t[3], k % 2 ? 0x101b26 : 0x122030);
  });
  // broken telegraph poles along the lane
  ib(-6.4, 3.6, -17.5, 0.22, 7.2, 0.22, 0, 0, 0.06, 0x1a2734);
  ib(-6.4, 6.6, -17.5, 2.0, 0.12, 0.12, 0, 0, 0.06, 0x1a2734);
  ib(5.8, 3.2, -17.8, 0.2, 6.4, 0.2, 0, 0, -0.1, 0x18242f);
  ib(5.8, 5.9, -17.8, 1.8, 0.11, 0.11, 0, 0, -0.1, 0x18242f);
  cyl(-6.4, 7.05, -17.55, 0.14, 0.34, 0, 0, 0.06, 0x3a4c5c);
  cyl(5.8, 6.28, -17.86, 0.13, 0.3, 0, 0, -0.1, 0x3a4c5c);
}

function buildMaterials() {
  MT.conc = nrm(std({ map: rndTex(T.conc, 3.4, 4.0), color: 0xa8a398, roughness: 0.86, metalness: 0.04 }), 0.34);
  MT.dirt = nrm(std({ map: rndTex(T.dirt, 9.0, 8.0), color: 0xb0aa9d, roughness: 0.95, metalness: 0.02 }), 0.32);
  MT.out = nrm(std({ map: rndTex(T.dirt, 18, 18), color: 0x7e858c, roughness: 0.97, metalness: 0.02 }), 0.26);
  MT.base = std({ color: 0x0b0e11, roughness: 1, metalness: 0 });
  MT.roof = nrm(std({ map: T.roof, color: 0x9b9184, roughness: 0.92, metalness: 0.03 }), 0.3);
  MT.wood = nrm(std({ map: T.wood, color: 0xc0b09a, roughness: 0.88, metalness: 0.02 }), 0.28);
  MT.rock = std({ color: 0xffffff, roughness: 0.96, metalness: 0.02 });
  MT.matte = std({ color: 0xffffff, roughness: 0.86, metalness: 0.04 });
  MT.matteLow = std({ color: 0xffffff, roughness: 0.94, metalness: 0.02 });
  MT.cloth = std({ color: 0xffffff, roughness: 0.98, metalness: 0 });
  MT.metal = std({ color: 0xffffff, roughness: 0.48, metalness: 0.42 });
  MT.dark = std({ color: 0xffffff, roughness: 0.88, metalness: 0.06 });
  MT.paper = std({ map: T.paper, color: 0xffffff, roughness: 0.94, metalness: 0, side: THREE.DoubleSide, transparent: true, alphaTest: 0.12 });
  MT.glass = std({ map: T.glass, color: 0xa8cce2, roughness: 0.2, metalness: 0.22, emissive: 0x5c8cc0, emissiveMap: T.glass, emissiveIntensity: 0.85, transparent: true, opacity: 0.9, side: THREE.DoubleSide });
  MT.signMain = std({ map: T.signMain, color: 0xe2ded0, roughness: 0.55, metalness: 0.08, emissive: 0xffffff, emissiveMap: T.signMain, emissiveIntensity: 0.26 });
  MT.signStair = std({ map: T.signStair, color: 0xd8d2c2, roughness: 0.62, metalness: 0.06, emissive: 0xffffff, emissiveMap: T.signStair, emissiveIntensity: 0.16 });
  MT.poster = std({ map: T.poster, color: 0xd8d4c4, roughness: 0.86, metalness: 0.02, side: THREE.DoubleSide });
  MT.wallMark = bas({ map: T.stencil935, transparent: true, opacity: 0.46, depthWrite: false, polygonOffset: true, polygonOffsetFactor: -1 });
  MT.moss = std({ map: T.moss, color: 0x8c9c78, roughness: 0.96, metalness: 0, transparent: true, opacity: 0.85, depthWrite: false, polygonOffset: true, polygonOffsetFactor: -1 });
  MT.puddle = std({ map: T.puddle, color: 0xa8c8e2, roughness: 0.06, metalness: 0.55, transparent: true, opacity: 0.62, depthWrite: false });
  MT.wet = bas({ map: T.wet, transparent: true, opacity: 0.72, depthWrite: false });
  MT.plant = std({ color: 0xffffff, roughness: 0.95, metalness: 0 });
  MT.led = bas({ color: 0xffffff });
  MT.moon = bas({ map: T.moon, transparent: true, depthWrite: false, fog: false, color: 0xdfeaff });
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
  var flat = new THREE.PlaneGeometry(1, 1); flat.rotateX(-MP / 2);
  X.box = makeInst(new THREE.BoxGeometry(1, 1, 1), MT.matte);
  X.boxW = makeInst(new THREE.BoxGeometry(1, 1, 1), MT.wood);
  X.boxR = makeInst(new THREE.BoxGeometry(1, 1, 1), MT.rock);
  X.boxD = makeInst(new THREE.BoxGeometry(1, 1, 1), MT.dark);
  X.boxS = makeInst(new THREE.BoxGeometry(1, 1, 1), MT.matteLow);
  X.boxC = makeInst(new THREE.BoxGeometry(1, 1, 1), MT.cloth);
  X.boxM = makeInst(new THREE.BoxGeometry(1, 1, 1), MT.metal);
  X.roof = makeInst(new THREE.BoxGeometry(1, 1, 1), MT.roof);
  X.cyl = makeInst(new THREE.CylinderGeometry(1, 1, 1, 10, 1), MT.metal);
  X.cylD = makeInst(new THREE.CylinderGeometry(1, 1, 1, 10, 1), MT.matte);
  X.cylS = makeInst(new THREE.CylinderGeometry(1, 1, 1, 8, 1), MT.matteLow);
  X.cylW = makeInst(new THREE.CylinderGeometry(1, 1, 1, 8, 1), MT.wood);
  X.led = makeInst(new THREE.BoxGeometry(1, 1, 1), MT.led);
  X.paper = makeInst(flat, MT.paper);
  X.moss = makeInst(flat, MT.moss);
  X.weed = makeInst(new THREE.ConeGeometry(1, 1, 5), MT.plant);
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
  p.rotation.x = -MP / 2; p.rotation.z = rand(-0.5, 0.5); p.position.set(x, y === undefined ? 0.028 : y, z); world.add(p);
  U.puddles.push({ o: p, base: op, ph: ph || 0 });
}
function addGlowPlane(x, z, w, d, color, op, y) {
  var mat = bas({ map: T.glow, color: color, transparent: true, opacity: op, blending: THREE.AdditiveBlending, depthWrite: false });
  var m = new THREE.Mesh(new THREE.PlaneGeometry(w, d), mat);
  m.rotation.x = -MP / 2; m.position.set(x, y === undefined ? 0.04 : y, z); world.add(m);
  return m;
}
function ib(x, y, z, sx, sy, sz, ry, rx, rz, color) { X.box.box(x, y, z, sx, sy, sz, ry, rx, rz, color); }
function ibW(x, y, z, sx, sy, sz, ry, rx, rz, color) { X.boxW.box(x, y, z, sx, sy, sz, ry, rx, rz, color); }
function ibR(x, y, z, sx, sy, sz, ry, rx, rz, color) { X.boxR.box(x, y, z, sx, sy, sz, ry, rx, rz, color); }
function ibS(x, y, z, sx, sy, sz, ry, rx, rz, color) { X.boxS.box(x, y, z, sx, sy, sz, ry, rx, rz, color); }
function ibC(x, y, z, sx, sy, sz, ry, rx, rz, color) { X.boxC.box(x, y, z, sx, sy, sz, ry, rx, rz, color); }
function ibM(x, y, z, sx, sy, sz, ry, rx, rz, color) { X.boxM.box(x, y, z, sx, sy, sz, ry, rx, rz, color); }
function cyl(x, y, z, r, h, ry, rx, rz, color) { X.cylD.add(mBox(x, y, z, r, h, r, ry, rx, rz), color); }
function cylM(x, y, z, r, h, ry, rx, rz, color) { X.cyl.add(mBox(x, y, z, r, h, r, ry, rx, rz), color); }
function cylW(x, y, z, r, h, ry, rx, rz, color) { X.cylW.add(mBox(x, y, z, r, h, r, ry, rx, rz), color); }

function boxMesh(x0, x1, y0, y1, z0, z1, mat) {
  var m = new THREE.Mesh(new THREE.BoxGeometry(x1 - x0, y1 - y0, z1 - z0), mat);
  m.position.set((x0 + x1) / 2, (y0 + y1) / 2, (z0 + z1) / 2); world.add(m); return m;
}
function wmat(name, rx, ry, color, rough, metal, extra) {
  var o = { map: rndTex(T[name], rx, ry), color: color === undefined ? 0xb8b0a2 : color, roughness: rough === undefined ? 0.9 : rough, metalness: metal === undefined ? 0.03 : metal };
  if (extra) for (var k in extra) o[k] = extra[k];
  return nrm(std(o), 0.34);
}
function bbox(o) { return { x: (o.minX + o.maxX) / 2, z: (o.minZ + o.maxZ) / 2, w: o.maxX - o.minX, d: o.maxZ - o.minZ, h: o.h === undefined ? 2.6 : o.h, y0: o.y0 || 0 }; }
function byKind(k) { var r = [], i; for (i = 0; i < OBS.length; i++) if (OBS[i].kind === k) r.push(OBS[i]); return r; }
function wallFromObs(o, tex, color, rough, metal, yTop) {
  var b = bbox(o), h = (yTop === undefined ? b.h : yTop) - b.y0, isX = b.w >= b.d, mat;
  if (isX) mat = wmat(tex, MX(0.6, b.w / 2.1), MX(0.6, h / 2.1), color, rough, metal);
  else mat = wmat(tex, MX(0.6, b.d / 2.1), MX(0.6, h / 2.1), color, rough, metal);
  return boxMesh(o.minX, o.maxX, b.y0, b.y0 + h, o.minZ, o.maxZ, mat);
}
/* ===== Ashworth Ruin — ground slabs, puddles, stains, rubble, papers, moss, weeds ===== */

function buildGround() {
  var i, k;
  // ---- outer terrain: dark earth fading into the night ----
  plane(150, 150, MT.out, 0, -0.07, 0, 0, -MP / 2);
  plane(52, 44, MT.dirt, 0, -0.022, 0, 0, -MP / 2);
  // moonlit gravel lanes around the outpost
  var gN = nrm(std({ map: rndTex(T.dirt, 11, 1.3), color: 0x9aa0a2, roughness: 0.96, metalness: 0.02 }), 0.3);
  var gS = nrm(std({ map: rndTex(T.dirt, 2.2, 7.5), color: 0x969c9e, roughness: 0.96, metalness: 0.02 }), 0.3);
  plane(32, 3.8, gN, 0, 0.004, -12.1, 0, -MP / 2);
  plane(6.4, 21.9, gS, -12.8, 0.004, 0.75, 0, -MP / 2);
  plane(6.4, 21.9, gS, 12.8, 0.004, 0.75, 0, -MP / 2);
  plane(32, 2.0, gN, 0, 0.004, 13.0, 0, -MP / 2);

  // ---- interior floor: one cracked slab sheet (y 0.02) ----
  plane(18.6, 21.6, MT.conc, 0, 0.02, 0.9, 0, -MP / 2);
  // stone thresholds at every doorway / breach (flush, no collision)
  [[-6.4, 3.25, 2.0, 0.38], [6.4, 3.25, 2.0, 0.38], [-3.35, 1.8, 0.36, 2.0], [3.35, -1.9, 0.36, 2.0], [2.25, -4.55, 1.72, 0.36], [0, -10.05, 2.6, 0.34]].forEach(function (t) {
    ibS(t[0], 0.032, t[1], t[2], 0.028, t[3], 0, 0, 0, 0x69675f);
  });
  // concrete apron edging around the building
  ibS(0, 0.02, -10.46, 19.9, 0.04, 0.52, 0, 0, 0, 0x63635d);
  ibS(0, 0.02, 12.26, 19.9, 0.04, 0.52, 0, 0, 0, 0x61615b);
  ibS(-9.76, 0.02, 0.9, 0.52, 0.04, 21.5, 0, 0, 0, 0x5f5f59);
  ibS(9.76, 0.02, 0.9, 0.52, 0.04, 21.5, 0, 0, 0, 0x5f5f59);
  // broken corner of the apron (east side)
  ibS(9.74, 0.025, -5.2, 0.5, 0.05, 0.7, 0.08, 0, 0.04, 0x55554f);

  // ---- wet / dirt drifts ----
  X.wet = makeInst(new THREE.PlaneGeometry(1, 1).rotateX(-MP / 2), MT.wet);
  X.wet.box(2.4, 0.033, 9.3, 3.8, 1, 2.6, 0.3, 0, 0, 0x5e686e);
  X.wet.box(-0.1, 0.033, -8.9, 2.8, 1, 1.9, -0.2, 0, 0, 0x4a4b48);
  X.wet.box(1.5, 0.033, -8.3, 1.9, 1, 1.3, 0.5, 0, 0, 0x474a48);
  X.wet.box(-5.8, 0.033, 8.2, 2.6, 1, 1.8, 0.8, 0, 0, 0x4e5558);
  X.wet.box(6.8, 0.033, 6.0, 2.2, 1, 1.7, -0.5, 0, 0, 0x4a5154);
  X.wet.box(-6.5, 0.033, -1.0, 2.6, 1, 1.8, 0.2, 0, 0, 0x4c5356);
  X.wet.box(5.6, 0.033, 1.0, 2.2, 1, 1.6, -0.7, 0, 0, 0x4c5356);
  X.wet.box(0.0, 0.026, -12.9, 4.4, 1, 1.7, 0.05, 0, 0, 0x4c555a);
  X.wet.box(-1.2, 0.026, -11.0, 2.6, 1, 1.2, -0.3, 0, 0, 0x4a5258);
  X.wet.box(10.8, 0.026, -12.4, 3.0, 1, 1.6, 0.6, 0, 0, 0x4a5359);
  X.wet.box(13.0, 0.026, 2.5, 2.2, 1, 3.0, 0.1, 0, 0, 0x4c555b);
  X.wet.box(-12.9, 0.026, 4.8, 2.0, 1, 2.8, -0.2, 0, 0, 0x4c555b);
  X.wet.box(-4.6, 0.026, 13.0, 2.6, 1, 1.2, 0.4, 0, 0, 0x4b545a);

  // ---- puddles (reflective, animated in tick) ----
  addPuddle(2.3, 9.6, 3.4, 2.2, 0.035, 0.58, 0.2);
  addPuddle(-5.3, 8.0, 2.0, 1.3, 0.035, 0.5, 1.1);
  addPuddle(0.3, 5.0, 1.6, 1.0, 0.035, 0.42, 2.0);
  addPuddle(-6.2, 0.7, 1.9, 1.2, 0.035, 0.48, 0.4);
  addPuddle(5.9, -1.9, 1.8, 1.2, 0.035, 0.5, 1.7);
  addPuddle(0.1, -2.2, 1.5, 1.0, 0.035, 0.42, 2.5);
  addPuddle(-0.4, -7.4, 2.2, 1.4, 0.035, 0.48, 0.9);
  addPuddle(4.0, -6.2, 1.3, 0.9, 0.035, 0.4, 1.4);
  addPuddle(-7.6, -8.3, 1.6, 1.2, 0.035, 0.4, 2.2);
  addPuddle(-5.2, -12.6, 3.2, 1.8, 0.02, 0.55, 0.6);
  addPuddle(5.8, -12.9, 2.8, 1.6, 0.02, 0.52, 1.3);
  addPuddle(2.4, 13.0, 2.8, 1.2, 0.02, 0.46, 2.1);
  addPuddle(-12.9, -2.2, 2.4, 1.6, 0.02, 0.5, 0.8);
  addPuddle(12.8, 3.0, 2.6, 1.5, 0.02, 0.5, 1.9);
  addPuddle(-12.7, 8.6, 2.0, 1.4, 0.02, 0.42, 2.7);

  // ---- floor stencils (old painted markings) ----
  decal(T.stencil935, -4.6, 0.038, 8.8, 2.6, 1.3, 0xd9c99a, 0.3, false, 0.14);
  decal(T.stencil935, 0.2, 0.038, 0.2, 1.5, 0.75, 0xcbbd92, 0.2, false, 1.57);
  decal(T.stencil935, -6.6, 0.038, -6.0, 1.7, 0.85, 0xc9bb90, 0.18, false, -0.4);

  // ---- scattered papers on the floor ----
  var papers = [
    [-3.2, 9.0, 0.3], [2.3, 8.5, 0.9], [-6.2, 6.0, 0.2], [4.9, 6.2, -0.4], [-1.2, 5.2, 0.6], [1.9, 4.9, 1.2], [-7.2, 9.9, 0.1],
    [6.4, 9.2, -0.6], [0.8, 6.4, 0.4], [-4.2, 4.2, 1.0], [3.0, 10.6, -0.2], [-2.5, 8.1, 0.7], [7.0, 5.9, 0.3], [-7.9, 5.0, 1.1],
    [1.8, 0.0, 0.4], [-1.6, -2.2, -0.5], [0.2, 2.2, 0.8], [-1.4, -3.4, 0.2], [2.4, 1.9, 1.3], [-0.5, -1.4, 0.6],
    [-5.8, 0.0, 0.3], [-4.9, 1.9, 1.0], [-6.0, -2.8, 0.1], [-7.8, -1.4, -0.4], [-5.2, -3.2, 0.6],
    [5.6, -1.8, 0.2], [6.8, 1.8, 0.8], [4.4, 2.4, -0.3], [8.0, 0.9, 0.5], [5.2, -3.2, 1.1], [4.0, -2.4, 0.4],
    [-1.5, -6.4, 0.5], [1.8, -7.8, 1.0], [3.0, -5.8, -0.2], [-4.2, -5.8, 0.3], [6.0, -6.0, 0.7], [-7.2, -7.2, 0.1],
    [-3.4, -11.4, 0.4], [1.9, -11.0, 1.1], [8.6, -11.9, 0.2], [-10.8, -12.3, 0.7], [12.4, -11.8, -0.3],
    [13.0, 0.8, 0.5], [-12.4, -4.0, 0.8], [11.9, -4.6, 0.1], [-11.8, 7.4, 0.6], [1.6, 13.0, 0.9], [-6.2, 12.8, 0.2],
    [8.8, 13.1, 1.2], [-13.3, 12.8, 0.4], [0.6, -5.4, 0.6], [-8.0, -6.4, 0.2], [6.6, -7.6, 0.9], [-2.2, 2.0, -0.7]
  ];
  papers.forEach(function (p, idx) {
    var inside = p[0] > -9.3 && p[0] < 9.3 && p[1] > -9.9 && p[1] < 11.7;
    X.paper.box(p[0], inside ? 0.034 : 0.022, p[1], rand(0.2, 0.36), 1, rand(0.16, 0.28), p[2], 0, 0, [0xe6dcc4, 0xcfc4aa, 0xdcd2b8, 0xbdb298][idx % 4]);
  });

  // ---- rubble / brick fragments clustered under collapses & along walls ----
  var clusters = [
    [4.6, 8.2, 2.6, 46], [2.2, 10.2, 1.5, 18], [7.2, 6.4, 1.5, 20], [-5.5, -7.2, 2.2, 34], [-1.8, -8.4, 1.2, 12],
    [6.4, -0.1, 1.7, 22], [4.6, -8.6, 1.1, 16], [-4.6, -8.6, 1.1, 16], [8.46, 4.1, 0.9, 18], [0, -10.3, 1.5, 22],
    [-8.7, 4.6, 1.0, 12], [8.7, 8.6, 1.0, 12], [-8.9, -2.6, 0.8, 8], [8.9, -2.7, 0.8, 8], [0, -11.6, 1.4, 14],
    [-7.2, 12.6, 1.6, 10], [6.4, 12.8, 1.6, 10]
  ];
  var pal = [0x5d4638, 0x6b5041, 0x4a3b33, 0x7c7a6e, 0x8a8578, 0x3f3a34, 0x544538, 0x71685a];
  clusters.forEach(function (c, ci) {
    for (i = 0; i < c[3]; i++) {
      var a = rand(0, TAU), r = MQ(MR()) * c[2], px = c[0] + MC(a) * r, pz = c[1] + MS(a) * r;
      if (px < -15.7 || px > 15.7 || pz < -13.7 || pz > 13.7) continue;
      var inside = px > -9.3 && px < 9.3 && pz > -9.9 && pz < 11.7;
      var s = rand(0.05, 0.24), h = rand(0.025, 0.075);
      ibR(px, (inside ? 0.02 : 0.006) + h / 2, pz, s, h, s * rand(0.55, 1.0), rand(0, TAU), rand(-0.2, 0.2), rand(-0.2, 0.2), pal[(i + ci * 3) % pal.length]);
    }
  });
  // a few larger dropped roof boards near the holes (all under 8 cm high)
  ibW(3.1, 0.075, 7.5, 1.5, 0.055, 0.42, 0.55, 0, 0.03, 0x8d7d68);
  ibW(5.9, 0.07, 9.6, 1.2, 0.05, 0.36, -0.4, 0, -0.04, 0x7f705c);
  ibW(-4.6, 0.068, -6.1, 1.3, 0.05, 0.34, 0.35, 0, 0.02, 0x756858);
  ibW(6.9, 0.07, 0.04, 1.1, 0.05, 0.3, 1.2, 0, 0.03, 0x7c6d59);
  ibR(3.0, 0.055, 6.2, 0.75, 0.1, 0.55, 0.4, 0, 0.08, 0x6d695f);
  ibR(5.4, 0.05, 10.0, 0.6, 0.09, 0.45, -0.3, 0, -0.05, 0x777163);

  // ---- moss patches (floor / wall-foot) ----
  [[-8.8, 3.8, 1.4, 0.9], [8.7, 8.9, 1.3, 1.0], [8.8, 11.0, 1.1, 0.8], [-8.9, 11.0, 1.2, 0.8], [-8.7, -4.0, 1.0, 0.8],
   [8.8, -4.1, 1.0, 0.7], [-2.5, 3.7, 1.2, 0.6], [2.0, 3.7, 1.1, 0.5], [-3.1, -2.4, 0.8, 1.1], [3.0, 1.5, 0.7, 1.0],
   [-8.8, 7.2, 0.7, 1.4], [8.8, -7.6, 0.9, 1.2], [-9.1, -9.6, 1.5, 0.9], [9.0, -9.5, 1.6, 0.9], [0.6, -9.8, 1.6, 0.6],
   [-13.2, -11.0, 2.0, 1.2], [12.2, -11.3, 1.8, 1.0], [11.8, 11.2, 1.8, 1.2], [-12.2, 11.4, 2.0, 1.0],
   [13.1, -6.0, 1.4, 1.8], [-13.1, 2.0, 1.4, 1.8]].forEach(function (m, mi) {
    var inside = m[0] > -9.3 && m[0] < 9.3 && m[1] > -9.9 && m[1] < 11.7;
    X.moss.box(m[0], inside ? 0.032 : 0.018, m[1], m[2], 1, m[3], mi * 0.7, 0, 0, mi % 2 ? 0x94a282 : 0x7f8d70);
  });

  // ---- weeds pushing through cracks and along the outside walls ----
  var wseed = [
    [-9.9, -6.0], [-10.0, 2.0], [-9.9, 10.4], [9.9, -8.2], [10.0, 1.2], [9.9, 9.4], [-4.0, -10.6], [4.6, -10.6],
    [-11.5, -12.0], [-7.6, -13.1], [-2.6, -12.0], [2.6, -12.4], [7.8, -13.0], [12.6, -12.1], [-13.4, -10.8], [13.8, -10.6],
    [-13.6, 3.4], [-13.2, 7.6], [-12.9, 12.0], [13.4, -3.0], [13.2, 6.8], [12.6, 12.2], [-7.0, 13.5], [-2.0, 13.3],
    [3.0, 13.4], [8.4, 13.5], [15.0, 11.5], [-15.0, 11.5], [-15.4, -9.5], [15.4, -9.4], [13.8, -9.0], [-13.8, -9.0],
    [8.7, 8.2], [2.6, 9.0], [-4.4, 8.8], [-8.6, -7.0], [-6.6, -8.2], [5.6, -7.8], [8.4, 0.4], [-8.4, 0.0], [4.2, 3.6], [-2.4, -6.6]
  ];
  wseed.forEach(function (p, wi) {
    for (var j = 0; j < 3; j++) {
      var inside = p[0] > -9.3 && p[0] < 9.3 && p[1] > -9.9 && p[1] < 11.7;
      var wx = p[0] + rand(-0.38, 0.38), wz = p[1] + rand(-0.38, 0.38);
      var wh = rand(0.13, 0.32), wr = rand(0.025, 0.06);
      X.weed.box(wx, (inside ? 0.02 : 0.004) + wh / 2, wz, wr, wh, wr, rand(0, TAU), rand(-0.26, 0.26), rand(-0.26, 0.26),
        [0x36422c, 0x2f3a28, 0x3e4830, 0x424030][(wi + j) % 4]);
    }
  });
  // leaves & twigs blown in through the breach
  for (i = 0; i < 90; i++) {
    var lx, lz;
    if (i < 36) { lx = rand(-8.5, 8.5); lz = rand(-9.4, 3.0); }
    else if (i < 66) { lx = rand(-14.5, 14.5); lz = rand(-13.2, -10.4); }
    else { lx = rand(11.2, 15.4) * (MR() < 0.5 ? 1 : -1); lz = rand(-9.5, 13.2); }
    var ins = lx > -9.3 && lx < 9.3 && lz > -9.9 && lz < 11.7;
    X.boxS.box(lx, (ins ? 0.02 : 0.004) + 0.008, lz, rand(0.09, 0.17), 0.012, rand(0.05, 0.1), rand(0, TAU), 0, 0,
      [0x6f4f2b, 0x7d5a31, 0x57402a, 0x8a6536][i % 4]);
  }
  // small twigs / sticks
  for (i = 0; i < 26; i++) {
    var tx = rand(-14, 14), tz = rand(-13.2, 13.2);
    var tins = tx > -9.3 && tx < 9.3 && tz > -9.9 && tz < 11.7;
    ibS(tx, (tins ? 0.02 : 0.004) + 0.012, tz, rand(0.25, 0.55), 0.022, 0.035, rand(0, TAU), 0, 0, 0x3c2f22);
  }
}
/* ===== Ashworth Ruin — walls, doorways, windows, roof structure, perimeter, signs ===== */

function wallPlane(mat, x, y, z, w, h, ry, rz) {
  var m = new THREE.Mesh(new THREE.PlaneGeometry(w, h), mat);
  m.position.set(x, y, z); if (ry) m.rotation.y = ry; if (rz) m.rotation.z = rz;
  world.add(m); return m;
}

/* slanted moonbeam travelling along -MDIR from (x,y,z) down to the floor */
function addMoonShaft(x, y, z, w0, w1, op, noGlow) {
  var Lx = -MDIR[0], Ly = -MDIR[1], Lz = -MDIR[2];
  var t = (y - 0.03) / Ly; if (t <= 0.1) return;
  var ex = x + Lx * t, ez = z + Lz * t;
  // horizontal perpendicular width axis
  var hl = MQ(Lx * Lx + Lz * Lz), wx = -Lz / hl, wz = Lx / hl;
  function quad(ax, ay, az, bx, by, bz, wTop, wBot, op_) {
    var g = new THREE.BufferGeometry();
    var v = new Float32Array([
      x + ax * wTop * 0.5, y + ay * wTop * 0.5, z + az * wTop * 0.5,
      x - ax * wTop * 0.5, y - ay * wTop * 0.5, z - az * wTop * 0.5,
      ex + bx * wBot * 0.5, 0.03 + by * wBot * 0.5, ez + bz * wBot * 0.5,
      ex - bx * wBot * 0.5, 0.03 - by * wBot * 0.5, ez - bz * wBot * 0.5
    ]);
    g.setAttribute('position', new THREE.BufferAttribute(v, 3));
    g.setAttribute('uv', new THREE.BufferAttribute(new Float32Array([0, 1, 1, 1, 0, 0, 1, 0]), 2));
    g.setIndex([0, 1, 2, 1, 3, 2]);
    var m = new THREE.Mesh(g, bas({ map: T.shaft, color: 0xb8d2f2, transparent: true, opacity: op_, blending: THREE.AdditiveBlending, depthWrite: false, side: THREE.DoubleSide, fog: false }));
    m.renderOrder = 3; world.add(m);
    U.beams.push({ mat: m.material, base: op_ });
  }
  quad(wx, 0, wz, wx, 0, wz, w0, w1, op);
  // crossed quad (width axis from D x W)
  var cx = Ly * wz - Lz * 0, cy = Lz * wx - Lx * wz, cz = Lx * 0 - Ly * wx;
  var cl = MQ(cx * cx + cy * cy + cz * cz) || 1;
  quad(cx / cl, cy / cl, cz / cl, cx / cl, cy / cl, cz / cl, w0 * 0.9, w1 * 0.9, op * 0.7);
  if (!noGlow) {
    var gm = addGlowPlane((x + ex) * 0.5, (z + ez) * 0.5, w1 * 2.6, w1 * 2.2, 0x9dc0ee, op * 1.25, 0.043);
    U.beams.push({ mat: gm.material, base: op * 1.25 });
  }
}

function addRuinWindow(x, y, z, w, h, ry, opt) {
  opt = opt || {};
  var nx = MS(ry), nz = MC(ry), i;
  // pane (dark reflective glass) — window is a surface-mounted remnant on the wall
  plane(w, h, MT.glass, x + nx * 0.014, y, z + nz * 0.014, ry);
  // frame + sill + mullions (wooden, weathered)
  var fc = opt.frame || 0x4c3e30;
  ibW(x + nx * 0.04, y + h / 2 + 0.045, z + nz * 0.04, w + 0.18, 0.09, 0.09, ry, 0, 0, fc);
  ibW(x + nx * 0.04, y - h / 2 - 0.045, z + nz * 0.04, w + 0.24, 0.09, 0.13, ry, 0, 0, 0x584736);
  ibW(x - MC(ry) * (w / 2 + 0.045) + nx * 0.04, y, z + MS(ry) * (w / 2 + 0.045) + nz * 0.04, 0.09, h, 0.09, ry, 0, 0, fc);
  ibW(x + MC(ry) * (w / 2 + 0.045) + nx * 0.04, y, z - MS(ry) * (w / 2 + 0.045) + nz * 0.04, 0.09, h, 0.09, ry, 0, 0, fc);
  ibW(x + nx * 0.045, y, z + nz * 0.045, 0.045, h, 0.05, ry, 0, 0, 0x3b2f24);
  ibW(x + nx * 0.045, y + (opt.crossY === undefined ? 0 : opt.crossY), z + nz * 0.045, w, 0.045, 0.05, ry, 0, 0, 0x3b2f24);
  // nailed boards over most of the opening
  var boards = opt.boards === undefined ? 2 : opt.boards;
  for (i = 0; i < boards; i++) {
    var by = y + (i - (boards - 1) / 2) * (h * 0.42) + (opt.tilt || 0);
    ibW(x + nx * 0.085, by, z + nz * 0.085, w * rand(0.92, 1.1), 0.15, 0.035, ry + rand(-0.06, 0.06), 0, 0, i % 2 ? 0x6b5a45 : 0x5d4d3a);
  }
  if (opt.moon && (opt.shaft !== false)) {
    addMoonShaft(x + nx * 0.12, y - 0.05, z + nz * 0.12, w * 0.6, w * 1.25, opt.op || 0.07, false);
  }
}

function buildWalls() {
  var i, o, b, k, n;

  // ---------- base wall solids from OBS (footprint + height 1:1) ----------
  for (i = 0; i < OBS.length; i++) {
    o = OBS[i]; k = o.kind; b = bbox(o);
    if (k === 'north-wall' || k === 'west-wall' || k === 'east-wall' || k === 'south-wall') {
      wallFromObs(o, 'ruin', 0xb6a894, 0.92, 0.03);
      ibS(b.x, b.h - 0.025, b.z, b.w + 0.02, 0.07, b.d + 0.02, 0, 0, 0, 0x6e6a5f);
    } else if (k === 'hall-wall' || k === 'rear-wall') {
      wallFromObs(o, 'ruin', 0xb4a68f, 0.92, 0.03);
      ibS(b.x, b.h - 0.025, b.z, b.w + 0.02, 0.07, b.d + 0.02, 0, 0, 0, 0x6b665c);
    } else if (k === 'west-partition' || k === 'east-partition') {
      wallFromObs(o, 'plaster', 0xb2ac9b, 0.94, 0.02);
      ibS(b.x, b.h - 0.025, b.z, b.w + 0.02, 0.07, b.d + 0.02, 0, 0, 0, 0x6a6255);
    } else if (k === 'stair-baffle') {
      wallFromObs(o, 'ruin', 0xb0a28c, 0.92, 0.03);
      ibS(b.x, b.h - 0.025, b.z, b.w + 0.02, 0.07, b.d + 0.02, 0, 0, 0, 0x68635a);
    } else if (k === 'column') {
      boxMesh(o.minX, o.maxX, 0, b.h, o.minZ, o.maxZ, wmat('brick', 0.55, 1.55, 0xa39380, 0.93, 0.03));
      // stone base + capital bands (slight 1.5 cm relief)
      ibS(b.x, 0.14, b.z, b.w + 0.03, 0.28, b.d + 0.03, 0, 0, 0, 0x6f6a5e);
      ibS(b.x, 0.34, b.z, b.w + 0.05, 0.09, b.d + 0.05, 0, 0, 0, 0x656055);
      ibS(b.x, b.h - 0.16, b.z, b.w + 0.05, 0.22, b.d + 0.05, 0, 0, 0, 0x6b665a);
      ibS(b.x, b.h - 0.32, b.z, b.w + 0.03, 0.08, b.d + 0.03, 0, 0, 0, 0x625d52);
    } else if (k === 'collapsed-wall') {
      // stepped broken wall filling the footprint up to h=2.8
      var isX = b.w >= b.d, segs = 3, t, sx0, sx1, hh = [2.25, 2.8, 2.02];
      if (isX) {
        segs = 4; hh = [2.2, 2.8, 2.45, 1.95];
        for (t = 0; t < segs; t++) {
          sx0 = o.minX + b.w * t / segs; sx1 = o.minX + b.w * (t + 1) / segs;
          boxMesh(sx0, sx1, 0, 1.85, o.minZ, o.maxZ, wmat('brick', 0.36, 0.95, 0xa59581, 0.93, 0.03));
          boxMesh(sx0 + 0.02, sx1 - 0.02, 1.85, hh[t], o.minZ + 0.02, o.maxZ - 0.02, wmat('brick', 0.34, 0.5, 0x9d8d7a, 0.93, 0.03));
        }
        // ragged bricks near the top (within footprint)
        ibR(o.minX + 0.38, 2.45, b.z, 0.34, 0.14, 0.36, 0.1, 0, 0.06, 0x5d4637);
        ibR(o.maxX - 0.32, 2.62, b.z, 0.3, 0.12, 0.34, -0.08, 0, 0.04, 0x644b3b);
      } else {
        for (t = 0; t < segs; t++) {
          sx0 = o.minZ + b.d * t / segs; sx1 = o.minZ + b.d * (t + 1) / segs;
          boxMesh(o.minX, o.maxX, 0, 1.85, sx0, sx1, wmat('brick', 0.36, 0.95, 0xa59581, 0.93, 0.03));
          boxMesh(o.minX + 0.02, o.maxX - 0.02, 1.85, hh[t], sx0 + 0.02, sx1 - 0.02, wmat('brick', 0.34, 0.5, 0x9d8d7a, 0.93, 0.03));
        }
      }
    }
  }

  // ---------- overhead lintel beams over every doorway (clear height 2.92 m) ----------
  // X-running openings in Z-walls
  [[-7.4, -5.4, 3.25, 3.2], [5.4, 7.4, 3.25, 3.2], [1.4, 3.1, -4.55, 3.2]].forEach(function (d) {
    ibW((d[0] + d[1]) / 2, d[3] - 0.18, d[2], d[1] - d[0], 0.18, 0.42, 0, 0, 0, 0x5c4c3a);
    ibW((d[0] + d[1]) / 2, d[3] - 0.31, d[2], d[1] - d[0] + 0.16, 0.10, 0.34, 0, 0, 0, 0x4e4132);
  });
  // Z-running openings in X-walls
  [[0.8, 2.8, -3.35, 3.2], [-2.9, -0.9, 3.35, 3.2]].forEach(function (d) {
    ibW(d[2], d[3] - 0.18, (d[0] + d[1]) / 2, 0.42, 0.18, d[1] - d[0], 0, 0, 0, 0x5c4c3a);
    ibW(d[2], d[3] - 0.31, (d[0] + d[1]) / 2, 0.34, 0.10, d[1] - d[0] + 0.16, 0, 0, 0, 0x4e4132);
  });

  // ---------- main sign inside the hall (north wall, faces the spawn) ----------
  ibM(0, 2.53, 3.405, 4.56, 1.18, 0.035, 0, 0, 0, 0x25261f);
  wallPlane(MT.signMain, 0, 2.53, 3.428, 4.42, 1.105, 0, 0);
  ibM(0, 3.145, 3.432, 4.66, 0.06, 0.05, 0, 0, 0, 0x3a3a2c);
  ibM(0, 1.915, 3.432, 4.66, 0.06, 0.05, 0, 0, 0, 0x3a3a2c);
  ibM(-2.3, 2.53, 3.432, 0.06, 1.26, 0.05, 0, 0, 0, 0x3a3a2c);
  ibM(2.3, 2.53, 3.432, 0.06, 1.26, 0.05, 0, 0, 0, 0x3a3a2c);

  // exterior sign on the south wall (faces the south lane)
  ibM(0, 2.55, 12.015, 4.56, 1.18, 0.035, 0, 0, 0, 0x25261f);
  wallPlane(MT.signMain, 0, 2.55, 12.04, 4.42, 1.105, 0, 0);
  ibM(0, 3.165, 12.044, 4.66, 0.06, 0.05, 0, 0, 0, 0x3a3a2c);
  ibM(0, 1.935, 12.044, 4.66, 0.06, 0.05, 0, 0, 0, 0x3a3a2c);

  // ---------- painted stencils ----------
  wallPlane(MT.wallMark, -5.2, 2.3, -9.878, 2.7, 1.35, 0, 0);          // rear hall north wall
  wallPlane(MT.wallMark, -9.278, 2.02, 9.3, 2.5, 1.25, MP / 2, 0);    // hall west wall
  wallPlane(MT.wallMark, 9.278, 2.02, 5.2, 2.3, 1.15, -MP / 2, 0);    // hall east wall
  wallPlane(MT.wallMark, -4.9, 2.32, -10.218, 2.7, 1.35, MP, 0);      // north facade, left of breach
  // small stair sign on the first baffle (south face)
  ibW(-1.75, 2.62, 0.815, 1.56, 0.42, 0.03, 0, 0, 0, 0x25261f);
  wallPlane(MT.signStair, -1.75, 2.62, 0.835, 1.48, 0.37, 0, 0);

  // ---------- posters & notices ----------
  wallPlane(MT.poster, -3.95, 1.72, 3.42, 0.58, 0.72, 0, 0.04);
  wallPlane(MT.poster, 4.05, 1.68, 3.42, 0.58, 0.72, 0, -0.05);
  wallPlane(MT.poster, -3.515, 1.78, 0.05, 0.56, 0.70, -MP / 2, 0.05);
  wallPlane(MT.poster, 1.72, 1.72, -0.588, 0.56, 0.70, 0, 0.06);
  wallPlane(MT.poster, 5.25, 1.74, -4.385, 0.56, 0.70, 0, -0.03);
  wallPlane(MT.poster, 8.35, 1.66, -4.385, 0.54, 0.68, 0, 0.05);
  wallPlane(MT.poster, -9.284, 1.78, -5.8, 0.56, 0.70, MP / 2, 0.04);
  wallPlane(MT.poster, 4.9, 1.96, -10.216, 0.58, 0.72, MP, -0.03);

  // ---------- windows (interior, moon-facing ones carry beams) ----------
  addRuinWindow(9.282, 2.08, 9.4, 1.5, 1.5, -MP / 2, { boards: 2, moon: true, op: 0.105 });
  addRuinWindow(9.282, 2.3, -1.7, 1.3, 1.3, -MP / 2, { boards: 2, moon: true, op: 0.1 });
  addRuinWindow(9.282, 2.3, 2.1, 1.2, 1.1, -MP / 2, { boards: 3, moon: true, op: 0.085 });
  addRuinWindow(-5.2, 2.08, -9.882, 1.5, 1.4, 0, { boards: 1, moon: true, op: 0.115 });
  addRuinWindow(5.3, 2.08, -9.882, 1.5, 1.4, 0, { boards: 2, moon: true, op: 0.105 });
  addRuinWindow(-9.282, 2.1, 9.5, 1.5, 1.5, MP / 2, { boards: 3 });
  addRuinWindow(-9.282, 2.1, 6.2, 1.4, 1.4, MP / 2, { boards: 2 });
  addRuinWindow(-9.282, 2.28, -1.0, 1.2, 1.0, MP / 2, { boards: 2 });
  addRuinWindow(-5.2, 2.44, 11.682, 1.5, 1.0, MP, { boards: 3 });
  addRuinWindow(5.4, 2.44, 11.682, 1.5, 1.0, MP, { boards: 2 });
  // exterior faces (visible from the lanes)
  addRuinWindow(9.618, 2.08, 9.4, 1.5, 1.5, MP / 2, { boards: 2, shaft: false });
  addRuinWindow(9.618, 2.3, -1.7, 1.3, 1.3, MP / 2, { boards: 3, shaft: false });
  addRuinWindow(9.618, 2.3, 2.1, 1.2, 1.1, MP / 2, { boards: 2, shaft: false });
  addRuinWindow(-9.618, 2.1, 9.5, 1.5, 1.5, -MP / 2, { boards: 3, shaft: false });
  addRuinWindow(-9.618, 2.1, 6.2, 1.4, 1.4, -MP / 2, { boards: 2, shaft: false });
  addRuinWindow(-9.618, 2.28, -1.0, 1.2, 1.0, -MP / 2, { boards: 2, shaft: false });
  addRuinWindow(-5.2, 2.08, -10.218, 1.5, 1.4, MP, { boards: 2, shaft: false });
  addRuinWindow(5.3, 2.08, -10.218, 1.5, 1.4, MP, { boards: 1, shaft: false });

  // ---------- roof trusses, rafter runs, deck boards, collapsed openings ----------
  function addJoists(z0, z1) {
    for (var x = -8.95; x <= 8.96; x += 0.86) {
      var run = null, z;
      for (z = z0; z <= z1 + 0.01; z += 0.25) {
        var free = (z <= z1 - 0.08) && !inHole(x, z, 0.32);
        if (free && run === null) run = z;
        if (!free && run !== null) {
          var end = z - 0.25, len = end - run + 0.25;
          if (len > 0.5) {
            var nearHole = (inHole(x, end + 0.28, 0.5) || inHole(x, run - 0.28, 0.5));
            X.boxW.box(x, 3.435, (run + end) / 2, 0.10, 0.13, len + 0.04, 0, 0, 0, nearHole ? 0x877664 : 0x948472);
          }
          run = null;
        }
      }
    }
  }
  addJoists(-9.9, -4.4); addJoists(-4.4, 3.1); addJoists(3.4, 11.7);
  // main tie beams across the building at regular bays (always horizontal along X)
  [4.25, 6.15, 8.05, 9.95, 11.15, 3.55, 1.4, -0.6, -2.5, -4.15, -5.2, -7.1, -9.0].forEach(function (z, zi) {
    var broken = MR() < 0.18;
    X.boxW.box(0, 3.215, z, 18.5, 0.20, 0.18, 0, 0, 0, zi % 3 === 0 ? 0x7e6f5e : 0x887865);
    if (zi % 4 === 0) X.boxW.box(0, 3.075, z, 18.3, 0.10, 0.14, 0, 0, 0, 0x6e604f);
  });
  // knee braces at the four interior columns (angled, never vertical)
  [[-3.6, 7.4], [3.6, 7.4], [-7.0, -6.5], [7.0, -6.5]].forEach(function (c) {
    X.boxW.box(c[0] - 0.55, 2.94, c[1], 1.15, 0.11, 0.12, 0, 0, 0.62, 0x81715f);
    X.boxW.box(c[0] + 0.55, 2.94, c[1], 1.15, 0.11, 0.12, 0, 0, -0.62, 0x81715f);
  });
  // roof deck tiles (skipping collapse openings)
  var tz, tx, tw = 1.92, td = 1.56;
  for (tz = -9.42; tz <= 11.5; tz += td) {
    for (tx = -8.64; tx <= 8.65; tx += tw) {
      var inc = inHole(tx, tz, 0.05), corners = 0;
      if (inHole(tx - tw * 0.46, tz - td * 0.44, 0.0)) corners++;
      if (inHole(tx + tw * 0.46, tz - td * 0.44, 0.0)) corners++;
      if (inHole(tx - tw * 0.46, tz + td * 0.44, 0.0)) corners++;
      if (inHole(tx + tw * 0.46, tz + td * 0.44, 0.0)) corners++;
      if (inc || corners >= 2) continue;
      var edge = corners === 1;
      X.roof.box(tx + rand(-0.02, 0.02), 3.628 + (edge ? rand(-0.05, 0.02) : rand(-0.008, 0.008)), tz + rand(-0.02, 0.02),
        tw - 0.03, 0.07, td - 0.03, rand(-0.025, 0.025), edge ? rand(-0.09, 0.09) : rand(-0.015, 0.015), edge ? rand(-0.08, 0.08) : rand(-0.012, 0.012),
        [0xffffff, 0xe6ded1, 0xd8d0c2, 0xefe8dc, 0xcfc7b8][MO(rand(0, 4.9))]);
    }
  }
  // eave fascia boards and projecting purlin ends
  ibW(0, 3.60, -10.12, 19.8, 0.18, 0.20, 0, 0, 0, 0x5d4f3f);
  ibW(0, 3.60, 11.92, 19.8, 0.18, 0.20, 0, 0, 0, 0x5d4f3f);
  ibW(-9.72, 3.60, 0.9, 0.20, 0.18, 22.0, 0, 0, 0, 0x584a3a);
  ibW(9.72, 3.60, 0.9, 0.20, 0.18, 22.0, 0, 0, 0, 0x584a3a);
  // exposed rafter tails sticking out under the eaves (angled slightly down, along Z)
  for (i = 0; i < 12; i++) {
    var rx = -9.0 + i * 1.63;
    if (inHole(rx, 11.5, -0.2)) continue;
    X.boxW.box(rx, 3.44, 12.06, 0.11, 0.13, 0.42, 0, 0.16, 0, 0x80705d);
  }
  for (i = 0; i < 12; i++) {
    var rx2 = -9.0 + i * 1.63;
    if (inHole(rx2, -10.2, -0.2)) continue;
    X.boxW.box(rx2, 3.44, -10.28, 0.11, 0.13, 0.42, 0, -0.16, 0, 0x80705d);
  }
  // broken rafters drooping into the collapse holes (all stay above 2.7 m)
  [[2.3, 5.92, 0.34], [4.9, 5.95, 0.44], [7.2, 6.0, 0.3], [-8.2, -6.2, -0.4], [-2.9, -6.1, -0.32],
   [4.7, -1.2, 0.36], [8.0, 0.6, -0.34], [1.5, 10.2, -0.38]].forEach(function (r) {
    X.boxW.box(r[0], 3.18, r[1], 0.12, 0.16, 1.35, 0, r[2], rand(-0.06, 0.06), 0x7b6b59);
  });

  // ---- rubble inside the roof breaches (visually low; floor clusters already added) ----
  // (kept off the walk lanes; only small pieces < 7 cm)

  // ---------- broken perimeter fences at the player bounds ----------
  function lowWallZ(x0, x1, z, baseH, color) {
    var segN = MX(1, MO((x1 - x0) / 1.1)), j;
    for (j = 0; j < segN; j++) {
      var sx0 = x0 + (x1 - x0) * j / segN, sx1 = x0 + (x1 - x0) * (j + 1) / segN;
      var hh = baseH + rand(-0.16, 0.22);
      boxMesh(sx0, sx1, 0, hh, z - 0.14, z + 0.14, wmat('brick', (sx1 - sx0) / 1.8, hh / 1.8, color, 0.94, 0.03));
      ibR((sx0 + sx1) / 2, hh + 0.03, z + rand(-0.04, 0.04), 0.26, 0.09, 0.24, rand(-0.2, 0.2), 0, rand(-0.1, 0.1), 0x5a4435);
    }
  }
  function lowWallX(z0, z1, x, baseH, color) {
    var segN = MX(1, MO((z1 - z0) / 1.1)), j;
    for (j = 0; j < segN; j++) {
      var sz0 = z0 + (z1 - z0) * j / segN, sz1 = z0 + (z1 - z0) * (j + 1) / segN;
      var hh = baseH + rand(-0.16, 0.22);
      boxMesh(x - 0.14, x + 0.14, 0, hh, sz0, sz1, wmat('brick', (sz1 - sz0) / 1.8, hh / 1.8, color, 0.94, 0.03));
      ibR(x + rand(-0.04, 0.04), hh + 0.03, (sz0 + sz1) / 2, 0.24, 0.09, 0.26, rand(-0.2, 0.2), 0, rand(-0.1, 0.1), 0x5a4435);
    }
  }
  // north fence: wide open gaps so the starfield / skyline always shows through
  lowWallZ(-15.9, -11.9, -14.06, 0.62, 0x9a8d7c);
  lowWallZ(-3.3, -0.9, -14.06, 0.8, 0x9a8d7c);
  lowWallZ(5.3, 9.0, -14.06, 0.58, 0x978b7a);
  lowWallZ(12.0, 15.9, -14.06, 0.72, 0x9a8d7c);
  // fence posts + half-bent corrugated sheets on the surviving sections only
  [-15.9, -11.9, -3.3, -0.9, 5.3, 9.0, 12.0, 15.9].forEach(function (fx, fi) {
    var lh = rand(-0.05, 0.11);
    ibM(fx, 0.82, -14.06, 0.09, 1.64, 0.09, 0, 0, lh, 0x2a3238);
    if (fi % 2 === 0) ibM(fx, 1.56, -14.06, 0.75, 0.06, 0.06, 0, 0, lh, 0x2a3238);
  });
  // corrugated panels (tilted, low, partial coverage)
  [[-14.8, -14.0, 1.2, 0.36], [-12.4, -13.95, 0.85, 0.2], [-2.0, -14.0, 0.9, -0.26], [6.4, -14.02, 1.35, 0.22],
   [8.1, -13.98, 0.95, -0.18], [13.2, -14.02, 1.25, 0.3]].forEach(function (s) {
    ibM(s[0], 0.92, s[1], s[2], 1.15, 0.05, 0, 0.06, s[3], s[3] < 0 ? 0x4a545a : 0x545d61);
  });
  // thin top rails spanning parts of the gaps (wire line, doesn't block sky)
  ibM(-7.6, 1.32, -14.06, 8.2, 0.035, 0.035, 0, 0, 0.04, 0x2b343a);
  ibM(2.2, 1.45, -14.06, 5.6, 0.035, 0.035, 0, 0, -0.03, 0x2b343a);
  ibM(2.0, 0.34, -14.06, 5.8, 0.04, 0.04, 0, 0, 0.02, 0x30383d);

  // west / east perimeter (x = +-16.06)
  lowWallX(-13.0, -8.2, -16.06, 0.66, 0x998c7a); lowWallX(-5.0, 0.4, -16.06, 0.82, 0x9a8d7b);
  lowWallX(3.2, 7.4, -16.06, 0.6, 0x978b7a); lowWallX(10.2, 13.8, -16.06, 0.76, 0x998c7b);
  lowWallX(-13.0, -8.4, 16.06, 0.72, 0x998c7a); lowWallX(-5.2, 0.2, 16.06, 0.62, 0x9a8d7b);
  lowWallX(3.0, 7.6, 16.06, 0.84, 0x978b7a); lowWallX(10.0, 13.8, 16.06, 0.66, 0x998c7b);
  [-14.0, -6.6, 1.6, 9.4].forEach(function (pz) {
    ibM(-16.06, 0.8, pz, 0.09, 1.6, 0.09, 0, 0, pz > 0 ? 0.07 : -0.07, 0x2b3338);
    ibM(16.06, 0.8, pz + 0.3, 0.09, 1.6, 0.09, 0, 0, pz > 0 ? -0.08 : 0.06, 0x2b3338);
  });
  // south perimeter (z = 14.06): low wall with a collapsed centre gap
  lowWallZ(-15.6, -10.4, 14.06, 0.58, 0x998c7a); lowWallZ(-8.0, -2.6, 14.06, 0.78, 0x9a8d7b);
  lowWallZ(2.8, 8.4, 14.06, 0.64, 0x978b7a); lowWallZ(10.6, 15.6, 14.06, 0.72, 0x998c7b);
  [[-15.6, 0.6], [-10.4, -0.4], [-2.6, 0.3], [2.8, -0.5], [8.4, 0.4], [10.6, -0.3], [15.6, 0.5]].forEach(function (p) {
    ibM(p[0], 0.66, 14.06, 0.08, 1.32, 0.08, 0, 0, p[1] * 0.1, 0x2b3338);
  });
  // debris at the outside of the centre gap
  ibR(0.2, 0.1, 14.0, 0.45, 0.18, 0.3, 0.3, 0, 0.06, 0x5c4637);
  ibR(-1.0, 0.08, 13.92, 0.32, 0.14, 0.26, -0.2, 0, 0, 0x6a4e3c);
}
/* ===== Ashworth Ruin — procedural obstacle props + 3 GLB anchors ===== */

var GLB_PROPS = [
  { kind: 'field-bench', x: 8.91, y: 0, z: -1.7, ry: -MP / 2 },
  { kind: 'ammo-crate', x: 7.0, y: 0, z: -4.01, ry: 0 },
  { kind: 'ruin-locker', x: -1.3, y: 0, z: 3.74, ry: 0 }
];
function isGLBProp(kind, b) {
  for (var i = 0; i < GLB_PROPS.length; i++) if (GLB_PROPS[i].kind === kind && MB(b.x - GLB_PROPS[i].x) < 0.06 && MB(b.z - GLB_PROPS[i].z) < 0.06) return true;
  return false;
}

/* wooden crate built inside [x0..x1] x [y0..y1] x [z0..z1]; all slats stay inside the box */
function crateBlock(x0, x1, y0, y1, z0, z1, coreCol, trimCol) {
  var cx = (x0 + x1) / 2, cz = (z0 + z1) / 2, w = x1 - x0, d = z1 - z0, h = y1 - y0, cy = (y0 + y1) / 2, i;
  ibW(cx, cy, cz, w - 0.035, h - 0.035, d - 0.035, 0, 0, 0, coreCol);
  // corner stiles
  for (i = 0; i < 4; i++) {
    var px = (i % 2 ? x1 - 0.04 : x0 + 0.04), pz = (i < 2 ? z0 + 0.04 : z1 - 0.04);
    ibW(px, cy, pz, 0.075, h - 0.02, 0.075, 0, 0, 0, trimCol);
  }
  // top + bottom rails (X sides and Z sides), kept just inside
  for (i = 0; i < 2; i++) {
    var yy = i ? y1 - 0.045 : y0 + 0.045;
    ibW(cx, yy, z0 + 0.025, w - 0.02, 0.075, 0.05, 0, 0, 0, trimCol);
    ibW(cx, yy, z1 - 0.025, w - 0.02, 0.075, 0.05, 0, 0, 0, trimCol);
    ibW(x0 + 0.025, yy, cz, 0.05, 0.075, d - 0.02, 0, 0, 0, trimCol);
    ibW(x1 - 0.025, yy, cz, 0.05, 0.075, d - 0.02, 0, 0, 0, trimCol);
  }
  // diagonal brace on the +X and -X faces (two thin pieces)
  if (h > 0.4) {
    var bl = 0.72 * MQ(d * d + h * h), rxa = MA(h, d);
    ibW(x0 + 0.018, cy, cz, 0.035, 0.075, bl, 0, rxa, 0, trimCol);
    ibW(x1 - 0.018, cy, cz, 0.035, 0.075, bl, 0, -rxa, 0, trimCol);
  }
}

function buildStorageRack(o, idx) {
  var b = bbox(o), x0 = o.minX, x1 = o.maxX, z0 = o.minZ, z1 = o.maxZ, i;
  var midX = (x0 + x1) / 2, len = z1 - z0;
  // 4 uprights + mid upright front
  [[x0 + 0.04, z0 + 0.05], [x0 + 0.04, z1 - 0.05], [x1 - 0.04, z0 + 0.05], [x1 - 0.04, z1 - 0.05], [x1 - 0.04, (z0 + z1) / 2]].forEach(function (p) {
    ibM(p[0], 1.4, p[1], 0.055, 2.78, 0.055, 0, 0, 0, 0x40474a);
  });
  // back cross braces (angled, thin)
  ibM(x0 + 0.02, 1.35, (z0 + z1) / 2, 0.035, 0.05, len * 1.04, 0, 0.52, 0, 0x3a4144);
  // shelf planks
  var shelfY = [0.32, 0.94, 1.56, 2.16, 2.72];
  for (i = 0; i < shelfY.length; i++) {
    var brk = (idx === 1 && i === 2), sy = shelfY[i];
    if (brk) {
      ibW(midX, sy - 0.08, (z0 + z1) / 2, 0.52, 0.055, len - 0.1, 0.05, 0.12, 0.05, 0x8a7a64);
    } else {
      ibW(midX, sy, (z0 + z1) / 2, 0.52, 0.055, len - 0.08, 0, 0, 0, i % 2 ? 0x8f7f68 : 0x84745f);
      ibM(midX, sy + 0.055, z0 + 0.055, 0.5, 0.05, 0.04, 0, 0, 0, 0x3e4548);
    }
  }
  // stored goods on shelves (within footprint and below 2.8)
  if (idx === 0) {
    crateBlock(x0 + 0.05, x1 - 0.06, 0.35, 0.86, z0 + 0.1, z0 + 0.62, 0x8b7860, 0x6f5e4b);
    crateBlock(x0 + 0.06, x1 - 0.08, 0.35, 0.75, z0 + 0.78, z0 + 1.25, 0x7c6c57, 0x655644);
    // paint tins on shelf 2
    cylM(x0 + 0.18, 1.05, z0 + 0.35, 0.11, 0.2, 0, 0, 0, 0x707a7d);
    cylM(x0 + 0.44, 1.03, z0 + 0.5, 0.1, 0.16, 0, 0, 0, 0x657478);
    cylM(x0 + 0.2, 1.04, z0 + 0.78, 0.12, 0.18, 0, 0, 0, 0x7a7160);
    // tarp bundle on shelf 3/4
    ibC(midX, 1.76, z0 + len * 0.36, 0.46, 0.34, len * 0.52, 0, 0, 0.04, 0x4f5b55);
    ibC(midX, 1.72, z0 + len * 0.78, 0.42, 0.28, 0.6, 0.08, 0, -0.03, 0x5a6052);
    crateBlock(x0 + 0.08, x1 - 0.08, 2.2, 2.62, z0 + 0.25, z0 + 0.95, 0x7e6e59, 0x685845);
    ibC(midX, 2.34, z0 + len * 0.72, 0.42, 0.3, 0.56, 0.04, 0, 0, 0x5c5445);
  } else {
    crateBlock(x0 + 0.05, x1 - 0.06, 0.35, 0.9, z0 + 0.1, z0 + 0.58, 0x7f6d58, 0x655643);
    // spilled goods below the broken shelf
    ibC(midX, 1.26, z0 + 0.7, 0.42, 0.32, 0.5, 0.1, 0.2, 0, 0x56544a);
    cylM(x0 + 0.2, 1.04, z0 + 1.45, 0.11, 0.18, 0, 0, 0, 0x6b7376);
    cylM(x0 + 0.42, 1.05, z0 + 1.7, 0.12, 0.18, 0, 0, 0, 0x757c7c);
    ibC(midX, 2.34, z0 + len * 0.46, 0.46, 0.28, len * 0.62, 0, 0, 0.02, 0x4e5954);
    crateBlock(x0 + 0.06, x1 - 0.07, 2.2, 2.66, z0 + len * 0.56, z0 + len * 0.8, 0x877560, 0x6a5a47);
    ibC(midX, 2.44, z0 + 1.2, 0.42, 0.3, 0.54, -0.04, 0, 0.02, 0x555f57);
  }
}

function buildHighCrate(o) {
  var x0 = o.minX, x1 = o.maxX, z0 = o.minZ, z1 = o.maxZ, cx = (x0 + x1) / 2, cz = (z0 + z1) / 2;
  crateBlock(x0 + 0.015, x1 - 0.015, 0.02, 1.14, z0 + 0.01, z1 - 0.01, 0x8a7862, 0x6f5e4a);
  crateBlock(x0 + 0.06, x1 - 0.07, 1.14, 2.04, z0 + 0.04, z1 - 0.08, 0x7f6e59, 0x675643);
  crateBlock(x0 + 0.14, x1 - 0.17, 2.04, 2.68, z0 + 0.1, z1 - 0.14, 0x8d7a63, 0x715f4c);
  // tarp draped over the top to exactly 2.78
  ibC(cx + 0.02, 2.72, cz + 0.01, 0.86, 0.12, 0.72, 0, 0, 0.02, 0x4c564f);
  ibC(x1 - 0.2, 2.38, cz - 0.02, 0.08, 0.66, 0.62, 0, 0, -0.06, 0x47514b);
  // rope tie (thin dark bands)
  ibC(cx, 1.76, z0 + 0.045, 0.96, 0.055, 0.03, 0, 0, 0, 0x2f2a22);
  ibC(cx, 0.86, z0 + 0.02, 1.02, 0.05, 0.03, 0, 0, 0, 0x2f2a22);
  // stencil plate
  ibS(x1 - 0.02, 1.5, cz, 0.025, 0.26, 0.4, 0, 0, 0, 0xb0aa94);
  ibS(cx + 0.16, 0.82, z0 + 0.018, 0.34, 0.22, 0.025, 0, 0, 0, 0xa59f8a);
}

function buildOldCabinet(o) {
  var x0 = o.minX, x1 = o.maxX, z0 = o.minZ, z1 = o.maxZ, cx = (x0 + x1) / 2, cz = (z0 + z1) / 2, i;
  // feet
  [[z0 + 0.1], [z1 - 0.1]].forEach(function (p) {
    ibS(x0 + 0.06, 0.02, p[0], 0.07, 0.04, 0.07, 0, 0, 0, 0x2c2822);
    ibS(x1 - 0.06, 0.02, p[0], 0.07, 0.04, 0.07, 0, 0, 0, 0x2c2822);
  });
  // body
  ibS(cx, 0.62, cz, x1 - x0 - 0.02, 1.12, z1 - z0 - 0.02, 0, 0, 0, 0x5a4d3e);
  ibS(cx, 1.18, cz, x1 - x0 - 0.01, 0.035, z1 - z0 - 0.01, 0, 0, 0, 0x3e342a);
  // 3 drawers on the -X face (front faces the room)
  for (i = 0; i < 3; i++) {
    var dy = 0.26 + i * 0.31;
    ibS(x0 + 0.012, dy, cz, 0.028, 0.25, 0.96, 0, 0, 0, 0x6c5b47);
    ibS(x0 + 0.002, dy, cz, 0.018, 0.055, 0.36, 0, 0, 0, 0x8a8272);
    ibS(x0 + 0.012, dy - 0.107, cz, 0.03, 0.016, 0.985, 0, 0, 0, 0x32291f);
  }
  // one drawer hanging crooked (slightly tilted, still within footprint)
  ibS(x0 + 0.015, 0.57, cz, 0.025, 0.25, 0.95, 0.03, 0.07, 0.02, 0x65543f);
  // folded cloth on the side
  ibC(x1 - 0.02, 0.98, z0 + 0.22, 0.05, 0.2, 0.28, 0, 0, 0, 0x4e554c);
}

function buildCrateStack(o, idx) {
  var x0 = o.minX, x1 = o.maxX, z0 = o.minZ, z1 = o.maxZ, cx = (x0 + x1) / 2, cz = (z0 + z1) / 2;
  if (idx === 0) {
    crateBlock(x0 + 0.02, x1 - 0.02, 0.02, 0.56, z0 + 0.02, z1 - 0.02, 0x8b7862, 0x6f5e4a);
    crateBlock(x0 + 0.1, x1 - 0.18, 0.56, 0.96, z0 + 0.06, z1 - 0.13, 0x7d6c58, 0x665643);
    ibW(cx + 0.03, 0.985, cz + 0.02, 0.56, 0.03, 0.5, 0.04, 0, 0, 0x6b5b48);
    ibS(cx + 0.04, 0.8, z0 + 0.08, 0.25, 0.16, 0.02, 0.06, 0, 0, 0xb0aa94);
  } else {
    crateBlock(x0 + 0.02, x1 - 0.02, 0.02, 0.58, z0 + 0.03, z1 - 0.03, 0x84715c, 0x695947);
    crateBlock(x0 + 0.07, x1 - 0.12, 0.58, 0.95, z0 + 0.12, z1 - 0.16, 0x776754, 0x61523f);
    ibC(cx, 0.97, cz, 0.56, 0.06, 0.58, 0, 0, 0.03, 0x4d5750);
    ibC(cx - 0.02, 0.85, z0 + 0.09, 0.34, 0.22, 0.1, 0, 0, 0, 0x535d55);
    ibW(cx, 1.0, cz, 0.7, 0.02, 0.72, 0.02, 0, 0, 0x74644f);
  }
}

function buildTallLocker(o) {
  var x0 = o.minX, x1 = o.maxX, z0 = o.minZ, z1 = o.maxZ, cx = (x0 + x1) / 2, cz = (z0 + z1) / 2, i;
  var bodyCol = 0x4f564c, doorCol = 0x5a6256, trim = 0x30363a;
  // feet
  [[x0 + 0.06, z0 + 0.06], [x1 - 0.06, z0 + 0.06], [x0 + 0.06, z1 - 0.06], [x1 - 0.06, z1 - 0.06]].forEach(function (p) {
    ibM(p[0], 0.035, p[1], 0.08, 0.07, 0.08, 0, 0, 0, trim);
  });
  // carcass
  ibM(cx, 1.4, cz - 0.02, x1 - x0 - 0.02, 2.7, z1 - z0 - 0.06, 0, 0, 0, bodyCol);
  ibM(cx, 2.76, cz - 0.01, x1 - x0, 0.08, z1 - z0, 0, 0, 0, 0x3f463f);
  // three locker doors on +Z face (front), middle one missing → dark cavity
  var wDoor = (x1 - x0 - 0.08) / 3;
  for (i = 0; i < 3; i++) {
    var dx = x0 + 0.04 + wDoor * (i + 0.5), fz = z1 - 0.03;
    if (i === 1) {
      ibM(dx, 1.34, fz - 0.01, wDoor - 0.035, 2.32, 0.03, 0, 0, 0, 0x151a1c);
      // shelf inside the empty locker
      ibM(dx, 1.56, fz - 0.055, wDoor - 0.08, 0.03, 0.06, 0, 0, 0, 0x3a4245);
    } else {
      ibM(dx, 1.34, fz, wDoor - 0.035, 2.32, 0.035, 0, 0, 0, doorCol);
      // vents
      ibM(dx, 2.2, fz + 0.02, wDoor - 0.16, 0.035, 0.02, 0, 0, 0, 0x1d2427);
      ibM(dx, 2.26, fz + 0.02, wDoor - 0.16, 0.035, 0.02, 0, 0, 0, 0x1d2427);
      ibM(dx, 2.32, fz + 0.02, wDoor - 0.16, 0.035, 0.02, 0, 0, 0, 0x1d2427);
      // handle + number plate
      ibM(dx + wDoor * 0.27, 1.36, fz + 0.016, 0.035, 0.22, 0.025, 0, 0, 0, 0x8a9396);
      ibS(dx, 2.02, fz + 0.016, 0.16, 0.07, 0.02, 0, 0, 0, 0xb4ad94);
    }
    // door frame lines
    ibM(dx - wDoor / 2, 1.34, fz + 0.01, 0.025, 2.34, 0.03, 0, 0, 0, trim);
  }
  // kicked-in / dented panel leaning in front (within footprint)
  ibM(x0 + 0.24, 0.4, z1 - 0.075, 0.48, 0.48, 0.035, 0.04, 0.1, 0.06, 0x50584e);
  // rag hanging from a vent
  ibC(x0 + 0.26, 2.16, z1 - 0.02, 0.2, 0.3, 0.03, 0, 0.05, 0.03, 0x6a6252);
}

function buildFieldBenchProc(o) {
  var x0 = o.minX, x1 = o.maxX, z0 = o.minZ, z1 = o.maxZ, cx = (x0 + x1) / 2, cz = (z0 + z1) / 2, i;
  var w = x1 - x0, d = z1 - z0;
  // top 1.8 x 0.7, top at 0.90
  ibW(cx, 0.87, cz, w - 0.02, 0.06, d - 0.02, 0, 0, 0, 0x7c664b);
  // legs
  [[z0 + 0.12], [z1 - 0.12]].forEach(function (p) {
    [x0 + 0.08, x1 - 0.08].forEach(function (lx) {
      ibW(lx, 0.45, p[0], 0.075, 0.78, 0.075, 0, 0, 0, 0x6a5740);
      ibM(lx, 0.03, p[0], 0.1, 0.06, 0.1, 0, 0, 0, 0x2e2c28);
    });
  });
  // apron / drawer fronts on the -X face (facing the room)
  ibW(x0 + 0.03, 0.75, cz, 0.035, 0.16, d - 0.26, 0, 0, 0, 0x6e5a42);
  ibW(x0 + 0.012, 0.75, z0 + d * 0.3, 0.022, 0.11, 0.62, 0, 0, 0, 0x846e51);
  ibW(x0 + 0.012, 0.75, z1 - d * 0.3, 0.022, 0.11, 0.62, 0, 0, 0, 0x7d684d);
  ibM(x0 + 0.009, 0.75, z0 + d * 0.3, 0.014, 0.03, 0.22, 0, 0, 0, 0x4a4e50);
  ibM(x0 + 0.009, 0.75, z1 - d * 0.3, 0.014, 0.03, 0.22, 0, 0, 0, 0x4a4e50);
  // lower shelf
  ibW(cx, 0.31, cz, w - 0.16, 0.035, d - 0.2, 0, 0, 0, 0x675540);
  // stowed things under the top (all under 0.84)
  crateBlock(x0 + 0.12, x0 + 0.58, 0.33, 0.6, z0 + 0.3, z0 + 0.82, 0x7d6c58, 0x655643);
  crateBlock(x0 + 0.12, x0 + 0.56, 0.33, 0.56, z1 - 0.86, z1 - 0.34, 0x85725d, 0x6a5945);
  ibC(cx, 0.72, z1 - 0.28, 0.42, 0.16, 0.18, 0, 0, 0.02, 0x5c5a4c);
  ibS(cx, 0.42, cz - 0.05, 0.42, 0.14, 0.26, 0.08, 0.03, 0, 0xb0a58c);
}

function buildAmmoCrateProc(o) {
  var x0 = o.minX, x1 = o.maxX, z0 = o.minZ, z1 = o.maxZ, cx = (x0 + x1) / 2, cz = (z0 + z1) / 2, i;
  // skids along Z
  [x0 + 0.15, x1 - 0.15].forEach(function (sx) {
    ibW(sx, 0.05, cz, 0.1, 0.1, z1 - z0 - 0.04, 0, 0, 0, 0x2e2a22);
  });
  // body 0.64 x 0.64, z-length 1.14
  ibW(cx, 0.42, cz, 0.64, 0.64, z1 - z0 - 0.06, 0, 0, 0, 0x4f5641);
  // lid
  ibW(cx, 0.79, cz, 0.7, 0.1, z1 - z0 - 0.01, 0, 0, 0, 0x596048);
  ibW(cx, 0.87, z0 + 0.18, 0.08, 0.06, z1 - z0 - 0.36, 0, 0, 0, 0x4a513c);
  ibW(cx, 0.87, z1 - 0.18, 0.08, 0.06, z1 - z0 - 0.36, 0, 0, 0, 0x4a513c);
  // iron straps on the -X face (front)
  [z0 + 0.16, z1 - 0.16].forEach(function (sz) {
    ibW(x0 + 0.018, 0.42, sz, 0.02, 0.58, 0.055, 0, 0, 0, 0x262a26);
    ibM(x0 + 0.002, 0.71, sz, 0.03, 0.12, 0.08, 0, 0, 0, 0x8e9391);
  });
  ibW(x0 + 0.018, 0.23, cz, 0.02, 0.07, z1 - z0 - 0.16, 0, 0, 0, 0x262a26);
  // corner guards
  [[x0 + 0.045, z0 + 0.045], [x1 - 0.045, z0 + 0.045], [x0 + 0.045, z1 - 0.045], [x1 - 0.045, z1 - 0.045]].forEach(function (p) {
    ibM(p[0], 0.79, p[1], 0.075, 0.11, 0.075, 0, 0, 0, 0x2b2f2b);
  });
  // hasp + stencil label
  ibM(x0 + 0.016, 0.76, z0 + 0.52, 0.028, 0.1, 0.07, 0, 0, 0, 0x8e9391);
  ibS(x1 - 0.015, 0.5, cz, 0.02, 0.2, 0.4, 0, 0, 0, 0xb8b196);
  // lid slightly ajar with a dark gap? keep closed for bbox; add rope loop on top front
  ibC(cx, 0.887, cz, 0.2, 0.025, 0.94, 0, 0, 0, 0x3b3528);
}

function buildLowCabinet(o) {
  var x0 = o.minX, x1 = o.maxX, z0 = o.minZ, z1 = o.maxZ, cx = (x0 + x1) / 2, cz = (z0 + z1) / 2, i;
  // feet
  [x0 + 0.08, x1 - 0.08].forEach(function (fx) {
    [z0 + 0.06, z1 - 0.06].forEach(function (fz) { ibS(fx, 0.025, fz, 0.07, 0.05, 0.07, 0, 0, 0, 0x2b241d); });
  });
  // body (y 0.05..0.91) + top (0.91..0.95)
  ibS(cx, 0.48, cz - 0.01, x1 - x0 - 0.03, 0.86, z1 - z0 - 0.05, 0, 0, 0, 0x574838);
  ibW(cx, 0.925, cz, x1 - x0 - 0.01, 0.05, z1 - z0 - 0.02, 0, 0, 0, 0x6a5842);
  // two doors on the -Z face (front faces the room / approach)
  [x0 + 0.26, x1 - 0.26].forEach(function (dx, di) {
    ibS(dx, 0.48, z0 + 0.022, 0.46, 0.7, 0.03, 0, 0, di ? -0.02 : 0.015, 0x665440);
    ibS(dx + (di ? -0.16 : 0.16), 0.5, z0 + 0.014, 0.04, 0.08, 0.025, 0, 0, 0, 0x948a75);
    // frame groove
    ibS(dx, 0.48, z0 + 0.012, 0.5, 0.03, 0.035, 0, 0, 0, 0x3a2f25);
    ibS(dx, 0.48, z0 + 0.012, 0.03, 0.72, 0.035, 0, 0, 0, 0x3a2f25);
  });
  // drawers above doors
  ibS(cx, 0.835, z0 + 0.02, x1 - x0 - 0.12, 0.1, 0.03, 0, 0, 0, 0x5f4e3b);
  ibS(cx, 0.835, z0 + 0.004, 0.16, 0.03, 0.02, 0, 0, 0, 0x8e836f);
  // cloth draped on the side (within footprint)
  ibC(x1 - 0.05, 0.78, cz, 0.07, 0.34, 0.3, 0, 0, 0.06, 0x4d544b);
}

function buildHighDebris(o) {
  var x0 = o.minX, x1 = o.maxX, z0 = o.minZ, z1 = o.maxZ, cx = (x0 + x1) / 2, cz = (z0 + z1) / 2;
  var pal = [0x66645c, 0x75716a, 0x5a5048, 0x4c423a, 0x7c786f, 0x5f4c40, 0x6e6a60];
  // base slabs & layers, all kept inside the footprint
  ibR(cx, 0.34, cz, 1.12, 0.68, 1.1, 0, 0, 0, 0x6d6a61);
  ibR(cx - 0.04, 0.8, cz + 0.02, 1.0, 0.34, 0.96, 0.02, 0.02, 0.03, 0x78746a);
  ibR(cx + 0.08, 1.08, cz - 0.04, 0.86, 0.28, 0.82, -0.03, 0.02, 0.04, 0x5f5c53);
  ibR(cx - 0.06, 1.34, cz + 0.05, 0.7, 0.26, 0.72, 0.04, -0.02, 0.03, 0x716d63);
  ibR(cx + 0.1, 1.6, cz - 0.06, 0.55, 0.3, 0.62, -0.05, 0.03, 0.04, 0x635b4f);
  ibR(cx - 0.04, 1.92, cz + 0.05, 0.56, 0.34, 0.54, 0.05, 0.04, -0.03, 0x746f65);
  ibR(cx + 0.08, 2.22, cz - 0.03, 0.46, 0.28, 0.46, -0.04, -0.02, 0.05, 0x5c554b);
  ibR(cx - 0.02, 2.5, cz + 0.04, 0.42, 0.28, 0.4, 0.03, 0.02, -0.02, 0x6f695d);
  ibR(cx + 0.08, 2.692, cz - 0.02, 0.32, 0.18, 0.3, 0.06, -0.03, 0.04, 0x605a4e);
  // scattered bricks & broken timbers filling the gaps
  var seed = [[-0.5, 0.55, 0.45, 0.2, 0.62, 0.36, 0x5c4638], [0.48, 0.92, -0.35, 0.24, 0.5, 0.3, 0x6f5240],
    [-0.4, 1.32, -0.05, 0.34, 0.13, 0.5, 0x62564a], [0.38, 1.72, 0.34, 0.19, 0.56, 0.19, 0x7d6b56],
    [-0.22, 2.05, 0.3, 0.25, 0.32, 0.18, 0x56493e], [0.25, 2.42, -0.26, 0.2, 0.3, 0.34, 0x685c4e],
    [-0.15, 2.72, -0.18, 0.24, 0.14, 0.24, 0x524a40], [0.1, 1.5, 0.36, 0.5, 0.12, 0.18, 0x6d5d4b]];
  seed.forEach(function (s, i) {
    var px = MX(x0 + s[3] / 2 + 0.01, MN(x1 - s[3] / 2 - 0.01, cx + s[0] * 0.9));
    var pz = MX(z0 + s[5] / 2 + 0.01, MN(z1 - s[5] / 2 - 0.01, cz + s[2] * 0.9));
    ibR(px, s[1], pz, s[3], s[4], s[5], 0.1 * (i % 3 - 1), 0.06, 0.08, s[6]);
  });
  // bent rebar & lath (thin, horizontal/diagonal, within footprint)
  ibM(cx - 0.2, 1.42, cz + 0.32, 0.72, 0.025, 0.025, 0, 0, 0.26, 0x3a3835);
  ibM(cx + 0.25, 1.18, cz - 0.3, 0.64, 0.025, 0.025, 0, 0, -0.32, 0x3a3835);
  ibM(cx, 2.4, cz + 0.1, 0.5, 0.02, 0.02, 0.3, 0.2, 0.5, 0x3d3a36);
  // plaster chunks
  ibS(cx - 0.3, 0.95, cz + 0.38, 0.3, 0.24, 0.2, 0.1, 0, 0.1, 0x9c9583);
  ibS(cx + 0.28, 1.95, cz - 0.22, 0.26, 0.2, 0.24, -0.1, 0.1, 0, 0x8e8878);
  ibS(cx + 0.1, 2.63, cz + 0.18, 0.22, 0.14, 0.16, 0.2, 0, -0.1, 0x98917f);
}

function buildBeamStack(o) {
  var x0 = o.minX, x1 = o.maxX, z0 = o.minZ, z1 = o.maxZ, cx = (x0 + x1) / 2, cz = (z0 + z1) / 2;
  var i, layer, y0 = 0.03;
  // alternating horizontal layers of heavy timbers (Z-run layers and X-run layers)
  for (layer = 0; layer < 11; layer++) {
    var lh = 0.25, cy = y0 + layer * lh + lh / 2;
    if (layer % 2 === 0) {
      // beams running along X (1.34 m): three at different z
      for (i = 0; i < 3; i++) {
        var bz = z0 + 0.2 + i * 0.4;
        if (layer === 10 && i === 1) continue;
        ibW(cx + (layer % 4 === 0 ? 0 : 0.02 * (i - 1)), cy, bz, 1.34, lh - 0.025, 0.30, 0, 0, (layer % 4 === 2 && i === 0) ? 0.015 : 0,
          [0x7a6753, 0x6f5d4a, 0x83705a, 0x665644][(layer + i) % 4]);
      }
    } else {
      // beams running along Z (1.12 m): three at different x
      for (i = 0; i < 3; i++) {
        var bx = x0 + 0.24 + i * 0.46;
        if (layer === 9 && i === 2) continue;
        ibW(bx, cy, cz + (layer === 5 ? 0.02 : 0), 0.30, lh - 0.025, 1.12, 0, 0, 0,
          [0x74624f, 0x806c57, 0x6a5947, 0x7d6954][(layer + i) % 4]);
      }
    }
  }
  // iron bands / chains holding the top layers (thin, within footprint)
  ibC(cx - 0.25, 1.62, cz, 0.05, 1.85, 1.0, 0, 0, 0, 0x38342c);
  ibC(cx + 0.32, 2.2, cz, 0.045, 0.7, 1.02, 0, 0, 0, 0x35312a);
  // tarp cap at exactly 2.80
  ibC(cx, 2.775, cz, 1.3, 0.05, 1.08, 0, 0, 0.02, 0x4a544d);
  ibC(cx + 0.46, 2.42, cz + 0.12, 0.08, 0.62, 0.72, 0, 0, -0.05, 0x46504a);
  // wedge blocks on the ground
  ibR(cx - 0.5, 0.07, z0 + 0.2, 0.3, 0.12, 0.24, 0.2, 0, 0, 0x5c5650);
  ibR(cx + 0.45, 0.07, z1 - 0.22, 0.28, 0.12, 0.22, -0.15, 0, 0.05, 0x625b52);
}

function buildTrashPile(o, idx) {
  var x0 = o.minX, x1 = o.maxX, z0 = o.minZ, z1 = o.maxZ, cx = (x0 + x1) / 2, cz = (z0 + z1) / 2;
  var sx = x1 - x0, sz = z1 - z0;
  // three lumpy sacks stacked to 1.08
  ibC(cx - 0.14, 0.34, cz + 0.04, sx * 0.62, 0.62, sz * 0.7, 0.12, 0, 0.08, idx ? 0x343a38 : 0x2e3336);
  ibC(cx + 0.16, 0.31, cz - 0.02, sx * 0.55, 0.58, sz * 0.66, -0.2, 0, 0.05, idx ? 0x3a3c36 : 0x33383a);
  ibC(cx + 0.02, 0.74, cz + 0.02, sx * 0.56, 0.5, sz * 0.58, 0.16, 0, -0.06, idx ? 0x2f3433 : 0x373b38);
  ibC(cx - 0.05, 0.98, cz + 0.05, sx * 0.34, 0.2, sz * 0.35, 0.25, 0, 0.1, idx ? 0x3d403a : 0x31383a);
  // torn sack mouth (light cloth) + spilled cans
  ibC(cx + 0.18, 0.58, z1 - 0.12, 0.24, 0.18, 0.12, 0.3, 0, 0, 0x8b8472);
  cylM(cx - 0.28, 0.06, z1 - 0.08, 0.055, 0.12, 0.2, 1.57, 0.4, 0x7b8284);
  cylM(cx + 0.04, 0.06, z1 - 0.06, 0.05, 0.11, 0.6, 1.57, 0.2, 0x6e7678);
  // broken crate sticks / chair leg sticking out at an angle within footprint
  if (idx === 0) {
    ibW(cx - 0.26, 0.56, z0 + 0.18, 0.07, 0.07, 0.62, 0.5, 0.35, 0.2, 0x75634f);
    ibW(cx + 0.1, 0.86, cz, 0.62, 0.06, 0.08, 0.4, -0.3, 0.4, 0x6d5a47);
  } else {
    ibW(cx + 0.24, 0.64, z0 + 0.2, 0.08, 0.08, 0.58, -0.5, 0.45, -0.1, 0x6b5946);
    ibM(cx - 0.14, 0.9, cz - 0.04, 0.5, 0.035, 0.035, 0.3, 0.2, 0.5, 0x4a4c4a);
  }
  // loose papers on top
  ibS(cx + 0.08, 1.085, cz + 0.02, 0.28, 0.02, 0.2, 0.4, 0.1, 0.06, 0xc7bda3);
}

function buildCotFrame(o) {
  var x0 = o.minX, x1 = o.maxX, z0 = o.minZ, z1 = o.maxZ, cx = (x0 + x1) / 2, cz = (z0 + z1) / 2;
  var zA = z0 + 0.14, zB = z1 - 0.14, y = 0.42;
  // iron frame rails along X
  ibM(cx, y, zA, x1 - x0 - 0.04, 0.055, 0.055, 0, 0, 0, 0x353a3d);
  ibM(cx, y, zB, x1 - x0 - 0.04, 0.055, 0.055, 0, 0, 0, 0x353a3d);
  // legs
  [x0 + 0.06, x1 - 0.06].forEach(function (lx) {
    ibM(lx, y / 2, zA, 0.055, y, 0.055, 0, 0, 0, 0x33383b);
    ibM(lx, y / 2, zB, 0.055, y, 0.055, 0, 0, 0, 0x33383b);
    ibM(lx, y * 0.55, (zA + zB) / 2, 0.045, 0.045, zB - zA, 0, 0, 0, 0x33383b);
  });
  // headboard at west end (up to exactly 1.0), footboard lower
  ibM(x0 + 0.045, 0.72, cz, 0.055, 0.56, zB - zA + 0.055, 0, 0, 0, 0x34393c);
  ibM(x0 + 0.045, 0.97, cz, 0.06, 0.055, zB - zA + 0.055, 0, 0, 0, 0x3b4043);
  for (var i = 0; i < 5; i++) ibM(x0 + 0.045, 0.68, zA + (zB - zA) * i / 4, 0.035, 0.5, 0.035, 0, 0, 0, 0x32373a);
  ibM(x1 - 0.045, 0.62, cz, 0.05, 0.36, zB - zA + 0.055, 0, 0, 0, 0x34393c);
  // spring mesh (thin bars across)
  for (i = 0; i < 9; i++) ibM(x0 + 0.16 + i * 0.19, 0.475, cz, 0.035, 0.03, zB - zA, 0, 0, 0, 0x2c3032);
  for (i = 0; i < 3; i++) ibM(cx, 0.485, zA + 0.14 + i * 0.24, 1.6, 0.028, 0.03, 0, 0, 0, 0x2c3032);
  // torn mattress (clumps + exposed edge), top at ~0.6
  ibC(cx - 0.42, 0.55, cz, 0.86, 0.13, zB - zA - 0.02, 0, 0, 0.02, 0x7a7462);
  ibC(cx + 0.16, 0.55, cz - 0.02, 0.62, 0.12, zB - zA - 0.05, 0.04, 0, -0.02, 0x8a8370);
  ibC(cx + 0.62, 0.53, cz + 0.04, 0.24, 0.1, zB - zA - 0.08, -0.05, 0, 0.04, 0x6e6858);
  ibC(cx - 0.55, 0.605, zB - 0.04, 0.3, 0.12, 0.1, 0.2, 0, 0.05, 0x8c8674);
  // folded blanket at the foot
  ibC(x1 - 0.32, 0.62, cz, 0.34, 0.09, zB - zA - 0.08, 0, 0, 0, 0x4e564c);
  ibC(x1 - 0.32, 0.69, cz, 0.33, 0.06, zB - zA - 0.12, 0, 0, 0.02, 0x596054);
}

function buildSofa(o, idx) {
  var b = bbox(o), x0 = o.minX, x1 = o.maxX, z0 = o.minZ, z1 = o.maxZ, cx = (x0 + x1) / 2, cz = (z0 + z1) / 2;
  var west = (idx === 0);           // west sofa backs onto the west wall, faces +X
  var backX = west ? x0 + 0.11 : x1 - 0.11;
  var frontX = west ? x1 : x0;      // front edge
  var dir = west ? 1 : -1;
  var fab = west ? 0x4f4a44 : 0x4a4b52, fab2 = west ? 0x5d564d : 0x565860, fabD = 0x3c3833;
  // feet
  [z0 + 0.16, z1 - 0.16].forEach(function (fz) {
    [x0 + 0.2, x1 - 0.2].forEach(function (fx) { ibW(fx, 0.03, fz, 0.09, 0.06, 0.09, 0, 0, 0, 0x2a221b); });
  });
  // base frame (y .06..0.42)
  ibC(cx, 0.24, cz, x1 - x0 - 0.14, 0.36, z1 - z0 - 0.04, 0, 0, 0, fabD);
  // backrest against the wall (y .38..0.95)
  ibC(backX, 0.66, cz, 0.22, 0.56, z1 - z0 - 0.2, 0, 0, 0.03 * dir, fab);
  // armrests at both ends
  [z0 + 0.14, z1 - 0.14].forEach(function (az) {
    ibC(cx - dir * 0.04, 0.50, az, x1 - x0 - 0.2, 0.34, 0.24, 0, 0, 0, fab2);
    ibC(cx - dir * 0.04, 0.68, az, x1 - x0 - 0.24, 0.1, 0.22, 0, 0, 0, fab2);
    // torn arm cap
    ibC(cx + dir * ((x1 - x0 - 0.2) / 2 - 0.08), 0.68, az, 0.12, 0.11, 0.24, 0.1, 0, 0.05, 0x8e8875);
  });
  // seat cushions (one missing, one torn)
  var seatZ0 = z0 + 0.28, seatZ1 = z1 - 0.28, sl = seatZ1 - seatZ0, cwid = sl / 3;
  for (var i = 0; i < 3; i++) {
    var scz = seatZ0 + cwid * (i + 0.5);
    if ((west && i === 1) || (!west && i === 0)) {
      // missing cushion: exposed springs (dark cavity + metal strips)
      ibC(cx - dir * 0.02, 0.43, scz, x1 - x0 - 0.36, 0.06, cwid - 0.03, 0, 0, 0, 0x211e1a);
      for (var k = 0; k < 5; k++) ibM(cx - dir * 0.16 + dir * k * 0.085, 0.47, scz, 0.028, 0.03, cwid - 0.12, 0, 0, 0, 0x6e6a62);
      ibC(cx + dir * 0.02, 0.5, scz + 0.12, x1 - x0 - 0.44, 0.1, 0.2, 0.3, 0, 0, 0xb0a58e);
    } else {
      ibC(cx - dir * 0.02, 0.49, scz, x1 - x0 - 0.34, 0.16, cwid - 0.04, 0, dir * 0.04, 0, i % 2 ? fab2 : fab);
      // back cushion
      ibC(backX + dir * 0.21, 0.69, scz, 0.17, 0.40, cwid - 0.07, 0, 0, dir * 0.08, i % 2 ? fab : fab2);
    }
  }
  // stuffing spilling from a torn corner (stays inside footprint)
  ibC(backX + dir * 0.15, 0.8, z1 - 0.38, 0.18, 0.2, 0.26, 0.2, 0, 0.1, 0xa79d86);
  // spring poking out
  ibM(frontX - dir * 0.06, 0.56, z0 + 0.42, 0.04, 0.3, 0.04, 0, 0, 0.35 * dir, 0x7a756c);
  // throw blanket over one arm
  ibC(cx, 0.8, z0 + 0.26, 0.58, 0.06, 0.34, 0.06, 0, 0.03, 0x6b5e4f);
  ibC(frontX - dir * 0.02, 0.64, z0 + 0.27, 0.06, 0.34, 0.32, 0, 0.04, 0, 0x7a6c5b);
}

function buildOldTable(o) {
  var x0 = o.minX, x1 = o.maxX, z0 = o.minZ, z1 = o.maxZ, cx = (x0 + x1) / 2, cz = (z0 + z1) / 2, i;
  // 3-plank top, y 0.84..0.90
  var zc = [z0 + 0.14, cz, z1 - 0.14];
  for (i = 0; i < 3; i++) ibW(cx, 0.87, zc[i], x1 - x0 - 0.02, 0.06, 0.245, 0, 0, (i === 1 ? 0.004 : -0.006), i === 1 ? 0x735f47 : 0x6b5842);
  // apron
  ibW(cx, 0.79, z0 + 0.06, x1 - x0 - 0.12, 0.1, 0.04, 0, 0, 0, 0x5c4b38);
  ibW(cx, 0.79, z1 - 0.06, x1 - x0 - 0.12, 0.1, 0.04, 0, 0, 0, 0x5c4b38);
  ibW(x0 + 0.07, 0.79, cz, 0.04, 0.1, z1 - z0 - 0.16, 0, 0, 0, 0x5c4b38);
  ibW(x1 - 0.07, 0.79, cz, 0.04, 0.1, z1 - z0 - 0.16, 0, 0, 0, 0x5c4b38);
  // 4 turned-ish legs (stacked blocks) + stretcher
  [[x0 + 0.11, z0 + 0.11], [x1 - 0.11, z0 + 0.11], [x0 + 0.11, z1 - 0.11], [x1 - 0.11, z1 - 0.11]].forEach(function (p) {
    ibW(p[0], 0.43, p[1], 0.08, 0.8, 0.08, 0, 0, 0, 0x64513c);
    ibW(p[0], 0.2, p[1], 0.105, 0.1, 0.105, 0, 0, 0, 0x584734);
    ibW(p[0], 0.62, p[1], 0.1, 0.08, 0.1, 0, 0, 0, 0x584734);
  });
  ibW(cx, 0.18, cz, x1 - x0 - 0.3, 0.06, 0.07, 0, 0, 0, 0x5a4936);
  // one drawer on the -Z side
  ibW(cx, 0.78, z0 + 0.012, 0.52, 0.11, 0.024, 0, 0, 0, 0x7d674c);
  ibW(cx, 0.78, z0 + 0.012, 0.16, 0.03, 0.02, 0, 0, 0, 0x3a3632);
  // scratches / ring stains on top (flush, 2 mm above to avoid z-fight)
  decal(T.wet, cx - 0.34, 0.902, cz + 0.1, 0.42, 0.3, 0x2d2620, 0.5, false, 0.3);
  decal(T.wet, cx + 0.3, 0.902, cz - 0.12, 0.34, 0.26, 0x2d2620, 0.42, false, -0.4);
  // broken slat wedged under one corner
  ibW(x1 - 0.04, 0.1, z0 + 0.2, 0.06, 0.16, 0.36, 0.1, 0, 0.08, 0x584734);
}

function buildBenchOverturned(o, idx) {
  var x0 = o.minX, x1 = o.maxX, z0 = o.minZ, z1 = o.maxZ, cx = (x0 + x1) / 2, cz = (z0 + z1) / 2;
  var len = x1 - x0 - 0.04, tilt = idx ? -0.075 : 0.075, i;
  var wood = idx ? 0x5c4a39 : 0x56493a, woodD = idx ? 0x4b3b2d : 0x463a2e;
  // seat slab (flipped upside down, resting on its backrest)
  ibW(cx, 0.52, cz, len, 0.09, 0.42, 0, tilt, 0, wood);
  // backrest plank lying under / behind the seat
  ibW(cx, 0.3, cz - 0.02, len, 0.07, 0.34, 0, -0.05, 0, woodD);
  // upright legs sticking up (originally underneath, now pointing at the ceiling)
  var legXs = [x0 + 0.22, x1 - 0.22];
  legXs.forEach(function (lx, li) {
    var lz = cz + (li ? -0.17 : 0.17);
    ibW(lx, 0.71, lz, 0.085, 0.36, 0.085, 0, idx ? -0.02 : 0.02, (idx ? 1 : -1) * (li ? -0.2 : 0.2), woodD);
    ibW(lx, 0.7, cz, 0.07, 0.075, 0.47, 0, 0, (idx ? 1 : -1) * (li ? -0.2 : 0.2), woodD);
  });
  // long stretcher between the raised legs
  ibW(cx, 0.86, cz, len - 0.34, 0.07, 0.07, 0, 0, idx ? 0.012 : -0.012, 0x5d4c3a);
  // broken armrest piece sticking sideways (within footprint)
  ibW(cx + (idx ? -0.45 : 0.45), 0.62, z1 - 0.1, 0.62, 0.07, 0.11, 0.3, 0.15, 0.08, wood);
  // iron end brackets
  [x0 + 0.1, x1 - 0.1].forEach(function (bx) {
    ibM(bx, 0.47, cz, 0.06, 0.12, 0.44, 0, tilt, 0, 0x383a38);
  });
  // splinters / debris on the floor inside footprint
  ibW(cx - 0.2, 0.04, z0 + 0.12, 0.34, 0.05, 0.1, 0.4, 0, 0, woodD);
  ibW(cx + 0.3, 0.04, z1 - 0.12, 0.26, 0.05, 0.08, -0.3, 0, 0, woodD);
}

function buildCollapsedSlab(o) {
  var x0 = o.minX, x1 = o.maxX, z0 = o.minZ, z1 = o.maxZ, cx = (x0 + x1) / 2, cz = (z0 + z1) / 2, i;
  // tilted concrete slab, max height 0.30
  ibR(cx, 0.10, cz, 1.48, 0.15, 1.26, 0, 0.035, 0.045, 0x78756b);
  ibR(cx - 0.12, 0.19, cz + 0.05, 1.12, 0.1, 1.0, 0.04, 0.02, -0.035, 0x6d6a61);
  ibR(cx + 0.22, 0.218, cz - 0.18, 0.74, 0.09, 0.7, -0.05, 0.04, 0.05, 0x7d7a70);
  ibR(cx - 0.36, 0.253, cz + 0.28, 0.46, 0.07, 0.4, 0.06, 0.02, 0.02, 0x66635a);
  ibR(cx + 0.3, 0.268, cz + 0.3, 0.34, 0.03, 0.28, -0.1, 0.02, 0.04, 0x716e64);
  // exposed rebar rods (horizontal / shallow, inside bounds)
  ibM(cx - 0.2, 0.24, cz - 0.2, 0.85, 0.028, 0.028, 0.35, 0.06, 0.04, 0x3d3832);
  ibM(cx + 0.16, 0.275, cz + 0.12, 0.72, 0.028, 0.028, -0.28, 0.05, -0.03, 0x3d3832);
  ibM(cx - 0.34, 0.22, cz + 0.32, 0.62, 0.026, 0.026, 0.5, 0.04, 0.02, 0x443e37);
  // bricks fused into the slab edge
  ibR(x1 - 0.16, 0.18, z0 + 0.18, 0.3, 0.2, 0.3, 0.1, 0.06, -0.05, 0x5c4638);
  ibR(x0 + 0.18, 0.14, z1 - 0.16, 0.32, 0.2, 0.26, -0.1, 0.04, 0.08, 0x624a3a);
}

function buildLowStep(o) {
  var cx = (o.minX + o.maxX) / 2, cz = (o.minZ + o.maxZ) / 2, w = o.maxX - o.minX, d = o.maxZ - o.minZ;
  // stone base + worn timber landing, top exactly 0.25
  ibR(cx, 0.10, cz, w - 0.02, 0.2, d - 0.02, 0, 0, 0, 0x69665d);
  ibW(cx, 0.22, cz, w - 0.06, 0.05, d - 0.06, 0, 0, 0, 0x77644d);
  ibW(cx - 0.18, 0.222, cz + 0.12, 0.66, 0.03, 0.46, 0.04, 0.02, 0.01, 0x6b5944);
  ibR(cx + 0.42, 0.08, cz - 0.12, 0.32, 0.16, 0.4, 0.2, 0, 0.05, 0x5f5b53);
  // iron edge strip
  ibM(cx - w / 2 + 0.06, 0.16, cz, 0.04, 0.04, d - 0.1, 0, 0, 0, 0x3a3c3a);
}

function buildObstacleProps() {
  var i, o, b, kind, counts = {};
  for (i = 0; i < OBS.length; i++) {
    o = OBS[i]; kind = o.kind; b = bbox(o);
    if (kind === 'north-wall' || kind === 'west-wall' || kind === 'east-wall' || kind === 'south-wall' ||
        kind === 'hall-wall' || kind === 'west-partition' || kind === 'east-partition' ||
        kind === 'stair-baffle' || kind === 'rear-wall' || kind === 'column' || kind === 'collapsed-wall') continue;
    if (isGLBProp(kind, b)) continue;
    counts[kind] = (counts[kind] || 0);
    var idx = counts[kind]++;
    switch (kind) {
      case 'storage-rack': buildStorageRack(o, idx); break;
      case 'high-crate': buildHighCrate(o); break;
      case 'old-cabinet': buildOldCabinet(o); break;
      case 'crate-stack': buildCrateStack(o, idx); break;
      case 'tall-locker': buildTallLocker(o); break;
      case 'field-bench': buildFieldBenchProc(o); break;
      case 'ammo-crate': buildAmmoCrateProc(o); break;
      case 'low-cabinet': buildLowCabinet(o); break;
      case 'high-debris': buildHighDebris(o); break;
      case 'beam-stack': buildBeamStack(o); break;
      case 'trash-pile': buildTrashPile(o, idx); break;
      case 'cot-frame': buildCotFrame(o); break;
      case 'sofa-broken': buildSofa(o, idx); break;
      case 'old-table': buildOldTable(o); break;
      case 'bench-overturned': buildBenchOverturned(o, idx); break;
      case 'collapsed-slab': buildCollapsedSlab(o); break;
      case 'low-step': buildLowStep(o); break;
      default: break;
    }
  }
}

/* small non-colliding dressing that stays clear of every 1.70 m door / corridor */
function buildClutter() {
  // hall: low crates & bucket tucked against the south wall behind the spawn
  clipBox(-3.0, 11.42, 0.62, 0.34, 0.42, 0.76, 0x7a6852, 0x5f4f3d);
  cylM(6.7, 0.16, 11.45, 0.16, 0.32, 0, 0, 0, 0x5a6264);
  cylM(6.7, 0.31, 11.45, 0.145, 0.02, 0, 0, 0, 0x2a2e2e);
  ibC(-8.8, 0.16, 11.36, 0.5, 0.32, 0.36, 0.1, 0, 0.04, 0x4c554d);
  // west storage: pail, bottle crate & mop bucket near corners
  cylM(-8.95, 0.17, 2.82, 0.15, 0.34, 0, 0, 0, 0x646c6e);
  cylM(-8.95, 0.33, 2.82, 0.14, 0.02, 0, 0, 0, 0x2c3030);
  clipBox(-3.88, 0.48, 0.44, 0.3, 0.24, 0.46, 0x6b5c49, 0x534536);
  cylM(-3.88, 0.31, 0.48, 0.055, 0.24, 0.1, 0, 0.05, 0x3c4c3e);
  // corridor: bucket beside the baffle end, folded rag near the east wall
  cylM(-2.92, 0.16, 0.24, 0.15, 0.32, 0, 0, 0, 0x5c6466);
  ibC(-2.92, 0.31, 0.24, 0.28, 0.025, 0.28, 0.2, 0, 0, 0x3d3a32);
  ibC(2.95, 0.05, 2.6, 0.28, 0.08, 0.4, 0.2, 0, 0.02, 0x4e554c);
  // east workshop: low tool chest against the wall, oil can
  clipBox(9.02, 3.75, 0.42, 0.28, 0.26, 0.34, 0x4f5753, 0x3d4441);
  cylM(5.15, 0.13, -4.12, 0.11, 0.24, 0, 0, 0, 0x5c6466);
  // rear hall: bucket and low crate near the corners (clear of the breach lane)
  cylM(-8.9, 0.15, -7.2, 0.14, 0.3, 0, 0, 0, 0x5b6365);
  clipBox(8.7, -5.1, 0.5, 0.32, 0.3, 0.62, 0x776652, 0x5c4d3c);
  // outside: low crate by the NE corner, bucket by the south wall
  clipBox(13.4, -11.2, 0.52, 0.34, 0.4, 0.66, 0x776552, 0x5a4a3a);
  cylM(-10.9, 0.16, 13.45, 0.16, 0.32, 0, 0, 0, 0x555d60);
}
function clipBox(x, z, w, h, d, ry, coreCol, trimCol) {
  crateBlock(x - w / 2, x + w / 2, 0.02, 0.02 + h, z - d / 2, z + d / 2, coreCol, trimCol);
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
/* ===== Ashworth Ruin — lights, FX, reduced-effects, hit targets, build entry ===== */
var FIRES = [];

/* caged pendant lamp hanging from a chain (warm tungsten / cold bulb) */
function addCageLamp(x, y, z, color, intensity, dist, opt) {
  opt = opt || {};
  var top = opt.top || 3.33, R = opt.r || 0.13, H = opt.h || 0.26, e0 = opt.e || 1.15;
  // ceiling rose + chain + socket (instanced)
  cyl(x, top - 0.02, z, 0.085, 0.05, 0, 0, 0, 0x1b2226);
  cyl(x, (y + H * 0.62 + top) / 2, z, 0.016, MX(0.05, top - y - H * 0.62), 0, 0, 0, 0x1d2428);
  cyl(x, y + H * 0.66, z, 0.05, 0.09, 0, 0, 0, 0x232b2e);
  // flared metal shade (instanced, open at the bottom)
  cylM(x, y + H * 0.30, z, R * 1.45, H * 0.24, 0, 0, 0, 0x2a3130);
  cylM(x, y + H * 0.44, z, R * 0.85, H * 0.22, 0, 0, 0, 0x252c2c);
  // wire guard: 4 ribs + bottom ring
  var i, a, rr = R * 0.92;
  for (i = 0; i < 4; i++) {
    a = i * MP / 2 + 0.45;
    cylM(x + MC(a) * rr, y - H * 0.12, z + MS(a) * rr, 0.011, H * 0.86, 0, 0, 0, 0x1a2023);
  }
  ibM(x, y - H * 0.58, z, R * 1.62, 0.016, R * 1.62, 0, 0, 0, 0x1a2023);
  // bulb (emissive mesh — the flicker target)
  var mat = std({ color: 0xfff1d2, emissive: color, emissiveIntensity: e0, roughness: 0.3, metalness: 0.05 });
  var bulb = new THREE.Mesh(new THREE.SphereGeometry(R * 0.48, 12, 8), mat);
  bulb.position.set(x, y - H * 0.08, z); world.add(bulb);
  var halo = opt.halo === undefined ? 0.22 : opt.halo;
  var sm = new THREE.SpriteMaterial({ map: T.glow, color: color, transparent: true, opacity: halo, blending: THREE.AdditiveBlending, depthWrite: false, fog: false });
  var spr = new THREE.Sprite(sm); spr.position.set(x, y - H * 0.1, z);
  var hs = opt.hs || 1.75; spr.scale.set(hs, hs * 0.82, 1); world.add(spr);
  fix(x, y - 0.14, z, color, intensity, dist);
  return { mat: mat, spr: spr, base: halo, baseI: e0 };
}

/* caged bulkhead lamp on a wall face (nx,nz = outward normal) */
function addWallCage(x, y, z, nx, nz, color, intensity, dist, opt) {
  opt = opt || {};
  var ry = MA(nx, nz), e0 = opt.e || 1.12;
  ibM(x + nx * 0.035, y, z + nz * 0.035, 0.28, 0.36, 0.07, ry, 0, 0, 0x212a2d);
  ibM(x + nx * 0.15, y + 0.16, z + nz * 0.15, 0.36, 0.055, 0.26, ry, 0.2, 0, 0x1d2528);
  ibM(x + nx * 0.24, y - 0.12, z + nz * 0.24, 0.28, 0.05, 0.22, ry, 0, 0, 0x1a2124);
  // guard bars
  ibM(x + nx * 0.31, y, z + nz * 0.31, 0.22, 0.016, 0.03, ry, 0, 0, 0x161c1f);
  ibM(x + nx * 0.31, y - 0.075, z + nz * 0.31, 0.22, 0.016, 0.03, ry, 0, 0, 0x161c1f);
  ibM(x + nx * 0.31, y + 0.075, z + nz * 0.31, 0.22, 0.016, 0.03, ry, 0, 0, 0x161c1f);
  var mat = std({ color: 0xfff1d6, emissive: color, emissiveIntensity: e0, roughness: 0.34, metalness: 0.06 });
  var lens = new THREE.Mesh(new THREE.BoxGeometry(0.19, 0.19, 0.1), mat);
  lens.position.set(x + nx * 0.225, y, z + nz * 0.225); lens.rotation.y = ry; world.add(lens);
  var halo = opt.halo === undefined ? 0.21 : opt.halo;
  var sm = new THREE.SpriteMaterial({ map: T.glow, color: color, transparent: true, opacity: halo, blending: THREE.AdditiveBlending, depthWrite: false, fog: false });
  var spr = new THREE.Sprite(sm); spr.position.set(x + nx * 0.34, y, z + nz * 0.34);
  var hs = opt.hs || 1.8; spr.scale.set(hs, hs, 1); world.add(spr);
  if (opt.gw) addGlowPlane(opt.gx, opt.gz, opt.gw, opt.gd, color, opt.gop || 0.07, 0.046);
  fix(x + nx * 0.44, y - 0.02, z + nz * 0.44, color, intensity, dist);
  return { mat: mat, spr: spr, base: halo, baseI: e0 };
}

/* small brass oil lamp sitting on a surface at height y */
function addOilLamp(x, y, z, color, intensity, dist, opt) {
  opt = opt || {};
  var e0 = opt.e || 1.3;
  cylM(x, y + 0.022, z, 0.085, 0.044, 0, 0, 0, 0x8a6f3c);
  cylM(x, y + 0.074, z, 0.06, 0.062, 0, 0, 0, 0x9c7d43);
  cylM(x, y + 0.118, z, 0.038, 0.028, 0, 0, 0, 0x6e5a34);
  // wire handle
  ibM(x + 0.082, y + 0.09, z, 0.011, 0.1, 0.011, 0, 0, 0, 0x6b5630);
  ibM(x + 0.082, y + 0.14, z, 0.045, 0.011, 0.011, 0, 0, 0, 0x6b5630);
  // glass chimney (emissive)
  var mat = std({ color: 0xffd9a0, emissive: color, emissiveIntensity: e0, roughness: 0.22, metalness: 0.08, transparent: true, opacity: 0.94 });
  var chim = new THREE.Mesh(new THREE.CylinderGeometry(0.032, 0.05, 0.145, 10, 1), mat);
  chim.position.set(x, y + 0.2, z); world.add(chim);
  var halo = opt.halo === undefined ? 0.32 : opt.halo;
  var sm = new THREE.SpriteMaterial({ map: T.glow, color: color, transparent: true, opacity: halo, blending: THREE.AdditiveBlending, depthWrite: false, fog: false });
  var spr = new THREE.Sprite(sm); spr.position.set(x, y + 0.23, z);
  var hs = opt.hs || 1.05; spr.scale.set(hs, hs, 1); world.add(spr);
  fix(x, y + 0.3, z, color, intensity, dist);
  return { mat: mat, spr: spr, base: halo, baseI: e0 };
}

/* storm lantern standing on the floor */
function addFloorLantern(x, z, color, intensity, dist, opt) {
  opt = opt || {};
  var e0 = opt.e || 1.22, i;
  cyl(x, 0.02, z, 0.135, 0.04, 0, 0, 0, 0x35372f);
  for (i = 0; i < 4; i++) {
    var a = i * MP / 2 + 0.6;
    cylM(x + MC(a) * 0.09, 0.16, z + MS(a) * 0.09, 0.011, 0.24, 0, 0, 0, 0x1f2628);
  }
  cylM(x, 0.29, z, 0.105, 0.035, 0, 0, 0, 0x1f2628);
  ibM(x, 0.355, z, 0.14, 0.02, 0.024, 0.4, 0, 0, 0x1f2628);
  ibM(x, 0.355, z, 0.14, 0.02, 0.024, -0.4, 0, 0, 0x1f2628);
  var mat = std({ color: 0xffe0b0, emissive: color, emissiveIntensity: e0, roughness: 0.26, metalness: 0.08, transparent: true, opacity: 0.94 });
  var glass = new THREE.Mesh(new THREE.CylinderGeometry(0.062, 0.07, 0.17, 10, 1), mat);
  glass.position.set(x, 0.16, z); world.add(glass);
  var halo = opt.halo === undefined ? 0.3 : opt.halo;
  var sm = new THREE.SpriteMaterial({ map: T.glow, color: color, transparent: true, opacity: halo, blending: THREE.AdditiveBlending, depthWrite: false, fog: false });
  var spr = new THREE.Sprite(sm); spr.position.set(x, 0.19, z);
  var hs = opt.hs || 1.15; spr.scale.set(hs, hs, 1); world.add(spr);
  addGlowPlane(x, z, 3.2, 3.2, color, opt.gop || 0.1, 0.047);
  fix(x, 0.3, z, color, intensity, dist);
  return { mat: mat, spr: spr, base: halo, baseI: e0 };
}

function addBeacon(x, y, z, color, spd, ph, size, intensity, halo) {
  halo = halo === undefined ? 0.36 : halo;
  var mat = std({ color: 0xffe1b0, emissive: color, emissiveIntensity: intensity, roughness: 0.32, metalness: 0.06 });
  var lens = new THREE.Mesh(new THREE.SphereGeometry(0.11, 12, 8), mat);
  lens.position.set(x, y, z); world.add(lens);
  cyl(x, y - 0.1, z, 0.075, 0.08, 0, 0, 0, 0x252d31);
  var sm = new THREE.SpriteMaterial({ map: T.glow, color: color, transparent: true, opacity: halo, blending: THREE.AdditiveBlending, depthWrite: false, fog: false });
  var spr = new THREE.Sprite(sm); spr.position.set(x, y, z); spr.scale.set(size, size, 1); world.add(spr);
  U.beacons.push({ mat: mat, spr: spr, baseI: intensity, baseH: halo, spd: spd, ph: ph });
}

function addFlick(lamp, spd, ph, amp) {
  U.flick.push({ mat: lamp.mat, spr: lamp.spr, baseI: lamp.baseI, base: lamp.base, spd: spd, ph: ph, amp: amp });
}

/* burning oil drum outside the north breach */
function addFireBarrel(x, z, color, intensity, dist, opt) {
  opt = opt || {};
  var e0 = opt.e || 1.35;
  cyl(x, 0.44, z, 0.29, 0.88, 0, 0, 0, 0x3a3833);
  cylM(x, 0.29, z, 0.305, 0.035, 0, 0, 0, 0x26292a);
  cylM(x, 0.62, z, 0.305, 0.035, 0, 0, 0, 0x26292a);
  cylM(x, 0.885, z, 0.30, 0.03, 0, 0, 0, 0x1e2224);
  // charred lip + logs
  ib(x - 0.1, 0.925, z + 0.04, 0.42, 0.07, 0.08, 0.5, 0.34, 0, 0x1b1612);
  ib(x + 0.08, 0.925, z - 0.05, 0.4, 0.07, 0.08, -0.7, -0.3, 0.1, 0x16120e);
  ib(x + 0.01, 0.935, z + 0.08, 0.36, 0.06, 0.07, 1.1, 0.2, -0.1, 0x191410);
  // embers
  var mat = std({ color: 0x2a1a10, emissive: 0xff6a20, emissiveIntensity: e0, roughness: 0.9, metalness: 0 });
  var em = new THREE.Mesh(new THREE.CylinderGeometry(0.25, 0.22, 0.06, 12), mat);
  em.position.set(x, 0.9, z); world.add(em);
  // flame + halo sprites
  var fm = new THREE.SpriteMaterial({ map: T.glow, color: color, transparent: true, opacity: 0.86, blending: THREE.AdditiveBlending, depthWrite: false, fog: false });
  var fl = new THREE.Sprite(fm); fl.position.set(x, 1.2, z); fl.scale.set(1.0, 1.5, 1); world.add(fl);
  var hm = new THREE.SpriteMaterial({ map: T.glow, color: 0xff7a3a, transparent: true, opacity: 0.2, blending: THREE.AdditiveBlending, depthWrite: false, fog: false });
  var hl = new THREE.Sprite(hm); hl.position.set(x, 1.25, z); hl.scale.set(4.2, 3.4, 1); world.add(hl);
  addGlowPlane(x, z, 6.4, 6.4, color, 0.14, 0.05);
  fix(x, 1.3, z, color, intensity, dist);
  FIRES.push({ mat: mat, spr: fl, halo: hl, baseI: e0, baseO: 0.86, baseH: 0.2, hs: 1.0, vs: 1.5, spd: opt.spd || 6.5, ph: opt.ph || 0.3 });
  // smoke column
  for (var k = 0; k < 3; k++) {
    var sm = new THREE.SpriteMaterial({ map: T.smoke, color: 0x4a4640, transparent: true, opacity: 0.16, depthWrite: false, fog: true });
    var s = new THREE.Sprite(sm); s.position.set(x + (k - 1) * 0.2, 1.7 + k * 1.1, z + (k % 2 ? 0.1 : -0.1));
    s.scale.set(1.5 + k * 0.7, 2.0 + k * 0.8, 1); world.add(s);
    U.mist.push({ spr: s, x0: s.position.x, y0: s.position.y, z0: s.position.z, base: 0.16, ph: k * 0.9 + 0.4, spd: 0.12 + k * 0.02, amp: 0.35, hs: 1.5 + k * 0.7, vs: 2.0 + k * 0.8, rise: 0.55, smoke: true });
  }
}

/* dead lamp still hanging crookedly, shade broken, no light */
function addDanglingLamp(x, y, z, lean) {
  lean = lean || 0.34;
  var dx = MS(lean), dz = MC(lean);
  cyl(x + dx * 0.18, y + 0.36, z + dz * 0.18, 0.014, 0.78, 0, -lean, 0, 0x1a2023);
  cylM(x, y - 0.04, z, 0.15, 0.1, 0, 0.4, 0.3, 0x242b2c);
  // split shade flaps
  ibM(x + 0.13, y + 0.04, z, 0.2, 0.16, 0.02, 0.4, 0.2, 0.5, 0x262d2d);
  ibM(x - 0.11, y - 0.01, z + 0.07, 0.18, 0.15, 0.02, -0.5, 0.1, -0.35, 0x202728);
  // shattered bulb stub
  cyl(x, y - 0.12, z, 0.035, 0.08, 0, 0.3, 0, 0x9aa0a0);
}

function buildLights() {
  var WW = 0xffd8a4, WG = 0xffc98c, WC = 0xd2e2f8, WO = 0xffb060, CW = 0xc8dcf4;
  // ---- roof holes: slanted cold moon shafts into each room ----
  addMoonShaft(5.5, 3.42, 7.0, 2.6, 4.2, 0.085);
  addMoonShaft(-4.0, 3.42, -8.2, 2.0, 3.4, 0.075);
  addMoonShaft(7.6, 3.42, -1.3, 1.7, 2.6, 0.07);

  // ---- south hall ----
  var h1 = addCageLamp(-6.4, 2.94, 4.6, WW, 15, 12, { halo: 0.24, hs: 1.9, e: 1.14 });
  addFlick(h1, 2.6, 0.7, 0.09);
  var h2 = addCageLamp(0.0, 2.94, 4.35, 0xffe0b0, 17, 13, { halo: 0.25, hs: 2.0, e: 1.16 });
  U.tubeRow = { t: 0.4, mat: h2.mat, k: 1, spr: h2.spr, base: h2.base, baseI: h2.baseI };
  var h3 = addCageLamp(6.2, 2.94, 4.4, WW, 14, 12, { halo: 0.23, hs: 1.85, e: 1.12 });
  addFlick(h3, 3.6, 1.9, 0.07);
  var h4 = addCageLamp(-2.5, 2.92, 9.55, WW, 14, 12, { halo: 0.23, hs: 1.85, e: 1.12 });
  addFlick(h4, 5.2, 2.4, 0.05);
  addDanglingLamp(1.45, 2.5, 6.35, 0.38);
  addDanglingLamp(7.9, 2.42, 8.9, -0.3);

  // ---- west storage room ----
  var w1 = addCageLamp(-7.3, 2.92, 1.35, WG, 13, 11, { halo: 0.24, hs: 1.85, e: 1.12 });
  addFlick(w1, 6.0, 1.3, 0.17);
  addCageLamp(-5.0, 2.92, -2.2, WC, 11, 10, { halo: 0.22, hs: 1.7, e: 1.08 });

  // ---- centre corridor ----
  var c1 = addCageLamp(0.0, 2.9, 2.15, WW, 12, 10, { halo: 0.22, hs: 1.7, e: 1.1 });
  addFlick(c1, 1.8, 0.5, 0.08);
  addCageLamp(-0.05, 2.9, -2.55, CW, 11, 10, { halo: 0.21, hs: 1.65, e: 1.08 });

  // ---- east workshop / armoury ----
  var e1 = addCageLamp(4.55, 2.92, 2.15, WW, 13, 11, { halo: 0.23, hs: 1.8, e: 1.12 });
  addFlick(e1, 4.2, 0.6, 0.1);
  var e2 = addCageLamp(7.85, 2.92, -3.35, WG, 12, 10, { halo: 0.22, hs: 1.75, e: 1.1 });
  addFlick(e2, 3.1, 2.2, 0.07);

  // ---- rear hall ----
  var r1 = addCageLamp(0.55, 2.92, -6.2, WW, 13, 11, { halo: 0.23, hs: 1.8, e: 1.12 });
  addFlick(r1, 4.6, 1.1, 0.08);
  addCageLamp(4.45, 2.92, -7.55, CW, 10, 10, { halo: 0.21, hs: 1.65, e: 1.08 });
  var r3 = addCageLamp(7.3, 2.92, -5.6, WG, 9, 9, { halo: 0.2, hs: 1.55, e: 1.05 });
  addFlick(r3, 5.4, 2.3, 0.06);

  // ---- warm oil lamps on landmark furniture ----
  var o1 = addOilLamp(0.25, 0.9, 7.25, WO, 8, 7.5, { halo: 0.38, hs: 1.15, e: 1.32 });
  addFlick(o1, 7.2, 0.4, 0.16);
  var o2 = addOilLamp(8.86, 0.9, -1.35, WO, 6, 6.5, { halo: 0.34, hs: 1.05, e: 1.3 });
  addFlick(o2, 6.4, 1.7, 0.15);
  var o3 = addOilLamp(4.24, 0.95, 2.8, WO, 5.5, 6, { halo: 0.3, hs: 1.0, e: 1.28 });
  addFlick(o3, 7.8, 2.9, 0.14);

  // ---- storm lanterns on the floor ----
  var l1 = addFloorLantern(-5.9, -3.95, WO, 6, 6.5, { halo: 0.3, hs: 1.15, gop: 0.1 });
  addFlick(l1, 8.4, 0.8, 0.13);
  var l2 = addFloorLantern(3.45, -5.65, WO, 6, 6.5, { halo: 0.3, hs: 1.15, gop: 0.1 });
  addFlick(l2, 7.6, 2.1, 0.13);

  // ---- exterior wall lamps (flanking the south sign, alleys, north lane) ----
  var s1 = addWallCage(-3.5, 2.95, 12.0, 0, 1, WW, 14, 14, { halo: 0.22, hs: 2.0, e: 1.14, gw: 5.6, gd: 4.8, gx: -3.5, gz: 12.95, gop: 0.075 });
  addFlick(s1, 2.2, 0.3, 0.05);
  addWallCage(3.5, 2.95, 12.0, 0, 1, WW, 14, 14, { halo: 0.22, hs: 2.0, e: 1.14, gw: 5.6, gd: 4.8, gx: 3.5, gz: 12.95, gop: 0.075 });
  addWallCage(-9.6, 2.95, 6.8, -1, 0, WG, 12, 12, { halo: 0.21, hs: 1.85, e: 1.1, gw: 4.8, gd: 5.6, gx: -10.6, gz: 6.8, gop: 0.07 });
  addWallCage(9.6, 2.95, 7.2, 1, 0, WG, 11, 11, { halo: 0.2, hs: 1.8, e: 1.08, gw: 4.6, gd: 5.4, gx: 10.6, gz: 7.2, gop: 0.065 });
  var n1 = addWallCage(-5.6, 3.02, -10.2, 0, -1, CW, 13, 13, { halo: 0.22, hs: 1.95, e: 1.1, gw: 5.8, gd: 4.4, gx: -5.6, gz: -11.35, gop: 0.075 });
  addFlick(n1, 3.2, 0.9, 0.06);
  var n2 = addWallCage(6.2, 3.02, -10.2, 0, -1, WG, 10, 11, { halo: 0.2, hs: 1.75, e: 1.06, gw: 5.0, gd: 4.0, gx: 6.2, gz: -11.25, gop: 0.06 });
  addFlick(n2, 4.8, 1.6, 0.09);

  // ---- burning drum outside the north breach ----
  addFireBarrel(2.45, -11.85, 0xff9a52, 17, 14, { e: 1.36, spd: 6.8, ph: 0.3 });

  // ---- emergency beacons ----
  cyl(0.0, 3.03, -9.84, 0.012, 0.22, 0, 0, 0, 0x20282c);
  ibM(0.0, 3.1, -9.86, 0.3, 0.05, 0.08, 0, 0, 0, 0x232b2f);
  addBeacon(0.0, 2.92, -9.76, 0xff563c, 2.2, 0.4, 1.35, 0.95, 0.3);
  // beacon on the broken rear wall
  cyl(-4.6, 2.9, -8.2, 0.07, 0.16, 0, 0, 0, 0x252d31);
  addBeacon(-4.6, 3.08, -8.2, 0xff7a3c, 2.7, 1.6, 1.3, 0.9, 0.28);
  // marker beacon on a leaning pole by the north-west fence gap
  cyl(-12.6, 1.1, -13.4, 0.05, 2.2, 0, 0.06, 0, 0x1f2830);
  addBeacon(-12.6, 2.3, -13.4, 0xff8a3c, 3.0, 1.1, 1.45, 0.9, 0.28);
}

function buildFx() {
  // ---- floating dust motes ----
  var N = 175, pos = new Float32Array(N * 3), col = new Float32Array(N * 3), i, k, c, x, z;
  for (i = 0; i < N; i++) {
    if (i < N * 0.62) {
      // inside the shell
      x = rand(-9.0, 9.0); z = rand(-9.6, 11.4);
      pos[i * 3] = x; pos[i * 3 + 1] = rand(0.25, 3.25); pos[i * 3 + 2] = z;
      c = [0.72, 0.8, 0.88];
    } else {
      // lanes around the building
      x = rand(-13.0, 13.0); z = (i % 2) ? rand(-13.2, -10.2) : rand(12.1, 14.0);
      if (i % 3 === 0) { x = (i % 2 ? -1 : 1) * rand(9.8, 12.2); z = rand(-10.0, 11.5); }
      pos[i * 3] = x; pos[i * 3 + 1] = rand(0.2, 3.8); pos[i * 3 + 2] = z;
      c = [0.58, 0.67, 0.76];
    }
    col[i * 3] = c[0]; col[i * 3 + 1] = c[1]; col[i * 3 + 2] = c[2];
  }
  var g = new THREE.BufferGeometry();
  g.setAttribute('position', new THREE.BufferAttribute(pos, 3));
  g.setAttribute('color', new THREE.BufferAttribute(col, 3));
  var pm = new THREE.PointsMaterial({ map: T.glow, size: 0.095, sizeAttenuation: true, vertexColors: true, transparent: true, opacity: 0.34, depthWrite: false, blending: THREE.AdditiveBlending });
  var pts = new THREE.Points(g, pm); pts.frustumCulled = false; world.add(pts); U.dust = pts;
  var dg = new THREE.BufferGeometry(); dg.setAttribute('position', new THREE.BufferAttribute(new Float32Array(0), 3));
  U.dummyDust = new THREE.Points(dg, new THREE.PointsMaterial({ size: 0, transparent: true, opacity: 0 }));

  // ---- drifting paper scraps (newspaper fragments) ----
  [[-4.6, 1.15, 8.4], [-0.4, 1.6, 6.4], [3.4, 0.95, 9.6], [-6.2, 1.5, 1.2], [0.4, 1.35, -1.6],
   [5.2, 1.2, 1.4], [-1.8, 1.5, -6.8], [3.6, 1.1, -7.6], [1.2, 1.2, -12.0], [-8.6, 1.4, 6.2]].forEach(function (p, k) {
    var m = new THREE.SpriteMaterial({ map: T.paper, color: 0xd9d0ba, transparent: true, opacity: 0.82, depthWrite: false, rotation: rand(0, TAU) });
    var s = new THREE.Sprite(m); s.position.set(p[0], p[1], p[2]); s.scale.set(0.24, 0.19, 1); world.add(s);
    U.papers.push({ spr: s, x0: p[0], y0: p[1], z0: p[2], ph: k * 0.9, spd: rand(0.5, 0.95), amp: rand(0.35, 0.9), rot: rand(-0.7, 0.7) });
  });

  // ---- ground mist / haze plumes (floor level, around the holes and the lanes) ----
  [[4.4, 0.42, 8.6, 4.4, 1.5, 0.15], [-5.2, 0.4, -7.2, 3.8, 1.4, 0.14], [6.3, 0.36, -0.2, 2.8, 1.1, 0.12],
   [-1.8, 0.34, -11.6, 4.2, 1.4, 0.13], [-8.4, 0.36, 12.9, 4.6, 1.3, 0.12], [10.4, 0.34, 3.4, 3.6, 1.2, 0.11],
   [-10.6, 0.34, -2.8, 3.6, 1.2, 0.1]].forEach(function (p, k) {
    var m = new THREE.SpriteMaterial({ map: T.smoke, color: 0xa9bdd4, transparent: true, opacity: p[5], depthWrite: false, fog: true });
    var s = new THREE.Sprite(m); s.position.set(p[0], p[1], p[2]); s.scale.set(p[3], p[4], 1); world.add(s);
    U.mist.push({ spr: s, x0: p[0], y0: p[1], z0: p[2], base: p[5], ph: k * 1.3, spd: rand(0.16, 0.26), amp: rand(0.25, 0.5), hs: p[3], vs: p[4], rise: 0.05, smoke: false });
  });

  // ---- drips from the broken roof / beams ----
  var dripSrc = [
    [3.1, 3.28, 9.7], [-4.3, 3.28, 6.1], [0.6, 3.28, 8.9], [1.5, 3.28, 0.3], [-7.4, 3.28, -0.5],
    [5.3, 3.28, -3.1], [0.9, 3.28, -7.9], [6.7, 3.28, -6.3]
  ];
  var dripBot = [0.05, 0.05, 0.05, 0.05, 0.05, 0.05, 0.05, 0.05];
  dripSrc.forEach(function (p, k) {
    var m = new THREE.SpriteMaterial({ map: T.glow, color: 0xa8cce6, transparent: true, opacity: 0.7, depthWrite: false, blending: THREE.AdditiveBlending });
    var s = new THREE.Sprite(m); s.position.set(p[0], p[1], p[2]); s.scale.set(0.06, 0.15, 1); world.add(s);
    U.drips.push({ spr: s, x: p[0], y: p[1], z: p[2], top: p[1], bot: dripBot[k], spd: 1.3 + k * 0.14, ph: k * 0.31, base: 0.7 });
  });

  // ---- one faint cold spill pool under each roof hole (the shafts already add glow; this beds it to the floor) ----
  [[3.4, 10.4, 5.2, 4.2, 0x9dc0ee, 0.05], [-6.1, -4.9, 4.0, 3.2, 0x9dc0ee, 0.045], [5.5, 2.4, 3.2, 2.8, 0x9dc0ee, 0.04]].forEach(function (p) {
    var m = addGlowPlane(p[0], p[1], p[2], p[3], p[4], p[5], 0.040);
    U.beams.push({ mat: m.material, base: p[5] });
  });

  if (SM_FX) {
    SM_FX.dust = U.dust; SM_FX.fog = null;
    if (U.tubeRow) SM_FX.flicker.push(U.tubeRow);
    var node = { rotation: { z: 0 } }, zz = 0;
    Object.defineProperty(node.rotation, 'z', { get: function () { return zz; }, set: function (v) { zz = v; if (U.tick) U.tick(); } });
    SM_FX.sway.push({ __ashworthRuin: true, node: node, base: 0, amp: 0, spd: 0, ph: 0 });
  }
  U.tick = tickRuin;
}

function rdn() { return typeof document !== 'undefined' && document.body && document.body.classList.contains('reduced-effects'); }

function freezeFx(state) {
  var i, f, b, p, u;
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
    for (i = 0; i < U.mist.length; i++) {
      p = U.mist[i]; p.spr.position.set(p.x0, p.y0, p.z0); p.spr.scale.set(p.hs, p.vs, 1); p.spr.material.opacity = p.base;
    }
    for (i = 0; i < U.drips.length; i++) { p = U.drips[i]; p.spr.position.set(p.x, p.top, p.z); p.spr.material.opacity = p.base; p.spr.visible = false; }
    for (i = 0; i < FIRES.length; i++) {
      f = FIRES[i]; f.mat.emissiveIntensity = f.baseI; f.spr.material.opacity = f.baseO; f.spr.scale.set(f.hs, f.vs, 1); f.halo.material.opacity = f.baseH;
    }
    if (U.stars) U.stars.material.opacity = 0.9;
    if (U.moon) U.moon.material.opacity = 1;
  } else {
    if (SM_FX) {
      SM_FX.dust = U.dust;
      if (U.tubeRow) { U.tubeRow.t = 0.35; SM_FX.flicker.push(U.tubeRow); }
    }
    for (i = 0; i < U.drips.length; i++) U.drips[i].spr.visible = true;
  }
  for (i = 0; i < U.puddles.length; i++) { p = U.puddles[i]; p.o.material.opacity = p.base; p.o.scale.set(1, 1, 1); }
}

function tickRuin() {
  var reduced = rdn();
  if (reduced !== U.frozen) { U.frozen = reduced; freezeFx(reduced); }
  if (reduced) return;
  U.t += 1 / 60; var t = U.t, i, f, k, b, p, u;
  // flickering cage lamps / oil lamps / lanterns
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
    p.spr.position.set(p.x0 + MS(t * p.spd + p.ph) * p.amp, p.y0 + MS(t * p.spd * 0.7 + p.ph * 1.3) * 0.2, p.z0 + MC(t * p.spd * 0.8 + p.ph) * p.amp * 0.6);
    p.spr.material.rotation = p.ph + MS(t * p.spd * 0.6 + p.rot) * 0.5;
  }
  // mist / smoke plumes
  for (i = 0; i < U.mist.length; i++) {
    p = U.mist[i];
    if (p.smoke) {
      u = (t * p.spd + p.ph) % 1;
      p.spr.position.set(p.x0 + MS(t * 0.4 + p.ph * 2.0) * p.amp, p.y0 + u * p.vs * 1.8, p.z0 + MC(t * 0.33 + p.ph) * p.amp * 0.6);
      p.spr.scale.set(p.hs * (0.7 + u * 0.85), p.vs * (0.7 + u * 1.0), 1);
      p.spr.material.opacity = p.base * MS(MN(1, u * 1.15) * MP);
    } else {
      p.spr.position.set(p.x0 + MS(t * p.spd + p.ph) * p.amp, p.y0 + MS(t * p.spd * 0.6 + p.ph) * p.rise, p.z0 + MC(t * p.spd * 0.8 + p.ph) * p.amp * 0.7);
      p.spr.material.opacity = p.base * (0.8 + 0.2 * MS(t * p.spd * 1.4 + p.ph));
    }
  }
  // drips
  for (i = 0; i < U.drips.length; i++) {
    p = U.drips[i]; u = (t * p.spd + p.ph) % 1;
    p.spr.position.set(p.x, p.top - (p.top - p.bot) * u * u, p.z);
    p.spr.material.opacity = p.base * (0.35 + 0.65 * u);
  }
  // moon shafts + spill pools breathe
  for (i = 0; i < U.beams.length; i++) U.beams[i].mat.opacity = U.beams[i].base * (0.86 + 0.22 * MS(t * 0.5 + i * 1.3));
  // open flame barrel
  for (i = 0; i < FIRES.length; i++) {
    f = FIRES[i];
    k = 0.5 + 0.5 * MS(t * f.spd + f.ph) * MS(t * 2.3 + f.ph * 0.6);
    f.spr.scale.set(f.hs * (0.82 + 0.26 * k), f.vs * (0.85 + 0.32 * k), 1);
    f.spr.material.opacity = f.baseO * (0.74 + 0.3 * k);
    f.mat.emissiveIntensity = f.baseI * (0.72 + 0.42 * k);
    f.halo.material.opacity = f.baseH * (0.7 + 0.5 * k);
  }
  // stars twinkle, moon disc breathes faintly
  if (U.stars) U.stars.material.opacity = 0.84 + 0.1 * MS(t * 0.7) * MS(t * 0.23 + 1.2);
  if (U.moon) U.moon.material.opacity = 0.94 + 0.06 * MS(t * 0.33);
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
  U.mist.length = 0; U.drips.length = 0; U.dust = null; U.dummyDust = null; U.tubeRow = null; U.props = []; U.propRoots = [];
  U.stars = null; U.moon = null; FIRES.length = 0;
  if (SM_FX) { SM_FX.sway.length = 0; SM_FX.flicker.length = 0; SM_FX.dust = null; SM_FX.fog = null; }
  OBS = MAP.obstacles || [];

  buildTextures();
  buildMaterials();
  buildInst();
  buildSky();
  buildGround();
  buildWalls();
  buildObstacleProps();
  buildClutter();
  buildLights();
  buildFx();

  X.box.flush(); X.boxW.flush(); X.boxR.flush(); X.boxD.flush(); X.boxS.flush(); X.boxC.flush(); X.boxM.flush();
  X.roof.flush(); X.cyl.flush(); X.cylD.flush(); X.cylS.flush(); X.cylW.flush(); X.led.flush();
  X.paper.flush(); X.moss.flush(); X.weed.flush(); if (X.wet) X.wet.flush();

  buildObstacleHits(ctx);

  // 3 Sculta GLB props (one per kind); other same-kind obstacles stay procedural
  U.props = GLB_PROPS.slice();
  buildProps();
}
  M["ashworth-ruin"] = { id: "ashworth-ruin", version: 1, data: DATA, build: buildMap };
})();
