(function(){"use strict";var M=(window.__MAP_MODULES__=window.__MAP_MODULES__||{}
);var THREE,MAP,world,fixtures,SM_FX,TAU,rand,cvs,mkTex,addNormal,addHit;var B,CX,CZ,W,D;var MP=Math.PI,MF=Math.floor,MX=Math.max,MN=Math.min,MS=Math.sin,MC=Math.cos,MR=Math.random,MA=Math.atan2,MQ=Math.sqrt,MW=Math.pow,MB=Math.abs,MO=Math.round;var T={}
,MT={}
,X={}
;var U={t:0,tick:null,beacons:[],puddles:[],beams:[],flick:[],dust:null,frozen:null,tubeRow:null}
;function irnd(a,b){return a+MF(MR()*(b-a+1));}
function grain(c,amt){var x=c.getContext('2d'),id=x.getImageData(0,0,c.width,c.height),d=id.data,i,n;for(i=0;i<d.length;i+=4){n=(MR()-0.5)*amt;d[i]+=n;d[i+1]+=n;d[i+2]+=n;}
x.putImageData(id,0,0);}
function blob(x,cx,cy,r,col,a,seed){x.save();x.globalAlpha=a;x.fillStyle=col;x.beginPath();var n=9,i,ang,rr,px,py;for(i=0;i<=n;i++){ang=i/n*TAU;rr=r*(0.68+0.32*MS(i*2.3+(seed||0)*1.7));px=cx+MC(ang)*rr;py=cy+MS(ang)*rr;if(i===0)x.moveTo(px,py);else x.lineTo(px,py);}
x.closePath();x.fill();x.restore();}
function drip(x,px,y0,len,w,col,a){var g=x.createLinearGradient(0,y0,0,y0+len);g.addColorStop(0,'rgba('+col+','+a+')');g.addColorStop(1,'rgba('+col+',0)');x.fillStyle=g;x.fillRect(px,y0,w,len);}
function crack(x,px,py,len,col,lw){var seg=7,i,a=rand(0,TAU);x.strokeStyle=col;x.lineWidth=lw;x.beginPath();x.moveTo(px,py);for(i=0;i<seg;i++){a+=rand(-0.9,0.9);px+=MC(a)*len/seg;py+=MS(a)*len/seg;x.lineTo(px,py);if(MR()<0.3){var bx=px,by=py,ba=a+rand(1.2,2.2);x.lineTo(bx+MC(ba)*len*0.2,by+MS(ba)*len*0.2);x.moveTo(px,py);}
}
x.stroke();}
function specks(x,w,h,n,lo,hi,a){var i,g;for(i=0;i<n;i++){g=irnd(lo,hi);x.fillStyle='rgba('+g+','+g+','+(g-4)+','+rand(a*0.5,a)+')';x.fillRect(rand(0,w),rand(0,h),rand(1,2.4),rand(1,2.4));}
}
function rndTex(base,rx,ry){var t=base.clone();t.repeat.set(rx,ry);t.needsUpdate=true;return t;}
function std(o){return new THREE.MeshStandardMaterial(o);}
function bas(o){return new THREE.MeshBasicMaterial(o);}
function nrm(m,s){return addNormal(m,s===undefined?0.3:s);}
var DATA={"version":1,"id":"auto-repair","name":"Ashworth Auto Repair","env":{"background":"#0a0e15","fog":{"color":"#0c1219","density":0.017}
,"ambient":{"color":"#333d49","intensity":0.68}
,"hemi":{"sky":"#55687a","ground":"#15191d","intensity":0.58}
}
,"play":{"playerBounds":{"minX":-18,"maxX":18,"minZ":-17,"maxZ":17}
,"enemyBounds":{"minX":-18,"maxX":18,"minZ":-17,"maxZ":17}
,"playerSpawn":{"x":0,"y":0,"z":14.8}
,"floor":{"bands":[{"to":1000000000,"y":0}
]}
,"spawnZones":[{"name":"nw-alley","weight":2,"rect":{"minX":-17.4,"maxX":-14.8,"minZ":-16.2,"maxZ":-14.4}
}
,{"name":"ne-alley","weight":2,"rect":{"minX":12.0,"maxX":16.0,"minZ":-16.2,"maxZ":-14.4}
}
,{"name":"west-yard","weight":1,"rect":{"minX":-17.4,"maxX":-16.0,"minZ":12.6,"maxZ":14.8}
}
,{"name":"east-yard","weight":1,"rect":{"minX":16.0,"maxX":17.4,"minZ":12.6,"maxZ":15.0}
}
,{"name":"north-mid","weight":1,"rect":{"minX":-2.0,"maxX":2.0,"minZ":-16.2,"maxZ":-14.4}
}
],"obstacles":[{"type":"box","kind":"facade-south","minX":-14.0,"maxX":-11.0,"minZ":0.6,"maxZ":1.0,"y0":0,"h":3.6}
,{"type":"box","kind":"facade-south","minX":-9.2,"maxX":-6.0,"minZ":0.6,"maxZ":1.0,"y0":0,"h":3.6}
,{"type":"box","kind":"facade-south","minX":-1.6,"maxX":3.6,"minZ":0.6,"maxZ":1.0,"y0":0,"h":3.6}
,{"type":"box","kind":"facade-south","minX":5.4,"maxX":8.0,"minZ":0.6,"maxZ":1.0,"y0":0,"h":3.6}
,{"type":"box","kind":"north-wall","minX":-14.0,"maxX":0.0,"minZ":-13.4,"maxZ":-13.0,"y0":0,"h":3.6}
,{"type":"box","kind":"north-wall","minX":1.8,"maxX":8.0,"minZ":-13.4,"maxZ":-13.0,"y0":0,"h":3.6}
,{"type":"box","kind":"west-wall","minX":-14.4,"maxX":-14.0,"minZ":-13.0,"maxZ":-5.1,"y0":0,"h":3.6}
,{"type":"box","kind":"west-wall","minX":-14.4,"maxX":-14.0,"minZ":-2.9,"maxZ":0.6,"y0":0,"h":3.6}
,{"type":"box","kind":"east-wall","minX":8.0,"maxX":8.4,"minZ":-13.0,"maxZ":-5.1,"y0":0,"h":3.6}
,{"type":"box","kind":"east-wall","minX":8.0,"maxX":8.4,"minZ":-2.9,"maxZ":0.6,"y0":0,"h":3.6}
,{"type":"box","kind":"perimeter-wall","minX":-18.0,"maxX":18.0,"minZ":16.6,"maxZ":17.0,"y0":0,"h":2.8}
,{"type":"box","kind":"perimeter-wall","minX":-18.0,"maxX":18.0,"minZ":-17.0,"maxZ":-16.6,"y0":0,"h":2.8}
,{"type":"box","kind":"perimeter-wall","minX":-18.0,"maxX":-17.6,"minZ":-17.0,"maxZ":17.0,"y0":0,"h":2.8}
,{"type":"box","kind":"perimeter-wall","minX":17.6,"maxX":18.0,"minZ":-17.0,"maxZ":17.0,"y0":0,"h":2.8}
,{"type":"box","kind":"car-lift","minX":-14.0,"maxX":-12.2,"minZ":-12.6,"maxZ":-9.0,"y0":0,"h":1.2}
,{"type":"box","kind":"car-lift","minX":-9.8,"maxX":-8.0,"minZ":-12.6,"maxZ":-9.0,"y0":0,"h":1.2}
,{"type":"box","kind":"part-shelf","minX":-6.6,"maxX":-4.4,"minZ":-13.0,"maxZ":-12.4,"y0":0,"h":2.2}
,{"type":"box","kind":"workbench","minX":3.2,"maxX":5.6,"minZ":-13.0,"maxZ":-12.4,"y0":0,"h":1.0}
,{"type":"box","kind":"tool-cabinet","minX":7.4,"maxX":8.0,"minZ":-11.2,"maxZ":-9.8,"y0":0,"h":1.15}
,{"type":"box","kind":"column","minX":-8.0,"maxX":-7.2,"minZ":-6.4,"maxZ":-5.6,"y0":0,"h":3.6}
,{"type":"box","kind":"column","minX":-1.2,"maxX":-0.4,"minZ":-6.4,"maxZ":-5.6,"y0":0,"h":3.6}
,{"type":"box","kind":"column","minX":4.0,"maxX":4.8,"minZ":-6.4,"maxZ":-5.6,"y0":0,"h":3.6}
,{"type":"box","kind":"column","minX":-8.0,"maxX":-7.2,"minZ":-2.0,"maxZ":-1.2,"y0":0,"h":3.6}
,{"type":"circle","kind":"parts-cart","x":-4.4,"z":-8.4,"r":0.5,"y0":0,"h":1.1}
,{"type":"box","kind":"pallet-stack","minX":-4.0,"maxX":-2.2,"minZ":-3.6,"maxZ":-2.0,"y0":0,"h":1.0}
,{"type":"circle","kind":"oil-drum","x":-9.4,"z":-3.6,"r":0.45,"y0":0,"h":1.2}
,{"type":"circle","kind":"tire-stack","x":1.6,"z":-8.4,"r":0.6,"y0":0,"h":1.1}
,{"type":"box","kind":"pallet-rack","minX":7.0,"maxX":8.0,"minZ":-9.8,"maxZ":-7.0,"y0":0,"h":2.6}
,{"type":"box","kind":"welding-bench","minX":0.8,"maxX":2.8,"minZ":-3.0,"maxZ":-2.2,"y0":0,"h":1.1}
,{"type":"box","kind":"junk-car","minX":-8.0,"maxX":-6.1,"minZ":4.0,"maxZ":8.4,"y0":0,"h":1.2}
,{"type":"box","kind":"junk-car","minX":3.6,"maxX":5.5,"minZ":6.0,"maxZ":10.4,"y0":0,"h":1.2}
,{"type":"box","kind":"container","minX":-17.5,"maxX":-16.0,"minZ":3.2,"maxZ":9.0,"y0":0,"h":2.6}
,{"type":"box","kind":"container","minX":12.4,"maxX":14.4,"minZ":2.0,"maxZ":8.0,"y0":0,"h":2.6}
,{"type":"circle","kind":"oil-drum","x":-3.4,"z":6.2,"r":0.45,"y0":0,"h":1.2}
,{"type":"circle","kind":"oil-drum","x":-2.5,"z":6.2,"r":0.45,"y0":0,"h":1.2}
,{"type":"circle","kind":"tire-stack","x":9.6,"z":9.4,"r":0.6,"y0":0,"h":1.1}
,{"type":"circle","kind":"tire-stack","x":10.8,"z":9.4,"r":0.6,"y0":0,"h":1.1}
,{"type":"box","kind":"barrier","minX":-14.2,"maxX":-11.0,"minZ":3.0,"maxZ":3.4,"y0":0,"h":1.1}
,{"type":"box","kind":"barrier","minX":1.4,"maxX":4.4,"minZ":3.0,"maxZ":3.4,"y0":0,"h":1.1}
,{"type":"box","kind":"wrecked-truck","minX":-7.0,"maxX":-4.4,"minZ":3.0,"maxZ":7.6,"y0":0,"h":1.3}
,{"type":"box","kind":"fence-panel","minX":5.8,"maxX":9.4,"minZ":9.8,"maxZ":10.2,"y0":0,"h":1.4}
,{"type":"box","kind":"fence-panel","minX":-13.0,"maxX":-9.4,"minZ":10.4,"maxZ":10.8,"y0":0,"h":1.4}
,{"type":"box","kind":"guard-booth","minX":14.6,"maxX":16.2,"minZ":10.4,"maxZ":12.0,"y0":0,"h":2.6}
,{"type":"circle","kind":"tire-stack","x":-10.6,"z":12.0,"r":0.6,"y0":0,"h":1.1}
,{"type":"box","kind":"crate","minX":1.2,"maxX":2.4,"minZ":12.2,"maxZ":13.4,"y0":0,"h":1.1}
,{"type":"box","kind":"barrier","minX":6.6,"maxX":9.4,"minZ":3.0,"maxZ":3.4,"y0":0,"h":1.1}
,{"type":"box","kind":"container","minX":-8.6,"maxX":-6.6,"minZ":12.8,"maxZ":15.8,"y0":0,"h":2.6}
,{"type":"box","kind":"container","minX":6.6,"maxX":8.6,"minZ":12.8,"maxZ":15.8,"y0":0,"h":2.6}
]}
,"visual":{"theme":"abandoned-auto-repair","accent":"#ffb057","cool":"#8fd0ff","seed":4172,"workshop":{"minX":-14,"maxX":8,"minZ":-13,"maxZ":1}
,"doors":{"roller":[-6,-1.6],"west":[-5.1,-2.9],"east":[-5.1,-2.9],"back":[0,1.8]}
}
}
;function texSlab(){var w=512,h=512,c=cvs(w,h),x=c.getContext('2d'),i,g;x.fillStyle='#6d7072';x.fillRect(0,0,w,h);for(i=0;i<90;i++)blob(x,rand(0,w),rand(0,h),rand(16,80),MR()<0.5?'#7a7d7e':'#5d6063',rand(0.05,0.14),i);specks(x,w,h,2600,70,160,0.35);x.strokeStyle='rgba(38,42,46,0.55)';x.lineWidth=3;x.beginPath();x.moveTo(0,256);x.lineTo(w,256);x.moveTo(256,0);x.lineTo(256,h);x.stroke();x.strokeStyle='rgba(150,155,158,0.16)';x.lineWidth=1;x.beginPath();x.moveTo(0,259);x.lineTo(w,259);x.moveTo(259,0);x.lineTo(259,h);x.stroke();for(i=0;i<12;i++){var ox=rand(40,w-40),oz=rand(40,h-40),or=rand(18,62);for(var k=0;k<4;k++)blob(x,ox+rand(-10,10),oz+rand(-10,10),or*rand(0.5,1),'#1c1d1e',rand(0.1,0.26),i*7+k);}
for(i=0;i<5;i++){var sy=rand(60,h-60),sx=rand(0,120);x.save();x.globalAlpha=0.18;x.strokeStyle='#191a1b';x.lineWidth=rand(12,22);x.beginPath();x.moveTo(sx,sy);x.bezierCurveTo(sx+140,sy+rand(-30,30),sx+260,sy+rand(-30,30),w,sy+rand(-20,20));x.stroke();x.restore();}
for(i=0;i<9;i++)crack(x,rand(0,w),rand(0,h),rand(40,150),'rgba(30,33,36,0.5)',rand(1,2.2));grain(c,16);return c;}
function texYard(){var w=512,h=512,c=cvs(w,h),x=c.getContext('2d'),i;x.fillStyle='#484c50';x.fillRect(0,0,w,h);for(i=0;i<70;i++)blob(x,rand(0,w),rand(0,h),rand(20,90),MR()<0.5?'#55595d':'#3d4145',rand(0.07,0.18),i);for(i=0;i<5;i++){var px=rand(40,w-140),py=rand(40,h-140),pw=rand(60,150),ph=rand(40,110);x.save();x.globalAlpha=0.32;x.fillStyle=MR()<0.5?'#2e3236':'#5c6064';x.fillRect(px,py,pw,ph);x.restore();x.strokeStyle='rgba(24,27,30,0.4)';x.lineWidth=2;x.strokeRect(px,py,pw,ph);}
specks(x,w,h,3400,60,150,0.35);for(i=0;i<18;i++)crack(x,rand(0,w),rand(0,h),rand(50,190),'rgba(20,22,24,0.55)',rand(1,2.6));grain(c,18);return c;}
function texBrick(){var w=512,h=512,c=cvs(w,h),x=c.getContext('2d'),i,j;x.fillStyle='#7a4c3c';x.fillRect(0,0,w,h);var bh=32,bw=64;for(j=0;j<h/bh;j++){for(i=-1;i<w/bw+1;i++){var off=(j%2)?bw/2:0;var v=irnd(-12,12);x.fillStyle='rgb('+(122+v)+','+(76+v)+','+(60+v)+')';x.fillRect(i*bw+off+1.5,j*bh+1.5,bw-3,bh-3);}
}
x.save();x.globalAlpha=0.82;x.fillStyle='#a9a795';x.fillRect(0,0,w,h);x.restore();for(i=0;i<46;i++){var ex=rand(0,w),ey=rand(0,h),er=rand(14,62);blob(x,ex,ey,er,'#7f5747',rand(0.35,0.9),i*3);}
for(i=0;i<90;i++)blob(x,rand(0,w),rand(0,h),rand(10,46),'#8f907f',rand(0.05,0.16),i);var g=x.createLinearGradient(0,h*0.62,0,h);g.addColorStop(0,'rgba(38,40,36,0)');g.addColorStop(1,'rgba(32,36,32,0.55)');x.fillStyle=g;x.fillRect(0,h*0.62,w,h*0.38);for(i=0;i<22;i++)drip(x,rand(0,w),rand(0,h*0.4),rand(40,180),rand(3,12),'48,44,38',rand(0.06,0.18));grain(c,14);return c;}
function texRib(){var w=512,h=512,c=cvs(w,h),x=c.getContext('2d'),i,px;x.fillStyle='#5d666b';x.fillRect(0,0,w,h);for(px=0;px<w;px+=32){var g=x.createLinearGradient(px,0,px+32,0);g.addColorStop(0,'rgba(28,34,38,0.55)');g.addColorStop(0.35,'rgba(150,164,172,0.4)');g.addColorStop(0.62,'rgba(110,122,130,0.22)');g.addColorStop(1,'rgba(24,30,34,0.6)');x.fillStyle=g;x.fillRect(px,0,32,h);}
for(i=0;i<26;i++)blob(x,rand(0,w),rand(0,h),rand(14,70),MR()<0.6?'#6b4129':'#4e565c',rand(0.08,0.26),i);for(i=0;i<28;i++)drip(x,rand(0,w),rand(0,h*0.5),rand(60,240),rand(3,14),'116,66,36',rand(0.1,0.32));specks(x,w,h,900,40,110,0.3);grain(c,12);return c;}
function texInner(){var w=512,h=512,c=cvs(w,h),x=c.getContext('2d'),i,j;x.fillStyle='#9a9c94';x.fillRect(0,0,w,h);var bh=64,bw=128;x.strokeStyle='rgba(74,78,72,0.35)';x.lineWidth=2;for(j=0;j<=h/bh;j++){x.beginPath();x.moveTo(0,j*bh);x.lineTo(w,j*bh);x.stroke();}
for(j=0;j<h/bh;j++){var off=(j%2)?bw/2:0;for(i=0;i<=w/bw;i++){var bx=i*bw+off;var v=irnd(-10,10);x.save();x.globalAlpha=0.45;x.fillStyle='rgb('+(150+v)+','+(152+v)+','+(144+v)+')';x.fillRect(bx+2,j*bh+2,bw-4,bh-4);x.restore();x.strokeStyle='rgba(74,78,72,0.35)';x.beginPath();x.moveTo(bx,j*bh);x.lineTo(bx,j*bh+bh);x.stroke();}
}
for(i=0;i<40;i++)blob(x,rand(0,w),rand(0,h),rand(20,90),'#6c6c62',rand(0.05,0.18),i);for(i=0;i<16;i++)blob(x,rand(0,w),rand(0,h),rand(6,22),'#2b2a26',rand(0.12,0.34),i*5);var g=x.createLinearGradient(0,h*0.5,0,h);g.addColorStop(0,'rgba(44,42,36,0)');g.addColorStop(1,'rgba(36,34,30,0.5)');x.fillStyle=g;x.fillRect(0,h*0.5,w,h*0.5);grain(c,12);return c;}
function texRoof(){var w=512,h=512,c=cvs(w,h),x=c.getContext('2d'),i,py;x.fillStyle='#333a40';x.fillRect(0,0,w,h);for(py=0;py<h;py+=26){var g=x.createLinearGradient(0,py,0,py+26);g.addColorStop(0,'rgba(18,22,26,0.55)');g.addColorStop(0.4,'rgba(96,108,116,0.3)');g.addColorStop(1,'rgba(14,18,22,0.6)');x.fillStyle=g;x.fillRect(0,py,w,26);}
for(i=0;i<34;i++)blob(x,rand(0,w),rand(0,h),rand(16,76),MR()<0.55?'#693e28':'#2a3036',rand(0.09,0.3),i);for(i=0;i<14;i++)drip(x,rand(0,w),rand(0,h),rand(60,200),rand(4,14),'104,60,34',rand(0.08,0.24));grain(c,10);return c;}
function texMetal(){var w=256,h=256,c=cvs(w,h),x=c.getContext('2d'),i;x.fillStyle='#8d949a';x.fillRect(0,0,w,h);for(i=0;i<260;i++){x.strokeStyle='rgba('+(MR()<0.5?'190,197,203':'96,104,110')+','+rand(0.06,0.26)+')';x.lineWidth=rand(0.5,1.6);var sy=rand(0,h);x.beginPath();x.moveTo(0,sy);x.lineTo(w,sy+rand(-2,2));x.stroke();}
for(i=0;i<13;i++)blob(x,rand(0,w),rand(0,h),rand(10,42),'#5d6368',rand(0.06,0.2),i);grain(c,8);return c;}
function texRoller(){var w=512,h=512,c=cvs(w,h),x=c.getContext('2d'),i,py;x.fillStyle='#7d8489';x.fillRect(0,0,w,h);for(py=0;py<h;py+=40){var g=x.createLinearGradient(0,py,0,py+40);g.addColorStop(0,'rgba(210,216,220,0.35)');g.addColorStop(0.18,'rgba(120,128,134,0.1)');g.addColorStop(0.85,'rgba(50,56,62,0.35)');g.addColorStop(1,'rgba(20,24,28,0.7)');x.fillStyle=g;x.fillRect(0,py,w,40);}
for(i=0;i<22;i++)blob(x,rand(0,w),rand(0,h),rand(14,60),MR()<0.6?'#78482c':'#5a6066',rand(0.08,0.24),i);for(i=0;i<10;i++)drip(x,rand(0,w),rand(0,h*0.3),rand(60,200),rand(4,16),'110,64,36',rand(0.1,0.28));grain(c,10);return c;}
function texWood(){var w=256,h=256,c=cvs(w,h),x=c.getContext('2d'),i,j;x.fillStyle='#8a6a44';x.fillRect(0,0,w,h);for(j=0;j<4;j++){var v=irnd(-14,14);x.fillStyle='rgb('+(136+v)+','+(104+v)+','+(68+v)+')';x.fillRect(0,j*64+2,w,60);x.strokeStyle='rgba(52,36,20,0.5)';x.lineWidth=3;x.beginPath();x.moveTo(0,j*64);x.lineTo(w,j*64);x.stroke();}
for(i=0;i<90;i++){x.strokeStyle='rgba('+(MR()<0.5?'70,50,30':'176,146,110')+','+rand(0.06,0.22)+')';x.lineWidth=rand(0.6,1.8);var sy=rand(0,h);x.beginPath();x.moveTo(0,sy);x.bezierCurveTo(w*0.3,sy+rand(-6,6),w*0.7,sy+rand(-6,6),w,sy+rand(-4,4));x.stroke();}
for(i=0;i<10;i++)blob(x,rand(0,w),rand(0,h),rand(8,30),'#4a3a26',rand(0.1,0.26),i);grain(c,12);return c;}
function texGlass(){var w=256,h=256,c=cvs(w,h),x=c.getContext('2d'),i;var g=x.createLinearGradient(0,0,w,h);g.addColorStop(0,'#7d9aac');g.addColorStop(0.45,'#a2bccb');g.addColorStop(1,'#5e7686');x.fillStyle=g;x.fillRect(0,0,w,h);for(i=0;i<40;i++)blob(x,rand(0,w),rand(0,h),rand(8,40),MR()<0.5?'#c8d6de':'#5a6b76',rand(0.06,0.22),i);for(i=0;i<16;i++)drip(x,rand(0,w),rand(0,h*0.4),rand(30,120),rand(2,8),'70,80,84',rand(0.08,0.24));x.strokeStyle='rgba(230,240,246,0.22)';x.lineWidth=2;for(i=0;i<3;i++){var a=rand(-0.5,0.5);x.beginPath();x.moveTo(rand(0,w*0.5),0);x.lineTo(rand(w*0.5,w),h);x.stroke();}
grain(c,8);return c;}
function texChain(){var w=128,h=128,c=cvs(w,h),x=c.getContext('2d'),i;x.clearRect(0,0,w,h);x.strokeStyle='rgba(168,178,184,0.95)';x.lineWidth=2.4;for(i=-h;i<w+h;i+=22){x.beginPath();x.moveTo(i,0);x.lineTo(i+h,h);x.stroke();x.beginPath();x.moveTo(i,h);x.lineTo(i+h,0);x.stroke();}
return c;}
function texRadial(stops){var c=cvs(128,128),x=c.getContext('2d'),gr=x.createRadialGradient(64,64,2,64,64,62),i;for(i=0;i<stops.length;i++)gr.addColorStop(stops[i][0],stops[i][1]);x.fillStyle=gr;x.fillRect(0,0,128,128);return c;}
function texHazard(){var w=256,h=256,c=cvs(w,h),x=c.getContext('2d'),i;x.fillStyle='#d8a12c';x.fillRect(0,0,w,h);x.fillStyle='#1c1e20';for(i=-h;i<w+h;i+=64){x.beginPath();x.moveTo(i,0);x.lineTo(i+32,0);x.lineTo(i+32+h,h);x.lineTo(i+h,h);x.closePath();x.fill();}
for(i=0;i<40;i++)blob(x,rand(0,w),rand(0,h),rand(8,40),'#3a3428',rand(0.06,0.2),i);grain(c,14);return c;}
function texSign(lines,opt){opt=opt||{}
;var w=opt.w||512,h=opt.h||256,c=cvs(w,h),x=c.getContext('2d'),i;x.fillStyle=opt.bg||'#1c2328';x.fillRect(0,0,w,h);if(opt.border!==false){x.strokeStyle=opt.bc||'#d8a12c';x.lineWidth=MX(4,h*0.035);x.strokeRect(h*0.045,h*0.045,w-h*0.09,h-h*0.09);}
var n=lines.length,lh=h/(n+0.9);for(i=0;i<n;i++){var fs=MF(lh*(i===0?(opt.big===false?0.62:0.82):0.46));var f='bold '+fs+'px "Microsoft YaHei","PingFang SC","Noto Sans CJK SC",sans-serif';x.font=f;while(x.measureText(lines[i]).width>w*0.86&&fs>8){fs-=2;x.font='bold '+fs+'px "Microsoft YaHei","PingFang SC","Noto Sans CJK SC",sans-serif';}
x.fillStyle=i===0?(opt.fg||'#f2e6c8'):(opt.fg2||'#c9a24a');x.textAlign='center';x.textBaseline='middle';x.fillText(lines[i],w/2,lh*(i+0.55));}
for(i=0;i<22;i++)blob(x,rand(0,w),rand(0,h),rand(10,50),'#3c443c',rand(0.05,0.18),i);for(i=0;i<10;i++)drip(x,rand(0,w),rand(0,h*0.3),rand(30,120),rand(3,12),'90,62,36',rand(0.08,0.22));grain(c,10);return c;}
function rTex(base,rx,ry){var t=base.clone();t.repeat.set(rx,ry);t.needsUpdate=true;return t;}
function decal(tex,x,y,z,w,d,color,op,blend){var m=bas({map:tex,color:color===undefined?0xffffff:color,transparent:true,opacity:op===undefined?1:op,depthWrite:false,blending:blend?THREE.AdditiveBlending:THREE.NormalBlending}
);var p=new THREE.Mesh(new THREE.PlaneGeometry(w,d),m);p.rotation.x=-MP/2;p.position.set(x,y,z);world.add(p);return p;}
var BXG=null,BXB=[];function bx(w,h,d,mat,x,y,z){if(mat&&!mat.map&&!mat.transparent&&!mat.isMeshBasicMaterial){if(!BXG)BXG=new THREE.BoxGeometry(1,1,1);var rec=null;for(var i=0;i<BXB.length;i++)if(BXB[i].mat===mat){rec=BXB[i];break;}
if(!rec){rec={mat:mat,list:[]}
;BXB.push(rec);}
var m4=new THREE.Matrix4();m4.makeScale(w,h,d);m4.setPosition(x,y,z);rec.list.push(m4);return null;}
var m=new THREE.Mesh(new THREE.BoxGeometry(w,h,d),mat);m.position.set(x,y,z);world.add(m);return m;}
function bxFlush(){for(var i=0;i<BXB.length;i++){var rec=BXB[i];if(!rec.list.length)continue;var im=new THREE.InstancedMesh(BXG,rec.mat,rec.list.length);for(var j=0;j<rec.list.length;j++)im.setMatrixAt(j,rec.list[j]);im.instanceMatrix.needsUpdate=true;im.frustumCulled=false;world.add(im);}
BXB.length=0;}
function plane(w,h,mat,x,y,z,ry){var m=new THREE.Mesh(new THREE.PlaneGeometry(w,h),mat);m.position.set(x,y,z);if(ry)m.rotation.y=ry;world.add(m);return m;}
function fix(x,y,z,c,i,d){fixtures.push({p:new THREE.Vector3(x,y,z),c:c,i:i,d:d}
);}
function wallLamp(x,y,z,ry,col,amb){var b=new THREE.Mesh(new THREE.BoxGeometry(0.3,0.16,0.22),MT.metalDark);b.position.set(x,y,z);b.rotation.y=ry;world.add(b);var lm=std({color:0xfff0d4,emissive:col,emissiveIntensity:1.1,roughness:.4}
);var l=new THREE.Mesh(new THREE.BoxGeometry(0.24,0.1,0.06),lm);l.position.set(x,y-0.02,z+(MB(MS(ry))>0.5?0.12*(MS(ry)>0?1:-1):0.0));l.position.x+=(MB(MC(ry))>0.5?0.12*(MC(ry)>0?1:-1):0);world.add(l);var hlm=new THREE.Mesh(new THREE.PlaneGeometry(1.5,1.1),bas({map:T.glow,color:col,transparent:true,opacity:amb,blending:THREE.AdditiveBlending,depthWrite:false,fog:false}
));hlm.position.set(x+(MB(MC(ry))>0.5?0.2*(MC(ry)>0?1:-1):0),y,z+(MB(MS(ry))>0.5?0.2*(MS(ry)>0?1:-1):0));hlm.rotation.y=ry;world.add(hlm);return{mat:lm,halo:hlm}
;}
function buildAutoRepair(ctx){THREE=ctx.THREE;MAP=ctx.MAP;world=ctx.world;fixtures=ctx.fixtures;SM_FX=ctx.SM_FX||null;TAU=ctx.TAU;rand=ctx.rand;cvs=ctx.cvs;mkTex=ctx.mkTex;addNormal=ctx.addNormal;addHit=ctx.addHit;if(SM_FX){SM_FX.sway.length=0;SM_FX.flicker.length=0;SM_FX.dust=null;SM_FX.fog=null;}
U.t=0;U.beacons.length=0;U.puddles.length=0;U.beams.length=0;U.flick.length=0;U.dust=null;U.frozen=null;U.tick=null;U.tubeRow=null;B=MAP.enemyBounds||MAP.bounds;CX=(B.minX+B.maxX)/2;CZ=(B.minZ+B.maxZ)/2;W=B.maxX-B.minX;D=B.maxZ-B.minZ;T={}
;MT={}
;X={}
;T.slab=mkTex(texSlab(),1,1);T.yard=mkTex(texYard(),1,1);T.brick=mkTex(texBrick(),1,1);T.rib=mkTex(texRib(),1,1);T.inner=mkTex(texInner(),1,1);T.roof=mkTex(texRoof(),1,1);T.metal=mkTex(texMetal(),1,1);T.roller=mkTex(texRoller(),1,1);T.wood=mkTex(texWood(),1,1);T.glass=mkTex(texGlass(),1,1);T.chain=mkTex(texChain(),2,1);T.hazard=mkTex(texHazard(),1,1);T.glow=mkTex(texRadial([[0,'rgba(255,255,255,0.95)'],[0.35,'rgba(255,255,255,0.34)'],[1,'rgba(255,255,255,0)']]),1,1);T.oil=mkTex(texRadial([[0,'rgba(12,12,12,0.72)'],[0.55,'rgba(16,15,14,0.34)'],[1,'rgba(18,18,18,0)']]),1,1);T.puddle=mkTex(texRadial([[0,'rgba(140,196,232,0.62)'],[0.6,'rgba(92,142,178,0.3)'],[1,'rgba(70,110,140,0)']]),1,1);T.signShop=mkTex(texSign(['ASHWORTH AUTO REPAIR','修车 · 钣金 · 喷漆'],{bg:'#1b2226',fg:'#e8d9b0',fg2:'#d8a12c',bc:'#c08a20',w:768,h:256}
),1,1);T.signService=mkTex(texSign(['汽 车 维 修','OIL · BRAKES · TIRES'],{bg:'#232a22',fg:'#e6ddc2',fg2:'#b9a45e',bc:'#8a7a3a',w:512,h:256}
),1,1);T.signClosed=mkTex(texSign(['暂停营业','CLOSED · NO ENTRY'],{bg:'#2a1e18',fg:'#e8c27a',fg2:'#b8843e',bc:'#93602a',w:512,h:256}
),1,1);T.signStaff=mkTex(texSign(['员工通道','STAFF ONLY'],{bg:'#1c2426',fg:'#d7e0df',fg2:'#8fb8c4',bc:'#57727e',w:512,h:256}
),1,1);T.signSlip=mkTex(texSign(['当心油污','CAUTION · SLIPPERY'],{bg:'#c9a22a',fg:'#1c1a14',fg2:'#3a3222',bc:'#1c1a14',w:512,h:256}
),1,1);T.signGate=mkTex(texSign(['禁止停车','LOADING ZONE'],{bg:'#1e2428',fg:'#e2d6b6',fg2:'#c08a20',bc:'#8a6a2a',w:512,h:256}
),1,1);MT.brick=nrm(std({map:rndTex(T.brick,1.6,1.4),color:0xc8c2b0,roughness:.93,metalness:.02}
),.45);MT.rib=nrm(std({map:rndTex(T.rib,2.4,1.2),color:0xa8b2b8,roughness:.62,metalness:.42}
),.4);MT.inner=nrm(std({map:rndTex(T.inner,2.2,1.4),color:0xa6aaa2,roughness:.9,metalness:.02}
),.35);MT.slab=nrm(std({map:rndTex(T.slab,7,5),color:0xa9b0b4,roughness:.74,metalness:.06}
),.5);MT.yard=nrm(std({map:rndTex(T.yard,10,9),color:0x8f9296,roughness:.96,metalness:.02}
),.45);MT.roof=nrm(std({map:rndTex(T.roof,6,4),color:0x8a9096,roughness:.82,metalness:.3}
),.35);MT.metal=nrm(std({map:rndTex(T.metal,1,1),color:0xb6bdc2,roughness:.48,metalness:.55}
),.25);MT.metalDark=std({color:0x2a3138,roughness:.56,metalness:.55}
);MT.steel=std({color:0x55606a,roughness:.52,metalness:.6}
);MT.rust=std({color:0x6b4a34,roughness:.88,metalness:.25}
);MT.roller=nrm(std({map:T.roller,color:0xc2c8cc,roughness:.58,metalness:.4}
),.35);MT.wood=nrm(std({map:rndTex(T.wood,1,1),color:0xb99b74,roughness:.88,metalness:.02}
),.45);MT.woodDark=std({color:0x5a4630,roughness:.9,metalness:.02}
);MT.rubber=std({color:0x14181c,roughness:.95,metalness:0}
);MT.paintW=std({color:0xc8cdd2,roughness:.8,metalness:.05}
);MT.paintY=std({color:0xc59a2e,roughness:.82,metalness:.05}
);MT.paintR=std({color:0x8a3526,roughness:.82,metalness:.05}
);MT.paintG=std({color:0x4c6a54,roughness:.82,metalness:.08}
);MT.paintB=std({color:0x35506a,roughness:.82,metalness:.08}
);MT.hazard=std({map:rndTex(T.hazard,1,1),color:0xd9d3c0,roughness:.72,metalness:.08}
);MT.glass=std({map:T.glass,color:0x9fbcd0,roughness:.16,metalness:.28,emissive:0x22384a,emissiveIntensity:.55}
);MT.chain=std({map:T.chain,color:0xb4c0c6,roughness:.8,metalness:.35,transparent:true,alphaTest:.25,side:THREE.DoubleSide}
);MT.oil=bas({map:T.oil,transparent:true,opacity:.85,depthWrite:false}
);MT.puddle=std({map:T.puddle,color:0x9fc7e2,roughness:.05,metalness:.5,transparent:true,opacity:.8,depthWrite:false}
);MT.dark=bas({color:0x04060a}
);var yard=new THREE.Mesh(new THREE.PlaneGeometry(W+10,D+10),MT.yard);yard.rotation.x=-MP/2;yard.position.set(CX,0,CZ);world.add(yard);var slab=new THREE.Mesh(new THREE.PlaneGeometry(22.8,14.4),MT.slab);slab.rotation.x=-MP/2;slab.position.set(-3,0.02,-6);world.add(slab);bx(4.4,0.03,0.5,MT.slab,-3.8,0.015,1.22);bx(1.8,0.03,0.5,MT.slab,-10.1,0.015,1.22);bx(1.8,0.03,0.5,MT.slab,4.5,0.015,1.22);decal(T.glow,-12.2,0.03,-4.0,4.6,5.4,0x1a1c1e,.0,false);[-11.2,-8.9,-4.6,-1.0,2.6,5.6].forEach(function(lx){bx(0.14,0.012,11.4,MT.paintY,lx,0.028,-6.0);}
);bx(15.6,0.012,0.14,MT.paintY,-2,0.028,-12.2);bx(15.6,0.012,0.14,MT.paintY,-2,0.028,0.2);bx(0.7,0.02,0.7,MT.metalDark,-3.6,0.03,-6.2);for(var dg=-2;dg<=2;dg++)bx(0.7,0.022,0.06,MT.metalDark,-3.6,0.036,-6.2+dg*0.12);[[-10.4,-10.2,3.4,2.6,.95],[-3.2,-5.2,3.0,2.4,.9],[2.4,-8.6,2.8,2.2,.8],[-6.6,-1.4,2.2,1.8,.7],[5.4,-4.2,2.6,2.0,.75],[-9.0,5.2,4.0,3.0,.85],[-1.0,7.2,3.4,2.6,.8],[8.6,8.4,3.2,2.4,.7]].forEach(function(o){decal(T.oil,o[0],0.034,o[1],o[2],o[3],0xffffff,o[4],false);}
);for(var px2=-13;px2<=13;px2+=3.2)bx(0.1,0.012,4.6,MT.paintW,px2,0.012,13.4);bx(26.4,0.012,0.1,MT.paintW,0,0.012,11.1);bx(26.4,0.012,0.1,MT.paintW,0,0.012,15.7);for(var gx=-10;gx<=2;gx+=0.9)bx(0.1,0.012,3.0,MT.paintY,gx,0.012,2.6);for(var gz=1.2;gz<=4.0;gz+=0.9)bx(12.4,0.012,0.1,MT.paintY,-4.0,0.012,gz);var pdl=new THREE.Mesh(new THREE.PlaneGeometry(3.4,2.4),MT.puddle);pdl.rotation.x=-MP/2;pdl.position.set(-8.6,0.024,9.4);pdl.scale.set(1,1,1);world.add(pdl);U.puddles.push({o:pdl,sx:1,sz:1,ph:0.4}
);var pdl2=new THREE.Mesh(new THREE.PlaneGeometry(2.6,1.9),MT.puddle);pdl2.rotation.x=-MP/2;pdl2.position.set(9.2,0.024,5.4);world.add(pdl2);U.puddles.push({o:pdl2,sx:1,sz:1,ph:2.1}
);var pdl3=new THREE.Mesh(new THREE.PlaneGeometry(2.2,1.6),MT.puddle);pdl3.rotation.x=-MP/2;pdl3.position.set(-12.6,0.03,-3.6);world.add(pdl3);U.puddles.push({o:pdl3,sx:1,sz:1,ph:3.4}
);var pdl4=new THREE.Mesh(new THREE.PlaneGeometry(2.0,1.5),MT.puddle);pdl4.rotation.x=-MP/2;pdl4.position.set(13.2,0.024,-8.2);world.add(pdl4);U.puddles.push({o:pdl4,sx:1,sz:1,ph:5.0}
);var WS=MAP.visual.workshop;var rw=WS.maxX-WS.minX+1.0,rd=WS.maxZ-WS.minZ+1.0;var rcx=(WS.minX+WS.maxX)/2,rcz=(WS.minZ+WS.maxZ)/2;var roofM=new THREE.Mesh(new THREE.BoxGeometry(rw,0.22,rd),[MT.roof,MT.roof,MT.roof,MT.dark,MT.roof,MT.roof]);roofM.position.set(rcx,3.72,rcz);world.add(roofM);var ceilP=new THREE.Mesh(new THREE.PlaneGeometry(rw-0.4,rd-0.4),std({map:rndTex(T.roof,5,3.5),color:0x6c7680,roughness:.9,metalness:.2,side:THREE.DoubleSide}
));ceilP.rotation.x=MP/2;ceilP.position.set(rcx,3.6,rcz);world.add(ceilP);bx(rw+0.5,0.18,0.5,MT.metalDark,rcx,3.5,WS.maxZ+0.55);bx(rw+0.5,0.2,0.34,MT.metalDark,rcx,3.68,WS.maxZ+0.5);[-13.8,7.8].forEach(function(dx){var dp=new THREE.Mesh(new THREE.CylinderGeometry(0.08,0.08,3.6,8),MT.rust);dp.position.set(dx,1.8,WS.maxZ+0.72);world.add(dp);}
);for(var tx=-12.5;tx<=6.5;tx+=3.8){var beamY2=3.3;bx(0.22,0.3,rd-0.6,MT.steel,tx,beamY2,rcz);bx(0.34,0.06,rd-0.6,MT.steel,tx,beamY2+0.16,rcz);bx(0.34,0.06,rd-0.6,MT.steel,tx,beamY2-0.16,rcz);for(var bz=WS.minZ+1.5;bz<WS.maxZ;bz+=2.6){var br=new THREE.Mesh(new THREE.BoxGeometry(0.08,0.5,0.08),MT.steel);br.position.set(tx,beamY2-0.36,bz);br.rotation.z=0.6;world.add(br);}
}
[(-8.4),(2.2)].forEach(function(sx){var sk=new THREE.Mesh(new THREE.PlaneGeometry(2.2,11.0),bas({color:0x9fd0ea,transparent:true,opacity:0.5,blending:THREE.AdditiveBlending,depthWrite:false}
));sk.rotation.x=MP/2;sk.position.set(sx,3.56,-6.2);world.add(sk);}
);var tubeMat=std({color:0xe8f2fa,emissive:0xcfe6ff,emissiveIntensity:1,roughness:.4,metalness:.1}
);var tubeMat2=std({color:0xe8f2fa,emissive:0xcfe6ff,emissiveIntensity:1,roughness:.4,metalness:.1}
);var haloMat=bas({map:T.glow,color:0xcfe6ff,transparent:true,opacity:.3,blending:THREE.AdditiveBlending,depthWrite:false,fog:false}
);var poolMat=bas({map:T.glow,color:0xbfd8f0,transparent:true,opacity:.1,blending:THREE.AdditiveBlending,depthWrite:false}
);var tubeIdx=0;[-11.4,-6.6,-1.8,3.0].forEach(function(lx2){[-10.4,-3.4].forEach(function(lz2){var mat2=(tubeIdx===2||tubeIdx===5)?tubeMat2:tubeMat;var fl=new THREE.Mesh(new THREE.BoxGeometry(1.5,0.06,0.14),mat2);fl.position.set(lx2,3.08,lz2);world.add(fl);var hs=new THREE.Mesh(new THREE.BoxGeometry(1.6,0.1,0.2),MT.metalDark);hs.position.set(lx2,3.14,lz2);world.add(hs);[-0.7,0.7].forEach(function(hx){var rod=new THREE.Mesh(new THREE.CylinderGeometry(0.012,0.012,0.42,5),MT.metalDark);rod.position.set(lx2+hx,3.34,lz2);world.add(rod);}
);var hl=new THREE.Mesh(new THREE.PlaneGeometry(2.4,1.4),haloMat);hl.rotation.x=MP/2;hl.position.set(lx2,3.0,lz2);world.add(hl);var gl=new THREE.Mesh(new THREE.PlaneGeometry(4.6,4.2),poolMat);gl.rotation.x=-MP/2;gl.position.set(lx2,0.04,lz2);world.add(gl);fix(lx2,2.95,lz2,0xd6e8ff,13,12);if(tubeIdx===2){U.tubeRow={mat:tubeMat2,halo:hl,t:rand(0.2,1.4),k:1,idx:2}
;U.flick.push({mat:tubeMat2,halo:hl,base:.3}
);}
tubeIdx++;}
);}
);var wl1=wallLamp(-7.8,3.0,1.06,0,0xffb057,.34);var wl2=wallLamp(0.6,3.0,1.06,0,0xffb057,.34);var wl3=wallLamp(-5.2,3.0,1.06,0,0xffc47a,.3);var wl4=wallLamp(-1.0,2.6,0.58,MP,0xffb057,.3);var wl5=wallLamp(4.2,2.6,0.58,MP,0xffb057,.3);fix(-7.8,2.9,1.4,0xffb057,11,9);fix(0.6,2.9,1.4,0xffb057,11,9);fix(-12.0,3.0,-4.0,0xa8c8ff,7,10);fix(4.4,3.0,-4.0,0xa8c8ff,7,10);U.flick.push({mat:wl3.mat,halo:wl3.halo,base:.3}
);U.flick.push({mat:wl1.mat,halo:wl1.halo,base:.34}
);U.flick.push({mat:wl2.mat,halo:wl2.halo,base:.34}
);U.flick.push({mat:wl4.mat,halo:wl4.halo,base:.3}
);U.flick.push({mat:wl5.mat,halo:wl5.halo,base:.3}
);var bcnMat=std({color:0xffc47a,emissive:0xffb057,emissiveIntensity:1.2,roughness:.35}
);var bcn=new THREE.Mesh(new THREE.CylinderGeometry(0.11,0.13,0.2,12),bcnMat);bcn.position.set(-3.8,3.34,1.1);world.add(bcn);var bcnBase=new THREE.Mesh(new THREE.CylinderGeometry(0.15,0.15,0.06,12),MT.metalDark);bcnBase.position.set(-3.8,3.2,1.1);world.add(bcnBase);var bcnHalo=new THREE.Mesh(new THREE.PlaneGeometry(2.2,2.2),bas({map:T.glow,color:0xffb057,transparent:true,opacity:.4,blending:THREE.AdditiveBlending,depthWrite:false,fog:false}
));bcnHalo.position.set(-3.8,3.34,1.16);world.add(bcnHalo);U.beacons.push({mat:bcnMat,halo:bcnHalo,spd:2.6,ph:0.3}
);[[-14.6,14.2],[14.6,14.6]].forEach(function(p,pi2){var pole=new THREE.Mesh(new THREE.CylinderGeometry(0.07,0.11,5.4,8),MT.metalDark);pole.position.set(p[0],2.7,p[1]);world.add(pole);var arm=new THREE.Mesh(new THREE.BoxGeometry(0.08,0.08,0.9),MT.metalDark);arm.position.set(p[0],5.34,p[1]+(p[1]>0?-0.42:0.42));world.add(arm);var head=new THREE.Mesh(new THREE.BoxGeometry(0.42,0.14,0.28),MT.metalDark);head.position.set(p[0],5.28,p[1]+(p[1]>0?-0.84:0.84));world.add(head);var lmh=std({color:0xf0f6ff,emissive:0xcfe0ff,emissiveIntensity:1.2,roughness:.4}
);var lens=new THREE.Mesh(new THREE.BoxGeometry(0.34,0.06,0.2),lmh);lens.position.set(p[0],5.2,p[1]+(p[1]>0?-0.84:0.84));world.add(lens);var hl2=new THREE.Mesh(new THREE.PlaneGeometry(4.0,3.4),bas({map:T.glow,color:0xcfe0ff,transparent:true,opacity:.26,blending:THREE.AdditiveBlending,depthWrite:false,fog:false}
));hl2.position.set(p[0],5.16,p[1]+(p[1]>0?-0.86:0.86));hl2.rotation.x=-MP/2;world.add(hl2);var gp=new THREE.Mesh(new THREE.PlaneGeometry(16,16),bas({map:T.glow,color:0xbfd4f0,transparent:true,opacity:.1,blending:THREE.AdditiveBlending,depthWrite:false}
));gp.rotation.x=-MP/2;gp.position.set(p[0]*0.6,0.05,p[1]-3.4);world.add(gp);fix(p[0],5.1,p[1]+(p[1]>0?-0.9:0.9),0xd2e2ff,26,22);U.flick.push({mat:lmh,halo:hl2,base:.26}
);}
);[[-24,-14,10,5.5],[24,-11,9,6.2],[-25,6,8,4.4],[26,9,8,5.0],[0,-26,24,7.0],[-16,24,12,4.0],[18,25,14,4.6]].forEach(function(sb){bx(sb[2],sb[3],5.0,std({color:0x1a2028,roughness:.95,metalness:.05}
),sb[0],sb[3]/2,sb[1]);}
);}
var unitBox=null,unitCyl=null;var _d=null,_q=null,_p=null,_up=null,_e=null;function V(x,y,z){return new THREE.Vector3(x,y,z);}
function mRod(a,b,r){_d.subVectors(b,a);var len=_d.length();if(len<1e-4)return null;_d.multiplyScalar(1/len);_q.setFromUnitVectors(_up,_d);_p.addVectors(a,b).multiplyScalar(0.5);return new THREE.Matrix4().compose(_p,_q,new THREE.Vector3(r,len,r));}
function mBox(x,y,z,sx,sy,sz,ry,rx,rz){_p.set(x,y,z);_q.setFromEuler(_e.set(rx||0,ry||0,rz||0,'XYZ'));return new THREE.Matrix4().compose(_p,_q,new THREE.Vector3(sx,sy,sz));}
function makeInst(geo,mat){return{geo:geo,mat:mat,list:[],cols:[],add:function(m,color){if(!m)return;this.list.push(m);this.cols.push(color===undefined?0xffffff:color);}
,box:function(x,y,z,sx,sy,sz,ry,rx,rz,color){this.add(mBox(x,y,z,sx,sy,sz,ry,rx,rz),color);}
,flush:function(){if(!this.list.length)return null;var im=new THREE.InstancedMesh(this.geo,this.mat,this.list.length),i;for(i=0;i<this.list.length;i++){im.setMatrixAt(i,this.list[i]);im.setColorAt(i,new THREE.Color(this.cols[i]));}
im.instanceMatrix.needsUpdate=true;if(im.instanceColor)im.instanceColor.needsUpdate=true;im.frustumCulled=false;world.add(im);return im;}
}
;}
function buildInsts(){_d=new THREE.Vector3();_q=new THREE.Quaternion();_p=new THREE.Vector3();_up=new THREE.Vector3(0,1,0);_e=new THREE.Euler();unitBox=new THREE.BoxGeometry(1,1,1);unitCyl=new THREE.CylinderGeometry(1,1,1,10,1);X.box=makeInst(unitBox,nrm(std({color:0xffffff,roughness:.8,metalness:.14}
),.22));X.cyl=makeInst(unitCyl,nrm(std({color:0xffffff,roughness:.6,metalness:.42}
),.22));var tg=new THREE.TorusGeometry(0.42,0.155,8,18);tg.rotateX(MP/2);X.tire=makeInst(tg,std({color:0x181b1f,roughness:.96,metalness:0}
));}
function wallBox(x0,x1,z0,z1,h,outerMat,innerMat,outerFace){var w=x1-x0,d=z1-z0,cx=(x0+x1)/2,cz=(z0+z1)/2;var mats=[outerMat,outerMat,outerMat,outerMat,outerMat,outerMat];if(innerMat){if(outerFace==='s')mats[5]=innerMat;else if(outerFace==='n')mats[4]=innerMat;else if(outerFace==='w')mats[0]=innerMat;else if(outerFace==='e')mats[1]=innerMat;}
return bx(w,h,d,mats,cx,h/2,cz);}
function buildWalls(){var i,s;var fs=[[-14,-11],[-9.2,-6],[-1.6,3.6],[5.4,8]];for(i=0;i<fs.length;i++){s=fs[i];wallBox(s[0],s[1],0.6,1.0,3.6,MT.brick,MT.inner,'s');X.box.box((s[0]+s[1])/2,0.17,1.005,s[1]-s[0],0.34,0.06,0,0,0,0x6f7478);X.box.box((s[0]+s[1])/2,3.54,1.03,s[1]-s[0]+0.06,0.16,0.1,0,0,0,0x53585c);X.box.box((s[0]+s[1])/2,0.62,0.59,s[1]-s[0]-0.1,0.2,0.02,0,0,0,0xb08a24);}
X.box.box(-6.06,1.5,0.92,0.12,3.0,0.12,0,0,0,0x4a5158);X.box.box(-1.54,1.5,0.92,0.12,3.0,0.12,0,0,0,0x4a5158);bx(4.4,0.34,0.42,MT.metalDark,-3.8,3.2,0.8);var curtain=new THREE.Mesh(new THREE.BoxGeometry(4.24,0.54,0.06),MT.roller);curtain.position.set(-3.8,2.86,0.84);world.add(curtain);bx(4.3,0.07,0.09,MT.hazard,-3.8,2.57,0.84);X.box.box(-3.8,3.46,1.0,4.6,0.22,0.08,0,0,0,0x3a4046);[0.72,-8.32].forEach(function(bx2){X.cyl.box(bx2,0.5,0.86,0.09,1.0,0.09,0,0,0,0xc09a2a);}
);[[-11,-9.2,0],[3.6,5.4,5]].forEach(function(d,di){var dcx=(d[0]+d[1])/2,dw=d[1]-d[0];X.box.box(d[0]+0.06,1.42,0.8,0.1,2.84,0.44,0,0,0,0x4d545b);X.box.box(d[1]-0.06,1.42,0.8,0.1,2.84,0.44,0,0,0,0x4d545b);X.box.box(dcx,2.9,0.8,dw,0.16,0.44,0,0,0,0x4d545b);X.box.box(dcx,2.76,1.03,dw-0.14,0.1,0.02,0,0,0,0xc09a2a);var leaf=new THREE.Mesh(new THREE.BoxGeometry(0.06,2.72,dw*0.86),MT.steel);var dir=di===0?1:-1;leaf.position.set(d[0]+(di===0?0.02:dw-0.02),1.38,1.0+dw*0.43);leaf.rotation.y=dir*0.06;world.add(leaf);var lg=bx(dw*0.5,0.5,0.03,MT.glass,leaf.position.x,1.9,leaf.position.z+(di===0?0.07:-0.07));if(di===0){leaf.position.x=d[0]+0.02;leaf.position.z=1.0+dw*0.43;}
else{leaf.position.x=d[1]-0.02;leaf.position.z=1.0+dw*0.43;}
X.box.box(leaf.position.x,1.05,leaf.position.z,0.05,0.06,dw*0.5,0,0,0,0xb9c0c4);}
);wallBox(-14,0,-13.4,-13.0,3.6,MT.brick,MT.inner,'n');wallBox(1.8,8,-13.4,-13.0,3.6,MT.brick,MT.inner,'n');[[-14,0],[1.8,8]].forEach(function(s){X.box.box((s[0]+s[1])/2,0.17,-13.41,s[1]-s[0],0.34,0.06,0,0,0,0x6f7478);X.box.box((s[0]+s[1])/2,0.62,-12.99,s[1]-s[0]-0.1,0.2,0.02,0,0,0,0xb08a24);}
);X.box.box(0.14,1.4,-13.2,0.12,2.8,0.46,0,0,0,0x4d545b);X.box.box(1.66,1.4,-13.2,0.12,2.8,0.46,0,0,0,0x4d545b);X.box.box(0.9,2.86,-13.2,1.8,0.16,0.46,0,0,0,0x4d545b);[-9.6,-6.8].forEach(function(vx,vi){var duct=new THREE.Mesh(new THREE.CylinderGeometry(0.16,0.16,3.2,10),MT.metal);duct.position.set(vx,1.7,-13.66);world.add(duct);X.box.box(vx,3.4,-13.64,0.5,0.3,0.36,0,0,0,0x39403f);X.box.box(vx,0.14,-13.66,0.62,0.12,0.46,0,0,0,0x2f3538);fix(vx,3.1,-13.9,0x7fd0a8,3,5);}
);var lad=[[-12.6,-13.62]];lad.forEach(function(p){for(var r=0;r<9;r++)X.box.box(p[0],0.7+r*0.32,p[1],0.5,0.035,0.035,0,0,0,0x6e767c);X.box.box(p[0]-0.25,2.0,p[1],0.035,2.7,0.035,0,0,0,0x6e767c);X.box.box(p[0]+0.25,2.0,p[1],0.035,2.7,0.035,0,0,0,0x6e767c);}
);wallBox(-14.4,-14.0,-13.0,-5.1,3.6,MT.brick,MT.inner,'w');wallBox(-14.4,-14.0,-2.9,0.6,3.6,MT.brick,MT.inner,'w');wallBox(8.0,8.4,-13.0,-5.1,3.6,MT.brick,MT.inner,'e');wallBox(8.0,8.4,-2.9,0.6,3.6,MT.brick,MT.inner,'e');[[-14.2,'w'],[8.2,'e']].forEach(function(wd){X.box.box(wd[0],1.35,-5.06,0.46,2.7,0.1,0,0,0,0x4d545b);X.box.box(wd[0],1.35,-2.94,0.46,2.7,0.1,0,0,0,0x4d545b);X.box.box(wd[0],2.78,-4.0,0.46,0.16,2.1,0,0,0,0x4d545b);}
);var pm=std({map:rndTex(T.brick,6,1.6),color:0x9a978d,roughness:.95,metalness:.02}
);wallBox(-18,18,16.6,17.0,2.8,pm,null,'s');wallBox(-18,18,-17.0,-16.6,2.8,pm,null,'n');wallBox(-18,-17.6,-17.0,17.0,2.8,pm,null,'w');wallBox(17.6,18.0,-17.0,17.0,2.8,pm,null,'e');var wallRuns=[{x0:-18,x1:18,z:16.8,ax:'x'}
,{x0:-18,x1:18,z:-16.8,ax:'x'}
,{x0:17.8,x1:17.8,z0:-17,z1:17,ax:'z'}
,{x0:-17.8,x1:-17.8,z0:-17,z1:17,ax:'z'}
];for(i=0;i<wallRuns.length;i++){var wr=wallRuns[i];if(wr.ax==='x'){X.box.box((wr.x0+wr.x1)/2,2.84,wr.z,wr.x1-wr.x0,0.1,0.48,0,0,0,0x77787a);for(var px=wr.x0+0.6;px<wr.x1;px+=3.0){X.box.box(px,2.8,wr.z,0.14,3.0,0.14,0,0,0,0x5e6164);X.box.box(px,3.1,wr.z,0.05,0.5,0.05,0,0,0.4,0x7a7e82);}
X.box.box((wr.x0+wr.x1)/2,3.34,wr.z,wr.x1-wr.x0,0.03,0.03,0,0,0,0x8a8f94);X.box.box((wr.x0+wr.x1)/2,3.16,wr.z,wr.x1-wr.x0,0.03,0.03,0,0,0,0x8a8f94);}
else{X.box.box(wr.x0,2.84,(wr.z0+wr.z1)/2,0.48,0.1,wr.z1-wr.z0,0,0,0,0x77787a);for(var pz=wr.z0+0.6;pz<wr.z1;pz+=3.0){X.box.box(wr.x0,2.8,pz,0.14,3.0,0.14,0,0,0,0x5e6164);X.box.box(wr.x0,3.1,pz,0.05,0.5,0.05,0.4,0,0,0x7a7e82);}
X.box.box(wr.x0,3.34,(wr.z0+wr.z1)/2,0.03,0.03,wr.z1-wr.z0,0,0,0,0x8a8f94);X.box.box(wr.x0,3.16,(wr.z0+wr.z1)/2,0.03,0.03,wr.z1-wr.z0,0,0,0,0x8a8f94);}
}
}
function buildObstInt(){var i;[[-13.1,-10.8],[-8.9,-10.8]].forEach(function(c,ci){var cx=c[0],cz=c[1];bx(1.8,0.26,3.6,MT.metalDark,cx,0.13,cz);bx(1.66,0.9,3.46,std({map:rndTex(T.metal,1,2),color:0x6c747b,roughness:.55,metalness:.5}
),cx,0.68,cz);bx(1.7,0.06,3.4,MT.hazard,cx,1.17,cz);X.box.box(cx-0.85,1.24,cz,0.05,0.14,3.44,0,0,0,0xc59a2e);X.box.box(cx+0.85,1.24,cz,0.05,0.14,3.44,0,0,0,0xc59a2e);[[-0.82,-1.7],[0.82,-1.7],[-0.82,1.7],[0.82,1.7]].forEach(function(p){var post=new THREE.Mesh(new THREE.BoxGeometry(0.14,2.3,0.14),MT.steel);post.position.set(cx+p[0],1.2,cz+p[1]);world.add(post);X.box.box(cx+p[0],2.38,cz+p[1],0.24,0.1,0.24,0,0,0,0x2d3338);}
);X.cyl.box(cx,0.62,cz-1.1,0.09,0.8,0.09,0,0,0,0x8a9298);X.cyl.box(cx,0.62,cz+1.1,0.09,0.8,0.09,0,0,0,0x8a9298);X.box.box(cx,0.1,cz-1.62,1.5,0.16,0.16,0,0,0,0x1d2124);X.box.box(cx,0.1,cz+1.62,1.5,0.16,0.16,0,0,0,0x1d2124);if(ci===0)fix(cx,2.4,cz,0xa8c8ff,4,6);}
);X.box.box(-11.0,0.5,-11.6,0.34,1.0,0.26,0,0,0,0x39403f);X.box.box(-11.0,0.94,-11.45,0.26,0.22,0.04,0,0,0,0x8a9198);var psx=-5.5,psz=-12.7;[0.12,0.78,1.44,2.1].forEach(function(sy,si2){bx(2.2,0.06,0.6,MT.steel,psx,sy,psz);for(var k=0;k<5;k++){if(si2===3&&k%2===1)continue;var col=[0x7a6a4a,0x4c5a62,0x6a4a3a,0x53604e,0x5c5660][(k+si2)%5];X.box.box(psx-0.82+k*0.41,sy+0.16,psz+0.04,0.34,0.26+((k+si2)%3)*0.04,0.42,0,0,0,col);}
}
);[[-1.06,0],[1.06,0],[-1.06,-0.28],[1.06,-0.28],[0,-0.28]].forEach(function(p){X.box.box(psx+p[0],1.1,psz+p[1],0.08,2.2,0.08,0,0,0,0x424a50);}
);bx(2.26,0.16,0.66,MT.hazard,psx,2.26,psz);var wbx=4.4,wbz=-12.7;bx(2.4,0.1,0.6,MT.wood,wbx,0.95,wbz);bx(2.36,0.06,0.56,MT.metalDark,wbx,0.86,wbz);[[-1.08,-0.22],[1.08,-0.22],[-1.08,0.22],[1.08,0.22]].forEach(function(p){X.box.box(wbx+p[0],0.43,wbz+p[1],0.1,0.86,0.1,0,0,0,0x3c4348);}
);X.box.box(wbx,0.24,wbz,2.2,0.05,0.5,0,0,0,0x4a5158);X.box.box(3.5,1.06,wbz,0.22,0.16,0.2,0,0,0,0x2f363b);X.box.box(3.5,1.14,wbz-0.02,0.3,0.06,0.08,0,0,0,0x3d454b);bx(0.42,0.22,0.24,MT.paintR,4.9,1.11,wbz+0.02);X.box.box(4.9,1.24,wbz+0.02,0.46,0.04,0.28,0,0,0,0x2a2f33);bx(1.5,0.7,0.05,std({map:rndTex(T.metal,2,1),color:0x5a6268,roughness:.6,metalness:.45}
),wbx,1.85,-12.96);for(var w2=0;w2<7;w2++)X.box.box(3.8+w2*0.2,1.85,-12.92,0.04,0.34+(w2%3)*0.06,0.03,0,0,0,0x9aa2a8);fix(4.4,2.1,-12.4,0xffd9a0,6,6);bx(0.6,0.92,1.4,std({color:0x8a3526,roughness:.52,metalness:.18}
),7.7,0.6,-10.5);for(var dr=0;dr<5;dr++){X.box.box(7.39,0.28+dr*0.17,-10.5,0.03,0.13,1.26,0,0,0,0x9c4534);X.box.box(7.37,0.28+dr*0.17,-10.5,0.03,0.03,0.62,0,0,0,0xc9ced2);}
bx(0.66,0.05,1.46,MT.woodDark,7.7,1.08,-10.5);bx(0.56,0.09,1.34,MT.wood,7.7,1.15,-10.5);X.cyl.box(7.72,1.26,-10.9,0.07,0.16,0.07,0,0,0,0xb9c0c4);X.box.box(7.72,1.22,-10.1,0.3,0.24,0.3,0,0,0,0x4a5158);[[-7.6,-6.0],[-0.8,-6.0],[4.4,-6.0],[-7.6,-1.6]].forEach(function(c){var px=c[0],pz=c[1];bx(0.8,0.28,0.8,std({color:0x767b7e,roughness:.92,metalness:.03}
),px,0.14,pz);bx(0.56,3.32,0.56,MT.steel,px,1.94,pz);X.box.box(px,1.94,pz-0.3,0.72,3.32,0.05,0,0,0,0x4d565d);X.box.box(px,1.94,pz+0.3,0.72,3.32,0.05,0,0,0,0x4d565d);X.box.box(px,0.62,pz,0.6,0.4,0.6,0,0,0,0xb08a24);X.box.box(px,3.2,pz,0.8,0.24,0.8,0,0,0,0x4d565d);}
);bx(0.86,0.06,0.56,MT.paintB,-4.4,0.34,-8.4);bx(0.86,0.06,0.56,MT.paintB,-4.4,0.98,-8.4);[[-0.4,-0.24],[0.4,-0.24],[-0.4,0.24],[0.4,0.24]].forEach(function(p){X.box.box(-4.4+p[0],0.66,-8.4+p[1],0.05,0.68,0.05,0,0,0,0x3c4348);}
);X.box.box(-4.4,1.06,-8.4,0.1,0.06,0.5,0,0,0,0x2a2f33);for(var tr2=0;tr2<4;tr2++)X.tire.box(-4.4,0.66+(tr2>1?0.64:0),-8.4+(tr2%2)*0.0,0.3,0.3,0.3,0,0,0,0x15181b);bx(0.4,0.24,0.34,MT.paintR,-4.4,0.5,-8.4);[[0.13,0],[0.5,0],[0.87,0]].forEach(function(p,pi){bx(1.8,0.13,1.6,MT.wood,-3.1,p[0],-2.8);if(pi<2){for(var bk=0;bk<3;bk++)X.box.box(-3.8+bk*0.7,p[0]+0.2,-2.8,0.14,0.14,1.4,0,0,0,0x7a6242);}
}
);X.box.box(-3.1,0.42,-2.8,0.5,0.4,0.5,0,0,0,0x5a5148);var od=new THREE.Mesh(new THREE.CylinderGeometry(0.44,0.44,1.1,16),std({color:0x2f4a5e,roughness:.62,metalness:.42}
));od.position.set(-9.4,0.55,-3.6);world.add(od);[0.34,0.72,1.08].forEach(function(ry){var rg=new THREE.Mesh(new THREE.TorusGeometry(0.45,0.026,5,16),MT.metalDark);rg.rotation.x=MP/2;rg.position.set(-9.4,ry,-3.6);world.add(rg);}
);for(var ty=0;ty<6;ty++){X.tire.box(1.6+(ty%2?0.03:-0.02),0.14+ty*0.17,-8.4,1,1,1,ty*0.6,0.04*(ty%3-1),0,0x1b1f23);}
[0.16,0.86,1.56,2.26].forEach(function(sy){bx(1.0,0.07,2.8,MT.steel,7.5,sy,-8.4);}
);[[6.98,-7.04],[8.02,-7.04],[6.98,-9.76],[8.02,-9.76],[7.5,-9.76]].forEach(function(p){X.box.box(p[0],1.3,p[1],0.09,2.6,0.09,0,0,0,0x3f474d);}
);[[-8.4,0.5,1.4,0x4c5a62],[-8.9,0.36,0.9,0x6a4a3a],[-7.8,0.44,1.1,0x53604e]].forEach(function(c,ci2){bx(c[1],0.62,c[2],std({color:c[3],roughness:.9,metalness:.05}
),7.42,0.5+0.7*(ci2%2),c[0]);}
);bx(1.0,0.18,2.86,MT.hazard,7.5,2.5,-8.4);bx(2.0,0.14,0.8,std({color:0x3a3f43,roughness:.58,metalness:.48}
),1.8,1.03,-2.6);bx(2.0,0.06,0.8,MT.metalDark,1.8,0.93,-2.6);[[1.0,-2.9],[2.6,-2.9],[1.0,-2.3],[2.6,-2.3]].forEach(function(p){X.box.box(p[0],0.45,p[1],0.1,0.9,0.1,0,0,0,0x39403f);}
);X.box.box(1.8,0.3,-2.6,1.7,0.05,0.5,0,0,0,0x3f474d);bx(0.44,0.36,0.34,MT.paintG,2.3,1.28,-2.62);X.box.box(2.3,1.5,-2.62,0.12,0.06,0.12,0,0,0,0x2a2f33);bx(0.2,0.26,0.03,std({color:0x23282c,roughness:.7,metalness:.1}
),1.42,1.24,-2.36);bx(0.16,0.1,0.02,MT.glass,1.42,1.27,-2.34);U.weld={x:1.8,y:1.14,z:-2.6}
;fix(1.8,1.9,-2.4,0x9fd8ff,5,5);var sp=new THREE.Mesh(new THREE.PlaneGeometry(1.4,1.0),bas({map:T.glow,color:0xbfe6ff,transparent:true,opacity:.22,blending:THREE.AdditiveBlending,depthWrite:false,fog:false}
));sp.position.set(1.8,1.2,-2.6);sp.rotation.y=0.3;world.add(sp);U.beacons.push({mat:null,halo:sp,spd:9.0,ph:1.1,spark:true}
);}
function buildObstYard(){var i,j;[[-7.05,6.2,0,0x4a5a5e],[4.55,8.2,0,0x6a4a3a]].forEach(function(c,ci){var cx=c[0],cz=c[1],body=std({color:c[3],roughness:.74,metalness:.2}
);bx(1.86,0.5,4.36,body,cx,0.62,cz);bx(1.8,0.28,4.2,MT.metalDark,cx,0.3,cz);bx(1.6,0.36,2.0,body,cx,1.02,cz+0.18);bx(1.52,0.22,1.86,MT.glass,cx,0.98,cz+0.18);X.box.box(cx,0.88,cz-1.58,1.7,0.03,0.08,0,0,0,0x23282c);X.box.box(cx,0.88,cz+1.72,1.7,0.03,0.08,0,0,0,0x23282c);X.box.box(cx,0.56,cz-2.2,1.82,0.2,0.1,0,0,0,0x8a8f94);X.box.box(cx,0.56,cz+2.2,1.82,0.2,0.1,0,0,0,0x8a8f94);X.box.box(cx-0.6,0.74,cz-2.19,0.34,0.16,0.04,0,0,0,0xc8c2ae);X.box.box(cx+0.6,0.74,cz-2.19,0.34,0.16,0.04,0,0,0,0xc8c2ae);[[-0.9,-1.42],[0.9,-1.42],[-0.9,1.5],[0.9,1.5]].forEach(function(p,pi){if(ci===1&&pi===2)return;X.tire.box(cx+p[0],0.3,cz+p[1],0.86,0.86,0.86,0,0,MP/2,0x15181b);}
);if(ci===1){X.box.box(cx-0.9,0.14,cz+1.5,0.44,0.28,0.34,0,0,0,0x6a5a44);}
decal(T.oil,cx,0.72,cz,2.6,5.0,0xffffff,.6,false);if(ci===0){U.weldCar=c;}
}
);var cols4=[0x2f5a6a,0x6a4a2e,0x3d5a4a,0x5a4a3a];(MAP.obstacles||[]).filter(function(o){return o.kind==='container';}
).forEach(function(o,ci){var cx=(o.minX+o.maxX)/2,cz=(o.minZ+o.maxZ)/2,L=o.maxZ-o.minZ,H=o.h||2.6,Wd=o.maxX-o.minX;var c4=cols4[ci%cols4.length],ribc=ci%2?0x4a3420:0x22414c,dirD=cx<0?1:-1;var cm=std({map:rndTex(T.metal,2,MX(1.5,L/2.6)),color:c4,roughness:.7,metalness:.35}
);bx(Wd,H,L,cm,cx,H/2,cz);var nRib=MX(4,MO((L-0.5)/0.425));for(var ri=0;ri<=nRib;ri++){var rz=cz-L/2+0.24+ri*((L-0.48)/nRib);X.box.box(cx-Wd/2-0.02,H/2,rz,0.06,H-0.24,0.12,0,0,0,ribc);X.box.box(cx+Wd/2+0.02,H/2,rz,0.06,H-0.24,0.12,0,0,0,ribc);}
[[-0.94,-L/2+0.06],[0.94,-L/2+0.06],[-0.94,L/2-0.06],[0.94,L/2-0.06]].forEach(function(p){var px2=cx+p[0]*(Wd/2),pz2=cz+p[1];X.box.box(px2,0.1,pz2,0.24,0.2,0.24,0,0,0,0x2a3034);X.box.box(px2,H-0.1,pz2,0.24,0.2,0.24,0,0,0,0x2a3034);}
);var doorX=cx+dirD*(Wd/2+0.02);[[-L/2+0.16],[0],[L/2-0.16]].forEach(function(q){X.box.box(doorX,H/2,cz+q[0],0.05,H-0.3,0.05,0,0,0,0x2f3538);}
);X.box.box(doorX+dirD*0.04,H/2-0.1,cz-L/4,0.04,MN(1.0,H*0.38),0.05,0,0,0,0x9aa2a8);X.box.box(doorX+dirD*0.04,H/2-0.1,cz+L/4,0.04,MN(1.0,H*0.38),0.05,0,0,0,0x9aa2a8);X.box.box(cx,H+0.04,cz,Wd+0.1,0.08,L+0.1,0,0,0,0x3a4046);}
);[[-3.4,6.2,0x7a4a24],[-2.5,6.2,0x3a4a52]].forEach(function(p){var d=new THREE.Mesh(new THREE.CylinderGeometry(0.44,0.44,1.14,16),std({color:p[2],roughness:.72,metalness:.35}
));d.position.set(p[0],0.57,p[1]);world.add(d);[0.36,0.76,1.12].forEach(function(ry){var rg=new THREE.Mesh(new THREE.TorusGeometry(0.455,0.028,5,16),MT.metalDark);rg.rotation.x=MP/2;rg.position.set(p[0],ry,p[1]);world.add(rg);}
);X.cyl.box(p[0],1.16,p[1],0.05,0.05,0.05,0,0,0,0x2a2f33);}
);decal(T.oil,-2.9,0.022,6.4,2.4,1.8,0xffffff,.8,false);[[9.6,9.4,6],[10.8,9.4,5],[-10.6,12.0,6]].forEach(function(c){for(i=0;i<c[2];i++){X.tire.box(c[0]+(i%2?0.03:-0.02),0.14+i*0.175,c[1],1,1,1,i*0.7,0.05*(i%3-1),0,[0x1b1f23,0x22262a,0x191c20][i%3]);}
}
);[[-12.6,3.2,3.2],[2.9,3.2,3.0],[8.0,3.2,2.8]].forEach(function(c,ci){var len=c[2],cx=c[0],cz=c[1];var conc=std({color:0x8e8d86,roughness:.95,metalness:.03}
);bx(len,0.5,0.34,conc,cx,0.5,cz);bx(len,0.36,0.5,conc,cx,0.18,cz);bx(len,0.22,0.26,conc,cx,0.93,cz);for(j=0;j<3;j++){X.box.box(cx-len/2+0.42+j*(len-0.84)/2,0.72,cz,(len-0.84)/4,0.34,0.36,0,0,0,j%2?0xc9a22a:0x2a2f33);}
fix(cx,1.2,cz,0xffb057,3,5);}
);bx(2.6,0.72,4.6,std({color:0x4a5052,roughness:.8,metalness:.18}
),-5.7,0.68,5.3);bx(2.4,0.3,4.4,MT.metalDark,-5.7,0.32,5.3);bx(2.3,0.56,2.0,std({color:0x3d4446,roughness:.8,metalness:.18}
),-5.7,1.02,4.28);bx(2.16,0.3,1.7,MT.glass,-5.7,1.04,4.28);X.box.box(-7.02,1.04,6.3,0.08,0.5,2.4,0,0,0,0x53595c);X.box.box(-4.38,1.04,6.3,0.08,0.5,2.4,0,0,0,0x53595c);X.box.box(-5.7,1.04,7.52,2.56,0.5,0.08,0,0,0,0x53595c);[[-6.2,6.4,0.5,0.4,0x6a4a34],[-5.3,6.9,0.7,0.34,0x565e63],[-5.9,7.1,0.6,0.3,0x4e5a54]].forEach(function(s){X.box.box(s[0],0.94+s[3]/2,s[1],s[2],s[3],s[2]*0.8,0.3,0,0,s[4]);}
);[[-6.72,3.9],[-4.68,3.9],[-6.72,6.7],[-4.68,6.7]].forEach(function(p,pi){if(pi===1)return;X.tire.box(p[0],0.34,p[1],0.9,0.9,0.9,0,0,MP/2,0x15181b);}
);var zh=new THREE.Mesh(new THREE.BoxGeometry(0.06,0.62,1.0),std({color:0x3d4446,roughness:.8,metalness:.18}
));zh.position.set(-4.5,0.96,4.4);zh.rotation.y=0.42;world.add(zh);decal(T.oil,-5.7,0.026,5.4,3.6,3.0,0xffffff,.8,false);[[5.8,9.4,9.8,10.2],[-13.0,-9.4,10.4,10.8]].forEach(function(c){var x0=c[0],x1=c[1],z0=c[2],z1=c[3],cx=(x0+x1)/2,cz=(z0+z1)/2,len=x1-x0;var chain=new THREE.Mesh(new THREE.PlaneGeometry(len-0.12,1.16),MT.chain);chain.position.set(cx,0.74,cz);world.add(chain);X.box.box(cx,1.34,cz,len,0.06,0.06,0,0,0,0x6e767c);X.box.box(cx,0.14,cz,len,0.06,0.06,0,0,0,0x5a6268);for(var p=0;p<=MO(len/1.2);p++){var px=x0+0.06+p*((len-0.12)/MO(len/1.2));X.cyl.box(px,0.7,cz,0.045,1.4,0.045,0,0,0,0x7a8288);}
X.box.box(cx,1.48,cz,len,0.04,0.04,0,0,0.5,0x8a9094);X.box.box(cx,1.48,cz,len,0.04,0.04,0,0,-0.5,0x8a9094);}
);var gx=15.4,gz=11.2;bx(1.6,2.3,1.6,std({map:rndTex(T.rib,1,2),color:0x8d9aa0,roughness:.68,metalness:.3}
),gx,1.15,gz);bx(1.74,0.14,1.74,MT.metalDark,gx,2.4,gz);bx(1.7,0.24,1.7,std({color:0x3a4046,roughness:.8,metalness:.2}
),gx,2.56,gz);var wj=std({map:T.glass,color:0x9fbcd0,roughness:.16,metalness:.28,emissive:0x3a2a16,emissiveIntensity:.8}
);plane(1.0,0.86,wj,gx-0.81,1.5,gz,-MP/2);plane(0.7,0.86,wj,gx+0.32,1.5,gz+0.81,0);X.box.box(gx-0.83,1.02,gz,0.06,0.08,1.16,0,0,0,0x4a5158);X.box.box(gx-0.83,1.98,gz,0.06,0.08,1.16,0,0,0,0x4a5158);fix(gx-0.4,1.7,gz,0xffd9a0,6,6);bx(0.7,1.9,0.06,MT.paintG,gx+0.2,0.96,gz-0.81);X.box.box(gx+0.44,1.0,gz-0.85,0.06,0.05,0.08,0,0,0,0xb9c0c4);var glo=new THREE.Mesh(new THREE.PlaneGeometry(1.6,1.4),bas({map:T.glow,color:0xffc47a,transparent:true,opacity:.34,blending:THREE.AdditiveBlending,depthWrite:false,fog:false}
));glo.position.set(gx-0.86,1.5,gz);glo.rotation.y=-MP/2;world.add(glo);U.flick.push({mat:null,halo:glo,base:.34}
);var bar=new THREE.Mesh(new THREE.BoxGeometry(0.1,0.1,3.2),MT.hazard);bar.position.set(14.2,1.02,12.9);bar.rotation.y=-0.35;world.add(bar);X.box.box(14.7,0.6,13.9,0.28,1.2,0.28,0,0,0,0x39403f);bx(1.16,1.06,1.16,MT.wood,1.8,0.53,12.8);X.box.box(1.8,1.09,12.8,1.2,0.06,0.14,0,0,0,0x8a6f48);X.box.box(1.8,1.09,12.8,0.14,0.06,1.2,0,0,0,0x8a6f48);X.box.box(1.24,0.6,12.8,0.05,0.9,0.1,0,0,0,0x6f5a3a);X.box.box(2.36,0.6,12.8,0.05,0.9,0.1,0,0,0,0x6f5a3a);}
function buildExtras(){var i;function sign(tex,w,h,x,y,z,ry){var m=std({map:tex,roughness:.78,metalness:.06,emissive:0xffffff,emissiveMap:tex,emissiveIntensity:.1}
);return plane(w,h,m,x,y,z,ry||0);}
sign(T.signShop,4.6,1.0,-3.8,3.36,1.06,0);X.box.box(-3.8,3.36,1.04,4.72,1.1,0.05,0,0,0,0x1b2226);sign(T.signService,1.5,0.5,-10.1,3.18,1.06,0);sign(T.signStaff,1.5,0.5,4.5,3.18,1.06,0);sign(T.signSlip,0.9,0.62,1.2,2.0,1.06,0);sign(T.signClosed,1.5,0.72,12.5,1.5,16.54,MP);sign(T.signStaff,1.2,0.44,0.9,3.22,-13.02,0);X.cyl.box(-9.6,1.1,10.6,0.05,2.2,0.05,0,0,0,0x5a6268);X.cyl.box(-8.4,1.1,10.6,0.05,2.2,0.05,0,0,0,0x5a6268);sign(T.signGate,1.5,0.72,-9.0,2.0,10.57,MP);bx(1.62,0.84,0.04,MT.metalDark,-9.0,2.0,10.6);sign(T.signShop,2.4,0.6,8.44,2.4,-8.6,MP/2);[[-7.6,-6.0],[-0.8,-6.0],[4.4,-6.0],[-7.6,-1.6]].forEach(function(c,ci){X.box.box(c[0],1.9,c[1]+0.34,0.44,0.34,0.02,0,0,0,0xcfc7b0);X.box.box(c[0],1.9,c[1]+0.35,0.28,0.2,0.02,0,0,0,0x2a2f33);X.box.box(c[0],1.62,c[1]+0.34,0.44,0.14,0.02,0,0,0,ci%2?0x3a5a3a:0x2f4a6a);}
);for(i=0;i<3;i++){X.cyl.box(7.86,3.44,-6.0+i*0.14,0.04,9.0,0.04,0,0,0,0x9aa2a8);}
bx(0.18,0.7,0.5,std({color:0x4a545a,roughness:.7,metalness:.25}
),7.86,1.6,-5.2);X.box.box(7.82,1.72,-5.2,0.04,0.16,0.16,0,0,0,0xc9a22a);[[-13.76,-8.0],[-13.76,-8.5]].forEach(function(p,pi){var g=new THREE.Mesh(new THREE.CylinderGeometry(0.16,0.16,1.1,12),std({color:pi?0x4a6a54:0x6a3a2e,roughness:.5,metalness:.4}
));g.position.set(p[0],0.55,p[1]);world.add(g);X.cyl.box(p[0],1.16,p[1],0.05,0.12,0.05,0,0,0,0x9aa2a8);var cap=new THREE.Mesh(new THREE.TorusGeometry(0.17,0.02,5,12),MT.metalDark);cap.rotation.x=MP/2;cap.position.set(p[0],0.6,p[1]);world.add(cap);}
);for(i=0;i<4;i++){X.box.box(-3.8+i*0.9,0.032,12.0,0.34,0.01,0.1,0.6,0,0,0xcfc7b0);X.box.box(-3.8+i*0.9,0.032,12.0,0.34,0.01,0.1,-0.6,0,0,0xcfc7b0);}
decal(T.hazard,-3.8,0.031,2.2,4.0,0.3,0xffffff,.8,false);decal(T.hazard,-3.8,0.031,4.0,4.0,0.3,0xffffff,.8,false);var debris=[[-12.4,6.4,0.9,0x1b1f23],[7.2,11.4,0.8,0x1b1f23],[11.6,13.2,0.4,0x5e5648],[-15.2,12.8,0.36,0x6a5a44],[-15.6,5.2,0.4,0x4a5158],[13.0,1.2,0.5,0x5e5648],[-6.2,1.9,0.42,0x6a5a44],[10.4,6.4,0.46,0x4a5158],[16.2,14.6,0.5,0x1b1f23]];debris.forEach(function(d,di){if(di===0||di===1||di===8){X.tire.box(d[0],0.13,d[1],1,1,0.7,di*1.1,0,0.12,d[3]);}
else{X.box.box(d[0],0.06+(di%3)*0.04,d[1],d[2]*2.4,0.08,d[2]*1.2,di*0.7,0,0.06,d[3]);}
}
);X.cyl.box(-11.0,0.07,9.2,0.05,1.8,0.05,0.6,0,0.1,0x6a6f74);X.cyl.box(8.2,0.07,12.6,0.045,1.4,0.045,-0.4,0,0.08,0x7a5a3a);decal(T.oil,-12.4,2.1,1.01,2.4,1.8,0xffffff,.5,false);decal(T.oil,-7.4,1.6,1.01,2.0,1.6,0xffffff,.45,false);decal(T.oil,6.6,2.0,1.01,2.2,1.8,0xffffff,.5,false);var reel=new THREE.Mesh(new THREE.CylinderGeometry(0.42,0.42,0.32,14),MT.woodDark);reel.position.set(16.4,0.42,-13.6);reel.rotation.z=MP/2;world.add(reel);X.box.box(16.4,0.14,-13.6,0.4,0.28,0.7,0,0,0,0x2a2f33);for(i=0;i<10;i++)X.box.box(-1.0+i*0.1,0.032,-12.1,0.06,0.01,0.3,0,0,0,0x2a2f33);X.box.box(6.6,0.22,0.2,0.5,0.44,0.5,0.2,0,0,0x5a6068);X.box.box(6.2,0.2,0.4,0.6,0.4,0.5,-0.3,0,0,0x6a5a44);X.cyl.box(5.9,0.34,0.36,0.08,0.62,0.08,0,0,0,0x8a3526);X.box.box(-6.14,1.1,0.96,0.1,1.6,0.04,0,0,0,0xc9a22a);X.box.box(-1.46,1.1,0.96,0.1,1.6,0.04,0,0,0,0xc9a22a);var wlx=wallLamp(-12.6,3.0,1.06,0,0xffb057,.3);fix(-12.6,2.9,1.4,0xffb057,16,13);U.flick.push({mat:wlx.mat,halo:wlx.halo,base:.3}
);var wly=wallLamp(6.9,3.0,1.06,0,0xffb057,.3);fix(6.9,2.9,1.4,0xffb057,16,13);U.flick.push({mat:wly.mat,halo:wly.halo,base:.3}
);[[-14.42,-10.2,-MP/2],[-14.42,-1.4,-MP/2],[8.42,-10.2,MP/2],[8.42,-1.4,MP/2],[-7.0,-13.42,MP],[4.0,-13.42,MP]].forEach(function(w,wi){var ww=wallLamp(w[0],2.7,w[1],w[2],0xbfd4f0,.28);U.flick.push({mat:ww.mat,halo:ww.halo,base:.28}
);var ox=w[2]===MP?0:(w[2]>0?0.6:-0.6),oz=w[2]===MP?-0.6:0;fix(w[0]+ox,2.55,w[1]+oz,0xc8dcf5,9,11);}
);[[-6.2,16.2],[6.2,16.2]].forEach(function(pl){X.cyl.box(pl[0],2.2,pl[1],0.08,4.4,0.08,0,0,0,0x3a4248);X.cyl.box(pl[0],4.4,pl[1]-0.32,0.06,0.06,0.64,0,0,0,0x3a4248);var pm=std({color:0xf2f6ff,emissive:0xcfe0ff,emissiveIntensity:1.2,roughness:.4}
);var ph=new THREE.Mesh(new THREE.BoxGeometry(0.34,0.12,0.5),pm);ph.position.set(pl[0],4.32,pl[1]-0.62);world.add(ph);fix(pl[0],4.2,pl[1]-0.7,0xcfe0ff,44,26);var pg=new THREE.Mesh(new THREE.PlaneGeometry(13,11),bas({map:T.glow,color:0xbfd4f0,transparent:true,opacity:.11,blending:THREE.AdditiveBlending,depthWrite:false}
));pg.rotation.x=-MP/2;pg.position.set(pl[0]*0.45,0.045,pl[1]-4.0);world.add(pg);}
);}
function buildObstacleHits(){var O=(MAP.obstacles||[]),hitMat=bas({visible:false}
);hitMat.visible=false;for(var i=0;i<O.length;i++){var o=O[i],h=o.h===undefined?2.6:o.h;if(h<0.9)continue;var y0=o.y0||0,g,m;if(o.type==='circle'){g=new THREE.CylinderGeometry(o.r,o.r,h,12,1,false);m=new THREE.Mesh(g,hitMat);m.position.set(o.x,y0+h/2,o.z);}
else{g=new THREE.BoxGeometry(o.maxX-o.minX,h,o.maxZ-o.minZ);m=new THREE.Mesh(g,hitMat);m.position.set((o.minX+o.maxX)/2,y0+h/2,(o.minZ+o.maxZ)/2);}
m.userData.hitKind=o.kind;m.updateMatrixWorld(true);world.add(m);addHit(m);}
}
function buildAutoFx(){var N=260,pos=new Float32Array(N*3),i,col=new Float32Array(N*3),c;for(i=0;i<N;i++){if(i<N*0.45){pos[i*3]=rand(-14,8);pos[i*3+1]=rand(0.4,3.3);pos[i*3+2]=rand(-13,1);c=[0.72,0.78,0.86];}
else{pos[i*3]=rand(-17.4,17.4);pos[i*3+1]=rand(0.3,3.6);pos[i*3+2]=rand(1.2,16.4);c=[0.6,0.68,0.78];}
col[i*3]=c[0];col[i*3+1]=c[1];col[i*3+2]=c[2];}
var g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.BufferAttribute(pos,3));g.setAttribute('color',new THREE.BufferAttribute(col,3));var mat=new THREE.PointsMaterial({size:0.07,sizeAttenuation:true,vertexColors:true,transparent:true,opacity:0.42,depthWrite:false,blending:THREE.AdditiveBlending}
);var pts=new THREE.Points(g,mat);pts.frustumCulled=false;world.add(pts);U.dust=pts;if(SM_FX){SM_FX.dust=pts;SM_FX.fog=null;}
var swayMat=MT.chain;[[-11.0,-4.4],[-4.0,-10.4],[2.2,-1.2],[6.0,-8.0]].forEach(function(p,pi){var ch=new THREE.Mesh(new THREE.PlaneGeometry(0.16,1.1),swayMat);ch.position.set(p[0],2.72,p[1]);world.add(ch);var hook=new THREE.Mesh(new THREE.TorusGeometry(0.1,0.03,5,10),MT.metalDark);hook.position.set(p[0],2.14,p[1]);world.add(hook);if(SM_FX&&SM_FX.sway){SM_FX.sway.push({node:ch,spd:0.7+pi*0.13,ph:pi*1.4,amp:0.05+pi*0.012,base:0}
);SM_FX.sway.push({node:hook,spd:0.7+pi*0.13,ph:pi*1.4,amp:0.05+pi*0.012,base:0}
);}
U.beams.push({node:ch,hook:hook,ph:pi*1.4,amp:0.05+pi*0.012}
);}
);if(SM_FX&&SM_FX.flicker&&U.tubeRow)SM_FX.flicker.push(U.tubeRow);}
function fxReduced(){return document.body.classList.contains('reduced-effects');}
function frzFx(s){U.frozen=s;}
function tickAuto(dt){if(!dt||dt<0)dt=0.016;dt=MN(dt,0.06);U.t+=dt;var t=U.t,i,e,k,b;for(i=0;i<U.beacons.length;i++){b=U.beacons[i];k=0.5+0.5*MS(t*b.spd+b.ph);if(b.spark){if(b.halo)b.halo.material.opacity=0.1+0.28*MB(MS(t*8.3+b.ph));continue;}
if(b.mat)b.mat.emissiveIntensity=0.5+1.6*k*k;if(b.halo)b.halo.material.opacity=0.16+0.42*k;}
if(!fxReduced()&&!U.frozen){for(i=0;i<U.flick.length;i++){e=U.flick[i];k=0.86+0.14*MS(t*13.0+i*2.1)*MS(t*3.3+i);if(e.mat){if(!e.mat.userData.__eng)e.mat.emissiveIntensity=1.0*k;}
if(e.halo)e.halo.material.opacity=e.base*(0.7+0.5*k);}
}
if(!fxReduced()&&!U.frozen){for(i=0;i<U.beams.length;i++){b=U.beams[i];var a=MS(t*0.7+b.ph)*b.amp;b.node.rotation.z=a;if(b.hook)b.hook.position.x=b.node.position.x+MS(a)*0.58;}
}
for(i=0;i<U.puddles.length;i++){b=U.puddles[i];b.o.material.opacity=0.62+0.2*MS(t*0.6+b.ph);b.o.position.x+=MS(t*0.13+b.ph)*0.0006;}
}
function buildAutoRepairFx(ctx){buildAutoRepair(ctx);buildInsts();buildWalls();buildObstInt();buildObstYard();buildExtras();buildObstacleHits();buildAutoFx();X.box.flush();X.cyl.flush();X.tire.flush();bxFlush();if(U.tubeRow&&SM_FX){U.tubeRow.t=0.4;}
U.tick=tickAuto;var mo=null;if(typeof MutationObserver!=='undefined'){mo=new MutationObserver(function(){if(fxReduced()){frzFx(true);}
else{frzFx(false);}
}
);mo.observe(document.body,{attributes:true,attributeFilter:['class']}
);}
U.observer=mo;var origBuild=M["auto-repair"]&&M["auto-repair"].build;void origBuild;}
var MOD=(M["auto-repair"]=M["auto-repair"]||{}
);MOD.id="auto-repair";MOD.version=1;MOD.data=DATA;MOD.build=buildAutoRepairFx;}
)();
