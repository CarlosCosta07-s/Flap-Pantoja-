function scenery(){const bossy=stage==='boss',rain=!bossy&&prog>.55;
 const sk=g.createLinearGradient(0,0,0,H);sk.addColorStop(0,bossy?'#6d3b5c':rain?'#5d7480':'#77aaa6');sk.addColorStop(.75,bossy?'#e8904a':rain?'#a9b6ac':'#e9ddb0');g.fillStyle=sk;g.fillRect(-10,-10,W+20,H+20);
 g.globalAlpha=.09;g.fillStyle=CR;for(let i=0;i<14;i++){const a=i*.449+t*.05;g.beginPath();g.moveTo(W/2,H*.62);g.arc(W/2,H*.62,900,a,a+.2);g.fill()}g.globalAlpha=1;
 if(!rain)sun(W*.2,bossy?H*.3:120,28);
 each(5,260,(x,n)=>{g.globalAlpha=.5;cloud(x+60,200+n*31%70,.5);g.globalAlpha=1});
 each(10,170,(x,n)=>cloud(x,95+n*53%150,.7+n%3*.18));
 if(rain)each(16,110,(x,n)=>{g.globalAlpha=.9;cloud(x,45+n%2*22,1.5);g.globalAlpha=1});
 if(!bossy){
  hills(H-215,'#86a68a',8,46);
  each(16,64,(x,n)=>{const h=40+n*29%70,far=prog>.5?'#b9897a':'#9bb59a';box(x,H-175-h,34,h+60,3,far);for(let k=0;k<3;k++)box(x+8,H-165-h+k*18,6,8,2,'#4d6b66')});
  if(prog>.72)market(W-(prog-.72)*900);
  each(12,230,(x,n)=>{const h=H-285;box(x+90,h,22,90,3,'#cfae86');path([x+86,h+2, x+101,h-8,x+101,h-34, x+101,h-8,x+116,h+2, x+101,h-2,x+86,h+2],'#9a4128');el(x+101,h+22,7,7,CR,0,2);hose(x+101,h+17,x+101,h+22,x+105,h+23,1.5)});
  hills(H-130,'#5f8a54',28,34);
  each(55,92,(x,n)=>{if(n%4===3){hose(x+38,H-62,x+34,H-100,x+38,H-140,11);for(const[a,b,r]of[[12,-150,26],[62,-150,26],[38,-176,32]])el(x+a,H+b,r,r*.85,'#4f7d3f');for(const a of[20,45,60])el(x+a,H-140+a%9,5,7,GOLD,.3,2)}else house(x+6,60+n*37%55,n)});
  each(90,210,(x,n)=>{hose(x,H-62,x,H-170,x,H-265,7);hose(x-20,H-250,x,H-250,x+20,H-250,5);hose(x,H-250,x+105,H-205,x+210,H-250,2);hose(x+18,H-250,x+105,H-222,x+192,H-250,2);
   for(let k=0;k<2;k++)el(x+28+k*26+n%3*9,H-243+k*11,6,5,'#2b2b30',0,1.5);if(n%2){const kx=x+90,ky=H-330+Math.sin(t*3+n)*9;hose(kx,ky+18,kx-30,ky+60,x,H-250,1.5);path([kx,ky-18, kx+8,ky-9,kx+16,ky, kx+8,ky+9,kx,ky+18, kx-8,ky+9,kx-16,ky, kx-8,ky-9,kx,ky-18],n%4===1?RED:GOLD,2.5);hose(kx,ky+18,kx+14,ky+30,kx+6,ky+46,2)}})
 
  bunting(H-258,55);each(75,120,(x,n)=>person(x+40,H-52,n));bus(W+120-((t*105)%(W+700)));each(100,175,(x,n)=>{path([x,H-50, x+4,H-70,x+10,H-58, x+14,H-78,x+20,H-58, x+28,H-70,x+30,H-50, x+15,H-48,x,H-50],'#4f7d3f',2);el(x+14,H-64,3,3,n%2?PINK:GOLD,0,1.5)})
 }else{
  hills(H-235,'#35604d',4,30);hills(H-222,'#2b4c40',7,18);
  g.fillStyle='#8a7a52';g.fillRect(-10,H-214,W+20,160);hose(-10,H-214,W/2,H-214,W+10,H-214,3);
  each(30,75,(x,n)=>{for(let k=0;k<3;k++){const y=H-198+k*34,a=x+(k*31)%60;hose(a,y,a+14,y-7+Math.sin(t*3+n+k)*3,a+28,y,2.5)}});
  each(8,260,(x,n)=>{g.save();g.translate(x+120,H-205);g.scale(.45,.45);boat(0,0,n+1);g.restore()});each(22,190,(x,n)=>boat(x+60,H-170,n));each(14,210,(x,n)=>{const bx=x+90,by=80+n*41%90+Math.sin(t*3+n)*8,w=Math.sin(t*6+n)*5;hose(bx-12,by+w,bx-5,by-7,bx,by,3);hose(bx,by,bx+5,by-7,bx+12,by+w,3)});
  each(34,440,x=>market(x+110));
  each(65,135,(x,n)=>{const y=H-62;hose(x+45,y,x+45,y-35,x+45,y-68,5);path([x+4,y-60, x+45,y-105,x+86,y-60, x+66,y-68,x+45,y-60, x+24,y-68,x+4,y-60],n%2?RED:TEAL);box(x+14,y-32,64,32,5,'#8a5a34');hose(x+16,y-20,x+46,y-20,x+76,y-20,2);
   for(let k=0;k<4;k++)el(x+24+k*14,y-36,8,7,k%2?'#4b1a55':GOLD,0,2);box(x+88,y-20,26,20,6,'#b98a4a');hose(x+90,y-13,x+101,y-10,x+112,y-13,2);for(let k=0;k<6;k++)el(x+92+k*4,y-22-k%2*4,3.5,3.5,'#3f1248',0,1);person(x+124,H-52,n+2)});
  bunting(H-262,34);
 }
 g.fillStyle=bossy?'#7a6658':'#5e4a3e';g.fillRect(-10,H-62,W+20,80);hose(-10,H-62,W/2,H-62,W+10,H-62,6);
 if(bossy){for(let r=0;r<3;r++)each(140,38,x=>el(x+r*19,H-48+r*18,15,6,'#9b8676',0,2))}else{each(140,80,x=>box(x,H-35,42,7,3,GOLD));each(140,38,x=>el(x,H-58,14,3,'#a58a70',0,1.5))}
 if(rain){g.strokeStyle='#e4f4ffaa';g.lineWidth=2;for(let i=0;i<55;i++){const x=(((i*83-t*190)%W)+W)%W,y=(i*137+t*620)%H;g.beginPath();g.moveTo(x,y);g.lineTo(x-4,y+14);g.stroke()}}
}
function molusco(x,y,s){g.save();g.translate(x,y);g.scale(s,s);for(let i=0;i<6;i++){const a=-30+i*12,ex=a*1.7+Math.sin(t*4+i)*8;hose(a*.6,14,a*1.4,36,ex,48,13);hose(a*.6,14,a*1.4,36,ex,48,7);g.strokeStyle='#c9566a';g.stroke()}
 el(0,-6,31,36,'#c9566a');eye(-11,-8,11);eye(11,-8,11);el(0,13,9,4,INK);box(-13,-56,26,20,3,INK);box(-21,-39,42,7,3,INK);hose(-25,4,0,18,24,26,9);el(9,21,6,6,GOLD);g.restore()}
