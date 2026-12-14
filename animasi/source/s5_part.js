// ===================== SCENE 5 (Audio Final 0:36.0-0:44.2) =====================
// 0-1s: scene 4's street, camera follows one loose page up into the sky; then a flat 2D world in metres (y down, 0 = rooftop floor)
const V0=7.8,SKYB=[150,205,255];
const pull=t=>ease((t-3.8)/4.15),Z5=t=>Math.exp(lerp(Math.log(330),Math.log(57.5),pull(t)))*(1+.012*sm((t-1.9)/2)*(1-pull(t)));
const LH=2.55,NL=6,TOPY=1.1,BASE=TOPY+NL*LH;
const sway=(y,t)=>.62*Math.pow(cl((BASE-y)/BASE,0,1.2),1.5)*Math.sin(t*1.55+.5)+.1*Math.sin(t*2.7+y*.5)*cl((BASE-y)/BASE);
const drop5=t=>1-Math.sin(Math.PI/2*ease((t-.62)/1.35));                                  // sky -> rooftop tilt
function view(t){const Z=Z5(t),k=pull(t);return {Z,k,cx:lerp(.13+sway(0,t),0,k),fy:lerp(1580,838,k)+2050*drop5(t)}}
const gl=(g,x,y,r,c,a,ry=r)=>{g.save();g.scale(.01,.01);glow(g,x*100,y*100,r*100,c,a,ry*100);g.restore()};

// ---------- dusk sky, clouds, far city, birds ----------
const bld5=Array.from({length:3},(_,l)=>Array.from({length:26},(_,i)=>({x:-1300+i*140+50*sR(i,401+l),w:95+80*sR(i,404+l),h:(90+230*sR(i,407+l))*(l===1?1:.72),s:i+l*50})));
function sky5(g,t,v){const d=drop5(t),yh=lerp(1500,1775,v.k)+1150*d,q=g.createLinearGradient(0,yh-1950,0,yh);
  [[0,'#0a1130'],[.42,'#141c4a'],[.6,'#2f2f68'],[.74,'#68497f'],[.86,'#b46a8c'],[.95,'#eb9d95'],[1,'#fbc9a4']].forEach(([s,c])=>q.addColorStop(s,c));g.fillStyle=q;g.fillRect(0,0,W,H);
  for(let i=0;i<70;i++){const y=sR(i,412)*1100+260*d*(1+sR(i,413))-60;disc(g,`rgba(226,228,255,${(.16+.3*sR(i,414))*(.7+.3*Math.sin(t*2+i))*cl((1150-y)/500)})`,sR(i,411)*W,y,1.2+1.6*sR(i,415))}
  glow(g,700,yh-40,820,[255,190,150],.34,330);
  // clouds
  for(let i=0;i<15;i++){const z=.35+.65*sR(i,421),s=lerp(1,.55,v.k)*(.6+.9*z),x=((sR(i,422)*1700+t*(10+26*z))%1700)-300,y=yh-120-sR(i,423)*820*lerp(1,.9,v.k)+700*d*z,low=cl((y-560)/350),c=mixc([84,74,140],[244,168,172],cl(1-(yh-y)/760));if(low<=0)continue;g.fillStyle=rgb(c,.42*low);g.beginPath();for(const[a,b,r]of[[0,0,46],[60,-16,58],[126,-4,48],[-58,10,32],[188,10,30]]){g.moveTo(x+a*s+r*s*1.5,y+b*s);g.ellipse(x+a*s,y+b*s,r*s*1.5,r*s*.62,0,0,TAU)}g.fill()}
  // city far below, three layers
  for(let l=0;l<3;l++){const s=lerp(1,.5,v.k)*(.75+.25*l),by=yh+lerp(60,26,v.k)+l*lerp(70,34,v.k),c=[[150,92,136],[92,70,130],[46,46,104]][l];g.save();g.translate(540,by);g.scale(s,s);for(const b of bld5[l]){if(Math.abs((b.x)*s)>900)continue;g.fillStyle=rgb(c);g.fillRect(b.x,-b.h,b.w,b.h+900);for(let k=0;k<10;k++)if(sR(b.s*11+k,431)<.5){g.fillStyle=sR(b.s+k,432)<.4?`rgba(255,170,190,${.35+.2*l})`:`rgba(255,220,180,${.35+.2*l})`;g.fillRect(b.x+12+(k%3)*(b.w-30)/2.4,-b.h+16+(k/3|0)*36,11,16)}}g.restore()}
  const m=g.createLinearGradient(0,yh-60,0,H);m.addColorStop(0,'rgba(120,80,130,0)');m.addColorStop(.5,'rgba(48,42,98,.55)');m.addColorStop(1,'rgba(18,22,62,.95)');g.fillStyle=m;g.fillRect(0,yh-60,W,H);
  for(let f=0;f<3;f++)for(let i=0;i<6;i++){const s=(13-2.5*f)*lerp(1,.75,v.k),x=((t*(62+16*f)+f*470+i*34+(i%2)*9)%1500)-200,y=[905,790,1120][f]+(i%2?1:-1)*(i+1)/2*15+14*Math.sin(t*1.2+f*2)+900*d,w=Math.sin(t*9+i*1.3+f)*.75;st(g,3.2*s/13,f===2?'rgba(52,42,96,.8)':'rgba(40,36,92,.85)',[[x-s*1.2,y-s*w],[x-s*.4,y-s*.22*w-1],[x,y+1],[x+s*.4,y-s*.22*w-1],[x+s*1.2,y-s*w]])}}

