// ===================== SCENE 4 (Audio Final 0:28.2-0:36.0) =====================
// local time t; scene 3's clock keeps running as U=6.8+t
const U0=6.8,U=t=>U0+t;
const BZ=1.4,BY0=.14,BH=2.4,PWD=1.8,SW=1200,SH=800,PXM=SW/(2*PWD);      // the giant book, metres and texture pixels
const LAV=[190,160,255];

// ---------- camera: pull-back of scene 3 turns into a push, pan with the loved one, back ----------
const panK=t=>sm((t-5.15)/1.15)*(1-sm((t-6.5)/1.1));
function cam5(t){const A=cam4(U(t)),w=sm(t/1.9),e=sm((t-6.6)/1.5);
  return mkc(lerp(A.x,0,w)+1.5*panK(t)-.34*e,lerp(A.y,1.8,w),lerp(A.z,lerp(-6.9,-5.75,sm((t-1)/3.8)),w)+.4*e,lerp(A.hy,935,w),1980)}

// ---------- the loved one: path from the page out into the street ----------
const LX0=.4,GY=.38;                                                      // start x on the page, height of the drawn ground above the book's lower edge
const letGo=t=>sm((t-4.3)/.55);
function love(t){const u=Math.max(0,t-4.95),x=LX0+1.38*(u-.28*(1-Math.exp(-u/.28))),out=sm((x-1.62)/.5);return {x,y:lerp(BY0+GY,0,out),z:BZ-.06-.35*out,h:lerp(.74,.95,out),wk:sm(u/.3),ph:x*4.6,al:1-sm((t-6.3)/.75),out}}
// the character steps back from the book
function me(t){const k=sm((t-.35)/1.7),x=-.98*k,w=Math.sin(Math.PI*cl((t-.35)/1.7));return {x,z:-.85*k,wk:Math.min(1,w*1.4),ph:-x*6.2,k}}

// ---------- little helpers for the drawings in the book ----------
const grad=(g,a,h=SH)=>{const q=g.createLinearGradient(0,0,0,h);a.forEach(([s,c])=>q.addColorStop(s,c));g.fillStyle=q;g.fillRect(0,0,SW,h)};
const S2=(x,y,s)=>({x,y,s});
function bust(g,x,y,s,t,o){const k=s*HK;g.save();g.beginPath();g.rect(x-260,y-700,520,706);g.clip();heroFig(g,S2(x,y+(1548-1292)*k,s),t,o);g.restore()}
function pair(g,x,y,s,gap,t,v,ph,o={}){const k=s*HK*.97,d=gap/2/k;  // walking hand in hand
  heroFig(g,S2(x-gap/2,y,s),t,{h:.97,warm:1,lift:.8,wk:v,ph,dir:1,look:7,laugh:o.laugh,hR:[d,1258],eR:[lerp(44,d,.4),1196],...(o.a||{})});
  heroFig(g,S2(x+gap/2,y,s),t+.4,{h:.97,lav:1,lift:.8,wk:v,ph:ph+1.1,dir:1,look:-7,laugh:o.laugh,hL:[-d,1258],eL:[-lerp(44,d,.4),1196],...(o.b||{})})}
const extra=(g,x,y,s,c,ph,d)=>{g.save();g.translate(x,y);g.scale(s,s);const a=Math.cos(ph)*.26;g.lineCap=g.lineJoin='round';st(g,.1,c,[[0,-.8],[a,0]]);st(g,.1,c,[[0,-.8],[-a,0]]);rrct(g,c,-.17,-1.4,.34,.72,.14);disc(g,c,d*.03,-1.6,.15);g.restore()};
const lan=(g,x,y,r,c,t,i)=>{const a=.14*Math.sin(t*2.1+i);g.save();g.translate(x,y);g.rotate(a);st(g,2,'#5a3560',[[0,-r*1.9],[0,-r]]);glow(g,0,0,r*3.2,c,.5);disc(g,rgb(c),0,0,r,r*.86);disc(g,'rgba(255,245,235,.6)',0,0,r*.5,r*.8);rrct(g,'#6b3a5c',-r*.4,-r*1.0,r*.8,r*.2,2);rrct(g,'#6b3a5c',-r*.4,r*.8,r*.8,r*.2,2);st(g,2.5,rgb(c),[[0,r],[2*Math.sin(t*3+i),r*1.6]]);g.restore()};

