function baron(x,y,s,form){g.save();g.translate(x,y);g.scale(s,s);g.translate(0,-18);
 const mad=form===2,b=Math.sin(t*6)*5,st=Math.sin(t*4)*4,thr=Math.max(0,1-(t-throwT)*3);
 g.translate(0,Math.sin(t*(mad?9:3))*2.5);
 path([6,24, 58,30+b,66,86+b, 48,78,38,92-b, 24,76,10,78],RED);
 if(!mad){for(const d of[-1,1]){const fx_=d*14+st*d;hose(d*10,70,d*20,86,fx_,101,15);hose(d*10,70,d*20,86,fx_,101,9);g.strokeStyle='#27334a';g.stroke();el(fx_-4,105,15,8,'#2a2a30');hose(fx_-13,103,fx_-8,100,fx_-3,101,2)}}
 /* camiseta branca com gola e punhos verdes */
 path([-22,26, 0,21,22,26, 29,50,23,77, 0,81,-23,77, -29,50,-22,26],'#fbf8f0');
 hose(-12,26,0,41,12,26,6);g.strokeStyle='#24573f';g.stroke();
 g.fillStyle='#2f6b4a';g.font='11px Rye, Georgia, serif';g.textAlign='center';g.textBaseline='middle';[...'BARÃO'].forEach((ch,i)=>{g.save();g.translate((i-2)*8.6,50+(i-2)*(i-2)*1.1);g.rotate((i-2)*.12);g.fillText(ch,0,0);g.restore()});
 path([-7,58, 0,54,7,58, 7,68,0,73, -7,68,-7,58],TEAL,2);hose(-4,66,3,60,-1,59,2);g.strokeStyle=CR;g.stroke();
 /* cabelão preto ondulado até os ombros */
 const h=Math.sin(t*(mad?11:4))*(mad?5:2.5);
 path([-6,-55, -36,-52,-31,-22, -46+h,-10,-36,4, -52-h,18,-38,26, -44+h,44,-24,34, -16,42,-14,20, 0,10,14,20, 16,42,24,34, 44-h,44,38,26, 52+h,18,36,4, 46-h,-10,31,-22, 36,-52,-6,-55],'#17100d');
 path([-21,-22, -23,6,-15,18, -7,31,0,31, 7,31,15,18, 23,6,21,-22, 20,-45,0,-45, -20,-45,-21,-22],'#c4875f');
 path([-22,-18, -30,-48,-4,-52, 30,-55,23,-16, 21,-30,10,-37, 2,-43,-7,-42, -4,-33,-14,-28, -20,-24,-22,-18],'#17100d');
 for(const d of[-1,1]){g.strokeStyle='#4a3428';for(let i=0;i<3;i++){const ox=d*(27+i*4);g.beginPath();g.moveTo(ox,-20+i*9);g.quadraticCurveTo(ox+d*9+h,-4+i*9,ox-d*1,10+i*9);g.quadraticCurveTo(ox-d*6,18+i*8,ox+d*3,26+i*5);g.lineWidth=1.7;g.stroke()}}
 /* sobrancelhas, olhos e óculos retangulares */
 const br=mad?5:0;hose(-18,-25-br/2,-11,-28,-3,-23+br/2,3.8);hose(3,-23+br/2,11,-28,18,-25-br/2,3.8);
 for(const d of[-1,1]){const cx=d*10.5;g.beginPath();g.roundRect(cx-9.5,-19,19,13,2.5);g.fillStyle=mad?'#ff8a5c':'#dcecf055';g.fill();if(blink(3))hose(cx-4,-12,cx,-10,cx+4,-12,2);else{el(cx,-12,4.6,3.6,'#fffaf0',0,1.5);el(cx-1.5,-12,2.2,2.6,INK,0,.5)}g.beginPath();g.roundRect(cx-9.5,-19,19,13,2.5);g.strokeStyle='#101012';g.lineWidth=3;g.stroke();hose(cx-6,-16,cx-3,-17,cx,-17,1.2);g.strokeStyle='#fffaf0';g.stroke()}
 hose(-1,-15,0,-17,1,-15,2.5);hose(20,-15,23,-16,26,-13,2.5);hose(-20,-15,-23,-16,-26,-13,2.5);
 hose(-2,-9,-4,2,-5,3,2);hose(-6,3,0,8,6,3,2.4);
 fillp([-12,13, -8,7,-1,10, -4,11,-12,13,-12,13,-12,13],'#2a1a12');fillp([12,13, 8,7,1,10, 4,11,12,13,12,13,12,13],'#2a1a12');
 if(mad||thr>0){path([-10,13, 0,10,10,13, 8,23,0,23, -8,23,-10,13],'#5a1f1a',2.5);hose(-6,13,0,15,6,13,3);g.strokeStyle='#fffaf0';g.stroke()}else{el(0,15,8.5,4.2,'#c97168',0,2);hose(-8,15,0,13,8,15,1.5)}
 fillp([-4,21, 0,20,4,21, 3,25,0,25, -3,25,-4,21],'#1c120c');
 fillp([-8,26, 0,29,8,26, 6,35,0,35, -6,35,-8,26],'#1c120c');dots([[-13,22],[13,22],[-10,27],[10,27],[-15,18],[15,18]],'#3a2419');
 /* braços: porta-guardanapo numa mão, joinha na outra */
 const arm=(x1,y1,cx,cy,x2,y2)=>{hose(x1,y1,cx,cy,x2,y2,11);hose(x1,y1,cx,cy,x2,y2,6);g.strokeStyle='#c4875f';g.stroke();const mx=(x1+cx)/2,my=(y1+cy)/2;hose(x1,y1,(x1+mx)/2,(y1+my)/2,mx,my,15);hose(x1,y1,(x1+mx)/2,(y1+my)/2,mx,my,9);g.strokeStyle='#fbf8f0';g.stroke();el(mx,my,7,4,'#2f6b4a',Math.atan2(cy-y1,cx-x1)+1.57,2)};
 const ax=-52-thr*18,ay=46-thr*36+b*.6;arm(-22,34,-52,64,ax,ay);
 box(ax-19,ay-24,36,38,11,'#232327');box(ax-11,ay-18,20,5,2,'#fffaf0');el(ax-1,ay-2,13,7,'#3a3a40',0,2);glove(ax+2,ay+15,9);
 const rx=48,ry=12+b;arm(22,34,56,48,rx,ry);box(rx-9,ry-7,18,17,6,'#c4875f');box(rx-6,ry-20,8,17,4,'#c4875f');for(let i=0;i<3;i++)hose(rx-1,ry-2+i*4.5,rx+4,ry-2+i*4.5,rx+8,ry-2+i*4.5,1.6);
 if(mad){ /* tanque porta-guardanapo */
  for(let i=-2;i<=2;i++)path([i*17-9,74, i*19-16,52+Math.sin(t*8+i)*4,i*20,50, i*19+16,54,i*17+9,74],'#fffaf0',2.5);
  path([-58,70, 0,60,58,70, 66,112,56,118, 0,124,-56,118, -66,112,-58,70],'#2b2b31');hose(-44,74,0,68,44,74,4);g.strokeStyle='#777d8a';g.stroke();
  eyes(20,88,9,'',-3);path([-30,103, 0,98,30,103, 20,117,0,117, -20,117,-30,103],'#7d1f1a',3);for(let i=-2;i<=2;i++)path([i*10-5,102, i*10,101,i*10+5,102, i*10+2,108,i*10,111, i*10-2,108,i*10-5,102],'#fffaf0',1.5);
  for(const d of[-1,0,1]){const wx=d*44;el(wx,124,15,15,'#4a3a32');for(let k=0;k<4;k++){const a=t*7+k*1.571;hose(wx,124,wx+Math.cos(a)*6,124+Math.sin(a)*6,wx+Math.cos(a)*12,124+Math.sin(a)*12,3)}el(wx,124,4,4,GOLD,0,2)}
  el(38,-44,5,9,'#9fd4e8',.4,2)}
 g.restore()}
