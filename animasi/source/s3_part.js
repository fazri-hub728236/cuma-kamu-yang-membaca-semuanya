// ===================== SCENE 3 (Audio Final 0:21.4-0:28.2) =====================
const TF=2.85;                                         // the flash: the memory freezes here
const mkc=(x,y,z,hy,f,o=540)=>{const C={x,y,z,hy,f,o};fin(C);C.calm=1;return C};
const hex=h=>[1,3,5].map(i=>parseInt(h.slice(i,i+2),16));
let NIGHT=0;const tc=(h,k=1)=>rgb(mixc(typeof h==='string'?hex(h):h,[46,64,136],NIGHT*k)); // cools the friends' colours at night

// ---------- school friends: same person as teenager and as adult ----------
const FR={
 bun:{top:'#d9786c',bot:'#6b4468',hair:'#6e3f45',skin:'#f0b792',st:'bun'},
 cap:{top:'#7f8fc4',bot:'#4a4374',hair:'#4d3550',skin:'#d9a07c',st:'cap',capc:'#d56b86'},
 long:{top:'#b58ac0',bot:'#5a4778',hair:'#5c3550',skin:'#f2c09c',st:'long'},
 tall:{top:'#d9a066',bot:'#4d4470',hair:'#5a3c48',skin:'#c98f70',st:'glasses'},
 curl:{top:'#c46a88',bot:'#52467a',hair:'#7a4450',skin:'#e6ab88',st:'curly'}};
function fig(g,f,o,t){ // feet at 0,0; o: h,d(facing -1..1),v(walk),ph,L,R(hands),laugh,top,long(coat)
  const d=o.d||0,ph=(o.ph||0)+TAU*(o.v||0)*t/1.4,wk=o.v?1:0,lb=o.laugh?Math.abs(Math.sin(t*7+(o.ph||0)))*.022:0,bob=wk?-.025*Math.abs(Math.sin(ph)):0;
  g.save();g.scale(o.h||1,o.h||1);g.fillStyle='rgba(20,10,36,.35)';g.beginPath();g.ellipse(0,0,.27,.045,0,0,TAU);g.fill();g.translate(0,-lb);
  const hy=-.8+bob,sh=-1.27+bob,sk=tc(f.skin,.75),top=tc(o.top||f.top),bot=tc(o.bot||f.bot),hr=tc(f.hair),dk=tc(mixc(hex(o.top||f.top),[40,24,60],.35));
  const leg=(q,s)=>{const a=wk?Math.cos(ph+q)*.3*(d||1):0,l=wk?Math.max(0,-Math.sin(ph+q))*.12:0,x=s*.085+a,y=-l+lb;st(g,.1,s<0?tc(mixc(hex(o.bot||f.bot),[24,16,48],.25)):bot,[[s*.07,hy],[(s*.07+x)/2+(wk?(d||1)*(.05+l):0),(hy+y)/2-l*.3],[x,y-.04]]);st(g,.085,tc('#2c2148'),[[x,y-.035],[x+(d||s*.5)*.07,y-.035]])};
  const arm=(s,H,q,c)=>{const a=wk?Math.cos(ph+q)*.2*(d||1):0,h=H||[s*.2+a,hy+.04],e=H&&H[2]!==undefined?[H[2],H[3]]:[(s*.15+h[0])/2+s*.06,(sh+.04+h[1])/2+.06];st(g,.08,c,[[s*.14,sh+.06],e,[h[0],h[1]]]);disc(g,sk,h[0],h[1],.042)};
  if(f.st==='long'){g.fillStyle=hr;g.beginPath();g.roundRect(d*.05-.165,sh-.28,.33,.5,.14);g.fill()}
  leg(Math.PI,-1);leg(0,1);if(!o.frontArms)arm(-1,o.L,0,dk);
  const w=.175,hem=o.long?hy+.34:hy+.06,G=g.createLinearGradient(0,sh,0,hem);G.addColorStop(0,top);G.addColorStop(1,dk);g.fillStyle=G;g.beginPath();g.moveTo(-.09,sh-.05);g.quadraticCurveTo(-w,sh-.03,-w,sh+.13);g.lineTo(-w*(o.long?1.2:1),hem);g.quadraticCurveTo(0,hem+.04,w*(o.long?1.2:1),hem);g.lineTo(w,sh+.13);g.quadraticCurveTo(w,sh-.03,.09,sh-.05);g.fill();
  if(o.tie){g.fillStyle=tc('#e8e2f4',.3);g.beginPath();g.moveTo(-.07,sh-.05);g.lineTo(.07,sh-.05);g.lineTo(0,sh+.18);g.fill();st(g,.03,tc('#d56b86',.4),[[0,sh],[0,sh+.2]])}
  if(o.strap){st(g,.035,tc('#4a4374'),[[-.1,sh-.03],[-.11,sh+.3]]);st(g,.035,tc('#4a4374'),[[.1,sh-.03],[.11,sh+.3]])}
  const tl=o.laugh?.07*Math.sin(t*3.4+(o.ph||0)):0,hx=d*.05+(o.hx||0);g.save();g.translate(hx,-1.47+bob+(o.hy||0));g.rotate(tl+(o.tilt||0));st(g,.08,sk,[[-hx*.6,.2],[0,.1]]);
  if(f.st==='bun')disc(g,hr,-d*.03,-.17,.075);if(f.st==='curly')for(let i=0;i<9;i++){const a=Math.PI*(.95+i*.138);disc(g,hr,.145*Math.cos(a),-.02+.14*Math.sin(a),.065)}
  disc(g,sk,0,0,.15);const ex=d*.04;
  g.fillStyle=hr;if(f.st==='cap'){g.beginPath();g.arc(0,-.02,.155,Math.PI,TAU);g.fill();g.fillStyle=tc(f.capc,.6);g.beginPath();g.arc(0,-.035,.162,Math.PI,TAU);g.fill();g.beginPath();g.roundRect(d<0?-.27:-.05,-.065,.32,.04,.02);g.fill()}
  else if(f.st==='glasses'){g.beginPath();g.arc(0,-.03,.155,Math.PI*.97,TAU*1.015);g.quadraticCurveTo(.02,-.12,-.1,-.07);g.lineTo(-.153,-.015);g.fill()}
  else if(f.st==='curly'){for(let i=0;i<5;i++)disc(g,hr,-.11+i*.055,-.1-.02*(i%2),.045)}
  else{g.beginPath();g.arc(0,-.02,.156,Math.PI*.93,TAU*1.035);g.quadraticCurveTo(.06,-.02,.0,-.1);g.quadraticCurveTo(-.06,-.02,-.152,.02);g.fill()}
  const ink=tc('#5a2f45',.5);lids(g,ink,ex,.025,.052,.027,.014);if(f.st==='glasses'){g.strokeStyle=ink;g.lineWidth=.012;for(const k of[-.056,.056]){g.beginPath();g.arc(ex+k,.03,.045,0,TAU);g.stroke()}}
  disc(g,'rgba(240,110,120,.28)',ex-.09,.065,.024);disc(g,'rgba(240,110,120,.28)',ex+.09,.065,.024);
  if(o.laugh){g.fillStyle=ink;g.beginPath();g.ellipse(ex,.065,.042,.036+.012*Math.sin(t*9+(o.ph||0)),0,0,Math.PI);g.fill()}else{g.strokeStyle=ink;g.lineWidth=.013;g.beginPath();if(o.plain){g.moveTo(ex-.022,.085);g.lineTo(ex+.022,.085)}else g.arc(ex,.06,.035,.5,2.64);g.stroke()}
  g.restore();if(o.frontArms)arm(-1,o.L,0,dk);arm(1,o.R,Math.PI,top);if(o.after)o.after(g,bob);g.restore()}