// ---------- five memories + the goodbye ----------
const MEM=[
function umbrella(g,t){grad(g,[[0,'#2c2460'],[.55,'#6a4a94'],[1,'#3a2f6c']]);
  for(let l=0;l<2;l++)for(let i=0;i<9;i++){const w=170,x=(((i*w*1.06-t*(l?95:45))%1620)+1620)%1620-220,h=240+150*sR(i+l*20,201);g.fillStyle=l?'#43347c':'#57438c';g.fillRect(x,620-h,w*.92,h);for(let a=0;a<3;a++)for(let b=0;b<5;b++)if(sR(i*9+a,b+l*7+202)<.5){g.fillStyle=sR(a+i,b+203)<.5?'#ffb9b0':'#d9b6ff';g.fillRect(x+22+a*46,650-h+b*52,24,30)}}
  g.fillStyle='#33295f';g.fillRect(0,610,SW,190);for(let i=0;i<6;i++){const x=(((i*270-t*150)%1620)+1620)%1620-200;st(g,8,'#2a2150',[[x,640],[x,300]]);glow(g,x,296,150,[255,196,180],.6);disc(g,'#fff0e4',x,296,15);glow(g,x,700,120,[255,170,190],.4,34)}
  for(let i=0;i<14;i++){const x=sR(i,210)*SW,u=(t*1.8+sR(i,211))%1,y=650+130*sR(i,212);g.strokeStyle=`rgba(235,215,255,${.6*(1-u)})`;g.lineWidth=2;g.beginPath();g.ellipse(x,y,26*u,7*u,0,0,TAU);g.stroke()}
  const x=850,y=742,b=4*Math.sin(t*9);glow(g,x,500,330,[255,170,215],.4);pair(g,x,y,262,120,t,1,t*8.5,{a:{hR:[58,1112],eR:[50,1170]},b:{hL:[-64,1130],eL:[-52,1180]}});
  st(g,6,'#5f3a72',[[x-8,430+b],[x+4,170+b]]);g.fillStyle='#f27ba6';g.beginPath();g.moveTo(x-215,262+b);g.bezierCurveTo(x-180,70+b,x+190,70+b,x+222,262+b);for(let i=0;i<5;i++)g.quadraticCurveTo(x+222-(i+.5)*87.4,228+b,x+222-(i+1)*87.4,262+b);g.fill();g.strokeStyle='rgba(120,40,90,.35)';g.lineWidth=3;for(const k of[-.6,-.2,.2,.6]){g.beginPath();g.moveTo(x+3,118+b);g.quadraticCurveTo(x+k*190,140+b,x+k*218,240+b);g.stroke()}
  g.strokeStyle='rgba(235,225,255,.55)';g.lineWidth=2.5;g.beginPath();for(let i=0;i<110;i++){const X=sR(i,220)*1300,Y=((sR(i,221)*900+t*1150)%900)-60;if(X>x-210&&X<x+210&&Y>215)continue;g.moveTo(X-Y*.08,Y);g.lineTo(X-Y*.08-3.5,Y+42)}g.stroke()},
function market(g,t){grad(g,[[0,'#2b1f55'],[.6,'#7a4585'],[1,'#5a3470']]);
  for(let i=0;i<8;i++){const w=215,x=(((i*w-t*85)%1720)+1720)%1720-240,c=['#e8799c','#b58ae0','#f0a184','#8f83d8'][i%4];glow(g,x+95,470,190,[255,180,150],.4);rrct(g,'#4a2c60',x,370,190,270,6);rrct(g,'#ffc9a4',x+14,385,162,120,5);for(let k=0;k<4;k++)disc(g,['#e8799c','#fff0dc','#b58ae0','#f0a184'][(k+i)%4],x+36+k*39,492,15);rrct(g,'#6d3f78',x-6,505,202,60,5);extra(g,x+95,640,150,'#5c356e',0,1);rrct(g,'#6d3f78',x-6,515,202,125,5);for(let k=0;k<6;k++){g.fillStyle=k%2?'#fff0ea':c;g.beginPath();g.moveTo(x-12+k*36,330);g.lineTo(x+24+k*36,330);g.lineTo(x+24+k*36,372);g.quadraticCurveTo(x+6+k*36,394,x-12+k*36,372);g.fill()}for(let k=0;k<3;k++){const u=(t*.9+k/3+i*.2)%1;disc(g,`rgba(255,232,235,${.35*Math.sin(Math.PI*u)})`,x+60+k*30+10*Math.sin(u*6),480-u*110,14+u*18)}}
  g.fillStyle='#4a2f68';g.fillRect(0,638,SW,170);for(let r=0;r<2;r++){g.strokeStyle='rgba(255,220,230,.4)';g.lineWidth=3;g.beginPath();for(let x=0;x<=SW;x+=20)g.lineTo(x,60+r*95+46*Math.abs(Math.sin(x/190+r)));g.stroke()}
  for(let i=0;i<13;i++){const r=i%2,x=40+i*94;lan(g,x,105+r*95+46*Math.abs(Math.sin(x/190+r)),25,[[255,150,170],[255,190,140],[205,160,255]][i%3],t,i)}
  for(let i=0;i<11;i++){const d=i%2?1:-1,v=90+60*sR(i,231),x=(((sR(i,232)*1500+d*v*t)%1500)+1500)%1500-150;extra(g,x,672+10*(i%3),185,['#5e4292','#7d4a8c','#4f3c88'][i%3],t*7+i,d)}
  glow(g,850,520,330,[255,190,170],.4);pair(g,850,758,262,130,t,1,t*8,{laugh:1})},
function wheel(g,t){grad(g,[[0,'#241c54'],[.65,'#5b3f8c'],[1,'#c0668f']]);for(let i=0;i<40;i++)disc(g,`rgba(255,235,255,${.35+.35*Math.sin(t*4+i)})`,sR(i,241)*SW,sR(i,242)*460,2.6);
  for(let i=0;i<70;i++){const c=[[255,160,190],[255,200,150],[190,160,255]][i%3];glow(g,sR(i,243)*SW,640+sR(i,244)*160,20+18*sR(i,245),c,.5+.25*Math.sin(t*3+i))}
  const cx=400,cy=470,R_=390,a0=t*.55;glow(g,cx,cy,470,[255,150,200],.35);g.strokeStyle='#ff9cc4';g.lineWidth=9;g.beginPath();g.arc(cx,cy,R_,0,TAU);g.stroke();g.lineWidth=4;g.strokeStyle='#c99bff';g.beginPath();g.arc(cx,cy,R_*.86,0,TAU);g.stroke();
  for(let i=0;i<12;i++){const a=a0+i*TAU/12,x=cx+R_*Math.cos(a),y=cy+R_*Math.sin(a);st(g,3,'rgba(225,190,255,.75)',[[cx,cy],[x,y]]);for(let k=1;k<6;k++)disc(g,(k+i+Math.floor(t*9))%3?'#ffd9ea':'#ff8fb8',lerp(cx,x,k/6),lerp(cy,y,k/6),5);glow(g,x,y+34,62,[255,180,190],.5);rrct(g,['#f27ba6','#a78be8','#f3a58a'][i%3],x-32,y+6,64,48,12);rrct(g,'#fff0e2',x-23,y+13,46,20,6)}
  disc(g,'#ffd0e2',cx,cy,24);
  const sw=.05*Math.sin(t*2.6),gy=20*Math.sin(t*1.1);g.save();g.translate(880,120+gy);g.rotate(sw);glow(g,0,330,340,[255,180,205],.5);st(g,9,'#ffb3d0',[[-165,440],[-150,40],[0,-30],[150,40],[165,440]]);g.fillStyle='#f27ba6';g.beginPath();g.moveTo(-190,70);g.quadraticCurveTo(0,-90,190,70);g.fill();for(let i=0;i<8;i++)disc(g,(i+Math.floor(t*8))%2?'#fff3d8':'#ffc0a0',-160+i*46,66,7);
  bust(g,-62,478,310,t,{laugh:1,warm:1,lift:.8,hR:[42,1226],eR:[44,1180],wk:0});bust(g,62,478,310,t+.5,{lav:1,laugh:1,lift:.8,hL:[-42,1226],eL:[-44,1180]});rrct(g,'#8f5fc0',-190,452,380,150,34);rrct(g,'#b98aec',-190,452,380,26,13);for(let i=0;i<6;i++)disc(g,(i+Math.floor(t*8))%2?'#fff3d8':'#ff9cc4',-150+i*60,530,9);g.restore()},
function ride(g,t){grad(g,[[0,'#1f1a4e'],[.6,'#5a3a86'],[1,'#2c2358']]);for(let i=0;i<12;i++){const x=(((i*150-t*260)%1800)+1800)%1800-200,h=190+170*sR(i,251);g.fillStyle='#3f2f78';g.fillRect(x,600-h,132,h);for(let k=0;k<6;k++){g.fillStyle=['#ffb3c4','#e0b8ff','#ffcfa8'][(k+i)%3];g.fillRect(x+16+(k%2)*56,625-h+(k>>1)*54,40,14)}}
  g.lineCap='round';for(let i=0;i<46;i++){const y=90+sR(i,252)*640,v=1500+1300*sR(i,253),L=170+260*sR(i,254),x=(((sR(i,255)*2000-v*t)%2000)+2000)%2000-450,c=[[255,140,180],[200,160,255],[255,200,160]][i%3];const q=g.createLinearGradient(x,0,x+L,0);q.addColorStop(0,rgb(c,.75));q.addColorStop(1,rgb(c,0));g.strokeStyle=q;g.lineWidth=3+6*sR(i,256);g.beginPath();g.moveTo(x,y);g.lineTo(x+L,y);g.stroke()}
  g.fillStyle='#2b2258';g.fillRect(0,660,SW,140);for(let i=0;i<8;i++){const x=(((i*200-t*1300)%1600)+1600)%1600-200;rrct(g,'#ffd0e0',x,724,110,9,4)}
  const b=4*Math.sin(t*21),X=850,Y=700+b;glow(g,X,470,340,[255,160,205],.42);disc(g,'rgba(10,6,36,.5)',X,712,190,15);
  const q=g.createLinearGradient(X+170,0,X+420,0);q.addColorStop(0,'rgba(255,240,215,.65)');q.addColorStop(1,'rgba(255,240,215,0)');g.fillStyle=q;g.beginPath();g.moveTo(X+150,520+b);g.lineTo(X+420,455+b);g.lineTo(X+420,690+b);g.fill();
  for(const x of[-130,138]){disc(g,'#1c1540',X+x,Y-46,48);disc(g,'#c9a8ff',X+x,Y-46,22);for(let i=0;i<3;i++){const a=t*26+i*TAU/3;st(g,5,'#1c1540',[[X+x,Y-46],[X+x+20*Math.cos(a),Y-46+20*Math.sin(a)]])}}
  bust(g,X-82,Y-118,285,t,{lav:1,lift:.9,look:12,hL:[78,1180],eL:[10,1196],hR:[88,1200],eR:[50,1205]});bust(g,X+6,Y-118,285,t+.3,{warm:1,laugh:1,lift:.9,look:12,hL:[106,1178],eL:[30,1180],hR:[112,1184],eR:[62,1182]});
  st(g,13,'#d9c6ff',[[X-78,Y-118],[X-20,Y-108],[X-26,Y-44]]);st(g,14,'#fff1f2',[[X+8,Y-118],[X+72,Y-110],[X+64,Y-44]]);
  g.fillStyle='#ef6f9e';g.beginPath();g.moveTo(X-178,Y-112);g.quadraticCurveTo(X-60,Y-132,X+30,Y-106);g.lineTo(X+34,Y-46);g.lineTo(X+86,Y-40);g.lineTo(X+112,Y-182);g.lineTo(X+142,Y-182);g.lineTo(X+152,Y-60);g.quadraticCurveTo(X+120,Y-22,X+60,Y-22);g.lineTo(X-70,Y-22);g.quadraticCurveTo(X-90,Y-84,X-182,Y-84);g.fill();rrct(g,'#5a3a86',X-168,Y-130,196,20,10);st(g,9,'#5a3a86',[[X+118,Y-180],[X+100,Y-204]]);disc(g,'#fff3dc',X+146,Y-164,14);glow(g,X+150,Y-164,90,[255,235,205],.7);
  for(let k=0;k<3;k++){const u=(t*2.6+k/3)%1;disc(g,`rgba(240,220,255,${.35*(1-u)})`,X-200-u*150,Y-44-u*24,10+u*22)}st(g,16,'#f79ab9',[[X+10,Y-262],[X-44-10*Math.sin(t*15),Y-268+8*Math.sin(t*17)],[X-100,Y-262+14*Math.sin(t*15+1)]])},
function fireworks(g,t){grad(g,[[0,'#1d1a4c'],[.55,'#4a3580'],[.78,'#b0628f'],[1,'#3a2a66']]);for(let i=0;i<36;i++)disc(g,'rgba(255,235,255,.5)',sR(i,261)*SW,sR(i,262)*420,2.3);
  for(let i=0;i<9;i++){const u=((t*.95+i*.31)%1),cy=i%3,x=90+((i*397+Math.floor(t*.95+i*.31)*173)%1040),y=120+75*cy+((i*61)%60),r=(55+70*sR(i,263))*(1-Math.pow(1-u,3)),c=[[255,130,175],[255,180,205],[205,160,255]][i%3],a=(1-u)*(1-u*.3);if(u<.12){st(g,5,rgb(c,.8),[[x,y+300*(1-u/.12)+40],[x,y+300*(1-u/.12)]])}glow(g,x,y,r*1.7,c,.4*a);for(let k=0;k<16;k++){const b=k*TAU/16+i,q=r*(k%2?1:.66);st(g,4.5,rgb(c,a),[[x+q*.62*Math.cos(b),y+q*.62*Math.sin(b)+26*u*u],[x+q*Math.cos(b),y+q*Math.sin(b)+38*u*u]]);disc(g,rgb([255,240,246],a),x+q*Math.cos(b),y+q*Math.sin(b)+38*u*u,4)}}
  g.fillStyle='#5a3c84';g.fillRect(0,560,SW,110);for(let i=0;i<34;i++){const x=sR(i,264)*SW,w=30+70*sR(i,265);rrct(g,`rgba(255,170,205,${.3+.25*Math.sin(t*5+i)})`,x+6*Math.sin(t*2+i),566+sR(i,266)*90,w,4,2)}
  g.fillStyle='#33265f';g.beginPath();g.moveTo(0,690);g.quadraticCurveTo(620,600,SW,668);g.lineTo(SW,SH);g.lineTo(0,SH);g.fill();for(let i=0;i<60;i++){const x=i*21,y=672+18*Math.cos(i*.2);st(g,4,'#47347c',[[x,y+14],[x+5*Math.sin(t*2.5+i),y-12]])}
  glow(g,850,520,340,[255,150,200],.36+.1*Math.sin(t*8));pair(g,850,752,262,118,t,0,0,{laugh:1})},
goodbye];
function goodbye(g,t,world){const gy=SH-GY*PXM;grad(g,[[0,'#232058'],[.6,'#54407f'],[1,'#8a5a8c']]);disc(g,'rgba(250,232,255,.9)',560,120,30);glow(g,560,120,150,[230,200,255],.4);for(let i=0;i<30;i++)disc(g,`rgba(255,235,255,${.3+.2*Math.sin(t*2+i)})`,sR(i,271)*SW,sR(i,272)*380,2.4);
  for(let i=0;i<8;i++){const x=i*175-30,h=200+90*sR(i,273);disc(g,'#453674',x,gy-70,130,h*.55)}for(const[x,s]of[[90,1],[1100,1.1],[470,.75]]){st(g,20*s,'#33275f',[[x,gy+10],[x+6,gy-230*s]]);const k=7*Math.sin(t*1.4+x);disc(g,'#a0608f',x+k,gy-300*s,110*s,88*s);disc(g,'#bb76a2',x+k-34,gy-325*s,62*s,48*s);disc(g,'#bb76a2',x+k+44,gy-290*s,56*s,42*s)}
  g.fillStyle='#4b3a78';g.fillRect(0,gy-26,SW,SH);g.fillStyle='#66508f';g.beginPath();g.moveTo(0,gy-8);g.lineTo(SW,gy-8);g.lineTo(SW,gy+64);g.lineTo(0,gy+64);g.fill();for(const x of[330,960]){st(g,9,'#2f2558',[[x,gy-6],[x,gy-330]]);disc(g,'#ffe9d8',x,gy-338,17);glow(g,x,gy-338,170,[255,200,190],.55);glow(g,x,gy+10,170,[255,190,200],.35,36)}
  const L=letGo(t),k=.74*PXM*HK,d=LX0*PXM/k,hx=-LX0*PXM+600,M=S2(hx,gy,PXM);glow(g,600,gy-200,260,[255,170,215],.36*(1-L*.6));
  // after the goodbye the drawn hand stays out for a moment, then sinks
  const D=sm((t-5.5)/.9);heroFig(g,M,t,{h:.74,warm:1,lift:lerp(.8,.15,sm((t-5)/1)),look:8,hR:[lerp(lerp(d,d*.82,L),50,D),lerp(1246,1280,D)],eR:[lerp(58,44,D),1192],dim:.55*sm((t-4.9)/1.2)});
  if(!world)loveFig(g,S2(600+LX0*PXM,gy,PXM),t,.74);
  for(let i=0;i<26;i++){const x=(((sR(i,281)*1300+t*(60+50*sR(i,282)))%1300)+1300)%1300-50,y=((sR(i,283)*700+t*(45+30*sR(i,284)))%700);disc(g,'rgba(255,170,200,.8)',x,y,7,4,t*2+i)}}
