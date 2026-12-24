function draw(){
 g.save();if(shake>0)g.translate((Math.random()-.5)*14,(Math.random()-.5)*14);
 if(state==='menu'){sunburst(W/2,H*.45,'#b8432f','#cf5b3c');txt('FLAP',W/2,H*.12,66);txt('PANTOJA',W/2,H*.12+66,58,GOLD);txt('em "O Grande Roubo do Açaí"',W/2,H*.12+116,19,CR,'Chewy');hero(W*.27,H*.52+Math.sin(t*3)*10,1.45,-.1);baron(W*.74,H*.5,1.15,1);molusco(W*.66,H*.72,.8);card(H-126,62);txt('toca pra começar',W/2,H-95,24,INK,'Chewy',false)}
 else if(state==='talk'){const[w,s]=lines[li],y=H*.37;sunburst(W/2,y,'#3f7f77','#4d9087');
  if(w==='her')hero(W/2-24,y,2.7);if(w==='bos')baron(W/2,y-20,1.85,1);if(w==='mol')molusco(W/2,y,2.3);if(w==='pas')pastor(W/2,y,2.3);if(w==='nar'){txt('Flap Pantoja',W/2,y,40,GOLD)}
  card(H-236,196);if(w!=='nar'){box(30,H-254,240,36,18,RED);txt(NAME[w],150,H-236,16)}
  g.font='22px Chewy, "Comic Sans MS", cursive';let n=chars;lines_(s,W-76).forEach((l,i)=>{if(n>0){g.font='22px Chewy, "Comic Sans MS", cursive';g.textAlign='left';g.textBaseline='middle';g.fillStyle=INK;g.fillText(l.slice(0,n),36,H-192+i*27)}n-=l.length+1});txt('▶',W-48,H-62,18,RED,'Chewy',false)}
 else if(state==='win'){sunburst(W/2,H*.45,'#d89a2b','#e8b345');const sc=hits*2-Math.min(parries,8)*.5+Math.max(0,clock-90)/30,rank=sc<=0?'S':sc<=3?'A':sc<=6?'B':'C';txt('AÇAÍ SALVO!',W/2,H*.13,38);hero(W*.3,H*.36,1.5);baron(W*.72,H*.34,1.05);card(H*.6,170);txt(`tapas: ${parries}   apanhou: ${hits}`,W/2,H*.6+40,22,INK,'Chewy',false);txt(`tempo: ${Math.round(clock)}s`,W/2,H*.6+72,22,INK,'Chewy',false);txt('NOTA '+rank,W/2,H*.6+124,40,RED)}
 else{scenery();things.forEach(thing);
  if(stage==='boss'&&state!=='ready'){const b=boss;g.globalAlpha=b.flash>0?.6:1;baron(b.x,b.y,b.ph===1?1.9:1.75,b.ph);g.globalAlpha=1}
  shots.forEach(s=>{hose(s.x-13,s.y-s.vy*.028,s.x-7,s.y-s.vy*.014,s.x,s.y,3);el(s.x,s.y,5.5,5,GOLD,0,2)});
  if(beam>0){const y=p.y+12,w=26+Math.sin(t*50)*8;box(p.x+40,y-w,W,w*2,w,'#b6e34a');for(let i=0;i<8;i++){const x=p.x+60+((i*47+t*500)%300);el(x,y+Math.sin(x/15)*w*.6,6,6,GOLD,0,2)}}
  if(!(inv>0&&mode===''&&Math.floor(t*14)%2))hero(p.x,state==='ready'?p.y+Math.sin(t*4)*8:p.y,mode==='big'?1.8:1,Math.max(-.25,Math.min(.35,p.v/1000)),mode==='mani'?-1:1,inv>.7&&hits&&!mode&&beam<=0?'hurt':'');
  for(let i=0;i<4;i++){g.save();g.translate(26+i*27,H-24);el(0,0,11,13,i<hp?'#7b2a80':'#7a6b60');el(3,-13,7,3,'#5d7f3a',-.5,2);g.restore()}
  el(W-48,H-58,31,31,meter>=1?'#b6e34a':CR);g.beginPath();g.moveTo(W-48,H-58);g.arc(W-48,H-58,28,-1.57,-1.57+meter*6.283);g.closePath();g.fillStyle='#b6e34a';g.fill();txt(meter>=1?'JAMBU!':'jambu',W-48,H-58,meter>=1?16:13,meter>=1?CR:INK,'Chewy',meter>=1);
  if((state==='fly'||state==='boss')&&ammo>0){el(W-48,H-140,30,30,RED,0,3);txt('ATIRAR',W-48,H-140,11,CR,'Chewy',false);txt(String(ammo),W-48,H-180,13,GOLD,'Chewy',false)}
  if(stage==='fly'){box(70,20,210,14,7,CR);if(prog>.02){g.fillStyle=RED;g.beginPath();g.roundRect(73,23,204*Math.min(1,prog),8,4);g.fill()}txt('Ananindeua',98,48,14,CR,'Chewy');txt('Belém',260,48,14,CR,'Chewy')}
  else{box(70,20,210,16,8,CR);g.fillStyle=RED;g.beginPath();g.roundRect(73,23,Math.max(0,204*boss.hp/boss.max),10,5);g.fill();txt('BARÃO GUARDANAPO',175,50,13)}
  if(state==='ready'){card(H*.6,124);txt(stage==='fly'?'BATE AS ORELHAS!':'ALINHA E METE CHUMBO',W/2,H*.6+34,20,RED);txt('toque = voar  •  ATIRAR = gastar munição',W/2,H*.6+68,16,INK,'Chewy',false);txt('tapa pega de mais longe quando toca',W/2,H*.6+95,17,INK,'Chewy',false)}
  if(state==='dead'){g.fillStyle='#1c120ccc';g.fillRect(0,0,W,H);card(H*.16,H*.6);txt('LEVOU O FARELO!',W/2,H*.16+44,28,RED);stage==='boss'?baron(W/2,H*.42,1.1):molusco(W/2,H*.42,1.6);txt(stage==='boss'?'"Vai limpar essa boca!"':'"O açaí é meu, parente!"',W/2,H*.62,22,INK,'Chewy',false);txt('toca pra tentar de novo',W/2,H*.7,19,TEAL,'Chewy',false)}
 }
 fx.forEach(q=>el(q.x,q.y,q.r,q.r,q.col,0,2));pops.forEach(q=>txt(q.s,q.x,q.y,24,q.col));
 if(state==='paused'){g.fillStyle='#1c120cdd';g.fillRect(0,0,W,H);card(H*.31,156);txt('PAUSADO',W/2,H*.31+38,32,RED);txt('toque para continuar',W/2,H*.31+82,20,INK,'Chewy',false);txt('P ou Esc também retoma',W/2,H*.31+116,16,TEAL,'Chewy',false)}
 g.restore();
 if(state==='fly'||state==='boss'||state==='paused'){el(W-82,68,17,17,'#1c120caa',0,2);txt(state==='paused'?'▶':'Ⅱ',W-82,68,17,CR,'Chewy',false)}
 txt(mute?'sem som':'som',W-30,state===stage||state==='ready'?68:22,13,CR,'Chewy');
 for(let i=0;i<60;i++){g.fillStyle=i%2?'#1c120c55':'#fff5d955';g.fillRect(Math.random()*W,Math.random()*H,1.6,1.6)}
 if(Math.random()<.08){g.fillStyle='#1c120c55';g.fillRect(Math.random()*W,0,1,H)}
 const v=g.createRadialGradient(W/2,H/2,H*.28,W/2,H/2,H*.7);v.addColorStop(0,'#0000');v.addColorStop(1,'#1c0e0699');g.fillStyle=v;g.fillRect(0,0,W,H);
 if(iris>0){g.fillStyle=INK;g.beginPath();g.rect(0,0,W,H);g.arc(W/2,H/2,Math.max(1,(1-iris/.6)*H*.75),0,7,true);g.fill()}
}
things=[];shots=[];fx=[];pops=[];
let last=performance.now();
(function loop(n){const dt=Math.max(0,Math.min(.033,(n-last)/1000||0));last=n;update(dt);draw();requestAnimationFrame(loop)})(last);
if('serviceWorker' in navigator&&location.protocol!=='file:')window.addEventListener('load',()=>navigator.serviceWorker.register('./sw.js').catch(()=>{}));
