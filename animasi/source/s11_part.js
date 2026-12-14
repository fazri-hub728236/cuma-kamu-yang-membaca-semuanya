// ===================== SCENE 11 (Audio Final 1:56.2-2:25.0) =====================
const V11=DUR10,[PG11,pg11]=[mk(),null],p11=PG11.getContext('2d'),AC11=mk(),a11=AC11.getContext('2d'),TM11=mk(),t11=TM11.getContext('2d');
const key11=(K,t)=>pchip(K.map(a=>({t:a[0],v:a[1]})),t,'v');
// ---------- the three selves ----------
const walk11=t=>sm((t-2.75)/.45)*(1-sm((t-6.7)/.5))+sm((t-15.0)/.5)*(1-sm((t-21.1)/.6));
const PH11=(()=>{const a=[0];for(let i=0;i<3000;i++)a.push(a[i]+7.2*walk11((i+.5)/100)/100);return a})(),ph11=t=>PH11[Math.round(cl(t,0,29.9)*100)];
const kid11=(x,t,w)=>{const P=JSON.parse(JSON.stringify(CH10)),ph=ph11(t)*1.18;for(const[n,q]of[['ll',0],['rl',Math.PI]]){P[n][1][0]+=.15*w*Math.sin(ph+q);P[n][1][1]-=.08*w*Math.max(0,Math.cos(ph+q));P[n][0][0]+=.07*w*Math.sin(ph+q)+.02*w}const b=-.02*w*Math.abs(Math.sin(ph));P.neck[1]+=b;P.head[1]+=b;P.ra=lp(P.ra,[[.15,-.7],[.15+.12*Math.sin(ph),-.5]],w);P.ht=.02*Math.sin(ph)*w;return P};
function pair11(t){const w=walk11(t),i=sm((t-2.6)/.5),hx=-.25,kx=.25,hand=[.03,-.77+.02*w*Math.sin(ph11(t)*2)];
  let H=mixP(shiftP({...STAND,ht:0},hx),shiftP(walkP(ph11(t),1),hx),w),K=kid11(kx,t,w);const br=.006*Math.sin(t*1.8);H.neck=[H.neck[0],H.neck[1]-br];H.head=[H.head[0],H.head[1]-br];H.ex+=.03*i;H.ht+=.03;K.ex=.02*i;
  H.ra=[[hx+.17,-1.08],hand];K.la=[[-.16,-.84],[(hand[0]-kx)/CS,hand[1]/CS]];return {H,K,kx,w}}
function self11(g,P,t,o={},s=1,x=0,y=0){g.save();g.translate(x,y);g.scale(s,s);me6(g,P,t,{mouth:.8,dim:0,ey:.02,...o});g.restore()}
const aura11=(g,x,y,r,a,c=[255,130,185])=>{gl(g,x,y,r,[180,194,255],.3*a);gl(g,x,y+.05,r*.62,c,.42*a)};
function duo11(g,t){const D=pair11(t);aura11(g,-.25,-1.2,1,1);aura11(g,D.kx,-.55,.62,.8);self11(g,D.K,t+3,{mouth:.85},CS,D.kx,.01);self11(g,{...D.H,lf:true},t+2,{});disc(g,'#ffffff',.03,-.77+.02*D.w*Math.sin(ph11(t)*2),11*HK)}
// ---------- A: the park in time-lapse ----------
const cyc11=t=>{const u=cl((t-.5)/2.5);return 2.6*u*u*(1.5-.5*u)},day11=t=>.5-.5*Math.cos(TAU*cyc11(t)),fastA=t=>{const u=Math.max(0,t-.25),r=.9;return t+21*(u<r?u*u/(2*r):u-r/2)};
const TR11=Array.from({length:46},(_,i)=>({y:-1.5+1.75*sR(i,1201),d:i%2?1:-1,v:9+9*sR(i,1202),p:sR(i,1203),l:.9+1.6*sR(i,1204),w:.012+.03*sR(i,1205),c:[[255,190,140],[255,130,175],[150,180,255],[255,232,205]][i%4]}));
function park11(g,t){const t0=V11+t,wT=V9+V10+wt10(V11),k=ease((t-.35)/1.55),c0=cam10(V11),c1={Z:400,cx:KX+.25,fy:1560-GR*400},q=ease((t-.2)/2.3),v={Z:lerp(c0.Z,c1.Z,q),cx:lerp(c0.cx,c1.cx,q),fy:lerp(c0.fy,c1.fy,q)};
  const fa=sm((t-.3)/.7),n=t<.35?1:5;LEAF=1-.88*(fa>0?.5-.5*Math.cos(TAU*cyc11(t)*.77):0);
  for(let i=0;i<n;i++){const tt=t-(i/n)*(1/30)*1.1;clear(a11);sky8(a11,wT+t,null,15);capDark(a11,[7,11,36],.55);park9(a11,wT+fastA(tt),v,0);g.globalAlpha=1/(i+1);g.drawImage(AC11,0,0)}g.globalAlpha=1;LEAF=1;
  const dy=day11(t)*sm((t-.5)/.4);if(dy>0){g.save();g.globalCompositeOperation='screen';const q2=g.createLinearGradient(0,640,0,1920);q2.addColorStop(0,'rgba(120,130,210,0)');q2.addColorStop(.22,`rgba(236,150,150,${.4*dy})`);q2.addColorStop(.6,`rgba(130,130,220,${.34*dy})`);q2.addColorStop(1,`rgba(90,90,180,${.2*dy})`);g.fillStyle=q2;g.fillRect(0,0,W,H);g.restore()}
  const hx=KX+.26,hy=GR-.72,hv=1-.65*k;{const X=540+(hx-v.cx)*v.Z,Y=v.fy+hy*v.Z,g2=g.createRadialGradient(X,Y,60,X,Y,620);g2.addColorStop(0,`rgba(36,22,72,${.62})`);g2.addColorStop(.55,`rgba(30,20,66,${.42})`);g2.addColorStop(1,'rgba(20,16,54,0)');g.fillStyle=g2;g.fillRect(0,0,W,H)}
  const C=child10(t0),A=hero10(t0,C),ms=ease((t-.35)/1.35);
  at6(g,v,0,0,g=>{puddle10(g,t0,0,C);disc(g,'rgba(8,10,38,.45)',0,.02,1.25,.07);bench9(g);seat9(g);
    // light trails of everybody rushing by
    if(fa>0){g.save();g.globalCompositeOperation='lighter';for(const s of TR11){const x=wrap9(s.p*9+s.d*s.v*Math.max(0,t-.3),4.5)+v.cx,G=g.createLinearGradient(x-s.l*s.d,0,x,0);G.addColorStop(0,rgb(s.c,0));G.addColorStop(.8,rgb(s.c,.34*fa));G.addColorStop(1,rgb(s.c,.75*fa));g.strokeStyle=G;g.lineWidth=s.w;g.lineCap='round';g.beginPath();g.moveTo(x-s.l*s.d,s.y);g.lineTo(x,s.y);g.stroke()}g.restore();
      for(let i=0;i<46;i++){const u=(t*(.75+.5*sR(i,1211))+sR(i,1212))%1,x=v.cx-1.6+3.2*sR(i,1213)+.25*Math.sin(u*7+i);disc(g,`rgba(${['240,160,120','236,130,160','180,140,220'][i%3]},${.85*fa*sm((1-u)*5)})`,x,-2.0+2.5*u,.05,.024,u*9+i)}}
    disc(g,'rgba(8,10,38,.4)',KX+.02,GR,.46,.06);disc(g,'rgba(8,10,38,.36)',lerp(C.x,KX+.5,ms),GR+.01,.2,.04);
    const P0=A.P,beat=.5+.5*Math.sin(t0*2.6);gl(g,P0.neck[0],P0.neck[1]+.15,1.0,[176,190,255],.34*.4*(1-k));gl(g,P0.neck[0],P0.neck[1]+.2,.95,[255,120,175],(.42+.06*beat)*.4*(1-k));gl(g,hx,hy,1.5,[255,128,182],(.46+.04*beat)*hv);gl(g,hx,hy,.9,[255,170,206],.24*hv);
    if(NOD11)return;const D=pair11(t),S=shiftP(D.H,KX+.25,GR),P=mixP(P0,S,k);{const r=ease((t-.15)/.7)*(1-ease((t-1.0)/.8));P.ra=lp(P.ra,[[P.neck[0]+.22,P.neck[1]+.28],[P.neck[0]+.3,P.neck[1]+.52]],r*.7);P.la=lp(P.la,[[P.neck[0]-.1,P.neck[1]+.32],[P.neck[0]-.12,P.neck[1]+.58]],r*.7)}
    aura11(g,S.neck[0],P.neck[1]+.2,1,k);aura11(g,KX+.5,GR-.55,.62,.8*k);
    const kx=lerp(C.x,KX+.5,ms),K=lp11(C.P,D.K,ms),dm=1-sm((t-.2)/.35);
    me6(g,{...P,lf:true},V10+t0,{mouth:.85,dim:0,ey:lerp(.028,.02,k)});
    self11(g,K,t0+3,{mouth:.85,ey:lerp(C.P.ey,.02,ms)},CS,kx,lerp(C.y,GR+.01,ms));
    if(dm>0){g.save();g.globalAlpha=dm;st(g,14*HK,'#f1f3ff',[P.ra[0],P.ra[1]]);g.restore()}disc(g,'#ffffff',...P.ra[1],11*HK);
    {const h=1-k,x=lerp(P.neck[0],P.hip[0],.29),y=lerp(P.neck[1],P.hip[1],.29);gl(g,x,y,.27+.03*beat,[255,110,170],.42*h)}});
  const fo=1-sm((t-.6)/1.2);if(fo>0&&g===o){g.save();g.globalAlpha=fo;flies10(t0,c0,hx,hy,true);flies10(t0,c0,hx,hy,false);g.restore()}}