function loveFig(g,p,t,h,o={}){const L=letGo(t),u=sm((t-4.75)/.35),k=p.s*HK*h,d=LX0*PXM/(.74*PXM*HK),w=o.wk||0,s=Math.cos((o.ph||0))*16*w;
  heroFig(g,p,t+.4,{h,lav:1,lift:lerp(.75,.45,u),look:lerp(-8,24,u),wk:w,ph:o.ph||0,dir:1,hL:[lerp(-d,-40-s,L),lerp(1246,1280,L)],eL:[lerp(-58,-42,L),1192],hR:[46+s,1280],eR:[42,1192]})}

// ---------- pages of the book ----------
const tex=()=>createCanvas(SW,SH),TA=tex(),TB=tex(),TF_=tex(),TE=tex(),[tag,tbg,tfg,teg]=[TA,TB,TF_,TE].map(c=>c.getContext('2d'));
const paper=(g,k=0)=>{const q=g.createLinearGradient(0,0,SW,SH),c=(a,b)=>rgb(mixc(hex(a),hex(b),k));q.addColorStop(0,c('#c9aed8','#6d62a6'));q.addColorStop(.5,c('#b79fd2','#5f5598'));q.addColorStop(1,c('#d3afd0','#6a5c9e'));g.globalCompositeOperation='source-over';g.globalAlpha=1;g.fillStyle=q;g.fillRect(0,0,SW,SH)};
const gutter=(g,k=1)=>{const q=g.createLinearGradient(430,0,770,0);q.addColorStop(0,'rgba(50,24,80,0)');q.addColorStop(.48,`rgba(50,24,80,${.4*k})`);q.addColorStop(.5,`rgba(40,18,70,${.62*k})`);q.addColorStop(.52,`rgba(50,24,80,${.4*k})`);q.addColorStop(1,'rgba(50,24,80,0)');g.fillStyle=q;g.fillRect(430,0,340,SH)};
function scribble(g,sd,a,cut=1,t=0){g.lineCap='round';g.lineWidth=4;for(const x0 of[70,670])for(let i=0;i<13;i++){const len=460*(.55+.42*sR(i+sd,291))*(sR(i+x0,292)<.8?cut:cut*.4);g.strokeStyle=`rgba(${t?'214,200,250':'92,70,150'},${a*(.6+.4*sR(i,293))})`;g.beginPath();for(let x=0;x<len;x+=9){const y=90+i*52+6*Math.sin(x*.21+i*sd)+4*Math.sin(x*.47+i);(x%99)<81&&x%99?g.lineTo(x0+x,y):g.moveTo(x0+x,y)}g.stroke()}}
paper(tfg);scribble(tfg,3,.6);gutter(tfg);
function spread(g,i,t,world){paper(g,i===6?sm((t-6.5)/.9):0);if(i===6){const f=1-.85*sm((t-7.0)/.85);scribble(g,5,.95*f,.55,1);gutter(g,.7);return}
  if(i<0){scribble(g,3,.6);gutter(g);return}
  g.save();g.beginPath();g.roundRect(16,16,SW-32,SH-32,14);g.clip();MEM[i](g,t,world);g.globalCompositeOperation='screen';{const q=g.createLinearGradient(0,0,0,SH);q.addColorStop(0,'rgba(120,60,130,.16)');q.addColorStop(1,'rgba(255,130,150,.24)');g.fillStyle=q;g.fillRect(0,0,SW,SH)}g.restore();gutter(g)}
