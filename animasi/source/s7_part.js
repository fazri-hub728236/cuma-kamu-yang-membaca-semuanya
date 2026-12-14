// ===================== SCENE 7 (Audio Final 1:00.0-1:07.5) =====================
const W1=15.8,PWX=410,PHY=470,CW=512,CH=588,CXW=-.15;
const cv=(w,h)=>{const c=createCanvas(w,h);return [c,c.getContext('2d')]};
// ---------- pictures: real moments taken from the earlier scenes ----------
const PIC={};
function shot(name,draw,sx,sy,sw,sh){const [c,g]=cv(W,H);draw(g);const [p,q]=cv(440,Math.round(440*sh/sw));q.drawImage(c,sx,sy,sw,sh,0,0,p.width,p.height);PIC[name]=p}
async function pictures(){const L=require('@napi-rs/canvas').loadImage;
  const nb=await L('g7_born.png'),tw=await L('g7_tower.png');
  shot('born',g=>g.drawImage(nb,0,0),190,545,720,600);
  still();shot('school',g=>g.drawImage(S3?.canvas||sg3.canvas,0,0),120,600,840,700);
  shot('wheel',g=>{g.save();g.scale(.9,.9);MEM.find(f=>f.name==="wheel")(g,1.2);g.restore()},270,0,804,670);
  shot('bath',g=>bath(g,4.1,{Z:300,cx:-.15,fy:1000}),190,380,740,617);
  shot('alarm',g=>g.drawImage(frame6(11.1),0,0),0,1130,740,617);
  shot('fire',g=>{g.save();g.scale(.9,.9);MEM.find(f=>f.name==="fireworks")(g,1.6);g.restore()},200,0,864,720);
  shot('tower',g=>g.drawImage(tw,0,0),190,690,740,617);
  shot('house',g=>g.drawImage(frame6(3.6),0,0),130,790,900,750);
  shot('today',g=>{const q=g.createRadialGradient(540,900,20,540,900,620);q.addColorStop(0,'#33407f');q.addColorStop(1,'#0a1034');g.fillStyle=q;g.fillRect(0,0,W,H);for(let i=0;i<40;i++)disc(g,'rgba(225,225,255,.6)',540+620*(sR(i,801)-.5),600+620*sR(i,802),3+3*sR(i,803));
    at6(g,{Z:330,cx:CXW,fy:1130},0,0,g=>{gl(g,CXW,-.9,1,[170,185,255],.45);me6(g,{...STB},0,{mouth:.3,dim:.3});gl(g,CXW,-.55,.5,[255,190,225],.6);for(const s of[-1,1]){g.fillStyle=s<0?'#fff1f8':'#f1e2fb';g.beginPath();g.moveTo(CXW,-.66);g.lineTo(CXW+s*.42,-.76);g.lineTo(CXW+s*.42,-.48);g.lineTo(CXW,-.38);g.fill()}})},230,560,620,517)}
