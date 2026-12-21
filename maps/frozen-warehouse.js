/* maps/frozen-warehouse.js — 冰封物流仓库（Frozen Warehouse）
   经典脚本：加载后注册到 window.__MAP_MODULES__['frozen-warehouse']。
   data 喂 mapkit.makeMap（碰撞/刷怪/天光唯一口径）；build(ctx) 只画外观：
   每个 MAP.obstacles 按 o.kind 出对应外形，碰撞永远走 MAP.obstacles。 */
(function () {
  "use strict";
  var M = (window.__MAP_MODULES__ = window.__MAP_MODULES__ || {});
  M["frozen-warehouse"] = {
    id: "frozen-warehouse",
    version: 1,
    data: {"version":1,"id":"frozen-warehouse","name":"Frozen Warehouse","env":{"background":"#0a1219","fog":{"color":"#0c161e","density":0.012},"ambient":{"color":"#55728a","intensity":0.95},"hemi":{"sky":"#9cc6e6","ground":"#26384a","intensity":1.05}},"play":{"playerBounds":{"minX":-21,"maxX":21,"minZ":-18,"maxZ":18},"enemyBounds":{"minX":-21,"maxX":21,"minZ":-18,"maxZ":18},"playerSpawn":{"x":0,"y":0,"z":15.5},"floor":{"bands":[{"to":1000000000,"y":0}]},"obstacles":[{"type":"box","kind":"rack","minX":-17,"maxX":-12.5,"minZ":-11.2,"maxZ":-8.8},{"type":"box","kind":"rack","minX":-11,"maxX":-6.5,"minZ":-11.2,"maxZ":-8.8},{"type":"box","kind":"rack","minX":6.5,"maxX":11,"minZ":-11.2,"maxZ":-8.8},{"type":"box","kind":"rack","minX":12.5,"maxX":17,"minZ":-11.2,"maxZ":-8.8},{"type":"box","kind":"rack","minX":-17,"maxX":-12.5,"minZ":3.4,"maxZ":5.8},{"type":"box","kind":"rack","minX":12.5,"maxX":17,"minZ":3.4,"maxZ":5.8},{"type":"box","kind":"pallet","minX":-5,"maxX":-3,"minZ":-5.2,"maxZ":-3.4},{"type":"box","kind":"pallet","minX":2.6,"maxX":4.6,"minZ":-5.2,"maxZ":-3.4},{"type":"box","kind":"pallet","minX":-5.2,"maxX":-3.4,"minZ":7.2,"maxZ":9},{"type":"box","kind":"pallet","minX":3.4,"maxX":5.2,"minZ":7.4,"maxZ":9.2},{"type":"box","kind":"freezer","minX":-16.5,"maxX":-12,"minZ":-3.2,"maxZ":-1.4},{"type":"box","kind":"freezer","minX":12,"maxX":16.5,"minZ":-3.2,"maxZ":-1.4},{"type":"box","kind":"forklift","minX":-1.1,"maxX":1.1,"minZ":-14.6,"maxZ":-12.6},{"type":"circle","kind":"barrel","x":-8.6,"z":10.6,"r":0.52},{"type":"circle","kind":"barrel","x":8.6,"z":10.6,"r":0.52},{"type":"circle","kind":"barrel","x":-8.2,"z":-12.6,"r":0.52},{"type":"circle","kind":"barrel","x":8.2,"z":-12.6,"r":0.52},{"type":"circle","kind":"drum","x":18.4,"z":11.2,"r":0.78},{"type":"circle","kind":"drum","x":-18.4,"z":-11.2,"r":0.78},{"type":"circle","kind":"post","x":-11.5,"z":12.6,"r":0.3},{"type":"circle","kind":"post","x":11.5,"z":12.6,"r":0.3}],"spawnZones":[{"name":"north","rect":{"minX":-20,"maxX":20,"minZ":-17.6,"maxZ":-15.2},"weight":3},{"name":"west","rect":{"minX":-20.8,"maxX":-19.8,"minZ":-12.0,"maxZ":12.0},"weight":2},{"name":"east","rect":{"minX":19.8,"maxX":20.8,"minZ":-12.0,"maxZ":12.0},"weight":2}]},"visual":{"wallH":7.6}},
    build: function (ctx) {
      var THREE = ctx.THREE, MAP = ctx.MAP, MAT = ctx.MAT, world = ctx.world, fixtures = ctx.fixtures,
          addHit = ctx.addHit, addNormal = ctx.addNormal, chamferBox = ctx.chamferBox, mkTex = ctx.mkTex, cvs = ctx.cvs, TAU = ctx.TAU;
      var B = MAP.enemyBounds, cx = (B.minX + B.maxX) / 2, cz = (B.minZ + B.maxZ) / 2;
      var W = B.maxX - B.minX, D = B.maxZ - B.minZ;
      var VH = (MAP.visual && MAP.visual.wallH) || 7.6;

      /* ---------- 共享材质 ---------- */
      var steelMat = addNormal(new THREE.MeshStandardMaterial({ color: 0x4a5560, roughness: 0.55, metalness: 0.62 }), 0.45);
      var postMat = new THREE.MeshStandardMaterial({ color: 0x1d242b, roughness: 0.6, metalness: 0.55 });
      var beamMat = new THREE.MeshStandardMaterial({ color: 0xc26a1e, roughness: 0.62, metalness: 0.3 });
      var woodTex = mkTex(ctx.texCrateWood(), 1, 1);
      var woodMat = addNormal(new THREE.MeshStandardMaterial({ map: woodTex, color: 0xb49b7a, roughness: 0.88, metalness: 0.02 }), 0.45);
      var cardTex = mkTex(ctx.texContainerPanel(), 1, 1);
      var cartonMat = addNormal(new THREE.MeshStandardMaterial({ map: cardTex, color: 0x9a8f7c, roughness: 0.9, metalness: 0.02 }), 0.35);
      var frostTex = mkTex(ctx.texFrostPane(), 1.6, 1.4);
      var frostMat = new THREE.MeshStandardMaterial({ map: frostTex, color: 0xbfe2f4, roughness: 0.22, metalness: 0.1, transparent: true, opacity: 0.72, depthWrite: false });
      var driftMat = new THREE.MeshStandardMaterial({ color: 0xdfeaf2, roughness: 0.95, metalness: 0.0 });
      var barrelTex = mkTex(ctx.texBarrelDrum(), 1, 1);
      var barrelMat = addNormal(new THREE.MeshStandardMaterial({ map: barrelTex, color: 0x4a7488, roughness: 0.5, metalness: 0.55 }), 0.3);
      var drumMat = addNormal(new THREE.MeshStandardMaterial({ map: barrelTex, color: 0x7a2f2a, roughness: 0.52, metalness: 0.55 }), 0.3);
      var rubberMat = new THREE.MeshStandardMaterial({ color: 0x14181c, roughness: 0.95 });
      var rimMat = new THREE.MeshStandardMaterial({ color: 0x2a3138, roughness: 0.5, metalness: 0.6 });
      var lensMat = new THREE.MeshStandardMaterial({ color: 0xd8f0ff, emissive: 0x9fd8ff, emissiveIntensity: 0.9, roughness: 0.3 });
      var iceMat = new THREE.MeshStandardMaterial({ color: 0x86bcdc, roughness: 0.15, metalness: 0.3, transparent: true, opacity: 0.9 });
      var paintW = new THREE.MeshStandardMaterial({ color: 0xcfd8de, roughness: 0.85 });
      var paintY = new THREE.MeshStandardMaterial({ color: 0xd2a53a, roughness: 0.82 });
      var signMat = new THREE.MeshStandardMaterial({ map: mkTex(ctx.texWetFloorSign(), 1, 1), roughness: 0.7 });
      /* 径向渐变贴图：灯晕 / 地面光斑 / 冰面片（中心亮边透明） */
      function fwRadialTex(stops) {
        var cc = cvs(128, 128), g2 = cc.getContext('2d');
        var gr = g2.createRadialGradient(64, 64, 2, 64, 64, 62);
        for (var si = 0; si < stops.length; si++) gr.addColorStop(stops[si][0], stops[si][1]);
        g2.fillStyle = gr; g2.fillRect(0, 0, 128, 128);
        return cc;
      }
      var glowTex = mkTex(fwRadialTex([[0, 'rgba(255,255,255,0.95)'], [0.35, 'rgba(255,255,255,0.32)'], [1, 'rgba(255,255,255,0)']]), 1, 1);
      var iceGradTex = mkTex(fwRadialTex([[0, 'rgba(226,244,255,0.88)'], [0.5, 'rgba(176,216,240,0.5)'], [1, 'rgba(150,200,230,0)']]), 1, 1);

      /* ---------- 地面：结冰水泥 + 冰面反光片 + 标线 + 四角雪堆 ---------- */
      var asp = mkTex(ctx.texAsphaltYard(), W / 8, D / 8);
      var floorMat = addNormal(new THREE.MeshStandardMaterial({ map: asp, color: 0x9fb0bc, roughness: 0.72, metalness: 0.12 }), 0.55);
      var floor = new THREE.Mesh(new THREE.PlaneGeometry(W + 8, D + 8), floorMat);
      floor.rotation.x = -Math.PI / 2; floor.position.set(cx, -0.01, cz);
      world.add(addHit(floor));

      var seed = 1337;
      function rr(a, b) { seed = (seed * 16807) % 2147483647; return a + (b - a) * (seed / 2147483647); }
      var iceSheetMat = new THREE.MeshStandardMaterial({ map: iceGradTex, color: 0xcfeaf8, roughness: 0.06, metalness: 0.35, transparent: true, opacity: 0.95, depthWrite: false });
      for (var pi = 0; pi < 10; pi++) {
        var px = rr(B.minX + 3, B.maxX - 3), pz = rr(B.minZ + 3, B.maxZ - 3);
        var sm = new THREE.Mesh(new THREE.CircleGeometry(rr(1.4, 3.0), 22), iceSheetMat);
        sm.rotation.x = -Math.PI / 2; sm.scale.z = rr(0.5, 0.85);
        sm.position.set(px, 0.012, pz); world.add(sm);
      }
      function stencil(x, z, w, d, mat) {
        var m = new THREE.Mesh(new THREE.BoxGeometry(w, 0.015, d), mat);
        m.position.set(x, 0.012, z); world.add(m);
      }
      /* 十字主通道黄线 + 货位白线 */
      stencil(cx, -0.6, W - 2, 0.16, paintY);
      stencil(0, 0, 0.16, D - 2, paintY);
      for (var st = -16; st <= 16; st += 4) { stencil(st, -1.5, 0.12, 0.7, paintW); stencil(st, 0.3, 0.12, 0.7, paintW); }
      for (var st2 = -14; st2 <= 14; st2 += 4) { stencil(0.3, st2, 0.7, 0.12, paintW); stencil(-1.5, st2, 0.7, 0.12, paintW); }
      /* 四角雪堆 + 沿墙雪堆（低矮装饰，不挡人） */
      [[B.minX + 1.6, B.minZ + 1.6, 1.9], [B.maxX - 1.6, B.minZ + 1.6, 1.7], [B.maxX - 1.6, B.maxZ - 1.6, 2.0], [B.minX + 1.6, B.maxZ - 1.6, 1.8],
       [B.minX + 1.1, -2.0, 1.3], [B.maxX - 1.1, 2.5, 1.4], [-10.5, B.minZ + 1.2, 1.2], [10.5, B.minZ + 1.2, 1.3],
       [-5.5, B.maxZ - 1.2, 1.3], [6.0, B.maxZ - 1.2, 1.2]].forEach(function (a) {
        var dm = new THREE.Mesh(new THREE.SphereGeometry(a[2], 14, 10, 0, TAU, 0, Math.PI / 2), driftMat);
        dm.scale.set(1, 0.2, 0.8); dm.position.set(a[0], 0.0, a[1]); world.add(dm);
      });

      /* ---------- 外墙：波纹钢 + 墙底霜带 + 顶檩 + 贴墙高位结霜窗 + 贴墙立柱 ---------- */
      var wallTex = mkTex(ctx.texRibWall(), 1, 1);
      [{ x: cx, z: B.minZ - 0.3, w: W + 0.6, d: 0.6 }, { x: cx, z: B.maxZ + 0.3, w: W + 0.6, d: 0.6 },
       { x: B.minX - 0.3, z: cz, w: 0.6, d: D + 0.6 }, { x: B.maxX + 0.3, z: cz, w: 0.6, d: D + 0.6 }].forEach(function (wl) {
        var along = wl.w >= wl.d;
        var wt = wallTex.clone(); wt.needsUpdate = true;
        wt.repeat.set(Math.max(1, (along ? wl.w : wl.d) / 4), VH / 4);
        var wm = addNormal(new THREE.MeshStandardMaterial({ map: wt, color: 0x5d6d7a, roughness: 0.72, metalness: 0.35 }), 0.45);
        var mesh = new THREE.Mesh(new THREE.BoxGeometry(wl.w, VH, wl.d), wm);
        mesh.position.set(wl.x, VH / 2, wl.z); world.add(addHit(mesh));
        var band = new THREE.Mesh(new THREE.BoxGeometry(wl.w + (along ? 0 : 0.08), 0.55, wl.d + (along ? 0.08 : 0)), driftMat);
        band.position.set(wl.x, 0.275, wl.z); world.add(band);
        var truss = new THREE.Mesh(new THREE.BoxGeometry(wl.w + (along ? 0 : 0.1), 0.22, wl.d + (along ? 0.1 : 0)), postMat);
        truss.position.set(wl.x, VH - 0.11, wl.z); world.add(truss);
        var pane = new THREE.Mesh(new THREE.BoxGeometry(along ? wl.w * 0.78 : 0.06, 1.25, along ? 0.06 : wl.d * 0.78), frostMat);
        pane.position.set(wl.x, 5.1, wl.z); world.add(pane);
      });
      [[B.minX, B.minZ], [B.maxX, B.minZ], [B.minX, B.maxZ], [B.maxX, B.maxZ]].forEach(function (c) {
        var col = new THREE.Mesh(new THREE.BoxGeometry(0.55, VH + 0.2, 0.55), steelMat);
        col.position.set(c[0], (VH + 0.2) / 2, c[1]); world.add(col);
      });
      [B.minX + 7, cx, B.maxX - 7].forEach(function (wx) {
        [B.minZ + 0.35, B.maxZ - 0.35].forEach(function (wz) {
          var p = new THREE.Mesh(new THREE.BoxGeometry(0.3, VH, 0.3), postMat);
          p.position.set(wx, VH / 2, wz); world.add(p);
        });
      });

      /* ---------- 顶棚：波纹钢板 + 檩条，封住顶部黑天 ---------- */
      var ceilTex = mkTex(ctx.texCeilPanel(), W / 4, D / 4);
      var ceilMat = new THREE.MeshStandardMaterial({ map: ceilTex, color: 0x7d8b96, emissive: 0x1c2830, roughness: 0.88, metalness: 0.25, side: THREE.DoubleSide });
      var ceil = new THREE.Mesh(new THREE.PlaneGeometry(W + 0.4, D + 0.4), ceilMat);
      ceil.rotation.x = Math.PI / 2; ceil.position.set(cx, VH, cz); world.add(ceil);
      for (var pz3 = B.minZ + 4.5; pz3 < B.maxZ; pz3 += 9) {
        var purlin = new THREE.Mesh(new THREE.BoxGeometry(W, 0.18, 0.22), postMat);
        purlin.position.set(cx, VH - 0.12, pz3); world.add(purlin);
      }

      /* ---------- 顶部灯光桁架：冷白灯喂灯池 + 灯晕 + 地面光斑 ---------- */
      var haloMat = new THREE.MeshBasicMaterial({ map: glowTex, color: 0xbfe4ff, transparent: true, opacity: 0.34, blending: THREE.AdditiveBlending, depthWrite: false, fog: false });
      var poolMat = new THREE.MeshBasicMaterial({ map: glowTex, color: 0x9fd4ff, transparent: true, opacity: 0.14, blending: THREE.AdditiveBlending, depthWrite: false });
      for (var tx = -16; tx <= 16; tx += 8) {
        var beam = new THREE.Mesh(new THREE.BoxGeometry(0.24, 0.3, D - 1), beamMat);
        beam.position.set(tx, VH - 0.55, cz); world.add(beam);
        for (var tz = -12; tz <= 12; tz += 8) {
          var lh = new THREE.Mesh(new THREE.BoxGeometry(1.4, 0.14, 0.4), lensMat);
          lh.position.set(tx, VH - 0.8, tz); world.add(lh);
          var hal = new THREE.Mesh(new THREE.PlaneGeometry(2.6, 1.5), haloMat);
          hal.rotation.x = Math.PI / 2; hal.position.set(tx, VH - 0.9, tz); world.add(hal);
          var fpool = new THREE.Mesh(new THREE.PlaneGeometry(5.0, 3.6), poolMat);
          fpool.rotation.x = -Math.PI / 2; fpool.position.set(tx, 0.02, tz); world.add(fpool);
          fixtures.push({ p: new THREE.Vector3(tx, VH - 0.95, tz), c: 0xbfe4ff, i: 30, d: 22 });
        }
      }

      /* ---------- 逐障碍按 kind 出外形（碰撞只在 MAP.obstacles） ---------- */
      var O = MAP.obstacles || [];
      for (var i = 0; i < O.length; i++) {
        var o = O[i], kind = o.kind || '';
        if (o.type === 'box') {
          var w = o.maxX - o.minX, d = o.maxZ - o.minZ, ox = (o.minX + o.maxX) / 2, oz = (o.minZ + o.maxZ) / 2;
          if (kind === 'rack') {
            /* 重型托盘货架：立柱 + 橙色横梁 + 层板 + 两侧货物，整体被碰撞盒包住 */
            var RH = 3.4, levels = [0.25, 1.05, 1.85, 2.65];
            var longX = w >= d, span = longX ? w : d;
            var bays = Math.max(1, Math.round(span / 2.0));
            var postGeo = new THREE.BoxGeometry(0.08, RH, 0.08);
            for (var b = 0; b <= bays; b++) {
              var f = b / bays - 0.5;
              for (var ei = 0; ei < 2; ei++) for (var ej = 0; ej < 2; ej++) {
                var p = new THREE.Mesh(postGeo, steelMat);
                var px2 = longX ? ox + f * (w - 0.08) : (ei ? o.maxX - 0.04 : o.minX + 0.04);
                var pz2 = longX ? (ej ? o.maxZ - 0.04 : o.minZ + 0.04) : oz + f * (d - 0.08);
                p.position.set(px2, RH / 2, pz2); world.add(p);
              }
            }
            for (var li = 0; li < levels.length; li++) {
              var ly = levels[li];
              for (var sj = 0; sj < 2; sj++) {
                var bm = new THREE.Mesh(new THREE.BoxGeometry(longX ? w : 0.08, 0.12, longX ? 0.08 : d), beamMat);
                bm.position.set(longX ? ox : (sj ? o.maxX - 0.04 : o.minX + 0.04), ly, longX ? (sj ? o.maxZ - 0.04 : o.minZ + 0.04) : oz);
                world.add(bm);
              }
              var deck = new THREE.Mesh(new THREE.BoxGeometry(w * 0.96, 0.06, d * 0.96), woodMat);
              deck.position.set(ox, ly + 0.08, oz); world.add(deck);
              /* 货物箱：在层板上、碰撞盒内 */
              var n = Math.max(2, Math.round(span / 0.95));
              for (var k = 0; k < n; k++) {
                var fk = (k + 0.5) / n - 0.5;
                var bh = 0.42 + ((k * 7 + li * 3) % 4) * 0.06;
                var bw = longX ? (w / n) * 0.8 : w * 0.72;
                var bd = longX ? d * 0.72 : (d / n) * 0.8;
                var bx = new THREE.Mesh(new THREE.BoxGeometry(bw, bh, bd), (k + li) % 3 === 0 ? cartonMat : woodMat);
                bx.position.set(longX ? ox + fk * w : ox + ((k % 2) ? 0.12 : -0.12), ly + 0.11 + bh / 2, longX ? oz + ((k % 2) ? 0.12 : -0.12) : oz + fk * d);
                world.add(bx);
              }
            }
            /* 半透明整体壳：与碰撞盒同形，看得见的框就是碰得到的框 */
            var shell = new THREE.Mesh(new THREE.BoxGeometry(w, RH, d), new THREE.MeshStandardMaterial({ color: 0x2b3640, roughness: 0.8, metalness: 0.4, transparent: true, opacity: 0.16, depthWrite: false }));
            shell.position.set(ox, RH / 2, oz); world.add(shell); addHit(shell);
          } else if (kind === 'pallet') {
            /* 托盘货垛：木托盘 + 纸箱/木箱堆 + 缠膜 */
            var base = new THREE.Mesh(new THREE.BoxGeometry(w, 0.14, d), woodMat);
            base.position.set(ox, 0.07, oz); world.add(base);
            var cols = Math.max(1, Math.round(w / 0.9)), rows = Math.max(1, Math.round(d / 0.9));
            var maxH = 0;
            for (var a = 0; a < cols; a++) for (var b2 = 0; b2 < rows; b2++) {
              var bw2 = w / cols - 0.06, bd2 = d / rows - 0.06;
              var hh = 0.9 + ((a * 5 + b2 * 3) % 3) * 0.16;
              if (hh > maxH) maxH = hh;
              var bx2 = new THREE.Mesh(new THREE.BoxGeometry(bw2, hh, bd2), (a + b2) % 2 ? cartonMat : woodMat);
              bx2.position.set(o.minX + (a + 0.5) * w / cols, 0.14 + hh / 2, o.minZ + (b2 + 0.5) * d / rows);
              world.add(addHit(bx2));
            }
            var wrap = new THREE.Mesh(new THREE.BoxGeometry(w * 0.98, maxH, d * 0.98), new THREE.MeshStandardMaterial({ color: 0xdbe8f0, roughness: 0.25, metalness: 0.1, transparent: true, opacity: 0.22, depthWrite: false }));
            wrap.position.set(ox, 0.14 + maxH / 2, oz); world.add(wrap);
          } else if (kind === 'freezer') {
            /* 冷柜岛：钢壳 + 顶灯带 + 玻璃门 + 霜面（贴面，不超出碰撞盒） */
            var FH = 2.5;
            var body = new THREE.Mesh(chamferBox(w, FH, d, 0.05), steelMat);
            body.position.set(ox, FH / 2, oz); world.add(addHit(body));
            var ridge = new THREE.Mesh(new THREE.BoxGeometry(Math.max(0.1, w - 0.4), 0.1, Math.max(0.1, d - 0.4)), lensMat);
            ridge.position.set(ox, FH + 0.05, oz); world.add(ridge);
            fixtures.push({ p: new THREE.Vector3(ox, FH + 0.3, oz), c: 0xaee2ff, i: 10, d: 13 });
            var longZ = d >= w;
            for (var g2 = 0; g2 < 3; g2++) {
              var gx = (g2 - 1) * (longZ ? 0 : w / 3), gz = (g2 - 1) * (longZ ? d / 3 : 0);
              var gw = longZ ? 0.06 : w / 3 - 0.3, gd = longZ ? d / 3 - 0.3 : 0.06;
              [-1, 1].forEach(function (sd) {
                var door = new THREE.Mesh(new THREE.BoxGeometry(gw, FH * 0.62, gd), new THREE.MeshStandardMaterial({ color: 0x1c2c36, roughness: 0.25, metalness: 0.35, emissive: 0x1d4a5e, emissiveIntensity: 0.5 }));
                door.position.set(ox + gx + (longZ ? sd * (w / 2) : 0), FH * 0.55, oz + gz + (longZ ? 0 : sd * (d / 2)));
                world.add(door);
                var fr = new THREE.Mesh(new THREE.BoxGeometry(gw, FH * 0.62, gd), frostMat);
                fr.position.copy(door.position); world.add(fr);
              });
            }
          } else if (kind === 'forklift') {
            /* 叉车：车身 + 座椅 + 护顶架 + 货叉 + 车轮 */
            var along = d >= w;
            var bw3 = Math.min(w - 0.36, 1.1), bd3 = along ? Math.min(d - 0.7, 1.6) : d - 0.16, bh3 = 0.95;
            var hx = along ? ox : ox + (d >= w ? 0.05 : 0.05);
            var body2 = new THREE.Mesh(new THREE.BoxGeometry(bw3, bh3, bd3), new THREE.MeshStandardMaterial({ color: 0xd08a1e, roughness: 0.55, metalness: 0.4 }));
            body2.position.set(hx, 0.35 + bh3 / 2, oz + (along ? -0.15 : 0)); world.add(addHit(body2));
            var counter = new THREE.Mesh(new THREE.BoxGeometry(bw3 * 0.92, 0.6, along ? 0.4 : bd3 * 0.5), steelMat);
            counter.position.set(hx, 0.3 + bh3 + 0.3, oz + (along ? -0.55 : 0)); world.add(counter);
            /* 护顶架：四柱 + 顶棚（都在碰撞盒内） */
            var roof = new THREE.Mesh(new THREE.BoxGeometry(w - 0.1, 0.07, d - 0.1), postMat);
            roof.position.set(ox, 2.42, oz); world.add(roof);
            [[-1, -1], [1, -1], [-1, 1], [1, 1]].forEach(function (q) {
              var cp = new THREE.Mesh(new THREE.BoxGeometry(0.06, 1.12, 0.06), postMat);
              cp.position.set(ox + q[0] * (w / 2 - 0.1), 1.86, oz + q[1] * (d / 2 - 0.1)); world.add(cp);
            });
            /* 门架（北端）+ 货叉 */
            var mastW = w - 0.3;
            var mast = new THREE.Mesh(new THREE.BoxGeometry(mastW, 2.2, 0.1), steelMat);
            mast.position.set(ox, 1.1, o.minZ + 0.1); world.add(mast);
            for (var fk2 = -1; fk2 <= 1; fk2 += 2) {
              var fork = new THREE.Mesh(new THREE.BoxGeometry(0.16, 0.06, 1.05), postMat);
              fork.position.set(ox + fk2 * (mastW / 3), 0.16, o.minZ + 0.6); world.add(fork);
            }
            /* 车轮：半埋车身下，窄于碰撞盒 */
            [[-1, -1], [1, -1], [-1, 1], [1, 1]].forEach(function (q) {
              var wxp = ox + q[0] * (bw3 / 2 + 0.02), wzp = oz + q[1] * (along ? bd3 * 0.32 : bd3 * 0.3);
              var wg = new THREE.CylinderGeometry(0.3, 0.3, 0.18, 14);
              var wm2 = new THREE.Mesh(wg, rubberMat); wm2.rotation.z = Math.PI / 2;
              wm2.position.set(wxp, 0.3, wzp); world.add(wm2);
            });
          }
        } else if (o.type === 'circle') {
          var cxy = o.x, czy = o.z;
          if (kind === 'drum') {
            /* 卧放卷膜筒：圆柱轴沿 X，半径 = 碰撞半径，两端都有圈 */
            var len = 1.7;
            var cyl = new THREE.Mesh(new THREE.CylinderGeometry(o.r, o.r, len, 20), drumMat);
            cyl.rotation.z = Math.PI / 2; cyl.position.set(cxy, o.r, czy); world.add(addHit(cyl));
            for (var e = -1; e <= 1; e += 2) {
              var ring = new THREE.Mesh(new THREE.TorusGeometry(o.r * 0.96, 0.045, 8, 22), rimMat);
              ring.rotation.y = Math.PI / 2; ring.position.set(cxy + e * (len / 2 - 0.03), o.r, czy); world.add(ring);
            }
            /* 端面（盖） */
            for (var e2 = -1; e2 <= 1; e2 += 2) {
              var cap = new THREE.Mesh(new THREE.CircleGeometry(o.r * 0.9, 20), iceMat);
              cap.rotation.y = e2 > 0 ? Math.PI / 2 : -Math.PI / 2;
              cap.position.set(cxy + e2 * (len / 2 + 0.005), o.r, czy); world.add(cap);
            }
          } else if (kind === 'post') {
            /* 橙色防撞柱：直径 ≤ 碰撞半径，高 1.15，顶盖帽 */
            var pg = new THREE.CylinderGeometry(o.r * 0.9, o.r * 0.95, 1.15, 14);
            var pm = new THREE.Mesh(pg, new THREE.MeshStandardMaterial({ color: 0xd0701c, roughness: 0.56, metalness: 0.35 }));
            pm.position.set(cxy, 0.575, czy); world.add(addHit(pm));
            var cap2 = new THREE.Mesh(new THREE.CylinderGeometry(o.r * 0.96, o.r * 0.9, 0.08, 14), rimMat);
            cap2.position.set(cxy, 1.19, czy); world.add(cap2);
            for (var stp = 0; stp < 2; stp++) {
              var stripe = new THREE.Mesh(new THREE.CylinderGeometry(o.r * 0.93, o.r * 0.9, 0.16, 14), paintW);
              stripe.position.set(cxy, 0.42 + stp * 0.38, czy); world.add(stripe);
            }
          } else {
            /* 冰桶（barrel）：桶身 + 两道箍 + 桶盖，半径 = 碰撞半径 */
            var br = o.r, bh2 = 1.1;
            var bcyl = new THREE.Mesh(new THREE.CylinderGeometry(br * 0.98, br, bh2, 18), barrelMat);
            bcyl.position.set(cxy, bh2 / 2, czy); world.add(addHit(bcyl));
            [0.24, 0.86].forEach(function (ry) {
              var rr2 = new THREE.Mesh(new THREE.TorusGeometry(br * 0.98, 0.04, 6, 20), rimMat);
              rr2.rotation.x = Math.PI / 2; rr2.position.set(cxy, ry, czy); world.add(rr2);
            });
            var lid = new THREE.Mesh(new THREE.CircleGeometry(br * 0.95, 18), iceMat);
            lid.rotation.x = -Math.PI / 2; lid.position.set(cxy, bh2 + 0.006, czy); world.add(lid);
          }
        }
      }

      /* ---------- 场地散件（纯装饰，不与障碍重叠、不挡路、不加 hit） ---------- */
      function freeAt(x, z, r) {
        if (x < B.minX + r + 0.6 || x > B.maxX - r - 0.6 || z < B.minZ + r + 0.6 || z > B.maxZ - r - 0.6) return false;
        var sp = MAP.playerSpawn ? MAP.playerSpawn() : { x: 0, z: 0 };
        if (Math.hypot(x - sp.x, z - sp.z) < 2.6) return false;
        for (var q = 0; q < O.length; q++) {
          var oo = O[q];
          if (oo.type === 'box') { if (x > oo.minX - r && x < oo.maxX + r && z > oo.minZ - r && z < oo.maxZ + r) return false; }
          else { if (Math.hypot(x - oo.x, z - oo.z) < oo.r + r) return false; }
        }
        return true;
      }
      var s1 = 4242;
      function dr(a, b) { s1 = (s1 * 16807) % 2147483647; return a + (b - a) * (s1 / 2147483647); }
      /* 小心地滑立牌 × 3 */
      var placedSigns = 0;
      for (var tr = 0; tr < 40 && placedSigns < 3; tr++) {
        var sx = dr(B.minX + 2, B.maxX - 2), sz = dr(B.minZ + 2, B.maxZ - 2);
        if (!freeAt(sx, sz, 0.45)) continue;
        var sg = new THREE.Group();
        var a2 = new THREE.Mesh(new THREE.PlaneGeometry(0.5, 0.66), signMat);
        a2.position.set(0, 0.36, 0.11); a2.rotation.x = -0.32;
        var a3 = a2.clone(); a3.position.z = -0.11; a3.rotation.y = Math.PI; a3.rotation.x = 0.32;
        sg.add(a2); sg.add(a3);
        sg.position.set(sx, 0, sz); sg.rotation.y = dr(0, TAU); world.add(sg);
        placedSigns++;
      }
      /* 地面散落小冰块 + 碎托盘片（贴地，不挡路） */
      for (var ic = 0; ic < 26; ic++) {
        var ix = dr(B.minX + 1, B.maxX - 1), iz = dr(B.minZ + 1, B.maxZ - 1);
        if (!freeAt(ix, iz, 0.3)) continue;
        var isz = dr(0.1, 0.3);
        var chunk = new THREE.Mesh(new THREE.BoxGeometry(isz, isz * 0.5, isz * 0.8), iceMat);
        chunk.position.set(ix, isz * 0.25, iz); chunk.rotation.y = dr(0, TAU); world.add(chunk);
      }
      /* 顶部冰挂灯串：挂在灯光桁架之间，离地 > 5m，纯装饰不参与碰撞 */
      for (var tl = -12; tl <= 12; tl += 8) {
        for (var tc = 0; tc < 5; tc++) {
          var tlx = -13 + tc * 6.5;
          var icicle = new THREE.Mesh(new THREE.ConeGeometry(0.09, 0.5 + (tc % 3) * 0.14, 7), lensMat);
          icicle.position.set(tlx, VH - 0.45, tl); world.add(icicle);
        }
      }
    }
  };
})();