// ---------- main character with posable arms ----------
function heroFig(g,p,t,o){const s=p.s*HK*(o.h||1);g.save();g.translate(p.x,p.y);g.scale(s,s);g.translate(0,-1548);g.lineCap=g.lineJoin='round';const jb=o.laugh?Math.abs(Math.sin(t*7+1))*8:Math.sin(t*1.7)*1.6;g.translate(0,-jb);
  const li=o.lift||0,hx=0,hy=lerp(1019,996,li),ey=lerp(27,-2,li),sh=1080;
  if(o.bag){const b=g.createLinearGradient(0,1080,0,1260);b.addColorStop(0,'#c45f88');b.addColorStop(1,'#8a4574');g.fillStyle=b;g.beginPath();g.roundRect(-62,1078,124,170,34);g.fill();g.fillStyle='#e58aa8';g.beginPath();g.roundRect(-50,1190,100,40,14);g.fill()}
  const G=g.createLinearGradient(0,940,0,1560);G.addColorStop(0,'#ffffff');G.addColorStop(.62,o.warm?'#fff3ee':'#f1f3ff');G.addColorStop(1,o.warm?'#f6d6d0':'#cfd8fb');
  const ln=(w,q)=>{g.strokeStyle=G;g.lineWidth=w;g.beginPath();q.forEach((a,i)=>g[i?'lineTo':'moveTo'](...a));g.stroke()},cv=(w,a,b,c)=>{g.strokeStyle=G;g.lineWidth=w;g.beginPath();g.moveTo(...a);g.quadraticCurveTo(...b,...c);g.stroke()};
  ln(15,[[-6,1288],[-12,1420],[-15,1541+jb]]);ln(15,[[6,1288],[12,1420],[15,1541+jb]]);ln(13,[[-15,1542+jb],[-22,1543+jb]]);ln(13,[[15,1542+jb],[22,1543+jb]]);ln(26,[[0,hy+40],[0,sh+10]]);
  g.fillStyle=G;g.beginPath();g.roundRect(-17,sh-12,34,1302-sh+12,16);g.fill();g.beginPath();g.moveTo(-9,sh-5);g.lineTo(9,sh-5);g.quadraticCurveTo(22,sh+14,30,sh+38);g.lineTo(17,sh+62);g.lineTo(-17,sh+62);g.lineTo(-30,sh+38);g.quadraticCurveTo(-22,sh+14,-9,sh-5);g.fill();
  if(o.bag){g.strokeStyle='#b5527e';g.lineWidth=9;for(const k of[-1,1]){g.beginPath();g.moveTo(k*12,sh-8);g.quadraticCurveTo(k*34,sh+30,k*26,sh+96);g.stroke()}}
  const arms=(only)=>{for(const[k,e,h]of[[-1,o.eL||[-44,1192],o.hL||[-48,1283]],[1,o.eR||[44,1192],o.hR||[48,1283]]]){if(!only){cv(14,[k*9,sh+2],[(k*9+e[0])/2+k*12,(sh+e[1])/2],e);ln(14,[e,h])}g.fillStyle=G;g.beginPath();g.arc(h[0],h[1],11,0,TAU);g.fill()}};
  arms();
  g.fillStyle='rgba(150,160,215,.25)';g.beginPath();g.ellipse(0,hy+64,13,9,0,0,TAU);g.fill();
  g.save();g.translate(0,hy+60);g.rotate(o.laugh?.07*Math.sin(t*3.4):0);g.translate(0,-hy-60);const F=g.createRadialGradient(-14,hy-18,6,0,hy,66);F.addColorStop(0,'#fff');F.addColorStop(.75,'#fcfbff');F.addColorStop(1,o.warm?'#ffe6dc':'#e6eaff');g.fillStyle=F;g.beginPath();g.arc(0,hy,62,0,TAU);g.fill();
  g.strokeStyle='#9d95dc';g.lineWidth=4.6;for(const k of[-23,23]){g.beginPath();if(o.laugh)g.arc(k,hy+ey+9,12.5,Math.PI*1.15,Math.PI*1.85);else g.arc(k+(o.look||0),hy+ey-4,12.5,Math.PI*.15,Math.PI*.85);g.stroke()}
  if(o.laugh){g.fillStyle='#9a6fae';g.beginPath();g.ellipse(0,hy+20,15,15+3*Math.sin(t*9),0,0,Math.PI);g.fill();g.fillStyle='rgba(255,130,170,.35)';for(const k of[-38,38]){g.beginPath();g.ellipse(k,hy+16,9,6,0,0,TAU);g.fill()}}g.restore();
  g.save();g.translate(0,sh+60);const hb=1+.06*Math.sin(t*2.6);g.scale(hb,hb);const q=g.createLinearGradient(0,-24,0,28);q.addColorStop(0,'#ff9cc2');q.addColorStop(1,'#f4639b');g.fillStyle=q;HEART(g,30);g.fillStyle='rgba(255,235,243,.75)';g.beginPath();g.ellipse(-11,-10,5,3.4,-.6,0,TAU);g.fill();g.restore();
  if(o.mid)o.mid(g);if(o.armsLast)arms(1);g.restore();glow(g,p.x,p.y-(1548-sh-60)*s,s*70,ROSE,.26)}

