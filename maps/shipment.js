/* maps/shipment.js — 集装箱货场：地图数据 + 建造（原 index.html buildShipmentScene）
   经典脚本：加载后注册到 window.__MAP_MODULES__['shipment']。
   data 喂 mapkit.makeMap；build(ctx) 只加视觉，碰撞始终走 MAP.obstacles。 */
(function () {
  "use strict";
  var M = (window.__MAP_MODULES__ = window.__MAP_MODULES__ || {});
  M["shipment"] = {
    id: "shipment",
    version: 1,
    data: {"version":1,"id":"shipment","name":"Shipment","env":{"background":"#9facb8","fog":{"color":"#aab6c1","density":0.013},"ambient":{"color":"#b9c4ce","intensity":0.95},"hemi":{"sky":"#d6e0e8","ground":"#565248","intensity":1.0}},"play":{"playerBounds":{"minX":-23.0,"maxX":23.0,"minZ":-23.0,"maxZ":23.0},"enemyBounds":{"minX":-23.0,"maxX":23.0,"minZ":-23.0,"maxZ":23.0},"playerSpawn":{"x":0.0,"y":0.0,"z":20.5},"floor":{"bands":[{"to":1000000000.0,"y":0}]},"obstacles":[{"type":"box","minX":-18.25,"maxX":-15.75,"minZ":-18.75,"maxZ":-6.25},{"type":"box","minX":-18.25,"maxX":-15.75,"minZ":-6.25,"maxZ":6.25},{"type":"box","minX":-18.25,"maxX":-15.75,"minZ":6.25,"maxZ":18.75},{"type":"box","minX":15.75,"maxX":18.25,"minZ":-18.75,"maxZ":-6.25},{"type":"box","minX":15.75,"maxX":18.25,"minZ":-6.25,"maxZ":6.25},{"type":"box","minX":15.75,"maxX":18.25,"minZ":6.25,"maxZ":18.75},{"type":"box","minX":-5.25,"maxX":-2.75,"minZ":-14.25,"maxZ":-1.75},{"type":"box","minX":2.75,"maxX":5.25,"minZ":-14.25,"maxZ":-1.75},{"type":"box","minX":-5.25,"maxX":-2.75,"minZ":1.75,"maxZ":14.25},{"type":"box","minX":2.75,"maxX":5.25,"minZ":1.75,"maxZ":14.25},{"type":"box","minX":-9.2,"maxX":-7.8,"minZ":-6.7,"maxZ":-5.3},{"type":"box","minX":7.8,"maxX":9.2,"minZ":5.3,"maxZ":6.7},{"type":"box","minX":-9.2,"maxX":-7.8,"minZ":5.3,"maxZ":6.7},{"type":"box","minX":7.8,"maxX":9.2,"minZ":-6.7,"maxZ":-5.3},{"type":"box","minX":-11.7,"maxX":-10.3,"minZ":-0.7,"maxZ":0.7},{"type":"box","minX":10.3,"maxX":11.7,"minZ":-0.7,"maxZ":0.7},{"type":"circle","x":-11.0,"z":-16.5,"r":0.42},{"type":"circle","x":-9.8,"z":-16.5,"r":0.42},{"type":"circle","x":11.0,"z":16.5,"r":0.42},{"type":"circle","x":9.8,"z":16.5,"r":0.42},{"type":"circle","x":-6.5,"z":-2.5,"r":0.42},{"type":"circle","x":6.5,"z":2.5,"r":0.42},{"type":"circle","x":-14.5,"z":0.0,"r":0.42},{"type":"circle","x":14.5,"z":0.0,"r":0.42}],"spawnZones":[{"name":"north","rect":{"minX":-20.0,"maxX":20.0,"minZ":-23.2,"maxZ":-19.4},"weight":2},{"name":"south-west","rect":{"minX":-20.0,"maxX":-9.0,"minZ":19.4,"maxZ":23.2},"weight":1},{"name":"south-east","rect":{"minX":9.0,"maxX":20.0,"minZ":19.4,"maxZ":23.2},"weight":1},{"name":"west","rect":{"minX":-23.2,"maxX":-19.6,"minZ":-15.0,"maxZ":15.0},"weight":1},{"name":"east","rect":{"minX":19.6,"maxX":23.2,"minZ":-15.0,"maxZ":15.0},"weight":1}]},"visual":{"bounds":{"minX":-23.5,"maxX":23.5,"minZ":-23.5,"maxZ":23.5},"solids":[{"min":[-18.25,0.0,-18.75],"max":[-15.75,2.6,-6.25],"mat":"container","tint":"#5b6b3f","orient":"z"},{"min":[-18.25,0.0,-6.25],"max":[-15.75,2.6,6.25],"mat":"container","tint":"#8a3a2a","orient":"z"},{"min":[-18.25,0.0,6.25],"max":[-15.75,2.6,18.75],"mat":"container","tint":"#2f4f66","orient":"z"},{"min":[15.75,0.0,-18.75],"max":[18.25,2.6,-6.25],"mat":"container","tint":"#3f5a3f","orient":"z"},{"min":[15.75,0.0,-6.25],"max":[18.25,2.6,6.25],"mat":"container","tint":"#7a6a3a","orient":"z"},{"min":[15.75,0.0,6.25],"max":[18.25,2.6,18.75],"mat":"container","tint":"#6a4a2a","orient":"z"},{"min":[-5.25,0.0,-14.25],"max":[-2.75,2.6,-1.75],"mat":"container","tint":"#8a3a2a","orient":"z"},{"min":[2.75,0.0,-14.25],"max":[5.25,2.6,-1.75],"mat":"container","tint":"#2f4f66","orient":"z"},{"min":[-5.25,0.0,1.75],"max":[-2.75,2.6,14.25],"mat":"container","tint":"#3f5a3f","orient":"z"},{"min":[2.75,0.0,1.75],"max":[5.25,2.6,14.25],"mat":"container","tint":"#5b6b3f","orient":"z"},{"min":[-9.2,0.0,-6.7],"max":[-7.8,1.4,-5.3],"mat":"crate"},{"min":[7.8,0.0,5.3],"max":[9.2,1.4,6.7],"mat":"crate"},{"min":[-9.2,0.0,5.3],"max":[-7.8,1.4,6.7],"mat":"crate"},{"min":[7.8,0.0,-6.7],"max":[9.2,1.4,-5.3],"mat":"crate"},{"min":[-11.7,0.0,-0.7],"max":[-10.3,1.4,0.7],"mat":"crate"},{"min":[10.3,0.0,-0.7],"max":[11.7,1.4,0.7],"mat":"crate"},{"min":[-11.42,0.0,-16.92],"max":[-10.58,1.1,-16.08],"mat":"barrel"},{"min":[-10.22,0.0,-16.92],"max":[-9.38,1.1,-16.08],"mat":"barrel"},{"min":[10.58,0.0,16.08],"max":[11.42,1.1,16.92],"mat":"barrel"},{"min":[9.38,0.0,16.08],"max":[10.22,1.1,16.92],"mat":"barrel"},{"min":[-6.92,0.0,-2.92],"max":[-6.08,1.1,-2.08],"mat":"barrel"},{"min":[6.08,0.0,2.08],"max":[6.92,1.1,2.92],"mat":"barrel"},{"min":[-14.92,0.0,-0.42],"max":[-14.08,1.1,0.42],"mat":"barrel"},{"min":[14.08,0.0,-0.42],"max":[14.92,1.1,0.42],"mat":"barrel"},{"min":[-23.5,0,-23.75],"max":[23.5,4.2,-23.25],"mat":"perimeter"},{"min":[-23.5,0,23.25],"max":[23.5,4.2,23.75],"mat":"perimeter"},{"min":[-23.75,0,-23.5],"max":[-23.25,4.2,23.5],"mat":"perimeter"},{"min":[23.25,0,-23.5],"max":[23.75,4.2,23.5],"mat":"perimeter"}]}},
    build: function (ctx) {
      var MAP = ctx.MAP, MAT = ctx.MAT, THREE = ctx.THREE, addHit = ctx.addHit, addNormal = ctx.addNormal,
          chamferBox = ctx.chamferBox, fixtures = ctx.fixtures, mkTex = ctx.mkTex,
          texAsphaltYard = ctx.texAsphaltYard, texBarrelDrum = ctx.texBarrelDrum,
          texContainerPanel = ctx.texContainerPanel, texCrateWood = ctx.texCrateWood, texRibWall = ctx.texRibWall,
          world = ctx.world;
      var V = MAP.visual;
  const solids=V.solids||[];

  const B=MAP.enemyBounds, cx=(B.minX+B.maxX)/2, cz=(B.minZ+B.maxZ)/2;

  const W=B.maxX-B.minX, D=B.maxZ-B.minZ;



  /* ---- 沥青地面 ---- */

  const asp=mkTex(texAsphaltYard(),W/8,D/8);

  const floorMat=addNormal(new THREE.MeshStandardMaterial({map:asp,color:0x8f9295,roughness:.97,metalness:.02}),0.5);

  const floor=new THREE.Mesh(new THREE.PlaneGeometry(W+8,D+8),floorMat);

  floor.rotation.x=-Math.PI/2; floor.position.set(cx,-0.01,cz); world.add(addHit(floor));



  /* ---- 车道线 / 停车位标线（薄盒浮在地面上，不挡子弹） ---- */

  const paintW=new THREE.MeshStandardMaterial({color:0xc2c4b8,roughness:.88});

  const paintY=new THREE.MeshStandardMaterial({color:0xcaa63a,roughness:.85});

  function dashLine(x0,z0,x1,z1,mat,dash,gap,wdt){

    const dx=x1-x0,dz=z1-z0,len=Math.hypot(dx,dz);

    if(len<1e-3)return; const ang=Math.atan2(dx,dz);

    for(let t=0;t<len;t+=dash+gap){

      const f=(t+dash/2)/len;

      const g=new THREE.BoxGeometry(wdt,0.02,dash);

      const m=new THREE.Mesh(g,mat); m.position.set(x0+dx*f,0.02,z0+dz*f); m.rotation.y=ang; world.add(m);

    }

  }

  dashLine(0,-18,0,18,paintW,1.6,1.4,0.16);

  dashLine(-18,0,18,0,paintW,1.6,1.4,0.16);

  /* 中央车道两侧黄色实线（收出南北窄道） */

  [-2.9,2.9].forEach(x=>{

    const m=new THREE.Mesh(new THREE.BoxGeometry(0.14,0.02,36),paintY);

    m.position.set(x,0.021,0); world.add(m);

  });

  /* 侧墙下的停车位黄线 */

  [-13.4,13.4].forEach(x=>{

    for(let z=-16;z<=16;z+=4){

      const m=new THREE.Mesh(new THREE.BoxGeometry(2.2,0.02,0.14),paintY);

      m.position.set(x,0.021,z); world.add(m);

    }

  });



  /* ---- 水洼（低粗糙度反光片，靠 scene.environment 出倒影） ---- */

  const pudMat=new THREE.MeshStandardMaterial({color:0x23282c,roughness:.12,metalness:.55,transparent:true,opacity:.55});

  [[-6,-13,2.4,1.3],[9,10,2.0,1.1],[-2,6,1.8,1.0],[12,-6,2.2,1.2],[3,-12,1.6,0.9]].forEach(([px,pz,rx,rz])=>{

    const g=new THREE.CircleGeometry(rx,20);

    const m=new THREE.Mesh(g,pudMat); m.rotation.x=-Math.PI/2; m.scale.z=rz/rx;

    m.position.set(px,0.012,pz); world.add(m);

  });



  /* ---- 共享资源 ---- */

  const panelCanvas=texContainerPanel();

  const contTex=mkTex(panelCanvas,3.2,1);

  const contMats={};

  function contMat(tint){

    const k=tint||'#5b6b3f';

    if(contMats[k])return contMats[k];

    const mat=new THREE.MeshStandardMaterial({map:contTex,color:new THREE.Color(k),roughness:.6,metalness:.38});

    addNormal(mat,0.5);

    return contMats[k]=mat;

  }

  const castMat=new THREE.MeshStandardMaterial({color:0x2a2d30,roughness:.6,metalness:.62});

  const castGeo=new THREE.BoxGeometry(0.18,0.18,0.18);

  const rodMat=new THREE.MeshStandardMaterial({color:0x9aa0a6,roughness:.45,metalness:.72});

  const crateTex=mkTex(texCrateWood(),1,1);

  const crateMat=addNormal(new THREE.MeshStandardMaterial({map:crateTex,roughness:.85,metalness:.02}),0.4);

  const drumTex=mkTex(texBarrelDrum(),1,1);

  const drumMats={};

  function drumMat(tint){

    if(drumMats[tint])return drumMats[tint];

    return drumMats[tint]=addNormal(new THREE.MeshStandardMaterial({map:drumTex,color:new THREE.Color(tint),roughness:.55,metalness:.5}),0.3);

  }

  const drumTints=['#3f6274','#7a2f2a','#3a5a3c','#8a6a1e'];

  const drumGeo=new THREE.CylinderGeometry(0.5,0.5,1.1,16);

  const rimGeo=new THREE.TorusGeometry(0.5,0.04,6,18);

  const rimMat=new THREE.MeshStandardMaterial({color:0x2a2e31,roughness:.5,metalness:.6});

  const wallTex=mkTex(texRibWall(),1,1);



  /* ---- 逐实体立盒 ---- */

  let drumIdx=0;

  for(let i=0;i<solids.length;i++){

    const s=solids[i], mn=s.min, mx=s.max;

    const w=Math.max(0.03,mx[0]-mn[0]), h=Math.max(0.03,mx[1]-mn[1]), d=Math.max(0.03,mx[2]-mn[2]);

    const cxx=(mn[0]+mx[0])/2, cyy=(mn[1]+mx[1])/2, czz=(mn[2]+mx[2])/2;



    if(s.mat==='container'){

      const m=new THREE.Mesh(chamferBox(w,h,d,0.06),contMat(s.tint));

      m.position.set(cxx,cyy,czz); world.add(addHit(m));

      /* 8 个角件 */

      [mn[0]+0.09,mx[0]-0.09].forEach(px=>[mn[1]+0.09,mx[1]-0.09].forEach(py=>[mn[2]+0.09,mx[2]-0.09].forEach(pz=>{

        const cb=new THREE.Mesh(castGeo,castMat); cb.position.set(px,py,pz); world.add(cb);

      })));

      /* 门锁杆 + 横向锁杆（仅地面层，堆叠箱不加） */

      if(mn[1]<0.5){

        const rodH=h*0.84;

        const rg=new THREE.CylinderGeometry(0.035,0.035,rodH,8);

        const ends=(s.orient==='x')

          ? [[mn[0]-0.03,'x',mn[2],mx[2]],[mx[0]+0.03,'x',mn[2],mx[2]]]

          : [[mn[2]-0.03,'z',mn[0],mx[0]],[mx[2]+0.03,'z',mn[0],mx[0]]];

        for(const e of ends){

          const efix=e[0], ax=e[1], a0=e[2], a1=e[3];

          for(let r=0;r<4;r++){

            const pos=a0+(a1-a0)*(0.16+r*0.226);

            const rod=new THREE.Mesh(rg,rodMat); rod.position.y=cyy;

            if(ax==='x')rod.position.set(efix,cyy,pos); else rod.position.set(pos,cyy,efix);

            world.add(rod);

          }

          const barLen=(a1-a0)*0.8;

          const bar=new THREE.Mesh(new THREE.BoxGeometry(ax==='x'?0.06:barLen,0.06,ax==='x'?barLen:0.06),rodMat);

          if(ax==='x')bar.position.set(efix,cyy,(a0+a1)/2); else bar.position.set((a0+a1)/2,cyy,efix);

          world.add(bar);

        }

      }

    } else if(s.mat==='crate'){

      const m=new THREE.Mesh(chamferBox(w,h,d,0.03),crateMat);

      m.position.set(cxx,cyy,czz); world.add(addHit(m));

    } else if(s.mat==='barrel'){

      const g=new THREE.Group();

      const body=new THREE.Mesh(drumGeo,drumMat(drumTints[(drumIdx++)%drumTints.length]));

      body.position.y=0.55; g.add(body);

      [0.26,0.82].forEach(yy=>{const rim=new THREE.Mesh(rimGeo,rimMat); rim.rotation.x=Math.PI/2; rim.position.y=yy; g.add(rim);});

      const lid=new THREE.Mesh(new THREE.CircleGeometry(0.47,16),rimMat); lid.rotation.x=-Math.PI/2; lid.position.y=1.11; g.add(lid);

      g.position.set(cxx,0,czz);

      world.add(g);

      g.traverse(mm=>{if(mm.isMesh)addHit(mm);});

    } else if(s.mat==='perimeter'){

      const alongX=(w>=d);

      const len=alongX?w:d;

      const t=wallTex.clone(); t.needsUpdate=true; t.repeat.set(Math.max(1,len/4),1);

      const mat=addNormal(new THREE.MeshStandardMaterial({map:t,color:0x6a7078,roughness:.7,metalness:.45}),0.4);

      const m=new THREE.Mesh(new THREE.BoxGeometry(w,h,d),mat);

      m.position.set(cxx,cyy,czz); world.add(addHit(m));

      /* H 型立柱 */

      const postGeo=new THREE.BoxGeometry(alongX?0.16:0.4,h,alongX?0.4:0.16);

      const n=Math.max(2,Math.round(len/4));

      for(let k=0;k<=n;k++){

        const f=k/n;

        const post=new THREE.Mesh(postGeo,MAT.darkSteel);

        if(alongX) post.position.set(mn[0]+w*f,cyy,czz); else post.position.set(cxx,cyy,mn[2]+d*f);

        world.add(post);

      }

    }

  }



  /* ---- 四角泛光灯：喂灯池，随玩家远近点亮 ---- */

  [[B.minX+1.8,B.minZ+1.8],[B.maxX-1.8,B.minZ+1.8],[B.minX+1.8,B.maxZ-1.8],[B.maxX-1.8,B.maxZ-1.8]].forEach(a=>{

    const pole=new THREE.Mesh(new THREE.CylinderGeometry(0.13,0.18,7,10),MAT.darkSteel);

    pole.position.set(a[0],3.5,a[1]); world.add(pole);

    const head=new THREE.Mesh(new THREE.BoxGeometry(1.3,0.5,0.55),MAT.darkSteel);

    head.position.set(a[0],6.8,a[1]); world.add(head);

    const lens=new THREE.Mesh(new THREE.BoxGeometry(1.1,0.08,0.4),MAT.bulb);

    lens.position.set(a[0],6.5,a[1]); world.add(lens);

    fixtures.push({p:new THREE.Vector3(a[0],6.6,a[1]),c:0xfff0c0,i:78,d:46});

  });
    }
  };
})();