let NOD11=false;const lp11=(A,B,k)=>{const r=mixP(A,B,k);return r};
// ---------- B: pages of earlier moments ----------
const VB_11=(cx,Z=300,fy=1400)=>({Z,cx,fy});
const wall11=(g,c,d,f1,f2,fy=1400)=>{const q=g.createLinearGradient(0,500,0,fy);q.addColorStop(0,c);q.addColorStop(1,d);g.fillStyle=q;g.fillRect(0,0,W,fy);const r=g.createLinearGradient(0,fy,0,H);r.addColorStop(0,f1);r.addColorStop(1,f2);g.fillStyle=r;g.fillRect(0,fy,W,H-fy)};
const BG11=[
 (g,t,x)=>{wall11(g,'#3a1c40','#8a4450','#7a3e4c','#3a2042');at6(g,VB_11(x),0,0,g=>{for(let i=-9;i<10;i++)st(g,.012,'rgba(255,190,160,.12)',[[i*.5,-3],[i*.5,0]]);rrct(g,'#5c2c44',-4.5,-.1,9,.1,0);gl(g,1.25,-1.2,1.5,[255,190,120],.6);
   rrct(g,'#c4606c',-2.7,-2.1,.25,2.0,.04);rrct(g,'#2b2a66',-2.5,-2.05,.9,1.1,.03);for(let i=0;i<7;i++)disc(g,'rgba(255,240,220,.8)',-2.4+.12*i,-1.95+.3*sR(i,1),.012);rrct(g,'#c4606c',-1.62,-2.1,.25,2.0,.04);
   for(const[a,b,w,h]of[[-.95,-1.95,.42,.34],[-.4,-2.05,.3,.4],[.02,-1.9,.36,.28]]){rrct(g,'#f0b48c',a,b,w,h,.02);rrct(g,'#7c3c54',a+.03,b+.03,w-.06,h-.06,.01);g.fillStyle='#ff9dbb';g.save();g.translate(a+w/2,b+h/2);HEART(g,.07);g.restore()}
   rrct(g,'#a8604e',1.0,-.62,.55,.62,.03);st(g,.04,'#e8c090',[[1.25,-.62],[1.25,-.95]]);g.fillStyle='#ffd9a0';g.beginPath();g.moveTo(1.05,-.92);g.lineTo(1.45,-.92);g.lineTo(1.35,-1.25);g.lineTo(1.15,-1.25);g.fill();
   rrct(g,'#e8b07c',1.9,-.75,1.1,.08,.02);for(let i=0;i<7;i++)st(g,.035,'#e8b07c',[[1.94+i*.17,-.72],[1.94+i*.17,-.22]]);rrct(g,'#e8b07c',1.9,-.25,1.1,.08,.02);for(const a of[1.93,2.97])st(g,.05,'#c88a60',[[a,-.8],[a,0]]);for(let i=0;i<3;i++){const s=2.2+i*.25;st(g,.008,'#f0d0b0',[[s,-1.9],[s+.03*Math.sin(t*2+i),-1.45]]);disc(g,['#ffc4a0','#ff9dbb','#ffe0a8'][i],s+.03*Math.sin(t*2+i),-1.42,.06)}
   g.save();g.translate(-1.15,.08);fig(g,FK[0],{h:1.04,d:.7,L:[-.1,-.95],R:[.24,-1.02],tilt:.12,top:'#c0566a'},t);rrct(g,'#fff0ec',.02,-1.12,.34,.16,.08);disc(g,'#f3c9a8',.34,-1.06,.075);g.restore();g.save();g.translate(-.62,.08);fig(g,FK[3],{h:1.1,d:-.7,L:[-.26,-1.0],tilt:-.12,ph:2},t);g.restore();
   g.save();g.translate(.55,.16);rrct(g,'#e8a060',-.3,-.22,.55,.2,.1);disc(g,'#e8a060',.27,-.22,.11);for(const a of[.2,.34]){g.beginPath();g.moveTo(a-.04,-.3);g.lineTo(a+.04,-.3);g.lineTo(a,-.4);g.fill()}st(g,.05,'#e8a060',[[-.28,-.1],[-.45,-.16-.06*Math.sin(t*3)]]);g.restore()})},
 (g,t,x)=>{wall11(g,'#41245a','#d07a78','#9a5a70','#4c2e58');at6(g,VB_11(x),0,0,g=>{gl(g,-1.4,-.8,1.5,[255,200,140],.5);rrct(g,'#7c4068',-3.4,-1.95,6.6,1.95,.03);rrct(g,'#97507a',-3.5,-2.05,6.8,.14,.03);for(let i=0;i<9;i++){const a=-3.2+i*.72;rrct(g,'#ffd9a0',a,-1.7,.4,.5,.03);st(g,.02,'#7c4068',[[a+.2,-1.7],[a+.2,-1.2]]);rrct(g,i%2?'#ffd9a0':'#e8a080',a,-.95,.4,.5,.03)}rrct(g,'#5c2c54',-.35,-.95,.7,.95,.03);
   for(let i=0;i<11;i++){const u=(i/10),y=-2.3+.25*Math.sin(Math.PI*u);g.fillStyle=['#ff9dbb','#ffe0a8','#b8a8f0'][i%3];g.beginPath();const a=-3+i*.6;g.moveTo(a,y);g.lineTo(a+.2,y);g.lineTo(a+.1,y+.2+.02*Math.sin(t*5+i));g.fill()}
   tree9(g,-3.0,2.2,'#a85a74','#5c3450',t,1);tree9(g,2.9,2.3,'#a85a74','#5c3450',t,3);
   for(const[a,f,o2,y]of[[-2.2,1,{laugh:1,R:[.3,-1.65+.08*Math.sin(t*9)]},.1],[-1.65,2,{laugh:1,d:.6},.2],[-1.1,6,{laugh:1,L:[-.3,-1.6-.08*Math.sin(t*8)]},.08],[1.1,4,{laugh:1,R:[.3,-1.6+.1*Math.sin(t*9)],ph:2},.1],[1.75,7,{laugh:1,d:-.6,ph:1},.2],[2.3,9,{laugh:1,ph:3},.1]]){g.save();g.translate(a,y);fig(g,FK[f],{h:.76,...o2},t);g.restore()}
   const bu=Math.abs(Math.sin(t*4.2));disc(g,'#ff9dbb',-.55,.1-.6*bu,.11);for(let i=0;i<3;i++)disc(g,'rgba(255,220,200,.35)',-2+i*1.9+.2*Math.sin(t+i),.5,.4,.05)})},
 (g,t,x)=>{wall11(g,'#0c1036','#2a2464','#2c2a64','#171a46');at6(g,VB_11(x),0,0,g=>{for(let i=0;i<14;i++)rrct(g,'#201f54',-5+i*.8,-1.4-1.2*sR(i,1221),.66,3,.02);strings9(g,t,[-4,-2,0,2,4],-2.15);strings9(g,t+2,[-3,-1,1,3],-1.95);stall9(g,-2.9,t,2);stall9(g,-.75,t,0);stall9(g,1.4,t,1);stall9(g,3.5,t,2);for(let i=0;i<5;i++){const a=-3.4+i*1.7;gl(g,a,-2.1,.45,[255,110,130],.5);disc(g,'#f0607e',a,-2.1+.02*Math.sin(t*2+i),.15,.18);rrct(g,'#ffd9a0',a-.07,-2.3,.14,.04,.01)}
   for(let i=0;i<9;i++){const d=i%2?1:-1,a=wrap9(i*.9+d*.7*t,4);g.save();g.translate(a,.08+.07*(i%3));fig(g,FK[(i*3+1)%10],{h:.95,d,v:.8,ph:i,laugh:i%2},t);g.restore()}})},
 (g,t,x)=>{wall11(g,'#0d1238','#2b3a80','#26316e','#141a48');at6(g,VB_11(x),0,0,g=>{for(let i=-12;i<13;i++)st(g,.01,'rgba(150,176,255,.16)',[[i*.4,-3],[i*.4,0]]);for(let i=0;i<8;i++)st(g,.01,'rgba(150,176,255,.16)',[[-5,-i*.4],[5,-i*.4]]);gl(g,.2,-1.3,1.6,[150,190,255],.4);
   rrct(g,'#a9c0ff',-1.15,-2.02,2.3,1.5,.12);rrct(g,'#2f4690',-1.07,-1.94,2.14,1.34,.08);g.save();g.beginPath();g.roundRect(-1.07,-1.94,2.14,1.34,.08);g.clip();const D=pair11(t);g.translate(x*.35+.1,-.12);g.scale(.74,.74);self11(g,D.K,t+3,{ref:1},CS,D.kx,0);self11(g,{...D.H,lf:true},t,{ref:1});g.restore();g.fillStyle='rgba(220,232,255,.14)';g.beginPath();g.moveTo(-.9,-1.94);g.lineTo(-.45,-1.94);g.lineTo(-.85,-.6);g.lineTo(-1.07,-.6);g.lineTo(-1.07,-1.4);g.fill();
   rrct(g,'#c8d6ff',-1.25,-.5,2.5,.16,.06);g.fillStyle='#93a8ea';g.beginPath();g.moveTo(-.6,-.36);g.lineTo(.6,-.36);g.lineTo(.3,-.02);g.lineTo(-.3,-.02);g.fill();st(g,.05,'#e6eeff',[[0,-.5],[0,-.72],[.14,-.72],[.14,-.66]]);const u=(t*1.6)%1;disc(g,'rgba(190,220,255,.9)',.14,-.62+.12*u,.014,.022);rrct(g,'#ff9dbb',.8,-.68,.1,.18,.02);rrct(g,'#b8a8f0',.95,-.64,.1,.14,.02);
   rrct(g,'#5d74c8',-2.7,-1.6,.08,1.0,.02);rrct(g,'#ff9dbb',-2.62,-1.55,.6,.75,.04);rrct(g,'#4a5fae',1.9,-2.1,1.1,2.1,.04);disc(g,'#ffd9a0',2.06,-1.0,.04);for(let i=0;i<9;i++){const q=(t*.25+i/9)%1;disc(g,`rgba(200,220,255,${.3*Math.sin(Math.PI*q)})`,-1.4+i*.35+.1*Math.sin(q*6+i),-.6-1.1*q,.04+.04*sR(i,3))}})},
 (g,t,x)=>{wall11(g,'#0d1038','#6a4588','#55507e','#2a2858');at6(g,VB_11(x),0,0,g=>{for(let i=0;i<30;i++)disc(g,'rgba(255,240,250,.6)',-4+8*sR(i,1231),-3+1.8*sR(i,1232),.01);
   for(const[X,n,w]of[[-2.2,5,1.5],[.2,7,1.9],[2.7,4,1.4]])for(let k=0;k<n;k++){const y=-k*.36,a=X+.05*Math.sin(k*2.1);rrct(g,'#2b2558',a-w/2+.06,y-.3,w-.12,.3,.01);gl(g,a,y-.15,.4,[255,170,150],.3);for(let j=0;j<3;j++)disc(g,j%2?'#ffd2b0':'#ff9dbb',a-.4+j*.4,y-.15+.02*Math.sin(t*3+k+j),.035);crum(g,a,y-.34,w,.12,0,2400+k+Math.round(X*10),.05)}
   for(let i=0;i<24;i++){const q=(t*.18+sR(i,1233))%1;g.save();g.translate(-3.5+7*sR(i,1234)+.3*Math.sin(q*6+i),.2-2.6*q);g.rotate(Math.sin(t*2+i));rrct(g,`rgba(238,236,255,${.85*Math.sin(Math.PI*q)})`,-.05,-.07,.1,.14,.005);g.restore()}
   for(let i=0;i<22;i++)crum(g,-4.2+i*.4,.12+.5*sR(i,1235),.45,.34,sR(i,1236)*3,2500+i,.05)})}];
