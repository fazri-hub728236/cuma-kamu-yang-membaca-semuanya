// ===================== SCENE 10 (Audio Final 1:44.5-1:56.2) =====================
const V10=22.1,DUR10=11.7;
// slow motion: world clock runs at sp10(t), integrated once
const sp10=t=>lerp(1,.17,sm(t/1.5)*(1-sm((t-7.3)/1.9)));
const WT10=(()=>{const a=[0];for(let i=0;i<2000;i++)a.push(a[i]+sp10((i+.5)/100)/100);return a})();
const wt10=t=>{const q=cl(t,0,19.9)*100,i=Math.floor(q);return lerp(WT10[i],WT10[i+1],q-i)};
const bt10=t=>V10+lerp(wt10(t),t,.45);           // bubbles slow down a little less than the park
const soft10=t=>sm((t-.2)/1.8)*(1-sm((t-7)/2));
// ---------- camera ----------
const KF10=[[0,408,XA,1600],[2.6,424,XA,1612],[6.1,505,XA,1672],[7.35,505,XA-.12,1482],[9.5,492,-1.05,1420],[11.7,446,-1.0,1400]];
const pc10=k=>t=>pchip(KF10.map(a=>({t:a[0],v:a[k]})),t,'v');
const Z10=pc10(1),X10=pc10(2),Y10=pc10(3),cam10=t=>({Z:Z10(t),cx:X10(t),fy:Y10(t)});
// ---------- poses ----------
const KX=XA-.95,GR=.46,PX=XA,PY=.36,P_=(a,b)=>[KX+a,GR+b];
const MID10={hip:[XA-.32,-.42],neck:[XA-.16,-.98],head:[XA-.06,-1.19],ht:.12,ex:.03,ll:[[XA-.3,-.08],[XA-.62,.2]],rl:[[XA-.08,-.1],[XA-.2,.28]],la:[[XA-.3,-.72],[XA-.34,-.44]],ra:[[XA+.06,-.74],[XA+.14,-.46]]};
const CR10={hip:P_(-.04,-.42),neck:P_(.33,-.86),head:P_(.49,-1.03),ht:.3,ex:.05,ll:[P_(.02,-.05),P_(-.36,-.03)],rl:[P_(.3,-.36),P_(.27,-.02)],la:[P_(.2,-.6),P_(.3,-.38)],ra:[P_(.55,-.56),P_(.72,-.2)]};
const KN10={hip:P_(-.02,-.34),neck:P_(.07,-.94),head:P_(.13,-1.16),ht:.14,ex:.05,ll:[P_(.06,-.04),P_(-.34,-.03)],rl:[P_(.14,-.04),P_(-.26,-.02)],la:[P_(-.02,-.66),P_(.16,-.46)],ra:[P_(.34,-.74),P_(.52,-.56)]};
const HG10={hip:P_(-.02,-.3),neck:P_(.11,-.88),head:P_(.22,-1.09),ht:.3,ex:.04,ll:[P_(.06,-.04),P_(-.34,-.03)],rl:[P_(.14,-.04),P_(-.26,-.02)],la:[P_(.1,-.52),P_(.36,-.46)],ra:[P_(.52,-.72),P_(.37,-.52)]};
const CS=.68,CH10={hip:[0,-.46],neck:[0,-.92],head:[0,-1.17],ht:0,ex:0,ll:[[-.05,-.24],[-.06,-.02]],rl:[[.05,-.24],[.06,-.02]],la:[[-.13,-.7],[-.14,-.48]],ra:[[.13,-.7],[.14,-.48]]};
// the child: where it is, how far it is still under water
function child10(t){const s=lerp(.84,CS,sm((t-6.4)/1.1)),up=ease((t-7.95)/1.15),go=ease((t-8.95)/.85),hug=ease((t-9.45)/.95),lk=sm((t-6.95)/.6),sink=1.17*s*(1-up),x=lerp(lerp(PX+.02,PX-.12,up),KX+.35,go),y=lerp(PY+.03,GR+.01,go)+sink,P=JSON.parse(JSON.stringify(CH10)),w=Math.sin(Math.PI*go),ph=go*TAU*1.5;
  for(const[n,q]of[['ll',0],['rl',Math.PI]]){P[n][1][0]+=.11*w*Math.sin(ph+q);P[n][1][1]-=.07*w*Math.max(0,Math.cos(ph+q));P[n][0][0]+=.05*w*Math.sin(ph+q)-.02*w}
  P.ht=-.16*lk*(1-hug)-.2*hug;P.ex=-.055*lk*(1-.3*hug);P.ey=.02-.045*lk*(1-.75*hug);
  P.la=lp(P.la,[[-.26,-.82],[-.36,-1.0]],sm((t-7.7)/.4)*(1-hug));P.la=lp(P.la,[[-.2,-.64],[-.44,-.7]],hug);P.ra=lp(P.ra,[[-.02,-.66],[-.33,-.6]],hug);P.ra=lp(P.ra,[[.1,-.8],[-.02,-.98]],(1-sm((t-7.1)/.5))*0);
  P.head=[P.head[0]-.07*hug,P.head[1]+.01*hug];P.neck=[P.neck[0]-.05*hug,P.neck[1]];
  return {x,y,s,P,up,go,hug,sink,hand:[x+P.la[1][0]*s,y+P.la[1][1]*s]}}
