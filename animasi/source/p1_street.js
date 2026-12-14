// ===================== SCENE 2, part 1: street, catchers, flight =====================
const T0=8.6,DUR2=12.8,sm=x=>{x=cl(x);return x*x*(3-2*x)};
const zone=y=>sm((y-130)/110)*(1-sm((y-690)/90));      // caption area
function pchip(keys,t,c){ // smooth, no overshoot
  const n=keys.length;t=cl(t,keys[0].t,keys[n-1].t);let i=0;while(i<n-2&&t>keys[i+1].t)i++;
  const d=k=>(keys[k+1][c]-keys[k][c])/(keys[k+1].t-keys[k].t),m=k=>{if(k<=0||k>=n-1)return 0;const a=d(k-1),b=d(k);return a*b<=0?0:2*a*b/(a+b)};
  const h=keys[i+1].t-keys[i].t,u=(t-keys[i].t)/h,u2=u*u,u3=u2*u;
  return (2*u3-3*u2+1)*keys[i][c]+(u3-2*u2+u)*h*m(i)+(-2*u3+3*u2)*keys[i+1][c]+(u3-u2)*h*m(i+1)}
const fin=C=>{C.p=Math.atan((960-C.hy)/C.f);C.c=Math.cos(C.p);C.s=Math.sin(C.p);C.k=1;return C};
// apartment: the first building right of the gap
const HB=blds.find(b=>b.x0>2&&b.x0<2.5),XW=(HB.x0+HB.x1)/2,Y0=5,ZW=SHOPZ,WX=.85,WY0=Y0+.5,WY1=Y0+2.45,ZB=ZW+4.6;
HB.win=HB.win.filter(w=>Math.abs(w.x-XW)>1.35||w.y>WY1+.3||w.y+.95<WY0-.3);
const c0=cam(T0),K1=[{t:0,x:c0.x,y:c0.y,z:c0.z,hy:960-c0.f*Math.tan(c0.p),f:c0.f},
 {t:1.15,x:-.3,y:2.2,z:-6.5,hy:765,f:2000},{t:3.25,x:.4,y:2.35,z:-6.1,hy:770,f:1950},
 {t:4.35,x:3.3,y:5.9,z:4.8,hy:960,f:1700},{t:5.15,x:XW,y:Y0+1.36,z:12.5,hy:930,f:1500},{t:6.1,x:XW-.06,y:Y0+1.3,z:13.72,hy:900,f:1500},{t:9.8,x:XW+.1,y:Y0+1.28,z:14.0,hy:890,f:1500}];
const cam2=t=>{const C={};for(const k of ['x','y','z','hy','f'])C[k]=pchip(K1,t,k);fin(C);C.calm=sm(t/1.1);return C};

// ---------- pictogram pages ----------
const HEART=(g,s)=>{g.beginPath();g.moveTo(0,.9*s);g.bezierCurveTo(-1.4*s,-.07*s,-.9*s,-1.1*s,-.1*s,-.57*s);g.quadraticCurveTo(0,-.47*s,.1*s,-.57*s);g.bezierCurveTo(.9*s,-1.1*s,1.4*s,-.07*s,0,.9*s);g.fill()};
function icon(g,k,s){ // centred, unit box s
  g.save();g.scale(s,s);g.lineCap='round';g.lineJoin='round';g.lineWidth=.085;g.strokeStyle=g.fillStyle='#ef5c94';
  if(k==='baby'){g.beginPath();g.arc(0,-.2,.21,0,TAU);g.fill();g.beginPath();g.moveTo(-.24,.1);g.quadraticCurveTo(0,-.02,.24,.1);g.quadraticCurveTo(.2,.48,0,.5);g.quadraticCurveTo(-.2,.48,-.24,.1);g.fill();g.strokeStyle='#fff4f9';g.lineWidth=.045;for(const x of[-.08,.08]){g.beginPath();g.arc(x,-.21,.045,.3,2.84);g.stroke()}g.beginPath();g.moveTo(-.2,.16);g.lineTo(.13,.4);g.stroke();g.strokeStyle='#ef5c94';g.beginPath();g.arc(.03,-.43,.06,1.8,5.6);g.stroke()}
  if(k==='bag'){g.beginPath();g.roundRect(-.3,-.26,.6,.72,.14);g.fill();g.beginPath();g.arc(0,-.28,.13,Math.PI,TAU);g.stroke();g.strokeStyle='#fff4f9';g.lineWidth=.05;g.beginPath();g.roundRect(-.18,.1,.36,.22,.05);g.stroke();g.beginPath();g.moveTo(-.3,-.02);g.lineTo(.3,-.02);g.stroke()}
  if(k==='heart'){g.save();g.translate(0,.02);HEART(g,.46);g.restore();g.strokeStyle='#fff4f9';g.lineWidth=.08;g.beginPath();g.moveTo(.02,-.28);g.lineTo(-.1,-.06);g.lineTo(.09,.06);g.lineTo(-.02,.4);g.stroke()}
  if(k==='house'){g.beginPath();g.moveTo(-.42,-.02);g.lineTo(0,-.4);g.lineTo(.42,-.02);g.closePath();g.fill();g.stroke();g.beginPath();g.roundRect(-.3,0,.6,.42,.03);g.fill();g.fillStyle='#fff4f9';g.beginPath();g.roundRect(-.08,.14,.16,.28,.03);g.fill()}
  g.restore()}
