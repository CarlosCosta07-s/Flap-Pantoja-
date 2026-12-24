function ink(fill,w=3.5){if(fill){g.fillStyle=fill;g.fill()}g.strokeStyle=INK;g.lineWidth=w;g.lineJoin=g.lineCap='round';g.stroke()}
function el(x,y,rx,ry,fill,rot=0,w){g.beginPath();g.ellipse(x,y,rx,ry,rot,0,7);ink(fill,w)}
function box(x,y,w,h,r,fill){g.beginPath();g.roundRect(x,y,w,h,r);ink(fill)}
function hose(x1,y1,cx,cy,x2,y2,w=7){g.beginPath();g.moveTo(x1,y1);g.quadraticCurveTo(cx,cy,x2,y2);g.strokeStyle=INK;g.lineWidth=w;g.lineCap='round';g.stroke()}
function glove(x,y,r=8){el(x,y,r,r*.9,'#fffaf0');el(x+r*.7,y-r*.6,r*.4,r*.4,'#fffaf0')}
function eye(x,y,r=7){el(x,y,r*.8,r,'#fffaf0',0,2);g.fillStyle=INK;g.beginPath();g.moveTo(x,y+1);g.arc(x,y+1,r*.6,.3,5.6);g.fill()}
function txt(s,x,y,size,col=CR,font='Rye',o=true){g.font=`${size}px ${font}, ${font==='Rye'?'Georgia, serif':'"Comic Sans MS", cursive, sans-serif'}`;g.textAlign='center';g.textBaseline='middle';const k=Math.min(1,(W-20)/g.measureText(s).width);g.save();g.translate(x,y);g.scale(k,k);if(o){g.strokeStyle=INK;g.lineWidth=size/4.5;g.lineJoin='round';g.strokeText(s,0,0);g.fillStyle=INK;g.fillText(s,2,3)}g.fillStyle=col;g.fillText(s,0,0);g.restore()}
function path(pts,fill,w){g.beginPath();g.moveTo(pts[0],pts[1]);for(let i=2;i<pts.length;i+=4)g.quadraticCurveTo(pts[i],pts[i+1],pts[i+2],pts[i+3]);g.closePath();ink(fill,w)}
const blink=o=>(t+o)%3.1<.13;
function eyes(dx,y,r,mood,look=0){for(const d of[-1,1]){const x=d*dx;if(mood==='hurt'){hose(x-5,y-5,x,y,x+5,y+5,3);hose(x+5,y-5,x,y,x-5,y+5,3)}else if(blink(dx))hose(x-6,y,x,y+4,x+6,y,3);else{el(x,y,r*.82,r,'#fffaf0',0,2.5);g.fillStyle=INK;g.beginPath();g.moveTo(x+look,y+1);g.arc(x+look,y+1,r*.55,.35,5.7);g.fill()}}}
let shotT=-9;
function fillp(pts,fill){g.beginPath();g.moveTo(pts[0],pts[1]);for(let i=2;i<pts.length;i+=4)g.quadraticCurveTo(pts[i],pts[i+1],pts[i+2],pts[i+3]);g.closePath();g.fillStyle=fill;g.fill()}
function dots(list,col){g.fillStyle=col;for(const[x,y]of list){g.beginPath();g.arc(x,y,.8,0,7);g.fill()}}
function shotgun(x,y){const k=Math.max(0,1-(t-shotT)*6);g.save();g.translate(x-k*9,y);g.rotate(-k*.2);
 path([-20,-3, -34,2,-36,15, -28,17,-18,8, -8,7,-2,5, -2,-3,-20,-3],'#8a4a26',3);hose(-30,11,-22,6,-14,3,1.5);
 box(-4,-7,22,13,3,'#565a63');hose(3,8,6,16,11,8,2.5);box(17,-8,38,6,2,'#8d949e');box(17,0,38,6,2,'#6d737d');box(24,6,19,8,4,'#8a4a26');for(let i=0;i<3;i++)hose(28+i*5,7,28+i*5,10,28+i*5,13,1.5);el(55,-5,2,3,INK);el(55,3,2,3,INK);
 if(k>.55){path([58,-1, 68,-18,78,-10, 74,-3,92,0, 74,4,80,14, 66,10,58,-1],'#ffd35a',2.5);el(66,-1,6,5,'#fffaf0',0,.1)}g.restore()}