let S3=null;
// ---------- page faces ----------
const FACE={};
const ink7='rgba(132,98,176,.62)';
function scrawl(g,x,y,w,n,sd,gap=30){g.strokeStyle=ink7;g.lineWidth=3.2;g.lineCap='round';for(let i=0;i<n;i++){const L=w*(i===n-1?.55:.86+.14*sR(sd+i,811));let X=x;while(X<x+L-14){const ww=Math.min(26+44*sR(sd*9+i+X,812),x+L-X);g.beginPath();for(let k=0;k<=8;k++){const a=X+ww*k/8;g[k?'lineTo':'moveTo'](a,y+i*gap+4.2*Math.sin(k*1.7+sd+X))}g.stroke();X+=ww+12}}}
function face(name,fn,left){const [c,g]=cv(CW,CH),q=g.createLinearGradient(left?CW:0,0,left?0:CW,0);q.addColorStop(0,'#cdb6e2');q.addColorStop(.1,'#ecdcf4');q.addColorStop(.4,'#fdf4fc');q.addColorStop(1,'#f3e4f6');g.fillStyle=q;g.fillRect(0,0,CW,CH);g.strokeStyle='rgba(190,150,210,.45)';g.lineWidth=3;g.strokeRect(20,20,CW-40,CH-40);fn(g);FACE[name]=c}
const pic=(g,n,x,y,w)=>{const p=PIC[n],h=w*p.height/p.width;g.save();g.shadowColor='rgba(60,30,100,.4)';g.shadowBlur=14;g.shadowOffsetY=5;rrct(g,'#fff',x-9,y-9,w+18,h+18,6);g.restore();g.drawImage(p,x,y,w,h);return h};
function faces(){
  ['born','school','wheel','bath','alarm'].forEach((n,i)=>face(n,g=>{const h=pic(g,n,46,52,CW-92);scrawl(g,52,52+h+46,CW-104,4,i+3)}));
  face('today',g=>{scrawl(g,56,66,CW-112,4,21);const h=pic(g,'today',112,196,CW-224);scrawl(g,56,196+h+48,CW-112,4,27)});
  face('L0',g=>scrawl(g,56,70,CW-112,16,31),1);face('L1',g=>{const h=pic(g,'fire',96,60,CW-192);scrawl(g,56,60+h+50,CW-112,8,37)},1);
  face('L2',g=>{scrawl(g,56,70,CW-112,6,41);pic(g,'tower',96,270,CW-192)},1);face('L3',g=>{const h=pic(g,'house',96,60,CW-192);scrawl(g,56,60+h+50,CW-112,8,47)},1);
  face('L4',g=>scrawl(g,56,70,CW-112,16,53),1);face('L5',g=>scrawl(g,56,70,CW-112,16,59),1);
  {const [c,g]=cv(CW,CH),q=g.createLinearGradient(0,0,CW,CH);q.addColorStop(0,'#a8508c');q.addColorStop(1,'#5c3486');g.fillStyle=q;g.fillRect(0,0,CW,CH);g.fillStyle='rgba(40,16,70,.35)';g.fillRect(0,0,34,CH);g.strokeStyle='#ffc6dd';g.lineWidth=5;g.strokeRect(62,34,CW-96,CH-68);g.lineWidth=2;g.strokeRect(74,46,CW-120,CH-92);glow(g,CW/2+14,CH/2,170,[255,170,205],.6);g.save();g.translate(CW/2+14,CH/2);g.fillStyle='#ffc1da';HEART(g,58);g.restore();FACE.cover=c}}
// ---------- sprites for the flying pages ----------
const SPR=[];
function sprites(){const mkS=fn=>{const [c,g]=cv(120,150);fn(g);SPR.push(c)},paper=(g,c)=>{g.fillStyle=c;g.beginPath();g.moveTo(6,8);g.lineTo(112,4);g.lineTo(115,120);g.quadraticCurveTo(104,134,92,146);g.lineTo(8,144);g.fill()};
  // 0-2: pages the strangers were holding
  for(const k of[0,1,2])mkS(g=>{paper(g,'#fff6fb');g.fillStyle='#f0447e';if(k===0){g.save();g.translate(60,72);HEART(g,30);g.restore()}else if(k===1){g.beginPath();g.moveTo(60,38);g.lineTo(96,72);g.lineTo(86,72);g.lineTo(86,106);g.lineTo(34,106);g.lineTo(34,72);g.lineTo(24,72);g.fill()}else{disc(g,'#f0447e',60,48,17);g.beginPath();g.ellipse(60,92,20,28,0,0,TAU);g.fill();st(g,4,'#fff6fb',[[44,84],[76,102]])}});
  // 3: handwritten  4: the old school photo  5: page of the loved one's book  6-7: torn pages of the tower
  mkS(g=>{paper(g,'#f4ecfb');scrawl(g,20,34,84,6,5,18)});
  mkS(g=>{rrct(g,'#fdeee6',5,8,110,134,4);g.drawImage(PIC.school,100,0,300,366,14,17,92,102)});
  mkS(g=>{rrct(g,'#e9d3f2',5,5,110,140,4);g.drawImage(PIC.fire,170,0,250,366,13,13,94,124)});
  for(const s of[4,9])mkS(g=>{g.save();g.scale(100,100);crum(g,.6,.75,.95,1.2,0,s+1700,.04);g.restore()})}
