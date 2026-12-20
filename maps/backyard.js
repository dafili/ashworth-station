/* maps/backyard.js — 联排后院：地图数据 + 建造（原 index.html buildBackyardScene）
   经典脚本：加载后注册到 window.__MAP_MODULES__['backyard']。
   data 喂 mapkit.makeMap；build(ctx) 只加视觉，碰撞始终走 MAP.obstacles。 */
(function () {
  "use strict";
  var M = (window.__MAP_MODULES__ = window.__MAP_MODULES__ || {});
  M["backyard"] = {
    id: "backyard",
    version: 1,
    data: {"version":1,"id":"backyard","name":"Backyard","env":{"background":"#3a4a5c","fog":{"color":"#8b9598","density":0.013},"ambient":{"color":"#9fb0c0","intensity":0.85},"hemi":{"sky":"#a8bccd","ground":"#4a4a3e","intensity":0.9}},"play":{"playerBounds":{"minX":-16.0,"maxX":16.0,"minZ":-17.4,"maxZ":18.0},"enemyBounds":{"minX":-16.0,"maxX":16.0,"minZ":-17.4,"maxZ":18.0},"playerSpawn":{"x":0.0,"y":0.0,"z":8.0},"floor":{"bands":[{"to":1000000000.0,"y":0}]},"obstacles":[{"type":"box","minX":-5.0,"maxX":-4.0,"minZ":1.8,"maxZ":4.2},{"type":"box","minX":4.5,"maxX":5.5,"minZ":2.8,"maxZ":5.2},{"type":"box","minX":-8.6,"maxX":-7.4,"minZ":-9.3,"maxZ":-6.7},{"type":"box","minX":-2.0,"maxX":2.0,"minZ":11.5,"maxZ":12.5},{"type":"box","minX":10.5,"maxX":12.5,"minZ":-11.0,"maxZ":-9.0},{"type":"box","minX":-14.6,"maxX":-9.8,"minZ":11.45,"maxZ":13.35},{"type":"box","minX":-16.0,"maxX":-12.2,"minZ":-17.4,"maxZ":-13.6},{"type":"box","minX":11.4,"maxX":12.6,"minZ":9.4,"maxZ":10.6},{"type":"circle","x":0.0,"z":-4.0,"r":1.1},{"type":"circle","x":7.5,"z":-7.0,"r":0.5},{"type":"circle","x":8.6,"z":-6.0,"r":0.45},{"type":"circle","x":8.6,"z":-7.6,"r":0.45},{"type":"circle","x":-11.0,"z":2.5,"r":0.15},{"type":"circle","x":-11.0,"z":6.5,"r":0.15}],"spawnZones":[{"name":"south-gate","rect":{"minX":-1.6,"maxX":1.6,"minZ":15.8,"maxZ":17.6},"weight":2},{"name":"east-gate","rect":{"minX":14.2,"maxX":15.8,"minZ":-1.2,"maxZ":1.2},"weight":1},{"name":"west-drive","rect":{"minX":-15.5,"maxX":-14.2,"minZ":13.9,"maxZ":15.2},"weight":1}]},"visual":{"bounds":{"minX":-16.5,"maxX":16.5,"minZ":-18.6,"maxZ":18.5},"solids":[{"min":[-17.5,0.0,-18.6],"max":[17.5,5.8,-17.5],"mat":"house"},{"min":[-17.0,0.0,17.7],"max":[-2.0,1.85,18.3],"mat":"fence"},{"min":[2.0,0.0,17.7],"max":[17.0,1.85,18.3],"mat":"fence"},{"min":[15.7,0.0,-17.4],"max":[16.3,1.85,-1.75],"mat":"fence"},{"min":[15.7,0.0,1.75],"max":[16.3,1.85,17.7],"mat":"fence"},{"min":[-16.3,0.0,-17.4],"max":[-15.7,1.85,10.0],"mat":"fence"},{"min":[-16.3,0.0,15.0],"max":[-15.7,1.85,17.7],"mat":"fence"},{"min":[-16.0,0.0,-17.4],"max":[-12.2,2.2,-13.6],"mat":"shed"},{"min":[-16.15,2.2,-17.55],"max":[-12.05,2.55,-13.45],"mat":"shedroof"},{"min":[-14.6,0.0,11.45],"max":[-9.8,1.9,13.35],"mat":"truck","tint":"#6c7c8a"},{"min":[-5.0,0.0,1.8],"max":[-4.0,0.78,4.2],"mat":"table"},{"min":[4.5,0.0,2.8],"max":[5.5,0.78,5.2],"mat":"table"},{"min":[-8.6,0.0,-9.3],"max":[-7.4,2.3,-6.7],"mat":"swing"},{"min":[-2.0,0.0,11.5],"max":[2.0,0.55,12.5],"mat":"planter"},{"min":[10.5,0.0,-11.0],"max":[12.5,0.9,-9.0],"mat":"firewood"},{"min":[11.4,0.0,9.4],"max":[12.6,0.75,10.6],"mat":"toybox"},{"min":[7.1,0.0,-7.4],"max":[7.9,1.05,-6.6],"mat":"bbq"},{"min":[8.2,0.0,-6.4],"max":[9.0,0.95,-5.6],"mat":"bin"},{"min":[8.2,0.0,-8.0],"max":[9.0,0.95,-7.2],"mat":"bin"}]}},
    build: function (ctx) {
      var MAP = ctx.MAP, MAT = ctx.MAT, TAU = ctx.TAU, THREE = ctx.THREE, addHit = ctx.addHit,
          addNormal = ctx.addNormal, bench = ctx.bench, cardGeo = ctx.cardGeo, chamferBox = ctx.chamferBox,
          cvs = ctx.cvs, fixtures = ctx.fixtures, mkTex = ctx.mkTex, rand = ctx.rand,
          texBackyardSky = ctx.texBackyardSky, texBark = ctx.texBark, texBrick = ctx.texBrick,
          texClothPlaid = ctx.texClothPlaid, texClothStripe = ctx.texClothStripe,
          texConcretePath = ctx.texConcretePath, texCrateWood = ctx.texCrateWood, texFlowerBush = ctx.texFlowerBush,
          texFoliage = ctx.texFoliage, texGrassTuft = ctx.texGrassTuft, texGrassYard = ctx.texGrassYard,
          texGravel = ctx.texGravel, texPicketFence = ctx.texPicketFence, texPlanks = ctx.texPlanks,
          texPoolRing = ctx.texPoolRing, texShingle = ctx.texShingle, texShutter = ctx.texShutter,
          texSiding = ctx.texSiding, texTruckPaint = ctx.texTruckPaint, texUmbrella = ctx.texUmbrella,
          texWaterRipple = ctx.texWaterRipple, texWornPatch = ctx.texWornPatch, world = ctx.world;
      var V = MAP.visual;
  const solids=V.solids||[];

  const B=MAP.enemyBounds, cx=(B.minX+B.maxX)/2, cz=(B.minZ+B.maxZ)/2;

  const W=B.maxX-B.minX, D=B.maxZ-B.minZ;



  function tclone(c,rx,ry){const t=c.clone();t.needsUpdate=true;t.repeat.set(rx===undefined?1:rx,ry===undefined?1:ry);return t;}

  function sm(o,n){return addNormal(new THREE.MeshStandardMaterial(o),n);}



  /* ---- 共享贴图 ---- */

  const pickTex=mkTex(texPicketFence(),1,1);

  const sideTex=mkTex(texSiding(),1,1);

  const plankTex=mkTex(texPlanks(),1,1);

  const brickTex=mkTex(texBrick(),1,1);

  const shingleTex=mkTex(texShingle(),1,1);

  const concTex=mkTex(texConcretePath(),1,1);

  const gravelTex=mkTex(texGravel(),1,1);

  const barkTex=mkTex(texBark(),2,2);

  const leafTex=mkTex(texFoliage(),1,1);

  const flowerTex=mkTex(texFlowerBush(),1,1);

  const tuftTex=mkTex(texGrassTuft(),1,1);

  const plaidTex=mkTex(texClothPlaid(),1,1);

  const stripeTex=mkTex(texClothStripe(),1,1);

  const shutterTex=mkTex(texShutter(),1,1);

  const wornTex=mkTex(texWornPatch(),1,1);

  const rippleTex=mkTex(texWaterRipple(),3,3);

  const ringTex=mkTex(texPoolRing(),12,1);

  const crateTex=mkTex(texCrateWood(),1,1);



  const woodDark=new THREE.MeshStandardMaterial({color:0x5e5242,roughness:.92});

  const trimM=new THREE.MeshStandardMaterial({color:0xe2dccb,roughness:.85});

  const metalM=new THREE.MeshStandardMaterial({color:0x8b9298,roughness:.42,metalness:.65});

  const darkPlastic=new THREE.MeshStandardMaterial({color:0x2a2f33,roughness:.7});



  /* 卡片材质：草簇 / 叶簇 / 花丛（alphaTest 切形，实例化共用） */

  const tuftMat=new THREE.MeshStandardMaterial({map:tuftTex,roughness:1,side:THREE.DoubleSide,alphaTest:.5});

  const leafMat=new THREE.MeshStandardMaterial({map:leafTex,color:0xffffff,roughness:1,side:THREE.DoubleSide,alphaTest:.55});

  const flowerMat=new THREE.MeshStandardMaterial({map:flowerTex,roughness:1,side:THREE.DoubleSide,alphaTest:.55});

  const barkMat=sm({map:barkTex,color:0x9a8c7a,roughness:1},0.4);



  /* ---- 实例化收纳 ---- */

  const L_tuft=[],L_leaf=[],L_flower=[],L_post=[],L_cap=[],L_bulb=[],L_log=[],L_logEnd=[],L_tile=[],L_trunk=[],L_core=[];

  function I(arr,px,py,pz,sx,sy,sz,ry,rx,rz,col){arr.push({p:[px,py,pz],s:[sx,sy,sz],ry:ry||0,rx:rx||0,rz:rz||0,c:col===undefined?0xffffff:col});}



  /* ============ 天空穹顶 ============ */

  const sky=new THREE.Mesh(new THREE.SphereGeometry(180,24,12),

    new THREE.MeshBasicMaterial({map:mkTex(texBackyardSky(),1,1),side:THREE.BackSide,fog:false,depthWrite:false}));

  sky.position.set(cx,0,cz);sky.renderOrder=-10;sky.frustumCulled=false;

  world.add(sky);



  /* ============ 地面 ============ */

  const farGround=new THREE.Mesh(new THREE.PlaneGeometry(340,340),

    new THREE.MeshStandardMaterial({color:0x3a4634,roughness:1}));

  farGround.rotation.x=-Math.PI/2;farGround.position.set(cx,-0.05,cz);world.add(farGround);



  const grassTex=mkTex(texGrassYard(),24,25);

  const grassMat=sm({map:grassTex,roughness:1,metalness:0},0.35);

  const grass=new THREE.Mesh(new THREE.PlaneGeometry(150,150),grassMat);

  grass.rotation.x=-Math.PI/2;grass.position.set(cx,-0.012,cz);world.add(addHit(grass));



  /* 磨损草皮贴花 */

  [[-3.2,6.2,2.6],[5.4,-1.2,3.0],[-7.4,-3.4,2.2],[11.6,3.2,2.4],[3.4,13.2,2.8],[-12.4,8.0,2.2]].forEach(function(p){

    const wp=new THREE.Mesh(new THREE.PlaneGeometry(p[2],p[2]*0.8),

      new THREE.MeshStandardMaterial({map:wornTex,transparent:true,depthWrite:false,roughness:1}));

    wp.rotation.x=-Math.PI/2;wp.rotation.z=rand(0,TAU);wp.position.set(p[0],-0.004,p[1]);world.add(wp);

  });



  /* ============ 露台圆盘 + 边缘碎石 ============ */

  const patioM=sm({map:tclone(concTex,5,5),color:0xa9a599,roughness:.95},0.3);

  const patio=new THREE.Mesh(new THREE.CircleGeometry(2.95,40),patioM);

  patio.rotation.x=-Math.PI/2;patio.position.set(0,0.012,-4);world.add(patio);

  const edgeRing=new THREE.Mesh(new THREE.RingGeometry(2.95,3.24,44),

    sm({map:tclone(gravelTex,9,9),color:0x8f8c80,roughness:1},0.3));

  edgeRing.rotation.x=-Math.PI/2;edgeRing.position.set(0,0.018,-4);world.add(edgeRing);



  /* ============ 石板小径（实例化） ============ */

  for(let z0=16.0,i=0; z0>-16.7; z0-=1.5,i++){

    const tcol=[0xb2aea0,0xa8a498,0xb8b4a6][i%3];

    I(L_tile, rand(-0.16,0.16)+(i%2?0.12:-0.12), 0.03, z0, rand(0.92,1.06),1,rand(0.94,1.08), rand(-0.16,0.16),0,0, tcol);

  }

  const tileMat=sm({map:tclone(concTex,1,1),color:0xffffff,roughness:.95},0.3);

  /* 注：tileMat 的 map 用来给每块石头带边框，instanced 版在结尾统一提交 */



  /* ============ 泳池 ============ */

  const poolC={x:8.5,z:7.5};

  const ringMat=sm({map:ringTex,roughness:.55},0.2);

  const pr1=new THREE.Mesh(new THREE.TorusGeometry(1.88,0.2,8,26),ringMat);

  pr1.rotation.x=Math.PI/2;pr1.position.set(poolC.x,0.2,poolC.z);world.add(pr1);

  const pr2=new THREE.Mesh(new THREE.TorusGeometry(1.88,0.2,8,26),ringMat);

  pr2.rotation.x=Math.PI/2;pr2.position.set(poolC.x,0.56,poolC.z);world.add(pr2);

  const waterMat=new THREE.MeshStandardMaterial({map:rippleTex,color:0x7fb0c2,roughness:.12,metalness:.3,transparent:true,opacity:.86});

  const water=new THREE.Mesh(new THREE.CircleGeometry(1.72,38),waterMat);

  water.rotation.x=-Math.PI/2;water.position.set(poolC.x,0.34,poolC.z);world.add(water);

  const floatRing=new THREE.Mesh(new THREE.TorusGeometry(0.3,0.1,8,20),

    new THREE.MeshStandardMaterial({color:0xb65545,roughness:.6}));

  floatRing.rotation.x=Math.PI/2;floatRing.position.set(poolC.x+0.75,0.4,poolC.z-0.6);world.add(floatRing);

  const ball=new THREE.Mesh(new THREE.SphereGeometry(0.17,12,10),

    new THREE.MeshStandardMaterial({map:tclone(stripeTex,2,1),roughness:.55}));

  ball.position.set(poolC.x-0.35,0.4,poolC.z+0.9);world.add(ball);



  /* ============ 中央遮阳伞 + 圆桌 ============ */

  const ux=0, uz=-4;

  const ped=new THREE.Mesh(new THREE.CylinderGeometry(0.3,0.36,0.07,16),darkPlastic);

  ped.position.set(ux,0.035,uz);world.add(ped);

  const pole=new THREE.Mesh(new THREE.CylinderGeometry(0.055,0.055,2.72,10),metalM);

  pole.position.set(ux,1.4,uz);world.add(pole);

  const umbTex=mkTex(texUmbrella(),1,1);

  const umb=new THREE.Mesh(new THREE.ConeGeometry(1.98,0.66,12,1,true),

    sm({map:umbTex,roughness:.86,metalness:0,side:THREE.DoubleSide},0.25));

  umb.position.set(ux,2.74,uz);world.add(umb);

  const rim=new THREE.Mesh(new THREE.TorusGeometry(1.98,0.03,6,28),metalM);

  rim.rotation.x=Math.PI/2;rim.position.set(ux,2.41,uz);world.add(rim);

  const tblTex=tclone(plankTex,3,1);

  const tableTop=new THREE.Mesh(new THREE.CylinderGeometry(1.05,1.05,0.07,24),

    sm({map:tblTex,color:0x9c7a52,roughness:.86},0.3));

  tableTop.position.set(ux,0.79,uz);world.add(addHit(tableTop));

  const tblSkirt=new THREE.Mesh(new THREE.CylinderGeometry(1.06,1.0,0.2,24,1,true),

    new THREE.MeshStandardMaterial({color:0xd9d2c2,roughness:.92,side:THREE.DoubleSide}));

  tblSkirt.position.set(ux,0.68,uz);world.add(tblSkirt);

  /* 桌上：两只盘子、两个杯子、水壶、提灯 */

  const plateM=new THREE.MeshStandardMaterial({color:0xd8d2c0,roughness:.7});

  [[0,0.62],[0,-0.62]].forEach(function(p){

    const pl=new THREE.Mesh(new THREE.CylinderGeometry(0.15,0.13,0.02,16),plateM);

    pl.position.set(ux+p[0],0.835,uz+p[1]);world.add(pl);

  });

  const cupM=new THREE.MeshStandardMaterial({color:0x8a9aa6,roughness:.5});

  [[0.42,0.1],[-0.42,-0.1]].forEach(function(p){

    const cu=new THREE.Mesh(new THREE.CylinderGeometry(0.05,0.042,0.1,10),cupM);

    cu.position.set(ux+p[0],0.875,uz+p[1]);world.add(cu);

  });

  const jug=new THREE.Mesh(new THREE.CylinderGeometry(0.055,0.075,0.22,12),

    new THREE.MeshStandardMaterial({color:0xb8c4c8,roughness:.3,metalness:.2,transparent:true,opacity:.7}));

  jug.position.set(ux+0.16,0.935,uz-0.22);world.add(jug);

  const lanternM=new THREE.MeshStandardMaterial({color:0x22262a,roughness:.6,metalness:.35});

  function addLantern(lx,ly,lz){

    const bl=new THREE.Mesh(new THREE.SphereGeometry(0.085,8,6),MAT.bulb);

    bl.position.set(lx,ly,lz);world.add(bl);

    const cp=new THREE.Mesh(new THREE.ConeGeometry(0.14,0.1,4),lanternM);

    cp.rotation.y=Math.PI/4;cp.position.set(lx,ly+0.125,lz);world.add(cp);

    const rod=new THREE.Mesh(new THREE.CylinderGeometry(0.011,0.011,0.2,5),lanternM);

    rod.position.set(lx,ly+0.27,lz);world.add(rod);

  }

  addLantern(ux-0.35,0.95,uz+0.1);

  /* 两把椅子（相对而放） */

  const chairWood=new THREE.MeshStandardMaterial({color:0x6a5a44,roughness:.9});

  [[-1.55,Math.PI/2],[1.55,-Math.PI/2]].forEach(function(p){

    const grp=new THREE.Group();

    const st=new THREE.Mesh(new THREE.BoxGeometry(0.44,0.05,0.44),chairWood);st.position.y=0.45;grp.add(st);

    const bk=new THREE.Mesh(new THREE.BoxGeometry(0.44,0.48,0.05),chairWood);bk.position.set(0,0.7,-0.21);grp.add(bk);

    [[-0.18,-0.18],[0.18,-0.18],[-0.18,0.18],[0.18,0.18]].forEach(function(q){

      const lg=new THREE.Mesh(new THREE.BoxGeometry(0.045,0.45,0.045),chairWood);

      lg.position.set(q[0],0.225,q[1]);grp.add(lg);

    });

    grp.position.set(p[0],0,uz);grp.rotation.y=p[1]+Math.PI;world.add(grp);

  });



  /* ============ 晾衣绳 ============ */

  const clPosts=[[-11,2.5],[-11,6.5]];

  clPosts.forEach(function(p){

    const post=new THREE.Mesh(new THREE.BoxGeometry(0.14,1.96,0.14),woodDark);

    post.position.set(p[0],0.98,p[1]);world.add(addHit(post));

    const arm=new THREE.Mesh(new THREE.BoxGeometry(1.36,0.08,0.09),woodDark);

    arm.position.set(p[0],1.86,p[1]);world.add(arm);

    const cap=new THREE.Mesh(new THREE.ConeGeometry(0.12,0.1,4),woodDark);

    cap.rotation.y=Math.PI/4;cap.position.set(p[0],2.02,p[1]);world.add(cap);

    [-0.5,0.5].forEach(function(sx){

      const br=new THREE.Mesh(new THREE.BoxGeometry(0.06,0.62,0.06),woodDark);

      br.position.set(p[0]+sx*0.42,1.63,p[1]);br.rotation.z=sx*0.75;world.add(br);

    });

  });

  const lineM=new THREE.MeshStandardMaterial({color:0xd8d4c8,roughness:.9});

  [-11.5,-10.5].forEach(function(lx){

    const ln=new THREE.Mesh(new THREE.CylinderGeometry(0.011,0.011,4.02,5),lineM);

    ln.rotation.x=Math.PI/2;ln.position.set(lx,1.8,4.5);world.add(ln);

  });

  const clothPl=new THREE.MeshStandardMaterial({map:plaidTex,roughness:.95,side:THREE.DoubleSide});

  const clothSt=new THREE.MeshStandardMaterial({map:stripeTex,roughness:.95,side:THREE.DoubleSide});

  [[-11.5,3.35,clothPl,0.9,1.05],[-11.5,5.55,clothSt,0.85,0.95],[-10.5,4.0,clothSt,0.95,1.1],[-10.5,5.8,clothPl,0.8,0.9]].forEach(function(c){

    const cl=new THREE.Mesh(new THREE.PlaneGeometry(c[3],c[4]),c[2]);

    cl.rotation.y=Math.PI/2;cl.position.set(c[0],1.8-c[4]/2-0.01,c[1]);world.add(cl);

    [-0.3,0.3].forEach(function(po){

      const pin=new THREE.Mesh(new THREE.BoxGeometry(0.03,0.06,0.025),woodDark);

      pin.position.set(c[0],1.79,c[1]+po*c[3]);world.add(pin);

    });

  });

  const basket=new THREE.Mesh(new THREE.CylinderGeometry(0.3,0.25,0.3,14,1,true),

    new THREE.MeshStandardMaterial({map:tclone(plankTex,2,1),color:0xb59a6e,roughness:.95,side:THREE.DoubleSide}));

  basket.position.set(-10.2,0.16,4.45);world.add(basket);

  const basketCloth=new THREE.Mesh(new THREE.SphereGeometry(0.22,10,6),clothPl);

  basketCloth.scale.set(1.1,0.6,1.1);basketCloth.position.set(-10.2,0.28,4.45);world.add(basketCloth);



  /* ============ 房屋外墙装饰（挂在 house 实体的 yard 面） ============ */

  const glassM=new THREE.MeshStandardMaterial({color:0x1c2a34,roughness:.22,metalness:.55});

  const litM=new THREE.MeshStandardMaterial({color:0x2f2a20,roughness:.3,metalness:.2,emissive:0xffca7e,emissiveIntensity:.7});

  const shutterM=new THREE.MeshStandardMaterial({map:shutterTex,color:0xffffff,roughness:.88});

  const gM=new THREE.MeshStandardMaterial({color:0xd9d6cc,roughness:.55,metalness:.25});



  /* ============ 实体循环 ============ */

  let houseFz=-17.5,houseCxx=0;

  for(let i=0;i<solids.length;i++){

    const s=solids[i],mn=s.min,mx=s.max;

    const w=Math.max(0.03,mx[0]-mn[0]),h=Math.max(0.03,mx[1]-mn[1]),d=Math.max(0.03,mx[2]-mn[2]);

    const cxx=(mn[0]+mx[0])/2,cyy=(mn[1]+mx[1])/2,czz=(mn[2]+mx[2])/2;



    if(s.mat==='fence'){

      const alongX=(w>=d),len=alongX?w:d;

      const ft=tclone(pickTex,Math.max(1,Math.round(len/1.6)),1);

      const fmat=sm({map:ft,color:0xd6d0c0,roughness:.88,metalness:.03},0.3);

      const m=new THREE.Mesh(new THREE.BoxGeometry(alongX?w:0.14,h,alongX?0.14:d),fmat);

      m.position.set(cxx,cyy,czz);world.add(addHit(m));

      /* 院内侧方向 */

      const nx=alongX?0:(cxx>cx?-1:1), nz=alongX?(czz>cz?-1:1):0;

      /* 踢脚板 */

      const kick=new THREE.Mesh(new THREE.BoxGeometry(alongX?w:0.2,0.14,alongX?0.2:d),

        new THREE.MeshStandardMaterial({color:0x8e8878,roughness:.92}));

      kick.position.set(cxx,0.07,czz);world.add(kick);

      /* 两根横轨（院内侧） */

      [0.45,1.44].forEach(function(yy){

        const rl=new THREE.Mesh(new THREE.BoxGeometry(alongX?w:0.06,0.1,alongX?0.06:d),

          new THREE.MeshStandardMaterial({color:0xa59c86,roughness:.9}));

        rl.position.set(cxx+nx*0.11,yy,czz+nz*0.11);world.add(rl);

      });

      /* 立柱 + 柱帽（实例化） */

      const n=Math.max(1,Math.round(len/3.1));

      for(let k=0;k<=n;k++){

        const f=k/n,edge=(k===0||k===n);

        const px=alongX?mn[0]+w*f:cxx, pz=alongX?czz:mn[2]+d*f;

        const ph=edge?2.1:1.95;

        I(L_post,px,ph/2,pz,edge?0.2:0.135,ph,edge?0.2:0.135,0,0,0,0xffffff);

        I(L_cap,px,ph+0.05,pz,edge?0.16:0.11,0.1,edge?0.16:0.11,Math.PI/4,0,0,0xffffff);

      }

    } else if(s.mat==='house'){

      houseFz=mx[2];houseCxx=cxx;

      const fz=mx[2];

      const t2=tclone(sideTex,Math.max(2,Math.round(w/5)),Math.max(1,Math.round(h/2.6)));

      const wallMat=sm({map:t2,color:0xcfc3a4,roughness:.92},0.25);

      const m=new THREE.Mesh(new THREE.BoxGeometry(w,h,d),wallMat);

      m.position.set(cxx,cyy,czz);world.add(addHit(m));

      /* 砖基 */

      const bt=tclone(brickTex,Math.max(4,Math.round(w/2.2)),1);

      const base=new THREE.Mesh(new THREE.BoxGeometry(w+0.14,0.66,0.2),sm({map:bt,color:0x9c928a,roughness:.95},0.3));

      base.position.set(cxx,0.33,fz+0.07);world.add(base);

      /* 斜屋顶：前檐低后脊高 */

      const rf=tclone(shingleTex,Math.max(4,Math.round((w+1)/3)),2);

      const roof=new THREE.Mesh(new THREE.BoxGeometry(w+1.0,0.22,5.68),sm({map:rf,color:0x4a515a,roughness:.95},0.45));

      roof.rotation.x=0.374;roof.position.set(cxx,6.97,fz-2.45);world.add(roof);

      const ridge=new THREE.Mesh(new THREE.CylinderGeometry(0.1,0.1,w+1.0,8),

        new THREE.MeshStandardMaterial({color:0x3d444c,roughness:.9}));

      ridge.rotation.z=Math.PI/2;ridge.position.set(cxx,8.0,fz-5.09);world.add(ridge);

      /* 檐沟 + 落水管 */

      const gut=new THREE.Mesh(new THREE.CylinderGeometry(0.08,0.08,w+0.6,8),gM);

      gut.rotation.z=Math.PI/2;gut.position.set(cxx,5.86,fz+0.2);world.add(gut);

      [-13.6,13.6].forEach(function(ox){

        const dp=new THREE.Mesh(new THREE.CylinderGeometry(0.055,0.055,5.6,7),gM);

        dp.position.set(cxx+ox,2.95,fz+0.17);world.add(dp);

        const el=new THREE.Mesh(new THREE.BoxGeometry(0.14,0.3,0.26),gM);

        el.position.set(cxx+ox,0.16,fz+0.26);world.add(el);

      });

      /* 烟囱 */

      const chT=tclone(brickTex,1,3);

      const ch=new THREE.Mesh(new THREE.BoxGeometry(0.95,3.3,0.72),sm({map:chT,color:0x8f837c,roughness:.95},0.3));

      ch.position.set(cxx+9.6,7.45,fz-3.2);world.add(ch);

      const chCap=new THREE.Mesh(new THREE.BoxGeometry(1.15,0.14,0.92),

        new THREE.MeshStandardMaterial({color:0x6a6a64,roughness:.9}));

      chCap.position.set(cxx+9.6,9.15,fz-3.2);world.add(chCap);

      [-0.22,0.22].forEach(function(ox){

        const pot=new THREE.Mesh(new THREE.CylinderGeometry(0.13,0.15,0.34,10),

          new THREE.MeshStandardMaterial({color:0x9a5a48,roughness:.9}));

        pot.position.set(cxx+9.6+ox,9.4,fz-3.2);world.add(pot);

      });

      /* 窗子函数 */

      function bWin(wx,wy,ww,wh,shut,lit){

        const fr=new THREE.Mesh(new THREE.BoxGeometry(ww+0.28,wh+0.28,0.1),trimM);

        fr.position.set(wx,wy,fz+0.03);world.add(fr);

        const gl=new THREE.Mesh(new THREE.BoxGeometry(ww,wh,0.06),lit?litM:glassM);

        gl.position.set(wx,wy,fz+0.075);world.add(gl);

        const mh=new THREE.Mesh(new THREE.BoxGeometry(ww,0.065,0.04),trimM);

        mh.position.set(wx,wy,fz+0.105);world.add(mh);

        const mv=new THREE.Mesh(new THREE.BoxGeometry(0.065,wh,0.04),trimM);

        mv.position.set(wx,wy,fz+0.105);world.add(mv);

        const sl=new THREE.Mesh(new THREE.BoxGeometry(ww+0.42,0.1,0.26),trimM);

        sl.position.set(wx,wy-wh/2-0.18,fz+0.12);world.add(sl);

        const lt=new THREE.Mesh(new THREE.BoxGeometry(ww+0.4,0.15,0.22),trimM);

        lt.position.set(wx,wy+wh/2+0.21,fz+0.09);world.add(lt);

        if(shut){

          [-1,1].forEach(function(sd){

            const sm2=new THREE.Mesh(new THREE.BoxGeometry(0.38,wh+0.12,0.07),shutterM);

            sm2.position.set(wx+sd*(ww/2+0.32),wy,fz+0.04);world.add(sm2);

          });

        }

      }

      [-10.6,-6.2,6.2,10.6].forEach(function(ox){

        bWin(cxx+ox,1.72,1.34,1.12,true,ox===6.2);

      });

      [-10.6,-3.6,3.6,10.6].forEach(function(ox){

        bWin(cxx+ox,4.35,1.1,1.0,false,false);

      });

      /* 花箱（下方两窗） */

      [-6.2,6.2].forEach(function(ox){

        const fbx=cxx+ox;

        const fb=new THREE.Mesh(new THREE.BoxGeometry(1.74,0.28,0.32),

          sm({map:tclone(plankTex,2,1),color:0x8a6c48,roughness:.9},0.3));

        fb.position.set(fbx,0.84,fz+0.22);world.add(fb);

        const so=new THREE.Mesh(new THREE.BoxGeometry(1.6,0.07,0.24),

          new THREE.MeshStandardMaterial({color:0x33271c,roughness:1}));

        so.position.set(fbx,0.99,fz+0.22);world.add(so);

        I(L_flower,fbx,1.0,fz+0.22,1.62,0.56,0.32,0,0,0,0xffffff);

      });

      /* 后门 */

      const dfr=new THREE.Mesh(new THREE.BoxGeometry(1.42,2.36,0.09),trimM);

      dfr.position.set(cxx,1.18,fz+0.03);world.add(dfr);

      const door=new THREE.Mesh(new THREE.BoxGeometry(1.1,2.1,0.1),

        new THREE.MeshStandardMaterial({color:0x55412e,roughness:.82}));

      door.position.set(cxx,1.05,fz+0.075);world.add(door);

      [-1,1].forEach(function(sd){

        [0.62,1.5].forEach(function(py){

          const pn=new THREE.Mesh(new THREE.BoxGeometry(0.38,0.74,0.03),

            new THREE.MeshStandardMaterial({color:0x3f2f20,roughness:.85}));

          pn.position.set(cxx+sd*0.27,py,fz+0.13);world.add(pn);

        });

      });

      const knob=new THREE.Mesh(new THREE.SphereGeometry(0.055,8,6),

        new THREE.MeshStandardMaterial({color:0x9a9382,roughness:.35,metalness:.7}));

      knob.position.set(cxx+0.4,1.05,fz+0.15);world.add(knob);

      /* 台阶 + 地垫 */

      const stpLow=new THREE.Mesh(new THREE.BoxGeometry(1.7,0.16,1.0),sm({map:tclone(concTex,1,1),color:0xa8a498,roughness:.95},0.3));

      stpLow.position.set(cxx,0.08,fz+0.52);world.add(stpLow);

      const stpUp=new THREE.Mesh(new THREE.BoxGeometry(1.3,0.16,0.55),sm({map:tclone(concTex,1,1),color:0x9c988c,roughness:.95},0.3));

      stpUp.position.set(cxx,0.24,fz+0.28);world.add(stpUp);

      const mat0=new THREE.Mesh(new THREE.BoxGeometry(1.0,0.02,0.62),

        new THREE.MeshStandardMaterial({map:plaidTex,roughness:1}));

      mat0.position.set(cxx,0.03,fz+1.35);world.add(mat0);

      /* 门廊灯 */

      const lant=new THREE.Mesh(new THREE.BoxGeometry(0.16,0.24,0.16),lanternM);

      lant.position.set(cxx+0.86,2.72,fz+0.2);world.add(lant);

      const bulb=new THREE.Mesh(new THREE.SphereGeometry(0.1,8,8),MAT.bulb);

      bulb.position.set(cxx+0.86,2.68,fz+0.32);world.add(bulb);

      fixtures.push({p:new THREE.Vector3(cxx+0.86,2.68,fz+0.42),c:0xffd9a0,i:26,d:15});

      /* 燃气表 + 立管 */

      const meter=new THREE.Mesh(new THREE.BoxGeometry(0.34,0.44,0.2),

        new THREE.MeshStandardMaterial({color:0x8f948e,roughness:.6,metalness:.3}));

      meter.position.set(cxx+8.9,1.15,fz+0.12);world.add(meter);

      const mpipe=new THREE.Mesh(new THREE.CylinderGeometry(0.03,0.03,3.2,7),metalM);

      mpipe.position.set(cxx+8.9,3.0,fz+0.08);world.add(mpipe);

      /* 水管卷盘 */

      const reel=new THREE.Mesh(new THREE.TorusGeometry(0.26,0.06,7,18),

        new THREE.MeshStandardMaterial({color:0x4f7a5c,roughness:.7}));

      reel.position.set(cxx-13.3,1.0,fz+0.16);world.add(reel);

      /* 常春藤 */

      I(L_leaf,cxx-15.7,0.1,fz+0.14,1.5,2.6,0.22,0,0,0,0xe4ecd8);

      I(L_leaf,cxx-15.1,0.3,fz+0.16,1.2,1.8,0.2,0,0,0,0xffffff);

      I(L_leaf,cxx+13.4,0.15,fz+0.14,1.4,2.2,0.22,0,0,0,0xdbe6cf);

      I(L_leaf,cxx+4.6,0.1,fz+0.14,1.0,1.5,0.2,0,0,0,0xffffff);

    } else if(s.mat==='shed'){

      const sp=tclone(plankTex,Math.max(1,Math.round(w/1.6)),Math.max(1,Math.round(h/0.9)));

      const m=new THREE.Mesh(new THREE.BoxGeometry(w,h,d),sm({map:sp,color:0x8e8468,roughness:.95},0.3));

      m.position.set(cxx,cyy,czz);world.add(addHit(m));

      const fz2=mx[2];

      /* 角柱 */

      [[mn[0],mn[2]],[mn[0],mx[2]],[mx[0],mn[2]],[mx[0],mx[2]]].forEach(function(cn){

        const cp=new THREE.Mesh(new THREE.BoxGeometry(0.14,h+0.04,0.14),woodDark);

        cp.position.set(cn[0],(h+0.04)/2,cn[1]);world.add(cp);

      });

      /* 双开仓门 */

      [-0.58,0.58].forEach(function(off,di){

        const dw=1.08,dh=1.82;

        const fr=new THREE.Mesh(new THREE.BoxGeometry(dw+0.16,dh+0.14,0.06),woodDark);

        fr.position.set(cxx+off,0.94,fz2+0.0);world.add(fr);

        const dm=new THREE.Mesh(new THREE.BoxGeometry(dw,dh,0.06),

          sm({map:tclone(plankTex,1,2),color:0x8a7a5a,roughness:.9},0.3));

        dm.position.set(cxx+off,0.94,fz2+0.05);world.add(dm);

        /* Z 斜撑 */

        const blen=Math.hypot(dw-0.2,dh-0.24);

        const br=new THREE.Mesh(new THREE.BoxGeometry(blen,0.085,0.04),woodDark);

        br.position.set(cxx+off,0.94,fz2+0.09);

        br.rotation.z=(di?-1:1)*Math.atan2(dh-0.24,dw-0.2);world.add(br);

        /* 合页 */

        [0.35,1.55].forEach(function(hy){

          const hg=new THREE.Mesh(new THREE.BoxGeometry(0.1,0.14,0.03),metalM);

          hg.position.set(cxx+off+(off<0?-dw/2:dw/2),hy,fz2+0.1);world.add(hg);

        });

        /* 把手 */

        const hd=new THREE.Mesh(new THREE.BoxGeometry(0.055,0.3,0.05),metalM);

        hd.position.set(cxx+(off<0?dw/2-0.13:-dw/2+0.13),1.0,fz2+0.1);world.add(hd);

      });

      /* 东侧面窗 */

      const swr=new THREE.Mesh(new THREE.BoxGeometry(0.08,0.9,1.0),trimM);

      swr.position.set(mx[0]+0.03,1.55,czz-0.4);world.add(swr);

      const swg=new THREE.Mesh(new THREE.BoxGeometry(0.1,0.72,0.82),glassM);

      swg.position.set(mx[0]+0.04,1.55,czz-0.4);world.add(swg);

      /* 瓦顶（双坡） */

      const rfT=tclone(shingleTex,2,1);

      const roofMat=sm({map:rfT,color:0x545a60,roughness:.95},0.4);

      const slope=Math.atan2(0.78,w/2+0.4);

      const slabLen=Math.hypot(w/2+0.4,0.78);

      [-1,1].forEach(function(sd){

        const slab=new THREE.Mesh(new THREE.BoxGeometry(slabLen,0.1,d+0.5),roofMat);

        slab.rotation.z=-sd*slope;

        slab.position.set(cxx+sd*(w/2+0.4)/2,h+0.42,czz);world.add(slab);

      });

      const rcap=new THREE.Mesh(new THREE.CylinderGeometry(0.09,0.09,d+0.56,8),

        new THREE.MeshStandardMaterial({color:0x43484e,roughness:.85}));

      rcap.rotation.x=Math.PI/2;rcap.position.set(cxx,h+0.84,czz);world.add(rcap);

      /* 山墙三角 */

      function gable(zpos){

        const g=new THREE.BufferGeometry();

        g.setAttribute('position',new THREE.Float32BufferAttribute([-w/2,0,0, w/2,0,0, 0,0.8,0],3));

        g.setAttribute('uv',new THREE.Float32BufferAttribute([0,0, 1,0, 0.5,1],2));

        g.computeVertexNormals();

        const gm=new THREE.Mesh(g,sm({map:tclone(plankTex,1.6,0.6),color:0x8e8468,roughness:.95,side:THREE.DoubleSide},0.3));

        gm.position.set(cxx,h,zpos);world.add(gm);

      }

      gable(fz2+0.02);gable(mn[2]-0.02);

      /* 靠墙工具：耙子 + 铲子 */

      const rHandle=new THREE.Mesh(new THREE.CylinderGeometry(0.022,0.022,1.6,6),woodDark);

      rHandle.position.set(mx[0]+0.16,0.82,czz+1.1);rHandle.rotation.z=0.24;world.add(rHandle);

      const rHead=new THREE.Mesh(new THREE.BoxGeometry(0.05,0.1,0.42),metalM);

      rHead.position.set(mx[0]+0.36,0.06,czz+1.1);world.add(rHead);

      const sHandle=new THREE.Mesh(new THREE.CylinderGeometry(0.022,0.022,1.35,6),woodDark);

      sHandle.position.set(mx[0]+0.18,0.72,czz+1.45);sHandle.rotation.z=0.2;world.add(sHandle);

      const sBlade=new THREE.Mesh(new THREE.BoxGeometry(0.04,0.3,0.22),metalM);

      sBlade.position.set(mx[0]+0.34,0.14,czz+1.45);world.add(sBlade);

      /* 花盆 */

      [[-0.5,0x9a6a58],[-0.15,0x8a7a62]].forEach(function(pl){

        const pot=new THREE.Mesh(new THREE.CylinderGeometry(0.14,0.11,0.26,10),

          new THREE.MeshStandardMaterial({color:pl[1],roughness:.9}));

        pot.position.set(cxx+pl[0],0.13,fz2+0.42);world.add(pot);

        I(L_flower,cxx+pl[0],0.2,fz2+0.42,0.5,0.44,0.5,rand(0,3),0,0,0xffffff);

      });

    } else if(s.mat==='shedroof'){

      /* 屋顶已在 shed 分支里建 */

    } else if(s.mat==='truck'){

      const paintM=sm({map:mkTex(texTruckPaint(s.tint||'#6c7c8a'),1,1),roughness:.62,metalness:.25},0.25);

      const tireM=new THREE.MeshStandardMaterial({color:0x131415,roughness:.9});

      const hubM=new THREE.MeshStandardMaterial({color:0x9a9a92,roughness:.4,metalness:.6});

      /* 车轮（材质数组：胎面 + 轮毂端面） */

      const wheelGeo=new THREE.CylinderGeometry(0.42,0.42,0.28,14);

      [[mn[0]+1.25,0],[mx[0]-1.35,0]].forEach(function(wp){

        [-1,1].forEach(function(sd){

          const wl=new THREE.Mesh(wheelGeo,[tireM,hubM,hubM]);

          wl.rotation.x=Math.PI/2;wl.position.set(wp[0],0.42,czz+sd*0.82);world.add(wl);

        });

      });

      /* 底盘 */

      const chassis=new THREE.Mesh(new THREE.BoxGeometry(4.4,0.32,1.5),darkPlastic);

      chassis.position.set(cxx,0.64,czz);world.add(chassis);

      /* 驾驶室下半 */

      const bodyLow=new THREE.Mesh(chamferBox(2.0,0.64,1.62,0.04),paintM);

      bodyLow.position.set(mn[0]+1.25,0.98,czz);world.add(addHit(bodyLow));

      /* 驾驶室上半 */

      const cab=new THREE.Mesh(chamferBox(1.62,0.62,1.5,0.05),paintM);

      cab.position.set(mn[0]+1.28,1.42,czz);world.add(addHit(cab));

      /* 挡风玻璃 + 侧窗 */

      const wsM=new THREE.MeshStandardMaterial({color:0x1c2a34,roughness:.2,metalness:.5});

      const ws=new THREE.Mesh(new THREE.BoxGeometry(0.05,0.44,1.3),wsM);

      ws.position.set(mn[0]+0.47,1.44,czz);world.add(ws);

      [-1,1].forEach(function(sd){

        const sw=new THREE.Mesh(new THREE.BoxGeometry(1.1,0.42,0.05),wsM);

        sw.position.set(mn[0]+1.32,1.44,czz+sd*0.74);world.add(sw);

      });

      const cabRoof=new THREE.Mesh(new THREE.BoxGeometry(1.72,0.08,1.56),paintM);

      cabRoof.position.set(mn[0]+1.28,1.77,czz);world.add(cabRoof);

      /* 货斗 */

      const bedFloor=new THREE.Mesh(new THREE.BoxGeometry(2.42,0.12,1.62),paintM);

      bedFloor.position.set(mx[0]-1.34,1.1,czz);world.add(addHit(bedFloor));

      [-1,1].forEach(function(sd){

        const bw=new THREE.Mesh(new THREE.BoxGeometry(2.42,0.48,0.08),paintM);

        bw.position.set(mx[0]-1.34,1.36,czz+sd*0.78);world.add(bw);

      });

      const tail=new THREE.Mesh(new THREE.BoxGeometry(0.08,0.48,1.62),paintM);

      tail.position.set(mx[0]-0.06,1.36,czz);world.add(tail);

      /* 保险杠 */

      const bumpM=new THREE.MeshStandardMaterial({color:0x70767c,roughness:.4,metalness:.7});

      const bf=new THREE.Mesh(new THREE.BoxGeometry(0.14,0.2,1.7),bumpM);

      bf.position.set(mn[0]+0.04,0.62,czz);world.add(bf);

      const br=new THREE.Mesh(new THREE.BoxGeometry(0.14,0.2,1.7),bumpM);

      br.position.set(mx[0]-0.04,0.62,czz);world.add(br);

      /* 车灯 + 格栅 */

      const hlM=new THREE.MeshStandardMaterial({color:0xd8d3bc,roughness:.35,emissive:0xfff2cc,emissiveIntensity:.35});

      [-1,1].forEach(function(sd){

        const hl=new THREE.Mesh(new THREE.BoxGeometry(0.06,0.16,0.26),hlM);

        hl.position.set(mn[0]+0.02,0.98,czz+sd*0.56);world.add(hl);

        const mk=new THREE.Mesh(new THREE.BoxGeometry(0.12,0.16,0.2),darkPlastic);

        mk.position.set(mn[0]+0.66,1.4,czz+sd*0.87);world.add(mk);

      });

      const grille=new THREE.Mesh(new THREE.BoxGeometry(0.05,0.2,0.62),darkPlastic);

      grille.position.set(mn[0]+0.015,0.93,czz);world.add(grille);

      /* 货斗里的木箱 + 蓝桶 */

      const cr1=new THREE.Mesh(new THREE.BoxGeometry(0.66,0.6,0.66),sm({map:crateTex,color:0xb89a6c,roughness:.9},0.3));

      cr1.position.set(mx[0]-1.95,1.5,czz);world.add(cr1);

      const cr2=new THREE.Mesh(new THREE.BoxGeometry(0.5,0.44,0.5),sm({map:crateTex,color:0xa89068,roughness:.9},0.3));

      cr2.position.set(mx[0]-1.5,1.42,czz+0.28);cr2.rotation.y=0.3;world.add(cr2);

      const barrel=new THREE.Mesh(new THREE.CylinderGeometry(0.25,0.25,0.66,12),

        new THREE.MeshStandardMaterial({color:0x3f6482,roughness:.6}));

      barrel.position.set(mx[0]-0.78,1.55,czz-0.1);world.add(barrel);

    } else if(s.mat==='table'){

      const tp=tclone(plankTex,1,Math.max(1,Math.round(d/1.2)));

      const topM=sm({map:tp,color:0x9a7a52,roughness:.9},0.3);

      [-0.32,0,0.32].forEach(function(off){

        const pl=new THREE.Mesh(new THREE.BoxGeometry(0.3,0.07,d+0.16),topM);

        pl.position.set(cxx+off,0.78,czz);world.add(addHit(pl));

      });

      const legM=new THREE.MeshStandardMaterial({color:0x5a4a36,roughness:.9});

      [-1,1].forEach(function(ez){

        const lz=czz+ez*(d/2-0.22);

        [-1,1].forEach(function(sx){

          const leg=new THREE.Mesh(new THREE.BoxGeometry(0.09,0.88,0.09),legM);

          leg.position.set(cxx+sx*0.26,0.4,lz);leg.rotation.z=sx*0.3;world.add(leg);

        });

        const bar=new THREE.Mesh(new THREE.BoxGeometry(0.72,0.08,0.08),legM);

        bar.position.set(cxx,0.44,lz);world.add(bar);

      });

      [-1,1].forEach(function(sx){

        const bx=cxx+sx*0.82;

        const bench=new THREE.Mesh(new THREE.BoxGeometry(0.32,0.06,d+0.08),topM);

        bench.position.set(bx,0.45,czz);world.add(bench);

        [-1,1].forEach(function(ez){

          const bl=new THREE.Mesh(new THREE.BoxGeometry(0.07,0.45,0.07),legM);

          bl.position.set(bx-sx*0.08,0.22,czz+ez*(d/2-0.22));world.add(bl);

        });

      });

    } else if(s.mat==='swing'){

      const frameM=sm({map:tclone(plankTex,1,2),color:0x4f6e58,roughness:.8},0.25);

      const topY=2.25;

      [-1,1].forEach(function(ez){

        const az=czz+ez*(d/2-0.2);

        [-1,1].forEach(function(sx){

          const leg=new THREE.Mesh(new THREE.BoxGeometry(0.09,topY+0.1,0.09),frameM);

          leg.position.set(cxx+sx*0.42,topY/2,az);

          leg.rotation.z=sx*0.22;world.add(leg);

        });

      });

      const beam=new THREE.Mesh(new THREE.BoxGeometry(0.12,0.12,d+0.1),frameM);

      beam.position.set(cxx,topY,czz);world.add(addHit(beam));

      [-0.36,0.36].forEach(function(sz2){

        const swz=czz+sz2;

        [-1,1].forEach(function(sx){

          const rope=new THREE.Mesh(new THREE.CylinderGeometry(0.014,0.014,1.28,5),metalM);

          rope.position.set(cxx+sx*0.2,1.58,swz);world.add(rope);

        });

        const seat=new THREE.Mesh(new THREE.BoxGeometry(0.46,0.05,0.24),

          new THREE.MeshStandardMaterial({color:0x8a5a3a,roughness:.9}));

        seat.position.set(cxx,0.92,swz);world.add(seat);

      });

    } else if(s.mat==='planter'){

      const pt=tclone(plankTex,Math.max(1,Math.round(w/1.4)),1);

      const m=new THREE.Mesh(chamferBox(w,h,d,0.02),sm({map:pt,color:0x9a7c56,roughness:.92},0.3));

      m.position.set(cxx,cyy,czz);world.add(addHit(m));

      const capM=new THREE.MeshStandardMaterial({color:0x7a6244,roughness:.9});

      [-1,1].forEach(function(sz2){

        const c1=new THREE.Mesh(new THREE.BoxGeometry(w+0.12,0.07,0.12),capM);

        c1.position.set(cxx,cyy+h/2+0.02,czz+sz2*(d/2-0.05));world.add(c1);

      });

      [-1,1].forEach(function(sx){

        const c2=new THREE.Mesh(new THREE.BoxGeometry(0.12,0.07,d),capM);

        c2.position.set(cxx+sx*(w/2-0.05),cyy+h/2+0.02,czz);world.add(c2);

      });

      const soil=new THREE.Mesh(new THREE.BoxGeometry(w-0.25,0.08,d-0.25),

        new THREE.MeshStandardMaterial({color:0x35291d,roughness:1}));

      soil.position.set(cxx,h+0.03,czz);world.add(soil);

      for(let k=0;k<5;k++){

        const fx=cxx+(k-2)*0.72;

        I(L_flower,fx,h+0.05,czz+rand(-0.12,0.12),rand(0.68,0.9),rand(0.55,0.78),rand(0.68,0.9),rand(-0.5,0.5),0,0,0xffffff);

        I(L_leaf,fx+0.22,h+0.02,czz-0.08,rand(0.7,0.95),rand(0.4,0.55),rand(0.7,0.95),rand(0,1.6),0,0,0xdbe4cf);

      }

    } else if(s.mat==='firewood'){

      /* 木架 */

      const rkM=woodDark;

      [[-1,-1],[-1,1],[1,-1],[1,1]].forEach(function(q){

        const p=new THREE.Mesh(new THREE.BoxGeometry(0.09,h+0.24,0.09),rkM);

        p.position.set(cxx+q[0]*(w/2-0.05),(h+0.24)/2,czz+q[1]*(d/2-0.05));world.add(p);

      });

      const pallet=new THREE.Mesh(new THREE.BoxGeometry(w,0.08,d),darkPlastic);

      pallet.position.set(cxx,0.05,czz);world.add(pallet);

      [-1,1].forEach(function(sx){

        const rail=new THREE.Mesh(new THREE.BoxGeometry(0.07,0.07,d),rkM);

        rail.position.set(cxx+sx*(w/2-0.05),h+0.22,czz);world.add(rail);

      });

      /* 圆木堆（实例化）：沿 z 横放，断面朝院子 */

      const lr=0.1,llen=0.66;

      for(let j=0;j<4;j++){

        const y0=0.15+j*0.175;

        for(let i2=0;i2<9;i2++){

          if((j===3&&(i2===0||i2===8))||(j===2&&(i2===5||i2===6)&&Math.random()<0.7)) continue;

          const px=mn[0]+0.26+i2*0.212+(j%2?0.106:0);

          if(Math.random()<0.12) continue;

          const cz0=czz+0.04+rand(-0.05,0.05);

          const rr=lr*rand(0.86,1.08);

          I(L_log,px,y0,cz0,rr,llen,rr,0,Math.PI/2,0,0xffffff);

          I(L_logEnd,px,y0,cz0+llen/2+0.004,rr,rr,1,0,0,0,0xffffff);

        }

      }

      /* 砧桩 + 斧头 */

      const stump=new THREE.Mesh(new THREE.CylinderGeometry(0.2,0.22,0.34,12),barkMat);

      stump.position.set(mx[0]+0.5,0.17,czz+0.15);world.add(stump);

      const axeH=new THREE.Mesh(new THREE.CylinderGeometry(0.022,0.026,0.72,6),woodDark);

      axeH.position.set(mx[0]+0.44,0.68,czz+0.15);axeH.rotation.z=0.5;world.add(axeH);

      const axeB=new THREE.Mesh(new THREE.BoxGeometry(0.15,0.18,0.04),metalM);

      axeB.position.set(mx[0]+0.24,0.36,czz+0.15);axeB.rotation.z=0.5;world.add(axeB);

    } else if(s.mat==='toybox'){

      const tt=tclone(plankTex,2,1);

      const m=new THREE.Mesh(chamferBox(w,h,d,0.03),sm({map:tt,color:0x6a8a9e,roughness:.75},0.25));

      m.position.set(cxx,cyy,czz);world.add(addHit(m));

      const lid=new THREE.Mesh(new THREE.BoxGeometry(w+0.08,0.06,d+0.08),

        new THREE.MeshStandardMaterial({color:0x4a6b80,roughness:.7}));

      lid.rotation.x=0.5;

      lid.position.set(cxx,h+(d/2)*Math.sin(0.5)+0.02,mn[2]+(d/2)*Math.cos(0.5));world.add(lid);

      /* 条纹球 + 积木 */

      const tb=new THREE.Mesh(new THREE.SphereGeometry(0.17,12,10),

        new THREE.MeshStandardMaterial({map:tclone(stripeTex,2,1),roughness:.55}));

      tb.position.set(cxx-0.25,0.17,czz+0.95);world.add(tb);

      [[0.5,0xb06a5a],[0.82,0xc9b07a],[0.4,0x6a8a7a]].forEach(function(bk,i3){

        const bl=new THREE.Mesh(new THREE.BoxGeometry(0.19,0.19,0.19),

          new THREE.MeshStandardMaterial({color:bk[1],roughness:.8}));

        bl.position.set(mx[0]+0.25+ (i3%2)*0.22,0.095,czz-0.3-i3*0.24);

        bl.rotation.y=rand(-0.4,0.4);world.add(bl);

      });

    } else if(s.mat==='bbq'){

      const bbqM=new THREE.MeshStandardMaterial({color:0x1d2023,roughness:.45,metalness:.55});

      const bowl=new THREE.Mesh(new THREE.SphereGeometry(0.46,16,10,0,TAU,Math.PI/2,Math.PI/2),bbqM);

      bowl.position.set(cxx,0.92,czz);world.add(addHit(bowl));

      const grate=new THREE.Mesh(new THREE.CylinderGeometry(0.42,0.42,0.02,18),

        new THREE.MeshStandardMaterial({color:0x9aa0a4,roughness:.4,metalness:.65}));

      grate.position.set(cxx,0.93,czz);world.add(grate);

      const rimB=new THREE.Mesh(new THREE.TorusGeometry(0.455,0.028,6,22),bbqM);

      rimB.rotation.x=Math.PI/2;rimB.position.set(cxx,0.92,czz);world.add(rimB);

      const legB=new THREE.MeshStandardMaterial({color:0x2a2d30,roughness:.5,metalness:.6});

      for(let k=0;k<3;k++){

        const a=k*2.094+0.5;

        const leg=new THREE.Mesh(new THREE.CylinderGeometry(0.024,0.024,0.56,6),legB);

        leg.position.set(cxx+Math.cos(a)*0.34,0.26,czz+Math.sin(a)*0.34);world.add(leg);

      }

      const ash=new THREE.Mesh(new THREE.CylinderGeometry(0.18,0.14,0.08,12),legB);

      ash.position.set(cxx,0.1,czz);world.add(ash);

      [-1,1].forEach(function(sx){

        const shelf=new THREE.Mesh(new THREE.BoxGeometry(0.4,0.035,0.5),legB);

        shelf.position.set(cxx+sx*0.62,0.92,czz);world.add(shelf);

      });

      const tank=new THREE.Mesh(new THREE.CylinderGeometry(0.15,0.15,0.42,12),

        new THREE.MeshStandardMaterial({color:0xc0563f,roughness:.6}));

      tank.position.set(cxx+0.66,0.21,czz+0.34);world.add(tank);

    } else if(s.mat==='bin'){

      const n=i;

      const lidCol=(n%2===0)?0x30363b:0x3d5f7c;

      const binM=new THREE.MeshStandardMaterial({color:0x3a4146,roughness:.7,metalness:.15});

      const m=new THREE.Mesh(new THREE.CylinderGeometry(0.42,0.35,0.92,16),binM);

      m.position.set(cxx,cyy,czz);world.add(addHit(m));

      const lid=new THREE.Mesh(new THREE.CylinderGeometry(0.45,0.45,0.07,16),

        new THREE.MeshStandardMaterial({color:lidCol,roughness:.65}));

      lid.position.set(cxx,cyy+h/2+0.035,czz);world.add(lid);

      [0.3,0.56].forEach(function(yy){

        const tg=new THREE.Mesh(new THREE.TorusGeometry(0.395,0.014,5,18),darkPlastic);

        tg.rotation.x=Math.PI/2;tg.position.set(cxx,yy,czz);world.add(tg);

      });

      [-1,1].forEach(function(sx){

        const hd=new THREE.Mesh(new THREE.BoxGeometry(0.07,0.05,0.06),darkPlastic);

        hd.position.set(cxx+sx*0.42,0.84,czz);world.add(hd);

      });

    } else {

      const m=new THREE.Mesh(new THREE.BoxGeometry(w,h,d),

        new THREE.MeshStandardMaterial({color:0x8a8a80,roughness:.9}));

      m.position.set(cxx,cyy,czz);world.add(addHit(m));

    }

  }



  /* ============ 房根花坛 ============ */

  [[-11.2,-4.8],[4.8,11.2]].forEach(function(rg){

    const fw=rg[1]-rg[0], fx0=(rg[0]+rg[1])/2;

    const soil=new THREE.Mesh(new THREE.BoxGeometry(fw,0.13,0.72),

      new THREE.MeshStandardMaterial({color:0x33281c,roughness:1}));

    soil.position.set(houseCxx+fx0,0.05,houseFz+0.42);world.add(soil);

    const ed=new THREE.Mesh(new THREE.BoxGeometry(fw+0.1,0.09,0.09),

      new THREE.MeshStandardMaterial({color:0x8a8478,roughness:.9}));

    ed.position.set(houseCxx+fx0,0.09,houseFz+0.08+0.78);world.add(ed);

    for(let k=0;k<6;k++){

      const px=houseCxx+rg[0]+0.45+k*(fw-0.9)/5;

      I(L_flower,px,0.12,houseFz+0.42+rand(-0.14,0.14),rand(0.55,0.8),rand(0.42,0.62),rand(0.55,0.8),rand(0,1.6),0,0,0xffffff);

      I(L_leaf,px+0.12,0.1,houseFz+0.38,rand(0.5,0.72),rand(0.3,0.45),rand(0.5,0.72),rand(0,1.6),0,0,0xc9d6bd);

    }

  });



  /* ============ 草簇（实例化，跳过硬物） ============ */

  let placed=0,tries=0;

  while(placed<260 && tries<2600){

    tries++;

    const px=rand(-15.4,15.4), pz=rand(-16.2,17.3);

    if(Math.abs(px)<0.95) continue;                           /* 小径 */

    if(px*px+(pz+4)*(pz+4)<3.4*3.4) continue;               /* 露台 */

    if((px-poolC.x)*(px-poolC.x)+(pz-poolC.z)*(pz-poolC.z)<2.75*2.75) continue; /* 泳池 */

    let bad=false;

    for(let k=0;k<solids.length;k++){

      const s2=solids[k];

      if(s2.mat==='fence') continue;

      const m2=0.42;

      if(px>s2.min[0]-m2 && px<s2.max[0]+m2 && pz>s2.min[2]-m2 && pz<s2.max[2]+m2){bad=true;break;}

    }

    if(bad) continue;

    if(px>houseCxx+4.4 && px<houseCxx+12 && pz>houseFz && pz<houseFz+1.3) continue;

    if(px<houseCxx-4.4 && px>houseCxx-12 && pz>houseFz && pz<houseFz+1.3) continue;

    const sc=rand(0.34,0.72);

    I(L_tuft,px,-0.01,pz,sc,sc*rand(1.0,1.4),sc,rand(0,3.14),0,0,[0xffffff,0xdfe8d2,0xcfdcc2,0xeef4e2][placed%4]);

    placed++;

  }



  /* ============ 院外树 + 灌木 ============ */

  const treeTints=[0xffffff,0xe2ead2,0xcfd8c2,0xc0cbb4];

  function addTree(tx,tz,th,tr){

    I(L_trunk,tx,th/2,tz,tr,th,tr,0,0,0,0xffffff);

    I(L_trunk,tx+tr*0.5,th+0.1,tz,tr*0.5,1.3,tr*0.5,rand(0,3),0,rand(-0.8,-0.6)*0+(-0.85),0,0xffffff);

    I(L_trunk,tx-tr*0.45,th+0.25,tz+tr*0.3,tr*0.45,1.15,tr*0.45,rand(0,3),0,0.9,0,0xffffff);

    I(L_core,tx,th+0.85,tz,1.6,1.15,1.6,0,0,0,treeTints[Math.floor(rand(0,4))]);

    for(let k=0;k<4;k++){

      const a=k*1.57+rand(-0.4,0.4);

      const cw=rand(2.4,3.5);

      I(L_leaf,tx+Math.cos(a)*0.85,th+rand(-0.1,0.9),tz+Math.sin(a)*0.85,cw,cw*rand(0.7,0.9),cw,rand(0,3.14),0,0,treeTints[(k+1)%4]);

    }

  }

  [[18.4,3.0,3.4,0.34],[19.6,-8.5,3.8,0.38],[-19.6,-1.5,3.6,0.34],[-20.2,9.0,4.0,0.4],

   [-19.0,20.5,3.4,0.32],[8.5,21.2,3.8,0.36],[-4.0,22.0,3.6,0.34],[17.8,14.5,3.7,0.36],

   [-8.0,-26.5,4.4,0.4],[6.5,-27.0,4.8,0.42],[24.5,-18.0,4.2,0.38],[-24.0,-15.0,4.0,0.36]

  ].forEach(function(t){addTree(t[0],t[1],t[2],t[3]);});

  /* 灌木带（贴围栏内侧） */

  [[14.6,-15.5],[14.7,-10.5],[14.6,-3.5],[14.7,3.5],[14.6,13.5],[9.5,16.9],[-4.5,16.9],[-14.6,16.2],[-14.7,-12.5]].forEach(function(bp,i4){

    for(let k=0;k<2;k++){

      const bw=rand(1.1,1.6);

      I(L_leaf,bp[0]+rand(-0.2,0.2),0.0,bp[1]+rand(-0.25,0.25),bw,bw*0.72,bw,rand(0,3.14),0,0,treeTints[(i4+k)%4]);

    }

  });



  /* ============ 邻居房 + 电线杆 ============ */

  function neighbor(nx,nz,nw,nh,nd,tint){

    const bm=sm({map:tclone(sideTex,Math.max(2,Math.round(nw/4)),2),color:tint,roughness:.95},0.25);

    const b=new THREE.Mesh(new THREE.BoxGeometry(nw,nh,nd),bm);

    b.position.set(nx,nh/2,nz);world.add(b);

    const rf=new THREE.Mesh(new THREE.BoxGeometry(nw+0.8,0.22,nd*0.8),

      new THREE.MeshStandardMaterial({map:tclone(shingleTex,3,2),color:0x4a4f56,roughness:.95}));

    rf.rotation.x=0.3;rf.position.set(nx,nh+0.55,nz);world.add(rf);

    const cim=new THREE.Mesh(new THREE.BoxGeometry(0.6,1.6,0.5),

      sm({map:tclone(brickTex,1,2),color:0x8a8078,roughness:.95},0.25));

    cim.position.set(nx+nw*0.28,nh+1.0,nz-0.4);world.add(cim);

    [-0.22*nw,0.18*nw].forEach(function(ox){

      const w1=new THREE.Mesh(new THREE.BoxGeometry(1.0,0.9,0.08),

        new THREE.MeshStandardMaterial({color:0x2a2e30,roughness:.4,metalness:.3,emissive:0x6a5a30,emissiveIntensity:.35}));

      w1.position.set(nx+ox,nh*0.62,nz+nd/2+0.02);world.add(w1);

    });

  }

  neighbor(25.0,-3.0,8.0,4.6,9.0,0x9a9284);

  neighbor(-26.0,1.0,9.0,4.2,8.0,0x948c7e);

  neighbor(-2.0,27.5,10.0,4.4,8.0,0x9c9488);

  neighbor(24.5,21.0,7.0,4.4,8.0,0x928a7c);



  const poleM=new THREE.MeshStandardMaterial({color:0x4a4034,roughness:.92});

  const wireM=new THREE.LineBasicMaterial({color:0x2a2a2a,transparent:true,opacity:.65});

  function addUtilityPole(px,pz){

    const p=new THREE.Mesh(new THREE.CylinderGeometry(0.12,0.17,7.6,8),poleM);

    p.position.set(px,3.8,pz);world.add(p);

    [6.9,6.4].forEach(function(yy){

      const arm=new THREE.Mesh(new THREE.BoxGeometry(2.0,0.11,0.11),poleM);

      arm.position.set(px,yy,pz);world.add(arm);

    });

  }

  function addWire(a,b,sag,n){

    const pts=[];

    for(let i5=0;i5<=n;i5++){

      const t=i5/n;

      pts.push(new THREE.Vector3(a[0]+(b[0]-a[0])*t, a[1]+(b[1]-a[1])*t-Math.sin(Math.PI*t)*sag, a[2]+(b[2]-a[2])*t));

    }

    const g=new THREE.BufferGeometry().setFromPoints(pts);

    const ln=new THREE.Line(g,wireM);world.add(ln);

  }

  addUtilityPole(19.4,-6.0);addUtilityPole(19.4,9.0);

  addWire([18.4,6.9,-6.0],[18.4,6.9,9.0],0.55,10);

  addWire([20.4,6.9,-6.0],[20.4,6.9,9.0],0.55,10);

  addWire([19.4,6.7,9.0],[19.4,6.7,25.0],0.7,10);

  addWire([19.4,6.5,-6.0],[25.0,4.9,-4.0],0.4,6);



  /* ============ 串灯 ============ */

  function stringLights(a,b,sag,n){

    const pts=[];

    for(let i6=0;i6<=n;i6++){

      const t=i6/n;

      pts.push(new THREE.Vector3(a[0]+(b[0]-a[0])*t, a[1]+(b[1]-a[1])*t-Math.sin(Math.PI*t)*sag, a[2]+(b[2]-a[2])*t));

    }

    const ln=new THREE.Line(new THREE.BufferGeometry().setFromPoints(pts),wireM);world.add(ln);

    for(let i7=1;i7<n;i7++){

      I(L_bulb,pts[i7].x,pts[i7].y-0.07,pts[i7].z,1,1,1,0,0,0,0xffffff);

    }

  }

  stringLights([-12.0,3.35,houseFz+0.06],[15.95,2.45,-1.62],1.15,26);

  stringLights([5.4,3.2,houseFz+0.06],[15.95,2.45,1.7],0.7,12);



  /* ============ 门柱提灯 ============ */

  addLantern(16.0,2.34,1.72);

  fixtures.push({p:new THREE.Vector3(15.75,2.32,1.72),c:0xffd8a6,i:14,d:11});

  addLantern(2.0,2.34,17.72);

  fixtures.push({p:new THREE.Vector3(2.0,2.32,17.4),c:0xffd8a6,i:14,d:11});

  /* 西侧车道灯 */

  const driveLamp=new THREE.Mesh(new THREE.BoxGeometry(0.2,0.26,0.2),darkPlastic);

  driveLamp.position.set(-15.4,2.36,12.4);world.add(driveLamp);

  const driveBulb=new THREE.Mesh(new THREE.SphereGeometry(0.09,8,6),MAT.bulb);

  driveBulb.position.set(-15.4,2.3,12.5);world.add(driveBulb);

  fixtures.push({p:new THREE.Vector3(-15.3,2.3,12.6),c:0xffd0a0,i:20,d:12});

  /* 露台提灯 */

  fixtures.push({p:new THREE.Vector3(ux-0.35,1.05,uz+0.15),c:0xffca88,i:10,d:7});



  /* ============ 实例化批量提交 ============ */

  const _o=new THREE.Object3D();

  const _col=new THREE.Color();

  function instMesh(geo,mat,arr){

    if(!arr.length)return;

    const im=new THREE.InstancedMesh(geo,mat,arr.length);

    for(let i8=0;i8<arr.length;i8++){

      const it=arr[i8];

      _o.position.set(it.p[0],it.p[1],it.p[2]);

      _o.rotation.set(it.rx,it.ry,it.rz);

      _o.scale.set(it.s[0],it.s[1],it.s[2]);

      _o.updateMatrix();

      im.setMatrixAt(i8,_o.matrix);

      im.setColorAt(i8,_col.set(it.c));

    }

    im.instanceMatrix.needsUpdate=true;

    if(im.instanceColor)im.instanceColor.needsUpdate=true;

    im.frustumCulled=false;

    world.add(im);

  }

  const cardUnit=cardGeo(1,1);

  instMesh(cardUnit,tuftMat,L_tuft);

  instMesh(cardUnit,leafMat,L_leaf);

  instMesh(cardUnit,flowerMat,L_flower);

  instMesh(new THREE.BoxGeometry(1,1,1),

    sm({map:tclone(plankTex,1,3),color:0x8a7a62,roughness:.9},0.25),L_post);

  instMesh(new THREE.ConeGeometry(1,1,4),

    new THREE.MeshStandardMaterial({color:0x6e6250,roughness:.9}),L_cap);

  instMesh(new THREE.SphereGeometry(0.055,6,4),

    new THREE.MeshStandardMaterial({color:0xffe2a8,roughness:.4,emissive:0xffc978,emissiveIntensity:1.25}),L_bulb);

  instMesh(new THREE.CylinderGeometry(1,1,1,8),

    new THREE.MeshStandardMaterial({map:barkTex,roughness:.95,color:0xa89070}),L_log);

  (function(){

    const endC=cvs(64,64),ex=endC.getContext('2d');

    ex.fillStyle='#b08a5c';ex.beginPath();ex.arc(32,32,30,0,TAU);ex.fill();

    for(let r2=27;r2>2;r2-=4){

      ex.strokeStyle='rgba(110,78,44,'+(0.35+Math.random()*0.3)+')';

      ex.lineWidth=1.4;ex.beginPath();ex.arc(32+rand(-1,1),32+rand(-1,1),r2,0,TAU);ex.stroke();

    }

    ex.fillStyle='rgba(70,48,26,0.5)';ex.beginPath();ex.arc(32,32,2.4,0,TAU);ex.fill();

    instMesh(new THREE.CircleGeometry(1,16),

      new THREE.MeshStandardMaterial({map:mkTex(endC,1,1),roughness:.95,color:0xffffff}),L_logEnd);

  })();

  instMesh(new THREE.BoxGeometry(1.5,0.06,1.05),tileMat,L_tile);

  instMesh(new THREE.CylinderGeometry(1,1,1,6),barkMat,L_trunk);

  instMesh(new THREE.SphereGeometry(1,6,4),

    new THREE.MeshStandardMaterial({color:0x36452e,roughness:1}),L_core);
    }
  };
})();