function pastor(x,y,s){g.save();g.translate(x,y);g.scale(s,s);box(-26,14,52,44,16,'#5b4a86');g.beginPath();g.moveTo(-6,16);g.lineTo(6,16);g.lineTo(0,46);g.closePath();ink(GOLD,2);
 el(0,-10,27,28,'#c98f63');el(0,-31,22,9,'#ddd6c8');eye(-9,-12,8);eye(9,-12,8);el(0,6,10,7+Math.abs(Math.sin(t*9))*3,'#5a1f2e');const a=Math.sin(t*5)*8;hose(-22,26,-50,20,-44,-14+a);glove(-44,-14+a,9);box(20,22,24,30,3,'#8a3b22');g.restore()}
function thing(o){const{x,y}=o,col=o.pink?PINK:null;
 if(o.k==='tree'){for(const[y0,y1,d]of[[-20,y-o.gap/2,-1],[y+o.gap/2,H-60,1]]){box(x-17,y0,34,y1-y0,8,'#8a5a34');const e=d<0?y1:y0;el(x-20,e+d*24,24,22,'#5d7f3a');el(x+20,e+d*24,24,22,'#5d7f3a');el(x,e+d*30,31,28,'#6c9143');eye(x-9,e+d*28);eye(x+9,e+d*28);hose(x-13,e+d*28-13,x-6,e+d*28-9,x-2,e+d*28-8,3)}return}
 g.save();g.translate(x,y);
 if(o.k==='mango'){g.rotate(Math.sin(o.a)*.4);el(0,0,14,17,col||GOLD,.4);el(5,-17,8,4,'#5d7f3a',-.5,2);eye(-5,-2,5);eye(5,-2,5);hose(-5,9,0,6,5,9,2.5)}
 else if(o.k==='bird'){const w=Math.sin(o.a*5)*14;el(8,-6+w/2,18,7,'#3a3a40',-.4-w/30);el(0,0,19,15,col||'#2b2b30');el(-17,-9,10,10,col||'#8d8178');g.beginPath();g.moveTo(-25,-10);g.lineTo(-40,-3);g.lineTo(-23,-3);g.closePath();ink(GOLD,2);eye(-19,-12,5)}
 else if(o.k==='nap'){g.rotate(o.a);box(-13,-13,26,26,4,col||'#fffaf0');hose(-13,13,0,4,13,-13,2)}
 else if(o.k==='disp'){box(-18,-20,36,40,11,col||'#3a3a40');box(-10,-14,20,5,2,'#fffaf0');eye(-6,2,5);eye(6,2,5)}
 else if(o.k==='ammo'){g.rotate(Math.sin(o.a)*.12);box(-15,-16,30,32,6,'#8a4a26');for(let i=0;i<3;i++){box(-10+i*8,-10,5,19,2,GOLD);el(-7+i*8,-11,2.5,2.5,'#fff0a6',0,1)}txt('+3',0,12,10,CR,'Chewy',false)}
 else{const m=o.k==='mani';g.translate(0,Math.sin(o.a)*6);el(0,0,31,31,CR);g.beginPath();g.arc(0,2,20,0,Math.PI);g.closePath();ink(m?'#8a3b22':'#eee6d4');el(-7,0,8,7,m?'#4d5a25':'#5a1a5e');el(8,-1,9,8,m?'#4d5a25':'#5a1a5e');txt(m?'maniçoba':'açaí',0,35,13,CR,'Chewy')}
 g.restore()}
function sunburst(cx,cy,a,b){g.fillStyle=a;g.fillRect(0,0,W,H);g.fillStyle=b;for(let i=0;i<14;i++){const an=i/14*6.283+t*.08;g.beginPath();g.moveTo(cx,cy);g.arc(cx,cy,900,an,an+.22);g.fill()}}
function lines_(s,max){const o=[''];for(const w of s.split(' ')){const n=(o[o.length-1]+' '+w).trim();g.measureText(n).width>max?o.push(w):o[o.length-1]=n}return o}
function card(y,h){box(14,y,W-28,h,8,CR);g.strokeStyle=INK;g.lineWidth=1.5;g.strokeRect(21,y+7,W-42,h-14)}