const [GLW,gw]=cv(128,128);{const q=gw.createRadialGradient(64,64,4,64,64,64);q.addColorStop(0,'rgba(255,205,235,.55)');q.addColorStop(.4,'rgba(200,170,255,.2)');q.addColorStop(1,'rgba(160,160,255,0)');gw.fillStyle=q;gw.fillRect(0,0,128,128)}
// ---------- river of pages ----------
const OM=[0];for(let i=1;i<=900;i++){const t=i/100,w=t<1.4?0:t<3.5?lerp(.9,6.4,sine((t-1.4)/2.1)):lerp(6.4,.5,sm((t-3.5)/1.1));OM.push(OM[i-1]+w/100)}
const om=t=>{const x=t*100,i=Math.floor(x);return lerp(OM[i],OM[i+1],x-i)};
const DIR=[[-2.5,-.75],[2.5,-1.1],[-2.0,1.7],[2.1,1.5],[-2.4,-2.5],[2.5,-2.7],[.2,2.2],[-2.5,.3],[2.5,.4]],SW_=[.15,.15,.14,.14,.045,.045,.11,.11,.11];
const RIV=Array.from({length:440},(_,i)=>{let u=sR(i,821),k=0;while(u>SW_[k]&&k<8)u-=SW_[k++];const lag=sR(i,822);return {i,k,lag,t0:1.14+1.38*lag+.12*(k%3),sx:DIR[k][0]+.5*(sR(i,823)-.5),sy:DIR[k][1]+.6*(sR(i,824)-.5),r:.66+.075*((k*4)%9)+.2*(sR(i,825)-.5),y:lerp(-1.2,.2,k/8)+.2*(sR(i,826)-.5),a:k*TAU/9*2-lag*4.4+.25*(sR(i,827)-.5),s:.1+.06*sR(i,828),sp:[0,1,2,3,3,4,4,5,5,6,7,3][Math.floor(sR(i,829)*12)],f:1.5+3*sR(i,830),p:sR(i,831)*6,tg:3.1+.5*sR(i,832),stay:i%15===0,bx:sR(i,833)-.5,by:sR(i,834)-.5}});
const YB=-.589;
function river(t,v){const out=[];for(const p of RIV){const q=(t-p.t0)/1.15;if(q<=0)continue;const e=sine(q),a=p.a+om(t)*(1.25-.35*p.r),r=p.r*(p.stay?1.25:1),ox=r*Math.cos(a),oz=r*Math.sin(a),oy=p.y+.16*oz+.05*Math.sin(t*2+p.p);
    const bow=.55*Math.sin(Math.PI*e)*(p.k%2?1:-1);let x=lerp(p.sx,ox,e)-p.sy*bow*.35,y=lerp(p.sy-.6,oy,e)+p.sx*bow*.28,z=oz*e,al=sm(q*5),sc=1;
    if(p.stay){y=lerp(y,y*.55+.25,sm((t-3.6)/1));al*=1-.45*sm((t-4)/1)}else{const g=ease((t-p.tg)/.55);x=lerp(x,p.bx*.5,g);y=lerp(y,YB+p.by*.6,g);z*=1-g;al*=1-sm((t-p.tg-.42)/.18);sc=1-.25*g}
    const pk=1/(1-.28*z),X=540+(CXW+x*pk-v.cx)*v.Z,Y=v.fy+(y-.0)*v.Z;if(X<-120||X>W+120||Y<-120||Y>H+120)continue;
    const hd=Math.hypot(X-v.hx,Y-v.hy)/v.Z,ht=Math.hypot(X-v.hx,Y-v.ty)/v.Z;if(z>-.05&&!p.stay||z>-.05&&t<3.6)al*=sm((Math.min(hd-.23,ht-.17))/.2);
    al*=lerp(1,.26,sm((760-Y)/120)*sm((Y-120)/120));if(al<.02)continue;out.push({p,X,Y,z:p.stay&&t>3.6?Math.min(z,-.01):z,al,s:p.s*sc*pk*v.Z})}
  return out.sort((a,b)=>a.z-b.z)}