const FL11=[2.95,3.75,4.45,5.15,5.85,6.55],FD11=.42;
function stage11(g,k,t){ // k=-1 park, 0..4 memories, 5 the void with the book
  if(k<0)park11(g,t);else if(k<5){BG11[k](g,t,(t-FL11[k])*.95-.55);const q=g.createLinearGradient(0,0,0,900);q.addColorStop(0,'rgba(7,10,36,.8)');q.addColorStop(.66,'rgba(8,11,38,.6)');q.addColorStop(1,'rgba(8,11,38,0)');g.fillStyle=q;g.fillRect(0,0,W,900);
    const r=g.createRadialGradient(540,1250,150,540,1250,760);r.addColorStop(0,'rgba(24,16,58,.3)');r.addColorStop(1,'rgba(24,16,58,0)');g.fillStyle=r;g.fillRect(0,0,W,H);at6(g,{Z:400,cx:0,fy:1560},0,0,g=>{disc(g,'rgba(10,8,34,.4)',-.25,.01,.34,.04);disc(g,'rgba(10,8,34,.4)',.25,.02,.22,.03)})}
  else world11(g,t)}
// turning page: the old picture folds over the left edge like a book page
function turn11(g,src,e){const a=e*Math.PI/2*1.02,c=Math.max(0,Math.cos(a)),w=W*c;if(w<2)return;const n=24,lift=70*Math.sin(a*2)*.8;for(let i=0;i<n;i++){const u=i/n,u2=(i+1)/n,bow=.08*Math.sin(Math.PI*u)*Math.sin(a*2),bow2=.08*Math.sin(Math.PI*u2)*Math.sin(a*2),x=w*(u+bow),x2=w*(u2+bow2),h=lift*u;g.drawImage(src,W*u,0,W/n+.5,H,x,-h,x2-x+1,H+2*h)}
  const q=g.createLinearGradient(0,0,w,0);q.addColorStop(0,`rgba(8,8,34,${.55*e})`);q.addColorStop(.75,`rgba(20,14,50,${.28*e})`);q.addColorStop(1,`rgba(255,226,240,${.5*Math.min(1,e*4)})`);g.fillStyle=q;g.fillRect(0,-90,w,H+180);
  const s=g.createLinearGradient(w,0,w+130,0);s.addColorStop(0,`rgba(6,6,28,${.5*(1-e)+.1})`);s.addColorStop(1,'rgba(6,6,28,0)');g.fillStyle=s;g.fillRect(w,0,130,H);g.fillStyle=`rgba(255,240,248,${.85*Math.min(1,e*5)})`;g.fillRect(w-5,-90,6,H+180)}