// transitions: old spread -> new spread through n fast leaves
const TR=[{t:1.0,a:-1,b:0,n:2,off:.08,d:.34},{t:1.62,a:0,b:1,n:3,off:.06,d:.32},{t:2.2,a:1,b:2,n:3,off:.06,d:.32},{t:2.78,a:2,b:3,n:3,off:.06,d:.32},{t:3.34,a:3,b:4,n:3,off:.07,d:.34},{t:3.86,a:4,b:5,n:2,off:.13,d:.52},{t:6.5,a:5,b:6,n:4,off:.17,d:.62}];
function sheet(g,C,ang,img,N=60,sy=1,sh=0){let X=0,Z=0;const d=PWD/N,yb=BY0,yt=BY0+BH*sy;for(let i=0;i<N;i++){const u=(i+.5)/N,th=ang(u),X0=X,Z0=Z;X+=d*Math.cos(th);Z-=d*Math.sin(th);const a=pr(C,X0,yt,BZ+Z0),b=pr(C,X,yt,BZ+Z),c=pr(C,X,yb,BZ+Z),e=pr(C,X0,yb,BZ+Z0),fr=b.x>=a.x,l=Math.round(Math.min(a.x,b.x)),r=Math.max(l+1,Math.round(Math.max(a.x,b.x)));if(r<0||l>W)continue;const top=(a.y+b.y)/2,ht=(c.y+e.y)/2-top,w=SW/2/N;
    g.drawImage(fr?img[0]:img[1],fr?SW/2+i*w:SW/2-(i+1)*w,0,w,SH,l,top,r-l,ht);const k=(1-Math.abs(Math.cos(th)))*.5+sh*(1-u);if(k>.01){g.fillStyle=`rgba(36,16,66,${k})`;g.fillRect(l,top,r-l,ht)}}}