// ---------- the dive: one paper on the bedroom floor ----------
const C0=cam3(12.8),BP=(()=>{const c=papers.filter(p=>p.i%6).map(p=>[p,pr(C0,p.x,0,p.z)]).filter(([,q])=>q.x>150&&q.x<930&&q.y>1380&&q.y<1800);c.sort((a,b)=>Math.hypot(a[1].x-560,a[1].y-1640)-Math.hypot(b[1].x-560,b[1].y-1640));return c[0][0]})();
papers.splice(papers.indexOf(BP),1);
function camDive(t){const u=ease((t-.3)/.95),c=cam3(12.8+t),C={x:lerp(c.x,BP.x,sm(u*1.15)),z:lerp(c.z,BP.z-.001,u),y:lerp(c.y,.27,Math.pow(u,1.7)),f:1500,o:lerp(c.o,540,u),calm:1,k:1};
  const aim=Math.atan2(C.y,BP.z-C.z);C.p=lerp(c.p,aim,sm(u*1.5));C.c=Math.cos(C.p);C.s=Math.sin(C.p);return C}
function bagPage(g,C,t){const on=sm(t/.45),w=lerp(.11,.15,on)*BP.s,h=lerp(.15,.24,on)*BP.s;let a0=BP.a%Math.PI;if(a0>Math.PI/2)a0-=Math.PI;const F=Math.round((BP.a-a0)/Math.PI)%2?-1:1,lf=(.025+.03*Math.max(0,Math.sin((12.8+t)*1.6+BP.i*2)))*(1-on);const a=lerp(a0,0,sm((t-.15)/.75)),ca=Math.cos(a),sa=Math.sin(a),pt=(u,v)=>{const X=BP.x+u*ca-v*sa,Z=BP.z+u*sa+v*ca;return [X,.004,Z]};
  const cor=[pt(-w,-h),pt(w,-h),pt(w,h),pt(-w,h)],up=cor[F>0?2:0],c=pr(C,BP.x,0,BP.z);glow(g,c.x,c.y,c.s*.42,[255,176,212],.55*on,c.s*lerp(.2,.42,C.s));
  up[1]=.004+lf; // same curled corner as in scene 2, flattening as the page lights up
  poly(g,C,cor,rgb(mixc(BP.i%4?[148,165,222]:[180,191,236],[255,240,247],on)));
  for(let k=0;k<4;k++){const v=-h*.6+k*h*.4,e=w*(k===3?.1:.7);poly(g,C,[[-w*.7,v],[e,v],[e,v+.008],[-w*.7,v+.008]].map(q=>{const r=pt(F*q[0],F*q[1]);r[1]=.012;return r}),`rgba(70,84,150,${.55*(1-on)})`)}
  // pictogram lying on the page (vector, so it stays sharp during the dive)
  const P=(u,v)=>pt(u*w*1.15,v*w*1.15),al=sm((t-.15)/.35),col=rgb([239,92,148],al),lt=rgb([255,244,249],al),box=(x0,x1,y0,y1,r,c)=>{const q=[];for(const[cx,cy,s]of[[x1-r,y1-r,0],[x0+r,y1-r,1],[x0+r,y0+r,2],[x1-r,y0+r,3]])for(let i=0;i<=5;i++){const b=(s+i/5)*Math.PI/2;q.push(P(cx+r*Math.cos(b),cy+r*Math.sin(b)))}poly(g,C,q,c)};
  box(-.16,.16,.2,.56,.13,col);box(-.08,.08,.24,.47,.07,rgb([255,240,247],al));box(-.5,.5,-.6,.36,.18,col);box(-.3,.3,-.42,-.08,.07,lt);box(-.24,.24,-.36,-.14,.05,col);box(-.5,.5,.07,.12,.02,lt);
  return cor.map(q=>pr(C,q[0],q[1],q[2]))}