// ---------- crumpled, torn pages (metres) ----------
function crum(g,x,y,w,h,r,sd,dk,ln=1){const R_=k=>sR(sd*7+k,441),c=mixc([[226,208,232],[203,194,232],[236,206,218],[188,184,226],[214,190,216]][Math.floor(R_(0)*5)],[38,42,98],dk);g.save();g.translate(x,y);g.rotate(r);
  const P=[[-1,-1],[-.35,-1],[.3,-1],[1,-1],[1,-.2],[1,.5],[1,1],[.4,1],[-.3,1],[-1,1],[-1,.3],[-1,-.4]].map(([a,b],i)=>[a*w/2+(R_(i+1)-.5)*w*.16,b*h/2+(R_(i+14)-.5)*h*.16]);
  g.fillStyle=rgb(c);g.beginPath();P.forEach((p,i)=>g[i?'lineTo':'moveTo'](p[0],p[1]));g.closePath();g.fill();
  const m=[(R_(30)-.5)*w*.4,(R_(31)-.5)*h*.4];for(let i=0;i<12;i+=2){const a=P[i],b=P[(i+2)%12];g.fillStyle=R_(40+i)<.5?rgb(mixc(c,[255,244,250],.3),.6):rgb(mixc(c,[60,52,120],.38),.6);g.beginPath();g.moveTo(...m);g.lineTo(...a);g.lineTo(...b);g.fill()}
  if(ln){g.strokeStyle=rgb(mixc([104,92,164],[38,42,98],dk),.55);g.lineWidth=.014;for(let i=0;i<4;i++){const yy=-h*.28+i*h*.17;g.beginPath();for(let k=0;k<=7;k++)g[k?'lineTo':'moveTo'](-w*.34+k*w*.09*(i===3?.5:1),yy+.012*Math.sin(k*2.3+sd+i));g.stroke()}}g.restore()}
const slab=(g,w,y,sd,dk)=>{for(let l=5;l>=0;l--){const c=mixc([[232,214,234],[190,184,226],[222,196,216]][(l+sd)%3],[38,42,98],dk+.05*l),a=w+.12*sR(sd+l,451)-.04*l,b=w+.12*sR(sd+l,452)-.04*l,yy=y+l*.078;g.fillStyle=rgb(c);g.beginPath();g.moveTo(-a,yy);for(let i=1;i<14;i++)g.lineTo(lerp(-a,b,i/14),yy+(sR(sd*3+l*20+i,453)-.5)*.045);g.lineTo(b,yy);g.lineTo(b-.05,yy+.1);for(let i=13;i>0;i--)g.lineTo(lerp(-a,b,i/14),yy+.1+(sR(sd*5+l*20+i,454)-.5)*.05);g.lineTo(-a+.04,yy+.1);g.fill()}};

// ---------- posable small self (metres, feet at 0) ----------
function pf(g,p){const C1='#fbfaff',C2='#d3d8fa';g.lineCap=g.lineJoin='round';const lim=(w,c,a)=>st(g,w,c,a);
  if(p.ll)lim(.05,C2,[p.hip,...p.ll]);if(p.la)lim(.045,C2,[p.neck,...p.la]);if(p.la)disc(g,C2,...p.la[p.la.length-1],.036);
  if(p.rl)lim(.05,C1,[p.hip,...p.rl]);lim(.11,C1,[p.neck,p.hip]);lim(.07,C1,[p.neck,p.head]);
  const[hx,hy]=p.head;g.save();g.translate(hx,hy);g.rotate(p.ht||0);disc(g,'#ffffff',0,0,.193);const e=p.ex||0,ink='#8f86d4';g.strokeStyle=ink;g.lineWidth=.017;
  for(const k of[-.07,.07]){if(p.eye==='open'){disc(g,'#6f66bd',e+k,.0,.021,.021*(p.bl??1)+.003)}else{g.beginPath();if(p.eye==='squeeze'){g.moveTo(e+k-.032,-.02);g.lineTo(e+k+.02*(k<0?1:-1),.005);g.lineTo(e+k-.032,.03)}else g.arc(e+k,.0,.037,.5,2.64);g.stroke()}}
  if(p.mouth){g.beginPath();if(p.mouth==='sad')g.arc(e,.13,.035,Math.PI*1.15,Math.PI*1.85);else if(p.mouth==='o')g.ellipse(e,.1,.022,.03,0,0,TAU);else g.moveTo(e-.03,.1),g.lineTo(e+.03,.1);g.stroke()}g.restore();
  const bx=lerp(p.neck[0],p.hip[0],.26),by=lerp(p.neck[1],p.hip[1],.26),a=Math.atan2(p.hip[1]-p.neck[1],p.hip[0]-p.neck[0])-Math.PI/2;g.save();g.translate(bx,by);g.rotate(a);g.fillStyle='#f277a6';HEART(g,.088);g.restore();gl(g,bx,by,.2,ROSE,.22);
  if(p.ra){lim(.045,C1,[p.neck,...p.ra]);disc(g,C1,...p.ra[p.ra.length-1],.038)}}
const walkP=(ph,d,o={})=>{const a=Math.cos(ph)*.2*d,b=-a,l=Math.max(0,-Math.sin(ph))*.08,m=Math.max(0,Math.sin(ph))*.08,y=-.02*Math.abs(Math.sin(ph));return {hip:[0,-.8+y],neck:[.03*d,-1.44+y],head:[.05*d,-1.69+y],ex:.05*d,rl:[[a*.5+.05*d,-.42-l*.5],[a,-.02-l]],ll:[[b*.5+.05*d,-.42-m*.5],[b,-.02-m]],ra:[[.13-a*.4,-1.1],[.12-a,-.86]],la:[[-.13+a*.4,-1.1],[-.12+a,-.86]],...o}};
const aura=(g,x,y,r=1.05)=>{gl(g,x,y,r,[196,196,255],.5);gl(g,x,y,r*.6,[255,170,205],.2)};