// ---------- C..F: the book, the path, the future ----------
const HZ=900,DR=660,ZP=330,dist11=t=>2.4*lerp(sm((t-15.2)/6.3),sine((t-15.1)/6.3),.6);
const dawn11=t=>key11([[6.5,0],[8.4,.04],[11.5,.4],[15.2,.52],[21.5,.92],[25,1],[28.8,1]],t);
const ZM11=t=>key11([[6.5,1],[9.5,1],[12.3,1.72],[13.7,1.72],[15.7,1],[21,1],[22.7,1.3],[23.7,1.3],[26.6,.54],[28.8,.47]],t),OY11=t=>key11([[6.5,0],[21,0],[22.7,-62],[23.7,-62],[26.6,52],[28.8,60]],t);
const mx11=(a,b,k)=>rgb(mixc(hex(a),hex(b),k));
function sky11(g,t,hy){const D=dawn11(t),q=g.createLinearGradient(0,0,0,hy);q.addColorStop(0,mx11('#060a24','#12143c',D));q.addColorStop(.5,mx11('#090e30','#2a2358',D));q.addColorStop(.75,mx11('#11153f','#5b3a78',D));q.addColorStop(.9,mx11('#1b1c50','#b5648a',D));q.addColorStop(1,mx11('#2b2664','#f5a08e',D));g.fillStyle=q;g.fillRect(0,0,W,hy+2);
  for(let i=0;i<90;i++){const y=hy*sR(i,1241)*.95,a=(1-D*.85)*(.35+.3*Math.sin(t*2+i))*(y>240&&y<690?.45:1);if(a>.02)disc(g,`rgba(240,236,255,${a})`,W*sR(i,1242),y,1.2+1.4*sR(i,1243))}
  const sy=hy+70-190*sm((t-17)/9);glow(g,540,hy-10,620,[255,130,130],.5*D);glow(g,540,sy,330,[255,190,140],.5*D);if(D>.4){const a=sm((D-.4)/.3);g.save();g.beginPath();g.rect(0,0,W,hy);g.clip();g.globalAlpha=a;const s=g.createLinearGradient(0,sy-105,0,sy+105);s.addColorStop(0,'#ffe2b8');s.addColorStop(1,'#ff9e92');g.fillStyle=s;g.beginPath();g.arc(540,sy,104,0,TAU);g.fill();g.restore()}
  for(let i=0;i<9;i++){const x=wrap9((sR(i,1244)*1500+t*(6+5*sR(i,1245)))/100,7.5)*100+540,y=hy-40-190*sR(i,1246),s=70+80*sR(i,1247);g.fillStyle=rgb(mixc(hex('#262358'),hex(['#e88c98','#c9789c'][i%2]),D),.4);for(const[a,b,c]of[[0,0,1],[-.8,.1,.7],[.8,.08,.75],[.3,-.16,.6]]){g.beginPath();g.ellipse(x+a*s,y+b*s,c*s,c*s*.22,0,0,TAU);g.fill()}}
  for(const[c0,c1,h,f,sd]of[['#1d1b50','#a15c88',74,.0042,1],['#1a1a4a','#7a4a80',44,.0063,4]]){g.fillStyle=mx11(c0,c1,D);g.beginPath();g.moveTo(0,hy+2);for(let x=0;x<=W;x+=30)g.lineTo(x,hy-h*(.45+.35*Math.sin(x*f+sd)+.2*Math.sin(x*f*2.3+sd*2)));g.lineTo(W,hy+2);g.fill()}
  const r=g.createLinearGradient(0,hy,0,H);r.addColorStop(0,mx11('#25235c','#9c5c86',D));r.addColorStop(.14,mx11('#20205a','#6a4680',D));r.addColorStop(1,mx11('#12143e','#33285e',D));g.fillStyle=r;g.fillRect(0,hy,W,H-hy)}