// ---------- schoolyard at sunset ----------
const camY=t=>{const u=sm((t-.6)/2.6);return mkc(lerp(-.34,.3,u),1.42,lerp(-4.15,-3.75,u),850,1500,lerp(540-70,540+60,u))};
const sil=(g,c,pts)=>{g.fillStyle=c;g.beginPath();pts.forEach((q,i)=>g[i?'lineTo':'moveTo'](q[0],q[1]));g.closePath();g.fill()};
const yardKids=Array.from({length:17},(_,i)=>{const v=(i%2?1:-1)*(1.3+1.5*sR(i,41));return {x:-5+10*sR(i,42)-v*1.8,z:3.4+3.4*sR(i,43),vx:v,vz:0,v:Math.abs(v),ph:sR(i,44)*6,h:.74+.14*sR(i,45),w:1,item:i%5===0?'bag':'none',pack:i%3===0,coat:.9,hat:sR(i,46),col:[[176,96,112],[120,96,150],[196,130,104],[98,104,164]][i%4],ucol:[0,0,0]}}).sort((a,b)=>b.z-a.z);
function bicycle(g,c){for(const x of[-.48,.48]){g.strokeStyle='#4a3050';g.lineWidth=.045;g.beginPath();g.arc(x,-.3,.28,0,TAU);g.stroke();g.strokeStyle='rgba(255,214,190,.4)';g.lineWidth=.01;g.beginPath();for(let i=0;i<4;i++){const b=i*Math.PI/4+.3;g.moveTo(x-.26*Math.cos(b),-.3-.26*Math.sin(b));g.lineTo(x+.26*Math.cos(b),-.3+.26*Math.sin(b))}g.stroke()}st(g,.045,c,[[-.48,-.3],[-.18,-.66],[.36,-.68],[0,-.3],[-.48,-.3]]);st(g,.04,c,[[-.22,-.78],[0,-.3]]);st(g,.04,c,[[.48,-.3],[.34,-.86],[.46,-.92]]);st(g,.06,'#4a3050',[[-.32,-.8],[-.12,-.8]])}
function yard(g,t,photo){const C=camY(t),hz=850;
  let q=g.createLinearGradient(0,0,0,hz+30);q.addColorStop(0,'#171a42');q.addColorStop(.42,'#2c2450');q.addColorStop(.72,'#6a3f66');q.addColorStop(.88,'#b9687a');q.addColorStop(1,'#eda27c');g.fillStyle=q;g.fillRect(0,0,W,H);
  const sun=pr(C,-1.1,1.95,40);glow(g,sun.x,sun.y,330,[255,170,110],.5);disc(g,'#ffcf9a',sun.x,sun.y,64);
  for(let i=0;i<6;i++){const x=((i*251+t*14)%1500)-200,y=700+((i*67)%110);g.fillStyle='rgba(255,180,150,.16)';g.beginPath();g.roundRect(x,y,230+i*22,16,8);g.roundRect(x+50,y-13,130,18,9);g.fill()}
  for(let i=0;i<14;i++){const p=pr(C,-20+i*3,0,30),h=p.s*(2.2+1.6*sR(i,51));disc(g,'#6d4468',p.x,p.y-h*.4,h*.62,h*.6)}
  floor(g,C,-40,40,-3.4,40,(()=>{const G=g.createLinearGradient(0,hz,0,H);G.addColorStop(0,'#b56f74');G.addColorStop(.3,'#8d5568');G.addColorStop(1,'#47345f');return G})());
  // chalk court lines, long sunset shadows, fallen leaves
  for(const z of[-.95,1.1])floor(g,C,-9,9,z,z+.05,'rgba(255,226,208,.3)');for(const x of[-2.2,0.02,2.2])floor(g,C,x,x+.05,-.95,1.1,'rgba(255,226,208,.22)');for(let i=0;i<5;i++){const z=-2.75+i*.32;for(const x of i%2?[-1.05,-.72]:[-.885]){floor(g,C,x,x+.3,z,z+.02,'rgba(255,226,208,.4)');floor(g,C,x,x+.02,z,z+.31,'rgba(255,226,208,.4)');floor(g,C,x+.29,x+.31,z,z+.31,'rgba(255,226,208,.4)');floor(g,C,x,x+.3,z+.3,z+.32,'rgba(255,226,208,.4)')}}
  for(const[x,z,h]of[[-.98,.02,1.6],[-.5,.45,1.8],[0,-.12,1.5],[.52,.4,1.6],[.98,.05,1.6]])poly(g,C,[[x-.1,0,z],[x+.1,0,z],[x+.16+h*.16,0,z-h*1.15],[x-.08+h*.16,0,z-h*1.15]],'rgba(40,22,62,.3)');
  for(let i=0;i<26;i++){const x=-2+4*sR(i,111)+.1*Math.sin(t*2+i),z=-2.9+3.4*sR(i,112),p=pr(C,x,0,z);disc(g,['#d9826e','#c46a7c','#e3a070'][i%3],p.x,p.y,p.s*.035,p.s*.014,sR(i,113)*3+t*.4*(i%2))}
  // school building
  const zb=13,X0=.6,X1=9;wall(g,C,X0,X1,0,3.7,zb,'#7c4b6b');wall(g,C,X0-.2,X1,3.55,3.8,zb-.05,'#5d3a60');wall(g,C,X0,X1,1.75,1.86,zb-.02,'#94607a');for(let r=0;r<2;r++)for(let c=0;c<9;c++){const x=X0+.35+c*.95,y=.55+r*1.75;if(r===0&&c===2){wall(g,C,x,x+.8,0,1.5,zb-.03,'#4c2f56');continue}wall(g,C,x,x+.62,y,y+.95,zb-.02,(c*3+r)%4?'#f3b184':'#a0668a');wall(g,C,x+.29,x+.33,y,y+.95,zb-.03,'#7c4b6b')}
  // trees, fence with bicycles, flag
  for(const[x,z,r]of[[-4.6,11,1.25],[-3.2,12.2,1.0],[-6,12,1.4]])at(g,C,x,0,z,g=>{st(g,.2,'#4c3050',[[0,0],[0,-1.5]]);const s=.04*Math.sin(t*1.3+x);disc(g,'#8d4a66',s,-2-r*.2,r*.95,r*.8);disc(g,'#a85c70',s-.3*r,-2.1-r*.3,r*.55,r*.48);disc(g,'#a85c70',s+.4*r,-1.9-r*.1,r*.5,r*.42)});
  const zf=8;wall(g,C,-9,.2,.95,1.02,zf,'#d89a8c');wall(g,C,-9,.2,.3,.36,zf,'#d89a8c');for(let x=-9;x<=.2;x+=.23)wall(g,C,x,x+.035,0,1.12,zf,'#c98a86');
  for(const[x,c]of[[-2.9,'#d56b86'],[-1.75,'#7f8fc4'],[-.65,'#e0a070']])at(g,C,x,0,zf-.35,g=>{g.transform(1,0,.1,1,0,0);bicycle(g,c)});
  at(g,C,.55,0,9,(g)=>{st(g,.055,'#e8b8a4',[[0,0],[0,-2.65]]);disc(g,'#ffd9a8',0,-2.68,.06);const n=14;for(let r=0;r<3;r++){g.fillStyle=['#e07f92','#f6ddd2','#8a74b4'][r];g.beginPath();for(let i=0;i<=n;i++){const u=i/n;g.lineTo(u*1.05,-2.6+r*.21+.09*u*Math.sin(u*6-t*6))}for(let i=n;i>=0;i--){const u=i/n;g.lineTo(u*1.05,-2.6+(r+1)*.21+.09*u*Math.sin(u*6-t*6))}g.fill()}});
  // running kids, football
  for(const P of yardKids){const X=P.x+P.vx*t,p=pr(C,X,0,P.z);if(p.x>-200&&p.x<W+200)person(g,C,P,t,X,P.z,p)}
  const bx=(t*.9)%2,ball={x:bx<1?lerp(-1.75,-.5,bx):lerp(-.5,-1.75,bx-1),y:.16+1.0*Math.abs(Math.sin(Math.PI*bx)),z:3};
  for(const[x,d,c]of[[-1.98,1,FR.tall],[-.27,-1,FR.cap]]){const k=Math.max(0,Math.cos(Math.PI*(bx-(d>0?0:1)))),kick=Math.pow(k,6);at(g,C,x,0,3.05,g=>{fig(g,c,{h:.8,d,laugh:1,ph:x,L:[-.32,-1.2+.1*Math.sin(t*6)],R:[.32,-1.1-.1*Math.sin(t*6)]},t);st(g,.085,'#4a4374',[[0,-.62],[d*.12+d*.1*kick,-.34],[d*.1+d*.28*kick,-.05-.16*kick]])})}
  at(g,C,ball.x,ball.y,ball.z,g=>{g.rotate(t*7);disc(g,'#fff0e6',0,0,.12);g.fillStyle='#6d4468';g.beginPath();for(let i=0;i<5;i++)g.lineTo(.05*Math.cos(i*TAU/5),.05*Math.sin(i*TAU/5));g.fill();for(let i=0;i<5;i++)st(g,.014,'#6d4468',[[.05*Math.cos(i*TAU/5),.05*Math.sin(i*TAU/5)],[.115*Math.cos(i*TAU/5),.115*Math.sin(i*TAU/5)]])});
  // snack cart with steam and vendor
  at(g,C,1.72,0,2.9,g=>{fig(g,{top:'#e8c0a4',bot:'#5a4470',hair:'#5a3c48',skin:'#d9a07c',st:'cap',capc:'#f3d9c8'},{d:-1,L:[-.22,-1.0+.05*Math.sin(t*5)],R:[.24,-.98]},t)});
  at(g,C,1.55,0,2.6,g=>{for(const x of[-.5,.5]){disc(g,'#3c2748',x,-.17,.17);disc(g,'#d89a8c',x,-.17,.07)}rrct(g,'#b5566e',-.72,-.88,1.44,.62,.05);rrct(g,'#f3c19a',-.72,-.92,1.44,.09,.03);for(let i=0;i<4;i++)disc(g,['#ffd9a8','#f08a9c','#ffd9a8','#e6a6c0'][i],-.5+i*.34,-.58,.095);for(const x of[-.68,.68])st(g,.04,'#f3d9c8',[[x,-.9],[x,-1.72]]);for(let i=0;i<8;i++){g.fillStyle=i%2?'#f6ddd2':'#d9667f';g.beginPath();g.moveTo(-.84+i*.21,-1.72);g.lineTo(-.63+i*.21,-1.72);g.lineTo(-.63+i*.21,-1.55);g.quadraticCurveTo(-.735+i*.21,-1.47,-.84+i*.21,-1.55);g.fill()}sil(g,'#b5566e',[[-.8,-1.72],[-.66,-1.87],[.66,-1.87],[.8,-1.72]]);rrct(g,'#8a6a86',-.1,-1.08,.34,.17,.03);
    for(let k=0;k<4;k++){const u=(t*.55+k/4)%1;disc(g,`rgba(255,236,224,${.34*Math.sin(Math.PI*u)})`,.06+.08*Math.sin(u*6+k),-1.12-u*.38,.05+u*.07)}});
  // bell on a pole
  at(g,C,-1.42,0,1.7,g=>{st(g,.06,'#5d3a60',[[0,0],[0,-1.98]]);st(g,.05,'#5d3a60',[[0,-1.94],[.36,-1.94]]);st(g,.03,'#5d3a60',[[0,-1.7],[.2,-1.93]]);g.translate(.3,-1.9);const a=.55*Math.sin(t*9);g.rotate(a);g.fillStyle='#f0b878';g.beginPath();g.moveTo(-.05,.03);g.quadraticCurveTo(-.09,.05,-.1,.18);g.lineTo(-.14,.24);g.lineTo(.14,.24);g.lineTo(.1,.18);g.quadraticCurveTo(.09,.05,.05,.03);g.fill();disc(g,'#a86448',-.12*Math.sin(t*9-.5)*.6,.26,.035);g.rotate(-a);g.strokeStyle='rgba(255,220,180,.5)';g.lineWidth=.014;for(const s of[-1,1])for(const r of[.24,.31]){g.beginPath();g.arc(0,.15,r+.02*Math.sin(t*18),s>0?-.45:Math.PI-.45,s>0?.45:Math.PI+.45);g.stroke()}});
  for(const[x,z,c]of[[-1.12,-.75,'#7f8fc4'],[-.86,-.9,'#d9786c']])at(g,C,x,0,z,g=>{disc(g,'rgba(40,22,62,.35)',0,0,.2,.04);rrct(g,c,-.15,-.36,.3,.36,.1);rrct(g,'rgba(255,230,220,.35)',-.1,-.16,.2,.1,.03);g.strokeStyle=c;g.lineWidth=.03;g.beginPath();g.arc(0,-.36,.06,Math.PI,TAU);g.stroke()});
  for(let i=0;i<7;i++){const d=i%2?1:-1,u=((t*(.2+.06*(i%3))+i*.37)%1),x=d*lerp(-2.2,2.4,u),y=1.5+.5*sR(i,61)+.2*Math.sin(u*7+i),z=.9+2.6*sR(i,62);at(g,C,x,y,z,g=>{g.scale(d,1);g.rotate(-.18*Math.cos(u*7+i));sil(g,'#fff1ea',[[.17,0],[-.15,-.07],[-.08,.0]]);sil(g,'#e2b3b8',[[.17,0],[-.08,0],[-.12,.06]]);st(g,.006,'rgba(255,230,220,.5)',[[-.2,.0],[-.42,.03*Math.sin(t*5+i)]])})}
  // the friends around the teenage main character
  const pose=sm((t-2.1)/.4),L=(a,b)=>a.map((v,i)=>lerp(v,b[i],pose)),w=Math.sin(t*6);
  const base=pr(C,0,0,0);glow(g,base.x,base.y,base.s*.8,[255,226,210],.4,base.s*.2);
  at(g,C,-.5,0,.45,g=>fig(g,FR.tall,{h:1.1,d:.6,laugh:1,ph:1,L:L([-.24,-.82],[-.34,-1.62]),R:[.3,-1.22]},t));
  at(g,C,.52,0,.4,g=>fig(g,FR.long,{h:.98,d:-.6,laugh:1,ph:2.2,strap:1,L:[-.3,-1.2],R:L([.12,-1.12],[.32,-1.58])},t));
  at(g,C,-.98,0,.02,g=>fig(g,FR.bun,{h:.95,d:.8,laugh:1,ph:3.1,strap:1,L:L([-.1,-1.16],[-.3,-1.5]),R:L([.3,-1.02+.04*w],[.28,-1.25])},t));
  at(g,C,.98,0,.05,g=>fig(g,FR.cap,{h:1.0,d:-.8,laugh:1,ph:4.4,L:L([-.32,-1.06-.05*w],[-.3,-1.28]),R:L([.26,-.86],[.36,-1.6])},t));
  const hp=pr(C,0,1.05,0);glow(g,hp.x,hp.y,hp.s*.62,[255,226,214],.3);glow(g,hp.x,hp.y,hp.s*.45,ROSE,.25);
  heroFig(g,pr(C,0,0,-.12),t,{h:.86,laugh:1,bag:1,warm:1,lift:1,eL:L([-52,1180],[-78,1130]),hL:L([-70+6*w,1120],[-104,1030+5*w]),eR:L([50,1186],[60,1160]),hR:L([66,1106-6*w],[84,1070])});
  // paper airplanes, petals/dust, drifting pages
  for(let i=0;i<34;i++){const x=sR(i,71)*W+18*Math.sin(t+i),y=720+((sR(i,72)*1200+t*(16+20*sR(i,73)))%1200);glow(g,x,y,5+7*sR(i,74),[255,206,166],.4)}
  for(const f of floatP)if(f.i<6)fp3(g,C,{...f,z:f.z+.4},t);
  // faded warm wash of an old photo
  g.save();g.globalCompositeOperation='soft-light';g.fillStyle='rgba(255,176,130,.3)';g.fillRect(0,0,W,H);g.restore();g.fillStyle='rgba(214,150,160,.07)';g.fillRect(0,0,W,H);
  if(!photo){ // the friend with the camera, in the foreground with their back to us
    const r=sm((t-1.15)/.6);at(g,C,.66,0,-1.5,g=>{g.translate(.5*(1-r),.33);g.scale(1,1);const c=FR.curl;st(g,.11,c.bot,[[-.07,-.8],[-.09,0]]);st(g,.11,c.bot,[[.07,-.8],[.09,0]]);rrct(g,c.top,-.2,-1.3,.4,.58,.13);rrct(g,'#5a4778',-.14,-1.22,.28,.42,.1);for(const k of[-1,1])st(g,.085,'#b05c7a',[[k*.17,-1.22],[k*.25,-1.2-.08*r],[k*.09-.02,lerp(-.95,-1.43,r)]]);st(g,.09,c.skin,[[0,-1.2],[0,-1.4]]);rrct(g,'#3c2a50',-.17,lerp(-1.02,-1.56,r),.3,.19,.035);for(let i=0;i<12;i++){const a=i*TAU/12;disc(g,c.hair,.12*Math.cos(a),-1.5+.12*Math.sin(a),.075)}disc(g,c.hair,0,-1.5,.15);rrct(g,'#54406c',-.31,lerp(-1.0,-1.58,r),.14,.16,.03)})}
  capDark(g,[18,16,48],.34);vig(g,.45)}