function picto(g,C,o,k,size,tilt,tw,al=1,ia=1){const p=pr(C,o.x,o.y,o.z);if(p.D<.35)return;const w=size*p.s,h=w*1.28;if(p.x<-h*1.5||p.x>W+h*1.5||p.y<-h*1.5||p.y>H+h*1.5)return;
  al*=cl((p.D-.35)/.5)*(1-.5*(C.calm||0)*zone(p.y));glow(g,p.x,p.y,h*1.4,[255,176,212],.42*al);
  g.save();g.globalAlpha=al;g.translate(p.x,p.y);g.rotate(tilt);g.scale(Math.max(.25,Math.abs(Math.cos(tw))),1);g.transform(1,.12*Math.sin(tw),0,1,0,0);
  const q=g.createLinearGradient(-w/2,-h/2,w/2,h/2);q.addColorStop(0,'#fff');q.addColorStop(1,'#fbe2ee');g.fillStyle=q;g.beginPath();g.moveTo(-w/2,-h/2);g.quadraticCurveTo(0,-h*.54,w/2,-h/2);g.lineTo(w/2,h/2);g.quadraticCurveTo(0,h*.46,-w/2,h/2);for(let i=1;i<9;i++)g.lineTo(-w/2+w*(((i*37)%10)/10-.4)*.1,h/2-i*h/9);g.closePath();g.fill();
  if(ia<1){g.globalAlpha=al*(1-ia);g.strokeStyle='rgba(138,126,190,.5)';g.lineWidth=Math.max(.7,h*.013);for(let i=0;i<8;i++){g.beginPath();g.moveTo(-w*.34,-h*.36+i*h*.105);g.lineTo(w*(i===7?.05:.34),-h*.36+i*h*.105);g.stroke()}}if(ia>0){g.globalAlpha=al*ia;icon(g,k,w*.8)}g.restore();glow(g,p.x,p.y,w*.6,ROSE,.15*al*ia)}

// ---------- passers-by who catch a page ----------
const mkP=o=>({ph:0,h:1,w:1,item:'none',pack:false,coat:.3,hat:.9,col:[70,92,164],ucol:[98,122,196],v:.6,vx:.6,vz:0,...o});
const CT=[ // x at catch time, z, velocity
 {id:'man',tc:1.75,x:-1.32,z:-1.3,v:-.42,icon:'house',P:mkP({vx:-.42,v:.42,item:'umb',hat:.6,coat:.3,col:[78,100,176],ucol:[112,136,212]})},
 {id:'woman',tc:2.05,x:1.28,z:-1.15,v:-.3,icon:'baby',P:mkP({vx:-.3,v:.3,item:'none',hat:.3,coat:.2,col:[104,92,168]})},
 {id:'kid',tc:2.35,x:1.25,z:1.5,v:-1.35,icon:'bag'},
 {id:'couple',tc:2.75,x:-1.3,z:2.3,v:.36,icon:'heart',P:mkP({vx:.36,v:.36,hat:.6,col:[72,94,168]}),Q:mkP({vx:.36,v:.36,hat:.3,coat:.2,h:.95,ph:.5,col:[128,88,146]})},
 {id:'old',tc:3.05,x:2.02,z:3.1,v:0,icon:'house',P:mkP({v:1e-6,vx:-1e-6,ph:Math.PI/2,hat:.5,h:.94,coat:.3,col:[84,102,166]})}];