const A10=heroP(V10).P; // sitting alone, looking at both hands
function hero10(t,C){const p=heroP(V10+Math.min(t,3)).P;let P=lp2(A10,p,1-sm((t-2)/1));
  const h=ease((t-3.0)/.95),br=sine((t-3.75)/1.2)*(1-sine((t-5.0)/1.5)),o2=.25*sine((t-6.3)/.5)*(1-sine((t-6.8)/.4));
  P.ra=lp(P.ra,[[XA+.235,-.83],[XA+.035,-.915]],h);P.head=[P.head[0]-.01*h,P.head[1]-.05*h-.062*(br+o2)];P.neck=[P.neck[0],P.neck[1]-.03*h-.05*(br+o2)];P.ht-=.07*h+.05*br;
  P.la=lp(P.la,[[XA-.215,-.86-.03*br],[XA-.1,-.6]],h);P.ra[0]=[P.ra[0][0]+.02*br,P.ra[0][1]-.04*br];P.ra[1]=[P.ra[1][0],P.ra[1][1]-.028*(br+o2)];
  const ld=sm((t-6.5)/.5);P.ht+=.1*ld;P.head=[P.head[0]-.02*ld,P.head[1]+.03*ld];
  const k=ease((t-7.0)/.95);if(k>0){const R=lp2(MID10,CR10,k);P=lp2(lp2(P,MID10,k),R,k);const r=ease((t-8.05)/1.0);let Q=lp2(CR10,KN10,r);const hd=sm((t-7.95)/.25)*(1-ease((t-9.3)/.5));
      if(t>7.95)P=Q;const tgt=[C.hand[0],Math.min(C.hand[1],PY-.04)];const bob=.02*Math.sin((t-7)*5)*(1-r);P.ra=lp(P.ra,[[(P.neck[0]+tgt[0])/2+.03,(P.neck[1]+tgt[1])/2+.09],[tgt[0],tgt[1]+bob]],hd);
      const g=ease((t-9.3)/1.05);P=lp2(P,HG10,g);const sw=.012*Math.sin((t-9.4)*2.1)*g;P.neck=[P.neck[0]+sw*.6,P.neck[1]];P.head=[P.head[0]+sw,P.head[1]]}
  return {P,h,br,k}}
