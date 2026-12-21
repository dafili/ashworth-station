/* maps/gas-station.js — 雨夜加油站（Gas Station）：地图数据 + 建造
   经典脚本：加载后注册到 window.__MAP_MODULES__['gas-station']。
   data 喂 mapkit.makeMap；build(ctx) 只加视觉，碰撞始终走 MAP.obstacles。
   构图：中间加油棚（4 柱 + 2 台加油机 + 发光顶棚），东侧便利店小楼，西后角围堰油罐区，
   棚外南侧两台废车，四周油桶与一道卷帘铁皮围挡。雨丝 / 棚灯闪 / 油桶滴油由 GS_FX 每帧驱动。 */
(function () {
  "use strict";
  var M = (window.__MAP_MODULES__ = window.__MAP_MODULES__ || {});
  var cvs, rand, TAU;

  /* ---- 画布助手（index.html module 作用域内同名函数的拷贝） ---- */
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

  /* ====================================================== 贴图集：雨夜加油站
     湿沥青 / 便利店墙砖 / 玻璃门海报 / 价目灯箱 / 铁皮围挡 / 油罐锈漆 / 油渍 / 雨棚顶板 /
     招牌字色块 / 地线油迹 / 桶身油迹。 */
  function texGsAsphalt(){
    const W=512,H=512,c=cvs(W,H),x=c.getContext('2d');
    x.fillStyle='#15191f';x.fillRect(0,0,W,H);
    for(let i=0;i<2400;i++){
      const v=Math.round(18+Math.random()*30);
      x.fillStyle='rgba('+v+','+(v+3)+','+(v+8)+','+rand(.12,.4)+')';
      x.fillRect(rand(0,W),rand(0,H),rand(1,3),rand(1,3));
    }
    for(let i=0;i<18;i++) splotch(x,rand(0,W),rand(0,H),rand(14,52),'#0b0e13',rand(.12,.32),7);
    /* 积水反光片：冷色高光 */
    for(let i=0;i<10;i++){
      x.fillStyle='rgba(86,120,168,'+rand(.05,.14)+')';
      x.beginPath();x.ellipse(rand(0,W),rand(0,H),rand(20,70),rand(8,26),rand(0,TAU),0,TAU);x.fill();
    }
    x.strokeStyle='rgba(5,7,10,0.5)';x.lineWidth=1.4;
    for(let i=0;i<9;i++){let px=rand(0,W),py=rand(0,H);x.beginPath();x.moveTo(px,py);
      for(let k=0;k<6;k++){px+=rand(-34,34);py+=rand(-34,34);x.lineTo(px,py);}x.stroke();}
    noiseOverlay(x,W,H,10);
    return c;
  }
  function texGsBrick(){
    const W=256,H=256,c=cvs(W,H),x=c.getContext('2d');
    x.fillStyle='#3a3f46';x.fillRect(0,0,W,H);
    const bh=16,bw=44;
    for(let r=0;r<H/bh;r++){
      const off=(r%2)*bw/2;
      for(let b=-1;b<W/bw+1;b++){
        const v=rand(-8,8);
        x.fillStyle='rgb('+Math.round(112+v)+','+Math.round(118+v)+','+Math.round(124+v)+')';
        x.fillRect(off+b*bw+1,r*bh+1,bw-3,bh-3);
      }
    }
    for(let r=0;r<=H/bh;r++){x.fillStyle='rgba(18,20,24,0.45)';x.fillRect(0,r*bh-1,W,2);}
    for(let i=0;i<16;i++) splotch(x,rand(0,W),rand(0,H),rand(4,18),'#1e2228',rand(.06,.18),5);
    /* 雨痕（竖向水渍） */
    for(let i=0;i<12;i++){x.fillStyle='rgba(12,14,18,'+rand(.08,.2)+')';x.fillRect(rand(0,W),rand(0,H*0.6),rand(2,5),rand(20,70));}
    noiseOverlay(x,W,H,7);
    return c;
  }
  function texGsShopGlass(){
    const W=256,H=256,c=cvs(W,H),x=c.getContext('2d');
    const g=x.createLinearGradient(0,0,0,H);
    g.addColorStop(0,'#203548');g.addColorStop(0.5,'#2c4a5e');g.addColorStop(1,'#16222e');
    x.fillStyle=g;x.fillRect(0,0,W,H);
    /* 柜架剪影 + 灯管 */
    x.fillStyle='rgba(255,224,150,0.55)';
    for(let i=0;i<3;i++) x.fillRect(14,20+i*74,W-28,6);
    x.fillStyle='rgba(10,14,18,0.55)';
    for(let i=0;i<5;i++) x.fillRect(18+i*46,34,W*0.12+8,H-60);
    x.fillStyle='rgba(255,180,90,0.35)';
    for(let i=0;i<18;i++){x.fillRect(20+rand(0,W-40),rand(44,H-30),rand(4,12),rand(3,8));}
    /* 反光斜条 */
    x.save();x.globalAlpha=.16;x.fillStyle='#cfe8ff';
    for(let i=0;i<4;i++){x.beginPath();x.moveTo(i*70-30,0);x.lineTo(i*70+10,0);x.lineTo(i*70+70,H);x.lineTo(i*70+30,H);x.closePath();x.fill();}
    x.restore();
    noiseOverlay(x,W,H,4);
    return c;
  }
  function texGsPriceBoard(){
    const W=512,H=256,c=cvs(W,H),x=c.getContext('2d');
    x.fillStyle='#0f1318';x.fillRect(0,0,W,H);
    x.strokeStyle='#e8c94a';x.lineWidth=6;x.strokeRect(6,6,W-12,H-12);
    x.fillStyle='#e8c94a';x.textAlign='left';x.textBaseline='middle';
    x.font='bold 44px sans-serif';x.fillText('FUEL',24,50);
    x.fillStyle='#f2f4f7';x.font='bold 40px sans-serif';
    [['REGULAR','3.89'],['DIESEL','4.29'],['PREMIUM','4.59']].forEach(function(r,i){
      const yy=104+i*48;
      x.textAlign='left';x.fillStyle='#c4cad1';x.fillText(r[0],24,yy);
      x.textAlign='right';x.fillStyle='#ff5a4a';x.fillText(r[1],W-24,yy);
    });
    x.fillStyle='rgba(20,24,28,0.45)';
    for(let i=0;i<26;i++){x.fillRect(rand(0,W),rand(0,H),rand(1,6),rand(10,60));}
    noiseOverlay(x,W,H,6);
    return c;
  }
  function texGsCorrugated(){
    const W=256,H=128,c=cvs(W,H),x=c.getContext('2d');
    x.fillStyle='#3d454d';x.fillRect(0,0,W,H);
    for(let j=0;j<H;j++){const s=Math.sin(j/H*TAU*8);x.fillStyle=s>0?'rgba(220,232,240,'+(s*0.10)+')':'rgba(0,0,0,'+(-s*0.22)+')';x.fillRect(0,j,W,1);}
    for(let i=0;i<22;i++){x.fillStyle='rgba(96,58,30,'+rand(.08,.22)+')';x.fillRect(rand(0,W),rand(H*0.4,H),rand(10,50),rand(6,30));}
    for(let i=0;i<20;i++){x.fillStyle='rgba(16,18,22,'+rand(.08,.2)+')';x.fillRect(rand(0,W),0,rand(2,6),rand(20,90));}
    noiseOverlay(x,W,H,8);
    return c;
  }
  function texGsTank(){
    const W=256,H=256,c=cvs(W,H),x=c.getContext('2d');
    x.fillStyle='#c8cdd2';x.fillRect(0,0,W,H);
    /* 接缝环 + 锈迹 + 黄黑条 */
    x.fillStyle='rgba(30,34,38,0.35)';
    for(let i=0;i<4;i++) x.fillRect(0,i*64+30,W,5);
    for(let i=0;i<26;i++) splotch(x,rand(0,W),rand(0,H),rand(6,26),'#7a4a24',rand(.06,.26),6);
    x.fillStyle='rgba(200,160,40,0.75)';
    for(let i=-20;i<W;i+=22){x.beginPath();x.moveTo(i,H-40);x.lineTo(i+12,H-40);x.lineTo(i+36,H-14);x.lineTo(i+24,H-14);x.closePath();x.fill();}
    noiseOverlay(x,W,H,7);
    return c;
  }
  function texGsOil(){
    const W=256,H=256,c=cvs(W,H),x=c.getContext('2d');
    x.clearRect(0,0,W,H);
    for(let i=0;i<16;i++) splotch(x,rand(30,W-30),rand(30,H-30),rand(10,40),'#05070a',rand(.25,.55),8);
    x.fillStyle='rgba(90,120,160,0.18)';
    for(let i=0;i<10;i++){x.beginPath();x.ellipse(rand(20,W-20),rand(20,H-20),rand(6,26),rand(4,14),rand(0,TAU),0,TAU);x.fill();}
    return c;
  }
  function texGsCanopyUnder(){
    const W=256,H=256,c=cvs(W,H),x=c.getContext('2d');
    x.fillStyle='#20262d';x.fillRect(0,0,W,H);
    x.fillStyle='rgba(16,19,23,0.9)';
    for(let i=0;i<=8;i++){x.fillRect(i*32-1,0,2,H);x.fillRect(0,i*32-1,W,2);}
    /* 顶板内嵌灯的柔光 */
    for(let i=0;i<4;i++){
      const g=x.createRadialGradient(32+i*64,128,2,32+i*64,128,60);
      g.addColorStop(0,'rgba(255,236,190,0.55)');g.addColorStop(1,'rgba(255,236,190,0)');
      x.fillStyle=g;x.fillRect(0,0,W,H);
    }
    noiseOverlay(x,W,H,5);
    return c;
  }
  function texGsSign(text,col,sub){
    const W=512,H=128,c=cvs(W,H),x=c.getContext('2d');
    x.fillStyle='#0b0f14';x.fillRect(0,0,W,H);
    x.strokeStyle=col;x.lineWidth=5;x.strokeRect(4,4,W-8,H-8);
    x.textAlign='center';x.textBaseline='middle';
    x.fillStyle=col;x.font='bold 72px sans-serif';
    x.fillText(text,W/2,H/2-(sub?8:0));
    if(sub){x.fillStyle='#c8cdd2';x.font='bold 22px sans-serif';x.fillText(sub,W/2,H-20);}
    return c;
  }
  function texGsWetSign(){
    const W=256,H=256,c=cvs(W,H),x=c.getContext('2d');
    x.fillStyle='#f0c419';x.fillRect(0,0,W,H);
    x.fillStyle='#141414';x.beginPath();x.moveTo(W/2,30);x.lineTo(W-30,H-34);x.lineTo(30,H-34);x.closePath();x.fill();
    x.fillStyle='#f0c419';x.beginPath();x.moveTo(W/2,54);x.lineTo(W-52,H-52);x.lineTo(52,H-52);x.closePath();x.fill();
    x.fillStyle='#141414';x.textAlign='center';x.textBaseline='middle';x.font='bold 30px sans-serif';
    x.fillText('!',W/2,H/2+6);
    x.fillStyle='rgba(30,32,36,0.4)';for(let i=0;i<18;i++) splotch(x,rand(0,W),rand(0,H),rand(4,14),'#3a4048',rand(.1,.3),5);
    noiseOverlay(x,W,H,6);
    return c;
  }
  /* 径向光晕（灯箱/招牌背光，加性混合用） */
  function texGsGlow(){
    const W=128,H=128,c=cvs(W,H),x=c.getContext('2d');
    const g=x.createRadialGradient(64,64,2,64,64,62);
    g.addColorStop(0,'rgba(255,255,255,0.95)');
    g.addColorStop(0.35,'rgba(255,255,255,0.30)');
    g.addColorStop(1,'rgba(255,255,255,0)');
    x.fillStyle=g;x.fillRect(0,0,W,H);
    return c;
  }
  /* 夜空：天顶黑蓝 → 地平线略亮 + 低云 + 远处城市光晕（贴天球内壁） */
  function texGsSky(){
    const W=1024,H=512,c=cvs(W,H),x=c.getContext('2d');
    const hy=H*0.5;
    const g=x.createLinearGradient(0,0,0,hy*0.98);
    g.addColorStop(0,'#03060c');
    g.addColorStop(0.55,'#080f1c');
    g.addColorStop(0.86,'#141f33');
    g.addColorStop(1,'#24304a');
    x.fillStyle=g;x.fillRect(0,0,W,hy);
    x.fillStyle='#070b12';x.fillRect(0,hy,W,H-hy);
    for(let i=0;i<46;i++){
      const cy=hy*(0.28+Math.random()*0.68);
      x.fillStyle='rgba(66,88,120,'+rand(.025,.07).toFixed(3)+')';
      x.beginPath();x.ellipse(rand(0,W),cy,rand(60,230),rand(6,24),0,0,TAU);x.fill();
    }
    for(let i=0;i<16;i++){
      const gx=rand(0,W), rr=rand(70,190);
      const warm=Math.random()<0.55;
      const gg=x.createRadialGradient(gx,hy,3,gx,hy,rr);
      gg.addColorStop(0,warm?'rgba(255,150,86,0.26)':'rgba(110,164,255,0.20)');
      gg.addColorStop(1,'rgba(0,0,0,0)');
      x.fillStyle=gg;x.beginPath();x.ellipse(gx,hy,rr,rr*0.4,0,0,TAU);x.fill();
    }
    return c;
  }
  /* 远景楼窗格（底图一份，各楼 clone 改 repeat） */
  function texGsWindows(){
    const W=256,H=512,c=cvs(W,H),x=c.getContext('2d');
    x.fillStyle='#070a11';x.fillRect(0,0,W,H);
    const COLS=10,ROWS=22,cw=W/COLS,ch=H/ROWS;
    for(let r=0;r<ROWS;r++){
      const y0=r*ch;
      for(let k=0;k<COLS;k++){
        const ww=cw-8, wh=ch*0.5, wx=k*cw+4, wy=y0+ch*0.25;
        if(Math.random()<0.17){
          const t=Math.random();
          const col=t<0.6?'255,206,132':(t<0.85?'176,212,255':'166,252,212');
          x.fillStyle='rgba('+col+','+rand(.3,.72).toFixed(2)+')';
          x.fillRect(wx,wy,ww,wh);
        } else {
          x.fillStyle='rgba(16,20,30,0.9)';x.fillRect(wx,wy,ww,wh);
        }
      }
    }
    noiseOverlay(x,W,H,4);
    return c;
  }
  /* 霓虹字（透明底） */
  function texGsNeon(text,col){
    const W=512,H=160,c=cvs(W,H),x=c.getContext('2d');
    x.clearRect(0,0,W,H);
    x.textAlign='center';x.textBaseline='middle';
    x.font='bold 92px sans-serif';
    x.shadowColor=col;x.shadowBlur=34;
    x.fillStyle=col;x.fillText(text,W/2,H/2+4);
    x.shadowBlur=14;x.fillText(text,W/2,H/2+4);
    x.shadowBlur=0;
    x.fillStyle='rgba(255,255,255,0.3)';x.fillText(text,W/2,H/2+4);
    return c;
  }
  /* 地面水洼：径向渐隐 + 几道反光条（软边，不再是硬边蓝盘） */
  function texGsPuddle(){
    const S=128,c=cvs(S,S),x=c.getContext('2d');
    x.clearRect(0,0,S,S);
    const g=x.createRadialGradient(64,64,3,64,64,62);
    g.addColorStop(0,'rgba(160,188,224,0.78)');
    g.addColorStop(0.55,'rgba(94,122,160,0.44)');
    g.addColorStop(0.86,'rgba(54,72,98,0.15)');
    g.addColorStop(1,'rgba(40,54,76,0)');
    x.fillStyle=g;x.beginPath();x.arc(64,64,62,0,TAU);x.fill();
    x.globalCompositeOperation='lighter';
    for(let i=0;i<4;i++){
      x.strokeStyle='rgba(190,214,240,'+rand(.1,.22).toFixed(2)+')';
      x.lineWidth=rand(1.5,3);
      const yy=rand(34,90);
      x.beginPath();x.moveTo(rand(18,40),yy);x.lineTo(rand(88,110),yy+rand(-5,5));x.stroke();
    }
    x.globalCompositeOperation='source-over';
    return c;
  }
  var GS_FX = { rain:null, rainHead:null, rainSpd:null, rainLen:null, shelter:[], fl:[], signs:[], drops:[], t:0 };

  function buildGasStationScene(ctx){
    cvs = ctx.cvs; rand = ctx.rand; TAU = ctx.TAU;
    var MAP = ctx.MAP, THREE = ctx.THREE, world = ctx.world, fixtures = ctx.fixtures,
        smFree = ctx.smFree, addHit = ctx.addHit, addNormal = ctx.addNormal, mkTex = ctx.mkTex;
    GS_FX.rain=null; GS_FX.rainHead=null; GS_FX.rainSpd=null; GS_FX.rainLen=null;
    GS_FX.shelter.length=0; GS_FX.fl.length=0; GS_FX.signs.length=0; GS_FX.drops.length=0; GS_FX.t=0;
    var B = MAP.enemyBounds, cx=(B.minX+B.maxX)/2, cz=(B.minZ+B.maxZ)/2;
    var W=B.maxX-B.minX, D=B.maxZ-B.minZ;

    /* ---------- 地面：湿沥青主面 ---------- */
    var floorTex = mkTex(texGsAsphalt(), W/6, D/6);
    var floor = new THREE.Mesh(new THREE.PlaneGeometry(W+2, D+2),
      addNormal(new THREE.MeshStandardMaterial({map:floorTex, color:0x9098a4, roughness:.62, metalness:.05}), .3));
    floor.rotation.x = -Math.PI/2; floor.position.set(cx, 0, cz);
    world.add(addHit(floor));

    /* 共享贴图：径向光晕 / 软边水洼 / 夜空 */
    var glowTex = mkTex(texGsGlow(),1,1);
    var puddleTex = mkTex(texGsPuddle(),1,1);
    var skyTex = mkTex(texGsSky(),1,1);

    /* ---------- 地面：油渍 + 水洼贴花 ---------- */
    var oilMat = new THREE.MeshStandardMaterial({map:mkTex(texGsOil(),1,1), transparent:true, opacity:.85, depthWrite:false, roughness:.9});
    for(var i=0;i<14;i++){
      var px=rand(B.minX+2,B.maxX-2), pz=rand(B.minZ+2,B.maxZ-2);
      if(!smFree(px,pz,1.0)) continue;
      var ol=new THREE.Mesh(new THREE.PlaneGeometry(rand(1.6,3.2),rand(1.4,2.6)),oilMat);
      ol.rotation.x=-Math.PI/2; ol.rotation.z=rand(0,TAU); ol.position.set(px,0.011,pz); world.add(ol);
    }
    for(var i=0;i<12;i++){
      var px2=rand(B.minX+2,B.maxX-2), pz2=rand(B.minZ+2,B.maxZ-2);
      if(!smFree(px2,pz2,1.1)) continue;
      var pu=new THREE.Mesh(new THREE.PlaneGeometry(2,2),
        new THREE.MeshBasicMaterial({map:puddleTex, color:0xa6bcd8, transparent:true, opacity:.78, depthWrite:false}));
      pu.rotation.x=-Math.PI/2; pu.rotation.z=rand(0,TAU);
      pu.scale.set(rand(.8,1.7),rand(.55,1.05),1);
      pu.position.set(px2,0.013,pz2); world.add(pu);
      GS_FX.drops.push({mesh:pu, rx:pu.scale.x, rz:pu.scale.y, spd:rand(.6,1.4), ph:rand(0,TAU)});
    }

    /* ---------- 外圈：铁皮围挡（四面，约 2.4 m） ---------- */
    var corTex = texGsCorrugated();
    function fenceMat(len){
      var t = mkTex(corTex, Math.max(1,len/2.4), 1);
      return addNormal(new THREE.MeshStandardMaterial({map:t, color:0x9aa2ac, roughness:.8, metalness:.35}), .25);
    }
    var FH=2.4, FT=0.18;
    [[cx, B.minZ-0.35, W+1.4, FT],[cx, B.maxZ+0.35, W+1.4, FT],[B.minX-0.35, cz, FT, D+1.4],[B.maxX+0.35, cz, FT, D+1.4]].forEach(function(w){
      var m=new THREE.Mesh(new THREE.BoxGeometry(w[2], FH, w[3]), fenceMat(Math.max(w[2],w[3])));
      m.position.set(w[0], FH/2, w[1]); world.add(addHit(m));
      var cap=new THREE.Mesh(new THREE.BoxGeometry(w[2]+0.06, 0.08, w[3]+0.06),
        new THREE.MeshStandardMaterial({color:0x565e68, roughness:.6, metalness:.5}));
      cap.position.set(w[0], FH+0.04, w[1]); world.add(cap);
    });

    /* ---------- 天穹：渐层夜空 + 地平线城市光晕 ---------- */
    var sky=new THREE.Mesh(new THREE.SphereGeometry(160,24,12),
      new THREE.MeshBasicMaterial({map:skyTex, side:THREE.BackSide, fog:false, depthWrite:false}));
    sky.position.set(cx,0,cz); sky.renderOrder=-10; sky.frustumCulled=false; world.add(sky);

    /* ---------- 远景：城市天际线剪影 + 零星霓虹（围挡外 32–58 m） ---------- */
    var winBase=mkTex(texGsWindows(),1,1);
    var farTints=[0x5c677c,0x666180,0x53656c,0x5d5d69];
    var neonDefs=[['MOTEL','#ff4d7a'],['DINER','#3ad8ff'],['24H','#ffd23a'],['AUTO','#b06bff'],['BAR','#ff9a3a']];
    for(var bi=0; bi<26; bi++){
      var ang=bi/26*TAU+rand(-.08,.08);
      var dist=rand(36,68);
      var bx=cx+Math.cos(ang)*dist, bz=cz+Math.sin(ang)*dist*0.86;
      var bw=rand(6,13), bd=rand(5,10), bh=rand(7,18);
      if(bi%7===3) bh=rand(18,26);
      var wt=winBase.clone(); wt.needsUpdate=true;
      wt.repeat.set(Math.max(.6,bw/10), Math.max(.8,bh/22));
      var bmat=new THREE.MeshStandardMaterial({map:wt, color:farTints[bi%4], roughness:.9, metalness:.04,
        emissive:0xffffff, emissiveMap:wt, emissiveIntensity:rand(.25,.5)});
      var fbd=new THREE.Mesh(new THREE.BoxGeometry(bw,bh,bd), bmat);
      fbd.position.set(bx, bh/2, bz); fbd.rotation.y=rand(-.3,.3); world.add(fbd);
      if(bi%6===1){
        var nd=neonDefs[(bi/6|0)%neonDefs.length];
        var nt=mkTex(texGsNeon(nd[0], nd[1]),1,1);
        var nw=Math.min(bw*0.82, 7.0), nh=nw*0.31;
        var nx=bx-Math.cos(ang)*(bd/2+0.3), nz2=bz-Math.sin(ang)*(bd/2+0.3);
        var nsg=new THREE.Mesh(new THREE.PlaneGeometry(nw,nh),
          new THREE.MeshBasicMaterial({map:nt, transparent:true, blending:THREE.AdditiveBlending, depthWrite:false, fog:false}));
        nsg.position.set(nx, bh*rand(.55,.8), nz2);
        nsg.rotation.y=Math.atan2(-Math.cos(ang), -Math.sin(ang));
        world.add(nsg);
      }
    }

    /* ---------- 障碍外观：逐 kind 分支 ---------- */
    var O = MAP.obstacles || [];
    var pumpLedMat = null;
    for(var oi=0; oi<O.length; oi++){
      var o=O[oi], k=o.kind;
      if(o.type==='box'){
        var mx=(o.minX+o.maxX)/2, mz=(o.minZ+o.maxZ)/2, wx=o.maxX-o.minX, wz=o.maxZ-o.minZ;
        if(k==='canopy-column'){
          /* 加油棚立柱：钢柱 + 黄色防撞底座 */
          var col=new THREE.Mesh(new THREE.BoxGeometry(wx, 4.5, wz),
            new THREE.MeshStandardMaterial({color:0xcfd6dd, roughness:.45, metalness:.55}));
          col.position.set(mx, 2.25, mz); world.add(addHit(col));
          var base=new THREE.Mesh(new THREE.BoxGeometry(wx+0.12, 0.5, wz+0.12),
            new THREE.MeshStandardMaterial({color:0xe0b320, roughness:.7, metalness:.2}));
          base.position.set(mx, 0.25, mz); world.add(base);
          var stripe=new THREE.Mesh(new THREE.BoxGeometry(wx+0.02, 0.18, wz+0.02),
            new THREE.MeshStandardMaterial({color:0x1a1c20, roughness:.8}));
          stripe.position.set(mx, 0.62, mz); world.add(stripe);
        } else if(k==='island'){
          /* 加油岛：混凝土矮台 + 黄黑条边 */
          var isl=new THREE.Mesh(new THREE.BoxGeometry(wx, 0.16, wz),
            new THREE.MeshStandardMaterial({map:mkTex(texGsBrick(),1,2), color:0xa8aeb6, roughness:.92}));
          isl.position.set(mx, 0.08, mz); world.add(addHit(isl));
          var hzMat=new THREE.MeshStandardMaterial({color:0xd8b21c, roughness:.8});
          var hzT=0.1;
          [[mx-wx/2+hzT/2,0.17,wz+0.02,hzT,wz+0.02],[mx+wx/2-hzT/2,0.17,wz+0.02,hzT,wz+0.02],
           [mx,0.17,mz-wz/2+hzT/2,wx+0.02,hzT],[mx,0.17,mz+wz/2-hzT/2,wx+0.02,hzT]].forEach(function(e){
            var s=new THREE.Mesh(new THREE.BoxGeometry(e[3],0.05,e[4]),hzMat);
            s.position.set(e[0],e[1],e[2]); world.add(s);
          });
        } else if(k==='pump'){
          /* 加油机：机身 + 灯箱顶 + 油枪 + 软管 + 屏幕 */
          var body=new THREE.Mesh(new THREE.BoxGeometry(wx, 1.75, wz),
            new THREE.MeshStandardMaterial({color:0xd9dde2, roughness:.5, metalness:.35}));
          body.position.set(mx, 0.16+0.875, mz); world.add(addHit(body));
          var head=new THREE.Mesh(new THREE.BoxGeometry(wx+0.08, 0.3, wz+0.08),
            new THREE.MeshStandardMaterial({color:0x23262c, roughness:.6, metalness:.3}));
          head.position.set(mx, 2.1, mz); world.add(head);
          if(!pumpLedMat) pumpLedMat = new THREE.MeshStandardMaterial({color:0x10141a, emissive:0xffd77a, emissiveIntensity:1.1, roughness:.4});
          var scr=new THREE.Mesh(new THREE.PlaneGeometry(wx*0.7, 0.42), pumpLedMat);
          scr.position.set(mx, 1.45, mz+wz/2+0.011); world.add(scr);
          var scr2=new THREE.Mesh(new THREE.PlaneGeometry(wx*0.7, 0.42), pumpLedMat);
          scr2.position.set(mx, 1.45, mz-wz/2-0.011); scr2.rotation.y=Math.PI; world.add(scr2);
          var hose=new THREE.Mesh(new THREE.TorusGeometry(0.26, 0.035, 6, 12, Math.PI*1.1),
            new THREE.MeshStandardMaterial({color:0x14161a, roughness:.9}));
          hose.position.set(mx+wx/2+0.06, 1.15, mz); hose.rotation.y=Math.PI/2; hose.rotation.z=-0.5; world.add(hose);
          var nozzle=new THREE.Mesh(new THREE.BoxGeometry(0.1, 0.3, 0.1),
            new THREE.MeshStandardMaterial({color:0x9b1f1f, roughness:.7}));
          nozzle.position.set(mx+wx/2+0.3, 1.0, mz); world.add(nozzle);
          fixtures.push({p:new THREE.Vector3(mx, 2.15, mz), c:0xffe0a8, i:5.5, d:14});
        } else if(k==='shop'){
          /* 便利店小楼：砖墙 + 平顶 + 玻璃门窗 + 遮阳篷 + 招牌 */
          var wallT=mkTex(texGsBrick(), 4, 2.2);
          var bld=new THREE.Mesh(new THREE.BoxGeometry(wx, 3.9, wz),
            addNormal(new THREE.MeshStandardMaterial({map:wallT, color:0xb0b6be, roughness:.9}), .25));
          bld.position.set(mx, 1.95, mz); world.add(addHit(bld));
          var roof=new THREE.Mesh(new THREE.BoxGeometry(wx+0.3, 0.18, wz+0.3),
            new THREE.MeshStandardMaterial({color:0x3a4048, roughness:.85}));
          roof.position.set(mx, 3.99, mz); world.add(roof);
          /* 朝向场内的那面（西面 x=minX）挂玻璃门窗 */
          var glass=new THREE.Mesh(new THREE.PlaneGeometry(wz*0.72, 2.35),
            new THREE.MeshStandardMaterial({map:mkTex(texGsShopGlass(),1,1), roughness:.25, metalness:.1, emissive:0x2a4058, emissiveIntensity:.55}));
          glass.position.set(o.minX-0.02, 1.55, mz); glass.rotation.y=-Math.PI/2; world.add(glass);
          var glass2=new THREE.Mesh(new THREE.PlaneGeometry(wx*0.5, 2.15),
            new THREE.MeshStandardMaterial({map:mkTex(texGsShopGlass(),1,1), roughness:.25, emissive:0x2a4058, emissiveIntensity:.5}));
          glass2.position.set(mx-wx*0.18, 1.45, o.minZ-0.02); glass2.rotation.y=Math.PI; world.add(glass2);
          /* 遮阳篷 */
          var awn=new THREE.Mesh(new THREE.BoxGeometry(0.9, 0.08, wz*0.78),
            new THREE.MeshStandardMaterial({color:0xb32424, roughness:.85}));
          awn.position.set(o.minX-0.45, 2.95, mz); awn.rotation.z=-0.18; world.add(awn);
          /* 招牌灯箱 */
          var signT=mkTex(texGsSign('24H MART','#ffe27a',''),1,1);
          var sgn=new THREE.Mesh(new THREE.PlaneGeometry(4.2, 0.95),
            new THREE.MeshBasicMaterial({map:signT, transparent:true}));
          sgn.position.set(o.minX-0.06, 3.45, mz); sgn.rotation.y=-Math.PI/2; world.add(sgn);
          GS_FX.signs.push({mat:sgn.material, spd:rand(.8,1.6), ph:rand(0,TAU)});
          /* 招牌背光晕 + 店内暖光洒地 + 玻璃上 OPEN 霓虹 */
          var sgnGlow=new THREE.Mesh(new THREE.PlaneGeometry(6.6, 2.0),
            new THREE.MeshBasicMaterial({map:glowTex, color:0xffdf7a, transparent:true, opacity:.26, blending:THREE.AdditiveBlending, depthWrite:false, fog:false}));
          sgnGlow.position.set(o.minX-0.05, 3.45, mz); sgnGlow.rotation.y=-Math.PI/2; world.add(sgnGlow);
          var spill=new THREE.Mesh(new THREE.PlaneGeometry(5.0, 8.4),
            new THREE.MeshBasicMaterial({map:glowTex, color:0xffc880, transparent:true, opacity:.2, blending:THREE.AdditiveBlending, depthWrite:false}));
          spill.rotation.x=-Math.PI/2; spill.position.set(o.minX-2.5, 0.019, mz); world.add(spill);
          var openT=mkTex(texGsNeon('OPEN','#ff4d7a'),1,1);
          var openS=new THREE.Mesh(new THREE.PlaneGeometry(1.5, 0.47),
            new THREE.MeshBasicMaterial({map:openT, transparent:true, blending:THREE.AdditiveBlending, depthWrite:false, fog:false}));
          openS.position.set(o.minX-0.04, 2.35, mz+0.9); openS.rotation.y=-Math.PI/2; world.add(openS);
          fixtures.push({p:new THREE.Vector3(o.minX-0.9, 2.6, mz), c:0xffe0a8, i:7, d:16});
        } else if(k==='fuel-tank'){
          /* 卧式油罐：圆柱横躺 + 两端封头 + 箍带 + 警示条 */
          var r=0.85, len=wz;
          var cyl=new THREE.Mesh(new THREE.CylinderGeometry(r, r, len, 18),
            new THREE.MeshStandardMaterial({map:mkTex(texGsTank(),2,1), color:0xc8cdd2, roughness:.55, metalness:.45}));
          cyl.rotation.x=Math.PI/2; cyl.position.set(mx, 1.05, mz); world.add(addHit(cyl));
          [-1,1].forEach(function(s){
            var cap=new THREE.Mesh(new THREE.SphereGeometry(r, 16, 10, 0, TAU, 0, Math.PI/2),
              new THREE.MeshStandardMaterial({color:0xb8bec6, roughness:.5, metalness:.5}));
            cap.rotation.x=s>0?Math.PI/2:-Math.PI/2; cap.position.set(mx, 1.05, mz+s*(len/2-0.01)); world.add(cap);
          });
          [-0.5,0,0.5].forEach(function(f){
            var band=new THREE.Mesh(new THREE.TorusGeometry(r+0.02, 0.05, 6, 18),
              new THREE.MeshStandardMaterial({color:0x2c3238, roughness:.6, metalness:.5}));
            band.rotation.y=Math.PI/2; band.position.set(mx, 1.05, mz+f*len); world.add(band);
          });
          fixtures.push({p:new THREE.Vector3(mx, 1.6, mz), c:0xff5a3a, i:3, d:12});
        } else if(k==='wreck'){
          /* 废弃车：车身 + 车顶 + 四轮 + 前灯（灭） */
          var bh=0.82, br=1.45;
          var car=new THREE.Mesh(new THREE.BoxGeometry(wx, bh, wz),
            new THREE.MeshStandardMaterial({color:0x3a2a22, roughness:.8, metalness:.3}));
          car.position.set(mx, 0.55+bh/2-0.1, mz); world.add(addHit(car));
          var cab=new THREE.Mesh(new THREE.BoxGeometry(wx*0.72, 0.62, wz*0.62),
            new THREE.MeshStandardMaterial({color:0x26221e, roughness:.55, metalness:.35}));
          cab.position.set(mx, 1.05+0.62/2, mz); world.add(cab);
          [[-1,-1],[1,-1],[1,1],[-1,1]].forEach(function(c){
            var wh=new THREE.Mesh(new THREE.CylinderGeometry(0.34, 0.34, 0.24, 12),
              new THREE.MeshStandardMaterial({color:0x101216, roughness:.95}));
            wh.rotation.z=Math.PI/2; wh.position.set(mx+c[0]*(wx/2-0.15), 0.34, mz+c[1]*(wz/2-0.15)); world.add(wh);
          });
          var hl=new THREE.Mesh(new THREE.PlaneGeometry(0.32, 0.18),
            new THREE.MeshBasicMaterial({color:0x4a4a40}));
          hl.position.set(o.maxX+0.01, 0.72, mz-wz*0.28); hl.rotation.y=Math.PI/2; world.add(hl);
        } else if(k==='icebox'){
          /* 门口雪糕柜：白箱 + 玻璃盖 + 冷白灯 */
          var b1=new THREE.Mesh(new THREE.BoxGeometry(wx, 0.95, wz),
            new THREE.MeshStandardMaterial({color:0xdfe4e8, roughness:.5, metalness:.15}));
          b1.position.set(mx, 0.475, mz); world.add(addHit(b1));
          var lid=new THREE.Mesh(new THREE.PlaneGeometry(wx*0.86, wz*0.86),
            new THREE.MeshStandardMaterial({color:0x9fc4dc, roughness:.15, metalness:.1, emissive:0x3a6a8a, emissiveIntensity:1.1}));
          lid.rotation.x=-Math.PI/2; lid.position.set(mx, 0.96, mz); world.add(lid);
          fixtures.push({p:new THREE.Vector3(mx, 1.05, mz), c:0xbfe6ff, i:2.4, d:10});
        } else {
          var unk=new THREE.Mesh(new THREE.BoxGeometry(wx, 1.2, wz),
            new THREE.MeshStandardMaterial({color:0x6a7078, roughness:.8}));
          unk.position.set(mx, 0.6, mz); world.add(addHit(unk));
        }
      } else if(o.type==='circle'){
        if(k==='barrel'){
          /* 油桶：锈红桶 + 两道滚箍 + 顶盖 */
          var bd=new THREE.Mesh(new THREE.CylinderGeometry(o.r, o.r, 0.95, 14),
            addNormal(new THREE.MeshStandardMaterial({map:mkTex(texGsTank(),1,1), color:0x9a5a34, roughness:.7, metalness:.35}), .25));
          bd.position.set(o.x, 0.475, o.z); world.add(addHit(bd));
          [0.3, 0.68].forEach(function(y){
            var rg=new THREE.Mesh(new THREE.TorusGeometry(o.r+0.015, 0.025, 6, 16),
              new THREE.MeshStandardMaterial({color:0x2a2e32, roughness:.6, metalness:.5}));
            rg.rotation.x=Math.PI/2; rg.position.set(o.x, y, o.z); world.add(rg);
          });
        } else if(k==='bollard'){
          /* 防撞柱：黄钢柱 + 反光带 + 圆底座 */
          var bo=new THREE.Mesh(new THREE.CylinderGeometry(o.r, o.r, 0.85, 10),
            new THREE.MeshStandardMaterial({color:0xe0b320, roughness:.55, metalness:.35}));
          bo.position.set(o.x, 0.425, o.z); world.add(addHit(bo));
          var bd2=new THREE.Mesh(new THREE.CylinderGeometry(o.r+0.06, o.r+0.08, 0.08, 12),
            new THREE.MeshStandardMaterial({color:0x2a2e32, roughness:.8}));
          bd2.position.set(o.x, 0.04, o.z); world.add(bd2);
          var st=new THREE.Mesh(new THREE.CylinderGeometry(o.r+0.005, o.r+0.005, 0.12, 10),
            new THREE.MeshStandardMaterial({color:0xf2f4f7, roughness:.5}));
          st.position.set(o.x, 0.66, o.z); world.add(st);
        } else if(k==='sign-pole'){
          /* 招牌立柱：高钢柱 + 顶部价目灯箱 + 灯源 */
          var pole=new THREE.Mesh(new THREE.CylinderGeometry(o.r*0.55, o.r*0.8, 5.4, 12),
            new THREE.MeshStandardMaterial({color:0x8a939c, roughness:.5, metalness:.6}));
          pole.position.set(o.x, 2.7, o.z); world.add(addHit(pole));
          var pcase=new THREE.Mesh(new THREE.BoxGeometry(2.8, 1.5, 0.26),
            new THREE.MeshStandardMaterial({color:0x14181e, roughness:.6, metalness:.3}));
          pcase.position.set(o.x, 5.6, o.z); world.add(pcase);
          var ptex=mkTex(texGsPriceBoard(),1,1);
          [[0,0.14,0],[0,-0.14,Math.PI]].forEach(function(f){
            var fce=new THREE.Mesh(new THREE.PlaneGeometry(2.6, 1.3),
              new THREE.MeshBasicMaterial({map:ptex}));
            fce.position.set(o.x, 5.6, o.z+f[1]); fce.rotation.y=f[2]; world.add(fce);
          });
          var pgl=new THREE.Mesh(new THREE.PlaneGeometry(4.8, 2.6),
            new THREE.MeshBasicMaterial({map:glowTex, color:0xffe0a8, transparent:true, opacity:.3, blending:THREE.AdditiveBlending, depthWrite:false, fog:false}));
          pgl.position.set(o.x, 5.6, o.z+0.16); world.add(pgl);
          var pgl2=pgl.clone(); pgl2.position.set(o.x, 5.6, o.z-0.16); pgl2.rotation.y=Math.PI; world.add(pgl2);
          fixtures.push({p:new THREE.Vector3(o.x, 5.4, o.z), c:0xffe0a8, i:15, d:30});
        } else {
          var unk2=new THREE.Mesh(new THREE.CylinderGeometry(o.r, o.r, 0.9, 12),
            new THREE.MeshStandardMaterial({color:0x6a7078, roughness:.8}));
          unk2.position.set(o.x, 0.45, o.z); world.add(addHit(unk2));
        }
      }
    }

    /* ---------- 加油棚顶（横跨 4 柱，离地 4.6） ---------- */
    var CW=10.4, CD=6.4, CY=4.62;
    var canopy=new THREE.Mesh(new THREE.BoxGeometry(CW, 0.38, CD),
      new THREE.MeshStandardMaterial({color:0xcfd6dd, roughness:.45, metalness:.4}));
    canopy.position.set(0, CY, 0); world.add(addHit(canopy));
    var under=new THREE.Mesh(new THREE.PlaneGeometry(CW-0.2, CD-0.2),
      new THREE.MeshStandardMaterial({map:mkTex(texGsCanopyUnder(),1,1), roughness:.7, emissive:0x3a2e18, emissiveIntensity:.7}));
    under.rotation.x=Math.PI/2; under.position.set(0, CY-0.2, 0); world.add(under);
    var fasciaMat=new THREE.MeshStandardMaterial({color:0xe0b320, roughness:.6, metalness:.2, emissive:0x6a4c08, emissiveIntensity:.5});
    [[0,CD/2,CW+0.1,0.18],[0,-CD/2,CW+0.1,0.18],[CW/2,0,0.18,CD+0.1],[-CW/2,0,0.18,CD+0.1]].forEach(function(e){
      var fb=new THREE.Mesh(new THREE.BoxGeometry(e[2],0.34,e[3]),fasciaMat);
      fb.position.set(e[0],CY+0.13,e[1]); world.add(fb);
    });
    /* 棚顶内嵌灯：4 盏 × 两排，全部进灯池 + 闪灯列表 */
    [-3.2,-1.1,1.1,3.2].forEach(function(lx){
      [ -1.6, 1.6 ].forEach(function(lz){
        var lt=new THREE.Mesh(new THREE.PlaneGeometry(1.3, 0.42),
          new THREE.MeshStandardMaterial({color:0xfff2d0, emissive:0xffe0a8, emissiveIntensity:1.4, roughness:.4}));
        lt.rotation.x=Math.PI/2; lt.position.set(lx, CY-0.21, lz); world.add(lt);
        GS_FX.fl.push({mat:lt.material, base:1.4, t:rand(0,1.2), k:1});
        /* 灯管下方的柔光晕（加性，随灯同颤） */
        var hal=new THREE.Mesh(new THREE.PlaneGeometry(2.0, 1.0),
          new THREE.MeshBasicMaterial({map:glowTex, color:0xffe0a8, transparent:true, opacity:.42, blending:THREE.AdditiveBlending, depthWrite:false, fog:false}));
        hal.rotation.x=Math.PI/2; hal.position.set(lx, CY-0.235, lz); world.add(hal);
        GS_FX.fl.push({mat:hal.material, base:.42, t:rand(0,1.2), k:1, op:true});
        /* 湿地反光：灯下方的暖色光斑 */
        var pool=new THREE.Mesh(new THREE.PlaneGeometry(2.6, 1.6),
          new THREE.MeshBasicMaterial({map:glowTex, color:0xffd79a, transparent:true, opacity:.16, blending:THREE.AdditiveBlending, depthWrite:false}));
        pool.rotation.x=-Math.PI/2; pool.position.set(lx, 0.02, lz); world.add(pool);
      });
    });
    /* 雨遮挡区（顶棚 + 便利店屋顶）：雨滴落到顶面直接回收 */
    GS_FX.shelter.push({x0:-5.4,x1:5.4,z0:-3.4,z1:3.4,y:CY+0.25});
    var shOb=null;
    for(var so=0; so<O.length; so++) if(O[so].kind==='shop') shOb=O[so];
    if(shOb) GS_FX.shelter.push({x0:shOb.minX-0.2,x1:shOb.maxX+0.2,z0:shOb.minZ-0.2,z1:shOb.maxZ+0.2,y:4.15});
    fixtures.push({p:new THREE.Vector3(0, CY-0.3, 0), c:0xffe0a8, i:22, d:26});
    fixtures.push({p:new THREE.Vector3(-2.2, CY-1.2, 0), c:0xffe0a8, i:5, d:14});
    fixtures.push({p:new THREE.Vector3(2.2, CY-1.2, 0), c:0xffe0a8, i:5, d:14});

    /* ---------- 便利店后墙空调机 + 围栏门柱（装饰，不挡路） ---------- */
    var ac=new THREE.Mesh(new THREE.BoxGeometry(0.7, 0.55, 0.9),
      new THREE.MeshStandardMaterial({color:0x8a9098, roughness:.6, metalness:.4}));
    ac.position.set(9.6-0.4, 2.2, 2.4); world.add(ac);

    /* ---------- 雨丝（LineSegments：每滴一条带风偏的斜线，GS_FX.rain） ---------- */
    var RN=900;
    var rhead=new Float32Array(RN*3), rspd=new Float32Array(RN), rlen=new Float32Array(RN);
    var rpos=new Float32Array(RN*6);
    for(var ri=0; ri<RN; ri++){
      rhead[ri*3]=rand(-19,19); rhead[ri*3+1]=rand(0.2,15); rhead[ri*3+2]=rand(-16,16);
      rspd[ri]=rand(13,22); rlen[ri]=rand(0.5,0.95);
    }
    var rgeo=new THREE.BufferGeometry();
    rgeo.setAttribute('position', new THREE.BufferAttribute(rpos,3));
    var rain=new THREE.LineSegments(rgeo, new THREE.LineBasicMaterial({color:0x9fb8d6, transparent:true, opacity:.34, depthWrite:false}));
    rain.frustumCulled=false; world.add(rain);
    GS_FX.rain=rain; GS_FX.rainHead=rhead; GS_FX.rainSpd=rspd; GS_FX.rainLen=rlen;

    /* ---------- 地面标线：停车位白线（淡） ---------- */
    var lineMat=new THREE.MeshStandardMaterial({color:0xc8c8bc, roughness:.9, transparent:true, opacity:.4});
    for(var li=0; li<6; li++){
      var ln=new THREE.Mesh(new THREE.PlaneGeometry(0.12, 3.2), lineMat);
      ln.rotation.x=-Math.PI/2; ln.position.set(-12+li*4.8, 0.012, 11.5); world.add(ln);
    }
  }
  function updateGasStationFX(dt){
    if(!GS_FX.rain) return;
    GS_FX.t += dt;
    const t = GS_FX.t;
    /* 雨丝：斜线下落（头在移动端，尾向上拖长度），遇顶棚/屋顶直接回收 */
    const ra = GS_FX.rain.geometry.attributes.position;
    const rh = GS_FX.rainHead, rs = GS_FX.rainSpd, rl = GS_FX.rainLen;
    const WIND = 0.9;
    for(let i=0;i<rs.length;i++){
      let x=rh[i*3], y=rh[i*3+1], z=rh[i*3+2];
      const sp=rs[i];
      y -= sp*dt; x += WIND*dt;
      let hit=false;
      for(let si=0; si<GS_FX.shelter.length; si++){
        const s=GS_FX.shelter[si];
        if(y<s.y && x>s.x0 && x<s.x1 && z>s.z0 && z<s.z1){ hit=true; break; }
      }
      if(hit || y<0.05){ x=rand(-19,19); z=rand(-16,16); y=rand(13,16); }
      rh[i*3]=x; rh[i*3+1]=y; rh[i*3+2]=z;
      const dx=WIND/sp*rl[i];
      ra.array[i*6]  =x;        ra.array[i*6+1]=y;        ra.array[i*6+2]=z;
      ra.array[i*6+3]=x - dx;   ra.array[i*6+4]=y + rl[i]; ra.array[i*6+5]=z;
    }
    ra.needsUpdate = true;
    /* 棚灯：细颤 + 偶发一跳（灯管改 emissive，光晕改 opacity） */
    for(const f of GS_FX.fl){
      f.t -= dt;
      if(f.t <= 0){
        f.t = rand(0.04, 0.32);
        f.k = Math.random() < 0.22 ? rand(0.35, 0.7) : 1;
        if(f.op) f.mat.opacity = f.base * f.k;
        else f.mat.emissiveIntensity = f.base * f.k;
      }
    }
    /* 招牌霓虹呼吸 */
    for(const s of GS_FX.signs){
      s.mat.opacity = 0.78 + 0.22 * Math.sin(t * s.spd + s.ph);
    }
    /* 地面水洼：缓慢一张一缩（只改 scale） */
    for(const p of GS_FX.drops){
      const k = 1 + 0.06 * Math.sin(t * p.spd + p.ph);
      p.mesh.scale.set(p.rx * k, p.rz * k, 1);
    }
  }
  window.updateGasStationFX = updateGasStationFX;

  M["gas-station"] = {
    id: "gas-station",
    version: 1,
    data: {"version":1,"id":"gas-station","name":"Gas Station","env":{"background":"#070b13","fog":{"color":"#0c131f","density":0.022},"ambient":{"color":"#3a4a66","intensity":0.55},"hemi":{"sky":"#44587e","ground":"#14181e","intensity":0.5}},"play":{"playerBounds":{"minX":-18.0,"maxX":18.0,"minZ":-15.0,"maxZ":15.0},"enemyBounds":{"minX":-18.0,"maxX":18.0,"minZ":-15.0,"maxZ":15.0},"playerSpawn":{"x":0.0,"y":0.0,"z":10.6},"floor":{"bands":[{"to":1000000000.0,"y":0}]},"obstacles":[{"type":"box","kind":"canopy-column","minX":-4.88,"maxX":-4.32,"minZ":-2.78,"maxZ":-2.22},{"type":"box","kind":"canopy-column","minX":-4.88,"maxX":-4.32,"minZ":2.22,"maxZ":2.78},{"type":"box","kind":"canopy-column","minX":4.32,"maxX":4.88,"minZ":-2.78,"maxZ":-2.22},{"type":"box","kind":"canopy-column","minX":4.32,"maxX":4.88,"minZ":2.22,"maxZ":2.78},{"type":"box","kind":"island","minX":-2.92,"maxX":-1.48,"minZ":-2.1,"maxZ":2.1},{"type":"box","kind":"pump","minX":-2.62,"maxX":-1.78,"minZ":-0.62,"maxZ":0.62},{"type":"circle","kind":"bollard","x":-2.2,"z":-2.4,"r":0.16},{"type":"circle","kind":"bollard","x":-2.2,"z":2.4,"r":0.16},{"type":"box","kind":"island","minX":1.48,"maxX":2.92,"minZ":-2.1,"maxZ":2.1},{"type":"box","kind":"pump","minX":1.78,"maxX":2.62,"minZ":-0.62,"maxZ":0.62},{"type":"circle","kind":"bollard","x":2.2,"z":-2.4,"r":0.16},{"type":"circle","kind":"bollard","x":2.2,"z":2.4,"r":0.16},{"type":"box","kind":"shop","minX":9.6,"maxX":17.2,"minZ":-7.4,"maxZ":3.4},{"type":"box","kind":"fuel-tank","minX":-16.25,"maxX":-14.55,"minZ":-12.6,"maxZ":-8.0},{"type":"box","kind":"fuel-tank","minX":-14.45,"maxX":-12.75,"minZ":-12.6,"maxZ":-8.0},{"type":"box","kind":"wreck","minX":-7.8,"maxX":-3.2,"minZ":5.6,"maxZ":7.6},{"type":"box","kind":"wreck","minX":5.2,"maxX":9.4,"minZ":6.6,"maxZ":8.8},{"type":"circle","kind":"barrel","x":-9.6,"z":-3.2,"r":0.42},{"type":"circle","kind":"barrel","x":-9.0,"z":-3.4,"r":0.42},{"type":"circle","kind":"barrel","x":-8.6,"z":-2.7,"r":0.42},{"type":"circle","kind":"barrel","x":7.0,"z":-10.2,"r":0.42},{"type":"circle","kind":"barrel","x":7.6,"z":-10.6,"r":0.42},{"type":"circle","kind":"barrel","x":11.2,"z":8.8,"r":0.42},{"type":"circle","kind":"barrel","x":11.8,"z":9.1,"r":0.42},{"type":"circle","kind":"barrel","x":-13.6,"z":6.4,"r":0.42},{"type":"circle","kind":"barrel","x":-14.1,"z":6.9,"r":0.42},{"type":"circle","kind":"sign-pole","x":7.4,"z":10.6,"r":0.32},{"type":"box","kind":"icebox","minX":11.4,"maxX":12.6,"minZ":3.8,"maxZ":4.6}],"spawnZones":[{"name":"west-gate","rect":{"minX":-18.0,"maxX":-16.6,"minZ":-5.0,"maxZ":5.0},"weight":2},{"name":"north-road","rect":{"minX":-6.0,"maxX":6.0,"minZ":-15.0,"maxZ":-13.6},"weight":2},{"name":"south-road","rect":{"minX":-6.0,"maxX":6.0,"minZ":13.6,"maxZ":15.0},"weight":2},{"name":"east-alley","rect":{"minX":16.6,"maxX":18.0,"minZ":4.0,"maxZ":12.0},"weight":1}]},"visual":{"bounds":{"minX":-18.0,"maxX":18.0,"minZ":-15.0,"maxZ":15.0},"solids":[{"min":[-4.88,0.0,-2.78],"max":[-4.32,4.5,-2.22],"mat":"concrete"},{"min":[-4.88,0.0,2.22],"max":[-4.32,4.5,2.78],"mat":"concrete"},{"min":[4.32,0.0,-2.78],"max":[4.88,4.5,-2.22],"mat":"concrete"},{"min":[4.32,0.0,2.22],"max":[4.88,4.5,2.78],"mat":"concrete"},{"min":[-2.92,0.0,-2.1],"max":[-1.48,0.16,2.1],"mat":"island"},{"min":[-2.62,0.0,-0.62],"max":[-1.78,1.95,0.62],"mat":"pump"},{"min":[1.48,0.0,-2.1],"max":[2.92,0.16,2.1],"mat":"island"},{"min":[1.78,0.0,-0.62],"max":[2.62,1.95,0.62],"mat":"pump"},{"min":[9.6,0.0,-7.4],"max":[17.2,3.9,3.4],"mat":"shop"},{"min":[-16.25,0.0,-12.6],"max":[-14.55,1.05,-8.0],"mat":"fuel-tank"},{"min":[-14.45,0.0,-12.6],"max":[-12.75,1.05,-8.0],"mat":"fuel-tank"},{"min":[-7.8,0.0,5.6],"max":[-3.2,1.5,7.6],"mat":"wreck"},{"min":[5.2,0.0,6.6],"max":[9.4,1.45,8.8],"mat":"wreck"},{"min":[11.4,0.0,3.8],"max":[12.6,1.15,4.6],"mat":"icebox"}],"barrels":[[-9.6,-3.2],[-9.0,-3.4],[-8.6,-2.7],[7.0,-10.2],[7.6,-10.6],[11.2,8.8],[11.8,9.1],[-13.6,6.4],[-14.1,6.9]]}},
    build: function (ctx) { buildGasStationScene(ctx); }
  };
})();