/* Pantoja: cabeça voadora, óculos escuros e escopeta nos dentes */
function hero(x,y,s,tilt=0,flip=1,mood){g.save();g.translate(x,y);g.scale(s,s*flip);g.rotate(tilt);
 const kick=Math.max(0,1-(t-flapT)*5),fl=Math.sin(t*(12+kick*22))*(.35+kick*.4);g.scale(1-kick*.08,1+kick*.11);
 for(const d of[-1,1]){g.save();g.translate(d*22,1);g.rotate(d*(-.25+fl));el(d*9,-1,12,9,'#c58661');hose(d*4,0,d*10,-6,d*15,-2,2.5);g.restore()}
 path([-23,-12, -25,10,-19,20, -10,35,0,35, 10,35,19,20, 25,10,23,-12, 22,-32,0,-32, -22,-32,-23,-12],'#cf9069');
 fillp([-22,8, -19,30,0,35, 19,30,22,8, 16,28,0,29, -16,28,-22,8],'#9a6247');
 dots([[-19,14],[-17,19],[-15,23],[-12,26],[-18,23],[19,14],[17,19],[15,23],[12,26],[18,23],[-9,30],[9,30],[-13,30],[13,30]],'#3a2419');
 /* cabelo curto, franja caindo pro lado, laterais baixas */
 const h=Math.sin(t*9)*1.2-kick*2;
 path([-25,0, -30,-30,-18,-37+h, -8,-48+h,8,-43+h, 30,-42+h,28,-20, 29,-8,24,0, 21,-6,20,-19, 13,-18,9,-23, 7,-14,0,-12, 0,-20,-4,-17, -9,-12,-13,-14, -13,-19,-20,-20, -21,-9,-25,0],'#1f1410');
 g.strokeStyle='#5c4033';for(const[a,b,c_,d,e,f]of[[-14,-34,-4,-42,10,-37],[-6,-27,4,-32,16,-29],[-18,-25,-12,-30,-4,-30],[10,-38,20,-35,24,-26]]){g.beginPath();g.moveTo(a,b+h);g.quadraticCurveTo(c_,d+h,e,f+h);g.lineWidth=1.6;g.stroke()}
 fillp([-21,-10, -12,-16,-3,-11, -12,-12,-21,-7,-21,-9,-21,-10],INK);fillp([3,-11, 12,-16,21,-10, 21,-8,21,-7, 12,-12,3,-11],INK);
 /* óculos escuros */
 g.save();if(mood==='hurt'){g.rotate(.22);g.translate(1,3)}
 hose(-18,-4,-22,-5,-25,-3,3);hose(18,-4,22,-5,25,-3,3);hose(-4,-3,0,-7,4,-3,3);
 for(const d of[-1,1]){const cx=d*11;path([cx-9,-7, cx,-9,cx+9,-7, cx+9,6,cx,6, cx-9,6,cx-9,-7],'#141418',2.5);hose(cx-5,-3,cx-2,-5,cx+1,-5,2.2);g.strokeStyle='#cfe9ff';g.stroke();hose(cx-5,1,cx-4,0,cx-3,-1,1.5);g.strokeStyle='#8fb6d8';g.stroke()}g.restore();
 hose(-2,-1,-6,10,-4,11,2);hose(-6,11,0,15,6,11,2.5);
 fillp([-13,19, -7,13,0,16, 7,13,13,19, 6,17,0,19, -6,17,-13,19],'#2a1a12');
 if(mood==='hurt')el(0,25,7,6,'#5a1f1a',0,2.5);else{path([-9,21, 0,19,9,21, 6,27,0,27, -6,27,-9,21],'#fffaf0',2);hose(-9,23,0,24,9,23,1.2)}
 fillp([-6,29, 0,28,6,29, 5,37,0,36, -5,37,-6,29],'#24160f');
 shotgun(6,23);g.restore()}
/* Barão: corpo inteiro. forma 2 = montado no porta-guardanapo de guerra */