const cpos=(c,t)=>c.x+c.v*(t-c.tc);
function handOf(c,t){const s=c.v<0||c.id==='old'?-1:1,X=cpos(c,t),lower=sm((t-c.tc-1.05)/.6),kid=c.id==='kid';return {x:X+s*(kid?.5:.36)+(c.id==='couple'?.1:0),y:lerp(kid?1.08:1.16,kid?1.02:.92,lower),z:c.z-.12}}
const starts=pickStarts(); // swirl pages of scene 1 that become the five + the one we follow
// start from the exact angle and size the page had in scene 1, then ease into the new motion
function ori(i,t,tilt,tw,size){const a=pages[starts[i]],T=T0+t,k=sm((t-.15)/.7),c=Math.max(.2,Math.abs(Math.cos(T*a.r2+a.ph)));return [lerp(.128*a.sz,size,sm((t-.15)/.8)),lerp(a.r1+.35*Math.sin(T*.9+a.p2),tilt,k),lerp(Math.acos(c),tw,k)]}
function pickStarts(){ // visible pages already on the side they will fly to, never across the face
  const C=cam2(0),c=pages.map((a,i)=>[i,pagePos(a,T0),a.sw]).filter(q=>q[2]).map(([i,o])=>[i,pr(C,o.x,o.y,o.z)]).filter(([,p])=>p.D>1.5&&p.y>60&&p.y<1800&&p.x>20&&p.x<1060),used=new Set();
  return [[150,700],[930,900],[900,500],[180,1100],[980,300],[250,350]].map(([x,y])=>{const b=c.filter(q=>!used.has(q[0])).sort((m,n)=>Math.hypot(m[1].x-x,m[1].y-y)-Math.hypot(n[1].x-x,n[1].y-y))[0];used.add(b[0]);return b[0]})}
function cpage(i,t){const c=CT[i],p0=pagePos(pages[starts[i]],T0+Math.min(t,.3)),h=handOf(c,Math.max(t,c.tc)),u=cl((t-.15)/(c.tc-.15)),s=sm(u)*.55+.45*(1-Math.pow(1-u,2)),b=Math.sin(Math.PI*u),sd=i%2?1:-1;
  return {x:lerp(p0.x,h.x,s)+sd*.55*b*Math.cos(u*4),y:lerp(p0.y,h.y,s)+.55*b+.12*Math.sin(u*9)*(1-u)*cl(u*5),z:lerp(p0.z,h.z,s)-.3*b,u}}
function armTo(g,C,c,t,P,X,Z,tg){const p=pr(C,X,0,Z),q=pr(C,tg.x,tg.y-.12,tg.z),k=sm((t-c.tc+.45)/.4),s=p.s*P.h;if(k<=0)return;const sgn=Math.sign(tg.x-X)||1,sx=p.x+sgn*.1*s,sy=p.y-1.34*s,hx=lerp(p.x+sgn*.16*s,q.x,k),hy=lerp(p.y-.85*s,q.y,k);
  g.strokeStyle=rgb(mixc(P.col,ICE,.3));g.lineWidth=.085*s;g.lineCap=g.lineJoin='round';g.beginPath();g.moveTo(sx,sy);g.lineTo((sx+hx)/2,(sy+hy)/2+.1*s);g.lineTo(hx,hy);g.stroke()}
