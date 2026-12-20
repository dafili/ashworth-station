/* maps/rooftop.js — 站前天台（夜）：地图数据 + 建造（原 index.html 的贴图集 + buildRooftopScene / updateRooftopFX 搬入）。
   经典脚本：加载后注册到 window.__MAP_MODULES__['rooftop']。
   data 喂 mapkit.makeMap；build(ctx) 只加视觉，碰撞始终走 MAP.obstacles。
   cvs/rand/TAU 由 build(ctx) 注入模块作用域（贴图函数要用）；splotch / noiseOverlay / clamp 是本模块拷贝——
   它们定义在 index.html 的 module script 作用域里，经典脚本看不见。 */
(function () {
  "use strict";
  var M = (window.__MAP_MODULES__ = window.__MAP_MODULES__ || {});
  var cvs, rand, TAU;

  /* ---- 画布助手（index.html module 作用域内同名函数的拷贝，逐字一致） ---- */
const clamp=(v,a,b)=>v<a?a:(v>b?b:v);
function noiseOverlay(x,w,h,amt){
  const id=x.getImageData(0,0,w,h),d=id.data;
  for(let i=0;i<d.length;i+=4){
    const n=(Math.random()-0.5)*amt;
    d[i]=clamp(d[i]+n,0,255);d[i+1]=clamp(d[i+1]+n,0,255);d[i+2]=clamp(d[i+2]+n,0,255);
  }
  x.putImageData(id,0,0);
}
function splotch(x,cx,cy,r,color,alpha,seg){
  x.save();x.globalAlpha=alpha;x.fillStyle=color;x.beginPath();
  const n=seg||9;
  for(let i=0;i<=n;i++){
    const a=i/n*TAU, rr=r*(0.6+Math.random()*0.6);
    const px=cx+Math.cos(a)*rr, py=cy+Math.sin(a)*rr*0.75;
    if(i===0)x.moveTo(px,py);else x.lineTo(px,py);
  }
  x.closePath();x.fill();x.restore();
}

/* ====================================================== 贴图集：天台（Rooftop）
   站前百货大楼天台，夜。11 张 canvas 贴图：
   水泥面 / 裂缝贴花 / 机组格栅 / 机房砖 / 城市窗 / 警示条 / 防水布 / 楼梯门 / 花坛木 / 排水卵石 / 管道保温。 */
function texRtFloor(){
  const W=512,H=512,c=cvs(W,H),x=c.getContext('2d');
  x.fillStyle='#8a8d90';x.fillRect(0,0,W,H);
  const n=4,s=W/n;
  for(let i=0;i<n;i++)for(let j=0;j<n;j++){
    const v=rand(-8,8);
    x.fillStyle='rgb('+Math.round(150+v)+','+Math.round(152+v)+','+Math.round(155+v)+')';
    x.fillRect(i*s+2,j*s+2,s-4,s-4);
  }
  x.fillStyle='rgba(40,44,48,0.45)';
  for(let i=0;i<=n;i++){x.fillRect(i*s-1,0,2,H);x.fillRect(0,i*s-1,W,2);}
  /* 防水涂层补丁（浅灰绿斑块） */
  for(let i=0;i<10;i++){
    x.fillStyle='rgba(126,138,124,'+rand(.18,.4)+')';
    x.beginPath();x.ellipse(rand(0,W),rand(0,H),rand(30,90),rand(20,60),rand(0,TAU),0,TAU);x.fill();
  }
  for(let i=0;i<34;i++) splotch(x,rand(0,W),rand(0,H),rand(4,18),'#565a5e',rand(.05,.16),6);
  noiseOverlay(x,W,H,8);
  return c;
}
/* 裂缝 + 污渍贴花（透明底） */
function texRtCrack(){
  const W=256,H=256,c=cvs(W,H),x=c.getContext('2d');
  function crack(px,py,len,ang,dep){
    x.strokeStyle='rgba(28,30,32,'+(0.55-dep*0.12)+')';
    x.lineWidth=Math.max(0.6,2.2-dep);
    x.beginPath();x.moveTo(px,py);
    let a=ang;
    for(let i=0;i<len;i++){
      a+=rand(-.5,.5);
      px+=Math.cos(a)*rand(6,14);py+=Math.sin(a)*rand(6,14);
      x.lineTo(px,py);
      if(dep<2&&Math.random()<0.22)crack(px,py,rand(3,6),a+rand(-1.4,1.4),dep+1);
    }
    x.stroke();
  }
  for(let k=0;k<4;k++)crack(rand(30,W-30),rand(30,H-30),rand(8,16),rand(0,TAU),0);
  for(let k=0;k<10;k++) splotch(x,rand(0,W),rand(0,H),rand(8,26),'#43484e',rand(.06,.18),6);
  return c;
}
/* 空调机组格栅 */
function texRtGrill(){
  const W=256,H=256,c=cvs(W,H),x=c.getContext('2d');
  x.fillStyle='#6a7075';x.fillRect(0,0,W,H);
  for(let i=0;i<24;i++){
    x.fillStyle=i%2?'rgba(20,24,26,0.62)':'rgba(190,198,204,0.14)';
    x.fillRect(0,i*11,W,6);
  }
  x.strokeStyle='rgba(30,34,38,0.8)';x.lineWidth=8;x.strokeRect(6,6,W-12,H-12);
  for(let i=0;i<14;i++) splotch(x,rand(0,W),rand(0,H),rand(4,16),'#4a3a26',rand(.08,.2),5);
  noiseOverlay(x,W,H,7);
  return c;
}
/* 机房砖墙 */
function texRtBrick(){
  const W=256,H=256,c=cvs(W,H),x=c.getContext('2d');
  x.fillStyle='#5e5148';x.fillRect(0,0,W,H);
  const bh=16,bw=42;
  for(let r=0;r<H/bh;r++){
    const off=(r%2)*bw/2;
    for(let bcol=-1;bcol<W/bw+1;bcol++){
      const v=rand(-10,10);
      x.fillStyle='rgb('+Math.round(128+v)+','+Math.round(102+v)+','+Math.round(88+v)+')';
      x.fillRect(off+bcol*bw+1,r*bh+1,bw-3,bh-3);
    }
  }
  x.fillStyle='rgba(30,26,24,0.35)';
  for(let r=0;r<=H/bh;r++)x.fillRect(0,r*bh-1,W,2);
  for(let i=0;i<18;i++) splotch(x,rand(0,W),rand(0,H),rand(4,14),'#3a322c',rand(.08,.2),5);
  noiseOverlay(x,W,H,7);
  return c;
}
/* 黄黑警示条 */
function texRtHazard(){
  const W=256,H=64,c=cvs(W,H),x=c.getContext('2d');
  x.fillStyle='#d8b62a';x.fillRect(0,0,W,H);
  x.fillStyle='#1c1a14';
  for(let i=-H;i<W;i+=32){
    x.beginPath();x.moveTo(i,0);x.lineTo(i+H,0);x.lineTo(i+H-H,H);x.lineTo(i-H,H);x.closePath();x.fill();
  }
  noiseOverlay(x,W,H,5);
  return c;
}
/* 防水布条纹 */
function texRtTarp(){
  const W=256,H=256,c=cvs(W,H),x=c.getContext('2d');
  x.fillStyle='#3a6a9a';x.fillRect(0,0,W,H);
  for(let i=0;i<W;i+=24){
    x.fillStyle='rgba(220,232,240,0.55)';x.fillRect(i,0,10,H);
    x.fillStyle='rgba(10,20,32,0.25)';x.fillRect(i+10,0,4,H);
  }
  for(let k=0;k<8;k++) splotch(x,rand(0,W),rand(0,H),rand(6,20),'#243a4e',rand(.1,.25),5);
  noiseOverlay(x,W,H,7);
  return c;
}
/* 楼梯间防火门（带 EXIT 灯牌） */
function texRtDoor(){
  const W=256,H=256,c=cvs(W,H),x=c.getContext('2d');
  x.fillStyle='#4a5560';x.fillRect(0,0,W,H);
  x.fillStyle='#3a444e';x.fillRect(18,24,W-36,H-48);
  x.strokeStyle='rgba(20,24,28,0.6)';x.lineWidth=6;x.strokeRect(18,24,W-36,H-48);
  x.fillStyle='rgba(210,220,228,0.5)';
  for(let r=0;r<6;r++)for(let col=0;col<2;col++)x.fillRect(60+col*90,44+r*26,50,14);
  x.fillStyle='#2f9e5a';x.fillRect(60,208,40,18);
  x.fillStyle='#e8f4ea';x.font='bold 14px sans-serif';x.fillText('EXIT',64,222);
  x.fillStyle='rgba(20,22,26,0.4)';x.fillRect(0,236,W,20);
  noiseOverlay(x,W,H,6);
  return c;
}
/* 花坛木板 */
function texRtPlanter(){
  const W=256,H=256,c=cvs(W,H),x=c.getContext('2d');
  x.fillStyle='#7a5a34';x.fillRect(0,0,W,H);
  for(let i=0;i<4;i++){
    const v=rand(-12,12);
    x.fillStyle='rgb('+Math.round(150+v)+','+Math.round(108+v)+','+Math.round(62+v)+')';
    x.fillRect(4,i*64+3,W-8,58);
    x.fillStyle='rgba(40,28,14,0.4)';x.fillRect(4,i*64+58,W-8,4);
  }
  x.strokeStyle='rgba(30,22,12,0.55)';x.lineWidth=3;
  for(let i=0;i<10;i++){const yy=rand(0,H);x.beginPath();x.moveTo(rand(0,W),yy);x.lineTo(rand(0,W),yy+rand(-6,6));x.stroke();}
  noiseOverlay(x,W,H,7);
  return c;
}
/* 排水沟卵石 */
function texRtGravel(){
  const W=256,H=256,c=cvs(W,H),x=c.getContext('2d');
  x.fillStyle='#3c4044';x.fillRect(0,0,W,H);
  for(let i=0;i<160;i++){
    const g=rand(88,140);
    x.fillStyle='rgb('+Math.round(g)+','+Math.round(g+4)+','+Math.round(g+2)+')';
    x.beginPath();x.ellipse(rand(0,W),rand(0,H),rand(3,7),rand(2,5),rand(0,TAU),0,TAU);x.fill();
  }
  noiseOverlay(x,W,H,8);
  return c;
}
/* 管道保温棉 */
function texRtPipe(){
  const W=256,H=256,c=cvs(W,H),x=c.getContext('2d');
  x.fillStyle='#c8ccc8';x.fillRect(0,0,W,H);
  for(let i=0;i<W;i+=6){
    x.fillStyle='rgba(255,255,255,0.22)';x.fillRect(i,0,2,H);
    x.fillStyle='rgba(90,100,96,0.2)';x.fillRect(i+3,0,2,H);
  }
  for(let i=0;i<10;i++) splotch(x,rand(0,W),rand(0,H),rand(4,14),'#8a8060',rand(.1,.25),5);
  noiseOverlay(x,W,H,6);
  return c;
}
/* 夜色天穹（1024x512 等距柱状：橙紫城市辉光 + 星 + 月 + 薄云） */
function texRtSky(){
  const W=1024,H=512,c=cvs(W,H),x=c.getContext('2d');
  const g=x.createLinearGradient(0,0,0,H);
  g.addColorStop(0.00,'#03050c');
  g.addColorStop(0.26,'#080d1e');
  g.addColorStop(0.42,'#141d38');
  g.addColorStop(0.49,'#2a2c4e');
  g.addColorStop(0.52,'#4a3450');
  g.addColorStop(0.55,'#6a3a4c');
  g.addColorStop(0.585,'#2a1c2c');
  g.addColorStop(0.66,'#101018');
  g.addColorStop(1.00,'#05060a');
  x.fillStyle=g;x.fillRect(0,0,W,H);
  for(let i=0;i<520;i++){
    const yy=rand(0,H*0.46), xx=rand(0,W);
    const a=rand(.12,.75)*(0.4+0.6*(1-yy/(H*0.46)));
    x.fillStyle='rgba(214,224,246,'+a.toFixed(2)+')';
    x.beginPath();x.arc(xx,yy,rand(.4,1.3),0,TAU);x.fill();
  }
  [0.08,0.36,0.62,0.88,1.14,-0.18].forEach(function(u){
    const gl=x.createRadialGradient(W*u,H*0.56,4,W*u,H*0.56,170);
    gl.addColorStop(0,'rgba(255,150,92,0.30)');
    gl.addColorStop(0.45,'rgba(210,110,150,0.14)');
    gl.addColorStop(1,'rgba(120,90,160,0)');
    x.fillStyle=gl;x.fillRect(W*u-180,H*0.40,360,H*0.34);
  });
  for(let i=0;i<70;i++){
    const cxx=rand(0,W), cyy=rand(H*0.10,H*0.44);
    x.fillStyle='rgba(120,134,168,'+rand(.03,.09)+')';
    x.beginPath();x.ellipse(cxx,cyy,rand(50,170),rand(6,16),0,0,TAU);x.fill();
  }
  const mx=W*0.76,my=H*0.235;
  const halo=x.createRadialGradient(mx,my,3,mx,my,120);
  halo.addColorStop(0,'rgba(210,224,255,0.32)');
  halo.addColorStop(0.35,'rgba(150,170,220,0.10)');
  halo.addColorStop(1,'rgba(150,170,220,0)');
  x.fillStyle=halo;x.beginPath();x.arc(mx,my,120,0,TAU);x.fill();
  x.fillStyle='rgba(232,238,248,0.96)';x.beginPath();x.arc(mx,my,13,0,TAU);x.fill();
  x.fillStyle='rgba(186,196,214,0.5)';
  x.beginPath();x.arc(mx-4,my-3,3.2,0,TAU);x.fill();
  x.beginPath();x.arc(mx+5,my+4,2.4,0,TAU);x.fill();
  x.beginPath();x.arc(mx+2,my-6,1.8,0,TAU);x.fill();
  return c;
}

/* 城市夜景窗格（256x512，12 列 × 24 层，暖/冷/青三色 + 窗帘） */
function texRtCityWin(){
  const W=256,H=512,c=cvs(W,H),x=c.getContext('2d');
  x.fillStyle='#070910';x.fillRect(0,0,W,H);
  const COLS=12,ROWS=24,cw=W/COLS,ch=H/ROWS;
  for(let r=0;r<ROWS;r++){
    const y0=r*ch;
    x.fillStyle='rgba(34,40,56,0.35)';x.fillRect(0,y0,W,1.5);
    for(let k=0;k<COLS;k++){
      const ww=cw-7, wh=ch*0.52, wx=k*cw+3.5, wy=y0+ch*0.24;
      if(Math.random()<0.30){
        const t=Math.random();
        const col=t<0.60?'255,208,132':(t<0.84?'178,214,255':'168,255,214');
        x.fillStyle='rgba('+col+','+rand(.45,.9).toFixed(2)+')';
        x.fillRect(wx,wy,ww,wh);
        if(Math.random()<0.4){x.fillStyle='rgba(0,0,0,0.4)';x.fillRect(wx+ww*rand(.25,.65),wy,2,wh);}
      } else {
        x.fillStyle='rgba(16,20,30,0.9)'; x.fillRect(wx,wy,ww,wh);
      }
      x.strokeStyle='rgba(0,0,0,0.45)';x.lineWidth=1;x.strokeRect(wx+.5,wy+.5,ww,wh);
    }
  }
  noiseOverlay(x,W,H,4);
  return c;
}

/* 水洼（径向渐隐的浅蓝反光 + 几道高光条） */
function texRtPuddle(){
  const S=128,c=cvs(S,S),x=c.getContext('2d');
  x.clearRect(0,0,S,S);
  const g=x.createRadialGradient(64,64,4,64,64,62);
  g.addColorStop(0,'rgba(150,176,208,0.85)');
  g.addColorStop(0.55,'rgba(96,120,156,0.55)');
  g.addColorStop(0.86,'rgba(60,78,104,0.22)');
  g.addColorStop(1,'rgba(60,78,104,0)');
  x.fillStyle=g;x.beginPath();x.arc(64,64,62,0,TAU);x.fill();
  x.globalCompositeOperation='lighter';
  for(let i=0;i<4;i++){
    x.strokeStyle='rgba(190,215,245,'+rand(.12,.28).toFixed(2)+')';
    x.lineWidth=rand(1.5,4);
    const yy=rand(34,94);
    x.beginPath();x.moveTo(rand(18,40),yy);x.lineTo(rand(88,110),yy+rand(-6,6));x.stroke();
  }
  x.globalCompositeOperation='source-over';
  return c;
}

/* 霓虹字（透明底，供加性混合 plane 用） */
function texRtNeon(text,col){
  const W=512,H=160,c=cvs(W,H),x=c.getContext('2d');
  x.clearRect(0,0,W,H);
  x.textAlign='center';x.textBaseline='middle';
  x.font='bold 96px sans-serif';
  x.shadowColor=col;x.shadowBlur=36;
  x.fillStyle=col;x.fillText(text,W/2,H/2+4);
  x.shadowBlur=18;x.fillText(text,W/2,H/2+4);
  x.shadowBlur=0;
  x.fillStyle='rgba(255,255,255,0.34)';
  x.fillText(text,W/2,H/2+4);
  return c;
}

/* 径向光晕（招牌背光） */
function texRtGlow(){
  const W=128,H=128,c=cvs(W,H),x=c.getContext('2d');
  const g=x.createRadialGradient(64,64,2,64,64,62);
  g.addColorStop(0,'rgba(255,255,255,0.9)');
  g.addColorStop(0.35,'rgba(255,255,255,0.28)');
  g.addColorStop(1,'rgba(255,255,255,0)');
  x.fillStyle=g;x.fillRect(0,0,W,H);
  return c;
}

/* 女儿墙混凝土（水渍 + 脏边） */
function texRtWall(){
  const W=256,H=256,c=cvs(W,H),x=c.getContext('2d');
  x.fillStyle='#7d8186';x.fillRect(0,0,W,H);
  for(let i=0;i<26;i++) splotch(x,rand(0,W),rand(0,H),rand(10,42),'#4c5054',rand(.05,.16),7);
  for(let i=0;i<12;i++){
    const sx=rand(0,W), ww=rand(2,7);
    x.fillStyle='rgba(40,44,48,'+rand(.06,.18)+')';
    x.fillRect(sx,rand(0,H*0.4),ww,rand(40,180));
  }
  x.fillStyle='rgba(30,34,38,0.25)';x.fillRect(0,H-10,W,10);
  noiseOverlay(x,W,H,7);
  return c;
}
const RT_FX={ fans:[], blink:[], steam:null, laundry:[], cityMats:[], t:0 };

function buildRooftopScene(ctx){
  /* index.html module 作用域里的工具由 ctx 注入；cvs/rand/TAU 同时喂给上面的贴图函数 */
  cvs = ctx.cvs; rand = ctx.rand; TAU = ctx.TAU;
  var MAP = ctx.MAP, MAT = ctx.MAT, THREE = ctx.THREE, world = ctx.world, fixtures = ctx.fixtures,
      smFree = ctx.smFree, addHit = ctx.addHit, addNormal = ctx.addNormal,
      mkTex = ctx.mkTex, texCrateWood = ctx.texCrateWood;
  RT_FX.fans.length=0;RT_FX.blink.length=0;RT_FX.steam=null;RT_FX.laundry.length=0;RT_FX.cityMats.length=0;
  const B=MAP.enemyBounds, cx=(B.minX+B.maxX)/2, cz=(B.minZ+B.maxZ)/2;
  const W=B.maxX-B.minX, D=B.maxZ-B.minZ;
  const PARAPET=1.15;

  /* ---- 天穹：等距柱状贴图球，包住一切 ---- */
  const sky=new THREE.Mesh(new THREE.SphereGeometry(190,28,14),
    new THREE.MeshBasicMaterial({map:mkTex(texRtSky(),1,1),side:THREE.BackSide,fog:false,depthWrite:false}));
  sky.position.set(cx,0,cz);sky.renderOrder=-10;sky.frustumCulled=false;world.add(sky);

  /* ---- 地面层 1：水泥主面 ---- */
  const floorTex=mkTex(texRtFloor(),W/6,D/6);
  const floor=new THREE.Mesh(new THREE.PlaneGeometry(W+2,D+2),
    addNormal(new THREE.MeshStandardMaterial({map:floorTex,color:0xa2a6aa,roughness:.94,metalness:.02}),0.25));
  floor.rotation.x=-Math.PI/2;floor.position.set(cx,0,cz);world.add(addHit(floor));

  /* ---- 地面层 2：排水沟（沿女儿墙内侧，卵石） ---- */
  const gravelTex=mkTex(texRtGravel(),1,1);
  [[cx,B.minZ+0.5,W-1.6,0.5,0],[cx,B.maxZ-0.5,W-1.6,0.5,0],[B.minX+0.5,cz,0.5,D-1.6,0],[B.maxX-0.5,cz,0.5,D-1.6,0]].forEach(function(g){
    const t=gravelTex.clone();t.needsUpdate=true;t.repeat.set(Math.max(2,g[2]/1.2),Math.max(2,g[3]/1.2));
    const m=new THREE.Mesh(new THREE.PlaneGeometry(g[2],g[3]),
      new THREE.MeshStandardMaterial({map:t,roughness:.95,color:0x9a9ea2}));
    m.rotation.x=-Math.PI/2;m.position.set(g[0],0.008,g[1]);world.add(m);
  });

  /* ---- 地面层 3：裂缝 + 污渍贴花 ×16 ---- */
  const crackTex=mkTex(texRtCrack(),1,1);
  const crackMat=new THREE.MeshStandardMaterial({map:crackTex,transparent:true,opacity:.85,roughness:.95,depthWrite:false});
  for(let i=0;i<16;i++){
    const px=rand(-14,14), pz=rand(-12,12);
    if(!smFree(px,pz,0.6))continue;
    const m=new THREE.Mesh(new THREE.PlaneGeometry(rand(2.0,3.6),rand(2.0,3.6)),crackMat);
    m.rotation.x=-Math.PI/2;m.rotation.z=rand(0,TAU);
    m.position.set(px,0.012,pz);world.add(m);
  }

  /* ---- 地面层 4：水洼（浅蓝反光水面，径向渐隐贴图） ---- */
  const puddleTex=mkTex(texRtPuddle(),1,1);
  for(let i=0;i<9;i++){
    const px=rand(-13,13), pz=rand(-11.5,11.5);
    if(!smFree(px,pz,1.0))continue;
    const p=new THREE.Mesh(new THREE.CircleGeometry(1,20),
      new THREE.MeshStandardMaterial({map:puddleTex,color:0x8698b0,roughness:.08,metalness:.05,
        emissive:0x1b2636,emissiveIntensity:.9,transparent:true,opacity:0.9,depthWrite:false}));
    p.rotation.x=-Math.PI/2; p.rotation.z=rand(0,TAU);
    p.scale.set(rand(0.7,1.6),rand(0.45,1.0),1);
    p.position.set(px,0.014,pz);world.add(p);
  }

  /* ---- 女儿墙（四面）+ 压顶（混凝土贴图） + 城市远景 ---- */
  const wallBase=texRtWall();
  function wallMatFor(len){
    const t=mkTex(wallBase, Math.max(1,len/3), 1);
    return addNormal(new THREE.MeshStandardMaterial({map:t,color:0xb2b6ba,roughness:.92}),0.25);
  }
  const capMat=new THREE.MeshStandardMaterial({color:0xb2b6ba,roughness:.85});
  [[B.minX-0.35,cz,0.5,D+2],[B.maxX+0.35,cz,0.5,D+2]].forEach(function(w){
    const m=new THREE.Mesh(new THREE.BoxGeometry(w[2],PARAPET,w[3]),wallMatFor(w[3]));
    m.position.set(w[0],PARAPET/2,w[1]);world.add(addHit(m));
    const cap=new THREE.Mesh(new THREE.BoxGeometry(w[2]+0.12,0.1,w[3]+0.12),capMat);
    cap.position.set(w[0],PARAPET+0.05,w[1]);world.add(cap);
  });
  [[cx,B.minZ-0.35],[cx,B.maxZ+0.35]].forEach(function(w){
    const m=new THREE.Mesh(new THREE.BoxGeometry(W+2.7,PARAPET,0.5),wallMatFor(W+2.7));
    m.position.set(w[0],PARAPET/2,w[1]);world.add(addHit(m));
    const cap=new THREE.Mesh(new THREE.BoxGeometry(W+2.7,0.1,0.62),capMat);
    cap.position.set(w[0],PARAPET+0.05,w[1]);world.add(cap);
  });
  /* 女儿墙警示条（四边中段贴 hazard） */
  const hazTex=mkTex(texRtHazard(),1,1);
  const hazMat=new THREE.MeshStandardMaterial({map:hazTex,roughness:.85});
  [[0,B.minZ+0.12,W*0.5],[0,B.maxZ-0.12,W*0.5],[B.minX+0.12,0,D*0.5],[B.maxX-0.12,0,D*0.5]].forEach(function(p,i){
    const t=hazTex.clone();t.needsUpdate=true;t.repeat.set(6,1);
    const m=new THREE.Mesh(new THREE.PlaneGeometry(i<2?p[2]:0.9,0.5),
      new THREE.MeshStandardMaterial({map:t,roughness:.85}));
    if(i<2){m.position.set(p[0],0.6,p[1]);m.rotation.y=(p[1]<0?0:Math.PI);}
    else{m.position.set(p[0],0.6,p[1]);m.rotation.y=(p[0]<0?Math.PI/2:-Math.PI/2);}
    world.add(m);
  });

  /* ---- 城市远景：近圈 14 栋 + 远圈 22 栋 + 剪影圈 20 栋 ---- */
  const cityWinBase=mkTex(texRtCityWin(),1,1);
  const roofMat=new THREE.MeshStandardMaterial({color:0x1a2030,roughness:.95,metalness:.04});
  const cityTints=[0x8a94a8,0x9a8aa8,0x7f97a0,0x8f8f9c,0xa08f96];
  const signDefs=[['HOTEL','#ff3b6b'],['24H','#38d8ff'],['DINER','#ffd23a'],['NOODLE','#ff7a3a'],['ARCADE','#b06bff'],['LIQUOR','#3aff9a'],['BAR','#ff9ad0'],['OPEN','#ff4a5a'],['PARKING','#4aa8ff']];
  const glowTex=mkTex(texRtGlow(),1,1);
  function addNeonSign(text,color,w,h,pos,rotY,lightI){
    const grp=new THREE.Group();
    const t=mkTex(texRtNeon(text,color),1,1);
    const back=new THREE.Mesh(new THREE.PlaneGeometry(w*1.04,h*1.06),
      new THREE.MeshStandardMaterial({color:0x10141e,roughness:.8,metalness:.3}));
    const halo=new THREE.Mesh(new THREE.PlaneGeometry(w*1.6,h*1.9),
      new THREE.MeshBasicMaterial({map:glowTex,color:new THREE.Color(color),transparent:true,opacity:.32,blending:THREE.AdditiveBlending,depthWrite:false,fog:false}));
    halo.position.z=0.01;
    const face=new THREE.Mesh(new THREE.PlaneGeometry(w,h),
      new THREE.MeshBasicMaterial({map:t,transparent:true,blending:THREE.AdditiveBlending,depthWrite:false,fog:false}));
    face.position.z=0.03;
    grp.add(back);grp.add(halo);grp.add(face);
    grp.position.copy(pos);grp.rotation.y=rotY;
    world.add(grp);
    if(lightI) fixtures.push({p:new THREE.Vector3(pos.x,pos.y,pos.z),c:new THREE.Color(color).getHex(),i:lightI,d:18});
    return grp;
  }
  for(let i=0;i<36;i++){
    const nearRing=i<14;
    const ang=(nearRing?i:i-14)/(nearRing?14:22)*TAU+rand(-.07,.07);
    const dist=nearRing?rand(20,32):rand(34,60);
    const px=Math.cos(ang)*dist, pz=Math.sin(ang)*dist;
    const bw=nearRing?rand(5,10):rand(8,15);
    const bh=nearRing?rand(12,26):rand(10,36);
    const bd=nearRing?rand(5,10):rand(8,15);
    const wt=cityWinBase.clone();wt.needsUpdate=true;
    wt.repeat.set(Math.max(.5,bw/18),Math.max(.5,bh/72));
    const sideMat=new THREE.MeshStandardMaterial({map:wt,color:cityTints[i%5],roughness:.86,metalness:.06,
      emissive:0xffffff,emissiveMap:wt,emissiveIntensity:nearRing?rand(.55,.95):rand(.4,.72)});
    RT_FX.cityMats.push(sideMat);
    const b=new THREE.Mesh(new THREE.BoxGeometry(bw,bh,bd),[sideMat,sideMat,roofMat,roofMat,sideMat,sideMat]);
    const topY=bh-6;
    b.position.set(cx+px,topY-bh/2,cz+pz);
    b.rotation.y=rand(-.25,.25);
    world.add(b);
    /* 近圈楼顶细节：小水箱 / 天线红灯 / 招牌 */
    if(nearRing && i%2===0){
      const tank=new THREE.Mesh(new THREE.CylinderGeometry(.8,.8,1.5,10),
        new THREE.MeshStandardMaterial({color:0x6a7280,roughness:.6,metalness:.4}));
      tank.position.set(cx+px+rand(-bw*.2,bw*.2),topY+0.8,cz+pz+rand(-bd*.2,bd*.2));world.add(tank);
    }
    if(bh>16 && i%3===1){
      const h=2.2;
      const mast=new THREE.Mesh(new THREE.CylinderGeometry(.08,.12,h,6),
        new THREE.MeshStandardMaterial({color:0x555c68,roughness:.5,metalness:.6}));
      mast.position.set(cx+px+rand(-bw*.25,bw*.25),topY+h/2,cz+pz+rand(-bd*.25,bd*.25));world.add(mast);
      const lt=new THREE.Mesh(new THREE.SphereGeometry(.18,6,5),
        new THREE.MeshStandardMaterial({color:0xff2a1a,emissive:0xff2a1a,emissiveIntensity:1,fog:false}));
      lt.position.set(mast.position.x,topY+h+.1,mast.position.z);world.add(lt);
      RT_FX.blink.push({mat:lt.material,ph:rand(0,TAU),spd:rand(1.0,1.8)});
    }
    if(nearRing && i%2===1){
      const sd=signDefs[(i>>1)%signDefs.length];
      const sw=rand(4.4,6.0), sh=sw*0.31;
      const toC=Math.atan2(-px,-pz);
      /* 支撑距离按楼体自转（±0.25 rad）算：局部方向 u 的盒面距离 = 1/(|ux|/(bw/2)+|uz|/(bd/2)) */
      const ux=Math.sin(toC), uz=Math.cos(toC);
      const cr2=Math.cos(b.rotation.y), sr2=Math.sin(b.rotation.y);
      const lx=ux*cr2-uz*sr2, lz=ux*sr2+uz*cr2;
      const sup=1/(Math.abs(lx)/(bw*0.5)+Math.abs(lz)/(bd*0.5))+0.28;
      const rx=cx+px+ux*sup;
      const rz=cz+pz+uz*sup;
      addNeonSign(sd[0],sd[1],sw,sh,new THREE.Vector3(rx,topY+sh/2+0.45,rz),toC,22);
      const post=new THREE.Mesh(new THREE.BoxGeometry(0.1,sh+0.5,0.1),MAT.darkSteel);
      post.position.set(rx,topY+(sh+0.5)/2,rz);world.add(post);
    }
  }
  /* 最远一圈剪影楼（压住地平线） */
  for(let i=0;i<20;i++){
    const ang=i/20*TAU+rand(-.1,.1), dist=rand(72,100);
    const bw=rand(10,22), bh=rand(16,40), bd=rand(10,22);
    const wt=cityWinBase.clone();wt.needsUpdate=true;
    wt.repeat.set(Math.max(.5,bw/18),Math.max(.5,bh/72));
    const sm=new THREE.MeshStandardMaterial({map:wt,color:0x2a3346,roughness:.95,
      emissive:0xffffff,emissiveMap:wt,emissiveIntensity:0.3});
    const m=new THREE.Mesh(new THREE.BoxGeometry(bw,bh,bd),[sm,sm,roofMat,roofMat,sm,sm]);
    m.position.set(cx+Math.cos(ang)*dist,bh/2-8,cz+Math.sin(ang)*dist);
    world.add(m);
  }
  /* 远处一根水塔剪影 */
  const silMat=new THREE.MeshStandardMaterial({color:0x101218,roughness:.95});
  const towerBase=new THREE.Mesh(new THREE.BoxGeometry(1.4,16,1.4),silMat);
  towerBase.position.set(cx-34,6,cz-28);world.add(towerBase);
  const tankSil=new THREE.Mesh(new THREE.CylinderGeometry(2.2,2.2,3.2,10),silMat);
  tankSil.position.set(cx-34,15.5,cz-28);world.add(tankSil);

  /* ---- 航空障碍灯 ×3（夜空点景） ---- */
  [[cx+26,30,cz-38],[cx-40,26,cz+18],[cx+12,38,cz+44]].forEach(function(p2,bi){
    const lamp=new THREE.Mesh(new THREE.SphereGeometry(0.35,6,4),
      new THREE.MeshStandardMaterial({color:0xff2a1a,emissive:0xff2a1a,emissiveIntensity:1,fog:false}));
    lamp.position.set(p2[0],p2[1],p2[2]);world.add(lamp);
    RT_FX.blink.push({mat:lamp.material,ph:rand(0,TAU),spd:rand(1.2,2.2)+bi});
  });

  /* ---- 天线塔（东南角视觉主高件，红灯呼吸） ---- */
  const antMat=new THREE.MeshStandardMaterial({color:0xb8bec2,roughness:.4,metalness:.75});
  const antBase=new THREE.Mesh(new THREE.BoxGeometry(1.0,0.3,1.0),new THREE.MeshStandardMaterial({color:0x5e6468,roughness:.85}));
  antBase.position.set(12.8,0.15,8.5);world.add(antBase);
  const mast=new THREE.Mesh(new THREE.CylinderGeometry(0.07,0.1,6.4,8),antMat);
  mast.position.set(12.8,3.5,8.5);world.add(mast);
  [2.4,3.8,5.2].forEach(function(yy,i){
    const arm=new THREE.Mesh(new THREE.BoxGeometry(0.05,0.05,1.6-i*0.4),antMat);
    arm.position.set(12.8,yy,8.5);world.add(arm);
    const tip=new THREE.Mesh(new THREE.SphereGeometry(0.06,6,4),antMat);
    tip.position.set(12.8,yy,8.5-(0.8-i*0.2));world.add(tip);
  });
  const beacon=new THREE.Mesh(new THREE.SphereGeometry(0.11,8,6),
    new THREE.MeshStandardMaterial({color:0xff2a1a,emissive:0xff2a1a,emissiveIntensity:1,roughness:.4}));
  beacon.position.set(12.8,6.85,8.5);world.add(beacon);
  fixtures.push({p:new THREE.Vector3(12.8,6.8,8.5),c:0xff3a2a,i:10,d:10});
  RT_FX.blink.push({mat:beacon.material,ph:rand(0,TAU),spd:2.2});
  [[-1.2,1.2],[1.2,1.2],[-1.2,-1.2],[1.2,-1.2]].forEach(function(o2){
    const guy=new THREE.Mesh(new THREE.CylinderGeometry(0.012,0.012,5.6,4),antMat);
    guy.position.set(12.8+o2[0]*0.8,2.8,8.5+o2[1]*0.8);
    guy.rotation.z=o2[0]*0.12;guy.rotation.x=-o2[1]*0.12;world.add(guy);
  });

  /* ---- 女儿墙壁灯 ×8 ---- */
  [[-7,B.maxZ-0.34,Math.PI],[7,B.maxZ-0.34,Math.PI],[-7,B.minZ+0.34,0],[7,B.minZ+0.34,0],[B.minX+0.34,-6,Math.PI/2],[B.minX+0.34,6,Math.PI/2],[B.maxX-0.34,-6,-Math.PI/2],[B.maxX-0.34,6,-Math.PI/2]].forEach(function(p3){
    const lamp=new THREE.Mesh(new THREE.BoxGeometry(0.26,0.14,0.06),
      new THREE.MeshStandardMaterial({color:0xffe8b0,emissive:0xffd890,emissiveIntensity:1.6,roughness:.5}));
    lamp.position.set(p3[0],1.35,p3[1]);lamp.rotation.y=p3[2];world.add(lamp);
    fixtures.push({p:new THREE.Vector3(p3[0],1.5,p3[1]),c:0xffd8a0,i:8,d:16});
  });

  /* ---- 屋顶霓虹招牌（两间机房朝场内的墙面） ---- */
  addNeonSign('ROOFTOP','#ff3b6b',2.6,0.8,new THREE.Vector3(-11.0,2.12,-8.0+0.08),0,26);
  addNeonSign('DINER','#ffd23a',2.2,0.68,new THREE.Vector3(11.0,2.12,-8.0+0.08),0,22);

  /* ---- 屋顶挂灯串（横跨东西，14 颗暖珠） ---- */
  (function(){
    const xa=B.minX-0.35,xb=B.maxX+0.35, zz=-5.6, hy=3.25, sag=0.55;
    [-1,1].forEach(function(s){
      const px=s<0?xa:xb;
      const pole=new THREE.Mesh(new THREE.CylinderGeometry(.05,.07,hy-PARAPET,6),
        new THREE.MeshStandardMaterial({color:0x2a2f36,roughness:.6,metalness:.5}));
      pole.position.set(px,PARAPET+(hy-PARAPET)/2,zz);world.add(pole);
    });
    const bulbMat=new THREE.MeshBasicMaterial({color:0xfff0c8,fog:false});
    const N=14;
    let prev=null;
    for(let i=0;i<=N;i++){
      const t=i/N;
      const bx=xa+(xb-xa)*t;
      const by=hy-Math.sin(Math.PI*t)*sag-0.06;
      const b=new THREE.Mesh(new THREE.SphereGeometry(0.105,8,6),bulbMat);
      b.position.set(bx,by,zz);world.add(b);
      if(prev){
        const dx=bx-prev.x, dy=by-prev.y, len=Math.sqrt(dx*dx+dy*dy);
        const w=new THREE.Mesh(new THREE.CylinderGeometry(0.008,0.008,len,4),
          new THREE.MeshStandardMaterial({color:0x1a1c20,roughness:.9}));
        w.position.set((bx+prev.x)/2,(by+prev.y)/2+0.02,zz);
        w.rotation.z=Math.atan2(dx,dy);
        world.add(w);
      }
      prev={x:bx,y:by};
    }
    fixtures.push({p:new THREE.Vector3(xa+(xb-xa)*0.3,hy-0.45,zz),c:0xffc070,i:8,d:14});
    fixtures.push({p:new THREE.Vector3(xa+(xb-xa)*0.7,hy-0.45,zz),c:0xffc070,i:8,d:14});
  })();

  /* ---- 卫星锅 ×2 + 天窗（机房顶） ---- */
  [[11.2,-9.6],[-12.4,-9.4]].forEach(function(p){
    const pole=new THREE.Mesh(new THREE.CylinderGeometry(.04,.05,1.0,6),
      new THREE.MeshStandardMaterial({color:0x6a7078,roughness:.5,metalness:.6}));
    pole.position.set(p[0],3.1,p[1]);world.add(pole);
    const dish=new THREE.Mesh(new THREE.SphereGeometry(0.52,14,8,0,TAU,0,Math.PI*0.42),
      new THREE.MeshStandardMaterial({color:0x9aa2aa,roughness:.45,metalness:.5,side:THREE.DoubleSide}));
    dish.position.set(p[0],3.72,p[1]);dish.rotation.set(-0.9,0.6,0);world.add(dish);
  });
  const skylight=new THREE.Mesh(new THREE.BoxGeometry(1.6,0.16,1.0),
    new THREE.MeshStandardMaterial({color:0x2a2f36,roughness:.5}));
  skylight.position.set(12.4,2.72,-10.4);world.add(skylight);
  const skylightGlow=new THREE.Mesh(new THREE.PlaneGeometry(1.44,0.84),
    new THREE.MeshBasicMaterial({color:0xffe0a8}));
  skylightGlow.rotation.x=-Math.PI/2;skylightGlow.position.set(12.4,2.81,-10.4);world.add(skylightGlow);
  fixtures.push({p:new THREE.Vector3(12.4,2.95,-10.4),c:0xffd890,i:7,d:14});
  /* ---- 逐障碍按 kind 出视觉（物理已在 play.obstacles） ---- */
  const grillTex=mkTex(texRtGrill(),1,1);
  const brickTex=mkTex(texRtBrick(),1,1);
  const doorTex=mkTex(texRtDoor(),1,1);
  const tarpTex=mkTex(texRtTarp(),1,1);
  const planterTex=mkTex(texRtPlanter(),1,1);
  const pipeTex=mkTex(texRtPipe(),1,1);
  const crateTexR=mkTex(texCrateWood(),1,1);
  const O=MAP.obstacles||[];
  for(let i=0;i<O.length;i++){
    const o=O[i], kind=o.kind||'';
    if(o.type==='box'){
      const w=o.maxX-o.minX, d=o.maxZ-o.minZ;
      const ox=(o.minX+o.maxX)/2, oz=(o.minZ+o.maxZ)/2;
      if(kind==='hvac'){
        /* 机组：箱体+格栅面+风扇框+风扇叶(转)+双管+支脚×4+警示条 = 10 mesh */
        const H2=1.1;
        const body=new THREE.Mesh(new THREE.BoxGeometry(w,H2,d),
          new THREE.MeshStandardMaterial({color:0x8a9096,roughness:.7,metalness:.3}));
        body.position.set(ox,H2/2,oz);world.add(addHit(body));
        /* 顶部格栅 + 四面垂直出风百叶（平视可见的细节） */
        const gt=grillTex.clone();gt.needsUpdate=true;gt.repeat.set(1,1);
        const grill=new THREE.Mesh(new THREE.PlaneGeometry(w*0.94,d*0.94),
          new THREE.MeshStandardMaterial({map:gt,roughness:.6,metalness:.4}));
        grill.position.set(ox,H2+0.011,oz);grill.rotation.x=-Math.PI/2;world.add(grill);
        [[1,0],[-1,0],[0,1],[0,-1]].forEach(function(side3){
          const gv=grillTex.clone();gv.needsUpdate=true;gv.repeat.set(2,1);
          const side=new THREE.Mesh(new THREE.PlaneGeometry((side3[0]!==0?w:d)*0.9,H2*0.55),
            new THREE.MeshStandardMaterial({map:gv,roughness:.6,metalness:.4}));
          side.position.set(ox+side3[0]*(w/2+0.012),H2*0.42,oz+side3[1]*(d/2+0.012));
          if(side3[1]!==0)side.rotation.y=side3[1]>0?0:Math.PI;
          else side.rotation.y=side3[0]>0?Math.PI/2:-Math.PI/2;
          world.add(side);
        });
        /* 两个风扇框 + 叶片（RT_FX.fans 驱动旋转） */
        [-1,1].forEach(function(sx){
          const ring=new THREE.Mesh(new THREE.TorusGeometry(0.34,0.045,8,18),
            new THREE.MeshStandardMaterial({color:0x30363a,roughness:.5,metalness:.6}));
          ring.rotation.x=-Math.PI/2;ring.position.set(ox+sx*w*0.24,H2+0.05,oz);world.add(ring);
          const blades=new THREE.Group();
          for(let b2=0;b2<4;b2++){
            const bl=new THREE.Mesh(new THREE.BoxGeometry(0.62,0.02,0.11),
              new THREE.MeshStandardMaterial({color:0xc8d0d6,roughness:.35,metalness:.65}));
            bl.rotation.set(Math.PI/2,b2/4*TAU,0);
            blades.add(bl);
          }
          const hub=new THREE.Mesh(new THREE.CylinderGeometry(0.07,0.07,0.06,10),
            new THREE.MeshStandardMaterial({color:0x30363a,roughness:.4,metalness:.6}));
          blades.add(hub);
          blades.position.set(ox+sx*w*0.24,H2+0.06,oz);world.add(blades);
          RT_FX.fans.push({node:blades,spd:rand(4,7)*sx});
        });
        /* 管道两根 + 支脚 + 警示条 */
        [-1,1].forEach(function(sx2){
          const pipe=new THREE.Mesh(new THREE.CylinderGeometry(0.07,0.07,w*0.5,8),
            new THREE.MeshStandardMaterial({map:pipeTex,roughness:.8}));
          pipe.rotation.z=Math.PI/2;pipe.position.set(ox+sx2*w*0.28,H2*0.55,oz+d/2+0.1);world.add(pipe);
        });
        [[-1,-1],[1,-1],[-1,1],[1,1]].forEach(function(cc){
          const leg=new THREE.Mesh(new THREE.BoxGeometry(0.08,0.1,0.08),MAT.darkSteel);
          leg.position.set(ox+cc[0]*(w/2-0.12),0.05,oz+cc[1]*(d/2-0.12));world.add(leg);
        });
        const hz=hazTex.clone();hz.needsUpdate=true;hz.repeat.set(2,1);
        const hz2=new THREE.Mesh(new THREE.PlaneGeometry(w*0.9,0.18),
          new THREE.MeshStandardMaterial({map:hz,roughness:.85}));
        hz2.position.set(ox,0.24,oz+d/2+0.012);world.add(hz2);
        /* 顶部检修灯（每台一盏，暖白小盒） */
        const workLamp=new THREE.Mesh(new THREE.BoxGeometry(0.16,0.1,0.1),
          new THREE.MeshStandardMaterial({color:0xfff2d0,emissive:0xffe8b0,emissiveIntensity:1.8,roughness:.5}));
        workLamp.position.set(ox-w*0.28,H2+0.14,oz-d*0.2);world.add(workLamp);
        fixtures.push({p:new THREE.Vector3(ox-w*0.28,H2+0.3,oz-d*0.2),c:0xffe0a8,i:3,d:12});
      } else if(kind==='penthouse'){
        /* 机房：砖墙+顶+门+EXIT灯+排风机+檐口+管道 = 9 mesh */
        const H2=2.6;
        const bt=brickTex.clone();bt.needsUpdate=true;bt.repeat.set(Math.max(2,w/2),2);
        const body=new THREE.Mesh(new THREE.BoxGeometry(w,H2,d),
          addNormal(new THREE.MeshStandardMaterial({map:bt,color:0xa89484,roughness:.9}),0.2));
        body.position.set(ox,H2/2,oz);world.add(addHit(body));
        const roof=new THREE.Mesh(new THREE.BoxGeometry(w+0.3,0.18,d+0.3),
          new THREE.MeshStandardMaterial({color:0x6e7276,roughness:.9}));
        roof.position.set(ox,H2+0.09,oz);world.add(roof);
        const door=new THREE.Mesh(new THREE.PlaneGeometry(1.0,2.1),
          new THREE.MeshStandardMaterial({map:doorTex,roughness:.8}));
        door.position.set(ox,H2/2-0.15,oz+d/2+0.012);world.add(door);
        const exit=new THREE.Mesh(new THREE.BoxGeometry(0.44,0.2,0.08),
          new THREE.MeshStandardMaterial({color:0x2f9e5a,emissive:0x2f9e5a,emissiveIntensity:.9,roughness:.6}));
        exit.position.set(ox+0.7,2.35,oz+d/2+0.06);world.add(exit);
        fixtures.push({p:new THREE.Vector3(ox+0.7,2.3,oz+d/2+0.2),c:0x5aff9a,i:4,d:12});
        const fan=new THREE.Mesh(new THREE.CylinderGeometry(0.4,0.4,0.22,12),
          new THREE.MeshStandardMaterial({color:0x5a6266,roughness:.6,metalness:.4}));
        fan.position.set(ox-w*0.28,H2+0.3,oz);world.add(fan);
        const vent=new THREE.Mesh(new THREE.TorusGeometry(0.4,0.03,6,16),MAT.darkSteel);
        vent.rotation.x=Math.PI/2;vent.position.set(ox-w*0.28,H2+0.42,oz);world.add(vent);
        const pipe2=new THREE.Mesh(new THREE.CylinderGeometry(0.12,0.12,d*0.7,8),
          new THREE.MeshStandardMaterial({map:pipeTex,roughness:.8}));
        pipe2.rotation.x=Math.PI/2;pipe2.position.set(ox+w/2-0.3,H2+0.5,oz);world.add(pipe2);
      } else if(kind==='ventbox'){
        /* 通风井：混凝土井身+格栅顶+警示箍 = 4 mesh */
        const H2=0.9;
        const body=new THREE.Mesh(new THREE.BoxGeometry(w,H2,d),
          new THREE.MeshStandardMaterial({color:0x8a8e92,roughness:.9}));
        body.position.set(ox,H2/2,oz);world.add(addHit(body));
        const gt2=grillTex.clone();gt2.needsUpdate=true;gt2.repeat.set(1,1);
        const top=new THREE.Mesh(new THREE.PlaneGeometry(w*0.9,d*0.9),
          new THREE.MeshStandardMaterial({map:gt2,roughness:.7,metalness:.3}));
        top.rotation.x=-Math.PI/2;top.position.set(ox,H2+0.012,oz);world.add(top);
        const hz3=hazTex.clone();hz3.needsUpdate=true;hz3.repeat.set(3,1);
        const band=new THREE.Mesh(new THREE.PlaneGeometry(w+0.02,0.22),
          new THREE.MeshStandardMaterial({map:hz3,roughness:.85}));
        band.position.set(ox,H2*0.6,oz+d/2+0.012);world.add(band);
        const band2=band.clone();band2.material=new THREE.MeshStandardMaterial({map:hz3,roughness:.85});
        band2.position.set(ox,H2*0.6,oz-d/2-0.012);band2.rotation.y=Math.PI;world.add(band2);
      } else if(kind==='crate'){
        /* 杂物堆：木箱×3+防水布+轮胎 = 6 mesh */
        for(let k=0;k<3;k++){
          const hh=rand(.3,.6);
          const bx=new THREE.Mesh(new THREE.BoxGeometry(rand(.4,.7),hh,rand(.4,.6)),
            addNormal(new THREE.MeshStandardMaterial({map:crateTexR,color:0xa88a5a,roughness:.9}),0.2));
          bx.position.set(ox+rand(-.25,.25),hh/2,oz+rand(-.2,.2));
          bx.rotation.y=rand(0,TAU);world.add(bx);
        }
        const tarp=new THREE.Mesh(new THREE.BoxGeometry(w*0.8,0.06,d*0.8),
          new THREE.MeshStandardMaterial({map:tarpTex,roughness:.95}));
        tarp.position.set(ox,0.55,oz);tarp.rotation.y=rand(-.2,.2);world.add(tarp);
        const tire=new THREE.Mesh(new THREE.TorusGeometry(0.34,0.13,8,14),
          new THREE.MeshStandardMaterial({color:0x141618,roughness:.95}));
        tire.rotation.x=-Math.PI/2;tire.position.set(ox-w*0.32,0.14,oz);world.add(tire);
        const tire2=new THREE.Mesh(new THREE.TorusGeometry(0.34,0.13,8,14),
          new THREE.MeshStandardMaterial({color:0x141618,roughness:.95}));
        tire2.rotation.x=-Math.PI/2;tire2.position.set(ox-w*0.32+0.2,0.32,oz+0.1);world.add(tire2);
      }
    } else if(o.type==='circle'){
      if(kind==='watertank'){
        /* 水箱：4 竖直塔腿 + 上下环梁 + 4 面对角撑 + 承压盘 + 罐体(2 道箍) + 锥顶 + 双轨爬梯 + 水位管 + 铭牌 */
        const H2=2.2, rTop=o.r*0.82, L=o.r*0.5;
        const steelMat=new THREE.MeshStandardMaterial({color:0x8d959c,roughness:.5,metalness:.6});
        const darkMat=new THREE.MeshStandardMaterial({color:0x5d666c,roughness:.55,metalness:.5});
        const rod=function(a,b,rad,mat){
          const dv=new THREE.Vector3().subVectors(b,a), len=dv.length();
          const m=new THREE.Mesh(new THREE.CylinderGeometry(rad,rad,len,8),mat||steelMat);
          m.position.copy(a).addScaledVector(dv,0.5);
          m.quaternion.setFromUnitVectors(new THREE.Vector3(0,1,0),dv.normalize());
          world.add(m);return m;
        };
        const cr=[[-1,-1],[1,-1],[1,1],[-1,1]];
        const pt3=function(cc,y){return new THREE.Vector3(o.x+cc[0]*L,y,o.z+cc[1]*L);};
        cr.forEach(function(cc){
          const leg=new THREE.Mesh(new THREE.CylinderGeometry(0.07,0.09,H2,10),steelMat);
          leg.position.set(o.x+cc[0]*L,H2/2,o.z+cc[1]*L);world.add(leg);
          const pad=new THREE.Mesh(new THREE.BoxGeometry(0.3,0.06,0.3),darkMat);
          pad.position.set(o.x+cc[0]*L,0.03,o.z+cc[1]*L);world.add(pad);
        });
        [H2-0.12,H2*0.52].forEach(function(yy){
          cr.forEach(function(cc,i){
            rod(pt3(cc,yy),pt3(cr[(i+1)%4],yy),0.045,darkMat);
          });
        });
        cr.forEach(function(cc,i){
          rod(pt3(cc,0.2),pt3(cr[(i+1)%4],H2-0.2),0.034,steelMat);
        });
        const deck=new THREE.Mesh(new THREE.CylinderGeometry(rTop+0.07,rTop+0.07,0.1,24),darkMat);
        deck.position.set(o.x,H2+0.05,o.z);world.add(deck);
        const tank=new THREE.Mesh(new THREE.CylinderGeometry(rTop,rTop,1.5,24),
          new THREE.MeshStandardMaterial({color:0x9aa8ae,roughness:.35,metalness:.55}));
        tank.position.set(o.x,H2+0.1+0.75,o.z);world.add(addHit(tank));
        const lid=new THREE.Mesh(new THREE.CylinderGeometry(rTop*0.34,rTop+0.05,0.3,24),
          new THREE.MeshStandardMaterial({color:0x76838a,roughness:.45,metalness:.5}));
        lid.position.set(o.x,H2+0.1+1.5+0.15,o.z);world.add(lid);
        [H2+0.55,H2+1.25].forEach(function(by){
          const band=new THREE.Mesh(new THREE.CylinderGeometry(rTop+0.015,rTop+0.015,0.06,24),darkMat);
          band.position.set(o.x,by,o.z);world.add(band);
        });
        /* 爬梯：朝向场中心，双轨 + 横档 */
        const ux=(0-o.x), uz=(0-o.z), ul=Math.sqrt(ux*ux+uz*uz);
        const uX=ux/ul, uZ=uz/ul, angC=Math.atan2(uZ,uX);
        const tX=-uZ, tZ=uX, rl=rTop+0.12, hw=0.22, topY=H2+0.1+1.5;
        const lx=o.x+uX*rl, lz=o.z+uZ*rl;
        rod(new THREE.Vector3(lx-tX*hw,0.08,lz-tZ*hw),new THREE.Vector3(lx-tX*hw,topY,lz-tZ*hw),0.032,steelMat);
        rod(new THREE.Vector3(lx+tX*hw,0.08,lz+tZ*hw),new THREE.Vector3(lx+tX*hw,topY,lz+tZ*hw),0.032,steelMat);
        for(let yy=0.4;yy<topY-0.1;yy+=0.3){
          rod(new THREE.Vector3(lx-tX*hw,yy,lz-tZ*hw),new THREE.Vector3(lx+tX*hw,yy,lz+tZ*hw),0.022,steelMat);
        }
        /* 水位管（贴罐壁）+ 两个抱箍 */
        const angG=angC-0.75;
        const gx=o.x+Math.cos(angG)*(rTop+0.07), gz=o.z+Math.sin(angG)*(rTop+0.07);
        const gauge=new THREE.Mesh(new THREE.CylinderGeometry(0.034,0.034,1.3,8),
          new THREE.MeshStandardMaterial({color:0xd8b25a,roughness:.4,metalness:.3}));
        gauge.position.set(gx,H2+0.1+0.78,gz);world.add(gauge);
        [H2+0.35,H2+1.2].forEach(function(cy){
          const clamp=new THREE.Mesh(new THREE.BoxGeometry(0.2,0.05,0.05),darkMat);
          clamp.position.set(o.x+Math.cos(angG)*(rTop+0.04),cy,o.z+Math.sin(angG)*(rTop+0.04));
          clamp.rotation.y=-angG;world.add(clamp);
        });
        /* 黄铭牌：贴罐壁，法线朝外 */
        const angP=angC+0.7;
        const plate=new THREE.Mesh(new THREE.BoxGeometry(0.42,0.26,0.04),
          new THREE.MeshStandardMaterial({color:0xe8c93a,roughness:.8}));
        plate.position.set(o.x+Math.cos(angP)*(rTop+0.01),H2+0.82,o.z+Math.sin(angP)*(rTop+0.01));
        plate.rotation.y=Math.atan2(Math.cos(angP),Math.sin(angP));world.add(plate);
      } else if(kind==='antenna'){
        /* 物理圆已由天线塔视觉覆盖（塔建于固定坐标，与该障碍同心） */
        const stub=new THREE.Mesh(new THREE.CylinderGeometry(o.r*0.5,o.r*0.6,0.5,8),
          new THREE.MeshStandardMaterial({color:0x5e6468,roughness:.8}));
        stub.position.set(o.x,0.25,o.z);world.add(addHit(stub));
      } else if(kind==='planter'){
        /* 花坛：木箱+土面+植物簇+枯枝+标牌 = 7 mesh */
        const H2=0.55;
        const pt=planterTex.clone();pt.needsUpdate=true;pt.repeat.set(3,0.6);
        const box=new THREE.Mesh(new THREE.CylinderGeometry(o.r,o.r*0.92,H2,14),
          new THREE.MeshStandardMaterial({map:pt,roughness:.9}));
        box.position.set(o.x,H2/2,o.z);world.add(addHit(box));
        const soil=new THREE.Mesh(new THREE.CylinderGeometry(o.r*0.88,o.r*0.88,0.06,14),
          new THREE.MeshStandardMaterial({color:0x3a2e20,roughness:1}));
        soil.position.set(o.x,H2+0.02,o.z);world.add(soil);
        const leafPal=[0x2f6a3a,0x3a7a44,0x557a30];
        for(let k=0;k<6;k++){
          const bush=new THREE.Mesh(new THREE.SphereGeometry(rand(.14,.24),7,5),
            new THREE.MeshStandardMaterial({color:leafPal[k%3],roughness:.9}));
          const a2=k/6*TAU, rr=o.r*0.5;
          bush.position.set(o.x+Math.cos(a2)*rr,H2+rand(.1,.3),o.z+Math.sin(a2)*rr);
          bush.scale.y=rand(.7,1.2);world.add(bush);
        }
        const twig=new THREE.Mesh(new THREE.CylinderGeometry(0.012,0.02,0.8,4),
          new THREE.MeshStandardMaterial({color:0x5a4630,roughness:1}));
        twig.position.set(o.x+o.r*0.4,H2+0.4,o.z-o.r*0.3);twig.rotation.z=-0.3;world.add(twig);
      }
    }
  }

  /* ---- 晾衣绳（南侧，衣物 RT_FX.laundry 摆动） ---- */
  [[-4.5,12.2],[3.5,11.8]].forEach(function(p,i){
    const pole=new THREE.Mesh(new THREE.CylinderGeometry(0.035,0.045,1.9,8),
      new THREE.MeshStandardMaterial({color:0xb8bec2,roughness:.4,metalness:.6}));
    pole.position.set(p[0],0.95,p[1]);world.add(pole);
  });
  const rope=new THREE.Mesh(new THREE.CylinderGeometry(0.008,0.008,8.06,4),
    new THREE.MeshStandardMaterial({color:0xd8d2c4,roughness:1}));
  rope.rotation.z=Math.PI/2;rope.rotation.y=0.05;
  rope.position.set(-0.5,1.78,12.0);world.add(rope);
  const clothPal=[0xc94a3a,0x4a7ac9,0xd9c23a,0x8a9a7a];
  for(let k=0;k<4;k++){
    const pivot=new THREE.Group();
    const px=-3.6+k*2.05;
    pivot.position.set(px,1.78,12.0);
    const cloth=new THREE.Mesh(new THREE.PlaneGeometry(0.62,0.5),
      new THREE.MeshStandardMaterial({color:clothPal[k%4],roughness:.95,side:THREE.DoubleSide}));
    cloth.position.y=-0.26;pivot.add(cloth);
    const clip=new THREE.Mesh(new THREE.BoxGeometry(0.05,0.06,0.02),
      new THREE.MeshStandardMaterial({color:0xd8d2c4,roughness:.9}));
    clip.position.y=-0.02;pivot.add(clip);
    world.add(pivot);
    RT_FX.laundry.push({node:pivot,amp:rand(.06,.12),spd:rand(.8,1.6),ph:rand(0,TAU)});
  }

  /* ---- 蒸汽（机组上方，RT_FX.steam 漂移） ---- */
  const sn=40, spos=new Float32Array(sn*3);
  for(let i=0;i<sn;i++){
    spos[i*3]=rand(-12,12);spos[i*3+1]=rand(1.1,2.4);spos[i*3+2]=rand(-6,10);
  }
  const sgeo=new THREE.BufferGeometry();
  sgeo.setAttribute('position',new THREE.BufferAttribute(spos,3));
  const steam=new THREE.Points(sgeo,new THREE.PointsMaterial({
    color:0xb8c4d2,size:0.34,transparent:true,opacity:.10,depthWrite:false}));
  world.add(steam);RT_FX.steam=steam;

  /* ---- 沿女儿墙管线（保温棉圆柱 ×8） ---- */
  for(let i=0;i<8;i++){
    const len=rand(2,5);
    const seg=new THREE.Mesh(new THREE.CylinderGeometry(0.09,0.09,len,8),
      new THREE.MeshStandardMaterial({map:pipeTex,roughness:.8}));
    seg.rotation.z=Math.PI/2;
    seg.position.set(rand(-10,10),rand(0.3,0.7),B.minZ+rand(1.2,2.6));
    world.add(seg);
  }

  /* ---- 路面标线：设备巡检虚线（淡黄） ---- */
  const lineMat=new THREE.MeshStandardMaterial({color:0xd9b23a,roughness:.9,transparent:true,opacity:.55});
  for(let i=0;i<10;i++){
    const seg2=new THREE.Mesh(new THREE.PlaneGeometry(1.4,0.12),lineMat);
    seg2.rotation.x=-Math.PI/2;
    seg2.position.set(-10+i*2.2,0.01,rand(0.5,1.5));
    world.add(seg2);
  }

  /* ---- 地面散件：电线卷 / 塑料桶（打碎空旷） ---- */
  for(let i=0;i<4;i++){
    const px=rand(-13,13), pz=rand(-11,11);
    if(!smFree(px,pz,0.7))continue;
    const roll=new THREE.Mesh(new THREE.TorusGeometry(rand(.18,.3),rand(.05,.08),8,14),
      new THREE.MeshStandardMaterial({color:0xd0a030,roughness:.7}));
    roll.rotation.x=-Math.PI/2;roll.rotation.z=rand(0,TAU);
    roll.position.set(px,0.1,pz);world.add(roll);
  }
  [0xd9a03a,0x4a8ac9].forEach(function(col,i){
    const px=(i===0?-9:9.5), pz=(i===0?11.5:-9.5);
    if(!smFree(px,pz,0.6))return;
    const barrel=new THREE.Mesh(new THREE.CylinderGeometry(0.3,0.32,0.75,12),
      new THREE.MeshStandardMaterial({color:col,roughness:.8}));
    barrel.position.set(px,0.38,pz);world.add(barrel);
    const rim=new THREE.Mesh(new THREE.TorusGeometry(0.3,0.02,6,14),
      new THREE.MeshStandardMaterial({color:0x30363a,roughness:.6}));
    rim.rotation.x=Math.PI/2;rim.position.set(px,0.7,pz);world.add(rim);
  });
}

function updateRooftopFX(dt){
  if(RT_FX.steam===null)return;
  RT_FX.t+=dt;
  const t=RT_FX.t;
  for(const f of RT_FX.fans) f.node.rotation.y+=f.spd*dt;
  for(const b of RT_FX.blink) b.mat.emissiveIntensity=0.55+0.45*Math.sin(t*b.spd+b.ph);
  for(const l of RT_FX.laundry) l.node.rotation.x=Math.sin(t*l.spd+l.ph)*l.amp;
  for(const m of RT_FX.cityMats){
    if(!m.userData.k)m.userData.k=m.emissiveIntensity;
  }
  if(RT_FX.cityMats.length){
    const c=RT_FX.cityMats[(Math.floor(t*2))%RT_FX.cityMats.length];
    c.emissiveIntensity=c.userData.k*(0.72+0.28*Math.sin(t*3+c.userData.k*7));
  }
  const g=RT_FX.steam.geometry,a=g.attributes.position;
  for(let i=0;i<a.count;i++){
    a.array[i*3+1]+=dt*0.24;
    a.array[i*3]+=Math.sin(t*0.4+i)*0.0016;
    if(a.array[i*3+1]>2.6)a.array[i*3+1]=1.1;
  }
  a.needsUpdate=true;
}

window.updateRooftopFX = updateRooftopFX;

  M["rooftop"] = {
    id: "rooftop",
    version: 1,
    data: {"version":1,"id":"rooftop","name":"Rooftop","env":{"background":"#0b1020","fog":{"color":"#141c30","density":0.0075},"ambient":{"color":"#4c5878","intensity":0.95},"hemi":{"sky":"#6d7db0","ground":"#20242e","intensity":0.7}},"play":{"playerBounds":{"minX":-15.0,"maxX":15.0,"minZ":-13.0,"maxZ":13.0},"enemyBounds":{"minX":-15.0,"maxX":15.0,"minZ":-13.0,"maxZ":13.0},"playerSpawn":{"x":0.0,"y":0.0,"z":10.0},"floor":{"bands":[{"to":1000000000.0,"y":0}]},"obstacles":[{"type":"box","kind":"hvac","minX":-11.85,"maxX":-10.15,"minZ":2.85,"maxZ":4.15},{"type":"box","kind":"hvac","minX":-7.85,"maxX":-6.15,"minZ":6.85,"maxZ":8.15},{"type":"box","kind":"hvac","minX":-3.85,"maxX":-2.15,"minZ":-3.15,"maxZ":-1.85},{"type":"box","kind":"hvac","minX":0.65,"maxX":2.35,"minZ":3.85,"maxZ":5.15},{"type":"box","kind":"hvac","minX":5.15,"maxX":6.85,"minZ":-6.65,"maxZ":-5.35},{"type":"box","kind":"hvac","minX":10.15,"maxX":11.85,"minZ":2.35,"maxZ":3.65},{"type":"box","kind":"hvac","minX":-12.85,"maxX":-11.15,"minZ":-5.65,"maxZ":-4.35},{"type":"box","kind":"hvac","minX":6.15,"maxX":7.85,"minZ":8.85,"maxZ":10.15},{"type":"box","kind":"penthouse","minX":9.5,"maxX":13.5,"minZ":-12.0,"maxZ":-8.0},{"type":"box","kind":"penthouse","minX":-13.5,"maxX":-9.5,"minZ":-12.0,"maxZ":-8.0},{"type":"box","kind":"ventbox","minX":3.9,"maxX":5.1,"minZ":10.4,"maxZ":11.6},{"type":"box","kind":"ventbox","minX":-5.6,"maxX":-4.4,"minZ":-12.1,"maxZ":-10.9},{"type":"box","kind":"crate","minX":12.8,"maxX":14.2,"minZ":-4.1,"maxZ":-2.9},{"type":"box","kind":"crate","minX":-14.2,"maxX":-12.8,"minZ":-1.6,"maxZ":-0.4},{"type":"box","kind":"crate","minX":1.8,"maxX":3.2,"minZ":11.4,"maxZ":12.6},{"type":"circle","kind":"watertank","x":-11.5,"z":8.5,"r":1.7},{"type":"circle","kind":"antenna","x":12.8,"z":8.5,"r":0.55},{"type":"circle","kind":"planter","x":0.5,"z":-7.5,"r":0.9},{"type":"circle","kind":"planter","x":-8.5,"z":-7.5,"r":0.9},{"type":"circle","kind":"planter","x":8.5,"z":-7.5,"r":0.9}],"spawnZones":[{"name":"north-stair","rect":{"minX":-1.6,"maxX":1.6,"minZ":-12.9,"maxZ":-12.1},"weight":2},{"name":"east-ladder","rect":{"minX":14.3,"maxX":14.9,"minZ":5.5,"maxZ":7.5},"weight":1},{"name":"west-hatch","rect":{"minX":-14.9,"maxX":-14.3,"minZ":-3.5,"maxZ":-1.5},"weight":1}]}},
    build: function (ctx) { buildRooftopScene(ctx); }
  };
})();