function leaf(g,q,t){const p=q.p,c=Math.cos(t*p.f+p.p),w=q.s*(.3+.7*Math.abs(c)),h=q.s*1.25,dk=q.z<0?.75+.25*(1+q.z):1;g.save();g.translate(q.X,q.Y);g.globalAlpha=q.al*(q.z<0?.1:.17);g.globalCompositeOperation='lighter';const R=q.s*1.7;g.drawImage(GLW,-R,-R,2*R,2*R);g.globalCompositeOperation='source-over';g.globalAlpha=q.al*(q.z<0?cl(.62+.3*(1+q.z)-.2):1);g.rotate(.5*Math.sin(t*p.f*.6+p.p*2));g.transform(1,.18*c,0,1,0,0);g.drawImage(SPR[p.sp],-w/2,-h/2,w,h);g.restore()}
// light trails of the streams
function trails(g,t,v){const k=sm((t-1.5)/.7)*(1-sm((t-3.4)/.7));if(k<=0)return;g.save();g.globalCompositeOperation='lighter';g.lineCap='round';for(let i=0;i<9;i++)for(const s of[1,0]){const r=.7+.07*i,a0=om(t)*(1.25-.35*r)+i*TAU/9*2,y=-1.2+i*.16;g.strokeStyle=rgb(i%2?[255,150,200]:[160,170,255],k*(s?.07:.22));g.lineWidth=v.Z*(s?.11:.012);g.beginPath();for(let j=0;j<=22;j++){const a=a0-j*.085,z=r*Math.sin(a),X=540+(CXW+r*Math.cos(a)/(1-.28*z)-v.cx)*v.Z,Y=v.fy+(y+.16*z)*v.Z;g[j?'lineTo':'moveTo'](X,Y)}g.stroke()}g.restore()}
// ---------- the giant book ----------
const FL=[[4.46,.30],[4.76,.31],[5.08,.33],[5.43,.38],[5.84,.62]],RF=['born','school','wheel','bath','alarm','today'],LF=['L0','L1','L2','L3','L4','L5'];
function sheet(g,fr,bk,th,flat){const n=30,lag=.75*Math.sin(th);let x=0,z=0;for(let i=0;i<n;i++){const s=(i+.5)/n,a=flat?0:th-lag*s*s+lag*.25,dx=Math.cos(a)*PWX/n,dz=Math.sin(a)*PWX/n,zf=flat||Math.sin(th)<.02?0:z,bump=13*Math.sin(Math.PI*Math.min(1,s*1.15))*(1-Math.sin(th)),k=1+zf/1500,y=-bump-zf*.10,h=PHY*k,f=Math.cos(a)>=0,im=f?fr:bk,u=f?i/n:1-(i+1)/n;
    const x0=flat?(th>1?-1:1)*x:x,x1=flat?(th>1?-1:1)*(x+dx):x+dx,X=Math.min(x0,x1),w=Math.abs(x1-x0);if(flat&&th>1)g.drawImage(bk,(1-(i+1)/n)*CW,0,CW/n,CH,X-.4,y-h/2,w+.9,h);else g.drawImage(im,u*CW,0,CW/n,CH,f?X:X-.7,y-h/2,w+.7,h);
    const sd=flat?0:.34*Math.sin(a)*(f?.7:1);if(sd>.01){g.fillStyle=`rgba(70,44,120,${sd})`;g.fillRect(X,y-h/2,w,h)}x+=dx;z+=dz}}