// ---------- the six struggles; each draws in a room: floor at 0, ceiling at -2.05, x -2.9..2.9 ----------
const R5=[
function tape(g,t){ // tapes torn pages back together
  for(let i=0;i<3;i++){const x=.75+i*.72;crum(g,x-.13,-.5-.03*i,.3,.82,-.07,i+3,.05);crum(g,x+.18,-.48,.3,.82,.09,i+9,.05);for(let k=0;k<3;k++){const on=i<1||i===1&&k<=(t*1.1)%4-1;if(!on)continue;g.save();g.translate(x+.02,-.75+k*.25);g.rotate(.3-k*.3);rrct(g,'rgba(255,170,200,.95)',-.17,-.035,.34,.07,.01);g.restore()}}
  const p=(t*1.1)%1,h=[lerp(.1,1.28,sm(p*1.6)),lerp(-.62,-.5,p)-.25*Math.sin(Math.PI*cl(p*1.6))];aura(g,-.1,-.7);st(g,.05,'rgba(255,176,204,.95)',[[.02,-.42],h]);
  pf(g,{hip:[-.35,-.12],neck:[-.18,-.74],head:[-.08,-.98],ht:.15,ex:.06,rl:[[.12,-.4],[.28,-.03]],ll:[[.0,-.3],[-.5,-.03]],la:[[-.02,-.5],[.04,-.36]],ra:[[(h[0]-.18)/2-.05,-.48],h],mouth:'flat'});disc(g,'#f08db2',.0,-.33,.13);disc(g,'#4a3c7c',.0,-.33,.06);
  for(let i=0;i<6;i++)crum(g,-1.1-i*.28,-.08-.05*(i%2),.34,.16,.2*i,i+20,.25,0);
  const c=walkP(t*6.5,-1,{});g.save();g.translate(-1.75+.28*Math.sin(t*.9),0);aura(g,0,-.9,.8);g.scale(.8,.8);const w=.05*Math.sin(t*5);pf(g,{...c,ra:[[-.1,-1.15],[-.34,-1.1]],la:[[-.2,-1.1],[-.3,-1.06]],eye:'squeeze'});for(let i=0;i<7;i++)crum(g,-.42+w*i*.35,-1.18-i*.1,.5,.12,w*i*.3,i+31,.02,0);g.restore()},
function awake(g,t){ // lies awake, staring at the ceiling
  rrct(g,'#39326f',-2.2,-.5,3.7,.4,.08);for(let i=0;i<7;i++)crum(g,-1.95+i*.55,-.5,.66,.2,.05*(i%3-1),i+41,.12,0);rrct(g,'#e7d8ee',-2.1,-.78,.72,.26,.1);for(const x of[-2.1,1.35])st(g,.09,'#2c2860',[[x,-.3],[x,0]]);aura(g,-.6,-.8,1.2);
  const bl=(t%2.3)<.12?.1:1,br=.015*Math.sin(t*1.6);pf(g,{hip:[-.45,-.72],neck:[-1.18,-.76-br],head:[-1.5,-.86],ht:-Math.PI/2+.12,eye:'open',bl,rl:[[0,-.73],[.4,-.7]],ll:[[0,-.69],[.38,-.64]],ra:[[-.95,-.9-br],[-.72,-.82-br]],la:[[-.95,-.66],[-.7,-.62]]});
  g.fillStyle='#5d4f9c';g.beginPath();g.moveTo(-.85,-.56);g.quadraticCurveTo(-.5,-.9-br,.0,-.84);g.quadraticCurveTo(.5,-.84,.75,-.56);g.lineTo(.75,-.4);g.lineTo(-.85,-.4);g.fill();
  g.strokeStyle='rgba(210,196,255,.75)';g.lineWidth=.026;for(let k=0;k<3;k++){const cx=-1.5+k*.52,cy=-1.5-.12*(k%2)+.04*Math.sin(t*2+k);g.beginPath();for(let i=0;i<40;i++){const a=i*.42+t*(1.5+k*.3),r=.02+i*.0052;g[i?'lineTo':'moveTo'](cx+r*Math.cos(a),cy+r*.75*Math.sin(a))}g.stroke()}
  disc(g,'#efe6fb',2.1,-1.4,.3);disc(g,'#463b80',2.1,-1.4,.26);st(g,.03,'#fff',[[2.1,-1.4],[2.28,-1.4]]);st(g,.022,'#ff9cc2',[[2.1,-1.4],[2.1+.2*Math.sin(t*2.2),-1.4-.2*Math.cos(t*2.2)]]);rrct(g,'#4a3f86',1.75,-.55,.6,.55,.04);rrct(g,'#cfe0ff',1.95,-.64,.2,.09,.02);gl(g,2.05,-.65,.4,ICE,.4+.2*Math.sin(t*5))},
function slip(g,t){ // slips on a loose page and falls, then gets up again
  const a=sm((t-5.95)/.38),up=sm((t-7.15)/.8),r=-(1.42*a-.06*Math.sin(Math.PI*cl((t-6.33)/.25)))*(1-up),x=-1.7+1.5*cl((t-4.5)/1.5)+.15*a,w=1-cl((t-5.95)/.15),c=walkP(t*7,1);aura(g,x-.5*a*(1-up),-.8+.4*a*(1-up));
  const fl=a*(1-up);crum(g,lerp(-.1,1.7,sm((t-5.95)/.7)),-.05-.75*Math.sin(Math.PI*cl((t-5.95)/.7)),.5,.14,6*sm((t-5.95)/.7),57,.0,0);
  g.save();g.translate(x,-.06*fl);g.rotate(r);const k=Math.sin(t*16)*.1*a*(1-sm((t-6.35)/.3));pf(g,w>0?c:{hip:[0,-.8],neck:[0,-1.44],head:[0,-1.69],ht:.1*fl,eye:fl>.2?'squeeze':'',mouth:fl>.2?'o':'flat',rl:[[.22*fl,-.46],[lerp(.06,.42,fl),-.1-.12*fl+k]],ll:[[.05*fl,-.4],[lerp(-.06,.12,fl),-.02]],ra:[[.28,-1.3-.1*fl],[lerp(.14,.5,fl),lerp(-.85,-1.55,fl)+k]],la:[[-.26,-1.25],[lerp(-.14,-.46,fl),lerp(-.85,-1.35,fl)-k]]});g.restore();
  const b=cl((t-6.3)/.6);if(b>0&&b<1)for(let i=0;i<7;i++)disc(g,`rgba(226,218,255,${.55*(1-b)})`,x-.8+(i-3)*.3*(.4+b),-.06-.2*b*(i%2),.06+.12*b);for(let i=0;i<8;i++)crum(g,1.0+(i%4)*.5,-.07-.13*(i>>2),.46,.17,.15*(i%3-1),i+61,.2,0)},
function storm(g,t){ // broken umbrella against the wind (wind blows in from the open left side)
  g.lineCap='round';for(let i=0;i<13;i++){const u=(t*(.9+.5*sR(i,461))+sR(i,462))%1,x=-4.3+6.8*u,y=-.2-1.75*sR(i,463);g.strokeStyle=`rgba(206,214,255,${.7*Math.sin(Math.PI*u)})`;g.lineWidth=.022;g.beginPath();g.moveTo(x-.7,y);g.quadraticCurveTo(x-.3,y-.07*Math.sin(t*5+i),x,y);g.stroke()}
  for(let i=0;i<5;i++){const u=(t*(.75+.3*sR(i,464))+sR(i,465))%1;crum(g,-4+6.4*u,-.5-1.1*sR(i,466)+.2*Math.sin(u*9),.3,.22,u*11+i,i+71,.05,0)}
  const s=.03*Math.sin(t*13),x=.1+.06*Math.sin(t*2.1);aura(g,x,-.85);g.save();g.translate(x,0);const h=[-.42+s,-1.2];
  g.save();g.translate(...h);g.rotate(-.62+s*2);st(g,.034,'#d9b6dc',[[0,.25],[0,-.62]]);g.fillStyle='#e77ba4';g.beginPath();g.moveTo(0,-.5);g.quadraticCurveTo(-.4,-.62,-.6,-1.05+s);g.lineTo(-.34,-.86);g.lineTo(-.18,-1.12-s);g.lineTo(0,-.82);g.lineTo(.2,-1.1+s);g.lineTo(.3,-.84);g.lineTo(.62,-.86-s*3);g.quadraticCurveTo(.4,-.56,0,-.5);g.fill();for(const a of[[-.64,-1.12],[-.19,-1.2],[.21,-1.18],[.72,-.78]])st(g,.018,'#4a3c7c',[[0,-.52],a]);g.restore();
  pf(g,{hip:[.12,-.76],neck:[-.14,-1.34],head:[-.25,-1.57+s*.4],ht:-.16,ex:-.05,eye:'squeeze',mouth:'flat',rl:[[-.1,-.45],[-.16,-.02]],ll:[[.34,-.42],[.56,-.02]],ra:[[-.34,-1.12],h],la:[[-.1,-1.02],[-.38+s,-1.06]]});g.restore()},
function cry(g,t){ // sits crying in a corner
  const s=.018*Math.sin(t*9)*(.6+.4*Math.sin(t*1.3));aura(g,-2.0,-.6);pf(g,{hip:[-2.25,-.1],neck:[-2.2,-.72+s],head:[-1.98,-.86+s],ht:.4,ex:.04,mouth:'sad',rl:[[-1.72,-.58],[-1.62,-.03]],ll:[[-1.84,-.54],[-1.78,-.03]],la:[[-2.0,-.5],[-1.74,-.5]],ra:[[-1.98,-.42],[-1.66,-.5+s]]});
  for(let i=0;i<5;i++){const u=(t*1.25+i/5)%1,k=i%2;g.fillStyle=`rgba(168,206,255,${.95*(1-u*.5)})`;const x=-1.95+k*.16+u*.1,y=-.78+.76*u*u;g.beginPath();g.moveTo(x,y-.07);g.quadraticCurveTo(x+.05,y,x,y+.025);g.quadraticCurveTo(x-.05,y,x,y-.07);g.fill()}disc(g,'rgba(150,190,255,.45)',-1.7,-.01,.42+.03*Math.sin(t*3),.035);
  // another self pushes a heavy ball of pages
  const px=.95+.12*Math.sin(t*1.8),r=t*.5+.3*Math.sin(t*1.8);aura(g,px-.3,-.8);g.save();g.translate(px+.72,-.68);g.rotate(r);for(let i=0;i<11;i++){const a=i*TAU/10;crum(g,i===10?0:.36*Math.cos(a),i===10?0:.36*Math.sin(a),.62,.55,a,i+81,.06)}g.restore();const q=.04*Math.sin(t*7);
  pf(g,{hip:[px-.62,-.66],neck:[px-.22,-1.14],head:[px-.08,-1.36],ht:.3,ex:.05,eye:'squeeze',rl:[[px-.5,-.34],[px-.82,-.02]],ll:[[px-.82,-.36],[px-1.16+q,-.02]],ra:[[px-.02,-1.0],[px+.16,-.88]],la:[[px-.05,-.86],[px+.14,-.66]]})},
function dig(g,t){ // at the very bottom one self props the tower up
  const s=.012*Math.sin(t*11);aura(g,-.9,-.9);pf(g,{hip:[-.9,-.74],neck:[-.9,-1.3+s],head:[-.9,-1.54+s],eye:'squeeze',mouth:'flat',rl:[[-.7,-.42],[-.66,-.02]],ll:[[-1.1,-.42],[-1.14,-.02]],ra:[[-.56,-1.42],[-.6,-1.9]],la:[[-1.24,-1.42],[-1.2,-1.9]]});for(let i=0;i<5;i++)crum(g,-.9+(i-2)*.3,-1.97+s,.44,.16,.08*(i-2),i+95,.1,0);
  const x=1.4;aura(g,x,-.5,.8);const b=.02*Math.sin(t*1.8);pf(g,{hip:[x+.25,-.1],neck:[x+.2,-.72+b],head:[x+.02,-.9+b],ht:-.3,ex:-.04,rl:[[x-.26,-.55],[x-.36,-.03]],ll:[[x-.14,-.5],[x-.2,-.03]],la:[[x-.02,-.5],[x-.24,-.48]],ra:[[x,-.4],[x-.3,-.46]]})}];
