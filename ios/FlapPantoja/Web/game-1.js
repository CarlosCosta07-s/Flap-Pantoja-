
const c=document.getElementById('c'),g=c.getContext('2d'),W=360,INK='#1c120c',CR='#f4e4bc',RED='#b8432f',TEAL='#3f7f77',GOLD='#e0a526',PINK='#ff6fae';let H=640;
function fit(){const vw=(document.body.clientWidth||innerWidth)-32,vh=document.body.clientHeight||innerHeight;H=Math.max(560,Math.min(780,W*vh/vw));const s=Math.min(vw/W,vh/H),d=Math.min(2,devicePixelRatio||1);c.style.width=W*s+'px';c.style.height=H*s+'px';c.width=W*s*d;c.height=H*s*d;g.setTransform(s*d,0,0,s*d,0,0)}
addEventListener('resize',fit);addEventListener('orientationchange',fit);if(window.visualViewport)visualViewport.addEventListener('resize',fit);fit();
let flapT=-9,throwT=-9,mood_='';
let ac,mute=false,mt=0,note=0;
function tone(f,d,type='square',to,vol=.05){if(mute||!ac)return;const o=ac.createOscillator(),v=ac.createGain(),n=ac.currentTime;o.type=type;o.frequency.setValueAtTime(f,n);if(to)o.frequency.exponentialRampToValueAtTime(to,n+d);v.gain.setValueAtTime(vol,n);v.gain.exponentialRampToValueAtTime(.001,n+d);o.connect(v).connect(ac.destination);o.start(n);o.stop(n+d)}
const BASS=[98,147,123,147,110,165,139,165],MEL=[392,0,494,587,0,523,440,0,370,440,0,523,494,0,392,0];
function music(dt){if(!['fly','boss'].includes(state))return;mt-=dt;if(mt<0){mt=state==='boss'?.16:.2;tone(BASS[(note>>1)%8],.12,'triangle',0,note%2?.02:.07);if(MEL[note%16])tone(MEL[note%16],.1,'square',0,.018);note++}}
function stageClearMusic(){if(!ac||mute)return;const seq=[392,494,587,659,587,523,494,587,659,784];const start=ac.currentTime;seq.forEach((f,i)=>{const o=ac.createOscillator(),v=ac.createGain(),at=start+i*.14;o.type=i%3===0?'triangle':'square';o.frequency.setValueAtTime(f,at);v.gain.setValueAtTime(.0001,at);v.gain.linearRampToValueAtTime(.045,at+.012);v.gain.exponentialRampToValueAtTime(.0001,at+.125);o.connect(v).connect(ac.destination);o.start(at);o.stop(at+.13)})}

const TALK={
intro:[['nar','Ananindeua, duas da tarde. Pantoja termina a sobremesa em paz.'],['mol','Eu, Presidente Molusco, decreto: todo o açaí agora é MEU! Tenho oito braços e nenhuma vergonha!'],['pas','IRMÃO PANTOJA! Sou o Pastor Júnior Trovão. Sonhei contigo depois de uma cuia de tacacá!'],['her','Égua, pastor. Eu nem sei voar.'],['pas','Bate as orelhas com fé! O que for ROSA, tu dá um TAPA: toca quando ele encostar em ti!']],
mid:[['nar','Ver-o-Peso. Cheiro de peixe frito e de encrenca.'],['bos','Sou o Barão Guardanapo, Ministro da Boca Limpa!'],['her','Mano, eu limpo na camisa.'],['bos','NA CAMISA?! Agora virou pessoal!']],
end:[['bos','Me rendo! O Molusco só me pagava em guardanapo...'],['mol','Traidor! Vou fugir nadando pela Baía do Guajará!'],['pas','GLÓRIA! Agora passa o dízimo... em farinha de tapioca.'],['her','Bora um açaí, Barão?'],['bos','Só se tiver guardanapo.']]};
const NAME={nar:'',mol:'Presidente Molusco',pas:'Pastor Júnior Trovão',her:'Pantoja',bos:'Barão Guardanapo'};