const pt11=(x,s,h=0)=>[540+x*ZP/s,HZ+DR/s-h*ZP/s];
const quad11=(g,c,a,b,d,e)=>{g.fillStyle=c;g.beginPath();g.moveTo(...a);g.lineTo(...b);g.lineTo(...d);g.lineTo(...e);g.closePath();g.fill()};
const BS0=1.5,BS1=2.3,HW=1.2,RW=.4;
function row11(g,s0,s1,ph,t,i,D){ // two pages; ph 0 folded .. 1 lying flat
  if(ph<=0||s1<.2)return;const a=Math.PI*(1-ph),sf=s0+(s1-s0)*Math.cos(a),h=.9*Math.sin(a);const n=Math.max(.2,s0),f=Math.max(.2,sf),sh=i%2?.0:.05,up=Math.sin(a);
  for(const k of[-1,1])quad11(g,mx11((i%2===0)===(k<0)?'#7a73bd':'#6c65b0',(i%2===0)===(k<0)?'#b9789c':'#a96a94',D),pt11(0,n),pt11(k*HW,n),pt11(k*HW,f,h),pt11(0,f,h));
  g.strokeStyle=`rgba(255,206,230,${.5})`;g.lineWidth=2.2/Math.max(.5,n);g.beginPath();g.moveTo(...pt11(0,n));g.lineTo(...pt11(0,f,h));g.moveTo(...pt11(-HW,n));g.lineTo(...pt11(HW,n));g.stroke()}
function path11(g,t,d,D){const far=14;// soft light along the path
  g.save();const o9=sm((t-8.2)/1.0);if(o9>0){g.globalAlpha=o9;for(const[w,a]of[[1.75,.1],[1.5,.13],[1.32,.17]])quad11(g,`rgba(255,200,226,${a})`,pt11(-w,.2),pt11(w,.2),pt11(w,60),pt11(-w,60));quad11(g,mx11('#7069b4','#c9849c',D),pt11(-HW,Math.max(.2,far)),pt11(HW,far),pt11(HW,200),pt11(-HW,200))}g.restore();
  for(let i=32;i>=0;i--){const s0=BS1+i*RW,s1=s0+RW;row11(g,s0-d,s1-d,ease((t-8.1-i*.04)/.42),t,i,D)}
  for(let i=0;i<8;i++){const s1=BS0-i*RW,s0=s1-RW;if(s1-d<.2)continue;const ph=ease((t-8.15-i*.12)/.5);if(ph>0){g.save();g.globalAlpha=ph;row11(g,s0-d,s1-d,1,t,i+1,D);g.restore()}}}
function book11(g,t,d,D){const u=s=>s-d;if(u(BS1)<.25)return;const open=ease((t-7.0)/.75),lay=ease((t-7.75)/.7),an=lay*Math.PI/2,hh=2.35,top=(x,x2=x)=>pt11(x2,Math.max(.2,u(BS0+(BS1-BS0)*Math.sin(an))),hh*Math.cos(an)),bot=x=>pt11(x,Math.max(.2,u(BS0)));
  const rise=sm((t-6.4)/.3),sc=1;g.save();const[cx,cy]=pt11(0,u(BS0),1.2);glow(g,cx,cy,520,[255,150,200],.55*rise*(1-.75*lay));glow(g,cx,cy,300,[255,226,240],.4*open*(1-lay));
  const cw=HW+.09,off=-.6*(1-open);g.translate(off*ZP/u(BS0),0);
  quad11(g,'#b8456f',bot(0),bot(cw),top(cw),top(0));
  quad11(g,mx11('#a39bdf','#c48aa8',D),bot(0),bot(HW),top(HW),top(0));
  const f=(phi,c,w,em)=>{const c0=Math.cos(phi),x=w*c0,lf=Math.sin(phi)*.16;const a=bot(0),b=bot(x),c1=top(x),e=top(0);b[1]+=lf*90;c1[1]-=lf*130;quad11(g,c,a,b,c1,e);if(em&&c0>.05){g.save();g.translate((a[0]+c1[0])/2,(a[1]+c1[1])/2);g.scale(c0,1);g.fillStyle='#ffc2d8';HEART(g,62);g.strokeStyle='rgba(255,200,222,.7)';g.lineWidth=5;g.strokeRect(-w*ZP/u(BS0)/2+16,(c1[1]-a[1])/2+22,w*ZP/u(BS0)-32,(a[1]-c1[1])-44);g.restore()}};
  f(Math.PI*open,open>.5?'#b8456f':'#d6577f',cw,open<.5);if(open>.5)f(Math.PI*open,mx11('#968fd6','#b67c9e',D),HW*.99,false);
  for(let i=0;i<9;i++){const k=ease((t-7.2-i*.08)/.45);if(k>0&&k<1)f(Math.PI*k,i%2?'#b3abe8':'#9a92d8',HW,false)}
  if(open>.02){g.strokeStyle='rgba(255,214,234,.7)';g.lineWidth=3;g.beginPath();g.moveTo(...bot(0));g.lineTo(...top(0));g.stroke()}g.restore()}