const LV=[[3.6,.16],[3.35,-.42],[3.8,.3],[3.45,-.38],[3.85,.34],[4.35,-.05]]; // half width, offset

function level(g,v,k,t){const[w,off]=LV[k],y0=TOPY+k*LH,sy=sway(y0+1.2,t),dk=.1+.055*k,scr=v.fy+y0*v.Z;if(scr>H+80)return;g.save();g.translate(540+(off+sy-v.cx)*v.Z,scr);g.scale(v.Z,v.Z);g.rotate(.012*Math.sin(t*1.55+.5+k*.9)+[.02,-.034,.026,-.03,.028,-.006][k]);
  // dim room with pages pasted on its back wall
  const q=g.createLinearGradient(0,0,0,2.1);q.addColorStop(0,'#1b1f52');q.addColorStop(1,'#363274');g.fillStyle=q;g.fillRect(-w+.35,-.05,2*w-.7,2.2);for(let i=0;i<12;i++)crum(g,-w+.8+(i%6)*(2*w-1.4)/5.4+.2*sR(i+k*9,471),.5+(i/6|0)*.85+.2*sR(i+k*9,472),.75,.72,(sR(i+k*9,473)-.5)*.6,i+k*40+100,.88);
  gl(g,k%2?-1.2:1.1,.9,2.1,k%2?[255,160,190]:[180,170,255],.28);
  g.save();g.translate(0,2.1);R5[k](g,t);g.restore();
  // walls of crumpled pages; the storm level has no left wall
  for(const s of[-1,1]){if(k===3&&s<0)continue;for(let i=0;i<11;i++){const u=i/10,x=s*(w-.32+.26*(sR(i+k*13,s>0?481:482)-.5)),o=.03*Math.sin(t*2.2+i+k);crum(g,x,2.1*u+.05,.82+.25*sR(i+k*7,483),.6+.18*sR(i+k*7,484),(sR(i+k*7,485)-.5)*1.1+o,i*3+k*50+(s>0?200:500),dk+.1*sR(i,486))}}
  if(k===3){st(g,.09,'#8d7fc0',[[-w+.5,2.1],[-w+.55,.0]]);}
  slab(g,w+.12,2.08,k*3+2,dk);
  // corners of pages flapping loose
  for(let i=0;i<9;i++){const x=(i/8*2-1)*w,f=.25*Math.sin(t*(3+i%3)+i*2);g.save();g.translate(x,2.2+.2*sR(i+k,487));g.rotate(f+.5*(sR(i+k*5,488)-.5));crum(g,0,.16,.36,.4,0,i+k*30+700,dk+.02);g.restore()}
  g.restore()}