function book7(g,t,v){const ap=sm((t-3.25)/.5);if(ap<=0)return;const op=ease((t-3.82)/.62),k=v.Z/620*(.82+.18*ease((t-3.25)/.6)),X=540+(CXW-v.cx)*v.Z,Y=v.fy+YB*v.Z+5*Math.sin(t*1.6)*k;
  glow(g,X,Y,620*k*ap,[214,150,255],.42*ap,470*k);glow(g,X,Y+PHY*.5*k,520*k,[255,160,210],.4*ap,120*k);
  const [c,q]=BK;q.setTransform(1,0,0,1,0,0);q.clearRect(0,0,W,H);q.translate(X-PWX/2*k*(1-op),Y);q.scale(k,k);
  const th=Math.PI*op;
  // boards and paper block
  rrct(q,'#6d2f74',-8,-PHY/2-16,PWX+26,PHY+32,10);if(op>.5)rrct(q,'#6d2f74',-PWX*Math.abs(Math.cos(th))-18,-PHY/2-16,PWX*Math.abs(Math.cos(th))+26,PHY+32,10);
  let done=0,cur=-1,ct=0;FL.forEach(([a,d],i)=>{const u=(t-a)/d;if(u>=1)done=i+1;else if(u>0){cur=i;ct=u}});
  const nR=6-done,nL=done;for(let i=4;i>0;i--){q.fillStyle=i%2?'#d8c0e6':'#f3e6f8';if(nR*.8>i-1)q.fillRect(0,-PHY/2+i*2,PWX+i*2.6,PHY);if(op>=1&&nL*.8>i-1)q.fillRect(-PWX-i*2.6,-PHY/2+i*2,PWX,PHY)}
  const ri=cur>=0?cur+1:done;sheet(q,FACE[RF[ri]],null,0,true);
  if(op>=1)sheet(q,null,FACE[LF[cur>=0?cur:done]],Math.PI,true);
  if(op<1)sheet(q,FACE.cover,FACE.L0,th,false);
  if(cur>=0){const e=cur===4?sine(ct)*.35+ease(ct)*.65:sine(ct),a=Math.PI*e;q.fillStyle=`rgba(50,26,96,${.22*Math.sin(a)})`;q.fillRect(e<.5?0:-PWX,-PHY/2,PWX,PHY);sheet(q,FACE[RF[cur]],FACE[LF[cur+1]],a,false);
    if(cur<4&&ct<.75){const a2=Math.PI*sine(cl(ct*1.35-.25));if(a2>0)sheet(q,FACE.L4,FACE.L5,a2*.96,false)}}
  if(op>.98){const s=q.createLinearGradient(-34,0,34,0);s.addColorStop(0,'rgba(80,46,130,0)');s.addColorStop(.5,'rgba(80,46,130,.35)');s.addColorStop(1,'rgba(80,46,130,0)');q.fillStyle=s;q.fillRect(-34,-PHY/2,68,PHY)}
  g.globalAlpha=ap;g.drawImage(c,0,0);g.globalAlpha=1;
  // light rising out of the pages
  if(op>.2){glow(g,X,Y-PHY*.4*k,430*k,[255,205,235],.2*op,120*k);for(let i=0;i<34;i++){const u=(t*(.22+.25*sR(i,841))+sR(i,842))%1,x=X+(sR(i,843)-.5)*900*k,y=Y+(PHY*.45-u*430)*k;glow(g,x,y,(7+8*sR(i,844))*k,[255,215,240],.75*op*Math.sin(Math.PI*u))}}
  const tc=sm((t-6.72)/.4);if(tc>0)for(let i=0;i<2;i++){const u=cl((t-6.72-i*.22)/.9);if(u>0&&u<1){g.strokeStyle=`rgba(255,120,175,${.6*(1-u)})`;g.lineWidth=4*k;g.beginPath();g.arc(v.tx,v.tty,(14+80*u)*k,0,TAU);g.stroke()}}if(tc>0)glow(g,v.tx,v.tty,95*k,[255,130,180],.55*tc)}
const BK=cv(W,H);
// ---------- camera and timeline ----------
function cam7(t){const s=VB(W1+Math.min(t,1.4)),u=sine((t-1.4)/5.0),Z=lerp(s.Z,620,u),cx=lerp(s.cx,CXW,u),hy0=s.fy-1.525*s.Z,hy=lerp(hy0,900,u),v={Z,cx,fy:hy+1.525*Z};v.hx=540+(CXW-cx)*Z;v.hy=hy;v.ty=v.fy-1.128*Z;
  const k=Z/620,Y=v.fy+YB*Z+5*Math.sin(t*1.6)*k;v.tx=v.hx+(100/CW*PWX)*k;v.tty=Y+(300/CH-.5)*PHY*k;return v}