// ---------- the night street, years later ----------
const PW=.21,PHH=PW*16/9;
const K4=[{t:3.3,d:.574,y:1.6,hy:960,f:2960},{t:5.5,d:5.0,y:1.78,hy:872,f:1980},{t:8.4,d:6.0,y:1.8,hy:858,f:1980}];
const photoPos=t=>{const k=ease((t-4.75)/1.75);return {x:lerp(0,.06,k),y:lerp(1.6,.98,k),z:lerp(-.5,-.16,k),r:lerp(0,-.035,sm((t-3.6)/.8))+.16*k,k,w:lerp(1,.82,sm((t-3.6)/2.6))}};
const cam4=t=>{const u=pchip(K4.map(k=>({t:k.t,v:Math.log(k.d)})),t,'v'),s=sm((t-3.3)/2.45);return mkc(lerp(0,-.12,sm((t-3.6)/3)),pchip(K4,t,'y'),-.5-Math.exp(u),pchip(K4,t,'hy'),lerp(2960,1980,s))};
const TS=40; // street clock
// friends as adults. path: x(t), z(t)
const AD=[
 {f:FR.bun,z:t=>.62,x:t=>1.75-.78*(t-3.9),d:-1,v:.8,o:{top:'#c9707a',long:1,L:[-.42,-.92],R:[-.36,-.9,-.02,-1.02],frontArms:1},pr:'stroller'},
 {f:FR.tall,z:t=>.95,x:t=>-2.05+.86*(t-3.9),d:1,v:.9,o:{h:1.08,top:'#4d5a8e',bot:'#34406e',tie:1,R:[.15,-1.4,.3,-1.16],L:[-.2,-.7]},pr:'phone'},
 {f:FR.cap,z:t=>1.9-.95*(t-3.9),x:t=>-.86-.05*(t-3.9),d:-.35,v:.95,o:{strap:1,top:'#6f80ba',R:[.12,-1.02]},pr:'cup'},
 {f:FR.curl,z:t=>3.6-.8*(t-3.9),x:t=>-1.72+.05*(t-3.9),d:.35,v:1,o:{long:1,top:'#b8648a',L:[-.2,-.74],R:[.14,-1.12]},pr:'umb'}];