// ---------- rooftop ----------
function cloth(g,x,y,w,h,c,t,i,shirt){const n=8,f=k=>.07*Math.sin(t*4.2+i*1.7-k*3)*k,sw=.1*Math.sin(t*2.1+i);g.fillStyle=c;g.beginPath();g.moveTo(x,y);g.lineTo(x+w,y);for(let k=1;k<=n;k++){const u=k/n;g.lineTo(x+w+sw*u*u+f(u)*.8,y+h*u)}for(let k=0;k<=6;k++){const u=k/6;g.lineTo(x+w*(1-u)+sw+f(1),y+h+.035*Math.sin(u*9+t*5+i))}for(let k=n;k>0;k--){const u=k/n;g.lineTo(x+sw*u*u+f(u),y+h*u)}g.closePath();g.fill();g.strokeStyle='rgba(40,30,90,.16)';g.lineWidth=.02;for(const a of[.33,.66]){g.beginPath();g.moveTo(x+w*a,y+.06);g.quadraticCurveTo(x+w*a+f(.6),y+h*.5,x+w*a+sw+f(1),y+h*.95);g.stroke()}
  if(shirt){g.fillStyle=c;for(const s of[0,1]){g.beginPath();g.moveTo(x+s*w,y);g.lineTo(x+s*w+(s?.2:-.2),y+.24+.04*Math.sin(t*4+i));g.lineTo(x+s*w+(s?.06:-.06),y+.34);g.lineTo(x+s*w,y+.25);g.fill()}}for(const s of[.1,.9])rrct(g,'#f6d9e6',x+w*s-.015,y-.05,.03,.09,.01)}