// flowers and sprouts
const FW11=Array.from({length:230},(_,i)=>{const r=k=>sR(i,1251+k),on=i%3!==0;return {i,s:.75+6.2*r(0),x:on?(i%2?1:-1)*(.12+1.0*r(1)):(i%2?1:-1)*(1.3+3.2*r(1)*r(2)+.1),h:.1+.16*r(3),c:['#ff8fb9','#ffc2d8','#ffe0a8','#c4b0ff','#ffffff'][i%5],k:i%4}});
function flower11(g,f,b,t){const s=.03*Math.sin(t*1.8+f.i);const h=f.h*b;st(g,.018,'#7fb898',[[0,0],[s*.4,-h*.5],[s,-h]]);if(f.k===3){for(const k of[-1,1])disc(g,'#9fd4ae',s+k*.04*b,-h,.05*b,.024*b,k*-.5)}else{disc(g,'#7fb898',k11(s,.5)-.03*b,-h*.45,.035*b,.015*b,.5);for(let k=0;k<5;k++){const a=k*TAU/5+f.i;disc(g,f.c,s+.036*b*Math.cos(a),-h+.034*b*Math.sin(a),.03*b)}disc(g,'#ffd27a',s,-h,.02*b)}}
const k11=(a,b)=>a*b;
const ptree11=(g,t,gr)=>{const h=.25+1.75*gr;st(g,.04+.14*gr,'#7a4a6c',[[0,0],[.04*Math.sin(gr*3),-h*.55]]);if(gr>.1)for(const[a,b]of[[-.42,.78],[.45,.8],[0,.95]])st(g,.02+.06*gr,'#7a4a6c',[[0,-h*.45],[a*gr,-h*b]]);const L=[[0,-1,.5],[-.5,-.84,.42],[.52,-.86,.44],[-.22,-1.16,.36],[.3,-1.14,.38],[-.75,-.68,.28],[.78,-.7,.28]];if(gr<.12)for(const k of[-1,1])disc(g,'#9fd4ae',k*.07,-h*.6,.09,.04,-k*.5);
  const q=sm((gr-.08)/.5);for(const[a,b,r]of L)disc(g,'#d9789f',a*gr*1.1+.02*Math.sin(t+a),b*h,r*q*1.02);for(const[a,b,r]of L)disc(g,'#ff9dbd',a*gr*1.1-.04+.02*Math.sin(t+a),b*h-.05,r*q*.86);for(let i=0;i<34;i++){const c=L[i%7],a=sR(i,1261)*TAU,z=c[2]*q*.8*sR(i,1262);disc(g,i%3?'#ffd3e2':'#fff2f6',c[0]*gr*1.1+z*Math.cos(a),c[1]*h+z*Math.sin(a),.04*q)}
  if(gr>.5)for(let i=0;i<16;i++){const u=(t*.2+sR(i,1263))%1;disc(g,`rgba(255,200,220,${sm((gr-.5)/.3)*Math.sin(Math.PI*u)})`,-.9+1.8*sR(i,1264)+.3*Math.sin(u*5+i)+.5*u,-h*.8+h*.85*u,.03,.016,u*9)}};
const house11=(g,t)=>{gl(g,0,-.9,1.7,[255,170,120],.25);rrct(g,'#c793a8',-1,-1.5,2,1.5,.03);rrct(g,'#a87492',-1,-.16,2,.16,.02);g.fillStyle='#b8506f';g.beginPath();g.moveTo(-1.2,-1.45);g.lineTo(0,-2.35);g.lineTo(1.2,-1.45);g.fill();rrct(g,'#9a4262',.5,-2.35,.24,.5,.02);for(let i=0;i<3;i++){const u=(t*.22+i/3)%1;disc(g,`rgba(255,230,232,${.35*Math.sin(Math.PI*u)})`,.62+.22*Math.sin(u*4),-2.4-.7*u,.07+.12*u)}
  rrct(g,'#7c4468',-.2,-.95,.46,.95,.04);disc(g,'#ffd9a0',.17,-.47,.03);for(const x of[-.82,.42]){rrct(g,'#fff',x-.03,-1.18,.5,.56,.03);rrct(g,'#ffd48f',x,-1.15,.44,.5,.02);st(g,.02,'#fff',[[x+.22,-1.15],[x+.22,-.65]]);rrct(g,'#a8607a',x-.06,-.66,.56,.07,.02);for(let i=0;i<4;i++){const a=x+.02+i*.135;rrct(g,'#d9805f',a-.03,-.72,.08,.08,.01);for(const k of[-1,0,1])disc(g,'#7fb898',a+.01+k*.035,-.79+.01*Math.sin(t*2+i),.035,.05,k*.5);if(i%2)disc(g,'#ff9dbb',a+.01,-.85,.026)}}};
const bike11=(g)=>{for(const X of[-.42,.42]){g.strokeStyle='#8fa0ee';g.lineWidth=.04;g.beginPath();g.arc(X,-.3,.28,0,TAU);g.stroke()}st(g,.045,'#f06f98',[[-.42,-.3],[-.05,-.32],[.32,-.72],[-.2,-.72],[-.05,-.32]]);st(g,.045,'#f06f98',[[.42,-.3],[.3,-.86],[.42,-.9]]);st(g,.05,'#54386c',[[-.28,-.78],[-.12,-.78]]);rrct(g,'#e8b07c',.34,-.82,.24,.17,.03);for(let i=0;i<3;i++)disc(g,['#ff9dbb','#ffe0a8','#fff'][i],.4+i*.07,-.85,.04)};
const cat11=(g,t)=>{rrct(g,'#54467c',-.13,-.3,.24,.3,.11);disc(g,'#54467c',.02,-.36,.12);for(const a of[-.05,.09]){g.beginPath();g.moveTo(a-.045,-.44);g.lineTo(a+.045,-.44);g.lineTo(a,-.55);g.fill()}lids(g,'#ffd9e6',.02,-.37,.045,.026,.012);st(g,.045,'#54467c',[[-.1,-.05],[-.28,-.08],[-.32,-.26-.05*Math.sin(t*2.4)]])};
const XF=.36; // where the future self stands across the path
function future11(t){const hg=ease((t-21.7)/1.25),P=shiftP({...STAND,ht:-.03},0),br=.007*Math.sin(t*1.7);P.neck=[P.neck[0],P.neck[1]-br];P.head=[P.head[0],P.head[1]-br];P.ex=-.02;const wv=sm((t-9.6)/.4)*(1-sm((t-17.2)/.6)),op=sm((t-20.5)/.7);P.ra=lp(P.ra,[[.3,-1.5],[.34+.09*Math.sin(t*6.5),-1.86]],wv);P.ra=lp(P.ra,[[.36,-1.28],[.52,-1.02]],op*(1-hg));P.la=lp(P.la,[[-.36,-1.28],[-.54,-1.04]],op*(1-hg));return {P,hg}}
function trio11(g,t){const F=future11(t),h=F.hg,D=pair11(t),mid=lerp(-.02,.0,h),sw=.01*Math.sin(t*1.9)*h;
  const m=m11(t),hx=m-.25,fx=lerp(XF,.215,h),H=shiftP(D.H,m,0),Fp=shiftP(F.P,fx/1.06,0);
  const HT={hip:[-.2,-.8],neck:[-.135,-1.42],head:[-.17+sw,-1.64],ht:.16,ex:.03,ll:[[-.24,-.4],[-.26,-.02]],rl:[[-.17,-.4],[-.16,-.02]],la:[[-.36,-1.12],[-.1,-.86]],ra:[[.1,-1.28],[.33,-1.14]]},FT={hip:[.24,-.8],neck:[.17,-1.43],head:[.2+sw,-1.67],ht:-.16,ex:-.03,ll:[[.2,-.4],[.19,-.02]],rl:[[.28,-.4],[.29,-.02]],la:[[-.1,-1.3],[-.33,-1.1]],ra:[[.42,-1.1],[.14,-.82]]};
  const PH=mixP(H,HT,h),PF=mixP(Fp,FT,h),K=JSON.parse(JSON.stringify(D.K));const kx=lerp(m+.25,0,h);K.la=lp(K.la,[[-.2,-.74],[-.3,-.92]],h);K.ra=lp(K.ra,[[.2,-.74],[.3,-.92]],h);K.ex*=1-h;K.ht=lerp(K.ht,.04,h);
  {const z=1-.55*h;aura11(g,PF.neck[0],-1.2,1.15,.8*z,[255,120,165]);aura11(g,PH.neck[0],-1.2,1,.8*z);aura11(g,kx,-.55,.62,.6*z)};if(h>0){gl(g,0,-1.1,1.9,[255,110,150],.26*h)}
  disc(g,'rgba(80,50,110,.3)',PH.hip[0],.01,.34,.04);disc(g,'rgba(80,50,110,.3)',kx,.02,.22,.03);if(t>20.5)disc(g,'rgba(80,50,110,.3)',PF.hip[0],.01,.34,.04);
  if(t>14)0;self11(g,{...PF,lf:true},t,{mouth:.95},1.06);self11(g,{...PH,lf:h<.3},t+2,{mouth:.85});
  if(h>.3){const k=sm((h-.3)/.4);g.save();g.globalAlpha=k;st(g,14*HK,'#f1f3ff',[[PH.neck[0]+.02,PH.neck[1]+.03],PH.la[0],PH.la[1]]);disc(g,'#ffffff',PF.la[1][0]*1.06,PF.la[1][1]*1.06,11*HK);disc(g,'#ffffff',...PH.ra[1],11*HK);g.restore()}
  self11(g,K,t+3,{mouth:.9},CS,kx,.02);
  if(h<.3)disc(g,'#ffffff',...PH.ra[1],11*HK);else{const k=sm((h-.3)/.4);g.save();g.globalAlpha=k;disc(g,'#ffffff',...PH.la[1],11*HK);disc(g,'#ffffff',PF.ra[1][0]*1.06,PF.ra[1][1]*1.06,11*HK);g.restore()}
  const b=.5+.5*Math.sin(t*2.6);if(h>0)for(const P of[PH,PF])gl(g,lerp(P.neck[0],P.hip[0],.29),lerp(P.neck[1],P.hip[1],.29),.3+.04*b,[255,90,150],.34*h);if(h>0)gl(g,kx,-.5,.2+.03*b,[255,90,150],.3*h)}