function adultFriend(g,C,a,t){const X=a.x(t),Z=a.z(t),p=pr(C,X,0,Z);if(p.D<1.1)return;NIGHT=.3;g.save();g.globalAlpha=cl((p.D-1.1)/.7);glow(g,p.x,p.y-p.s*1.1,p.s*.7,[255,170,170],.1);at(g,C,X,0,Z,g=>{
    if(a.pr==='umb'){st(g,.028,tc('#4a4374'),[[.16,-1.0],[.1,-2.0]]);g.fillStyle=tc('#c46a98');g.beginPath();g.moveTo(-.48,-1.8);g.bezierCurveTo(-.4,-2.2,.6,-2.2,.68,-1.8);for(let i=0;i<4;i++)g.quadraticCurveTo(.68-(i+.5)*.29,-1.88,.68-(i+1)*.29,-1.8);g.fill()}
    fig(g,a.f,{...a.o,d:a.d,v:a.v},t);
    if(a.pr==='stroller'){g.translate(-.72,0);const wb=t*3;for(const x of[-.24,.2]){g.strokeStyle='#8ea4e2';g.lineWidth=.035;g.beginPath();g.arc(x,-.13,.11,0,TAU);g.stroke();st(g,.012,tc('#c9d4ff'),[[x-.1*Math.cos(wb),-.13-.1*Math.sin(wb)],[x+.1*Math.cos(wb),-.13+.1*Math.sin(wb)]])}st(g,.03,tc('#c9d4ff'),[[-.24,-.14],[.1,-.46]]);st(g,.03,tc('#c9d4ff'),[[.2,-.14],[-.12,-.46]]);st(g,.035,tc('#c9d4ff'),[[.16,-.5],[.34,-.9]]);g.fillStyle=tc('#8c5f9e');g.beginPath();g.moveTo(-.36,-.62);g.lineTo(.24,-.62);g.quadraticCurveTo(.2,-.36,-.05,-.36);g.quadraticCurveTo(-.32,-.36,-.36,-.62);g.fill();disc(g,tc('#f2c09c',.6),-.14,-.67,.085);lids(g,tc('#5a2f45'),-.15,-.665,.03,.016,.01);g.fillStyle=tc('#d58ab0');g.beginPath();g.moveTo(-.02,-.62);g.lineTo(.26,-.62);g.arc(-.02,-.62,.28,0,-Math.PI*.55,true);g.closePath();g.fill()}
    if(a.pr==='phone'){rrct(g,'#dfe9ff',.13,-1.6,.045,.14,.015);rrct(g,tc('#6a4a66'),-.33,-.74,.27,.2,.03);st(g,.02,tc('#6a4a66'),[[-.24,-.74],[-.24,-.79],[-.15,-.79],[-.15,-.74]])}
    if(a.pr==='cup'){rrct(g,tc('#f0e2ea',.4),.08,-1.16,.085,.13,.02);rrct(g,tc('#d56b86',.4),.075,-1.17,.095,.03,.01)}});g.restore();NIGHT=0}