const sag=(x0,x1,y,d,u)=>[lerp(x0,x1,u),y+d*4*u*(1-u)];
function roofBack(g,t){ // metres, origin at the feet line
  const hf=3.7;rrct(g,'#3b3878',-hf,-1.0,hf*2,.5,.03);rrct(g,'#57508f',-hf-.06,-1.06,hf*2+.12,.1,.03);for(let i=0;i<19;i++)rrct(g,'#322f6b',-hf+.12+i*.39,-.9,.26,.3,.03);
  // stair hut, water tank, antenna
  rrct(g,'#34326f',2.35,-2.02,1.25,1.5,.03);rrct(g,'#4c478a',2.27,-2.1,1.41,.12,.03);rrct(g,'#f0b092',2.62,-1.62,.55,1.12,.03);gl(g,2.9,-1.1,1,[255,180,150],.3);st(g,.04,'#34326f',[[-3.3,-1],[-3.3,-1.45]]);st(g,.04,'#34326f',[[-2.5,-1],[-2.5,-1.45]]);rrct(g,'#4b4588',-3.45,-2.05,1.1,.65,.1);rrct(g,'#5f5699',-3.5,-2.1,1.2,.12,.05);
  // deck
  g.fillStyle=(()=>{const q=g.createLinearGradient(0,-.55,0,1.1);q.addColorStop(0,'#6a5a98');q.addColorStop(1,'#3a3876');return q})();g.beginPath();g.moveTo(-3.7,-.55);g.lineTo(3.7,-.55);g.lineTo(4.0,1.1);g.lineTo(-4.0,1.1);g.fill();g.strokeStyle='rgba(30,26,80,.4)';g.lineWidth=.018;for(const[y,s]of[[-.36,3.74],[-.08,3.79],[.3,3.86],[.78,3.94]]){g.beginPath();g.moveTo(-s,y);g.lineTo(s,y);g.stroke()}for(let i=-8;i<=8;i++){g.beginPath();g.moveTo(i*.43,-.55);g.lineTo(i*.47,1.1);g.stroke()}
  // laundry
  for(const[x0,x1,y]of[[-3.55,-.95,-1.92],[1.1,3.55,-1.86]]){for(const x of[x0,x1]){st(g,.05,'#453f80',[[x,-.5],[x,y-.06]]);st(g,.04,'#453f80',[[x-.14,y],[x+.14,y]])}g.strokeStyle='rgba(240,225,245,.7)';g.lineWidth=.012;g.beginPath();for(let i=0;i<=12;i++)g.lineTo(...sag(x0,x1,y,.09,i/12));g.stroke();const C_=['#d98aa6','#8f8fd0','#f0c3b4','#a883c2','#e8a9b8'];for(let i=0;i<4;i++){const u=.07+i*.235,p=sag(x0,x1,y,.09,u);cloth(g,p[0],p[1],.42,[.72,.58,.8,.62][i],C_[(i+(x0>0?2:0))%5],t,i+(x0>0?5:0),i%2===0)}}
  // plants
  for(const[x,s]of[[-1.95,1],[-1.6,.8],[2.0,.9]]){rrct(g,'#c47a86',x-.13*s,-.62,.26*s,.24*s,.03);for(let i=0;i<6;i++){const a=-Math.PI/2+(i-2.5)*.36+.07*Math.sin(t*2+i+x);st(g,.035,i%2?'#5f78a8':'#7a8fc0',[[x,-.62],[x+.2*s*Math.cos(a),-.62+.22*s*Math.sin(a)],[x+.36*s*Math.cos(a),-.62+.34*s*Math.sin(a)+.05]])}}}
function lights(g,t){const P=[[-3.6,-2.5],[-1.05,-2.46],[1.4,-2.46],[3.6,-2.5]];for(const p of P)st(g,.045,'#3f3a7c',[[p[0],-.5],p]);for(let s=0;s<3;s++){const d=.34+.03*Math.sin(t*1.7+s);g.strokeStyle='rgba(60,50,110,.9)';g.lineWidth=.014;g.beginPath();for(let i=0;i<=16;i++)g.lineTo(...sag(P[s][0],P[s+1][0],P[s][1],d,i/16));g.stroke();for(let i=1;i<9;i++){const p=sag(P[s][0],P[s+1][0],P[s][1],d,i/9),x=p[0]+.03*Math.sin(t*2.3+i+s),c=[[255,214,160],[255,160,190],[255,232,205]][(i+s)%3],a=.72+.28*Math.sin(t*3+i*1.9+s);gl(g,x,p[1]+.07,.2,c,.6*a);disc(g,rgb(c),x,p[1]+.07,.033,.042)}}}

// ---------- rope ladder on the right side ----------
function ladder(g,v,t){const pt=y=>{const u=(y-(TOPY+2*LH))/(LH*3.1);return [4.45+sway(y,t)+.16*Math.sin(t*1.9+u*2.4)*u,y]};const S=p=>[540+(p[0]-v.cx)*v.Z,v.fy+p[1]*v.Z],y0=TOPY+2*LH-.1,y1=y0+LH*3.1;if(S([0,y0])[1]>H+50)return;g.lineCap='round';
  for(const s of[-.2,.2]){g.strokeStyle='#e7c9dc';g.lineWidth=v.Z*.035;g.beginPath();for(let y=y0;y<=y1;y+=.3){const p=pt(y);g.lineTo(...S([p[0]+s,y]))}g.stroke()}for(let y=y0+.2;y<y1;y+=.36){const p=pt(y);st(g,v.Z*.04,'#c9a3c8',[S([p[0]-.2,y]),S([p[0]+.2,y])])}
  const cy=lerp(TOPY+4.75*LH,TOPY+3.5*LH,cl((t-4.6)/3.8)),c=pt(cy),q=Math.sin(t*5.2),s=S(c);g.save();g.translate(...s);g.scale(v.Z*.95,v.Z*.95);aura(g,0,-.9);pf(g,{hip:[0,-.78],neck:[.0,-1.38],head:[0,-1.63],ht:.1*q,eye:'',mouth:'flat',rl:[[.26,-.55-.16*q],[.14,-.2-.2*q]],ll:[[-.26,-.55+.16*q],[-.14,-.2+.2*q]],ra:[[.3,-1.45],[.2,-1.78-.2*q]],la:[[-.3,-1.45],[-.2,-1.78+.2*q]]});g.restore()}

