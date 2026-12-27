/* maps/supermarket.js — 北环超市：地图数据 + 建造（原 index.html buildSupermarketScene / buildSupermarketDetail）
   经典脚本：加载后注册到 window.__MAP_MODULES__['supermarket']。
   data 喂 mapkit.makeMap；build(ctx) 只加视觉，碰撞始终走 MAP.obstacles。 */
(function () {
  "use strict";
  var M = (window.__MAP_MODULES__ = window.__MAP_MODULES__ || {});
  /* ---- 本地纹理：收银屏 / 价签条 / 冷柜玻璃 / 冷柜门楣 / 特价牌 ---- */
  function smIrand(ctx,a,b){ return a+Math.floor(Math.random()*(b-a+1)); }
  function smTexPOS(ctx){
    var c=ctx.cvs(256,192), x=c.getContext('2d'), i, y, g;
    x.fillStyle='#08161a';x.fillRect(0,0,256,192);
    g=x.createLinearGradient(0,0,0,192);
    g.addColorStop(0,'#153a40');g.addColorStop(1,'#081114');
    x.fillStyle=g;x.fillRect(3,3,250,186);
    x.fillStyle='#1f6a70';x.fillRect(3,3,250,26);
    x.fillStyle='#e8f4f0';x.font='bold 15px sans-serif';x.textBaseline='middle';
    x.fillText('CHECKOUT 03',10,17);
    for(i=0;i<5;i++){
      y=44+i*21;
      x.fillStyle='rgba(210,235,230,0.85)';x.fillRect(12,y,60+((i*37)%60),6);
      x.fillStyle='rgba(232,201,58,0.95)';x.fillRect(196,y,46,6);
    }
    x.fillStyle='#e8c93a';x.fillRect(8,150,240,32);
    x.fillStyle='#12201f';x.font='bold 20px sans-serif';x.fillText('TOTAL 24.60',14,166);
    return ctx.mkTex(c,1,1);
  }
  function smTexPrice(ctx){
    var c=ctx.cvs(640,64), x=c.getContext('2d'), i, k, px;
    x.fillStyle='#e0c43a';x.fillRect(0,0,640,64);
    x.textBaseline='middle';
    for(i=0;i<8;i++){
      px=i*80;
      x.fillStyle='rgba(60,50,20,0.35)';x.fillRect(px,0,2,64);
      x.fillStyle='#f6f1de';x.fillRect(px+5,6,70,40);
      x.fillStyle='#1d211f';x.font='bold 20px sans-serif';
      x.fillText((10+i*7)+'.'+(i*3%9)+'0',px+11,27);
      x.fillStyle='rgba(30,30,28,0.7)';
      for(k=0;k<9;k++)x.fillRect(px+8+k*7,50,(k%3?2:3),8);
    }
    return ctx.mkTex(c,1,1);
  }
  function smTexFridge(ctx){
    var c=ctx.cvs(256,340), x=c.getContext('2d'), s, px, g;
    g=x.createLinearGradient(0,0,0,340);
    g.addColorStop(0,'#cfe6f0');g.addColorStop(.45,'#8fb6c6');g.addColorStop(1,'#3f5f6e');
    x.fillStyle=g;x.fillRect(0,0,256,340);
    var pal=['#f2f2ea','#2e6ea8','#c0392b','#e0b53a','#3f8a4a','#d8e4ea','#7a4a8a','#d97706'];
    for(s=0;s<4;s++){
      var y0=14+s*82;
      x.fillStyle='rgba(225,240,248,0.55)';x.fillRect(0,y0+58,256,4);
      x.fillStyle='rgba(20,34,42,0.65)';x.fillRect(0,y0+62,256,6);
      px=5;
      while(px<246){
        var w=10+Math.floor(Math.random()*14), h=26+Math.floor(Math.random()*32);
        var col=pal[smIrand(ctx,0,pal.length-1)], kind=smIrand(ctx,0,2);
        var by=y0+58-h;
        x.fillStyle=col;
        if(kind===0){
          x.fillRect(px+2,by+10,w-4,h-10);
          x.fillRect(px+w/2-2,by,w-8,10);
        } else if(kind===1){
          x.fillRect(px,by,w,h);
          x.fillStyle='rgba(255,255,255,0.35)';x.fillRect(px+w*0.15,by+h*0.3,w*0.7,h*0.2);
          x.fillStyle=col;
        } else {
          x.fillRect(px+1,by+6,w-2,h-6);
          x.fillStyle='rgba(255,255,255,0.30)';x.fillRect(px+1,by+6,w-2,3);
        }
        x.fillStyle='rgba(255,255,255,0.18)';x.fillRect(px+2,by+8,2,h-12);
        px+=w+3;
      }
    }
    x.strokeStyle='rgba(255,255,255,0.14)';x.lineWidth=18;
    x.beginPath();x.moveTo(-30,120);x.lineTo(150,-20);x.stroke();
    x.lineWidth=8;x.strokeStyle='rgba(255,255,255,0.09)';
    x.beginPath();x.moveTo(90,360);x.lineTo(280,150);x.stroke();
    x.strokeStyle='rgba(16,22,26,0.9)';x.lineWidth=10;x.strokeRect(5,5,246,330);
    return ctx.mkTex(c,1,1);
  }
  function smTexFridgeHead(ctx){
    var c=ctx.cvs(1024,96), x=c.getContext('2d');
    x.fillStyle='#232c30';x.fillRect(0,0,1024,96);
    x.fillStyle='rgba(255,255,255,0.07)';x.fillRect(0,0,1024,10);
    x.fillStyle='#cfe8f2';x.font='bold 52px sans-serif';x.textAlign='center';x.textBaseline='middle';
    x.fillText('冷冻食品 · FROZEN',512,44);
    x.fillStyle='#9ad4ee';x.fillRect(0,88,1024,6);
    return ctx.mkTex(c,1,1);
  }
  function smTexDeal(ctx,big,small,bg,fg,W,H){
    var c=ctx.cvs(W||512,H||256), x=c.getContext('2d');
    var w=c.width,h=c.height;
    x.fillStyle=bg;x.fillRect(0,0,w,h);
    x.strokeStyle='rgba(255,255,255,0.8)';x.lineWidth=Math.max(6,w*0.016);x.strokeRect(8,8,w-16,h-16);
    x.fillStyle=fg;x.textAlign='center';x.textBaseline='middle';
    x.font='bold '+Math.round(h*0.46)+'px sans-serif';x.fillText(big,w/2,h*0.42);
    x.font='bold '+Math.round(h*0.17)+'px sans-serif';x.fillText(small,w/2,h*0.80);
    return ctx.mkTex(c,1,1);
  }
  function buildSupermarketDetail(ctx) {
      var MAP = ctx.MAP, MAT = ctx.MAT, SM_FX = ctx.SM_FX, TAU = ctx.TAU, THREE = ctx.THREE,
          addNormal = ctx.addNormal, fixtures = ctx.fixtures, mkTex = ctx.mkTex, rand = ctx.rand,
          smFree = ctx.smFree, texAisleSign = ctx.texAisleSign, texCardboard = ctx.texCardboard,
          texCheckoutBand = ctx.texCheckoutBand, texFloorDecal = ctx.texFloorDecal, texFrostPane = ctx.texFrostPane,
          texPoster = ctx.texPoster, texPriceStrip = ctx.texPriceStrip, texVentGrill = ctx.texVentGrill,
          texWetFloorSign = ctx.texWetFloorSign, world = ctx.world;
  const B=MAP.enemyBounds, cx=(B.minX+B.maxX)/2, cz=(B.minZ+B.maxZ)/2;

  const W=B.maxX-B.minX, D=B.maxZ-B.minZ;

  const CEIL=3.4;

  const O=MAP.obstacles||[];

  const bandTex=mkTex(texCheckoutBand(),1,1);

  const cardTex=mkTex(texCardboard(),1,1);

  const cardMat=addNormal(new THREE.MeshStandardMaterial({map:cardTex,color:0xc0a878,roughness:.9}),0.15);

  const ventTex=mkTex(texVentGrill(),1,1);

  const posScreenTex=smTexPOS(ctx);

  const posScreenMat=new THREE.MeshStandardMaterial({map:posScreenTex,emissive:0xffffff,emissiveMap:posScreenTex,emissiveIntensity:.45,roughness:.35});

  const smPriceTex=smTexPrice(ctx);

  const steel=new THREE.MeshStandardMaterial({color:0xb8bec2,roughness:.32,metalness:.72});

  const blackish=new THREE.MeshStandardMaterial({color:0x1c1e20,roughness:.85});



  /* ---------- 1. 收银台配套件 ---------- */

  let counterIdx=0;

  O.forEach(function(o){

    if(o.type!=='box'||o.kind!=='counter')return;

    const w=o.maxX-o.minX, d=o.maxZ-o.minZ, ox=(o.minX+o.maxX)/2, oz=(o.minZ+o.maxZ)/2;

    counterIdx++;

    /* 双显示器（主屏 + 顾客侧副屏）：黑边框 + 收银界面屏面（正反两面都贴，背面不出空白板） */

    const bezelMat=new THREE.MeshStandardMaterial({color:0x11161a,roughness:.5,metalness:.3});

    [[0.24,-0.10],[0.10,0.20]].forEach(function(p){

      const mx=ox+w*p[0], mz=oz+d*p[1];

      const mon=new THREE.Mesh(new THREE.BoxGeometry(0.40,0.28,0.04),bezelMat);

      mon.position.set(mx,1.24,mz);mon.rotation.y=rand(-.18,.18);world.add(mon);

      const scrF=new THREE.Mesh(new THREE.PlaneGeometry(0.34,0.22),posScreenMat);

      scrF.position.set(0,0.01,0.022);mon.add(scrF);

      const scrB=new THREE.Mesh(new THREE.PlaneGeometry(0.34,0.22),posScreenMat);

      scrB.position.set(0,0.01,-0.022);scrB.rotation.y=Math.PI;mon.add(scrB);

      const stand=new THREE.Mesh(new THREE.CylinderGeometry(0.018,0.03,0.14,6),MAT.darkSteel);

      stand.position.set(mx,1.06,mz);world.add(stand);

    });

    /* 键盘 */

    const kb=new THREE.Mesh(new THREE.BoxGeometry(0.36,0.03,0.13),blackish);

    kb.position.set(ox+w*0.18,1.0,oz-d*0.14);world.add(kb);

    /* 购物袋（半透明，斜靠） */

    [0xd8d2c4,0x2e6ea8,0xb5362e].forEach(function(col,i){

      const bag=new THREE.Mesh(new THREE.BoxGeometry(0.19,0.28,0.13),

        new THREE.MeshStandardMaterial({color:col,roughness:.88,transparent:true,opacity:.93}));

      bag.position.set(ox-w*0.28+i*0.055,1.1+i*0.032,oz+d*0.2);

      bag.rotation.y=rand(-.4,.4);world.add(bag);

    });

    /* 台面口香糖架（只在第一台） */

    if(counterIdx===1){

      for(let k=0;k<4;k++){

        const g=new THREE.Mesh(new THREE.BoxGeometry(0.07,0.09,0.05),

          new THREE.MeshStandardMaterial({color:[0xb5362e,0x2e6ea8,0xd9a03a][k%3],roughness:.7}));

        g.position.set(ox+w*0.40,1.03,oz-d*0.28+k*0.075);world.add(g);

      }

    }

    /* 台体立面广告条 */

    const band=new THREE.Mesh(new THREE.PlaneGeometry(Math.min(2.4,w-0.1),0.42),

      new THREE.MeshStandardMaterial({map:bandTex,roughness:.85}));

    band.position.set(ox,0.62,oz+d/2+0.012);world.add(band);

    /* 排队护栏：两柱一杆 */

    [-0.40,0.40].forEach(function(f){

      const pole=new THREE.Mesh(new THREE.CylinderGeometry(0.034,0.04,1.0,8),steel);

      pole.position.set(ox+w*f,0.5,oz-d/2-0.52);world.add(pole);

      const cap=new THREE.Mesh(new THREE.SphereGeometry(0.048,8,6),steel);

      cap.position.set(ox+w*f,1.01,oz-d/2-0.52);world.add(cap);

    });

    const beltBar=new THREE.Mesh(new THREE.CylinderGeometry(0.014,0.014,w*0.8,6),

      new THREE.MeshStandardMaterial({color:0x2a2e30,roughness:.6}));

    beltBar.rotation.z=Math.PI/2;beltBar.position.set(ox,0.86,oz-d/2-0.52);world.add(beltBar);

    /* 收银员凳 */

    const seat=new THREE.Mesh(new THREE.CylinderGeometry(0.16,0.18,0.06,10),blackish);

    seat.position.set(ox+w*0.1,0.56,oz+d*0.28);world.add(seat);

    const leg=new THREE.Mesh(new THREE.CylinderGeometry(0.03,0.03,0.52,6),MAT.darkSteel);

    leg.position.set(ox+w*0.1,0.28,oz+d*0.28);world.add(leg);

  });



  /* ---------- 2. 货架端头分区牌 ---------- */

  const shelfNames=['生鲜果蔬','日用百货','饮料酒水','零食饼干','清洁用品','冷冻食品','粮油调味'];

  let si=0;

  O.forEach(function(o){

    if(o.type!=='box'||o.kind!=='shelf')return;

    const w=o.maxX-o.minX,d=o.maxZ-o.minZ,ox=(o.minX+o.maxX)/2,oz=(o.minZ+o.maxZ)/2;

    const label=shelfNames[si%shelfNames.length];si++;

    const t=mkTex(texAisleSign(label,'AISLE '+String(si).padStart(2,'0')),1,1);

    const sign=new THREE.Mesh(new THREE.PlaneGeometry(Math.min(1.9,Math.max(1.1,d*0.7)),0.70),

      new THREE.MeshStandardMaterial({map:t,roughness:.85,side:THREE.FrontSide}));

    sign.position.set(ox,2.62,oz);sign.rotation.y=Math.PI/2;world.add(sign);

    /* 背面实心板：避免双面贴图背面出现镜像文字 */

    const back=new THREE.Mesh(new THREE.PlaneGeometry(Math.min(1.9,Math.max(1.1,d*0.7)),0.70),

      new THREE.MeshStandardMaterial({color:0x1e5a44,roughness:.9,side:THREE.FrontSide}));

    back.position.set(ox,2.62,oz);back.rotation.y=-Math.PI/2;world.add(back);

    const rod=new THREE.Mesh(new THREE.CylinderGeometry(0.008,0.008,CEIL-2.62,4),MAT.darkSteel);

    rod.position.set(ox,2.62+(CEIL-2.62)/2,oz);world.add(rod);

  });



  /* ---------- 3. 天花板设施：通风格栅 / 喷淋 / 广播 / 监控 / 应急灯 ---------- */

  [[-4.2,-9],[4.2,-9],[-4.2,-1],[4.2,-1],[-4.2,7],[4.2,7],[-12.4,3],[12.4,3]].forEach(function(p){

    const v=new THREE.Mesh(new THREE.PlaneGeometry(1.0,0.7),

      new THREE.MeshStandardMaterial({map:ventTex,roughness:.85,metalness:.3}));

    v.rotation.x=Math.PI/2;v.position.set(p[0],CEIL-0.02,p[1]);world.add(v);

    const frame=new THREE.Mesh(new THREE.BoxGeometry(1.08,0.04,0.78),MAT.darkSteel);

    frame.position.set(p[0],CEIL-0.045,p[1]);world.add(frame);

  });

  for(let i=0;i<12;i++){

    const px=-11+(i%4)*7.3, pz=(i<4?-11:(i<8?-3.5:4));

    const head=new THREE.Mesh(new THREE.CylinderGeometry(0.05,0.06,0.06,8),

      new THREE.MeshStandardMaterial({color:0xb8a27a,roughness:.5,metalness:.6}));

    head.position.set(px,CEIL-0.05,pz);world.add(head);

    const stem=new THREE.Mesh(new THREE.CylinderGeometry(0.012,0.012,0.12,4),MAT.darkSteel);

    stem.position.set(px,CEIL-0.12,pz);world.add(stem);

  }

  [[-10,-9],[10,-9],[-10,9],[10,9]].forEach(function(p){

    const horn=new THREE.Mesh(new THREE.CylinderGeometry(0.16,0.06,0.18,10),

      new THREE.MeshStandardMaterial({color:0xd8d2c4,roughness:.7}));

    horn.position.set(p[0],CEIL-0.16,p[1]);world.add(horn);

    const cap=new THREE.Mesh(new THREE.CylinderGeometry(0.05,0.05,0.05,8),MAT.darkSteel);

    cap.position.set(p[0],CEIL-0.05,p[1]);world.add(cap);

  });

  [[-15.6,-11],[15.6,-11],[-15.6,11],[15.6,11]].forEach(function(p){

    const dome=new THREE.Mesh(new THREE.SphereGeometry(0.14,10,8),

      new THREE.MeshStandardMaterial({color:0x1a1e20,roughness:.25,metalness:.5}));

    dome.position.set(p[0],2.9,p[1]);world.add(dome);

    const arm=new THREE.Mesh(new THREE.CylinderGeometry(0.02,0.02,0.30,6),MAT.darkSteel);

    arm.position.set(p[0],3.05,p[1]);world.add(arm);

    const led=new THREE.Mesh(new THREE.SphereGeometry(0.028,6,4),

      new THREE.MeshStandardMaterial({color:0xff4a3a,emissive:0xff4a3a,emissiveIntensity:1.3,roughness:.4}));

    led.position.set(p[0]+0.09,2.84,p[1]+0.09);world.add(led);

  });

  /* 应急灯：贴墙安装（墙内表面在 B.minX-0.5 / B.maxX+0.5），带底座，不再悬空 */

  [[B.minX-0.28,-8],[B.maxX+0.28,-8],[B.minX-0.28,8],[B.maxX+0.28,8]].forEach(function(p){

    const base=new THREE.Mesh(new THREE.BoxGeometry(0.06,0.26,0.40),MAT.darkSteel);

    base.position.set(p[0]+(p[0]<0?0.04:-0.04),3.02,p[1]);world.add(base);

    const lamp=new THREE.Mesh(new THREE.BoxGeometry(0.10,0.16,0.30),

      new THREE.MeshStandardMaterial({color:0x2f9e5a,emissive:0x2f9e5a,emissiveIntensity:.8,roughness:.6}));

    lamp.position.set(p[0],3.02,p[1]);world.add(lamp);

    fixtures.push({p:new THREE.Vector3(p[0],3.02,p[1]),c:0x5aff9a,i:7,d:5});

  });



  /* ---------- 4. 墙面消防 / 分区吊牌 ---------- */

  [[B.minX+0.32,0],[B.maxX-0.32,-6],[B.minX+0.32,-10]].forEach(function(p){

    const box=new THREE.Mesh(new THREE.BoxGeometry(0.12,0.62,0.48),

      new THREE.MeshStandardMaterial({color:0xb5362e,roughness:.7,metalness:.1}));

    box.position.set(p[0],1.0,p[1]);world.add(box);

    const glass=new THREE.Mesh(new THREE.PlaneGeometry(0.42,0.5),

      new THREE.MeshStandardMaterial({color:0xd8eef2,roughness:.15,metalness:.3,transparent:true,opacity:.35}));

    glass.position.set(p[0]+(p[0]<0?0.07:-0.07),1.0,p[1]);

    glass.rotation.y=p[0]<0?Math.PI/2:-Math.PI/2;world.add(glass);

  });

  [['生鲜果蔬','FRESH'],['日用百货','DAILY'],['饮料酒水','DRINKS'],['冷冻食品','FROZEN']].forEach(function(s,i){

    const px=[-12.8,12.8,-12.8,12.8][i], pz=[-9.5,-9.5,9.5,9.5][i];

    const t=mkTex(texAisleSign(s[0],s[1]),1,1);

    const panel=new THREE.Mesh(new THREE.PlaneGeometry(1.6,0.62),

      new THREE.MeshStandardMaterial({map:t,roughness:.85,side:THREE.FrontSide}));

    panel.position.set(px,2.75,pz);panel.rotation.y=(px>0?-Math.PI/2:Math.PI/2);world.add(panel);

    const panelBack=new THREE.Mesh(new THREE.PlaneGeometry(1.6,0.62),

      new THREE.MeshStandardMaterial({color:0x1e5a44,roughness:.9,side:THREE.FrontSide}));

    panelBack.position.set(px,2.75,pz);panelBack.rotation.y=(px>0?Math.PI/2:-Math.PI/2);world.add(panelBack);

    const rod=new THREE.Mesh(new THREE.CylinderGeometry(0.008,0.008,CEIL-2.75,4),MAT.darkSteel);

    rod.position.set(px,2.75+(CEIL-2.75)/2,pz);world.add(rod);

  });

  /* 东仓库卷帘门帘条 + 门楣（主刷怪口处的视觉标识） */

  const doorMat=new THREE.MeshStandardMaterial({color:0x8a9296,roughness:.6,metalness:.45});

  [[B.maxX-0.10,cz,0.5]].forEach(function(p){

    for(let k=0;k<7;k++){

      const strip=new THREE.Mesh(new THREE.BoxGeometry(0.05,2.6,0.36),doorMat);

      strip.position.set(p[0],1.35,-3.9+k*1.2);strip.rotation.x=0.02*(k-3);world.add(strip);

    }

    const lintel=new THREE.Mesh(new THREE.BoxGeometry(0.16,0.46,9.2),MAT.darkSteel);

    lintel.position.set(p[0],2.85,cz-0.2);world.add(lintel);

  });



  /* ---------- 5. 通道促销地堆 ---------- */

  [[-12.4,-5.4],[12.4,-3.2],[-12.4,6.8],[12.4,7.6]].forEach(function(p){

    if(!smFree(p[0],p[1],1.1))return;

    const base=new THREE.Mesh(new THREE.BoxGeometry(1.1,0.12,1.1),

      new THREE.MeshStandardMaterial({color:0x8a6a42,roughness:.9}));

    base.position.set(p[0],0.06,p[1]);world.add(base);

    for(let k=0;k<4;k++){

      const bx=new THREE.Mesh(new THREE.BoxGeometry(0.46,0.30,0.40),cardMat);

      bx.position.set(p[0]+((k%2)-0.5)*0.5,0.28+Math.floor(k/2)*0.31,p[1]+((k<2)?-0.22:0.22));

      bx.rotation.y=rand(-.12,.12);world.add(bx);

    }

    const card=new THREE.Mesh(new THREE.PlaneGeometry(0.8,0.5),

      new THREE.MeshStandardMaterial({map:mkTex(texPoster(2),1,1),roughness:.9,side:THREE.DoubleSide}));

    card.position.set(p[0],1.0,p[1]);card.rotation.y=rand(-.4,.4);world.add(card);

    const rod2=new THREE.Mesh(new THREE.CylinderGeometry(0.008,0.008,0.55,4),MAT.darkSteel);

    rod2.position.set(p[0],0.86,p[1]);world.add(rod2);

  });



  /* ---------- 6. 冷柜霜面 + 门价签 ---------- */

  const frostTex=mkTex(texFrostPane(),1,1);

  const frostMat=new THREE.MeshStandardMaterial({map:frostTex,transparent:true,opacity:.55,roughness:.3,depthWrite:false});

  O.forEach(function(o){

    if(o.type!=='box'||(o.kind!=='fridge'&&o.kind!=='fridge-wall'))return;

    const w=o.maxX-o.minX,d=o.maxZ-o.minZ;

    const alongX=(w>=d);

    const n=Math.max(2,Math.round((alongX?w:d)/1.4));

    for(let k=0;k<n;k++){

      const f=(k+0.5)/n;

      const pane=new THREE.Mesh(new THREE.PlaneGeometry((alongX?w:d)/n-0.10,0.5),frostMat);

      if(alongX){pane.position.set(o.minX+w*f,0.55,o.maxZ+0.02);}

      else{pane.position.set(o.maxX+0.02,0.55,o.minZ+d*f);pane.rotation.y=Math.PI/2;}

      world.add(pane);

      const tag=new THREE.Mesh(new THREE.PlaneGeometry(0.5,0.16),

        new THREE.MeshStandardMaterial({map:smPriceTex,roughness:.85}));

      if(alongX){tag.position.set(o.minX+w*f,1.76,o.maxZ+0.03);}

      else{tag.position.set(o.maxX+0.03,1.76,o.minZ+d*f);tag.rotation.y=Math.PI/2;}

      world.add(tag);

    }

  });



  /* ---------- 7. 地面贴花（胎印 / 鞋印） ---------- */

  const decalTex=mkTex(texFloorDecal(),1,1);

  const decalMat=new THREE.MeshStandardMaterial({map:decalTex,transparent:true,opacity:.95,roughness:.9,depthWrite:false});

  for(let i=0;i<14;i++){

    const px=rand(-14,14), pz=rand(-12,12);

    if(!smFree(px,pz,0.5))continue;

    const m=new THREE.Mesh(new THREE.PlaneGeometry(rand(2.2,3.6),rand(2.2,3.6)),decalMat);

    m.rotation.x=-Math.PI/2;m.rotation.z=rand(0,TAU);

    m.position.set(px,0.014,pz);world.add(m);

  }



  /* ---------- 8. 散落纸箱 / 拖把桶 / 防滑牌 / 散停购物车 ---------- */

  for(let i=0;i<8;i++){

    const px=rand(-14,14), pz=rand(-12,12);

    if(!smFree(px,pz,0.6))continue;

    const h=rand(.3,.58);

    const bx=new THREE.Mesh(new THREE.BoxGeometry(rand(.4,.7),h,rand(.35,.6)),cardMat);

    bx.position.set(px,h/2,pz);bx.rotation.y=rand(0,TAU);world.add(bx);

  }

  if(smFree(13.4,10.6,0.6)){

    const bucket=new THREE.Mesh(new THREE.CylinderGeometry(0.24,0.20,0.42,12),

      new THREE.MeshStandardMaterial({color:0xd9a03a,roughness:.75}));

    bucket.position.set(13.4,0.21,10.6);world.add(bucket);

    const stick=new THREE.Mesh(new THREE.CylinderGeometry(0.022,0.022,1.4,6),

      new THREE.MeshStandardMaterial({color:0x8a6a42,roughness:.9}));

    stick.position.set(13.55,0.75,10.7);stick.rotation.z=0.16;world.add(stick);

    const head=new THREE.Mesh(new THREE.BoxGeometry(0.24,0.10,0.14),

      new THREE.MeshStandardMaterial({color:0xd8d2c4,roughness:1}));

    head.position.set(13.62,0.08,10.72);world.add(head);

  }

  const wetTex=mkTex(texWetFloorSign(),1,1);

  const wetMat2=new THREE.MeshStandardMaterial({map:wetTex,roughness:.85,side:THREE.DoubleSide});

  [[-2.2,6.4],[3.4,-7.2],[-10.4,9.2]].forEach(function(p){

    if(!smFree(p[0],p[1],0.5))return;

    const a=new THREE.Mesh(new THREE.PlaneGeometry(0.52,0.66),wetMat2);

    a.position.set(p[0],0.34,p[1]);a.rotation.y=Math.PI/4;world.add(a);

    const b=new THREE.Mesh(new THREE.PlaneGeometry(0.52,0.66),wetMat2);

    b.position.set(p[0],0.34,p[1]);b.rotation.y=Math.PI/4+Math.PI/2;world.add(b);

  });

  [[-13.6,3.2],[13.6,-8.4]].forEach(function(p){

    if(!smFree(p[0],p[1],0.9))return;

    const g=new THREE.Group();g.position.set(p[0],0,p[1]);g.rotation.y=rand(0,TAU);

    const basket=new THREE.Mesh(new THREE.BoxGeometry(0.78,0.40,0.48),steel);

    basket.position.y=0.62;g.add(basket);

    const bar=new THREE.Mesh(new THREE.CylinderGeometry(0.018,0.018,0.78,6),steel);

    bar.rotation.z=Math.PI/2;bar.position.set(0,0.94,0.22);g.add(bar);

    [[-1,-1],[1,-1],[-1,1],[1,1]].forEach(function(c3){

      const wh=new THREE.Mesh(new THREE.BoxGeometry(0.05,0.16,0.05),MAT.darkSteel);

      wh.position.set(c3[0]*0.34,0.08,c3[1]*0.2);g.add(wh);

    });

    for(let k=0;k<3;k++){

      const it=new THREE.Mesh(new THREE.BoxGeometry(0.16,0.14,0.14),

        new THREE.MeshStandardMaterial({color:[0xb5362e,0xd9a03a,0x4a8a44][k],roughness:.7}));

      it.position.set(-0.2+k*0.2,0.75,rand(-0.1,0.1));it.rotation.y=rand(0,TAU);g.add(it);

    }

    world.add(g);

  });



  /* ---------- 9. 冷链白雾（冷柜前低空漂） ---------- */

  const fn=26, fpos=new Float32Array(fn*3);

  for(let i=0;i<fn;i++){

    fpos[i*3]=rand(-14,14);fpos[i*3+1]=rand(0.1,1.15);

    fpos[i*3+2]=B.minZ+rand(0.6,2.8);

  }

  const fgeo=new THREE.BufferGeometry();

  fgeo.setAttribute('position',new THREE.BufferAttribute(fpos,3));

  const fog=new THREE.Points(fgeo,new THREE.PointsMaterial({

    color:0xbfe4f0,size:0.16,transparent:true,opacity:.16,depthWrite:false}));

  world.add(fog);

  SM_FX.fog=fog;
  }
  function buildSupermarketScene(ctx) {
      var MAP = ctx.MAP, MAT = ctx.MAT, SM_FX = ctx.SM_FX, TAU = ctx.TAU, THREE = ctx.THREE, addHit = ctx.addHit,
          addNormal = ctx.addNormal, fixtures = ctx.fixtures, mkTex = ctx.mkTex, rand = ctx.rand,
          texCeilPanel = ctx.texCeilPanel, texCrateWood = ctx.texCrateWood, texFlagText = ctx.texFlagText,
          texFridgeGlass = ctx.texFridgeGlass, texPoster = ctx.texPoster, texPriceStrip = ctx.texPriceStrip,
          texProductRow = ctx.texProductRow, texShelfSide = ctx.texShelfSide, texTileFloor = ctx.texTileFloor,
          world = ctx.world;
  SM_FX.sway.length=0; SM_FX.flicker.length=0; SM_FX.dust=null; SM_FX.fog=null;

  const B=MAP.enemyBounds, cx=(B.minX+B.maxX)/2, cz=(B.minZ+B.maxZ)/2;

  const W=B.maxX-B.minX, D=B.maxZ-B.minZ;

  const CEIL=3.4, WALL_H=3.4;



  /* ---- 地砖 ---- */

  const floorTex=mkTex(texTileFloor(),W/6,D/6);

  const floorMat=addNormal(new THREE.MeshStandardMaterial({map:floorTex,color:0xa8aca6,roughness:.82,metalness:.05}),0.3);

  const floor=new THREE.Mesh(new THREE.PlaneGeometry(W+2,D+2),floorMat);

  floor.rotation.x=-Math.PI/2;floor.position.set(cx,0,cz);world.add(addHit(floor));



  /* ---- 地面标线 / 排队线 / 防滑条 ---- */

  const paintY=new THREE.MeshStandardMaterial({color:0xd9b23a,roughness:.85});

  const paintW=new THREE.MeshStandardMaterial({color:0xd8dad4,roughness:.85});

  [-15.2,15.2].forEach(function(xx){

    const m=new THREE.Mesh(new THREE.BoxGeometry(0.12,0.02,13.6),paintY);

    m.position.set(xx,0.015,0);world.add(m);

  });

  [8.9,9.3,12.2].forEach(function(zz){

    const m=new THREE.Mesh(new THREE.BoxGeometry(18,0.02,0.1),paintW);

    m.position.set(0,0.015,zz);world.add(m);

  });

  const warn=new THREE.Mesh(new THREE.BoxGeometry(24,0.02,0.5),

    new THREE.MeshStandardMaterial({color:0xc9a227,roughness:.9}));

  warn.position.set(0,0.016,-8.6);world.add(warn);



  /* ---- 水渍（低粗糙度反光面 ×6） ---- */

  const wetMat=new THREE.MeshStandardMaterial({color:0x22282a,roughness:.08,metalness:.6,transparent:true,opacity:.5});

  [[-9,2,2.2,1.1],[6,-3,1.8,.9],[-2,7,2.4,1.2],[11,8,1.6,.8],[3,-9,2.0,1.0],[-13,-10,1.7,.9]].forEach(function(p){

    const m=new THREE.Mesh(new THREE.CircleGeometry(p[2],18),wetMat);

    m.rotation.x=-Math.PI/2;m.scale.z=p[3]/p[2];m.position.set(p[0],0.012,p[1]);world.add(m);

  });



  /* ---- 散落商品（贴地小盒 ×12，撞散货架的现场感） ---- */

  const spillPal=[0xb5362e,0x2e6ea8,0xd9a03a,0x4a8a44,0xd0d8dc];

  for(let i=0;i<12;i++){

    const hh=rand(.1,.26);

    const g=new THREE.BoxGeometry(rand(.12,.3),hh,rand(.12,.3));

    const m=new THREE.Mesh(g,new THREE.MeshStandardMaterial({color:spillPal[i%5],roughness:.7}));

    m.position.set(rand(-14.2,14.2),hh/2,rand(-12,12));m.rotation.y=rand(0,TAU);world.add(m);

  }



  /* ---- 天花板 ---- */

  const ceilTex=mkTex(texCeilPanel(),W/4,D/4);

  const ceil=new THREE.Mesh(new THREE.PlaneGeometry(W+2,D+2),

    addNormal(new THREE.MeshStandardMaterial({map:ceilTex,color:0xb8bab6,roughness:.95}),0.2));

  ceil.rotation.x=Math.PI/2;ceil.position.set(cx,CEIL,cz);world.add(ceil);



  /* ---- 灯槽 ×4 组（每组 2 管）+ 闪烁管 ---- */

  const tubeMatBase=new THREE.MeshStandardMaterial({color:0xf4f7ff,emissive:0xf4f7ff,emissiveIntensity:1,roughness:.4});

  [-11,-3.6,3.6,11].forEach(function(zz,gi){

    const housing=new THREE.Mesh(new THREE.BoxGeometry(26,0.1,0.5),MAT.darkSteel);

    housing.position.set(0,CEIL-0.06,zz);world.add(housing);

    [0.16,-0.16].forEach(function(off){

      const mat=tubeMatBase.clone();

      const tube=new THREE.Mesh(new THREE.BoxGeometry(25.4,0.07,0.14),mat);

      tube.position.set(0,CEIL-0.14,zz+off);world.add(tube);

      if((gi===0&&off>0)||(gi===2&&off<0)) SM_FX.flicker.push({mesh:tube,mat:mat,t:rand(.4,2.5),k:1});

    });

    fixtures.push({p:new THREE.Vector3(0,CEIL-0.2,zz),c:0xfff2d8,i:95,d:34});

  });



  /* ---- 吊旗 ×4（摆动物，SM_FX.sway 每帧驱动）：正反两面都印字 ---- */

  const flagWords=['每日特价','生鲜直供','满减专区','夜班折扣'];

  [0x9e2f26,0x2a5a8a,0xb08a1e,0x3a6a4a].forEach(function(col,i){

    const zz=[-9.2,-2.2,4.8,10.4][i];

    const pivot=new THREE.Group();

    pivot.position.set(0,CEIL-0.3,zz);

    const flag=new THREE.Mesh(new THREE.PlaneGeometry(2.6,0.9,8,1),

      new THREE.MeshStandardMaterial({color:col,roughness:.85,side:THREE.DoubleSide}));

    flag.position.y=-0.55;pivot.add(flag);

    const stripMat=new THREE.MeshStandardMaterial({map:mkTex(texFlagText(flagWords[i]),1,1),roughness:.9,side:THREE.FrontSide});

    [1,-1].forEach(function(sd){

      const strip=new THREE.Mesh(new THREE.PlaneGeometry(2.0,0.44),stripMat);

      strip.position.set(0,-0.45,sd*0.012);

      if(sd<0)strip.rotation.y=Math.PI;

      pivot.add(strip);

    });

    world.add(pivot);

    SM_FX.sway.push({node:pivot,base:0,amp:rand(.05,.09),spd:rand(.7,1.3),ph:rand(0,TAU)});

  });



  /* ---- 悬挂价目牌 ×2（正反两面贴字，不再是黄板一块） ---- */

  const boardMat=new THREE.MeshStandardMaterial({map:smTexDeal(ctx,'今日特价','TODAY ONLY','#e8c93a','#a8321f',640,240),roughness:.85,side:THREE.FrontSide});

  [[-6.5,0.35],[6.5,-0.35]].forEach(function(p){

    const g=new THREE.Group();g.position.set(p[0],CEIL-0.45,-6.4);

    const panel=new THREE.Mesh(new THREE.BoxGeometry(1.6,0.6,0.04),

      new THREE.MeshStandardMaterial({color:0xe8c93a,roughness:.8}));

    g.add(panel);

    [1,-1].forEach(function(sd){

      const face=new THREE.Mesh(new THREE.PlaneGeometry(1.52,0.54),boardMat);

      face.position.set(0,0,sd*0.022);if(sd<0)face.rotation.y=Math.PI;g.add(face);

    });

    const rod=new THREE.Mesh(new THREE.CylinderGeometry(0.012,0.012,0.5,6),MAT.darkSteel);

    rod.position.y=0.55;g.add(rod);

    world.add(g);

    SM_FX.sway.push({node:g,base:p[1],amp:0.03,spd:rand(.5,.9),ph:rand(0,TAU)});

  });



  /* ---- 四周围墙 + 墙裙 ---- */

  const wallTex=mkTex(texShelfSide(),W/4,1);

  const wallMat=addNormal(new THREE.MeshStandardMaterial({map:wallTex,color:0x9aa0a2,roughness:.9,metalness:.1}),0.2);

  [[B.minX-0.6,cz,W,0.6,WALL_H],[B.maxX+0.6,cz,W,0.6,WALL_H]].forEach(function(w){

    const m=new THREE.Mesh(new THREE.BoxGeometry(w[3],w[4],D+2),wallMat);

    m.position.set(w[0],WALL_H/2,w[1]);world.add(addHit(m));

  });

  [[B.minZ-0.6,cz],[B.maxZ+0.6,cz]].forEach(function(w){

    const m=new THREE.Mesh(new THREE.BoxGeometry(W+2,WALL_H,0.6),wallMat);

    m.position.set(cx,3.4/2+0,w[0]);world.add(addHit(m));

  });

  const skirtMat=new THREE.MeshStandardMaterial({color:0x2f4a42,roughness:.85});

  [[B.minX-0.58,cz],[B.maxX+0.58,cz]].forEach(function(w){

    const m=new THREE.Mesh(new THREE.BoxGeometry(0.06,1.2,D+1.8),skirtMat);

    m.position.set(w[0],0.6,w[1]);world.add(m);

  });



  /* ---- 墙饰：促销海报 ×3 + 安全出口 ×2 + 挂钟 ×1 ---- */

  [[-12,1.9,B.minZ-0.28,1],[12,1.9,B.minZ-0.28,2],[B.maxX-0.28,2.0,-10,1]].forEach(function(p,t){

    const tex=mkTex(texPoster(p[3]),1,1);

    const m=new THREE.Mesh(new THREE.PlaneGeometry(1.4,1.4),

      new THREE.MeshStandardMaterial({map:tex,roughness:.9}));

    if(t===2){m.rotation.y=-Math.PI/2;}else{m.rotation.y=0;}

    m.position.set(p[0],p[1],p[2]);world.add(m);

  });

  /* 安全出口牌：带字 + 自发光 */

  const exitTex=smTexDeal(ctx,'安全出口','EXIT','#1f8a4a','#f2f7f0',448,192);

  [[-1.4],[1.4]].forEach(function(p){

    const sign=new THREE.Mesh(new THREE.PlaneGeometry(0.9,0.34),

      new THREE.MeshStandardMaterial({map:exitTex,emissive:0x9fdcb0,emissiveMap:exitTex,emissiveIntensity:.28,roughness:.6}));

    sign.position.set(p[0],2.6,B.maxZ+0.28);sign.rotation.y=Math.PI;world.add(sign);

    fixtures.push({p:new THREE.Vector3(p[0],2.6,B.maxZ-0.3),c:0x5aff9a,i:6,d:7});

  });

  const clock=new THREE.Mesh(new THREE.CircleGeometry(0.34,20),

    new THREE.MeshStandardMaterial({color:0xf0ece0,roughness:.6}));

  clock.position.set(B.maxX-0.28,2.9,-6);clock.rotation.y=-Math.PI/2;world.add(clock);

  const hand=new THREE.Mesh(new THREE.BoxGeometry(0.02,0.22,0.03),MAT.darkSteel);

  hand.position.set(B.maxX-0.27,2.95,-6);hand.rotation.y=-Math.PI/2;hand.rotation.z=0.6;world.add(hand);



  /* ---- 逐障碍按 kind 出视觉（物理已在 play.obstacles） ---- */

  const shelfSideTex=mkTex(texShelfSide(),1,1);

  const prodTex=mkTex(texProductRow(),1,1);

  const priceTex=smTexPrice(ctx);

  const fridgeTex=smTexFridge(ctx);

  const fridgeHeadTex=smTexFridgeHead(ctx);

  const crateTexS=mkTex(texCrateWood(),1,1);

  const crateMatS=new THREE.MeshStandardMaterial({map:crateTexS,color:0xc0a878,roughness:.9});

  const O=MAP.obstacles||[];

  for(let i=0;i<O.length;i++){

    const o=O[i];

    const kind=o.kind||'';

    if(o.type==='box'){

      const w=o.maxX-o.minX, d=o.maxZ-o.minZ;

      const ox=(o.minX+o.maxX)/2, oz=(o.minZ+o.maxZ)/2;

      if(kind==='shelf'){

        /* 货架：4 立柱 + 4 层板 + 体块 + 两侧商品面 + 价签条 + 顶灯条 */

        const H2=2.2;

        const postGeo=new THREE.BoxGeometry(0.06,H2,0.06);

        [[-1,-1],[1,-1],[-1,1],[1,1]].forEach(function(c){

          const p=new THREE.Mesh(postGeo,MAT.darkSteel);

          p.position.set(ox+c[0]*(w/2-0.05),H2/2,oz+c[1]*(d/2-0.05));world.add(p);

        });

        const sideM=new THREE.Mesh(new THREE.BoxGeometry(w,H2,d),

          addNormal(new THREE.MeshStandardMaterial({map:shelfSideTex,color:0x8a9296,roughness:.85,metalness:.15}),0.2));

        sideM.position.set(ox,H2/2,oz);world.add(addHit(sideM));

        const tierY=[0.32,0.78,1.24,1.70];

        tierY.forEach(function(yy,t){

          const plate=new THREE.Mesh(new THREE.BoxGeometry(w+0.14,0.04,d+0.1),

            new THREE.MeshStandardMaterial({color:0x9aa2a8,roughness:.7,metalness:.3}));

          plate.position.set(ox,yy,oz);world.add(plate);

          [-1,1].forEach(function(side){

            const t2=prodTex.clone();t2.needsUpdate=true;t2.repeat.set(Math.max(1,Math.round(d/2.8)),1);

            t2.offset.set(rand(0,1),0);

            const face=new THREE.Mesh(new THREE.PlaneGeometry(d-0.1,0.44),

              new THREE.MeshStandardMaterial({map:t2,roughness:.75,color:new THREE.Color().setHSL(0.55,0.04,rand(0.86,1.0))}));

            face.position.set(ox+side*(w/2+0.04),yy+0.23,oz);

            face.rotation.y=side>0?Math.PI/2:-Math.PI/2;world.add(face);

            /* 价签条贴在该层层板前缘 */

            const t3=priceTex.clone();t3.needsUpdate=true;t3.repeat.set(Math.max(1,Math.round(d/2.4)),1);

            const strip=new THREE.Mesh(new THREE.PlaneGeometry(d-0.2,0.09),

              new THREE.MeshStandardMaterial({map:t3,roughness:.8}));

            strip.position.set(ox+side*(w/2+0.055),yy+0.02,oz);

            strip.rotation.y=side>0?Math.PI/2:-Math.PI/2;world.add(strip);

          });

        });

        /* 两端端头商品面：从通道任何方向看都不留空背板 */

        [-1,1].forEach(function(endSide){

          [0.32,0.78,1.24,1.70].forEach(function(yy){

            const t6=prodTex.clone();t6.needsUpdate=true;t6.repeat.set(Math.max(1,Math.round(w/2.8)),1);

            t6.offset.set(rand(0,1),0);

            const face=new THREE.Mesh(new THREE.PlaneGeometry(w-0.1,0.44),

              new THREE.MeshStandardMaterial({map:t6,roughness:.75,color:new THREE.Color().setHSL(0.55,0.04,rand(0.86,1.0))}));

            face.position.set(ox,yy+0.23,oz+endSide*(d/2+0.04));

            face.rotation.y=endSide>0?0:Math.PI;world.add(face);

          });

        });

        const topLamp=new THREE.Mesh(new THREE.BoxGeometry(w*0.9,0.05,d*0.9),

          new THREE.MeshStandardMaterial({color:0xe8f0f4,emissive:0xe8f0f4,emissiveIntensity:.25,roughness:.5}));

        topLamp.position.set(ox,H2+0.03,oz);world.add(topLamp);

      } else if(kind==='counter'){

        /* 收银台：台体 + 黑传送带 + 屏 + 扫码枪 + 隔板 */

        const body=new THREE.Mesh(new THREE.BoxGeometry(w,0.95,d),

          new THREE.MeshStandardMaterial({color:0x7a7e80,roughness:.6,metalness:.2}));

        body.position.set(ox,0.475,oz);world.add(addHit(body));

        const belt=new THREE.Mesh(new THREE.BoxGeometry(w*0.7,0.06,d*0.7),

          new THREE.MeshStandardMaterial({color:0x1c1e20,roughness:.9}));

        belt.position.set(ox,0.98,oz);world.add(belt);

        const gun=new THREE.Mesh(new THREE.BoxGeometry(0.06,0.2,0.3),MAT.darkSteel);

        gun.position.set(ox+w*0.3,1.12,oz+d*0.1);world.add(gun);

        /* 收银台不再放一整块绿屏：主屏/副屏由 detail 的双显示器负责（带收银 UI 贴图） */

        const div=new THREE.Mesh(new THREE.BoxGeometry(0.06,0.5,d*0.8),

          new THREE.MeshStandardMaterial({color:0x50565a,roughness:.6}));

        div.position.set(ox+w/2-0.04,1.2,oz);world.add(div);

      } else if(kind==='fridge'||kind==='fridge-wall'){

        /* 冰柜：柜体 + 门框立柱 + 钢制玻璃门 + 贴边把手 + 门檛招牌 + 顶部灯条 */

        const H3=2.1, alongX=(w>=d), span=(alongX?w:d);

        const nDoors=Math.max(2,Math.round(span/1.4));

        const dw=span/nDoors;

        const body=new THREE.Mesh(new THREE.BoxGeometry(w,H3,d),

          new THREE.MeshStandardMaterial({color:0x4f5a60,roughness:.5,metalness:.45}));

        body.position.set(ox,H3/2,oz);world.add(addHit(body));

        const frameMat=new THREE.MeshStandardMaterial({color:0x1b2225,roughness:.45,metalness:.5});

        for(let k=0;k<=nDoors;k++){

          const mb=new THREE.Mesh(new THREE.BoxGeometry(alongX?0.07:0.10,H3-0.25,alongX?0.10:0.07),frameMat);

          if(alongX)mb.position.set(o.minX+k*dw,H3/2-0.05,o.maxZ+0.03);

          else mb.position.set(o.maxX+0.03,H3/2-0.05,o.minZ+k*dw);

          world.add(mb);

        }

        const headTex=fridgeHeadTex.clone();headTex.needsUpdate=true;

        headTex.repeat.set(Math.max(1,Math.round(span/4.5)),1);

        const head=new THREE.Mesh(new THREE.PlaneGeometry(span-0.06,0.22),

          new THREE.MeshStandardMaterial({map:headTex,roughness:.7}));

        if(alongX)head.position.set(ox,1.93,o.maxZ+0.035);

        else{head.position.set(o.maxX+0.035,1.93,oz);head.rotation.y=Math.PI/2;}

        world.add(head);

        for(let k=0;k<nDoors;k++){

          const f=(k+0.5)/nDoors;

          const t4=fridgeTex.clone();t4.needsUpdate=true;

          const door=new THREE.Mesh(new THREE.PlaneGeometry(dw-0.10,H3-0.56),

            new THREE.MeshStandardMaterial({map:t4,roughness:.22,metalness:.15,emissive:0xffffff,emissiveMap:t4,emissiveIntensity:.22}));

          if(alongX){door.position.set(o.minX+w*f,H3/2-0.08,o.maxZ+0.012);}

          else{door.position.set(o.maxX+0.012,H3/2-0.08,o.minZ+d*f);door.rotation.y=Math.PI/2;}

          world.add(door);

          const handle=new THREE.Mesh(new THREE.CylinderGeometry(0.015,0.015,0.5,6),

            new THREE.MeshStandardMaterial({color:0xb8bec2,roughness:.35,metalness:.7}));

          if(alongX){handle.position.set(o.minX+w*f+dw*0.32,1.1,o.maxZ+0.06);}

          else{handle.position.set(o.maxX+0.06,1.1,o.minZ+d*f+dw*0.32);}

          world.add(handle);

        }

        const lamp=new THREE.Mesh(new THREE.BoxGeometry(alongX?w*0.94:0.05,0.04,alongX?0.05:d*0.94),

          new THREE.MeshStandardMaterial({color:0xcfe8f2,emissive:0x9ad4ee,emissiveIntensity:.9,roughness:.4}));

        if(alongX)lamp.position.set(ox,2.075,o.maxZ+0.03);

        else lamp.position.set(o.maxX+0.03,2.075,oz);

        world.add(lamp);

        fixtures.push({p:new THREE.Vector3(ox,1.6,oz),c:0x9ad4ee,i:16,d:9});

      } else if(kind==='pallet'){

        /* 托盘 + 缠膜货箱堆 */

        const base=new THREE.Mesh(new THREE.BoxGeometry(w,0.14,d),

          new THREE.MeshStandardMaterial({color:0x8a6a42,roughness:.9}));

        base.position.set(ox,0.07,oz);world.add(addHit(base));

        for(let k=0;k<3;k++){

          const bw=w*rand(.7,.92), bd=d*rand(.7,.92);

          const box=new THREE.Mesh(new THREE.BoxGeometry(bw,0.42,bd),

            addNormal(new THREE.MeshStandardMaterial({map:crateTexS,color:0xa88a5a,roughness:.85}),0.2));

          box.position.set(ox+rand(-.06,.06),0.35+k*0.44,oz+rand(-.06,.06));world.add(addHit(box));

        }

        const wrap=new THREE.Mesh(new THREE.BoxGeometry(w*0.96,1.3,d*0.96),

          new THREE.MeshStandardMaterial({color:0xd8e0e4,roughness:.5,transparent:true,opacity:.22}));

        wrap.position.set(ox,0.68,oz);world.add(wrap);

      } else if(kind==='forklift'){

        /* 叉车：车身 + 门架 + 货叉 + 四轮 + 座椅 */

        const body=new THREE.Mesh(new THREE.BoxGeometry(w*0.6,0.5,d),

          new THREE.MeshStandardMaterial({color:0xc9a22a,roughness:.55,metalness:.25}));

        body.position.set(ox+w*0.15,0.55,oz);world.add(addHit(body));

        const mast=new THREE.Mesh(new THREE.BoxGeometry(0.1,1.9,0.28),MAT.darkSteel);

        mast.position.set(ox-w*0.35,1.05,oz);world.add(mast);

        [-0.12,0.12].forEach(function(off){

          const fork=new THREE.Mesh(new THREE.BoxGeometry(0.8,0.05,0.1),MAT.darkSteel);

          fork.position.set(ox-w*0.35-0.4,0.1,oz+off);world.add(fork);

        });

        [[-1,-1],[1,-1],[-1,1],[1,1]].forEach(function(c2){

          const wh=new THREE.Mesh(new THREE.CylinderGeometry(0.26,0.26,0.18,10),

            new THREE.MeshStandardMaterial({color:0x0c0d0e,roughness:.9}));

          wh.rotation.z=Math.PI/2;

          wh.position.set(ox+c2[0]*w*0.3,0.26,oz+c2[1]*d*0.32);world.add(wh);

        });

        const seat=new THREE.Mesh(new THREE.BoxGeometry(0.4,0.1,0.4),

          new THREE.MeshStandardMaterial({color:0x1c1e20,roughness:.8}));

        seat.position.set(ox+w*0.25,0.86,oz);world.add(seat);

      } else if(kind==='cart-stack'||kind==='cart'){

        /* 购物车：叠 6 辆（站）或单辆 */

        const n=(kind==='cart-stack')?6:1;

        const basketMat=new THREE.MeshStandardMaterial({color:0xb8bec2,roughness:.4,metalness:.6});

        for(let k=0;k<n;k++){

          const g=new THREE.Group();

          const off=(n>1)?(k-(n-1)/2)*0.28:0;

          g.position.set(ox,0,oz+off);

          const basket=new THREE.Mesh(new THREE.BoxGeometry(w*0.9,0.4,d*0.5),basketMat);

          basket.position.y=0.62;g.add(basket);

          const bar=new THREE.Mesh(new THREE.CylinderGeometry(0.02,0.02,w*0.9,6),basketMat);

          bar.rotation.z=Math.PI/2;bar.position.set(0,0.95,d*0.22);g.add(bar);

          [[-1,-1],[1,-1],[-1,1],[1,1]].forEach(function(c3){

            const wh=new THREE.Mesh(new THREE.BoxGeometry(0.06,0.18,0.06),MAT.darkSteel);

            wh.position.set(c3[0]*w*0.4,0.09,c3[1]*d*0.2);g.add(wh);

          });

          world.add(g);

        }

        const cage=new THREE.Mesh(new THREE.BoxGeometry(w*0.85,0.5,d*0.6),

          new THREE.MeshStandardMaterial({color:0xa8b0b4,roughness:.5,metalness:.5,transparent:true,opacity:.8}));

        cage.position.set(ox,0.62,oz);world.add(addHit(cage));

      }

    } else if(o.type==='circle'){

      if(kind==='produce'){

        /* 生鲜堆头：圆台 + 摊布 + 3 个周转筐（每筐一堆小果）+ 双面吊牌 */

        const H4=0.8;

        const drum=new THREE.Mesh(new THREE.CylinderGeometry(o.r,o.r*0.96,H4,18),

          new THREE.MeshStandardMaterial({color:0x5a4a36,roughness:.9}));

        drum.position.set(o.x,H4/2,o.z);world.add(addHit(drum));

        const cloth=new THREE.Mesh(new THREE.CylinderGeometry(o.r*0.99,o.r*0.99,0.05,18),

          new THREE.MeshStandardMaterial({color:0x2f5a44,roughness:.95}));

        cloth.position.set(o.x,H4+0.02,o.z);world.add(cloth);

        const fruitPal=[0xc44a28,0xd9a03a,0x7a9a34,0xa83a4a];

        const fruitGeo=new THREE.SphereGeometry(0.08,8,6);

        for(let c=0;c<3;c++){

          const ang=c/3*TAU+0.4;

          const cr=new THREE.Group();

          cr.position.set(o.x+Math.cos(ang)*o.r*0.52,H4+0.06,o.z+Math.sin(ang)*o.r*0.52);

          cr.rotation.y=-ang;

          const crate=new THREE.Mesh(new THREE.BoxGeometry(0.76,0.20,0.50),crateMatS);

          crate.position.y=0.10;cr.add(crate);

          const fmat=new THREE.MeshStandardMaterial({color:fruitPal[c],roughness:.6});

          for(let q=0;q<12;q++){

            const lx=(q%4-1.5)*0.17+rand(-.02,.02), lz=(Math.floor(q/4)-1)*0.14+rand(-.02,.02);

            const fy=0.22+(q%4===0?0.09:0)+rand(-.01,.01);

            const fm=new THREE.Mesh(fruitGeo,fmat);

            fm.position.set(lx,fy,lz);cr.add(fm);

          }

          world.add(cr);

        }

        const tagTex=smTexDeal(ctx,'生鲜直供','FRESH DAILY','#1e5a44','#f2ead2',512,192);

        const tagMat=new THREE.MeshStandardMaterial({map:tagTex,roughness:.85,side:THREE.FrontSide});

        [1,-1].forEach(function(sd){

          const tg=new THREE.Mesh(new THREE.PlaneGeometry(0.92,0.36),tagMat);

          tg.position.set(o.x,H4+0.62,o.z-o.r*0.62);if(sd<0)tg.rotation.y=Math.PI;world.add(tg);

        });

        const rod=new THREE.Mesh(new THREE.CylinderGeometry(0.012,0.012,0.62,6),MAT.darkSteel);

        rod.position.set(o.x,H4+0.31,o.z-o.r*0.62);world.add(rod);

      } else if(kind==='endcap'){

        /* 端头堆头：方形货堆 + 商品面 + 顶牌 */

        const H5=1.1;

        const box=new THREE.Mesh(new THREE.BoxGeometry(o.r*1.8,H5,o.r*1.8),

          addNormal(new THREE.MeshStandardMaterial({map:crateTexS,color:0xb08a5a,roughness:.9}),0.2));

        box.position.set(o.x,H5/2,o.z);world.add(addHit(box));

        [[0,1],[0,-1],[1,0],[-1,0]].forEach(function(n){

          const t5=prodTex.clone();t5.needsUpdate=true;t5.repeat.set(2,1);

          const face=new THREE.Mesh(new THREE.PlaneGeometry(o.r*1.6,0.7),

            new THREE.MeshStandardMaterial({map:t5,roughness:.8}));

          face.position.set(o.x+n[0]*(o.r*0.92),0.72,o.z+n[1]*(o.r*0.92));

          face.rotation.y=n[1]!==0?(n[1]>0?0:Math.PI):(n[0]>0?Math.PI/2:-Math.PI/2);

          world.add(face);

        });

        const signTex=smTexDeal(ctx,'特价','HOT DEAL','#b5362e','#f2ead2',448,256);

        const signMat=new THREE.MeshStandardMaterial({map:signTex,roughness:.85,side:THREE.FrontSide});

        const sign=new THREE.Mesh(new THREE.BoxGeometry(0.7,0.4,0.04),

          new THREE.MeshStandardMaterial({color:0xb5362e,roughness:.8}));

        sign.position.set(o.x,H5+0.28,o.z);world.add(sign);

        [1,-1].forEach(function(sd){

          const sf=new THREE.Mesh(new THREE.PlaneGeometry(0.66,0.36),signMat);

          sf.position.set(o.x,H5+0.28,o.z+sd*0.022);if(sd<0)sf.rotation.y=Math.PI;world.add(sf);

        });

      } else if(kind==='bin'){

        /* 垃圾桶 */

        const m=new THREE.Mesh(new THREE.CylinderGeometry(o.r,o.r*0.9,0.9,12),

          new THREE.MeshStandardMaterial({color:0x4a5258,roughness:.7,metalness:.2}));

        m.position.set(o.x,0.45,o.z);world.add(addHit(m));

        const lid=new THREE.Mesh(new THREE.CylinderGeometry(o.r*1.05,o.r*1.05,0.08,12),MAT.darkSteel);

        lid.position.set(o.x,0.93,o.z);world.add(lid);

      }

    }

  }



  /* ---- 氛围：尘埃粒子（缓漂，SM_FX 驱动） ---- */

  const dn=30, dpos=new Float32Array(dn*3);

  for(let i=0;i<dn;i++){

    dpos[i*3]=rand(-16,16);dpos[i*3+1]=rand(0.2,3.2);dpos[i*3+2]=rand(-14,14);

  }

  const dgeo=new THREE.BufferGeometry();

  dgeo.setAttribute('position',new THREE.BufferAttribute(dpos,3));

  const dustSm=new THREE.Points(dgeo,new THREE.PointsMaterial({

    color:0xcfd8dc,size:0.05,transparent:true,opacity:.35,depthWrite:false}));

  world.add(dustSm);

  SM_FX.dust=dustSm;



  /* ---- 细部（收银配套 / 分区牌 / 顶棚设施 / 消防 / 地堆 / 贴花 / 冷柜霜雾） ---- */

  buildSupermarketDetail(ctx);
  }
  M["supermarket"] = {
    id: "supermarket",
    version: 1,
    data: {"version":1,"id":"supermarket","name":"Supermarket","env":{"background":"#0b100f","fog":{"color":"#101816","density":0.02},"ambient":{"color":"#3c4c50","intensity":0.55},"hemi":{"sky":"#4e5e68","ground":"#20262a","intensity":0.5}},"play":{"playerBounds":{"minX":-16.2,"maxX":16.2,"minZ":-14.2,"maxZ":14.2},"enemyBounds":{"minX":-16.2,"maxX":16.2,"minZ":-14.2,"maxZ":14.2},"playerSpawn":{"x":10.0,"y":0.0,"z":8.2},"floor":{"bands":[{"to":1000000000.0,"y":0}]},"obstacles":[{"type":"box","kind":"shelf","minX":-12.6,"maxX":-11.4,"minZ":-6.0,"maxZ":6.0},{"type":"box","kind":"shelf","minX":-8.6,"maxX":-7.4,"minZ":-6.0,"maxZ":6.0},{"type":"box","kind":"shelf","minX":-4.6,"maxX":-3.4,"minZ":-6.0,"maxZ":6.0},{"type":"box","kind":"shelf","minX":-0.6,"maxX":0.6,"minZ":-6.0,"maxZ":6.0},{"type":"box","kind":"shelf","minX":3.4,"maxX":4.6,"minZ":-6.0,"maxZ":6.0},{"type":"box","kind":"shelf","minX":7.4,"maxX":8.6,"minZ":-6.0,"maxZ":6.0},{"type":"box","kind":"shelf","minX":11.4,"maxX":12.6,"minZ":-6.0,"maxZ":6.0},{"type":"box","kind":"counter","minX":-7.7,"maxX":-5.9,"minZ":9.6,"maxZ":11.6},{"type":"box","kind":"counter","minX":-4.3,"maxX":-2.5,"minZ":9.6,"maxZ":11.6},{"type":"box","kind":"counter","minX":-0.9,"maxX":0.9,"minZ":9.6,"maxZ":11.6},{"type":"box","kind":"counter","minX":2.5,"maxX":4.3,"minZ":9.6,"maxZ":11.6},{"type":"box","kind":"counter","minX":5.9,"maxX":7.7,"minZ":9.6,"maxZ":11.6},{"type":"box","kind":"fridge","minX":-16.4,"maxX":-15.4,"minZ":-8.2,"maxZ":-4.4},{"type":"box","kind":"fridge","minX":-16.4,"maxX":-15.4,"minZ":-3.4,"maxZ":0.4},{"type":"box","kind":"fridge","minX":-16.4,"maxX":-15.4,"minZ":1.4,"maxZ":5.2},{"type":"box","kind":"fridge-wall","minX":-16.4,"maxX":16.4,"minZ":-15.0,"maxZ":-13.6},{"type":"box","kind":"pallet","minX":13.6,"maxX":15.4,"minZ":-5.2,"maxZ":-3.2},{"type":"box","kind":"pallet","minX":13.6,"maxX":15.4,"minZ":3.2,"maxZ":5.2},{"type":"box","kind":"forklift","minX":14.2,"maxX":16.0,"minZ":7.0,"maxZ":9.4},{"type":"box","kind":"cart-stack","minX":-5.4,"maxX":-4.0,"minZ":12.6,"maxZ":14.0},{"type":"box","kind":"cart-stack","minX":4.0,"maxX":5.4,"minZ":12.6,"maxZ":14.0},{"type":"box","kind":"cart","minX":-2.4,"maxX":-1.6,"minZ":1.65,"maxZ":3.55},{"type":"box","kind":"cart","minX":5.6,"maxX":6.4,"minZ":-2.95,"maxZ":-1.05},{"type":"circle","kind":"bin","x":-11.8,"z":13.0,"r":0.45},{"type":"circle","kind":"bin","x":11.8,"z":13.0,"r":0.45},{"type":"circle","kind":"produce","x":-9.0,"z":-11.5,"r":1.5},{"type":"circle","kind":"produce","x":0.0,"z":-11.2,"r":1.5},{"type":"circle","kind":"produce","x":9.0,"z":-11.5,"r":1.5},{"type":"circle","kind":"endcap","x":-12.0,"z":6.8,"r":0.9},{"type":"circle","kind":"endcap","x":4.0,"z":6.8,"r":0.9},{"type":"circle","kind":"endcap","x":8.0,"z":-6.8,"r":0.9}],"spawnZones":[{"name":"east-dock","rect":{"minX":15.2,"maxX":16.0,"minZ":-0.8,"maxZ":0.8},"weight":2},{"name":"south-door","rect":{"minX":-1.2,"maxX":1.2,"minZ":13.0,"maxZ":14.1},"weight":1},{"name":"west-dock","rect":{"minX":-16.1,"maxX":-15.2,"minZ":7.2,"maxZ":9.4},"weight":1}]}},
    build: function (ctx) { buildSupermarketScene(ctx); }
  };
})();