function frame7(t){const v=cam7(t),k=sm((t-.04)/1.2);clear(o);
  if(k<1)morning(o,W1+.45*(1-Math.pow(1-cl(t/1.2),2)));
  if(k>0){const q=o.createRadialGradient(540,1250,60,540,1150,1250);q.addColorStop(0,`rgba(20,28,74,${k})`);q.addColorStop(.5,`rgba(10,15,48,${k})`);q.addColorStop(1,`rgba(4,7,26,${k})`);o.fillStyle=q;o.fillRect(0,0,W,H)}
  const R=t>1.3?river(t,v):[];trails(o,t,v);for(const q of R)if(q.z<0)leaf(o,q,t);
  // the character
  const tp=sm((t-3.9)/.7),up=sine((t-5.7)/.6),lift=ease((t-6.22)/.6),warm=sm((t-6.75)/.6),br=.008*Math.sin((W1+Math.min(t,.3))*1.5+Math.max(0,t-1.5)*1.5*sm((t-1.5)/1)),P=shiftP(STB,0);P.neck=[P.neck[0],P.neck[1]-br];P.head=[P.head[0]+.015*lift,P.head[1]-br+.02*tp];P.ht=lerp(P.ht,.13,tp);P.lf=true;
  const dm=lerp(lerp(flick(W1+t),.8,sm(t/.8)*.6),.3+.05*Math.sin(t*3),warm);clear(ng);const look={mouth:lerp(-.35,.45,sm((t-6.7)/.6)),sad:t<6.5,ey:.028,dim:dm,nohl:1};
  const wT=(x,y)=>[(x-540)/v.Z+v.cx,(y-v.fy)/v.Z];
  const hand=lp(lp(P.ra[1],[CXW+.33,-1.15],up),wT(v.tx,v.tty),lift),el=lp(lp(P.ra[0],[CXW+.23,-1.065],up),[CXW+.27,-1.065],lift);hand[0]+=.06*Math.sin(Math.PI*up)*(1-lift);const Ph={...P,ra:[el,hand]};
  at6(ng,v,0,0,g=>{gl(g,CXW,P.neck[1]+.1,.95,[176,190,255],.3);me6(g,Ph,t,look);gl(g,CXW,-1.128,.34+.22*warm,[255,110,170],.14+.12*warm)});
  if(t<1.3)capDark(ng,[0,0,0],0);o.globalAlpha=sm(k*2.6);o.drawImage(N6,0,0);o.globalAlpha=1;
  for(const q of R)if(q.z>=0&&t<3.3)leaf(o,q,t);book7(o,t,v);if(t>=3.3)for(const q of R)if(q.z>=0)leaf(o,q,t);
  if(lift>0){at6(o,v,0,0,g=>{g.lineCap=g.lineJoin='round';const path=(w,c)=>{g.strokeStyle=c;g.lineWidth=w;g.beginPath();g.moveTo(...P.neck);g.quadraticCurveTo((P.neck[0]+el[0])/2+(el[0]-P.neck[0])*.12,(P.neck[1]+el[1])/2,...el);g.lineTo(...hand);g.stroke()};g.save();g.beginPath();g.rect(-3,-1.0,6,3);g.clip();g.save();g.translate(.012,.02);path(17*HK,'rgba(70,40,120,.28)');g.restore();path(16.5*HK,'rgba(150,120,200,.75)');path(14*HK,'#f4f5ff');disc(g,'#ffffff',...hand,11*HK);g.restore()})}
  if(k>0){o.save();o.globalAlpha=k;capDark(o,[7,11,36],.55);vig(o,.5);o.restore()}
  return O}
const [,,m,x,y]=process.argv,fs=require('fs');
(async()=>{await pictures();faces();sprites();
if(m==='still'){for(const v of x.split(','))fs.writeFileSync(y+v+'.png',frame7(+v).toBuffer('image/png'))}
else if(m==='range'){for(let i=+x;i<+y;i++){frame7(i/FPS);const d=o.getImageData(0,0,W,H).data;let k=0;while(k<d.length)k+=fs.writeSync(1,d,k)}}})();