const K_=mk(),kg=K_.getContext('2d');
function book(C,t){const op=ease((t-.45)/.75),al=sm((t-.4)/.35);clear(kg);if(al<=0)return 0;const g=kg,sy=lerp(.55,1,op),fold=(1-op)*1.5,x=PWD*Math.cos(fold);
  // cover and the stack of pages
  const z=BZ+.05;poly(g,C,[[-x-.07,BY0-.08,z],[x+.07,BY0-.08,z],[x+.07,BY0+BH*sy+.07,z],[-x-.07,BY0+BH*sy+.07,z]],'#7a3f74');for(let i=4;i>=0;i--)poly(g,C,[[-x-.012*i,BY0-.012*i,z-.01],[x+.012*i,BY0-.012*i,z-.01],[x+.012*i,BY0+BH*sy,z-.01],[-x-.012*i,BY0+BH*sy,z-.01]],i%2?'#cdb3d8':'#f1dfee');
  let A_=-1,B_=null,q=null;for(const k of TR)if(t>=k.t){if(t<k.t+k.d+(k.n-1)*k.off){q=k;A_=k.a}else A_=k.b}
  const world=t>=4.75;spread(tag,A_,t,world);if(q)spread(tbg,q.b,t,world);
  const cv=u=>.2*(1-2*u);sheet(g,C,u=>Math.PI-cv(u)-fold,[TA,TA],60,sy);sheet(g,C,u=>cv(u)+fold,[q?TB:TA,TA],60,sy);
  if(q){const L=[];for(let i=0;i<q.n;i++){const p=(t-q.t-i*q.off)/q.d;if(p>0&&p<1)L.push([i,p]);else if(p>=1&&i===q.n-1)L.push([i,1]);else if(p<=0)L.push([i,0])}
    const go=([i,p])=>sheet(g,C,u=>lerp(cv(u),Math.PI-cv(u),ease(p*1.55-(1-u)*.55*(q.t>6?1:1))),[i===0?TA:q.b===6?TB:TF_,i===q.n-1?TB:q.b===6?TB:TF_],54,sy);
    L.filter(a=>ease(a[1])<.5).reverse().forEach(go);L.filter(a=>ease(a[1])>=.5).forEach(go)}
  return al}