function bigUmb(g,C,X,Y,Z,w,u){const p=pr(C,X,Y,Z);g.save();g.translate(p.x,p.y);g.scale(p.s,p.s);g.strokeStyle='#26346e';g.lineWidth=.03;g.beginPath();g.moveTo(0,.95);g.lineTo(0,-.3);g.stroke();g.beginPath();g.moveTo(-w,0);g.bezierCurveTo(-w*.85,-.5,w*.85,-.5,w,0);for(let i=0;i<5;i++){const s=2*w/5;g.quadraticCurveTo(w-(i+.5)*s,-.09,w-(i+1)*s,0)}const q=g.createLinearGradient(0,-.4,0,0);q.addColorStop(0,rgb(mixc(u,ICE,.25)));q.addColorStop(1,rgb(u));g.fillStyle=q;g.fill();g.strokeStyle='rgba(40,40,90,.5)';g.lineWidth=.014;for(const k of[-.6,-.2,.2,.6]){g.beginPath();g.moveTo(0,-.37);g.quadraticCurveTo(k*w,-.3,k*w,-.04);g.stroke()}g.restore()}
function bike(g,C,c,t){const X=cpos(c,t),p=pr(C,X,0,c.z);if(p.D<.8)return;const gl=sm((t-c.tc+.2)/.3)*(1-sm((t-c.tc-1)/.4)),a=-c.v*t/.3,col='#5d78c8';g.save();g.translate(p.x,p.y);g.scale(-p.s,p.s);g.lineCap=g.lineJoin='round';
  g.fillStyle='rgba(5,8,28,.4)';g.beginPath();g.ellipse(0,0,.75,.1,0,0,TAU);g.fill();
  for(const x of[-.48,.48]){g.strokeStyle='#0d1538';g.lineWidth=.06;g.beginPath();g.arc(x,-.3,.28,0,TAU);g.stroke();g.strokeStyle='#8ea4e2';g.lineWidth=.015;g.beginPath();g.arc(x,-.3,.25,0,TAU);for(let i=0;i<4;i++){const b=a+i*Math.PI/4;g.moveTo(x-.25*Math.cos(b),-.3-.25*Math.sin(b));g.lineTo(x+.25*Math.cos(b),-.3+.25*Math.sin(b))}g.stroke()}
  const ln=(w,k,pts)=>{g.strokeStyle=k;g.lineWidth=w;g.beginPath();pts.forEach((q,i)=>g[i?'lineTo':'moveTo'](...q));g.stroke()};
  ln(.05,'#c05f90',[[-.48,-.3],[-.18,-.66],[.36,-.68],[0,-.3],[-.48,-.3]]);ln(.05,'#c05f90',[[-.22,-.76],[0,-.3]]);ln(.045,'#c05f90',[[.48,-.3],[.34,-.84],[.44,-.9]]);ln(.07,'#16204e',[[-.32,-.78],[-.1,-.78]]);
  const leg=q=>{const px=.13*Math.cos(a*.6+q),py=-.3+.13*Math.sin(a*.6+q);ln(.1,q?'#33488c':'#4862b0',[[-.18,-.82],[.16+px*.4,-.62+(py+.3)*.5],[px,py]])};leg(Math.PI);
  ln(.24,col,[[-.17,-.9],[0,-1.2]]);g.fillStyle='#b65a8c';g.beginPath();g.roundRect(-.34,-1.24,.2,.34,.07);g.fill();leg(0);ln(.075,'#7d96dc',[[.02,-1.2],[.2,-1.0],[.42,-.92]]);
  const hx=.08+.05*gl,hy=-1.44+.03*gl;g.fillStyle='#8399da';g.beginPath();g.arc(hx,hy,.165,0,TAU);g.fill();g.fillStyle='#c46a9a';g.beginPath();g.arc(hx,hy-.02,.18,Math.PI*.98,TAU*1.01);g.fill();
  g.restore();const k=sm((t-c.tc+.4)/.35);if(k>0){const h=cpage(2,t),q=pr(C,h.x,h.y-.1,h.z);g.strokeStyle='#8399da';g.lineWidth=.075*p.s;g.lineCap='round';g.beginPath();g.moveTo(p.x,p.y-1.18*p.s);g.lineTo(lerp(p.x-.3*p.s,q.x,k),lerp(p.y-.95*p.s,q.y,k));g.stroke()}
  glow(g,p.x-.52*p.s,p.y-.78*p.s,.4*p.s,[220,230,255],.6)}
function shelter(g,C){const z=3.75,x0=1.35,x1=3.3;wall(g,C,x0,x1,.5,2.15,z,'rgba(120,150,235,.16)');for(const x of[x0,(x0+x1)/2,x1])wall(g,C,x-.03,x+.03,0,2.3,z,'#34488f');poly(g,C,[[x0-.15,2.36,z-.9],[x1+.15,2.36,z-.9],[x1+.15,2.42,z+.1],[x0-.15,2.42,z+.1]],'#3d539e');wall(g,C,x0-.15,x1+.15,2.26,2.36,z-.9,'#4d66b8');
  wall(g,C,x0+.25,x1-.2,.44,.52,z-.25,'#4d66b8');for(const x of[x0+.4,x1-.4])wall(g,C,x-.03,x+.03,0,.44,z-.25,'#2d3f82');wall(g,C,x1-.75,x1-.12,.6,1.8,z-.03,'rgba(214,112,160,.4)')}
