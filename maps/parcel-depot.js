(function () {
  "use strict";
  var M = (window.__MAP_MODULES__ = window.__MAP_MODULES__ || {});
  var DATA = {
    "version": 1,
    "id": "parcel-depot",
    "name": "Ashworth Parcel Depot",
    "env": {
      "background": "#0a0f14",
      "fog": { "color": "#0d141c", "density": 0.016 },
      "ambient": { "color": "#2f3a43", "intensity": 0.66 },
      "hemi": { "sky": "#566b7c", "ground": "#17191b", "intensity": 0.56 }
    },
    "play": {
      "playerBounds": { "minX": -19, "maxX": 19, "minZ": -17, "maxZ": 17 },
      "enemyBounds": { "minX": -19, "maxX": 19, "minZ": -17, "maxZ": 17 },
      "playerSpawn": { "x": 0, "y": 0, "z": 14.8 },
      "floor": { "bands": [{ "to": 1000000000, "y": 0 }] },
      "spawnZones": [
        { "name": "nw-sorting-bay", "weight": 2, "rect": { "minX": -16.2, "maxX": -12.6, "minZ": -14.6, "maxZ": -12.8 } },
        { "name": "ne-loading-dock", "weight": 2, "rect": { "minX": 12.6, "maxX": 16.2, "minZ": -14.6, "maxZ": -12.8 } },
        { "name": "west-alley", "weight": 1, "rect": { "minX": -16.8, "maxX": -14.8, "minZ": -3.6, "maxZ": 3.6 } },
        { "name": "east-alley", "weight": 1, "rect": { "minX": 14.8, "maxX": 16.8, "minZ": -3.6, "maxZ": 3.6 } },
        { "name": "north-mid", "weight": 1, "rect": { "minX": -1.8, "maxX": 1.8, "minZ": -15.6, "maxZ": -14.0 } }
      ],
      "obstacles": [
        { "type": "box", "kind": "perimeter-wall", "minX": -19.0, "maxX": -3.2, "minZ": 16.6, "maxZ": 17.0, "y0": 0, "h": 2.8 },
        { "type": "box", "kind": "perimeter-wall", "minX": 3.2, "maxX": 19.0, "minZ": 16.6, "maxZ": 17.0, "y0": 0, "h": 2.8 },
        { "type": "box", "kind": "north-gate", "minX": -19.0, "maxX": -14.6, "minZ": -17.0, "maxZ": -16.6, "y0": 0, "h": 2.8 },
        { "type": "box", "kind": "north-gate", "minX": -11.8, "maxX": -6.2, "minZ": -17.0, "maxZ": -16.6, "y0": 0, "h": 2.8 },
        { "type": "box", "kind": "north-gate", "minX": 6.2, "maxX": 11.8, "minZ": -17.0, "maxZ": -16.6, "y0": 0, "h": 2.8 },
        { "type": "box", "kind": "north-gate", "minX": 14.6, "maxX": 19.0, "minZ": -17.0, "maxZ": -16.6, "y0": 0, "h": 2.8 },
        { "type": "box", "kind": "west-fence", "minX": -19.0, "maxX": -18.6, "minZ": -17.0, "maxZ": -3.4, "y0": 0, "h": 2.6 },
        { "type": "box", "kind": "west-fence", "minX": -19.0, "maxX": -18.6, "minZ": 3.4, "maxZ": 13.0, "y0": 0, "h": 2.6 },
        { "type": "box", "kind": "east-fence", "minX": 18.6, "maxX": 19.0, "minZ": -17.0, "maxZ": -3.4, "y0": 0, "h": 2.6 },
        { "type": "box", "kind": "east-fence", "minX": 18.6, "maxX": 19.0, "minZ": 3.4, "maxZ": 13.0, "y0": 0, "h": 2.6 },
        { "type": "box", "kind": "sort-shed", "minX": -16.2, "maxX": -15.2, "minZ": -10.6, "maxZ": -7.8, "y0": 0, "h": 2.6 },
        { "type": "box", "kind": "dock-shed", "minX": 15.2, "maxX": 16.2, "minZ": -10.6, "maxZ": -7.8, "y0": 0, "h": 2.6 },
        { "type": "box", "kind": "warehouse", "minX": -12.6, "maxX": -6.6, "minZ": -6.4, "maxZ": 3.8, "y0": 0, "h": 3.0 },
        { "type": "box", "kind": "warehouse", "minX": 6.6, "maxX": 12.6, "minZ": -6.4, "maxZ": 3.8, "y0": 0, "h": 3.0 },
        { "type": "box", "kind": "warehouse", "minX": -12.6, "maxX": -9.8, "minZ": 3.8, "maxZ": 6.6, "y0": 0, "h": 3.0 },
        { "type": "box", "kind": "warehouse", "minX": 9.8, "maxX": 12.6, "minZ": 3.8, "maxZ": 6.6, "y0": 0, "h": 3.0 },
        { "type": "box", "kind": "column", "minX": -9.8, "maxX": -9.0, "minZ": -6.0, "maxZ": -5.2, "y0": 0, "h": 3.6 },
        { "type": "box", "kind": "column", "minX": -4.2, "maxX": -3.4, "minZ": -6.0, "maxZ": -5.2, "y0": 0, "h": 3.6 },
        { "type": "box", "kind": "column", "minX": 3.4, "maxX": 4.2, "minZ": -6.0, "maxZ": -5.2, "y0": 0, "h": 3.6 },
        { "type": "box", "kind": "column", "minX": 9.0, "maxX": 9.8, "minZ": -6.0, "maxZ": -5.2, "y0": 0, "h": 3.6 },
        { "type": "box", "kind": "column", "minX": -9.8, "maxX": -9.0, "minZ": -0.6, "maxZ": 0.2, "y0": 0, "h": 3.6 },
        { "type": "box", "kind": "column", "minX": -4.2, "maxX": -3.4, "minZ": -0.6, "maxZ": 0.2, "y0": 0, "h": 3.6 },
        { "type": "box", "kind": "column", "minX": 3.4, "maxX": 4.2, "minZ": -0.6, "maxZ": 0.2, "y0": 0, "h": 3.6 },
        { "type": "box", "kind": "column", "minX": 9.0, "maxX": 9.8, "minZ": -0.6, "maxZ": 0.2, "y0": 0, "h": 3.6 },
        { "type": "box", "kind": "column", "minX": -0.4, "maxX": 0.4, "minZ": 4.6, "maxZ": 5.4, "y0": 0, "h": 3.6 },
        { "type": "box", "kind": "sort-table", "minX": -10.2, "maxX": -7.0, "minZ": -12.2, "maxZ": -11.0, "y0": 0, "h": 1.0 },
        { "type": "box", "kind": "dock-table", "minX": 7.0, "maxX": 10.2, "minZ": -12.2, "maxZ": -11.0, "y0": 0, "h": 1.0 },
        { "type": "box", "kind": "parcel-stack", "minX": -17.2, "maxX": -16.4, "minZ": -10.4, "maxZ": -8.0, "y0": 0, "h": 1.1 },
        { "type": "box", "kind": "parcel-stack", "minX": 16.4, "maxX": 17.2, "minZ": -10.4, "maxZ": -8.0, "y0": 0, "h": 1.1 },
        { "type": "box", "kind": "pallet-rack", "minX": -13.4, "maxX": -11.6, "minZ": -4.2, "maxZ": -0.6, "y0": 0, "h": 1.2 },
        { "type": "box", "kind": "pallet-rack", "minX": 11.6, "maxX": 13.4, "minZ": -4.2, "maxZ": -0.6, "y0": 0, "h": 1.2 },
        { "type": "box", "kind": "parcel-stack", "minX": -17.2, "maxX": -15.8, "minZ": -2.6, "maxZ": -1.6, "y0": 0, "h": 1.1 },
        { "type": "box", "kind": "parcel-stack", "minX": 15.8, "maxX": 17.2, "minZ": -2.6, "maxZ": -1.6, "y0": 0, "h": 1.1 },
        { "type": "box", "kind": "mail-sack", "minX": -13.6, "maxX": -12.6, "minZ": 0.6, "maxZ": 1.4, "y0": 0, "h": 0.9 },
        { "type": "box", "kind": "mail-sack", "minX": 12.6, "maxX": 13.6, "minZ": 0.6, "maxZ": 1.4, "y0": 0, "h": 0.9 },
        { "type": "box", "kind": "mail-sack", "minX": -8.2, "maxX": -7.0, "minZ": -4.8, "maxZ": -4.2, "y0": 0, "h": 0.9 },
        { "type": "box", "kind": "mail-sack", "minX": 7.0, "maxX": 8.2, "minZ": -4.8, "maxZ": -4.2, "y0": 0, "h": 0.9 },
        { "type": "box", "kind": "sign-frame", "minX": -2.4, "maxX": 2.4, "minZ": -13.6, "maxZ": -13.3, "y0": 0, "h": 2.6 },
        { "type": "box", "kind": "conveyor", "minX": -13.2, "maxX": -9.8, "minZ": 2.0, "maxZ": 2.9, "y0": 0, "h": 0.9 },
        { "type": "box", "kind": "conveyor", "minX": 9.8, "maxX": 13.2, "minZ": 2.0, "maxZ": 2.9, "y0": 0, "h": 0.9 },
        { "type": "box", "kind": "conveyor", "minX": -7.6, "maxX": 7.6, "minZ": 9.8, "maxZ": 10.7, "y0": 0, "h": 0.9 },
        { "type": "box", "kind": "hazard-cone", "minX": -12.0, "maxX": -11.7, "minZ": 15.2, "maxZ": 15.5, "y0": 0, "h": 0.55 },
        { "type": "box", "kind": "hazard-cone", "minX": 11.7, "maxX": 12.0, "minZ": 15.2, "maxZ": 15.5, "y0": 0, "h": 0.55 }
      ]
    },
    "visual": { "tone": "cold depot night", "accent": "amber parcel markers" }
  };
  function buildParcelDepot(ctx) {
    var THREE = ctx.THREE, MAP = ctx.MAP, world = ctx.world, fixtures = ctx.fixtures,
        addHit = ctx.addHit, addNormal = ctx.addNormal, chamferBox = ctx.chamferBox, mkTex = ctx.mkTex, cvs = ctx.cvs, TAU = ctx.TAU, rand = ctx.rand;
    var B = MAP.enemyBounds || MAP.playerBounds, cx = 0, cz = 0, W = B.maxX - B.minX, D = B.maxZ - B.minZ;
    var bgTex = cvs(512, 512);
    (function (c2) {
      var x = c2.getContext("2d");
      x.fillStyle = "#303a44"; x.fillRect(0, 0, 512, 512);
      for (var i = 0; i < 180; i++) { x.globalAlpha = rand(0.03, 0.14); x.fillStyle = i % 3 ? "#232b33" : "#4a5866"; x.beginPath(); x.arc(rand(0, 512), rand(0, 512), rand(6, 42), 0, TAU); x.fill(); }
      x.globalAlpha = 0.18; x.strokeStyle = "#151a20"; for (i = 0; i < 24; i++) { x.beginPath(); var px = rand(0, 512); x.moveTo(px, 0); x.lineTo(px + rand(-80, 80), 512); x.stroke(); }
      x.globalAlpha = 1;
    })(bgTex);
    var floorMat = addNormal(new THREE.MeshStandardMaterial({ map: mkTex(bgTex, W / 4, D / 4), color: 0x8c939c, roughness: 0.94, metalness: 0.03 }), 0.55);
    var floor = new THREE.Mesh(new THREE.PlaneGeometry(W + 12, D + 12), floorMat);
    floor.rotation.x = -Math.PI / 2; floor.position.y = -0.02; world.add(floor);
    var steelMat = new THREE.MeshStandardMaterial({ color: 0x5f6b76, roughness: 0.56, metalness: 0.28 });
    var rustMat = new THREE.MeshStandardMaterial({ color: 0x7d4a2d, roughness: 0.78, metalness: 0.18 });
    var amberMat = new THREE.MeshStandardMaterial({ color: 0xd28a23, roughness: 0.58, metalness: 0.16, emissive: 0x351d05, emissiveIntensity: 0.25 });
    var paperMat = new THREE.MeshStandardMaterial({ color: 0x8d7b5f, roughness: 0.92, metalness: 0.02 });
    var tableMat = new THREE.MeshStandardMaterial({ color: 0x566371, roughness: 0.68, metalness: 0.22 });
    var beltMat = new THREE.MeshStandardMaterial({ color: 0x272c31, roughness: 0.92, metalness: 0.08 });
    var glassMat = new THREE.MeshStandardMaterial({ color: 0x16242c, roughness: 0.32, metalness: 0.18, emissive: 0x142430, emissiveIntensity: 0.38 });
    var lightMat = new THREE.MeshBasicMaterial({ color: 0xffcf86 });
    function box(cxo, czo, w, h, d, mat, y0) {
      var m = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), mat);
      m.position.set(cxo, (y0 || 0) + h / 2, czo); world.add(m); return m;
    }
    function roof(cxo, czo, w, d, mat) {
      var m = new THREE.Mesh(new THREE.BoxGeometry(w, 0.18, d), mat || steelMat);
      m.position.set(cxo, 3.55, czo); world.add(m); return m;
    }
    function light(cxo, y, czo, c, i, dd) {
      fixtures.push({ p: new THREE.Vector3(cxo, y, czo), c: c, i: i, d: dd });
      var hood = new THREE.Mesh(new THREE.BoxGeometry(0.55, 0.14, 0.28), steelMat);
      hood.position.set(cxo, y + 0.25, czo); world.add(hood);
      var lens = new THREE.Mesh(new THREE.BoxGeometry(0.42, 0.05, 0.18), lightMat);
      lens.position.set(cxo, y, czo); world.add(lens);
    }
    var O = MAP.obstacles || [], i, o, ox, oz, w, d;
    for (i = 0; i < O.length; i++) {
      o = O[i]; ox = (o.minX + o.maxX) / 2; oz = (o.minZ + o.maxZ) / 2; w = o.maxX - o.minX; d = o.maxZ - o.minZ;
      if (o.kind === "perimeter-wall") box(ox, oz, w, o.h, d, steelMat, 0);
      else if (o.kind === "north-gate") {
        box(ox, oz, w, 0.5, d, steelMat, 0);
        for (var pg = 0; pg < Math.max(2, w / 1.6); pg++) {
          var gx = o.minX + (pg + 0.5) * (w / Math.max(2, w / 1.6));
          box(gx, oz, 0.16, 2.0, 0.18, rustMat, 0.5);
        }
        box(ox, oz, w, 0.16, 0.3, amberMat, 2.4);
      }
      else if (o.kind === "west-fence" || o.kind === "east-fence") {
        for (var fp = 0; fp < Math.max(3, d / 2.2); fp++) {
          var fz = o.minZ + (fp + 0.5) * (d / Math.max(3, d / 2.2));
          box(ox, fz, 0.24, o.h, 0.12, steelMat, 0);
        }
        box(ox, oz, w * 0.9, 0.18, 0.18, rustMat, 1.2);
      }
      else if (o.kind === "sort-shed" || o.kind === "dock-shed") {
        box(ox, oz, w, o.h, d, addNormal(new THREE.MeshStandardMaterial({ color: 0x6d7884, roughness: 0.82, metalness: 0.06 }), 0.22), 0);
        roof(ox, oz, w + 0.5, d + 0.5, amberMat);
        if (o.kind === "dock-shed") light(ox, 2.4, oz + 0.8, 0xffcf86, 18, 12);
      }
      else if (o.kind === "warehouse") {
        box(ox, oz, w, o.h, d, addNormal(new THREE.MeshStandardMaterial({ color: 0x4c5662, roughness: 0.86, metalness: 0.08 }), 0.28), 0);
        roof(ox, oz, w + 0.35, d + 0.35, steelMat);
        var winW = w > d ? w * 0.55 : d * 0.55;
        var p1 = new THREE.Mesh(new THREE.PlaneGeometry(winW, 1.15), glassMat);
        p1.position.set(ox + (w > d ? -w * 0.2 : -w * 0.18), 2.05, oz + (w > d ? d * 0.18 : 0.16)); if (w > d) p1.rotation.y = 0; else p1.rotation.y = Math.PI / 2; world.add(p1);
        var p2 = p1.clone(); p2.position.z = oz - (w > d ? d * 0.18 : -0.16); p2.rotation.y = p1.rotation.y + Math.PI; world.add(p2);
      }
      else if (o.kind === "column") box(ox, oz, w, o.h, d, steelMat, 0);
      else if (o.kind === "sign-frame") {
        box(o.minX + 0.12, oz, 0.18, o.h, d, steelMat, 0);
        box(o.maxX - 0.12, oz, 0.18, o.h, d, steelMat, 0);
        var panel = new THREE.Mesh(new THREE.BoxGeometry(w - 0.28, 0.9, 0.08), amberMat);
        panel.position.set(ox, 1.75, oz + 0.06); world.add(panel);
      }
      else if (o.kind === "conveyor") {
        box(ox, oz, w, 0.24, d, steelMat, 0.66);
        box(ox, oz, w, 0.1, d, beltMat, 0.52);
        box(o.minX + 0.12, oz, 0.2, o.h, d, rustMat, 0);
        box(o.maxX - 0.12, oz, 0.2, o.h, d, rustMat, 0);
        for (var cr = 0; cr < Math.max(2, w / 2.4); cr++) {
          var rx = o.minX + 0.45 + cr * ((w - 0.9) / Math.max(2, w / 2.4));
          var rr = new THREE.Mesh(new THREE.CylinderGeometry(0.11, 0.11, d * 0.82, 10), rustMat);
          rr.rotation.x = Math.PI / 2; rr.position.set(rx, 0.34, oz); world.add(rr);
        }
      }
      else if (o.kind === "sort-table" || o.kind === "dock-table") {
        box(ox, oz, w, 0.09, d, tableMat, 0.84);
        box(o.minX + 0.1, oz, 0.09, 0.84, 0.09, steelMat, 0);
        box(o.maxX - 0.1, oz, 0.09, 0.84, 0.09, steelMat, 0);
        for (var tb = 0; tb < 3; tb++) box(o.minX + 0.35 + tb * 0.62, oz + (tb % 2 ? 0.12 : -0.12), 0.42, 0.3, 0.3, paperMat, 0.93);
      }
      else if (o.kind === "parcel-stack") {
        for (var ps = 0; ps < 3; ps++) {
          var py = 0.02 + ps * 0.34;
          box(ox + (ps % 2 ? 0.12 : -0.12), oz + (ps === 1 ? 0.16 : -0.1), w * (0.62 + 0.08 * (ps % 2)), 0.3, d * 0.7, ps === 1 ? amberMat : paperMat, py);
        }
      }
      else if (o.kind === "pallet-rack") {
        box(ox, oz, w, 0.16, d, paperMat, 0.02);
        for (var pk = 0; pk < 2; pk++) box(ox + (pk ? 0.22 : -0.22), oz, w * 0.42, 0.52, d * 0.78, paperMat, 0.18);
        box(o.minX + 0.08, oz, 0.08, 1.2, d, steelMat, 0);
        box(o.maxX - 0.08, oz, 0.08, 1.2, d, steelMat, 0);
      }
      else if (o.kind === "mail-sack") {
        box(ox, oz, w * 0.82, o.h, d * 0.82, addNormal(new THREE.MeshStandardMaterial({ color: 0x6d4f35, roughness: 0.94, metalness: 0.02 }), 0.08), 0);
        var tie = new THREE.Mesh(new THREE.TorusGeometry(Math.min(w, d) * 0.32, 0.05, 6, 12), amberMat);
        tie.rotation.x = Math.PI / 2; tie.position.set(ox, o.h - 0.06, oz); world.add(tie);
      }
      else if (o.kind === "hazard-cone") {
        var cone = new THREE.Mesh(new THREE.ConeGeometry(0.16, 0.55, 10), amberMat);
        cone.position.set(ox, 0.275, oz); world.add(cone);
        box(ox, oz, 0.28, 0.04, 0.28, rustMat, 0);
      }
    }
    [
      [0, 3.6, 9.2, 0xbfd8ff, 28, 20], [-9.5, 3.2, -3.2, 0xffcf86, 16, 12], [9.5, 3.2, -3.2, 0xffcf86, 16, 12],
      [-14.2, 2.8, -13.7, 0xffcf86, 14, 10], [14.2, 2.8, -13.7, 0xffcf86, 14, 10], [0, 2.8, -13.45, 0xffcf86, 12, 9],
      [-16.2, 2.4, 0, 0xffcf86, 10, 8], [16.2, 2.4, 0, 0xffcf86, 10, 8]
    ].forEach(function (a) { light(a[0], a[1], a[2], a[3], a[4], a[5]); });
    var hits = [], i2, oo, h, y0, hm = new THREE.MeshBasicMaterial({ visible: false });
    for (i2 = 0; i2 < O.length; i2++) {
      oo = O[i2]; h = oo.h === undefined ? 2.6 : oo.h; y0 = oo.y0 || 0; if (h < 0.9) continue;
      var hm2 = new THREE.Mesh(new THREE.BoxGeometry(oo.maxX - oo.minX, h, oo.maxZ - oo.minZ), hm);
      hm2.position.set((oo.minX + oo.maxX) / 2, y0 + h / 2, (oo.minZ + oo.maxZ) / 2);
      hm2.userData.hitKind = oo.kind || ""; world.add(hm2); addHit(hm2); hits.push(hm2);
    }
  }
  M["parcel-depot"] = { id: "parcel-depot", version: 1, data: DATA, build: buildParcelDepot };
})();