// ---------- wind: pages gather into the book, some keep circling, some tear loose ----------
const gath=pages.map((q,i)=>({q,i})).filter(o=>!o.q.sw);gath.forEach((o,j)=>{o.mode=j%5===0?'drift':j%5===1?'orbit':'in';o.dl=.1+.55*sR(j,301);o.tx=(sR(j,302)*2-1)*1.6;o.ty=.4+1.9*sR(j,303);o.a0=sR(j,304)*TAU;o.v=1.1+.8*sR(j,305)});
function windPos(o,t){const p=pagePos(o.q,TS+U(t));if(o.mode==='drift')return {...p,x:p.x+.5*t*sm(t)};const k=ease((t-o.dl)/1.05);if(k<=0)return p;
  if(o.mode==='orbit'){const a=o.a0+o.v*t,r=1.95+.45*sR(o.i,306),y=lerp(.12+.1*o.ty,.5+.9*o.ty,sm((Math.sin(a)+.35)/.9))+.07*Math.sin(t*1.7+o.a0);return {x:lerp(p.x,r*Math.cos(a),k),y:lerp(p.y,y,k),z:lerp(p.z,BZ+.1+1.15*Math.sin(a),k),al:lerp(p.al,1,k)}}
  const sp=(1-k)*k*4,a=o.a0+5*k;return {x:lerp(p.x,o.tx,k)+sp*.9*Math.cos(a),y:lerp(p.y,o.ty,k)+sp*.45*Math.sin(a),z:lerp(p.z,BZ-.15,k)-sp*.5*Math.sin(a),al:p.al*(1-sm((k-.86)/.14))+(p.al<1?0:0)}}
const loose=Array.from({length:16},(_,i)=>({q:{sz:1.9+.6*sR(i,311),ph:sR(i,312)*6,p2:sR(i,313)*6,r1:sR(i,314)-.5,r2:(2.4+1.6*sR(i,315))*(i%2?1:-1),sd:i*7+3},t0:6.45+.95*sR(i,316),x:(sR(i,317)*1.3+.2)*(i%4?1:-1),y:.6+1.5*sR(i,318),v:1.5+1.2*sR(i,319),s:sR(i,320)}));
const loosePos=(l,t)=>{const u=t-l.t0;if(u<=0)return null;return {x:l.x+l.v*u*u/(u+.35),y:Math.max(.08,l.y+.5*Math.sin(u*3.1+l.s*5)*u-.28*u*u),z:BZ-.2-.9*l.s*u+(l.s>.6?1.5*u*u:0),al:sm(u/.12)}};
const gusts=Array.from({length:9},(_,i)=>({a:sR(i,331)*TAU,y:.3+1.9*sR(i,332),r:2+.7*sR(i,333),v:3.4+1.6*sR(i,334),d:.12*i}));
function wind(g,C,t,front){const k=sm((t-.05)/.4)*(1-sm((t-1.5)/.7));if(k<=0)return;g.lineCap='round';for(const w of gusts){const h=w.a+w.v*(t-w.d);let prev=null;for(let i=0;i<=22;i++){const a=h-i*.07,Z=Math.sin(a)*w.r*.75,p=pr(C,Math.cos(a)*w.r,w.y+.12*Math.sin(a*2),BZ*.6+Z);if(prev&&(Z<0)===front&&p.D>1){g.strokeStyle=`rgba(225,215,255,${.34*k*(1-i/22)})`;g.lineWidth=p.s*.011*(1-i/26);g.beginPath();g.moveTo(prev.x,prev.y);g.lineTo(p.x,p.y);g.stroke()}prev=p}}}