function lp2(A,B,k){return mixP(A,B,k)}
// ---------- bubbles and the ring ----------
const RC10=[XA,-.955],T0R=4.85,rr10=t=>{const u=t-T0R;return u<=0?0:.1+.68*u+.6*Math.max(0,u-1.3)**2};
const pos10=(b,t,h)=>{const T=bt10(t),ring=b.i%2,f=(b.i+.5)/11,a=lerp(-3.5,.36,f)+.34*Math.sin(T*(1.1+.12*(b.i%3))+b.i*1.9)+.1*Math.sin(T*4.1+b.i*2.3),r=(ring?.86:.56)+.05*Math.sin(T*2.3+b.i*1.3);return [h[0]+r*1.04*Math.cos(a)+.018*Math.sin(T*9+b.i),-1.42+r*(ring?.68:.84)*Math.sin(a)+.018*Math.cos(T*8+b.i*2),ring]};
const POP10=(()=>{const L=SW9.map(b=>{let t=T0R;for(;t<8;t+=.01){const p=pos10(b,t,A10.head);if(rr10(t)>=Math.hypot(p[0]-RC10[0],p[1]-RC10[1])-b.r*.45)break}return {b,t}}).sort((a,b)=>a.t-b.t);let q=0;for(const e of L){e.t=Math.max(e.t,q);q=e.t+.085}const m={};for(const e of L)m[e.b.i]=e.t;return m})();
function swarm10(g,t,h,front){for(const b of SW9){const tp=POP10[b.i];if(t>=tp)continue;const p=pos10(b,t,h);if((p[2]===0)!==front)continue;const k=sm((t-tp+.12)/.12);g.save();g.globalAlpha=front?1:.85;g.translate(p[0],p[1]);g.scale(1+.16*k,1+.16*k);thought9(g,0,0,b.r*(front?.84:.94),b.k,bt10(t),1,null,b.i);g.restore()}}
function pops10(g,t,h){for(const b of SW9){const tp=POP10[b.i],u=t-tp;if(u<=0||u>1.7)continue;const p=pos10(b,tp,A10.head),f=Math.max(0,1-u/.3);gl(g,p[0],p[1],.42,[255,150,195],.75*f);for(let i=0;i<20;i++){const r=k=>sR(b.i*40+i,1100+k),a=r(0)*TAU,l=.8+.9*r(1);if(u>l)continue;const d=b.r*(.5+.5*r(2))+.34*(1-Math.exp(-u*3.2))*(.5+r(3)),x=p[0]+d*Math.cos(a)+.03*Math.sin(u*4+i),y=p[1]+d*.85*Math.sin(a)+.13*u*u,q=(1-u/l)*(.75+.25*Math.sin(t*14+i));gl(g,x,y,.055,[255,140,190],.7*q);disc(g,`rgba(255,${i%3?206:240},${i%3?226:246},${q})`,x,y,.009+.011*r(4))}}}
function ring10(g,t){for(let k=0;k<2;k++){const r=rr10(t-k*.55);if(r<=0)continue;const a=(k?.35:.8)*sm((r-.1)/.2)*(1-sm((r-.95)/1.2));if(a<=.01)continue;const[x,y]=RC10;
    g.save();g.globalCompositeOperation='lighter';const R=r+.3,G=g.createRadialGradient(x,y,Math.max(0,r-.42),x,y,R),c=q=>`rgba(255,118,170,${q*a})`;for(const[p,q]of[[0,0],[.3,.05],[.48,.16],[.57,.5],[.585,.62],[.61,.5],[.7,.17],[.85,.04],[1,0]])G.addColorStop(p,c(q));g.fillStyle=G;g.beginPath();g.arc(x,y,R,0,TAU);g.fill();g.restore()}}
// ---------- puddle ----------
function puddle10(g,t,q,C){const px=PX,py=PY;for(const[a,b,c,d]of[[0,0,.73,.195],[-.5,.05,.3,.11],[.52,-.04,.29,.1],[.2,.1,.4,.12]])disc(g,'rgba(62,72,146,.75)',px+a,py+b,c,d);
  const gw=sm((t-6.3)/.7)*(1-sm((t-9.3)/.9));gl(g,px,py,1.0,[255,160,205],.42*gw,.36);
  g.save();g.beginPath();g.ellipse(px,py,.7,.18,0,0,TAU);g.clip();const G=g.createLinearGradient(0,py-.18,0,py+.18);G.addColorStop(0,'#5a5aa6');G.addColorStop(1,'#3a4690');g.fillStyle=G;g.fillRect(px-1,py-.3,2,.6);for(let i=0;i<6;i++)disc(g,`rgba(255,190,200,${.2*(1-.7*q)})`,px-.55+i*.22+.02*Math.sin((V10+t)*2+i),py-.08+.04*(i%2),.05,.02);gl(g,px,py,.5,[170,186,255],.4*(1-sm((t-9)/.8)));gl(g,px,py,.7,[255,150,200],.4*gw,.2);
  const k=sm((t-6.25)/.75);if(k<1){g.save();g.globalAlpha=1-k;const T=V10+t;g.translate(px+.008*Math.sin(T*3),py);g.scale(.86,.74);g.translate(-XA-.02,1.315);me6(g,{...A10,head:[XA+.02,-1.315],neck:[XA,-1.06],ht:.06},T,{ref:1,sad:1,mouth:-1,tears:1,noheart:1});g.restore()}
  const rp=sm((t-7.7)/.3)*(1-sm((t-10)/1));for(let i=0;i<2+3*(rp>0);i++){const z=i>1,u=((z?t*1.1:(V10+lerp(wt10(t),t,.3))*.4)+i*(z?.33:.5))%1,a=(z?.6*rp:.35)*(1-u);g.strokeStyle=`rgba(${z?'255,205,226':'200,210,255'},${a})`;g.lineWidth=.012;const cx=z?PX-.1:px+.1;g.beginPath();g.ellipse(cx,py+.03,.6*u+.05,(.6*u+.05)*.27,0,0,TAU);g.stroke()}g.restore()}
