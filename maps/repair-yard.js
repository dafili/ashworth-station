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

  // Stage 1: the build currently creates invisible hit meshes only; visual work is Stage 2.
  function buildObstacleHits(ctx) {
    var T = ctx.THREE, O = ctx.MAP.obstacles || [], i, o, h, y0, m;
    var hitMat = new T.MeshBasicMaterial({ visible: false });
    for (i = 0; i < O.length; i++) {
      o = O[i]; h = o.h === undefined ? 2.6 : o.h; y0 = o.y0 || 0;
      if (h < 0.9) continue;
      if (o.type === "circle") {
        m = new T.Mesh(new T.CylinderGeometry(o.r, o.r, h, 14), hitMat);
        m.position.set(o.x, y0 + h / 2, o.z);
      } else {
        m = new T.Mesh(new T.BoxGeometry(o.maxX - o.minX, h, o.maxZ - o.minZ), hitMat);
        m.position.set((o.minX + o.maxX) / 2, y0 + h / 2, (o.minZ + o.maxZ) / 2);
      }
      m.userData.hitKind = o.kind || "";
      ctx.world.add(m);
      ctx.addHit(m);
    }
  }

  function buildMap(ctx) {
    buildObstacleHits(ctx);
  }

  M["repair-yard"] = { id: "repair-yard", version: 1, data: DATA, build: buildMap };
})();