// ---------- crowd: scene 3's people walk on; nobody crosses the book, the character or the loved one ----------
const inWay=(X,Z,t)=>(Z>.2&&Z<2&&Math.abs(X)<2.15&&t>.7)||(Z<=1.5&&Z>-5.2&&Math.abs(X)<2.2+.1*Z&&t>.5)||(Z<1.8&&Z>-6&&X>1.5&&X<3.6&&t>5&&t<7.4)||Math.hypot(X-me(t).x,Z-me(t).z)<.75||(X>.2&&X<3.4&&Z>1.5&&Z<3.5)||(Z>6.1&&Z<11.5);
const folk=[];{const C0_=cam5(0);for(const P of ppl3){let tc=99;for(let t=.1;t<7.9;t+=.1)if(inWay(P.x+P.vx*U(t),P.z+P.vz*U(t),t)){tc=t;break}folk.push({P,tc:Math.max(.45,tc)})}
 let n=0;for(let i=0;i<30000&&n<150;i++){const tm=.6+7.2*sR(i,341),C=cam5(tm),walk=sR(i,342)<.25,z=walk?11.8+sR(i,343):2.1+3.7*sR(i,343),hw=560/C.f*(z-C.z)*1.1+.8,x=C.x+(sR(i,344)*2-1)*hw,dir=sR(i,345)<.5?-1:1,v=1.15+.8*sR(i,346),an=walk?0:(sR(i,347)-.5)*.35,vx=dir*Math.cos(an)*v,vz=Math.sin(an)*v,k=sR(i,348);
  const P={x:x-vx*U(tm),z:z-vz*U(tm),vx,vz,v,ph:sR(i,349)*6,h:.9+.14*sR(i,350),w:.9+.2*sR(i,351),item:k<.3?'phone':k<.55?'umb':k<.82?'bag':'none',pack:sR(i,352)<.2,coat:sR(i,353),hat:sR(i,354),col:mixc([40,57,114],[62,84,150],sR(i,355)),ucol:sR(i,356)<.2?[134,76,118]:mixc([50,70,140],[84,108,182],sR(i,357))};
  const q0=pr(C0_,P.x+vx*U0,0,P.z+vz*U0);if(q0.D>0&&q0.x>-90&&q0.x<W+90)continue;let bad=false;for(let t=0;t<7.9;t+=.15){const X=P.x+vx*U(t),Z=P.z+vz*U(t);if(!walk&&inWay(X,Z,t)){bad=true;break}}if(!bad){folk.push({P,tc:99});n++}}}

const veer=[0,0,-.75,-.6];
function friends(g,C,t,sel){AD.map((f,i)=>({...f,x:u=>f.x(u)+veer[i]*Math.pow(Math.max(0,u-U0),1.5)})).map(f=>[f,f.z(U(t))]).filter(f=>sel(f[1])&&t<3.2).sort((m,n)=>n[1]-m[1]).forEach(([f])=>{const X=f.x(U(t)),b=(f.pr==='stroller'||f.pr==='phone')?1:1-sm((t-1.1)/.6);if(b>0)dimA(g,b,()=>adultFriend(g,C,f,U(t)))})}