function childDraw10(g,t,C){const k=sm((t-6.25)/.75);if(k<=0)return;g.save();if(C.sink>.004){g.beginPath();g.ellipse(PX,PY,.7,.18,0,0,TAU);g.rect(PX-.7,PY-3,1.4,3);g.clip('nonzero')}
  const dim=lerp(.8,0,sm((t-9.5)/1.1)),T=t+3,cr=1-sm((t-9.8)/.9),sob=.012*Math.sin(t*13)*(1-sm((t-7.2)/.8));g.globalAlpha=k;g.translate(C.x+sob,C.y);const wet=1-sm((t-7.6)/1.2),o={sad:t<10.15,tears:cr,mouth:lerp(-.95,.85,sm((t-9.7)/.8)),dim,ey:C.P.ey};
  gl(g,0,-.75*C.s,.62,[255,200,228],(.3*C.up+.12)*(1-C.hug));g.scale(C.s,C.s);if(wet<1){me6(g,C.P,T,o)}if(wet>0){g.globalAlpha=k*wet;me6(g,C.P,T,{...o,ref:1})}g.restore();
  if(t>7.9&&t<9.3)for(let i=0;i<16;i++){const u=((t-7.95)*1.25+sR(i,1131))%1,a=sm((t-7.95)/.2)*(1-sm((t-8.9)/.35));const x=PX-.12+(sR(i,1132)-.5)*.42,y=PY-.1-.62*C.up*(1-u)+.1*u;disc(g,`rgba(214,226,255,${.8*a*(1-u*.6)})`,x,y,.009,.016)}}