function bunting(y,sp){each(sp,150,(x,n)=>{hose(x,y,x+75,y+30,x+150,y,1.5);for(let i=1;i<7;i++){const u=i/7,px=x+150*u,py=y+60*u*(1-u);path([px-6,py, px,py,px+6,py, px+3,py+6,px,py+13+Math.sin(t*5+i)*1.5, px-3,py+6,px-6,py],[RED,GOLD,TEAL,CR][(i+n)%4],1.5)}})}
function person(x,y,n){const bob=Math.abs(Math.sin(t*4+n))*3;hose(x-4,y-14,x-5,y-6,x-6,y,4);hose(x+4,y-14,x+5,y-6,x+6,y,4);box(x-9,y-34-bob,18,22,7,[RED,TEAL,GOLD,'#5b4a86'][n%4]);el(x,y-42-bob,9,9,['#c98a5e','#a8694a','#d9a27a'][n%3]);path([x-9,y-44-bob, x-10,y-56-bob,x,y-53-bob, x+11,y-55-bob,x+9,y-44-bob, x,y-49-bob,x-9,y-44-bob],INK,1);dots([[x-4,y-42-bob],[x+2,y-42-bob]],INK)}
function bus(x){const y=H-112+Math.sin(t*18);box(x,y,132,46,12,'#e7d3a1');box(x,y+26,132,12,0,RED);for(let i=0;i<5;i++){box(x+9+i*24,y+7,18,16,4,'#2f5a66');if(i%2===0)el(x+18+i*24,y+18,5,5,'#c98a5e',0,1.5)}txt('VER-O-PESO',x+66,y+33,10,CR,'Chewy',false);for(const d of[24,108]){el(x+d,y+47,11,11,INK);el(x+d,y+47,4,4,'#9b8676',0,1)}}
/* cenários */
function hills(y,col,sp,amp){const o=t*sp%180;g.beginPath();g.moveTo(-200,H);for(let x=-180-o;x<W+200;x+=90){g.lineTo(x,y);g.quadraticCurveTo(x+45,y-amp,x+90,y)}g.lineTo(W+300,H);g.closePath();ink(col,3)}
function sun(x,y,r){g.save();g.translate(x,y);for(let i=0;i<12;i++){const a=i*.524+t*.3;hose(Math.cos(a)*(r+7),Math.sin(a)*(r+7),Math.cos(a)*(r+12),Math.sin(a)*(r+12),Math.cos(a)*(r+18),Math.sin(a)*(r+18),5)}el(0,0,r,r,'#f2bd3c');eyes(r*.33,-r*.12,r*.25,'',-2);hose(-r*.45,r*.3,0,r*.75,r*.45,r*.3,3.5);g.restore()}
function cloud(x,y,s){g.save();g.translate(x,y);g.scale(s,s);path([-44,8, -48,-12,-24,-10, -18,-32,6,-20, 30,-30,32,-8, 52,-6,44,8, 0,16,-44,8],'#fbf0cf',3);g.restore()}
function each(sp,step,fn){const o=t*sp,first=Math.floor(o/step);for(let i=-1;i<=Math.ceil(W/step)+1;i++){const n=first+i;fn(n*step-o,((n%97)+97)%97)}}
function window_(x,y){box(x,y,17,20,7,'#2f5a66');hose(x+8,y+2,x+8,y+10,x+8,y+18,2);hose(x+1,y+10,x+8,y+10,x+16,y+10,2)}
function house(x,h,n){const y=H-62-h,col=['#d9a441','#c9664f','#5f9a8f','#e7d3a1','#8c6f9e'][n%5];box(x,y,78,h,4,col);path([x-7,y+2, x+39,y-24,x+39,y-36, x+39,y-24,x+85,y+2, x+39,y-2,x-7,y+2],'#9a4128');
 for(let k=0;k<3;k++)hose(x+12+k*20,y-6-k%2*5,x+16+k*20,y-9,x+20+k*20,y-6,2);
 window_(x+10,y+12);window_(x+50,y+12);box(x+30,H-92,20,30,9,'#6b3b26');el(x+45,H-76,2,2,GOLD,0,2);
 for(let k=0;k<5;k++)for(let j=0;j<2;j++)if(n%2)el(x+12+k*13,H-72+j*7,2.5,2.5,'#e9dfc4',0,1);for(const a of[18,58]){box(x+a-12,y+31,24,7,2,'#8a3b22');for(let k=0;k<3;k++)el(x+a-7+k*7,y+29,3.5,3.5,k%2?PINK:RED,0,1)}if(n%3===0){box(x+8,y+h*.45,62,15,3,CR);txt(['AÇAÍ','TACACÁ','CHOPP DE FRUTA'][n%9/3|0],x+39,y+h*.45+8,11,INK,'Chewy',false)}}
