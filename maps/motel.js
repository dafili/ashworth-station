(function(){"use strict";var M=(window.__MAP_MODULES__=window.__MAP_MODULES__||{}
);var THREE,MAP,world,fixtures,SM_FX,TAU,rand,cvs,mkTex,addNormal,addHit;var B,CX,CZ,W,D;var T={}
,MT={}
,X={}
;var U={t:0,tick:null,puddles:[],beams:[],flick:[],dust:null,frozen:null,tubeRow:null,neon:[],propRoots:[]}
;var DATA={"version":1,"id":"motel","name":"Ashworth Motel","env":{"background":"#0a0f16","fog":{"color":"#0c131b","density":0.018}
,"ambient":{"color":"#333e4a","intensity":0.68}
,"hemi":{"sky":"#56687a","ground":"#15191d","intensity":0.58}
}
,"play":{"playerBounds":{"minX":-18,"maxX":18,"minZ":-17,"maxZ":17}
,"enemyBounds":{"minX":-18,"maxX":18,"minZ":-17,"maxZ":17}
,"playerSpawn":{"x":0,"y":0,"z":14.4}
,"floor":{"bands":[{"to":1000000000.0,"y":0}
]}
,"spawnZones":[{"name":"north-wall-w","rect":{"minX":-11.5,"maxX":-9.5,"minZ":-13.0,"maxZ":-12.25}
,"weight":1}
,{"name":"north-wall-m","rect":{"minX":-7.9,"maxX":-6.0,"minZ":-15.35,"maxZ":-14.65}
,"weight":1}
,{"name":"east-gate","rect":{"minX":16.4,"maxX":17.25,"minZ":5.7,"maxZ":7.3}
,"weight":2}
,{"name":"east-lot","rect":{"minX":15.75,"maxX":17.25,"minZ":-5.4,"maxZ":-3.9}
,"weight":2}
,{"name":"west-lot","rect":{"minX":-17.5,"maxX":-12.5,"minZ":-1.5,"maxZ":1.0}
,"weight":2}
],"obstacles":[{"type":"box","kind":"perimeter-fence","minX":-18,"maxX":-7.0,"minZ":16.6,"maxZ":17.0,"y0":0,"h":2.6}
,{"type":"box","kind":"perimeter-fence","minX":7.0,"maxX":18,"minZ":16.6,"maxZ":17.0,"y0":0,"h":2.6}
,{"type":"box","kind":"perimeter-fence","minX":-18,"maxX":-17.6,"minZ":-5.6,"maxZ":16.6,"y0":0,"h":2.6}
,{"type":"box","kind":"perimeter-fence","minX":-18,"maxX":-17.6,"minZ":-17.0,"maxZ":-7.0,"y0":0,"h":2.6}
,{"type":"box","kind":"perimeter-fence","minX":17.6,"maxX":18,"minZ":-17,"maxZ":7.6,"y0":0,"h":2.6}
,{"type":"box","kind":"perimeter-fence","minX":17.6,"maxX":18,"minZ":9.4,"maxZ":16.6,"y0":0,"h":2.6}
,{"type":"box","kind":"perimeter-fence","minX":-18,"maxX":-4.6,"minZ":-17,"maxZ":-16.6,"y0":0,"h":2.6}
,{"type":"box","kind":"perimeter-fence","minX":4.6,"maxX":18,"minZ":-17,"maxZ":-16.6,"y0":0,"h":2.6}
,{"type":"box","kind":"motel-wall","minX":-16.2,"maxX":-8.6,"minZ":-15.0,"maxZ":-14.6,"y0":0,"h":3.0}
,{"type":"box","kind":"motel-wall","minX":-6.2,"maxX":16.0,"minZ":-15.0,"maxZ":-14.6,"y0":0,"h":3.0}
,{"type":"box","kind":"motel-wall","minX":-9.5,"maxX":-5.6,"minZ":-12.2,"maxZ":-11.8,"y0":0,"h":3.0}
,{"type":"box","kind":"motel-wall","minX":-4.6,"maxX":3.2,"minZ":-12.2,"maxZ":-11.8,"y0":0,"h":3.0}
,{"type":"box","kind":"motel-wall","minX":5.0,"maxX":9.6,"minZ":-12.2,"maxZ":-11.8,"y0":0,"h":3.0}
,{"type":"box","kind":"room-wall","minX":-9.4,"maxX":-9.0,"minZ":-14.6,"maxZ":-11.8,"y0":0,"h":3.0}
,{"type":"box","kind":"room-wall","minX":-4.4,"maxX":-4.0,"minZ":-14.6,"maxZ":-11.8,"y0":0,"h":3.0}
,{"type":"box","kind":"room-wall","minX":3.2,"maxX":3.6,"minZ":-14.6,"maxZ":-11.8,"y0":0,"h":3.0}
,{"type":"box","kind":"room-wall","minX":9.6,"maxX":10.0,"minZ":-14.56,"maxZ":-14.2,"y0":0,"h":3.0}
,{"type":"box","kind":"motel-wall","minX":12.8,"maxX":13.2,"minZ":-5.0,"maxZ":-1.0,"y0":0,"h":3.0}
,{"type":"box","kind":"motel-wall","minX":12.8,"maxX":13.2,"minZ":2.6,"maxZ":5.6,"y0":0,"h":3.0}
,{"type":"box","kind":"motel-wall","minX":12.8,"maxX":13.2,"minZ":7.6,"maxZ":9.4,"y0":0,"h":3.0}
,{"type":"box","kind":"motel-wall","minX":15.6,"maxX":16.0,"minZ":-11.8,"maxZ":5.2,"y0":0,"h":3.0}
,{"type":"box","kind":"room-wall","minX":13.2,"maxX":15.6,"minZ":-5.0,"maxZ":-4.6,"y0":0,"h":3.0}
,{"type":"box","kind":"office-wall","minX":-5.2,"maxX":-4.8,"minZ":-6.0,"maxZ":2.6,"y0":0,"h":2.8}
,{"type":"box","kind":"office-wall","minX":-5.2,"maxX":-2.0,"minZ":-6.0,"maxZ":-5.6,"y0":0,"h":2.8}
,{"type":"box","kind":"office-wall","minX":0.5,"maxX":4.4,"minZ":-6.0,"maxZ":-5.6,"y0":0,"h":2.8}
,{"type":"box","kind":"office-wall","minX":4.0,"maxX":4.4,"minZ":-5.6,"maxZ":-4.4,"y0":0,"h":2.8}
,{"type":"box","kind":"office-wall","minX":4.0,"maxX":4.4,"minZ":-3.2,"maxZ":0.0,"y0":0,"h":2.8}
,{"type":"box","kind":"office-wall","minX":4.0,"maxX":4.4,"minZ":1.9,"maxZ":3.6,"y0":0,"h":2.8}
,{"type":"box","kind":"mattress-pile","minX":-1.6,"maxX":1.4,"minZ":-1.8,"maxZ":1.2,"y0":0,"h":1.1}
,{"type":"box","kind":"vending-machine","minX":-1.2,"maxX":-0.2,"minZ":3.6,"maxZ":4.8,"y0":0,"h":1.2}
,{"type":"box","kind":"ice-machine","minX":3.4,"maxX":4.8,"minZ":-4.2,"maxZ":-3.0,"y0":0,"h":1.35}
,{"type":"box","kind":"dumpster","minX":13.6,"maxX":13.8,"minZ":6.6,"maxZ":7.6,"y0":0,"h":1.3}
,{"type":"box","kind":"bed","minX":-11.5,"maxX":-8.9,"minZ":-14.4,"maxZ":-13.5,"y0":0,"h":1.0}
,{"type":"box","kind":"nightstand","minX":-5.2,"maxX":-4.4,"minZ":-14.2,"maxZ":-13.4,"y0":0,"h":1.2}
,{"type":"box","kind":"bed","minX":-3.2,"maxX":-0.4,"minZ":-14.4,"maxZ":-12.4,"y0":0,"h":1.0}
,{"type":"box","kind":"bed","minX":-0.4,"maxX":3.2,"minZ":-14.4,"maxZ":-12.4,"y0":0,"h":1.0}
,{"type":"box","kind":"bed","minX":5.2,"maxX":8.4,"minZ":-14.4,"maxZ":-12.4,"y0":0,"h":1.0}
,{"type":"box","kind":"vending-machine","minX":7.8,"maxX":8.6,"minZ":-4.2,"maxZ":-3.0,"y0":0,"h":1.2}
,{"type":"box","kind":"bed","minX":10.4,"maxX":12.0,"minZ":-10.8,"maxZ":-10.3,"y0":0,"h":1.0}
,{"type":"box","kind":"bed","minX":13.6,"maxX":15.4,"minZ":-3.6,"maxZ":-1.0,"y0":0,"h":1.0}
,{"type":"box","kind":"ac-unit","minX":14.6,"maxX":15.4,"minZ":-11.6,"maxZ":-10.8,"y0":0,"h":1.0}
,{"type":"box","kind":"ac-unit","minX":-8.6,"maxX":-7.8,"minZ":11.6,"maxZ":12.4,"y0":0,"h":1.0}
,{"type":"box","kind":"car-wreck","minX":-12.4,"maxX":-10.6,"minZ":10.4,"maxZ":11.6,"y0":0,"h":1.25}
,{"type":"box","kind":"picnic-table","minX":-12.25,"maxX":-10.2,"minZ":12.0,"maxZ":13.4,"y0":0,"h":0.95}
,{"type":"box","kind":"barrier","minX":-14.0,"maxX":-12.5,"minZ":-2.0,"maxZ":4.0,"y0":0,"h":1.6}
,{"type":"box","kind":"barrier","minX":-15.8,"maxX":-13.6,"minZ":10.9,"maxZ":11.4,"y0":0,"h":1.0}
,{"type":"circle","kind":"barrel","x":-16.4,"z":15.8,"r":0.42,"y0":0,"h":1.1}
,{"type":"circle","kind":"barrel","x":4.6,"z":6.8,"r":0.42,"y0":0,"h":1.08}
,{"type":"box","kind":"pallet","minX":-15.4,"maxX":-13.8,"minZ":3.0,"maxZ":4.4,"y0":0,"h":0.55}
,{"type":"box","kind":"tire-stack","minX":16.2,"maxX":17.0,"minZ":11.4,"maxZ":12.0,"y0":0,"h":0.5}
]}
}
;function grain(c,amt){var x=c.getContext('2d'),id=x.getImageData(0,0,c.width,c.height),d=id.data,i,n;for(i=0;i<d.length;i+=4){n=(Math.random()-0.5)*amt;d[i]+=n;d[i+1]+=n;d[i+2]+=n;}
x.putImageData(id,0,0);}
function blob(x,cx,cy,r,col,a,seed){x.save();x.globalAlpha=a;x.fillStyle=col;x.beginPath();var n=9,i,ang,rr,s=(seed||1)*1.37;for(i=0;i<=n;i++){ang=i/n*6.2832;rr=r*(0.62+0.5*Math.abs(Math.sin(ang*2.3+s)));if(i===0)x.moveTo(cx+Math.cos(ang)*rr,cy+Math.sin(ang)*rr*0.8);else x.lineTo(cx+Math.cos(ang)*rr,cy+Math.sin(ang)*rr*0.8);}
x.closePath();x.fill();x.restore();}
function drip(x,px,y0,len,w,col,a){var g=x.createLinearGradient(0,y0,0,y0+len);g.addColorStop(0,'rgba('+col+','+a+')');g.addColorStop(1,'rgba('+col+',0)');x.fillStyle=g;x.fillRect(px,y0,w,len);}
function crack(x,px,py,len,col,lw){x.save();x.strokeStyle=col;x.lineWidth=lw;x.beginPath();x.moveTo(px,py);var cx=px,cy=py,i;for(i=0;i<6;i++){cx+=rand(-len*0.25,len*0.25);cy+=len/6;x.lineTo(cx,cy);}
x.stroke();x.restore();}
function specks(x,w,h,n,lo,hi,a){var i,v;for(i=0;i<n;i++){v=Math.floor(rand(lo,hi));x.fillStyle='rgba('+v+','+v+','+(v+4)+','+a+')';x.fillRect(rand(0,w),rand(0,h),rand(1,3),rand(1,3));}
}
function rndTex(base,rx,ry){var t=base.clone();t.repeat.set(rx,ry);t.needsUpdate=true;return t;}
function std(o){return new THREE.MeshStandardMaterial(o);}
function bas(o){return new THREE.MeshBasicMaterial(o);}
function nrm(m,s){return addNormal(m,s===undefined?0.3:s);}
function texSiding(){var w=512,h=512,c=cvs(w,h),x=c.getContext('2d'),i;x.fillStyle='#2f4a45';x.fillRect(0,0,w,h);for(i=0;i<9;i++)x.fillStyle=(i%2?'#36524c':'#2b4540'),x.fillRect(0,i*57,w,55);for(i=0;i<10;i++){x.fillStyle='rgba(12,18,17,0.6)';x.fillRect(0,i*57-2,w,3);x.fillStyle='rgba(120,150,140,0.12)';x.fillRect(0,i*57+2,w,2);}
for(i=0;i<80;i++)blob(x,rand(0,w),rand(0,h),rand(8,50),Math.random()<0.5?'#213531':'#3d5a52',rand(0.06,0.2),i);for(i=0;i<14;i++)drip(x,rand(0,w),rand(0,h*0.4),rand(40,160),rand(4,14),'18,24,20',rand(0.15,0.4));for(i=0;i<16;i++)crack(x,rand(0,w),rand(0,h),rand(20,70),'rgba(14,20,18,0.5)',rand(0.8,1.6));grain(c,14);return c;}
function texWallpaper(){var w=512,h=512,c=cvs(w,h),x=c.getContext('2d'),i;x.fillStyle='#8a7e66';x.fillRect(0,0,w,h);for(i=0;i<42;i++){var yy=i*12+6;x.fillStyle=i%2?'rgba(120,110,88,0.35)':'rgba(150,138,110,0.22)';x.fillRect(0,yy,w,3);}
for(i=0;i<40;i++)blob(x,rand(0,w),rand(0,h),rand(14,70),Math.random()<0.5?'#6f6450':'#9c8f74',rand(0.07,0.2),i);for(i=0;i<8;i++)drip(x,rand(0,w),rand(0,h*0.3),rand(50,180),rand(5,16),'70,58,38',rand(0.12,0.3));x.fillStyle='#4a3f30';x.fillRect(0,340,w,18);x.fillStyle='rgba(200,180,140,0.25)';x.fillRect(0,338,w,3);grain(c,12);return c;}
function texAsphalt(){var w=512,h=512,c=cvs(w,h),x=c.getContext('2d'),i;x.fillStyle='#3c4145';x.fillRect(0,0,w,h);for(i=0;i<80;i++)blob(x,rand(0,w),rand(0,h),rand(20,90),Math.random()<0.5?'#484d51':'#31363a',rand(0.07,0.18),i);for(i=0;i<8;i++){var px=rand(30,w-150),py=rand(30,h-120);x.save();x.globalAlpha=0.3;x.fillStyle=Math.random()<0.5?'#2a2e32':'#53585c';x.fillRect(px,py,rand(60,150),rand(40,100));x.restore();}
for(i=0;i<14;i++)crack(x,rand(0,w),rand(0,h),rand(40,160),'rgba(18,20,22,0.55)',rand(1,2.2));for(i=0;i<10;i++)blob(x,rand(0,w),rand(0,h),rand(14,48),'#1b1d1f',rand(0.12,0.28),i+40);specks(x,w,h,3200,60,150,0.32);grain(c,16);return c;}
function texWalk(){var w=512,h=512,c=cvs(w,h),x=c.getContext('2d'),i;x.fillStyle='#5a5d5e';x.fillRect(0,0,w,h);for(i=0;i<60;i++)blob(x,rand(0,w),rand(0,h),rand(16,70),Math.random()<0.5?'#64686a':'#4b4e50',rand(0.06,0.16),i);x.strokeStyle='rgba(32,36,38,0.5)';x.lineWidth=3;x.beginPath();x.moveTo(0,256);x.lineTo(w,256);x.moveTo(256,0);x.lineTo(256,h);x.stroke();for(i=0;i<8;i++)crack(x,rand(0,w),rand(0,h),rand(30,120),'rgba(26,28,30,0.5)',rand(1,2));for(i=0;i<8;i++)blob(x,rand(0,w),rand(0,h),rand(14,44),'#232527',rand(0.1,0.24),i+20);specks(x,w,h,2000,70,160,0.3);grain(c,14);return c;}
function texRoof(){var w=256,h=256,c=cvs(w,h),x=c.getContext('2d'),i;x.fillStyle='#33373b';x.fillRect(0,0,w,h);for(i=0;i<30;i++)blob(x,rand(0,w),rand(0,h),rand(12,50),Math.random()<0.5?'#3b4044':'#2a2e32',rand(0.1,0.24),i);specks(x,w,h,1200,40,110,0.35);grain(c,18);return c;}
function texMetal(){var w=256,h=256,c=cvs(w,h),x=c.getContext('2d'),i;x.fillStyle='#7a8389';x.fillRect(0,0,w,h);for(i=0;i<60;i++){x.fillStyle='rgba('+(Math.random()<0.5?'60,66,70':'150,158,164')+',0.16)';x.fillRect(0,rand(0,h),w,rand(1,3));}
for(i=0;i<14;i++)blob(x,rand(0,w),rand(0,h),rand(8,30),'#5b3d2a',rand(0.1,0.3),i);grain(c,12);return c;}
function texGlass(){var w=256,h=256,c=cvs(w,h),x=c.getContext('2d'),i;var g=x.createLinearGradient(0,0,0,h);g.addColorStop(0,'#2a3d4c');g.addColorStop(0.5,'#17242e');g.addColorStop(1,'#0d151b');x.fillStyle=g;x.fillRect(0,0,w,h);for(i=0;i<6;i++){x.save();x.globalAlpha=rand(0.05,0.14);x.fillStyle='#cfe4f2';x.translate(rand(0,w),0);x.rotate(-0.5);x.fillRect(0,-60,rand(10,34),h*2);x.restore();}
for(i=0;i<10;i++)drip(x,rand(0,w),rand(0,60),rand(40,140),rand(2,7),'10,16,18',rand(0.2,0.45));return c;}
function texWood(){var w=256,h=256,c=cvs(w,h),x=c.getContext('2d'),i;x.fillStyle='#6a5238';x.fillRect(0,0,w,h);for(i=0;i<6;i++){x.fillStyle=i%2?'#73593d':'#5f4932';x.fillRect(i*43,0,41,h);}
for(i=0;i<90;i++){x.strokeStyle='rgba('+(Math.random()<0.5?'40,28,16':'130,104,70')+',0.25)';x.lineWidth=rand(0.6,1.6);x.beginPath();var gx=rand(0,w);x.moveTo(gx,0);x.bezierCurveTo(gx+rand(-6,6),h*0.3,gx+rand(-6,6),h*0.6,gx+rand(-4,4),h);x.stroke();}
for(i=0;i<8;i++)blob(x,rand(0,w),rand(0,h),rand(8,30),'#2e2214',rand(0.12,0.3),i);grain(c,12);return c;}
function texFence(){var w=256,h=256,c=cvs(w,h),x=c.getContext('2d'),i;x.fillStyle='#20272c';x.fillRect(0,0,w,h);x.strokeStyle='#5c6a72';x.lineWidth=2;for(i=0;i<=8;i++){x.beginPath();x.moveTo(i*32,0);x.lineTo(i*32,h);x.stroke();}
for(i=0;i<=16;i++){x.beginPath();x.moveTo(0,i*16);x.lineTo(w,i*16);x.stroke();}
for(i=0;i<20;i++)blob(x,rand(0,w),rand(0,h),rand(6,28),'#4a3a2c',rand(0.1,0.3),i);return c;}
function texRadial(stops){var c=cvs(128,128),x=c.getContext('2d'),gr=x.createRadialGradient(64,64,2,64,64,62),i;for(i=0;i<stops.length;i++)gr.addColorStop(stops[i][0],stops[i][1]);x.fillStyle=gr;x.fillRect(0,0,128,128);return c;}
function texSign(lines,opt){opt=opt||{}
;var w=opt.w||512,h=opt.h||256,c=cvs(w,h),x=c.getContext('2d'),i;x.fillStyle=opt.bg||'#1c2328';x.fillRect(0,0,w,h);if(opt.border!==false){x.strokeStyle=opt.bc||'#d8a12c';x.lineWidth=Math.max(4,h*0.035);x.strokeRect(h*0.045,h*0.045,w-h*0.09,h-h*0.09);}
var n=lines.length,lh=h/(n+0.9);for(i=0;i<n;i++){var fs=Math.floor(lh*(i===0?(opt.big===false?0.62:0.82):0.5));var f='bold '+fs+'px "Microsoft YaHei","PingFang SC","Noto Sans CJK SC",sans-serif';x.font=f;while(x.measureText(lines[i]).width>w*0.86&&fs>8){fs-=2;x.font='bold '+fs+'px "Microsoft YaHei","PingFang SC","Noto Sans CJK SC",sans-serif';}
x.fillStyle=i===0?(opt.fg||'#f2e6c8'):(opt.fg2||'#c9a24a');x.textAlign='center';x.textBaseline='middle';x.fillText(lines[i],w/2,lh*(i+0.55));}
for(i=0;i<22;i++)blob(x,rand(0,w),rand(0,h),rand(10,50),'#3c443c',rand(0.05,0.18),i);for(i=0;i<10;i++)drip(x,rand(0,w),rand(0,h*0.3),rand(30,120),rand(3,12),'90,62,36',rand(0.08,0.22));grain(c,10);return c;}
function texNeon(text,col,glow){var w=512,h=192,c=cvs(w,h),x=c.getContext('2d'),i;x.clearRect(0,0,w,h);x.font='bold 110px "Microsoft YaHei","PingFang SC","Noto Sans CJK SC",sans-serif';x.textAlign='center';x.textBaseline='middle';x.shadowColor=col;x.shadowBlur=28;x.fillStyle=col;x.fillText(text,w/2,h/2+4);x.shadowBlur=12;x.fillStyle=glow||'#fff4e0';x.fillText(text,w/2,h/2+4);x.shadowBlur=0;for(i=0;i<6;i++){x.globalAlpha=rand(0.15,0.35);x.fillStyle='#000';x.fillRect(rand(0,w),rand(0,h),rand(20,70),rand(4,14));}
x.globalAlpha=1;return c;}
function texPlate(num,col){var w=128,h=96,c=cvs(w,h),x=c.getContext('2d');x.fillStyle='#161b1f';x.fillRect(0,0,w,h);x.strokeStyle=col||'#c9a24a';x.lineWidth=4;x.strokeRect(5,5,w-10,h-10);x.fillStyle=col||'#e8d6a8';x.font='bold 56px sans-serif';x.textAlign='center';x.textBaseline='middle';x.fillText(String(num),w/2,h/2+4);grain(c,10);return c;}
function texDoor(opt){opt=opt||{}
;var w=128,h=256,c=cvs(w,h),x=c.getContext('2d'),i;x.fillStyle=opt.col||'#4a3b2c';x.fillRect(0,0,w,h);for(i=0;i<16;i++){x.fillStyle='rgba(20,14,8,0.25)';x.fillRect(12,i*16,w-24,2);}
x.fillStyle='#1a2630';x.fillRect(30,30,w-60,70);x.strokeStyle='#8f7a52';x.lineWidth=4;x.strokeRect(30,30,w-60,70);x.fillStyle='#c9a24a';x.fillRect(w-24,132,8,26);x.strokeStyle='rgba(20,14,8,0.6)';x.lineWidth=3;x.strokeRect(16,118,w-32,110);for(i=0;i<8;i++)blob(x,rand(0,w),rand(0,h),rand(6,24),'#2a2018',rand(0.12,0.3),i);grain(c,12);return c;}
function texFabric(base,alt){var w=256,h=256,c=cvs(w,h),x=c.getContext('2d'),i;x.fillStyle=base;x.fillRect(0,0,w,h);for(i=0;i<40;i++)blob(x,rand(0,w),rand(0,h),rand(10,50),alt,rand(0.08,0.22),i);for(i=0;i<40;i++){x.fillStyle='rgba(0,0,0,0.12)';x.fillRect(0,i*6,w,1);}
for(i=0;i<8;i++)blob(x,rand(0,w),rand(0,h),rand(10,40),'#4a3a2a',rand(0.1,0.3),i+50);grain(c,14);return c;}
var _q,_p,_e;function mBox(x,y,z,sx,sy,sz,ry,rx,rz){_p.set(x,y,z);_q.setFromEuler(_e.set(rx||0,ry||0,rz||0,'XYZ'));return new THREE.Matrix4().compose(_p,_q,new THREE.Vector3(sx,sy,sz));}
function makeInst(geo,mat){return{geo:geo,mat:mat,list:[],cols:[],add:function(m,color){if(!m)return;this.list.push(m);this.cols.push(color===undefined?0xffffff:color);}
,box:function(x,y,z,sx,sy,sz,ry,rx,rz,color){this.add(mBox(x,y,z,sx,sy,sz,ry,rx,rz),color);}
,flush:function(){if(!this.list.length)return null;var im=new THREE.InstancedMesh(this.geo,this.mat,this.list.length),i;for(i=0;i<this.list.length;i++){im.setMatrixAt(i,this.list[i]);im.setColorAt(i,new THREE.Color(this.cols[i]));}
im.instanceMatrix.needsUpdate=true;if(im.instanceColor)im.instanceColor.needsUpdate=true;im.frustumCulled=false;world.add(im);return im;}
}
;}
function buildInsts(){_q=new THREE.Quaternion();_p=new THREE.Vector3();_e=new THREE.Euler();X.box=makeInst(new THREE.BoxGeometry(1,1,1),nrm(std({color:0xffffff,roughness:.82,metalness:.1}
),.22));X.cyl=makeInst(new THREE.CylinderGeometry(1,1,1,12,1),nrm(std({color:0xffffff,roughness:.66,metalness:.3}
),.22));}
function plane(w,h,mat,x,y,z,ry,rx){var m=new THREE.Mesh(new THREE.PlaneGeometry(w,h),mat);m.position.set(x,y,z);if(ry)m.rotation.y=ry;if(rx)m.rotation.x=rx;world.add(m);return m;}
function decal(tex,x,y,z,w,d,color,op){var mat=bas({map:tex,color:color===undefined?0xffffff:color,transparent:true,opacity:op===undefined?1:op,depthWrite:false}
);var p=new THREE.Mesh(new THREE.PlaneGeometry(w,d),mat);p.rotation.x=-Math.PI/2;p.position.set(x,y,z);world.add(p);return p;}
function fix(x,y,z,c,i,d){fixtures.push({p:new THREE.Vector3(x,y,z),c:c,i:i,d:d}
);}
function buildMats(){MT.siding=nrm(std({map:rndTex(T.siding,2.6,1.3),color:0xbfc9c4,roughness:.92,metalness:.02}
),.4);MT.wallpaper=nrm(std({map:rndTex(T.wallpaper,2,1.2),color:0xbdb29c,roughness:.94,metalness:.02}
),.3);MT.asphalt=nrm(std({map:rndTex(T.asphalt,9,8),color:0xa8aeb2,roughness:.78,metalness:.04}
),.5);MT.walk=nrm(std({map:rndTex(T.walk,5,2),color:0xa2a6a8,roughness:.84,metalness:.03}
),.45);MT.roof=nrm(std({map:rndTex(T.roof,4,3),color:0x8a9096,roughness:.86,metalness:.12}
),.35);MT.metal=nrm(std({map:rndTex(T.metal,1,1),color:0xb6bdc2,roughness:.5,metalness:.5}
),.25);MT.metalDark=std({color:0x2a3138,roughness:.58,metalness:.45}
);MT.steel=std({color:0x5a636a,roughness:.52,metalness:.5}
);MT.rust=std({color:0x6b4a34,roughness:.9,metalness:.2}
);MT.glass=std({map:T.glass,color:0x9fbcd0,roughness:.14,metalness:.3,emissive:0x1c3242,emissiveIntensity:.6}
);MT.glassLit=std({map:T.glass,color:0xd6c49a,roughness:.3,metalness:.1,emissive:0xd8b46a,emissiveIntensity:.9}
);MT.wood=nrm(std({map:rndTex(T.wood,1,1),color:0xb99b74,roughness:.9,metalness:.02}
),.45);MT.woodDark=std({color:0x4f3d2a,roughness:.92,metalness:.02}
);MT.fence=std({map:T.fence,color:0x9aa6ac,roughness:.82,metalness:.3,side:THREE.DoubleSide}
);MT.plaster=nrm(std({map:rndTex(T.walk,2,1.2),color:0xa9a8a0,roughness:.95,metalness:.02}
),.35);MT.blue=std({color:0x35506a,roughness:.82,metalness:.06}
);MT.cream=std({color:0xc8bfa6,roughness:.86,metalness:.04}
);MT.red=std({color:0x86342a,roughness:.82,metalness:.06}
);MT.rubber=std({color:0x15191d,roughness:.96,metalness:0}
);MT.paintW=std({color:0xc8cdd2,roughness:.84,metalness:.04}
);MT.paintY=std({color:0xc59a2e,roughness:.84,metalness:.04}
);MT.concrete=nrm(std({map:rndTex(T.walk,1.4,1),color:0x8e9192,roughness:.94,metalness:.02}
),.4);MT.puddle=std({map:T.puddle,color:0x9fc7e2,roughness:.05,metalness:.5,transparent:true,opacity:.78,depthWrite:false}
);MT.oil=bas({map:T.oil,transparent:true,opacity:.82,depthWrite:false}
);MT.glow=bas({map:T.glow,color:0xffd9a0,transparent:true,opacity:.5,blending:THREE.AdditiveBlending,depthWrite:false,fog:false}
);MT.dark=bas({color:0x05070a}
);}
function wallBox(o,outerMat,innerMat,outerFace){var w=o.maxX-o.minX,d=o.maxZ-o.minZ,cx=(o.minX+o.maxX)/2,cz=(o.minZ+o.maxZ)/2,h=o.h;var mats=[outerMat,outerMat,outerMat,outerMat,outerMat,outerMat];if(innerMat){if(outerFace==='s')mats[5]=innerMat;else if(outerFace==='n')mats[4]=innerMat;else if(outerFace==='w')mats[0]=innerMat;else if(outerFace==='e')mats[1]=innerMat;}
var m=new THREE.Mesh(new THREE.BoxGeometry(w,h,d),mats);m.position.set(cx,h/2,cz);world.add(m);return m;}
var FENCE_RUNS=[];var ROOM_PLATES=[];var U_props=[];function buildGround(){var g=new THREE.Mesh(new THREE.PlaneGeometry(W+8,D+8),MT.asphalt);g.rotation.x=-Math.PI/2;g.position.set(CX,0,CZ);world.add(g);function slab(x0,x1,z0,z1,mat){var m=new THREE.Mesh(new THREE.PlaneGeometry(x1-x0,z1-z0),mat);m.rotation.x=-Math.PI/2;m.position.set((x0+x1)/2,0.02,(z0+z1)/2);world.add(m);return m;}
slab(-16.2,12.8,-14.6,-11.8,MT.walk);slab(12.8,16.0,-11.8,9.4,MT.walk);slab(-5.2,4.4,-6.0,3.6,MT.walk);slab(-5.2,4.4,3.6,4.6,MT.concrete);slab(-16.4,16.2,-15.2,-14.6,MT.concrete);slab(16.0,16.6,-11.8,5.2,MT.concrete);slab(12.6,13.2,-1.2,0.6,MT.concrete);slab(-18,18,16.4,16.6,MT.concrete);}
function buildLotMarks(){var i;for(i=0;i<4;i++){var lx=-7.0+i*3.6;if(lx>-1.0&&lx<1.2)continue;X.box.box(lx,0.012,13.4,0.1,0.012,4.6,0,0,0,0x9aa0a4);}
X.box.box(-4.4,0.012,11.2,5.2,0.012,0.1,0,0,0,0x9aa0a4);X.box.box(6.2,0.012,11.2,5.6,0.012,0.1,0,0,0,0x9aa0a4);X.box.box(9.0,0.06,11.4,0.16,0.12,3.2,0,0,0,0x8a8f92);[5.4,14.4,6.2,14.4].forEach(function(p,k){if(k===0)X.cyl.box(p[0],0.012,p[1],0.42,0.02,0.42,0,0,0,0x3a4044);}
);[[-8.2,10.2,3.2,2.0,.8],[1.2,12.6,2.6,1.6,.7],[6.2,12.4,2.8,1.8,.75],[-14.2,6.6,2.4,1.6,.7],[10.4,8.0,2.2,1.4,.7],[-6.6,-9.0,3.0,2.2,.7],[16.8,2.0,1.4,3.0,.6],[-10.0,-0.6,2.6,1.8,.65]].forEach(function(p,k){var m=decal(T.puddle,p[0],0.026,p[1],p[2],p[3],0x9fc7e2,p[4]);m.material=MT.puddle;U.puddles.push({o:m,ph:k*1.7}
);}
);[[-1.6,10.6,2.4,1.8,.8],[2.4,13.8,1.8,1.4,.7],[-10.6,11.0,2.2,1.6,.6],[8.0,10.2,1.8,1.4,.65]].forEach(function(p){decal(T.oil,p[0],0.022,p[1],p[2],p[3],0xffffff,p[4]);}
);}
function buildFences(){var i,o;for(i=0;i<MAP.obstacles.length;i++){o=MAP.obstacles[i];if(o.kind!=='perimeter-fence')continue;var w=o.maxX-o.minX,d=o.maxZ-o.minZ,cx=(o.minX+o.maxX)/2,cz=(o.minZ+o.maxZ)/2;var alongX=w>=d;var m=new THREE.Mesh(new THREE.PlaneGeometry(alongX?w:d,o.h-0.1),MT.fence);m.position.set(cx,(o.h-0.1)/2+0.05,cz);m.rotation.y=alongX?0:Math.PI/2;world.add(m);var len=alongX?w:d,n=Math.max(2,Math.round(len/2.2)+1),k;for(k=0;k<=n;k++){var t=k/n,px=alongX?o.minX+w*t:cx,pz=alongX?cz:o.minZ+d*t;X.box.box(px,o.h/2,pz,0.1,o.h,0.1,0,0,0,0x33393e);}
X.box.box(cx,o.h-0.06,cz,alongX?w:0.08,0.07,alongX?0.08:d,0,0,0,0x3d444a);X.box.box(cx,o.h*0.5,cz,alongX?w:0.06,0.05,alongX?0.06:d,0,0,0,0x3d444a);for(k=0;k<3;k++){X.box.box(alongX?cx:cx+(k-1)*0.12,o.h+0.07,alongX?cz+(k-1)*0.12:cz,alongX?w:0.02,0.02,alongX?0.02:d,0,alongX?(k-1)*0.5:0,alongX?0:(k-1)*0.5,0x6a747a);}
}
}
function buildMotelWalls(){var i,o;for(i=0;i<MAP.obstacles.length;i++){o=MAP.obstacles[i];if(o.kind==='motel-wall'){if(o.maxZ<=-14.0){wallBox(o,MT.siding,MT.wallpaper,'n');X.box.box((o.minX+o.maxX)/2,0.2,o.maxZ+0.03,o.maxX-o.minX,0.4,0.08,0,0,0,0x6f7478);X.box.box((o.minX+o.maxX)/2,o.h+0.06,(o.minZ+o.maxZ)/2,o.maxX-o.minX+0.3,0.16,0.62,0,0,0,0x3a3f44);}
else if(o.minZ>-13.0&&o.maxZ<-11.0){wallBox(o,MT.wallpaper,MT.siding,'s');X.box.box((o.minX+o.maxX)/2,o.h+0.06,(o.minZ+o.maxZ)/2,o.maxX-o.minX+0.3,0.16,0.62,0,0,0,0x3a3f44);}
else if(o.minX>15.0){wallBox(o,MT.siding,MT.wallpaper,'e');X.box.box(o.minX-0.03,0.2,(o.minZ+o.maxZ)/2,0.08,0.4,o.maxZ-o.minZ,0,0,0,0x6f7478);X.box.box((o.minX+o.maxX)/2,o.h+0.06,(o.minZ+o.maxZ)/2,0.62,0.16,o.maxZ-o.minZ+0.3,0,0,0,0x3a3f44);}
else if(o.maxX<=13.3){wallBox(o,MT.siding,MT.wallpaper,'w');X.box.box(o.maxX+0.03,0.2,(o.minZ+o.maxZ)/2,0.08,0.4,o.maxZ-o.minZ,0,0,0,0x6f7478);X.box.box((o.minX+o.maxX)/2,o.h+0.06,(o.minZ+o.maxZ)/2,0.62,0.16,o.maxZ-o.minZ+0.3,0,0,0,0x3a3f44);}
}
else if(o.kind==='room-wall'){wallBox(o,MT.wallpaper,MT.wallpaper,null);}
else if(o.kind==='office-wall'){wallBox(o,MT.plaster,MT.wallpaper,null);X.box.box((o.minX+o.maxX)/2,o.h+0.05,(o.minZ+o.maxZ)/2,o.maxX-o.minX+0.2,0.12,o.maxZ-o.minZ+0.2,0,0,0,0x4a4640);}
}
function roof(x0,x1,z0,z1,y){var m=new THREE.Mesh(new THREE.BoxGeometry(x1-x0,0.1,z1-z0),[MT.roof,MT.roof,MT.roof,MT.dark,MT.roof,MT.roof]);m.position.set((x0+x1)/2,y+0.05,(z0+z1)/2);world.add(m);}
roof(-16.2,16.0,-15.0,-11.8,3.0);roof(12.8,16.0,-11.8,9.4,3.0);roof(-5.2,4.4,-6.0,3.6,2.8);X.box.box(0,3.28,-15.0,32.4,0.44,0.24,0,0,0,0x3c4247);X.box.box(15.9,3.28,-3.0,0.24,0.44,24.4,0,0,0,0x3c4247);X.box.box(-16.1,3.28,-13.4,0.24,0.44,3.4,0,0,0,0x3c4247);[[-10.0,3.3,-13.4,1.6,0.7,1.2],[4.0,3.25,-13.2,1.2,0.6,1.0],[14.0,3.35,-7.0,1.4,0.8,1.4]].forEach(function(p){X.box.box(p[0],p[1]+p[4]/2,p[2],p[3],p[4],p[5],0,0,0,0x4a5158);X.box.box(p[0],p[1]+p[4]+0.2,p[2],p[3]*0.4,0.3,p[5]*0.5,0,0,0,0x5f676e);}
);}
function buildFacade(){var doors=[[-9.8,-11.8,'s','106'],[-2.8,-11.8,'s','107'],[8.2,-11.8,'s','108'],[-16.2,-12.6,'w','105'],[-15.2,-14.6,'n','104']];doors.forEach(function(d){facadeDoor(d[0],d[1],d[2],d[3]);}
);var wins=[[-10.6,-11.8,'s',1.6,0],[-3.6,-11.8,'s',1.8,1],[3.6,-11.8,'s',1.4,0],[9.4,-11.8,'s',1.6,0],[-13.6,-11.8,'s',1.2,0],[13.2,-7.0,'w',1.4,1],[13.2,-2.8,'w',1.6,0],[13.2,3.0,'w',1.4,0],[16.0,-8.0,'e',1.4,0],[16.0,-2.8,'e',1.4,1],[16.0,2.8,'e',1.4,0],[-9.0,-15.0,'n',1.4,0],[-1.2,-15.0,'n',1.6,0],[3.2,-15.0,'n',1.2,1],[10.2,-15.0,'n',1.6,0],[-3.8,-6.0,'n',1.4,1],[2.0,3.6,'s',1.4,0],[-4.8,1.0,'w',1.2,0]];wins.forEach(function(w){facadeWindow(w[0],w[1],w[2],w[3],w[4]);}
);}
function facadeDoor(x,z,face,num){var ry=face==='s'?0:(face==='n'?Math.PI:(face==='w'?Math.PI/2:-Math.PI/2));var nx=face==='s'?0:(face==='n'?0:(face==='w'?-0.03:0.03));var nz=face==='s'?0.03:(face==='n'?-0.03:0);var w=0.92,h=2.08;var mat=std({map:T.door,color:0xb9a88a,roughness:.78,metalness:.06}
);var m=new THREE.Mesh(new THREE.BoxGeometry(w,h,0.06),mat);m.position.set(x+nx,h/2+0.02,z+nz);m.rotation.y=ry;world.add(m);var frame=function(fx,fy,fz,sx,sy,sz){X.box.box(fx,fy,fz,face==='s'||face==='n'?sx:sz,sy,face==='s'||face==='n'?sz:sx,0,0,0,0x2e3438);}
;if(face==='s'||face==='n'){X.box.box(x-w/2-0.05,h/2+0.02,z+nz,0.1,h+0.1,0.12,0,0,0,0x2e3438);X.box.box(x+w/2+0.05,h/2+0.02,z+nz,0.1,h+0.1,0.12,0,0,0,0x2e3438);X.box.box(x,h+0.06,z+nz,w+0.2,0.1,0.12,0,0,0,0x2e3438);}
else{X.box.box(x+nx,h/2+0.02,z-w/2-0.05,0.12,h+0.1,0.1,0,0,0,0x2e3438);X.box.box(x+nx,h/2+0.02,z+w/2+0.05,0.12,h+0.1,0.1,0,0,0,0x2e3438);X.box.box(x+nx,h+0.06,z,w+0.2,0.1,0.12,0,0,0,0x2e3438);}
var pz=face==='s'?z+0.07:(face==='n'?z-0.33:z),px=x;if(face==='s'){px=x+0.62;}
if(face==='w')px=x-0.07;if(face==='e')px=x+0.07;var pm=bas({map:null,color:0x11161a}
);ROOM_PLATES.push({x:px,y:1.62,z:face==='s'?z+0.075:z-0.075,num:num,face:face}
);var p=new THREE.Mesh(new THREE.PlaneGeometry(0.26,0.2),texPlateMat(num));p.position.set(px,1.62,face==='s'?z+0.075:z-0.075);if(face==='n')p.rotation.y=Math.PI;if(face==='w'){p.position.set(x-0.075,1.62,z+0.62);p.rotation.y=-Math.PI/2;}
if(face==='e'){p.position.set(x+0.075,1.62,z+0.62);p.rotation.y=Math.PI/2;}
world.add(p);}
var plateMats={}
;function texPlateMat(num){if(!plateMats[num])plateMats[num]=bas({map:mkTex(texPlate(num),1,1),color:0xffffff}
);return plateMats[num];}
function facadeWindow(x,z,face,w,lit){var h=1.15,y=1.6;var mat=lit?MT.glassLit:MT.glass;var d=0.055;if(face==='s'||face==='n'){var s=face==='s'?1:-1;var m=new THREE.Mesh(new THREE.BoxGeometry(w,h,d),mat);m.position.set(x,y,z+s*0.03);world.add(m);X.box.box(x,y+h/2+0.04,z+s*0.05,w+0.16,0.08,0.1,0,0,0,0x2e3438);X.box.box(x,y-h/2-0.04,z+s*0.07,w+0.2,0.08,0.16,0,0,0,0x3a4046);X.box.box(x-w/2-0.04,y,z+s*0.05,0.08,h+0.16,0.1,0,0,0,0x2e3438);X.box.box(x+w/2+0.04,y,z+s*0.05,0.08,h+0.16,0.1,0,0,0,0x2e3438);X.box.box(x,y,z+s*0.06,0.05,h,0.06,0,0,0,0x2e3438);}
else{var s2=face==='e'?1:-1;var m2=new THREE.Mesh(new THREE.BoxGeometry(d,h,w),mat);m2.position.set(x+s2*0.03,y,z);world.add(m2);X.box.box(x+s2*0.05,y+h/2+0.04,z,0.1,0.08,w+0.16,0,0,0,0x2e3438);X.box.box(x+s2*0.07,y-h/2-0.04,z,0.16,0.08,w+0.2,0,0,0,0x3a4046);X.box.box(x+s2*0.05,y,z-w/2-0.04,0.1,h+0.16,0.08,0,0,0,0x2e3438);X.box.box(x+s2*0.05,y,z+w/2+0.04,0.1,h+0.16,0.08,0,0,0,0x2e3438);X.box.box(x+s2*0.06,y,z,0.06,h,0.05,0,0,0,0x2e3438);}
if(lit)fix(x+(face==='e'?0.3:(face==='w'?-0.3:0)),y,z+(face==='s'?0.4:(face==='n'?-0.4:0)),0xffc680,4,5);}
function wallLight(x,y,z,ry,col,inten,dist){var m=std({color:0xfff0d4,emissive:col,emissiveIntensity:1.2,roughness:.4}
);var b=new THREE.Mesh(new THREE.BoxGeometry(0.26,0.12,0.1),m);var ox=Math.sin(ry)*0.1,oz=Math.cos(ry)*0.1;b.position.set(x+ox,y,z+oz);b.rotation.y=ry;world.add(b);X.box.box(x+Math.sin(ry)*0.06,y+0.08,z+Math.cos(ry)*0.06,Math.abs(Math.cos(ry))>0.5?0.32:0.14,0.05,Math.abs(Math.cos(ry))>0.5?0.14:0.32,0,0,0,0x2a3036);var h=new THREE.Mesh(new THREE.PlaneGeometry(0.9,0.7),bas({map:T.glow,color:col,transparent:true,opacity:0.55,blending:THREE.AdditiveBlending,depthWrite:false,fog:false}
));h.position.set(x+ox*1.3,y,z+oz*1.3);h.rotation.y=ry;world.add(h);fix(x+ox*2,y,z+oz*2,col,inten,dist);return m;}
function buildLights(){var xs=[-13.0,-8.0,-3.0,3.0,8.5];xs.forEach(function(lx,k){var lit=k!==2;var mm=wallLight(lx,2.35,-11.74,0,lit?0xffc47a:0xcfd8e0,lit?7:4,lit?8:6);if(!lit)U.flick.push({mat:mm,halo:null,base:0.5}
);}
);[4.0,-3.0,-9.5].forEach(function(lz){wallLight(16.06,2.35,lz,Math.PI/2,0xffc47a,6,8);}
);wallLight(0.3,2.45,-5.54,Math.PI,0xffd0a0,5,7);[[-7.6,11.0,0xb8c8e0,12],[7.2,10.6,0xffc27a,10],[-14.6,14.6,0xb8c8e0,8]].forEach(function(p,k){var px=p[0],pz=p[1];X.cyl.box(px,2.4,pz,0.09,4.8,0.09,0,0,0,0x3a4046);X.box.box(px,4.85,pz,0.7,0.1,0.14,0,0,0,0x2e3438);var lm=std({color:0xfff4dc,emissive:p[2],emissiveIntensity:1.4,roughness:.3}
);var lb=new THREE.Mesh(new THREE.BoxGeometry(0.5,0.1,0.24),lm);lb.position.set(px,4.76,pz);world.add(lb);var halo=new THREE.Mesh(new THREE.PlaneGeometry(2.6,2.6),bas({map:T.glow,color:p[2],transparent:true,opacity:0.4,blending:THREE.AdditiveBlending,depthWrite:false,fog:false}
));halo.rotation.x=-Math.PI/2;halo.position.set(px,4.7,pz);world.add(halo);fix(px,4.6,pz,p[2],p[3],15);U.beams.push({node:lb,halo:halo,ph:k*1.3,amp:0}
);}
);buildNeon();}
function buildNeon(){var n1=mkTex(texNeon('MOTEL','#ff3a2a','#ffd0c0'),1,1);var n2=mkTex(texNeon('VACANCY','#35e0d0','#d6fff8'),1,1);var mat1=bas({map:n1,transparent:true,depthWrite:false,fog:false,color:0xffffff}
);var mat2=bas({map:n2,transparent:true,depthWrite:false,fog:false,color:0x9fe0d8}
);var p1=new THREE.Mesh(new THREE.PlaneGeometry(6.4,2.0),mat1);p1.position.set(-6.0,4.15,-14.5);world.add(p1);var p2=new THREE.Mesh(new THREE.PlaneGeometry(2.6,0.9),mat2);p2.position.set(-1.0,4.3,-14.5);world.add(p2);[-8.8,-3.2].forEach(function(sx){X.box.box(sx,3.9,-14.6,0.08,2.2,0.08,0,0,0,0x2a3036);}
);X.box.box(-6.0,5.2,-14.58,6.6,0.08,0.08,0,0,0,0x2a3036);fix(-6.0,4.2,-13.9,0xff4a3a,8,12);fix(-1.0,4.3,-13.9,0x35e0d0,4,8);U.neon.push({mat:mat1,obj:p1,base:1.0,kind:0}
);U.neon.push({mat:mat2,obj:p2,base:0.9,kind:1}
);var sx2=15.2,sz2=15.0;X.cyl.box(sx2,1.6,sz2,0.08,3.2,0.08,0,0,0,0x3a4046);X.cyl.box(sx2-1.0,1.6,sz2,0.08,3.2,0.08,0,0,0,0x3a4046);var signMat=std({map:mkTex(texSign(['ASHWORTH MOTEL','NO VACANCY · 客满'],{bg:'#1b2226',fg:'#e8d9b0',fg2:'#d85a3a',bc:'#c08a20',w:768,h:256}
),1,1),color:0xd0d0d0,roughness:.7,metalness:.05,emissive:0x222222,emissiveIntensity:.3}
);var sb=new THREE.Mesh(new THREE.BoxGeometry(2.4,0.8,0.08),[signMat,signMat,MT.metalDark,MT.metalDark,signMat,signMat]);sb.position.set(sx2-0.5,2.6,sz2+0.02);sb.rotation.y=Math.PI;world.add(sb);var sb2=new THREE.Mesh(new THREE.BoxGeometry(2.4,0.8,0.08),signMat.clone());(sb2.material).map=null;sb2.material.color.setHex(0x2a3238);sb2.position.set(sx2-0.5,2.6,sz2-0.02);world.add(sb2);fix(sx2-0.5,2.5,sz2+0.8,0xffd9a0,4,7);}
function buildObstMid(){var i,o;for(i=0;i<MAP.obstacles.length;i++){o=MAP.obstacles[i];if(o.kind==='mattress-pile')bMattress(o);else if(o.kind==='vending-machine')bVending(o);else if(o.kind==='ice-machine')bIce(o);else if(o.kind==='luggage-cart')bLuggage(o);else if(o.kind==='dumpster')bDumpster(o);else if(o.kind==='bed')bBed(o);else if(o.kind==='nightstand')bNightstand(o);else if(o.kind==='ac-unit')bAc(o);else if(o.kind==='car-wreck')bCar(o);else if(o.kind==='picnic-table')bPicnic(o);else if(o.kind==='barrier')bBarrier(o);else if(o.kind==='pallet')bPallet(o);else if(o.kind==='tire-stack')bTire(o);else if(o.kind==='barrel')bBarrel(o);}
}
function oCx(o){return(o.minX+o.maxX)/2;}
function oCz(o){return(o.minZ+o.maxZ)/2;}
function oW(o){return o.maxX-o.minX;}
function oD(o){return o.maxZ-o.minZ;}
var PROP_SPEC={'vending-machine':{w:1.0,d:1.2,h:1.2,ry:Math.PI}
,'nightstand':{w:0.8,d:0.8,h:1.2,ry:0}
,'ac-unit':{w:0.78,d:0.78,h:1.0,ry:0}
}
;function bVending(o){var sp=PROP_SPEC['vending-machine'],w=oW(o),d=oD(o),h=o.h;var alongZ=d>=w;U_props.push({kind:'vending-machine',x:oCx(o),y:o.y0||0,z:oCz(o),ry:(alongZ?Math.PI:Math.PI/2)+sp.ry,sx:(alongZ?w:d)/sp.w,sy:h/sp.h,sz:(alongZ?d:w)/sp.d}
);}
function bNightstand(o){var sp=PROP_SPEC['nightstand'],w=oW(o),d=oD(o),h=o.h;U_props.push({kind:'nightstand',x:oCx(o),y:o.y0||0,z:oCz(o),ry:0,sx:w/sp.w,sy:Math.min(1,h/sp.h),sz:d/sp.d}
);}
function bAc(o){var sp=PROP_SPEC['ac-unit'],w=oW(o),d=oD(o),h=o.h;U_props.push({kind:'ac-unit',x:oCx(o),y:o.y0||0,z:oCz(o),ry:0,sx:w/sp.w,sy:h/sp.h,sz:d/sp.d}
);}
function bMattress(o){var cx=oCx(o),cz=oCz(o),w=oW(o),d=oD(o),h=o.h;var mat=nrm(std({map:rndTex(T.fabric,2,1.6),color:0xc9c0b0,roughness:.95,metalness:.0}
),.35);var mat2=nrm(std({map:rndTex(T.fabric,2,1.6),color:0x8a9aa8,roughness:.95,metalness:.0}
),.35);var m1=new THREE.Mesh(new THREE.BoxGeometry(w,0.34,d*0.62),mat);m1.position.set(cx,0.17,cz-d*0.16);world.add(m1);var m2=new THREE.Mesh(new THREE.BoxGeometry(w*0.9,0.36,d*0.5),mat2);m2.position.set(cx+0.1,0.52,cz+d*0.12);m2.rotation.y=0.24;world.add(m2);var m3=new THREE.Mesh(new THREE.BoxGeometry(w*0.62,0.3,d*0.2),mat);m3.position.set(cx-w*0.14,0.84,cz-d*0.2);m3.rotation.set(-0.5,0.2,0.06);world.add(m3);for(var k=0;k<3;k++)X.box.box(cx,0.04+k*0.17,cz-d*0.16,w+0.02,0.03,d*0.62+0.02,0,0,0,0x3a3a36);}
function bIce(o){var cx=oCx(o),cz=oCz(o),w=oW(o),d=oD(o),h=o.h;var body=std({map:rndTex(T.metal,1,1),color:0x8f969a,roughness:.55,metalness:.25}
);bx(w,h,d,body,cx,h/2,cz);X.box.box(cx,h-0.03,cz,w+0.03,0.06,d+0.03,0,0,0,0x2a3036);X.box.box(cx,0.07,cz,w+0.04,0.14,d+0.04,0,0,0,0x1e2428);var zf=cz+d/2+0.012;X.box.box(cx,h*0.72,zf,w*0.62,0.26,0.024,0,0,0,0x1e2830);X.box.box(cx,h*0.3,zf+0.01,w*0.5,0.2,0.03,0,0,0,0x11171c);X.box.box(cx,h*0.86,zf+0.005,w*0.8,0.13,0.03,0,0,0,0x2c8aa8);X.box.box(cx+w*0.28,h*0.72,zf+0.01,0.06,0.3,0.03,0,0,0,0x8a9094);for(var k=0;k<4;k++){X.box.box(cx-w/2-0.01,h*(0.3+k*0.11),cz,0.02,0.05,d*0.7,0,0,0,0x2a3036);}
var lm=bas({color:0x8fd8ff}
);var lb=new THREE.Mesh(new THREE.PlaneGeometry(0.62,0.12),lm);lb.position.set(cx,h*0.86,zf+0.03);world.add(lb);fix(cx,h-0.1,zf+0.5,0x9fd8ff,2,4);}
function bLuggage(o){var cx=oCx(o),cz=oCz(o),w=oW(o),d=oD(o),h=o.h;var steel=MT.steel;[[-1,-1],[1,-1],[-1,1],[1,1]].forEach(function(s){X.box.box(cx+s[0]*(w/2-0.05),h/2,cz+s[1]*(d/2-0.05),0.05,h,0.05,0,0,0,0x4a4f52);}
);X.box.box(cx,0.26,cz,w-0.08,0.05,d-0.1,0,0,0,0x8a6a3a);X.box.box(cx,h-0.05,cz,w,0.05,0.05,0,0,0,0x5a6064);X.box.box(cx,h-0.05,cz,0.05,0.05,d,0,0,0,0x5a6064);X.cyl.box(cx,h-0.2,cz,0.02,0.02,w-0.14,0,0,0,0x8a9094);var cloth=std({map:rndTex(T.fabric,1,1),color:0x6a7a8a,roughness:.95}
);var c1=new THREE.Mesh(new THREE.BoxGeometry(w*0.34,0.7,d*0.5),cloth);c1.position.set(cx-w*0.18,h-0.72,cz);c1.rotation.y=0.1;world.add(c1);var c2=new THREE.Mesh(new THREE.BoxGeometry(w*0.28,0.66,d*0.42),cloth);c2.position.set(cx+w*0.16,h-0.7,cz+0.04);c2.rotation.y=-0.12;world.add(c2);[[-1,-1],[1,-1],[-1,1],[1,1]].forEach(function(s){X.cyl.box(cx+s[0]*(w/2-0.08),0.07,cz+s[1]*(d/2-0.1),0.06,0.05,0.06,0,0,Math.PI/2,0x15181b);}
);}
function bDumpster(o){var cx=oCx(o),cz=oCz(o),w=oW(o),d=oD(o),h=o.h;var paint=nrm(std({map:rndTex(T.metal,2,1),color:0x3f6a52,roughness:.7,metalness:.2}
),.35);bx(w,h*0.7,d,paint,cx,h*0.35+0.1,cz);bx(w*1.03,0.12,d*1.03,MT.metalDark,cx,h*0.72,cz);var lid=new THREE.Mesh(new THREE.BoxGeometry(w*0.5,0.06,d*1.05),MT.metalDark);lid.position.set(cx-w*0.25,h*0.86,cz);lid.rotation.z=0.22;world.add(lid);var lid2=new THREE.Mesh(new THREE.BoxGeometry(w*0.5,0.06,d*1.05),MT.metalDark);lid2.position.set(cx+w*0.24,h*0.9,cz);lid2.rotation.z=-0.08;world.add(lid2);for(var k=0;k<4;k++)X.box.box(cx-w/2+0.3+k*(w-0.6)/3,h*0.36,cz+d/2+0.02,0.08,h*0.6,0.04,0,0,0,0x2f5442);[[-1,-1],[1,-1],[-1,1],[1,1]].forEach(function(s){X.cyl.box(cx+s[0]*(w/2-0.2),0.1,cz+s[1]*(d/2-0.15),0.1,0.06,0.1,0,0,Math.PI/2,0x15181b);}
);var bag=std({color:0x16181a,roughness:.7,metalness:.0}
);for(var b=0;b<4;b++){var s=new THREE.Mesh(new THREE.SphereGeometry(0.24+(b%2)*0.06,8,6),bag);s.position.set(cx-w*0.25+b*0.32,h*0.82+(b%2)*0.1,cz+(b%3-1)*0.2);world.add(s);}
}
function bBed(o){var cx=oCx(o),cz=oCz(o),w=oW(o),d=oD(o),h=o.h;var r=Math.max(w,d)/Math.min(w,d),alongX=w>=d;var frame=mt_wood();bx(w,0.28,d,frame,cx,0.14,cz);var mat=nrm(std({map:rndTex(T.fabric,Math.max(1,Math.round(w/0.8)),Math.max(1,Math.round(d/0.8))),color:0xb9b3a2,roughness:.95}
),.35);var m=new THREE.Mesh(new THREE.BoxGeometry(w-0.06,0.42,d-0.06),mat);m.position.set(cx,0.28+0.21,cz);world.add(m);var sheet=std({color:0x8a8474,roughness:.95}
);var sh=new THREE.Mesh(new THREE.BoxGeometry(w*0.6,0.02,d-0.1),sheet);sh.position.set(cx+(alongX?w*0.12:0),0.71,cz+(alongX?0:d*0.12));sh.rotation.y=0.05;world.add(sh);var pil=std({color:0xd0c8b4,roughness:.95}
);var p1=new THREE.Mesh(new THREE.BoxGeometry(alongX?0.5:w*0.6,0.12,alongX?d*0.6:0.5),pil);p1.position.set(cx+(alongX?-w/2+0.38:0),0.76,cz+(alongX?0:-d/2+0.38));world.add(p1);var hb=new THREE.Mesh(new THREE.BoxGeometry(alongX?0.08:w,0.62,alongX?d:0.08),frame);hb.position.set(cx+(alongX?-w/2+0.04:0),0.62+0.1,cz+(alongX?0:-d/2+0.04));world.add(hb);[[-1,-1],[1,-1],[-1,1],[1,1]].forEach(function(s){X.box.box(cx+s[0]*(w/2-0.1),0.05,cz+s[1]*(d/2-0.1),0.1,0.1,0.1,0,0,0,0x2e2418);}
);}
function mt_wood(){return MT.wood;}
function bAccUnit(o){bAc(o);}
function bCar(o){var cx=oCx(o),cz=oCz(o),w=oW(o),d=oD(o),h=o.h;var alongX=w>=d;var paint=std({map:rndTex(T.metal,1,1),color:0x5a6a62,roughness:.78,metalness:.25}
);bx(w*0.92,0.42,d*0.92,paint,cx,0.45,cz);bx(w*0.56,0.36,d*0.86,paint,cx,0.84,cz);if(!alongX)bx(w*0.86,0.36,d*0.56,paint,cx,0.84,cz);var gw=alongX?w*0.5:w*0.84,gd=alongX?d*0.84:d*0.5;X.box.box(cx,0.86,cz,gw,0.22,gd,0,0,0,0x10181e);bx(w*(alongX?0.92:0.8),0.1,d*(alongX?0.8:0.92),MT.metalDark,cx,0.72,cz);[[-1,-1],[1,-1],[-1,1],[1,1]].forEach(function(s){var wx=alongX?cx+s[0]*w*0.34:cx+s[0]*w*0.42;var wz=alongX?cz+s[1]*d*0.42:cz+s[1]*d*0.34;X.cyl.box(wx,0.32,wz,0.32,0.22,0.32,0,0,alongX?0:Math.PI/2,0x15181b);}
);for(var k=0;k<5;k++)X.box.box(cx+(k-2)*w*0.18,0.48+(k%2)*0.1,cz+(k%2?0.5:-0.5)*d*0.46,0.4,0.12,0.02,0,0,0,0x6b4a34);X.box.box(alongX?cx-w*0.46:cx-w*0.3,0.5,alongX?cz-d*0.3:cz-d*0.46,0.12,0.1,0.3,0,0,0,0x9a9a8a);X.box.box(alongX?cx-w*0.46:cx+w*0.3,0.5,alongX?cz+d*0.3:cz-d*0.46,0.12,0.1,0.3,0,0,0,0x9a9a8a);}
function bPicnic(o){var cx=oCx(o),cz=oCz(o),w=oW(o),d=oD(o),h=o.h;var wood=MT.wood;for(var k=0;k<3;k++)X.box.box(cx,h-0.05,cz-d*0.3+k*d*0.3,w,0.06,d*0.26,0,0,0,0x8a6f4e);X.box.box(cx,h-0.14,cz,w*0.9,0.1,d*0.14,0,0,0,0x5a4630);X.box.box(cx,0.47,cz-d*0.36,w,0.07,d*0.2,0,0,0,0x8a6f4e);X.box.box(cx,0.47,cz+d*0.36,w,0.07,d*0.2,0,0,0,0x8a6f4e);[-1,1].forEach(function(s){var lx=cx+s*w*0.36;X.box.box(lx,0.22,cz-d*0.12,0.07,0.5,0.07,0,0.0,0.0,0x5a4630);X.box.box(lx,0.22,cz+d*0.12,0.07,0.5,0.07,0,0,0,0x5a4630);X.box.box(lx,0.62,cz,0.08,0.06,d*1.0,0,0,0,0x5a4630);X.box.box(lx,0.2,cz,0.05,0.05,d*1.0,0.0,0,0,0x4a3826);}
);X.cyl.box(cx-w*0.2,h+0.1,cz+0.1,0.04,0.24,0.04,0,0,0,0x2c4a3a);}
function bBarrier(o){var cx=oCx(o),cz=oCz(o),w=oW(o),d=oD(o),h=o.h;var alongX=w>=d;var m=MT.concrete;bx(w,h*0.34,d,m,cx,h*0.17,cz);bx(alongX?w:w*0.72,h*0.36,alongX?d*0.72:d,m,cx,h*0.52,cz);bx(alongX?w:w*0.46,h*0.3,alongX?d*0.46:d,m,cx,h*0.85,cz);X.box.box(cx,h*0.52,cz,alongX?w:d*0.74,0.08,alongX?d*0.74:w,0,0,0,0xc59a2e);X.box.box(cx-(alongX?w*0.3:0),h*0.8,cz+(alongX?d*0.24:d*0.3),alongX?0.18:0.04,0.1,alongX?0.04:0.18,0,0,0,0xd8d8c8);}
function bPallet(o){var cx=oCx(o),cz=oCz(o),w=oW(o),d=oD(o),h=o.h;var wood=MT.wood;bx(w,0.12,d,wood,cx,h-0.06,cz);for(var k=0;k<5;k++)X.box.box(cx,h+0.002,cz-d/2+0.15+k*(d-0.3)/4,w,0.02,0.12,0,0,0,0x7a6346);[[-1,-1],[0,-1],[1,-1],[-1,1],[0,1],[1,1]].forEach(function(s){X.box.box(cx+s[0]*(w/2-0.1),(h-0.12)/2,cz+s[1]*(d/2-0.08),0.1,h-0.12,0.1,0,0,0,0x4f3d2a);}
);X.box.box(cx-w*0.24,h+0.01,cz,0.04,0.03,d+0.02,0,0,0,0xc59a2e);X.box.box(cx+w*0.24,h+0.01,cz,0.04,0.03,d+0.02,0,0,0,0xc59a2e);}
function bTire(o){var cx=oCx(o),cz=oCz(o),w=oW(o),d=oD(o),h=o.h;var n=Math.max(1,Math.round(w/0.55));for(var i=0;i<n;i++){var tx=cx-w/2+(i+0.5)*w/n;for(var k=0;k<4;k++){var g=new THREE.TorusGeometry(0.3,0.11,6,14);g.rotateX(Math.PI/2);var m=new THREE.Mesh(g,MT.rubber);m.position.set(tx,0.11+k*0.13,cz);world.add(m);}
}
}
function bBarrel(o){var x=o.x,z=o.z,r=o.r,h=o.h;var m=std({map:rndTex(T.metal,1,1),color:0x3c5a6a,roughness:.7,metalness:.3}
);var c=new THREE.Mesh(new THREE.CylinderGeometry(r*0.94,r*0.94,h,14),m);c.position.set(x,h/2,z);world.add(c);for(var k=0;k<2;k++){var ring=new THREE.Mesh(new THREE.TorusGeometry(r*0.95,0.025,5,16),MT.metalDark);ring.rotation.x=Math.PI/2;ring.position.set(x,h*(0.33+k*0.34),z);world.add(ring);}
var lid=new THREE.Mesh(new THREE.CylinderGeometry(r*0.9,r*0.9,0.02,14),MT.rust);lid.position.set(x,h+0.01,z);world.add(lid);}
function bx(w,h,d,mat,x,y,z,ry){var m=new THREE.Mesh(new THREE.BoxGeometry(w,h,d),mat);m.position.set(x,y,z);if(ry)m.rotation.y=ry;world.add(m);return m;}
function buildTex(){T.siding=mkTex(texSiding(),1,1);T.wallpaper=mkTex(texWallpaper(),1,1);T.asphalt=mkTex(texAsphalt(),1,1);T.walk=mkTex(texWalk(),1,1);T.roof=mkTex(texRoof(),1,1);T.metal=mkTex(texMetal(),1,1);T.glass=mkTex(texGlass(),1,1);T.wood=mkTex(texWood(),1,1);T.fence=mkTex(texFence(),1,1);T.fabric=mkTex(texFabric('#b9ad98','#8d8474'),1,1);T.door=mkTex(texDoor({col:'#3f5a66'}
),1,1);T.doorLamp=mkTex(texDoor({col:'#6a4a34'}
),1,1);T.glow=mkTex(texRadial([[0,'rgba(255,255,255,0.95)'],[0.35,'rgba(255,255,255,0.34)'],[1,'rgba(255,255,255,0)']]),1,1);T.oil=mkTex(texRadial([[0,'rgba(12,12,12,0.72)'],[0.55,'rgba(16,15,14,0.34)'],[1,'rgba(18,18,18,0)']]),1,1);T.puddle=mkTex(texRadial([[0,'rgba(140,196,232,0.62)'],[0.6,'rgba(92,142,178,0.3)'],[1,'rgba(70,110,140,0)']]),1,1);T.signOffice=mkTex(texSign(['前台 · 登记处','RECEPTION · CHECK-IN'],{bg:'#1e262a',fg:'#eadcb6',fg2:'#d8a12c',bc:'#c08a20',w:512,h:192}
),1,1);T.signVacancy=mkTex(texSign(['有空房','VACANCY'],{bg:'#14201e',fg:'#c8f0e6',fg2:'#35e0d0',bc:'#2aa89c',w:512,h:256}
),1,1);T.plateA=mkTex(texPlate('101','#c9a24a'),1,1);T.plateB=mkTex(texPlate('102','#c9a24a'),1,1);T.plateC=mkTex(texPlate('103','#c9a24a'),1,1);T.plateD=mkTex(texPlate('104','#c9a24a'),1,1);T.plateE=mkTex(texPlate('105','#c9a24a'),1,1);T.plateF=mkTex(texPlate('106','#c9a24a'),1,1);}
function buildMotelDust(){var N=240,pos=new Float32Array(N*3),i,col=new Float32Array(N*3),c;for(i=0;i<N;i++){if(i<N*0.4){pos[i*3]=rand(-16,16);pos[i*3+1]=rand(0.4,3.6);pos[i*3+2]=rand(-14.6,-11.9);c=[0.74,0.78,0.84];}
else{pos[i*3]=rand(-17.2,17.2);pos[i*3+1]=rand(0.3,4.2);pos[i*3+2]=rand(-11.8,16.2);c=[0.58,0.68,0.8];}
col[i*3]=c[0];col[i*3+1]=c[1];col[i*3+2]=c[2];}
var g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.BufferAttribute(pos,3));g.setAttribute('color',new THREE.BufferAttribute(col,3));var mat=new THREE.PointsMaterial({size:0.08,sizeAttenuation:true,vertexColors:true,transparent:true,opacity:0.4,depthWrite:false,blending:THREE.AdditiveBlending}
);var pts=new THREE.Points(g,mat);pts.frustumCulled=false;world.add(pts);U.dust=pts;if(SM_FX){SM_FX.dust=pts;SM_FX.fog=null;for(var k=0;k<U.flick.length;k++){var f=U.flick[k];if(f.mat){f.t=0.3;U._flickReg.push(f);}
}
for(var j=0;j<U._flickReg.length;j++){var e=U._flickReg[j];SM_FX.flicker.push({t:0.3,k:1,mat:e.mat}
);e.mat.userData.__eng=true;}
if(U._dummy){var d=U._dummy,pv=0;Object.defineProperty(d.rotation,'z',{configurable:true,get:function(){return pv;}
,set:function(v){pv=v;if(!U.frozen&&U.tick)U.tick(0.016);}
}
);SM_FX.sway.push({node:d,base:0,spd:1.0,ph:0,amp:0.001}
);}
}
}
function motelTick(dt){if(!dt||dt<0)return;dt=Math.min(dt,0.06);U.t+=dt;var t=U.t,i,n,k;for(i=0;i<U.neon.length;i++){n=U.neon[i];if(n.kind===0)k=0.82+0.18*Math.sin(t*2.1+i)*Math.sin(t*7.3);else k=0.78+0.22*Math.sin(t*3.7+1.3)*(0.6+0.4*Math.sin(t*11.0));n.mat.opacity=n.base*k;n.mat.color.setScalar(0.72+0.28*k);}
for(i=0;i<U.puddles.length;i++){n=U.puddles[i];n.o.material.opacity=0.56+0.18*Math.sin(t*0.7+n.ph);n.o.position.x+=Math.sin(t*0.17+n.ph)*0.0004;}
for(i=0;i<U.beams.length;i++){n=U.beams[i];if(n.halo&&n.amp===0)n.halo.material.opacity=0.32+0.1*Math.sin(t*1.3+n.ph);}
}
function buildObstacleHits(){var O=(MAP.obstacles||[]),hitMat=bas({visible:false}
);hitMat.visible=false;for(var i=0;i<O.length;i++){var o=O[i],h=o.h===undefined?2.6:o.h;if(h<0.9)continue;var y0=o.y0||0,g,m;if(o.type==='circle'){g=new THREE.CylinderGeometry(o.r,o.r,h,12,1,false);m=new THREE.Mesh(g,hitMat);m.position.set(o.x,y0+h/2,o.z);}
else{g=new THREE.BoxGeometry(o.maxX-o.minX,h,o.maxZ-o.minZ);m=new THREE.Mesh(g,hitMat);m.position.set((o.minX+o.maxX)/2,y0+h/2,(o.minZ+o.maxZ)/2);}
m.userData.hitKind=o.kind;m.updateMatrixWorld(true);world.add(m);addHit(m);}
}
function buildProps(){var P=U_props||[];if(!P.length||typeof document==='undefined')return;import('../vendor/jsm/loaders/GLTFLoader.js').then(function(mod){var loader=new mod.GLTFLoader();P.forEach(function(p){loader.load('./props/'+p.kind+'.glb',function(g){var root=g.scene||g.scenes[0];if(!root)return;root.name='prop-'+p.kind;root.position.set(p.x,p.y,p.z);root.rotation.y=p.ry||0;if(p.sx||p.sy||p.sz)root.scale.set(p.sx||1,p.sy||1,p.sz||1);root.traverse(function(o){if(o.isMesh){o.castShadow=false;o.receiveShadow=false;if(o.material&&o.material.map)o.material.map.anisotropy=1;o.updateMatrix();}
}
);world.add(root);if(U.propRoots===undefined)U.propRoots=[];U.propRoots.push(root);}
,undefined,function(){}
);}
);}
).catch(function(){}
);}
function buildMotel(ctx){THREE=ctx.THREE;MAP=ctx.MAP;world=ctx.world;fixtures=ctx.fixtures;SM_FX=ctx.SM_FX;TAU=ctx.TAU;rand=ctx.rand;cvs=ctx.cvs;mkTex=ctx.mkTex;addNormal=ctx.addNormal;addHit=ctx.addHit;B=MAP.enemyBounds||MAP.bounds;CX=(B.minX+B.maxX)/2;CZ=(B.minZ+B.maxZ)/2;W=B.maxX-B.minX;D=B.maxZ-B.minZ;U.t=0;U.frozen=false;U._flickReg=[];U.propRoots=[];buildTex();buildInsts();buildMats();buildGround();buildLotMarks();buildFences();buildMotelWalls();buildFacade();buildLights();buildObstMid();X.box.flush();X.cyl.flush();if(X.tire)X.tire.flush();buildObstacleHits();buildProps();U._dummy=new THREE.Object3D();U._dummy.rotation.order='XYZ';U.tick=motelTick;buildMotelDust();if(U.tubeRow&&SM_FX)U.tubeRow.t=0.4;var mo=null;if(typeof MutationObserver!=='undefined'){mo=new MutationObserver(function(){U.frozen=document.body.classList.contains('reduced-effects');}
);mo.observe(document.body,{attributes:true,attributeFilter:['class']}
);}
U.observer=mo;}
var MOD=(M["motel"]=M["motel"]||{}
);MOD.id="motel";MOD.version=1;MOD.data=DATA;MOD.build=buildMotel;}
)();