const Q_=mk(),qg=Q_.getContext('2d');
function frame4(t){const C=cam5(t),u=U(t),T=TS+u,M=me(t),base=pr(C,M.x,0,M.z),b0=pr(C,0,0,0),far=sm((t-.6)/1.4),pk=panK(t);
  clear(a);city(a,C,T);for(const c of cars){c._x=c.x;c.x=((c.x+c.dir*c.v*T+33)%66+66)%66-33-c.dir*c.v*T}
  dimA(a,.5,()=>{for(const c of cars)if(c.dir<0)car(a,C,c,T);for(const[x,z]of lamps)if(z>10)lamp(a,C,x,z)});
  const cr=sel=>{clear(b);for(let i=0;i<8;i++){clear(sg);const tt=u+((i+.5)/8-.5)*1.1/FPS,L=[];for(const f of folk){const al=1-sm((t-f.tc+.45)/.45);if(al<=0)continue;const P=f.P,X=P.x+P.vx*tt,Z=P.z+P.vz*tt;if(!sel(Z))continue;const p=pr(C,X,0,Z);if(p.D<.8||p.x<-p.s||p.x>W+p.s)continue;L.push([Z,P,X,p,al])}L.sort((m,n)=>n[0]-m[0]);for(const[Z,P,X,p,al]of L)dimA(sg,al,()=>person(sg,C,P,tt,X,Z,p));b.globalCompositeOperation='lighter';b.globalAlpha=1/8;b.drawImage(S,0,0)}b.globalAlpha=1};
  cr(z=>z>6.3);a.drawImage(B,0,0);for(const c of cars)if(c.dir>0)car(a,C,c,T);for(const c of cars)c.x=c._x;
  dimA(a,.5,()=>{for(const[x,z]of lamps)if(z>3&&z<10)lamp(a,C,x,z)});ripples(a,C,T);drops(a,T,0,.8);
  glow(a,base.x,base.y,base.s*2,[196,206,255],.34,base.s*2*Math.max(.14,C.s));cr(z=>z>2.4&&z<=6.3);a.drawImage(B,0,0);
  clear(o);o.drawImage(A,-14,-25,W+28,H+50);blurTo(o,A,lerp(1.2,2.6,far));o.fillStyle=`rgba(7,11,34,${lerp(.2,.34,far*(1-.5*pk))})`;o.fillRect(0,0,W,H);capDark(o,[7,11,34],.6);
  cafe(o,C,u);cr(z=>z>BZ&&z<=2.4);o.drawImage(B,0,0);drops(o,T,1,.5);friends(o,C,t,z=>z>=BZ);
  // pages never cover the character
  const shy=v=>{if(v.z>BZ)return v;const p=pr(C,v.x,v.y,v.z);if(p.D<.5)return v;const top=base.y-base.s*1.75,d=Math.hypot(p.x-base.x,p.y-cl(p.y,top,base.y-base.s*.35))/base.s;return {...v,al:v.al*lerp(1,sm((d-.3)/.22),sm(t/.5))}};
  // pages behind the book
  const P=gath.map(w=>[w.q,shy(windPos(w,t))]).concat(loose.map(l=>[l.q,loosePos(l,t)]).filter(v=>v[1]).map(v=>[v[0],shy(v[1])])).sort((p,q)=>q[1].z-p[1].z);
  for(const[q,v]of P)if(v.z>=BZ)page(o,C,q,T,v,1);wind(o,C,t,false);
  // the book, its light and its reflection on the wet road
  const al=book(C,t),bc=pr(C,0,BY0+BH*.45,BZ),gr=pr(C,0,0,BZ);
  if(al>0){const blank=sm((t-6.6)/1);glow(o,bc.x,bc.y+20,bc.s*2.5,[225,165,245],.42*al*(1-.45*blank),bc.s*1.5);glow(o,gr.x,gr.y+40,bc.s*2.5,[255,165,205],.5*al*(1-.5*blank),bc.s*.62);
    qg.globalCompositeOperation='copy';qg.globalAlpha=1;qg.save();qg.translate(0,2*gr.y+6);qg.scale(1,-1);qg.drawImage(K_,0,0);qg.restore();qg.globalCompositeOperation='destination-in';const q=qg.createLinearGradient(0,gr.y,0,gr.y+430);q.addColorStop(0,'rgba(0,0,0,.42)');q.addColorStop(1,'rgba(0,0,0,0)');qg.fillStyle=q;qg.fillRect(0,0,W,H);qg.globalCompositeOperation='source-over';dimA(o,al,()=>blurTo(o,Q_,7));
    dimA(o,al,()=>o.drawImage(K_,0,0));for(let i=0;i<30;i++){const k=(t*(.25+.2*sR(i,361))+sR(i,362))%1,p=pr(C,(sR(i,363)*2-1)*1.9,.2+2.3*k,BZ-.3-.5*sR(i,364));if(p.y>700)glow(o,p.x+10*Math.sin(t*2+i),p.y,9+9*sR(i,365),i%2?[255,185,215]:[205,180,255],.7*al*Math.sin(Math.PI*k))}}
  // the loved one leaves the page
  if(t>=4.75){const v=love(t),p=pr(C,v.x,v.y,v.z);if(v.al>0){glow(o,p.x,p.y-p.s*.75*v.h,p.s*1.0,LAV,.42*v.al*sm((t-4.75)/.8));glow(o,p.x,p.y,p.s*.8*v.out+1,LAV,.4*v.al,p.s*.13+1);qg.globalCompositeOperation='source-over';clear(qg);loveFig(qg,{x:p.x,y:p.y,s:p.s},t,v.h,{wk:v.wk,ph:v.ph});dimA(o,v.al,()=>o.drawImage(Q_,0,0));
      for(let i=0;i<22;i++){const k=((t*.9+i/22)%1),e=sm((t-5.9)/.5)*(1-sm((t-7.2)/.5));glow(o,p.x-p.s*(.1+.7*k)*sR(i,371),p.y-p.s*(.2+1.4*sR(i,372)+.3*k),p.s*.04,LAV,.8*e*Math.sin(Math.PI*k))}}}
  friends(o,C,t,z=>z<BZ&&z>M.z);for(const[q,v]of P)if(v.z<BZ&&v.z>=M.z)page(o,C,q,T,v,1);
  // the character
  const dm=sm((t-5.1)/2.3),mid=pr(C,M.x,1.25,M.z);glow(o,mid.x,mid.y,base.s*1.0,[150,166,245],.24);glow(o,mid.x,mid.y,base.s*.8,ROSE,.34*(1-.6*dm));
  const pd=sm((t-.2)/1.1),PP=photoPos0(U0),ph={...PP,x:M.x+lerp(PP.x,-.2,pd),y:lerp(PP.y,.66,pd),z:M.z+PP.z,r:lerp(PP.r,-.12,pd)+.02*Math.sin(t*2)*pd};photoPos=()=>ph;
  const q0=pr(C,ph.x,ph.y,ph.z),sH=base.s*HK,cs=Math.cos(ph.r),sn=Math.sin(ph.r),hd=(sx,vk)=>{const a1=sx*(PW*ph.w/2+.012)*q0.s,v1=PHH*ph.w/2*vk*q0.s;return [(q0.x+a1*cs-v1*sn-base.x)/sH,(q0.y+a1*sn+v1*cs-base.y)/sH+1548]};
  const hl=hd(lerp(-1,.2,pd),lerp(.62,-1,pd)),h1=hd(1,.62),rel=sm((t-.2)/.6),up=sm((t-4.5)/.7)*(1-sm((t-7.1)/.7)),hr=[lerp(lerp(h1[0],49,rel),84,up*.8),lerp(lerp(h1[1],1281,rel),1200,up)];
  heroFig(o,base,u,{lift:lerp(.1,.72,sm((t-.5)/.9))-.62*dm,armsLast:1,look:13*sm((t-.5)/.8)*(1-.6*sm((t-7)/.8)),wk:M.wk,ph:M.ph,dir:-1,hL:hl,eL:[lerp(-62,-50,pd),1190],hR:hr,eR:[lerp(62,lerp(46,60,up),rel),lerp(1190,1186,up)],dim:.6*dm,mid:g=>{g.save();g.setTransform(1,0,0,1,0,0);photo(g,C,u);g.restore()}});
  friends(o,C,t,z=>z<=M.z);cr(z=>z<=BZ);blurTo(o,B,1.5);for(const[q,v]of P)if(v.z<M.z)page(o,C,q,T,v,1);wind(o,C,t,true);
  drops(o,T,2,.5);vig(o,.6);return O}
const [,,m,x,y]=process.argv,fs=require('fs');still();
if(m==='still'){for(const v of x.split(','))fs.writeFileSync(y+v+'.png',frame4(+v).toBuffer('image/png'));console.log('folk',folk.length)}
else if(m==='range'){for(let i=+x;i<+y;i++){frame4(i/FPS);const d=o.getImageData(0,0,W,H).data;let k=0;while(k<d.length)k+=fs.writeSync(1,d,k)}}