function catcher(g,C,c,t){const X=cpos(c,t),i=CT.indexOf(c);const gl=sm((t-c.tc+.25)/.3)*(1-sm((t-c.tc-1)/.4));
  if(c.id==='old')shelter(g,C);
  if(c.id==='kid')bike(g,C,c,t);
  else{const p=pr(C,X,0,c.z);if(p.D<.8)return;c.P.gl=gl;
    if(c.Q){const q=pr(C,X-.4,0,c.z);c.Q.gl=gl*.8;person(g,C,c.Q,t,X-.4,c.z,q)}
    person(g,C,c.P,t,X,c.z,p);
    if(c.id==='couple')bigUmb(g,C,X-.2,2.02,c.z-.02,.82,[168,92,138]);
    if(c.id==='woman'){const sw=.03*Math.sin(t*5);for(const[k,dx,col,w]of[[0,.24,[196,104,150],.3],[1,.3,[120,146,220],.26]]){g.save();g.translate(p.x,p.y);g.scale(p.s,p.s);g.translate(dx+sw*(k+1),-.72+k*.03);g.strokeStyle='#c9d4ff';g.lineWidth=.018;g.beginPath();g.arc(0,-.02,.07,Math.PI,TAU);g.stroke();g.fillStyle=rgb(col);g.beginPath();g.roundRect(-w/2,0,w,.36,.03);g.fill();g.restore()}
      g.strokeStyle=rgb(mixc(c.P.col,ICE,.24));g.lineWidth=.085*p.s;g.beginPath();g.moveTo(p.x+.1*p.s,p.y-1.34*p.s);g.lineTo(p.x+.25*p.s,p.y-.74*p.s);g.stroke()}
    if(c.id==='old'){g.save();g.translate(p.x,p.y);g.scale(p.s,p.s);g.strokeStyle='#a9baf0';g.lineWidth=.035;g.lineCap='round';g.beginPath();g.moveTo(.24,0);g.lineTo(.22,-.72);g.arc(.16,-.72,.06,0,Math.PI,true);g.stroke();g.fillStyle='#33447f';g.beginPath();g.ellipse(-.02-.05*gl,-1.6+.03*gl,.22,.035,0,0,TAU);g.fill();g.beginPath();g.roundRect(-.14-.05*gl,-1.74+.03*gl,.24,.15,.05);g.fill();g.fillStyle='#dfe6ff';g.beginPath();g.ellipse(-.09-.05*gl,-1.41+.03*gl,.07,.06,0,0,TAU);g.fill();g.restore()}
    armTo(g,C,c,t,c.P,X,c.z,cpage(i,t))}
  const h=cpage(i,t),u=h.u;const q=ori(i,t,(1-sm(u))*Math.sin(t*5+i)*.9+.06*Math.sin(t*2+i),(1-sm(u))*Math.sin(t*6+i)*1.2,.31);picto(g,C,h,c.icon,q[0],q[1],q[2],1,sm(u*3))}