// ---------- pages falling off the tower ----------
const fall=Array.from({length:44},(_,i)=>({y:TOPY+.3+sR(i,501)*(BASE-TOPY-1.5),s:sR(i,502)<.5?-1:1,ph:sR(i,503),v:.28+.18*sR(i,504),w:.28+.26*sR(i,505),i}));
function falling(g,v,t){for(const f of fall){const u=(t*f.v+f.ph)%1,x=f.s*(3.9+1.7*Math.sqrt(u)+.35*Math.sin(u*9+f.i))+sway(f.y,t)*(1-u),y=f.y+.15*Math.sin(u*14+f.i)+6.2*u*u,sx=540+(x-v.cx)*v.Z,sy=v.fy+y*v.Z;if(sx<-60||sx>W+60||sy>H+60)continue;g.save();g.globalAlpha=cl(u/.06)*cl((1-u)/.2);g.translate(sx,sy);g.scale(v.Z,v.Z*(.35+.65*Math.abs(Math.cos(t*3+f.i))));crum(g,0,0,f.w,f.w*1.2,u*8*f.s+f.i,f.i+900,.06);if(f.i%3===0)for(let k=0;k<4;k++)rrct(g,'rgba(224,206,232,.9)',(sR(k+f.i,506)-.5)*(.5+2*u),(sR(k+f.i,507)-.8)*(.4+1.2*u),.06,.05,.01);g.restore()}}

// ---------- the page we follow out of scene 4 ----------
let hero5=null;{const C=cam5(V0);let best=1e9;loose.forEach((l,i)=>{const p=loosePos(l,V0);if(!p)return;const s=pr(C,p.x,p.y,p.z),d=Math.hypot(s.x-640,s.y-1250);if(d<best&&p.al>.95){best=d;hero5={i,l,x:s.x,y:s.y,h:.128*l.q.sz*s.s*1.36,s}}})}
function lead5(g,t,v){const H5=hero5,a=H5.l.q,T=TS+U(V0+t),C=cam5(V0+t);
  // screen path: stays below the caption area, then drifts across the roof and away
  const K=[[0,H5.x,H5.y],[.3,650,1120],[.7,560,930],[1.15,600,850],[1.75,690,960],[2.4,560,1240],[3.1,330,1400],[4.0,-160,1500]].map(k=>({t:k[0],x:k[1],y:k[2]})),x=pchip(K,t,'x')+14*Math.sin(t*5)*sm(t),y=pchip(K,t,'y')+16*Math.sin(t*3.7)*sm(t),h=lerp(H5.h,170,sm(t/.9))*lerp(1,.55,sm((t-1.2)/1.6)),w=h/1.36;if(x<-150)return;
  glow(g,x,y,h*1.65,[255,196,224],.3);const tw=Math.cos(T*a.r2+a.ph),rot=a.r1+.35*Math.sin(T*.9+a.p2);g.save();g.translate(x,y);g.rotate(rot);g.transform(Math.sign(tw||1)*Math.max(.2,Math.abs(tw)),.22*Math.sin(T*a.r2+a.ph),0,.9+.1*Math.sin(T+a.ph),0,0);const q=g.createLinearGradient(-w/2,-h/2,w/2,h/2);q.addColorStop(0,'#ffffff');q.addColorStop(.6,'#fff3f8');q.addColorStop(1,'#f3d9ea');g.fillStyle=q;
  g.beginPath();g.moveTo(-w/2,-h/2);g.quadraticCurveTo(0,-h/2-h*.045,w/2,-h/2);g.quadraticCurveTo(w/2+w*.05,0,w/2,h/2);g.quadraticCurveTo(0,h/2-h*.05,-w/2,h/2);for(let i=1;i<9;i++)g.lineTo(-w/2+w*(((i*a.sd*7)%10)/10-.4)*.11,h/2-i*h/9);g.closePath();g.fill();
  g.strokeStyle='rgba(138,126,190,.5)';g.lineWidth=Math.max(.7,h*.013);g.lineCap='round';for(let i=0;i<8;i++){const yy=-h*.36+i*h*.74/7,x1=w*((i===7?.05:.36)-((i*a.sd)%5)*.02);g.beginPath();g.moveTo(-w*.34,yy);for(let k=1;k<=14;k++){const u=k/14;if((k*3+i*5+a.sd)%7===0)g.moveTo(lerp(-w*.34,x1,u),yy);else g.lineTo(lerp(-w*.34,x1,u),yy+Math.sin(k*2.4+i*a.sd)*h*.012)}g.stroke()}g.restore()}