function cafe(g,C,t){const X=1.42,Z=2.5;NIGHT=.22;const p=pr(C,X,1.2,Z);if(p.D<1){NIGHT=0;return}
  wall(g,C,X-.95,X+1.9,0,2.5,Z+.75,'#27356f');wall(g,C,X-.75,X+1.7,.5,2.05,Z+.74,'#b98a8c');for(let i=0;i<5;i++)wall(g,C,X-.6+i*.5,X-.35+i*.5,.5,.8+(i%2)*.3,Z+.73,'#6a4a72');for(let i=0;i<10;i++)poly(g,C,[[X-.95+i*.28,2.3,Z+.7],[X-.67+i*.28,2.3,Z+.7],[X-.67+i*.28,2.0,Z+.2],[X-.95+i*.28,2.0,Z+.2]],i%2?'#8d5f8a':'#3a4a8c');
  glow(g,p.x+p.s*.2,p.y,p.s*1.2,[255,190,150],.2);
  const seat=(x,z,f,d,ph,h)=>at(g,C,x,0,z,g=>{st(g,.04,tc('#5269b6'),[[-.17,-.44],[-.17,0]]);st(g,.04,tc('#5269b6'),[[.17,-.44],[.17,0]]);st(g,.04,tc('#5269b6'),[[-d*.19,-.95],[-d*.19,-.44],[d*.17,-.44]]);g.translate(0,.36);fig(g,f,{d,laugh:1,ph,h,[d>0?'R':'L']:h},t)});
  const w=Math.sin(t*5)*.05,S=(x,z,f,d,ph,H)=>at(g,C,x,0,z,g=>{for(const k of[-.17,.17])st(g,.04,tc('#5269b6'),[[k,-.44],[k,0]]);st(g,.045,tc('#5269b6'),[[-d*.2,-.98],[-d*.2,-.44],[d*.17,-.44]]);g.save();g.beginPath();g.rect(-1,-3,2,2.62);g.clip();g.translate(0,.37);fig(g,f,{d,laugh:1,ph,...H},t);g.restore();st(g,.1,tc(f.bot),[[0,-.44],[d*.27,-.45],[d*.27,-.05]]);st(g,.08,tc('#2c2148'),[[d*.27,-.035],[d*.35,-.035]])});
  S(X+.52,Z+.12,{top:'#7a86bc',bot:'#3f4a80',hair:'#4d3550',skin:'#d9a07c',st:'glasses'},-1,1.3,{L:[-.3,-1.12+w]});S(X+.02,Z+.42,{top:'#a8688c',bot:'#4a4374',hair:'#6e3f45',skin:'#e6ab88',st:'bun'},.2,2.6,{R:[.24,-1.02-w]});S(X-.46,Z+.1,FR.long,1,.4,{R:[.32,-1.16-w]});
  at(g,C,X+.03,0,Z-.1,g=>{disc(g,'rgba(5,8,28,.4)',0,0,.4,.05);st(g,.045,tc('#8ea4e2'),[[0,-.64],[0,-.03]]);st(g,.045,tc('#8ea4e2'),[[-.2,-.02],[.2,-.02]]);disc(g,tc('#c9d4ff'),0,-.66,.4,.05);for(const[x,c]of[[-.2,'#f6dcc0'],[.06,'#f2a6a0'],[.24,'#f6dcc0']]){rrct(g,tc(c,.5),x-.045,-.76,.09,.1,.02);for(let k=0;k<2;k++){const u=(t*.5+k/2+x)%1;disc(g,`rgba(240,236,255,${.28*Math.sin(Math.PI*u)})`,x+.02*Math.sin(u*7),-.8-u*.26,.02+u*.03)}}});NIGHT=0}

// crowd for this camera (never over the character, the photo or the friends)
const ppl3=[];{let n=0;const ts=[];for(let t=3.7;t<=6.85;t+=.15){const C=cam4(t);ts.push([t,C,pr(C,0,0,0)])}
 for(let i=0;i<40000&&n<125;i++){const tm=3.8+3*sR(i,81),C=cam4(Math.max(tm,5.2)),front=sR(i,82)<.16,walk=!front&&sR(i,83)<.22,z=walk?11.8+sR(i,84):front?-3.2+2.2*sR(i,84):1.5+4.2*sR(i,84),hw=560/C.f*(z-C.z)*1.2+.8,x=C.x+(sR(i,85)*2-1)*hw,dir=sR(i,86)<.5?-1:1,v=1.2+.9*sR(i,87),an=walk?0:(sR(i,88)-.5)*.5,vx=dir*Math.cos(an)*v,vz=Math.sin(an)*v;
  const k=sR(i,89),P={x:x-vx*tm,z:z-vz*tm,vx,vz,v,ph:sR(i,90)*6,h:.9+.14*sR(i,91),w:.9+.2*sR(i,92),item:k<.3?'phone':k<.55?'umb':k<.82?'bag':'none',pack:sR(i,93)<.2,coat:sR(i,94),hat:sR(i,95),col:mixc([40,57,114],[62,84,150],sR(i,96)),ucol:sR(i,97)<.16?[134,76,118]:mixc([50,70,140],[84,108,182],sR(i,98))};
  let bad=false;for(const[t,c,b]of ts){const X=P.x+vx*t,Z=P.z+vz*t,q=pr(c,X,0,Z),half=(P.item==='umb'?.66:.42);if(!walk&&Z>6.1||Math.hypot(X,Z)<1){bad=true;break}if(X>.2&&X<3.4&&Z>1.5&&Z<3.5){bad=true;break}if(q.D<.8)continue;
    if(Z<0&&t>4.6&&q.x+half*q.s>b.x&&q.x-half*q.s<W){bad=true;break}
    if(Z<0&&(Math.abs(q.x-b.x)<half*q.s+.35*b.s||q.D<2.4&&q.x>-half*q.s&&q.x<W+half*q.s)){bad=true;break}
    for(const a of AD){const ax=a.x(t),az=a.z(t);if(Math.hypot(X-ax,Z-az)<.8){bad=true;break}if(Z<az){const r=pr(c,ax,0,az);if(r.D>1&&Math.abs(q.x-r.x)<half*q.s+.3*r.s){bad=true;break}}}if(bad)break}
  if(!bad){ppl3.push(P);n++}}}
const STILL=mk(),sg3=STILL.getContext('2d');let stillReady=false;
function still(){if(stillReady)return;clear(sg3);yard(sg3,TF,true);sg3.fillStyle='rgba(232,190,196,.1)';sg3.fillRect(0,0,W,H);stillReady=true}
function photo(g,C,t){const P=photoPos(t),p=pr(C,P.x,P.y,P.z),w=PW*P.w*p.s,h=PHH*P.w*p.s,b=.011*p.s;g.save();g.translate(p.x,p.y);g.rotate(P.r);g.transform(1,0,-.1*P.k,1-.12*P.k,0,0);
  g.fillStyle='#d8cad6';g.beginPath();g.roundRect(-w/2-b,-h/2-b,w+2*b,h+2*b+b*1.6,b*.4);g.fill();g.drawImage(STILL,-w/2,-h/2,w,h);const q=g.createLinearGradient(-w/2,-h/2,w/2,h/2),s=sm((t-3.5)/.7);q.addColorStop(0,`rgba(255,255,255,${.14*s})`);q.addColorStop(.45,'rgba(255,255,255,0)');q.addColorStop(.5,`rgba(255,255,255,${.1*s})`);q.addColorStop(.56,'rgba(255,255,255,0)');g.fillStyle=q;g.fillRect(-w/2,-h/2,w,h);g.restore();return p}