const m11=t=>key11([[2,0],[7.0,0],[7.95,-.68],[9.4,-.68],[11.5,-.4],[21.4,-.3],[22.6,-.2],[28.8,-.2]],t);
const FR11=[[4.75,1.55,g=>house11(g,TT11)],[4.6,-1.75,g=>tree9(g,0,2.3,'#e08aa8','#7a4a6c',TT11,2)],[4.5,2.9,g=>tree9(g,0,2.6,'#c9789c','#7a4a6c',TT11,5)],[4.25,-.95,g=>fig(g,FK[6],{laugh:1,d:.6,R:[.3,-1.5+.07*Math.sin(TT11*5)]},TT11)],[4.2,-1.4,g=>fig(g,FK[2],{laugh:1,d:.6,ph:2,h:.97},TT11)],[4.3,.62,g=>fig(g,FK[4],{laugh:1,d:.5,ph:1,h:.96},TT11)],[4.1,2.15,g=>{fig(g,FK[1],{laugh:1,d:-.6,ph:3,h:.7,L:[-.3,-1.5]},TT11)}],[4.05,1.12,g=>{const t=TT11;aura11(g,0,-1.15,.9,.0);gl(g,0,-1.1,1.0,[255,226,130],.45);me6(g,{...shiftP(STAND,0),ht:.05*Math.sin(t*3),la:[[-.2,-1.2],[-.12,-.95]],ra:[[.28,-1.4],[.32+.07*Math.sin(t*6),-1.7]]},t,{pal:YEL,noheart:1,mouth:1})}],[3.95,1.75,g=>bike11(g)],[3.75,.86,g=>cat11(g,TT11)]];
let TT11=0;
const kite11=(g,x,y,s,c,c2,t,i)=>{const X=x+16*Math.sin(t*.9+i),Y=y+10*Math.sin(t*1.3+i*2);g.save();g.translate(X,Y);g.rotate(.3+.15*Math.sin(t*1.1+i));for(const[a,b,q]of[[[0,-s],[s*.7,0],c],[[s*.7,0],[0,s*1.2],c2],[[0,s*1.2],[-s*.7,0],c],[[-s*.7,0],[0,-s],c2]]){g.fillStyle=q;g.beginPath();g.moveTo(0,0);g.lineTo(...a);g.lineTo(...b);g.fill()}g.strokeStyle=c;g.lineWidth=2;g.beginPath();g.moveTo(0,s*1.2);for(let k=1;k<8;k++)g.lineTo(6*Math.sin(t*4+k+i),s*1.2+k*6);g.stroke();g.restore();return [X,Y]};
const bird11=(g,s,t,c)=>{const f=Math.sin(t*9);g.strokeStyle=c;g.lineWidth=s*.16;g.lineCap='round';g.lineJoin='round';g.beginPath();g.moveTo(-s,-s*.5*f);g.quadraticCurveTo(-s*.4,-s*.35,0,0);g.quadraticCurveTo(s*.4,-s*.35,s,-s*.5*f);g.stroke()};
const AL11=Array.from({length:26},(_,i)=>({i,x:sR(i,1271),y:sR(i,1272),v:.05+.06*sR(i,1273),s:24+18*sR(i,1274),b:i%3===0}));
const PB11=Array.from({length:120},(_,i)=>({i,t0:23.2+4.0*sR(i,1281),x:(i%2?1:-1)*(.5+.65*sR(i,1282)),s:.5+3.0*sR(i,1283)**1.3,vx:(i%2?1:-1)*(20+150*sR(i,1284)),vy:150+130*sR(i,1285),z:26+16*sR(i,1286)}));
function world11(g,t){TT11=t;const D=dawn11(t),d=dist11(t),Zm=ZM11(t),oy=OY11(t);sky11(g,t,HZ+oy);
  g.save();g.translate(540,HZ+oy);g.scale(Zm,Zm);g.translate(-540,-HZ);
  const arr=sm((t-9.0)/1.6),put=(s,x,fn,al=1,k=1)=>{const z=s-d;if(z<.24)return;const[X,Y]=pt11(x,z);if(al<=0)return;g.save();g.globalAlpha=al*sm((z-.24)/.12);g.translate(X,Y);g.scale(ZP/z*k,ZP/z*k);fn(g);g.restore()};
  // kites of the far-off friends
  if(arr>0){g.save();g.globalAlpha=arr;const K=[[700,812,24,'#ff8fb9','#ffd9a0',0],[410,806,20,'#b8a8f0','#ffc2d8',2],[805,838,16,'#ffe0a8','#f06f98',4]];const ap=(d/2.4);for(const[x,y,s,c,c2,i]of K){const[X,Y]=kite11(g,540+(x-540)*(1+.55*ap),y-18*ap,s*(1+.5*ap),c,c2,t,i);const[fx,fy]=pt11(i===2?-1.4:i?2.15:.62,4.2-d,1.1);g.strokeStyle='rgba(255,236,244,.35)';g.lineWidth=1.2;g.beginPath();g.moveTo(X,Y);g.quadraticCurveTo((X+fx)/2,(Y+fy)/2+26,fx,fy);g.stroke()}g.restore()}
  path11(g,t,d,D);book11(g,t,d,D);
  const IT=[];for(const[s,x,fn]of FR11)IT.push([s,()=>put(s,x,fn,arr)]);
  const gr=ease((t-15.6)/5.2);IT.push([4.0,()=>put(4.0,-1.75,g=>ptree11(g,t,gr),sm((t-9.2)/.6)*1)]);
  for(const f of FW11){const b=Math.max(sm((d-(f.s-1.28)+.02)/.16)*(t>15.2?1:0),sm((t-21.2-f.s*.18)/.6));if(b>0)IT.push([f.s,()=>put(f.s,f.x,g=>flower11(g,f,b*(1+.15*Math.sin(Math.PI*b)),t))])}
  if(t<20.5)IT.push([3.4,()=>put(3.4,XF,g=>{const F=future11(t);aura11(g,0,-1.2,1.25,.8,[255,120,165]);disc(g,'rgba(80,50,110,.3)',0,.01,.34,.04);self11(g,F.P,t,{mouth:.95},1.06)},arr)]);
  if(t>=FL11[5]+FD11)IT.push([1+d,()=>at6(g,{Z:lerp(400,ZP,ease((t-7.0)/.95)),cx:0,fy:1560},0,0,g=>{if(t>=20.5){trio11(g,t)}else{g.translate(m11(t),0);disc(g,'rgba(40,26,80,.35)',-.25,.01,.34,.04);disc(g,'rgba(40,26,80,.35)',.25,.02,.22,.03);duo11(g,t)}})]);
  // cranes and birds alongside
  const al=sm((t-15.0)/1.2);if(al>0)for(const c of AL11){const x=-140+((c.x+c.v*(t-14))%1.0)*1360,y=775+330*c.y+22*Math.sin(t*1.4+c.i),a=al*sm((x+120)/80)*sm((1200-x)/80);if(a<.02)continue;g.save();g.globalAlpha=a;g.translate(x,y);if(c.b)bird11(g,c.s*.62,t+c.i,'#fff0ee');else{glow(g,0,0,c.s*1.2,[255,190,215],.25);crane8(g,c.s,t,c.i,'#fffafc','#f3b9cf',1)}g.restore()}
  IT.sort((a,b)=>b[0]-a[0]);for(const q of IT)q[1]();
  // sparkles of the opening book
  for(let i=0;i<70;i++){const t0=6.9+1.8*sR(i,1291),u=(t-t0)/(1.3+sR(i,1292));if(u<=0||u>=1)continue;const x=540+(sR(i,1293)-.5)*620*(1+.5*u),y=1250-330*u*(.5+.6*sR(i,1294)),a=Math.sin(Math.PI*u)*sm((y-740)/80);if(a>.02){glow(g,x,y,18,[255,190,220],.7*a);disc(g,`rgba(255,246,251,${a})`,x,y,2.6)}}
  // pages of the path lift off and become birds
  for(const b of PB11){const u=t-b.t0;if(u<=0)continue;const[X,Y]=pt11(b.x,b.s),e=sm(u/.7),x=X+(b.vx*u+40*Math.sin(u*2+b.i)*e)/Math.max(.45,Zm),y=Y-(b.vy*u*e+26*u*u)/Math.max(.4,Zm)*.75,k=1/Math.max(.45,Zm),m=sm((u-.45)/.6),sy=HZ+oy+(y-HZ)*Zm,a=sm(u/.25)*lerp(sm((sy-690)/70),1,sm((t-25.3)/.6));if(sy<-60||a<.02)continue;g.save();g.globalAlpha=a;g.translate(x,y);g.scale(k,k);if(m<1){g.save();g.globalAlpha=a*(1-m);g.rotate(u*2+b.i);g.scale(1,.55+.4*Math.sin(u*5+b.i));rrct(g,'#fff4f2',-b.z*.5,-b.z*.65,b.z,b.z*1.3,2);g.restore()}if(m>0){g.globalAlpha=a*m;if(b.i%3)crane8(g,b.z*.95,t,b.i,'#fffafc','#f0b4cc',b.vx>0?1:-1);else bird11(g,b.z*.6,t+b.i,'#fff0ee')}g.restore()}
  g.restore()}
