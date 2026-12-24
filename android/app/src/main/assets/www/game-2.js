const add=o=>things.push(Object.assign({vx:0,vy:0,a:0,r:16},o));
function flySpawn(){const k=Math.random(),n=Math.floor(prog*40);
 if(n%13===6&&!mode){const m=Math.random()<.5?'mani':'big';add({k:m,x:W+40,y:H*.45,vx:-130,r:24});spawn=1.3;return}
 if(k<.45){const y=130+Math.random()*(H-340);add({k:'tree',x:W+50,y,gap:mode==='big'?190:220,vx:-140,r:26});if(Math.random()<.7)add({k:'mango',x:W+50,y,vx:-140,pink:true});spawn=1.7}
 else if(k<.72){add({k:'bird',x:W+40,y:p.y,base:p.y,vx:-190,pink:Math.random()<.35,r:18});spawn=1.1}
 else{for(let i=0;i<3;i++)add({k:'mango',x:60+Math.random()*260+i*40,y:-30-i*90,vx:-60,vy:150,pink:i===1});spawn=1.4}}
function onBaron(x,y,r){const k=boss.ph===1?1.9:1.75,hit=(dx,dy,rr_)=>Math.hypot(x-(boss.x+dx*k),y-(boss.y+dy*k))<rr_*k+r;return hit(0,-30,25)||hit(0,32,23)||(boss.ph===2&&(hit(-26,80,24)||hit(26,80,24)))}
function update(dt){
 if(state==='paused')return;
 t+=dt;iris=Math.max(0,iris-dt);shake=Math.max(0,shake-dt);
 if(state==='talk')chars=Math.min(lines[li][1].length,chars+dt*55);
 for(const q of fx){q.x+=q.vx*dt;q.y+=q.vy*dt;q.vy+=420*dt;q.l-=dt}fx=fx.filter(q=>q.l>0);
 for(const q of pops){q.y-=35*dt;q.l-=dt}pops=pops.filter(q=>q.l>0);
 music(dt);if(state!=='fly'&&state!=='boss')return;
 clock+=dt;inv-=dt;cool-=dt;beam-=dt;
 const gv=mode==='mani'?-1:1;p.v+=920*gv*dt;p.y+=p.v*dt;
 if(p.y>H-80){p.y=H-80;p.v=-320;gv>0&&hurt()}if(p.y<40){p.y=40;p.v=gv<0?320:0;gv<0&&hurt()}
 if(mode&&(modeT-=dt)<0){mode='';inv=1.2;say('PASSOU O EFEITO',W/2,120,CR)}
 if(state==='fly'){
  prog+=dt/40;spawn-=dt;if(spawn<=0&&prog<.95)flySpawn();
  ammoSpawnTimer-=dt;if(ammoPickupsLeft>0&&ammoSpawnTimer<=0){add({k:'ammo',x:W+34,y:105+Math.random()*(H-250),vx:-118,r:19});ammoPickupsLeft--;ammoSpawnTimer=6.1+Math.random()*1.2}
  for(const s of shots){s.x+=s.vx*dt;s.y+=s.vy*dt;s.l-=dt;const target=things.find(o=>!o.dead&&o.k==='bird'&&Math.hypot(o.x-s.x,o.y-s.y)<o.r+8);if(target){target.dead=true;s.dead=true;boom(target.x,target.y,GOLD,8);say('ACERTO!',target.x,target.y,GOLD)}}
  shots=shots.filter(s=>!s.dead&&s.l>0&&s.x<W+20);
  if(prog>=1){stageClearMusic();talk('mid',startBoss);return}
 }else{
  bossAmmoTimer-=dt;if(bossAmmoTimer<=0){add({k:'ammo',x:W+34,y:105+Math.random()*(H-250),vx:-105,r:19});bossAmmoTimer=5.2+Math.random()*1.5}
  const b=boss;b.t+=dt;b.flash-=dt;b.cd-=dt;const ph=b.hp>b.max/2?1:2;
  if(ph!==b.ph){b.ph=ph;things=[];shake=.8;say('FASE 2: TANQUE DE GUARDANAPO!',W/2,H*.2,RED);boom(b.x,b.y,CR,60);tone(70,1,'sawtooth',300,.1);b.cd=2;b.n=0;inv=Math.max(inv,1.5)}
  const sc=ph===1?1.9:1.75;
  b.x+=(W-(ph===1?88:96)+(ph===2?Math.sin(b.t*1.3)*22:0)-b.x)*Math.min(1,dt*2);
  b.y=(ph===1?H-258:H-278)+Math.sin(b.t*(ph===1?1.1:1.7))*(ph===1?70:50);
  if(onBaron(p.x,p.y,8))hurt();
  if(b.cd<=0&&b.x<W){b.n++;const hx=b.x-52*sc,hy=b.y+22*sc,a=Math.atan2(p.y-hy,p.x-hx);
   const nap=(an,sp,pink)=>add({k:'nap',x:hx,y:hy,vx:Math.cos(an)*sp,vy:Math.sin(an)*sp,pink,r:14});
   if(ph===1){if(b.n%5===0){say('CHUVA DE PORTA-GUARDANAPO!',W/2,110,RED);for(let i=0;i<3;i++)add({k:'disp',x:35+i*62+Math.random()*25,y:-40-i*90,vy:230,r:18,pink:i===1});b.cd=2}
    else if(b.n%2){nap(a,185,b.n%3===0);b.cd=1.05}else{for(let i=-1;i<=1;i++)nap(a+i*.3,165,i===0);b.cd=1.45}}
   else{if(b.n%3===1){say('PAREDÃO!',W/2,110,RED);const gap=110+Math.random()*(H-330),safe=gap+40;for(let y=30;y<H-70;y+=38)if(Math.abs(y-safe)>88)add({k:'nap',x:W+20,y,vx:-150,pink:false,r:14});add({k:'nap',x:W+20,y:safe,vx:-150,pink:true,r:14});b.cd=2.7}
    else if(b.n%3===2){for(let i=-2;i<=2;i++)nap(a+i*.3,170,i===0);b.cd=1.4}else{for(let i=0;i<4;i++)add({k:'disp',x:30+i*55+Math.random()*25,y:-40-i*75,vy:250,r:18,pink:i===2});b.cd=1.9}}
   throwT=t;tone(140,.14,'triangle',320)}
  
  if(beam>0&&Math.abs(b.y-p.y)<150){b.hp-=20*dt;b.flash=.05}
  for(const s of shots){s.x+=s.vx*dt;s.y+=s.vy*dt;s.l-=dt;if(onBaron(s.x,s.y,6)){s.dead=true;b.hp-=s.damage||10;meter=Math.min(1,meter+.005);b.flash=.08;boom(s.x,s.y,GOLD,8)}}
  shots=shots.filter(s=>!s.dead&&s.l>0&&s.x<W+20);
  if(b.hp<=0){boom(b.x,b.y,CR,70);tone(300,1,'square',1400,.08);stageClearMusic();talk('end',()=>go('win'));return}
 }
 for(const o of things){o.x+=o.vx*dt;o.y+=o.vy*dt;o.a+=dt*4;if(o.k==='bird')o.y=o.base+Math.sin(o.a*1.6)*45;if(o.dead)continue;
  if(beam>0&&o.k!=='tree'&&o.x>p.x&&Math.abs(o.y-p.y)<50&&o.k!=='mani'&&o.k!=='big'){o.dead=true;boom(o.x,o.y,'#b6e34a',6);continue}
  if(o.k==='tree'){if(Math.abs(o.x-p.x)<38&&(p.y-16<o.y-o.gap/2||p.y+18>o.y+o.gap/2)){if(mode==='big'){o.dead=true;boom(o.x,p.y,'#5d7f3a',30);say('CRÁS!',o.x,p.y)}else hurt()}continue}
  if(Math.hypot(o.x-p.x,o.y-p.y)<o.r+(mode==='big'?38:20)){
   if(o.k==='ammo'){o.dead=true;const gained=Math.min(3,12-ammo);ammo+=gained;say(gained?`+${gained} MUNIÇÃO`:'MUNIÇÃO CHEIA',o.x,o.y,GOLD);tone(520,.12,'square',880,.06)}
   else if(o.k==='mani'||o.k==='big'){mode=o.k;modeT=7;inv=1.2;o.dead=true;p.v=0;say(o.k==='mani'?'MANIÇOBA! TUDO AO CONTRÁRIO':'AÇAÍ TURBO! AMASSA TUDO',W/2,120);tone(440,.5,'square',1200)}
   else if(mode==='big'){o.dead=true;boom(o.x,o.y,GOLD)}else{hurt();o.dead=true}}}
 things=things.filter(o=>!o.dead&&o.x>-70&&o.x<W+120&&o.y<H+50&&o.y>-420);
}