// ---------- frame ----------
const Y5=mk(),yg=Y5.getContext('2d');
function roofWorld(g,t){const v=view(t);clear(g);sky5(g,t,v);capDark(g,[9,14,42],.34);
  // the tower, bottom to top
  if(v.k>.0005||v.fy<900){const by=v.fy+BASE*v.Z;if(by<H+500){glow(g,540,by,v.Z*7,[200,150,210],.3,v.Z*1.4);for(let i=0;i<22;i++){const x=(i-10.5)*.5;g.save();g.translate(540+(x-v.cx)*v.Z,by-.05*v.Z);g.scale(v.Z,v.Z);crum(g,0,.0,.95,.5+.3*sR(i,511),(sR(i,512)-.5)*.8,i+1200,.42);g.restore()}}
    for(let k=NL-1;k>=0;k--)level(g,v,k,t)}
  const s=sway(0,t),rx=540+(s-v.cx)*v.Z,ry=v.fy;
  if(ry<H+900){
    g.save();g.translate(rx,ry);g.scale(v.Z,v.Z);g.rotate(.008*Math.sin(t*1.55+.5)*v.k);roofBack(g,t);slab(g,4.02,1.06,1,.06);for(let i=0;i<15;i++){g.save();g.translate((i/14*2-1)*3.95,1.2);g.rotate(.2*Math.sin(t*(3+i%3)+i));crum(g,0,.18,.4,.44,(sR(i,521)-.5)*.6,i+1300,.06);g.restore()}lights(g,t);g.restore();
    const hx=-.52,P=x=>({x:rx+x*v.Z,y:ry,s:v.Z}),hp=P(hx),wk=sm((t-1.5)/.15)*(1-sm((t-2.55)/.25)),nx=.98+1.75*(1-sm((t-1.45)/1.3)),np=P(nx);
    glow(g,hp.x,hp.y-v.Z*1.0,v.Z*1.5,[205,205,255],.3);glow(g,hp.x,hp.y-v.Z*1.15,v.Z*.95,ROSE,.4);glow(g,hp.x,hp.y,v.Z*.9,[230,215,255],.45,v.Z*.16);glow(g,np.x,np.y-v.Z*1.0,v.Z*1.15,SKYB,.42);glow(g,np.x,np.y,v.Z*.8,SKYB,.4,v.Z*.14);
    const wv=sm((t-2.5)/.35)*(1-sm((t-3.6)/.35)),rc=sm((t-3.05)/.6),sw=Math.sin(t*11)*14*wv,am=sm((t-3.5)/.8);
    heroFig(g,hp,t,{lift:1,look:9*sm((t-1.7)/.6),smile:1,hR:[lerp(48,82,am),lerp(1283,1212,am)],eR:[lerp(44,56,am),lerp(1192,1186,am)]});
    heroFig(g,np,t+.6,{h:.96,sky:1,lift:.9,look:-10,smile:1,laugh:0,wk,ph:nx*4.4,dir:-1,hR:[lerp(48,92,wv)+sw,lerp(1283,1018,wv)],eR:[lerp(44,78,wv),lerp(1192,1112,wv)],hL:[lerp(-48,-112,rc),lerp(1283,1168,rc)],eL:[lerp(-44,-66,rc),lerp(1192,1172,rc)]});
    // pages drifting across the roof
    for(let i=0;i<13;i++){const z=.5+.8*sR(i,531),u=((t*(.1+.07*z)+sR(i,532))%1),x=-120+1330*u,y=ry-v.Z*(.1+1.9*sR(i,533))+30*Math.sin(t*1.6+i),a=sm((y-690)/70)*sm((t-1)/.8)*Math.sin(Math.PI*u);const dh=Math.min(Math.hypot(x-hp.x,(y-(hp.y-v.Z*1.45))*.6),Math.hypot(x-np.x,(y-(np.y-v.Z*1.45))*.6))/v.Z,al=a*sm((dh-.4)/.3);if(al<.02)continue;g.save();g.globalAlpha=al;g.translate(x,y);const zz=v.Z*.8*z*lerp(1,1.9,v.k);g.scale(zz*Math.max(.25,Math.abs(Math.cos(t*1.9+i))),zz);crum(g,0,0,.2,.26,t*.7*(i%2?1:-1)+i,i+1400,0);g.restore()}}
  if(v.k>.0005){ladder(g,v,t);falling(g,v,t);
    const by=v.fy+BASE*v.Z;for(let i=0;i<9;i++){const x=((i*190+t*(14+6*(i%3)))%1500)-200;disc(g,`rgba(150,112,168,${.2*v.k})`,x,by+14+16*(i%3),190,34)}}
  vig(g,.5)}
function frame5(t){const k=sm((t-.58)/.36);
  if(k<1){skipLoose=hero5.i;frame4(V0+t)}
  if(k>0){roofWorld(yg,t);if(k<1)dimA(o,k,()=>o.drawImage(Y5,0,0));else{clear(o);o.drawImage(Y5,0,0)}}
  // a few more pages riding the same wind through the sky
  const up=sm((t-.25)/.25)*(1-sm((t-1.5)/.4));if(up>0)for(let i=0;i<14;i++){const z=.4+.8*sR(i,541),x=((sR(i,542)*1300+t*170*z)%1300)-110,y=2050-sR(i,543)*500-t*1500*z+650*Math.max(0,t-.8)*z,a=up*sm((y-700)/90);if(a<.02||Math.hypot(x-600,y-900)<130)continue;g5(o,x,y,z,a,t,i)}
  lead5(o,t);return O}
const g5=(g,x,y,z,a,t,i)=>{glow(g,x,y,70*z,[255,196,224],.2*a);g.save();g.globalAlpha=a*.9;g.translate(x,y);g.scale(200*z*Math.max(.25,Math.abs(Math.cos(t*2.3+i))),200*z);crum(g,0,0,.24,.32,t*(i%2?1:-1)+i,i+1500,0);g.restore()};
const [,,m,x,y]=process.argv,fs=require('fs');still();
if(m==='still'){for(const v of x.split(','))fs.writeFileSync(y+v+'.png',frame5(+v).toBuffer('image/png'))}
else if(m==='range'){for(let i=+x;i<+y;i++){frame5(i/FPS);const d=o.getImageData(0,0,W,H).data;let k=0;while(k<d.length)k+=fs.writeSync(1,d,k)}}