// ---------- frame ----------
function frame11(t){
  NOD11=t>=FL11[0];let k=-1;while(k<5&&t>=FL11[k+1]+FD11)k++;const nx=k+1,e=nx<=5?sine((t-FL11[nx])/FD11):0;
  clear(o);
  if(e>0&&nx<=5){stage11(o,nx,t);clear(p11);stage11(p11,k,t);
    if(nx===5){clear(p11);stage11(p11,k,t)}
    turn11(o,PG11,e)}
  else stage11(o,k,t);
  // the two selves stay in front of the turning pages
  if(t>=FL11[0]&&k<5||(e>0&&nx===0))at6(o,{Z:400,cx:0,fy:1560},0,0,g=>duo11(g,t));
  const D=t>6.5?dawn11(t):0,q1=o.createLinearGradient(0,0,0,790),z=1-.3*D;q1.addColorStop(0,`rgba(7,11,36,${.5*z})`);q1.addColorStop(.78,`rgba(7,11,36,${.62*z*(1-.45*D)})`);q1.addColorStop(1,'rgba(7,11,36,0)');o.fillStyle=q1;o.fillRect(0,0,W,790);vig(o,.5*(1-.4*D));
  const f=sine((t-26.1)/2.55);if(f>0){o.fillStyle=`rgba(0,0,0,${f})`;o.fillRect(0,0,W,H)}
  return O}
const [,,m,x,y]=process.argv,fs=require('fs');
(async()=>{await pictures();faces();sprites();
if(m==='still'){for(const v of x.split(','))fs.writeFileSync(y+v+'.png',frame11(+v).toBuffer('image/png'))}
else if(m==='range'){for(let i=+x;i<+y;i++){frame11(i/FPS);const d=o.getImageData(0,0,W,H).data;let k=0;while(k<d.length)k+=fs.writeSync(1,d,k)}}})();