function street(t){const C=cam4(t),T=TS+t,wide=sm((t-3.6)/1.6),base=pr(C,0,0,0);
  const K=people;clear(a);city(a,C,T);
  for(const c of cars){c._x=c.x;c.x=((c.x+c.dir*c.v*T+33)%66+66)%66-33-c.dir*c.v*T}
  dimA(a,.5,()=>{for(const c of cars)if(c.dir<0)car(a,C,c,T);for(const[x,z]of lamps)if(z>10)lamp(a,C,x,z)});
  const cr=(sel)=>{clear(b);for(let i=0;i<8;i++){clear(sg);const tt=t+((i+.5)/8-.5)*1.1/FPS,L=[];for(const P of ppl3){const X=P.x+P.vx*tt,Z=P.z+P.vz*tt;if(!sel(Z))continue;const p=pr(C,X,0,Z);if(p.D<.8||p.x<-p.s||p.x>W+p.s)continue;L.push([Z,P,X,p])}L.sort((m,n)=>n[0]-m[0]);for(const[Z,P,X,p]of L)person(sg,C,P,tt,X,Z,p);b.globalCompositeOperation='lighter';b.globalAlpha=1/8;b.drawImage(S,0,0)}b.globalAlpha=1};
  cr(z=>z>6.3);a.drawImage(B,0,0);for(const c of cars)if(c.dir>0)car(a,C,c,T);for(const c of cars)c.x=c._x;
  dimA(a,.5,()=>{for(const[x,z]of lamps)if(z>3&&z<10)lamp(a,C,x,z)});ripples(a,C,T);drops(a,T,0,.8);
  glow(a,base.x,base.y,base.s*2,[196,206,255],.34,base.s*2*Math.max(.14,C.s));cr(z=>z>2.4&&z<=6.3);a.drawImage(B,0,0);
  clear(o);o.drawImage(A,-14,-25,W+28,H+50);blurTo(o,A,lerp(9,1.2,wide));o.fillStyle=`rgba(7,11,34,${lerp(.4,.2,wide)})`;o.fillRect(0,0,W,H);capDark(o,[7,11,34],.6);
  cafe(o,C,t);cr(z=>z>0&&z<=2.4);o.drawImage(B,0,0);drops(o,T,1,.5);
  const L=pages.filter((q,i)=>!q.sw).map(q=>[q,pagePos(q,T)]).sort((p,q)=>q[1].z-p[1].z);for(const[q,v]of L)if(v.z>=0)page(o,C,q,T,v,1);
  const F=AD.map(f=>[f,f.z(t)]).sort((m,n)=>n[1]-m[1]);for(const[f,z]of F)if(z>=0)adultFriend(o,C,f,t);
  const mid=pr(C,0,1.25,0);if(mid.D<60){glow(o,mid.x,mid.y,Math.min(1500,base.s*1.05),[150,166,245],.26);glow(o,mid.x,mid.y,Math.min(1400,base.s*.8),ROSE,.34)}
  const P=photoPos(t),q0=pr(C,P.x,P.y,P.z),sH=base.s*HK,cs=Math.cos(P.r),sn=Math.sin(P.r),far=1-sm((t-3.4)/.55),hd=sx=>{const u=sx*(PW*P.w/2+.012+.12*far)*q0.s,v=(PHH*P.w/2*.62+.1*far)*q0.s;return [(q0.x+u*cs-v*sn-base.x)/sH,(q0.y+u*sn+v*cs-base.y)/sH+1548]};
  const hl=hd(-1),hr=hd(1);
  heroFig(o,base,t,{lift:lerp(.85,.1,P.k),armsLast:1,hL:hl,eL:[-62,lerp(1168,1190,P.k)],hR:hr,eR:[62,lerp(1168,1190,P.k)],mid:g=>{g.save();g.setTransform(1,0,0,1,0,0);photo(g,C,t);g.restore()}});
  for(const[f,z]of F)if(z<0)adultFriend(o,C,f,t);
  cr(z=>z<=0);blurTo(o,B,1.5);for(const[q,v]of L)if(v.z<0)page(o,C,q,T,v,1);
  drops(o,T,2,.5*wide);vig(o,lerp(.45,.6,wide))}

// ---------- timeline ----------
const M3=mk(),mg=M3.getContext('2d');
function flash(g,t){const u=(t-TF+.04)/.5;if(u<0||u>1)return;const k=u<.1?u*10:Math.pow(1-(u-.1)/.9,2),q=g.createLinearGradient(0,0,0,1000);q.addColorStop(0,`rgba(255,226,214,${.22*k})`);q.addColorStop(.6,`rgba(255,226,214,${.3*k})`);q.addColorStop(1,`rgba(255,240,232,${.9*k})`);g.save();g.globalCompositeOperation='screen';g.fillStyle=q;g.fillRect(0,0,W,H);g.restore();const p=pr(camY(TF),.45,1.22,-1.6);glow(g,p.x,p.y,760,[255,244,236],.9*k,420)}
function frame3(t){const DV=1.28;
  if(t<DV){const C=camDive(t);globalThis.SITA=1-sm((t-.42)/.24);clear(o);bedroom(o,C,12.8+t,(g)=>{});const q=bagPage(o,C,t),k=sm((t-.62)/.5);
    if(k>0){clear(mg);yard(mg,t);const xs=q.map(p=>p.x),ys=q.map(p=>p.y),x0=Math.min(...xs),x1=Math.max(...xs),y0=Math.min(...ys),y1=Math.max(...ys),e=ease((t-.75)/(DV-.75)),s=lerp(Math.max((x1-x0)/W,(y1-y0)/H),1,e),cx=lerp((x0+x1)/2,540,e),cy=lerp((y0+y1)/2,960,e);
      o.save();o.globalAlpha=k;o.beginPath();q.forEach((p,i)=>o[i?'lineTo':'moveTo'](p.x,p.y));o.closePath();o.clip();o.drawImage(M3,cx-540*s,cy-960*s,W*s,H*s);o.restore()}
    return O}
  if(t<TF){clear(o);yard(o,t);flash(o,t);return O}
  still();if(t<3.3){clear(o);o.drawImage(STILL,0,0);flash(o,t);return O}
  street(t);flash(o,t);return O}
const [,,m,x,y]=process.argv,fs=require('fs');
if(m==='still'){for(const v of x.split(','))fs.writeFileSync(y+v+'.png',frame3(+v).toBuffer('image/png'));console.log('crowd',ppl3.length)}
else if(m==='range'){for(let i=+x;i<+y;i++){frame3(i/FPS);const d=o.getImageData(0,0,W,H).data;let k=0;while(k<d.length)k+=fs.writeSync(1,d,k)}}