const FF10=Array.from({length:64},(_,i)=>{const r=k=>sR(i,1140+k);return {i,a:r(0)*TAU,r0:1.8+1.6*r(1),r1:.5+.95*r(2),w:(.25+.4*r(3))*(i%2?1:-1),s:.6+.7*r(4),t0:8.1+2.3*r(5),c:i%3}});
function flies10(t,v,hx,hy,front){for(const f of FF10){if((Math.sin(f.a+f.w*t)>0)!==front)continue;const u=sine((t-f.t0)/1.7),al=sm((t-f.t0)/.6);if(al<=0)continue;const a=f.a+f.w*t,r=lerp(f.r0,f.r1,u),x=hx+r*Math.cos(a)+.05*Math.sin(t*1.9+f.i),y=hy+r*.72*Math.sin(a)+.06*Math.sin(t*1.4+f.i*2),X=540+(x-v.cx)*v.Z,Y=v.fy+y*v.Z,b=al*(.62+.38*Math.sin(t*3.1+f.i*1.7))*lerp(1,.05,sm((800-Y)/90));if(b<.03)continue;const c=[[255,176,208],[255,224,168],[255,236,246]][f.c];glow(o,X,Y,24*f.s+8,c,.75*b);disc(o,rgb(mixc(c,[255,255,255],.6),b),X,Y,3.6*f.s)}}
// ---------- frame ----------
function frame10(t){
  const T=V9+V10+wt10(t),v=cam10(t),q=1-sm((t-5.6)/3.4);SOFT=soft10(t);
  clear(o);sky8(o,T,null,15);capDark(o,[7,11,36],.55);park9(o,T,v,q);SOFT=0;
  const C=child10(t),A=hero10(t,C),P=A.P,T9=V10+t;
  // calmer, warmer background behind the hug
  const hv=sm((t-8.6)/1.6),hx=KX+.26,hy=GR-.72;
  if(hv>0){const X=540+(hx-v.cx)*v.Z,Y=v.fy+hy*v.Z,g2=o.createRadialGradient(X,Y,60,X,Y,620);g2.addColorStop(0,`rgba(36,22,72,${.62*hv})`);g2.addColorStop(.55,`rgba(30,20,66,${.42*hv})`);g2.addColorStop(1,'rgba(20,16,54,0)');o.fillStyle=g2;o.fillRect(0,0,W,H)}
  const dm9=.95-.1*flick(T9),lit=sm((t-4.2)/2.0),dim=cl(lerp(dm9,.0,lit)),beat=.5+.5*Math.sin(t*2.6);
  const mouth=t<3?-.75:lerp(lerp(-.75,.35,sm((t-4.8)/1.2)),.85,sm((t-9.6)/.8)),seated=t<7.0;
  at6(o,v,0,0,g=>{puddle10(g,t,q,C);disc(g,'rgba(8,10,38,.45)',0,.02,1.25,.07);bench9(g);swarm10(g,t,P.head,false);seat9(g);ring10(g,t);
    if(!seated){const k=sm((t-7.0)/.8);disc(g,`rgba(8,10,38,${.4*k})`,KX+.02,GR,.46,.06)}if(C.go>0)disc(g,`rgba(8,10,38,${.36*C.go})`,C.x,GR+.01,.2,.04);
    gl(g,P.neck[0],P.neck[1]+.15,1.0,[176,190,255],.34*(1-.6*hv));gl(g,P.neck[0],P.neck[1]+.2,.6+.35*lit,[255,120,175],lerp(.3*(1-dm9),.42+.06*beat,lit)*(1-.6*hv));
    if(hv>0){gl(g,hx,hy,1.5,[255,128,182],(.46+.04*beat)*hv);gl(g,hx,hy,.9,[255,170,206],.24*hv)}
    const front=C.go>0;if(!front)childDraw10(g,t,C);
    me6(g,{...P,lf:C.hug<.2},T9,{mouth,sad:t<5.2,dim,ey:.04-.012*sm((t-9.6)/.8)});
    if(A.h>0&&t<7.9){const z=1-sm((t-7)/.4);gl(g,RC10[0],RC10[1],.3,[255,120,175],.5*lit*z)}
    if(front){childDraw10(g,t,C);
      // forearms that come round the child from outside
      const k=sm((C.hug-.35)/.3);if(k>0){g.save();g.globalAlpha=k;for(const r of[P.ra]){st(g,14*HK,'#f1f3ff',[r[0],r[1]]);disc(g,'#ffffff',...r[1],11*HK)}g.restore()}}
    // two hearts shining together
    if(C.hug>0){const h=C.hug,x=lerp(P.neck[0],P.hip[0],.29),y=lerp(P.neck[1],P.hip[1],.29);gl(g,x,y,.27+.03*beat,[255,110,170],.42*h)}
    swarm10(g,t,P.head,true);pops10(g,t,P.head)});
  flies10(t,v,hx,hy,true);flies10(t,v,hx,hy,false);
  {const q1=o.createLinearGradient(0,0,0,790);q1.addColorStop(0,'rgba(7,11,36,.5)');q1.addColorStop(.78,'rgba(7,11,36,.62)');q1.addColorStop(1,'rgba(7,11,36,0)');o.fillStyle=q1;o.fillRect(0,0,W,790);vig(o,.5)}
  return O}
const [,,m,x,y]=process.argv,fs=require('fs');
(async()=>{await pictures();faces();sprites();
if(m==='still'){for(const v of x.split(','))fs.writeFileSync(y+v+'.png',frame10(+v).toBuffer('image/png'))}
else if(m==='pops')console.log(POP10);
else if(m==='range'){for(let i=+x;i<+y;i++){frame10(i/FPS);const d=o.getImageData(0,0,W,H).data;let k=0;while(k<d.length)k+=fs.writeSync(1,d,k)}}})();