function market(x){const y=H-150;box(x,y,190,70,3,'#8fa9b5');for(let k=0;k<6;k++)box(x+12+k*29,y+20,18,36,9,'#35505e');box(x-6,y-12,202,15,3,'#5f7f91');
 for(const d of[0,52,120,172]){box(x+d,y-52,18,42,3,'#8fa9b5');path([x+d-5,y-50, x+d+6,y-64,x+d+9,y-88, x+d+12,y-64,x+d+23,y-50, x+d+9,y-46,x+d-5,y-50],'#4c6b80');hose(x+d+9,y-88,x+d+9,y-94,x+d+9,y-100,3);el(x+d+9,y-32,4,6,'#35505e',0,2)}
 txt('VER-O-PESO',x+95,y+9,13,CR,'Rye')}
function boat(x,y,n){g.save();g.translate(x,y+Math.sin(t*2+n)*3);g.rotate(Math.sin(t*1.6+n)*.04);hose(0,0,0,-30,0,-62,4);path([3,-58, 36,-38,30,-12, 16,-18,3,-12],n%2?'#e7d3a1':'#c9664f');path([-32,-6, 0,2,34,-8, 24,14,0,14, -22,14,-32,-6],n%2?'#3f7f77':'#9a4128');hose(-22,3,0,8,26,2,2);g.restore()}