// ---------- extra crowd for this camera ----------
const heroBox=[];for(let t=0;t<=5.3;t+=.1){const C=cam2(t);heroBox.push([t,C,pr(C,0,0,0)])}
function blocks(P,keepStart){for(const[t,C,b]of heroBox){const T=T0+t,X=P.x+P.vx*T,Z=P.z+P.vz*T,q=pr(C,X,0,Z);if(Math.hypot(X,Z)<.8&&!keepStart)return true;if(q.D<.75)continue;const half=(P.item==='umb'?.66:.42)*q.s;
    if(q.D<2.6&&Math.abs(q.x-540)<540+half)return true;
    if(Z<0&&t<4&&Math.abs(q.x-b.x)<half+.3*b.s)return true;
    for(const c of CT){if(Math.abs(Z-c.z)<.35&&Math.abs(X-cpos(c,t))<.8&&t>.8)return true;if(Z>c.z+.25||t<c.tc-.8||t>c.tc+1.1)continue;const r=pr(C,cpos(c,t),0,c.z);if(Math.abs(q.x-r.x)<half+.5*r.s)return true}}return false}
{const keep=people.filter(P=>{const C=cam2(0),X=P.x+P.vx*T0,Z=P.z+P.vz*T0,q=pr(C,X,0,Z),vis=q.D>.8&&Math.abs(q.x-540)<540+q.s;return vis?Z>0||!blocks(P,1):!blocks(P)});people.length=0;people.push(...keep);
 let n=0;for(let i=0;i<30000&&n<190;i++){const tm=rr(.6,4.6),C=cam2(Math.min(tm,3.4)),front=R()<.22,walk=!front&&R()<.2,z=walk?rr(11.7,12.9):front?rr(-3.2,-.3):rr(.5,5.7),hw=560/C.f*(z-C.z)*1.25+1,x=C.x+rr(-hw,hw),a=R()<.75||walk?(R()<.5?0:Math.PI)+rr(-.25,.25)*(walk?0:1):rr(0,TAU),v=rr(1.2,2.1),vx=Math.cos(a)*v,vz=Math.sin(a)*v,T=T0+tm;
  const P={x:x-vx*T,z:z-vz*T,vx,vz,v,ph:rr(0,TAU),h:rr(.9,1.04),w:rr(.9,1.1)},k=R();P.item=k<.3?'phone':k<.55?'umb':k<.82?'bag':'none';P.pack=R()<.2;P.coat=R();P.hat=R();P.col=mixc([40,57,114],[64,86,152],R());P.ucol=R()<.18?[134,76,118]:mixc([50,70,140],[84,108,182],R());
  const q=pr(cam2(0),P.x+vx*T0,0,P.z+vz*T0);if(q.D>.5&&Math.abs(q.x-540)<540+q.s*.7)continue;let bad=false;for(let t=0;t<5;t+=.2){const Z=P.z+vz*(T0+t);if(Z>6.2&&Z<11.5)bad=true}if(bad||blocks(P))continue;people.push(P);n++}}
// scattering of the circling pages
const burst=t=>{const u=Math.max(0,t-.18);return 1-Math.exp(-1.5*u*u/(u+.12))};
pages.forEach((a,i)=>{a.out=2.2+((i*37)%100)/100*6;a.up=.3+((i*53)%100)/100*1.5;a.cv=(((i*29)%100)/100-.5)*2.2});
function flyPos(a,t){if(!a.sw)return pagePos(a,T0+t);const b=burst(t),p=pagePos(a,T0+Math.min(t,.5)),r=Math.hypot(p.x,p.z),an=Math.atan2(p.x,p.z)+a.cv*b,rd=r+a.out*b+.25*Math.max(0,t-.5);
  const y=p.y+a.up*Math.sin(Math.PI*cl(t/2.6))*1.1+(a.up-.8)*b*.5-.32*Math.max(0,t-1.2);return {x:Math.sin(an)*rd,z:Math.cos(an)*rd*lerp(1,.8,b),y:Math.max(.05,y),al:cl((y+.1)/.3)}}
// the page we follow into the window
function lead(t){const C=cam2(t),p0=pagePos(pages[starts[5]],T0+Math.min(t,.3)),a={x:lerp(p0.x,-.72,sm((t-.15)/1.1))+.3*Math.sin(t*2.1)*sm(t-.15),y:lerp(p0.y,2.0,sm((t-.15)/1.3))+.22*Math.sin(t*2.7)*sm(t-.15),z:lerp(p0.z,-.7,sm((t-.15)/1.5))};
  const k=ease((t-3.0)/.9),b={x:C.x+.28*Math.sin(t*3.2),y:C.y-.22+.16*Math.sin(t*4.1),z:C.z+lerp(3.4,2.5,sm(t-4))};let v={x:lerp(a.x,b.x,k),y:lerp(a.y,b.y,k),z:lerp(a.z,b.z,k)};
  const s=ease((t-5.2)/1.5),r={x:XW+.02,y:Y0+.2,z:ZW+2.75};v={x:lerp(v.x,r.x,s)+.22*Math.sin(Math.PI*s)*Math.sin(t*4),y:lerp(v.y,r.y,s),z:lerp(v.z,r.z,s)};
  const e=ease((t-7.75)/.95),cE=cam2(8.7);return {x:lerp(v.x,cE.x+.36,e),y:lerp(v.y,cE.y-.16,e)+.25*Math.sin(Math.PI*e),z:lerp(v.z,cE.z+1.35,e),land:s*(1-e),e}}