let state='menu',t=0,stamp=0,lines,li,chars,after,stage='fly',p,things,shots,fx,pops,prog,spawn,hp,inv,meter,mode,modeT,boss,cool,shake=0,iris=0,parries,hits,beam=0,clock=0,ammo=0,ammoPickupsLeft=0,ammoSpawnTimer=0,bossAmmoTimer=0;
const go=s=>{state=s;stamp=t;iris=.6};
let pausedFrom='';
function pauseGame(){if(state==='fly'||state==='boss'){pausedFrom=state;state='paused'}}
function resumeGame(){if(state==='paused'){state=pausedFrom||stage;pausedFrom=''}}
function talk(k,n){lines=TALK[k];li=0;chars=0;after=n;go('talk')}
function reset(s){stage=s;p={x:78,y:H*.45,v:0};things=[];shots=[];fx=[];pops=[];hp=4;inv=0;meter=0;mode='';modeT=0;cool=0;beam=0;spawn=1;ammoPickupsLeft=s==='fly'?5:0;ammoSpawnTimer=2.8;bossAmmoTimer=4.8;go('ready')}
const startFly=()=>{prog=0;parries=hits=clock=0;ammo=0;reset('fly')};
const startBoss=()=>{const savedAmmo=ammo;reset('boss');ammo=savedAmmo;boss={x:W+200,y:H-250,hp:240,max:240,ph:1,cd:1.8,t:0,flash:0,n:0}};
function say(s,x,y,col=GOLD){pops.push({s,x,y,col,l:.9})}
function boom(x,y,col,n=10){for(let i=0;i<n;i++)fx.push({x,y,vx:(Math.random()-.5)*320,vy:(Math.random()-.7)*320,l:.6,col,r:3+Math.random()*5})}
function flap(){flapT=t;const inv_=mode==='mani'?-1:1;p.v=-340*inv_;tone(180,.1,'sine',520,.09);fx.push({x:p.x-24,y:p.y+22*inv_,vx:-90,vy:50*inv_,l:.35,col:CR,r:9});
 for(const o of things)if(o.pink&&!o.dead&&Math.hypot((o.x-p.x)*.72,(o.y-p.y)*.78)<o.r+72){o.dead=true;parries++;meter=Math.min(1,meter+.25);inv=Math.max(inv,.35);p.v=-400*inv_;boom(o.x,o.y,PINK,16);say('TAPA!',o.x,o.y,PINK);tone(660,.18,'square',1500,.08);break}}
function superGo(){meter=0;beam=1.4;inv=Math.max(inv,1.6);say('TREMEDEIRA DE JAMBU!',W/2,H*.2,'#b6e34a');tone(80,1.4,'sawtooth',600,.08)}
function fireShot(){if((state!=='fly'&&state!=='boss')||ammo<=0||cool>0)return;ammo--;cool=.32;shotT=t;const dir=mode==='mani'?-1:1;shots.push({x:p.x+58,y:p.y+16*dir,vx:470,vy:0,l:.9,damage:10});tone(155,.07,'square',78,.055);}
function hurt(){if(inv>0)return;hp--;hits++;inv=1.3;shake=.35;say(['AI!','ÉGUA!','PAI D’ÉGUA NÃO!'][hits%3],p.x+30,p.y-40,RED);tone(200,.35,'sawtooth',45,.1);if(hp<=0)go('dead')}
function press(x,y){
 ac=ac||window.AudioContext&&new AudioContext();ac&&ac.resume();
 if(state==='paused'){resumeGame();return}
 if((state==='fly'||state==='boss')&&Math.hypot(x-(W-82),y-68)<19){pauseGame();return}
 if(x>W-52&&y<52){mute=!mute;return}
 const wait=t-stamp;
 if(state==='menu')talk('intro',startFly);
 else if(state==='talk'){if(wait<.25)return;const s=lines[li][1];if(chars<s.length)chars=s.length;else if(++li>=lines.length)after();else{chars=0;stamp=t;tone(330,.06)}}
 else if(state==='ready'){if(wait<.4)return;state=stage;flap()}
 else if(state==='fly'||state==='boss'){if(ammo>0&&Math.hypot(x-(W-48),y-(H-140))<39)fireShot();else if(meter>=1&&Math.hypot(x-(W-48),y-(H-58))<42)superGo();else flap()}
 else if(state==='dead'){if(wait>.8)stage==='fly'?startFly():startBoss()}
 else if(state==='win'&&wait>1.2)go('menu')}
c.addEventListener('pointerdown',e=>{e.preventDefault();const r=c.getBoundingClientRect();press((e.clientX-r.left)*W/r.width,(e.clientY-r.top)*H/r.height)});
addEventListener('keydown',e=>{if(e.repeat)return;if(e.code==='Escape'||e.code==='KeyP'){e.preventDefault();if(state==='paused')resumeGame();else pauseGame();return}if(e.code==='Space'){e.preventDefault();press(0,H/2)}if(e.code==='KeyF'||e.code==='Enter'){e.preventDefault();fireShot()}if(e.code==='KeyX'&&meter>=1&&state===stage)superGo()});

