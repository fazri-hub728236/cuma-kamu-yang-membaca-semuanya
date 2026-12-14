// ===================== SCENE 8 (Audio Final 1:07.5-1:22.4) =====================
// side view: flat 2D metres (roof line y=.14, levels TOPY+k*LH). well(): 3D stairwell seen from above.
const V8=7.5,FEET=.14;
const YC0=1.2,YC1=BASE-1.5;
const glide=t=>{const u=cl((t-7.45)/4.1);return lerp(YC0,YC1,u<.12?u*u/.2112:u>.88?1-(1-u)*(1-u)/.2112:(u-.06)/.88)};
const rise8=t=>sine((t-11.85)/1.5);
const ycam=t=>lerp(glide(Math.min(t,11.6)),FEET,rise8(t));
// each lantern lights just as the camera passes its level, the lowest one first
const TL=Array.from({length:6},(_,k)=>{if(k===5)return 11.68;const y=TOPY+k*LH+1.5;let t=11.85;while(t<13.35&&ycam(t)>y)t+=.01;return t-.02});
const lit8=(k,t)=>sm((t-TL[k])/.32);
function cam8(t){
  if(t<7.4){const u=sine((t-.85)/2.5),Z=Math.exp(lerp(Math.log(620),Math.log(172),u)),ft=lerp(1845+FEET*620,1165,u),c=ease((t-3.45)/.8);return {Z:Z*(1+.25*c),cx:CXW+sway(0,t),fy:ft-FEET*Z+620*c,u}}
  const r=rise8(t),q=sine((t-13.2)/1.7),Z=lerp(150,lerp(196,216,q),ease((t-12.35)/1.15)),scr=lerp(1180,1225,r);return {Z,cx:lerp(0,CXW+sway(0,t),r),fy:scr-ycam(t)*Z,u:1}}
// ---------- sky ----------
function sky8(g,t,v,up){const w=sm((t-11.7)/2.2),q=g.createLinearGradient(0,0,0,H);q.addColorStop(0,'#060a22');q.addColorStop(.45,rgb(mixc([13,20,58],[32,28,84],w)));q.addColorStop(1,rgb(mixc([26,33,86],[132,74,130],w)));g.fillStyle=q;g.fillRect(0,0,W,H);
  for(let i=0;i<80;i++){const z=.2+.8*sR(i,851),y=((sR(i,852)*2100+up*46*z)%2100+2100)%2100-90;disc(g,`rgba(222,226,255,${(.14+.34*z)*(.7+.3*Math.sin(t*2+i))*(y<720?.5:1)})`,sR(i,853)*W,y,1+1.7*z)}
  for(let i=0;i<14;i++){const z=.35+.65*sR(i,861),y=((sR(i,862)*2400+up*95*z)%2400+2400)%2400-200,x=((sR(i,863)*1700+t*(16+24*z))%1700)-300,s=.7+z,a=.2*cl((y-640)/200);if(a<=0)continue;g.fillStyle=rgb(mixc([66,74,140],[236,140,170],w),a);g.beginPath();for(const[p,b,r]of[[0,0,46],[60,-16,58],[126,-4,48],[-58,10,32],[188,10,30]]){g.moveTo(x+p*s+r*s*1.5,y+b*s);g.ellipse(x+p*s,y+b*s,r*s*1.5,r*s*.6,0,0,TAU)}g.fill()}
  if(w>0)glow(g,540,1750,1000,[255,150,180],.4*w,620)}
// ---------- storms in the rooms ----------
function cloud8(g,x,y,s,a,t,rain,i=0){if(a<=.01)return;x+=.08*Math.sin(t*1.3+i);if(rain)for(let k=0;k<16;k++){const u=(t*2.3+sR(k+i*20,871))%1,X=x+(sR(k+i*20,872)-.5)*1.5*s-.12*u,Y=y+.1+u*(-y-.12);st(g,.018,`rgba(160,196,255,${.75*a*Math.sin(Math.PI*Math.min(1,u*1.15))})`,[[X,Y],[X-.03,Y+.17]]);if(u>.9)disc(g,`rgba(170,205,255,${.5*a})`,X,-.02,.07,.015)}
  for(const[c,o]of[['34,38,86',.07],['78,84,146',0],['112,118,182',-.06]]){g.fillStyle=`rgba(${c},${a})`;g.beginPath();for(const[p,b,r]of[[0,0,.3],[.36,.05,.25],[-.36,.05,.24],[.64,.12,.16],[-.62,.12,.15],[.12,-.14,.24]]){const R_=r*s*(o<0?.8:1);g.moveTo(x+p*s+R_,y+(b+o)*s);g.ellipse(x+p*s,y+(b+o)*s,R_,R_*.82,0,0,TAU)}g.fill()}}
const flash8=(t,i)=>{let f=0;for(const p of[.35,1.5,2.35,3.2])for(const d of[0,.14])f=Math.max(f,t-8.1-p-i*.45-d>0?Math.exp(-(t-8.1-p-i*.45-d)*13):0);return f};
function bolt8(g,x,y,a,i){if(a<.04)return;const P=[[x,y]];for(let k=1;k<7;k++)P.push([x+(sR(k+i*9,873)-.5)*.5+k*.05,lerp(y,-.15,k/6)]);g.lineCap=g.lineJoin='round';st(g,.11,`rgba(160,170,255,${.45*a})`,P);st(g,.04,`rgba(255,246,255,${a})`,P);gl(g,x,y+.6,1.5,[190,196,255],.8*a)}
function wind8(g,t,a,n,i0){g.lineCap='round';for(let i=0;i<n;i++){const u=(t*(1+.5*sR(i+i0,461))+sR(i+i0,462))%1,x=-3.6+7*u,y=-.2-1.7*sR(i+i0,463);g.strokeStyle=`rgba(206,214,255,${.6*a*Math.sin(Math.PI*u)})`;g.lineWidth=.022;g.beginPath();g.moveTo(x-.8,y);g.quadraticCurveTo(x-.3,y-.1*Math.sin(t*5+i),x,y);g.arc(x,y-.07,.07,Math.PI/2,-Math.PI*.6,true);g.stroke()}}
// happy small self: looks up, smiles, waves
function joy(g,x,t,ph,side=1,o={}){const w=.11*Math.sin(t*9+ph),h=.05*Math.abs(Math.sin(t*4.5+ph)),b=o.sit?.36:0;gl(g,x,-.95,1,[255,196,206],.3);g.save();g.translate(x,-h*(o.sit?0:1)+b*0);
  pf(g,{hip:[0,o.sit?-.62:-.8],neck:[0,o.sit?-1.22:-1.44],head:[.04*side,o.sit?-1.46:-1.69],ht:-.2*side,ex:.03*side,mouth:'smile',rl:o.sit?[[.28,-.6],[.3,-.14]]:[[.06,-.42],[.09,-.02]],ll:o.sit?[[.14,-.58],[.14,-.12]]:[[-.06,-.42],[-.09,-.02]],ra:[[.27*side,o.sit?-1.3:-1.52],[.3*side+w,o.sit?-1.66:-1.9]],la:[[-.15*side,o.sit?-.95:-1.12],o.two?[-.34*side-w,-1.85]:[-.14*side,o.sit?-.7:-.86]]});g.restore()}
const LX=[.75,1.15,1.25,1.45,-.7,.35];
function lantern8(g,x,t,a,i){const y=-1.5,s=.06*Math.sin(t*2+i);st(g,.02,'#4a3f7c',[[x,-2.1],[x,y-.2]]);if(a>0){gl(g,x,y,2.6,[255,120,160],.42*a);gl(g,x,y,1.0,[255,200,180],.5*a)}g.save();g.translate(x,y);g.rotate(s);rrct(g,rgb(mixc([58,52,104],[122,46,92],a)),-.1,-.24,.2,.06,.02);const q=g.createLinearGradient(0,-.2,0,.2);q.addColorStop(0,rgb(mixc([66,62,122],[255,190,196],a)));q.addColorStop(1,rgb(mixc([48,46,100],[255,112,152],a)));g.fillStyle=q;g.beginPath();g.ellipse(0,0,.2,.2,0,0,TAU);g.fill();if(a>0)disc(g,`rgba(255,244,222,${.9*a})`,0,.02,.085,.11);for(const k of[-.09,0,.09])st(g,.012,`rgba(90,34,80,${.3+.2*a})`,[[k,-.18],[k*1.25,0],[k,.18]]);rrct(g,rgb(mixc([58,52,104],[122,46,92],a)),-.08,.18,.16,.05,.02);g.restore()}
let LH8=null;
const room8=(g,k,t)=>{const L=lit8(k,t),c=1-L;
  if(L>0){g.fillStyle=`rgba(255,120,160,${.2*L})`;g.fillRect(-LV[k][0]+.35,-2.15,2*LV[k][0]-.7,2.2)}
  if(c>0){
    if(k===0){wind8(g,t,c,9,40);cloud8(g,-1.75,-1.95,.8,c,t,0,1)}
    if(k===1){cloud8(g,-1.2,-1.85,1,c,t,1,2);gl(g,-1.2,-.8,.8,[150,165,240],.35*c)}
    if(k===2){cloud8(g,-.3,-1.85,1.35,c,t,1,3);wind8(g,t,c*.6,5,60)}
    if(k===3){wind8(g,t,c,14,80);cloud8(g,.9,-1.9,1,c,t,0,4)}
    if(k===4){const f=flash8(t,0);bolt8(g,-.6,-1.6,f*c,1);cloud8(g,-1.9,-1.85,1,c,t,1,5);cloud8(g,.6,-1.9,1.25,c,t,1,6);g.fillStyle=`rgba(200,206,255,${.28*f*c})`;g.fillRect(-3.4,-2.15,6.8,2.2)}
    if(k===5){const f=flash8(t,1);bolt8(g,.5,-1.6,f*c,2);cloud8(g,.45,-1.85,1.5,c,t,1,7);cloud8(g,2.3,-1.9,1,c,t,1,8);g.fillStyle=`rgba(200,206,255,${.28*f*c})`;g.fillRect(-3.9,-2.15,7.8,2.2)}
    g.save();g.globalAlpha=c;R5[k](g,k===2?t-3.35:t);g.restore();if(k===1){g.fillStyle=`rgba(5,7,28,${.42*c})`;g.fillRect(-3.1,-2.15,6.2,2.2)}}
  lantern8(g,LX[k],t,L,k);
  if(L>0){g.save();g.globalAlpha=L;if(k===0){joy(g,-.35,t,0,1);joy(g,-1.5,t,2,1,{two:1})}
    if(k===1){rrct(g,'#5a4486',-2.2,-.5,3.7,.4,.08);rrct(g,'#f0a0bc',-2.1,-.62,3.5,.2,.08);rrct(g,'#f6e3f0',-2.1,-.8,.72,.26,.1);for(const x of[-2.1,1.35])st(g,.09,'#4a3570',[[x,-.3],[x,0]]);joy(g,-.5,t,1,1,{sit:1})}
    if(k===2)joy(g,-.1,t,3,1,{two:1});if(k===3)joy(g,.1,t,1.5,1);if(k===4){joy(g,-1.8,t,.6,1);joy(g,.7,t,2.4,-1,{two:1})}if(k===5){joy(g,-.9,t,1,1,{two:1});joy(g,1.5,t,3,-1)}
    for(let i=0;i<9;i++){const u=(t*.45+sR(i+k*9,881))%1;gl(g,-2.4+4.8*sR(i+k*9,882),-.1-1.9*u,.07,[255,206,214],L*.9*Math.sin(Math.PI*u))}g.restore()}
  const fl=L>0?Math.sin(Math.PI*cl((t-TL[k])/.5)):0;if(fl>0)gl(g,LX[k],-1.4,3.2,[255,150,180],.4*fl)};
// ---------- roof made of pages ----------
function roof8(g,v,t,a){if(a<=0)return;const Y=v.fy+FEET*v.Z;if(Y>H+60||Y<-900)return;g.save();g.translate(540+(sway(0,t)+CXW-v.cx)*v.Z,Y);g.scale(v.Z*a,v.Z*Math.min(1,a*1.2));
  for(let r=1;r>=0;r--)for(let i=0;i<13;i++){const x=(i/12*2-1)*(3.45-.1*r);crum(g,x,.36+r*.42,.8,.6,(sR(i+r*20,891)-.5)*.9+.03*Math.sin(t*2+i),i+r*30+1600,.12+.1*r)}
  slab(g,3.75,-.02,2,.04);for(let i=0;i<13;i++){g.save();g.translate((i/12*2-1)*3.6,.2);g.rotate(.22*Math.sin(t*(3+i%3)+i));crum(g,0,.16,.34,.38,(sR(i,892)-.5)*.6,i+1650,.06);g.restore()}g.restore();}
function side8(g,t,v,grow){const top=v.fy+(FEET+.5)*v.Z,off=(1-grow)*NL*LH,v2={...v,fy:v.fy-off*v.Z};LH8=room8;g.save();g.beginPath();g.rect(0,top,W,H+9000);g.clip();const by=v2.fy+BASE*v.Z;
  if(by<H+400&&by>top){for(let i=0;i<24;i++){const x=(i-11.5)*.5;g.save();g.translate(540+(x-v.cx)*v.Z,by-.05*v.Z);g.scale(v.Z,v.Z);crum(g,0,0,.95,.5+.3*sR(i,511),(sR(i,512)-.5)*.8,i+1200,.42);g.restore()}const q=g.createLinearGradient(0,by,0,by+260);q.addColorStop(0,'rgba(10,13,44,0)');q.addColorStop(.4,'rgba(8,11,38,.95)');q.addColorStop(1,'rgb(6,9,32)');g.fillStyle=q;g.fillRect(0,by,W,H)}
  for(let k=NL-1;k>=0;k--){const y0=v2.fy+(TOPY+k*LH)*v.Z;if(y0+3*v.Z<Math.max(top,0)||y0>H+60)continue;level(g,v2,k,t)}g.restore();LH8=null;roof8(g,v,t,sm((t-1.1)/.55))}
// pages that leave the book and build the tower right under the feet
const BLD=Array.from({length:230},(_,i)=>({t0:1.02+1.75*sR(i,901),d:.75+.3*sR(i,902),x1:(sR(i,903)-.5)*6.6,y1:.2+.8*sR(i,904),a:sR(i,905)*TAU,r:1.1+1.5*sR(i,906),s:.16+.12*sR(i,907),i}));
function build8(g,t,v){for(const p of BLD){const u=(t-p.t0)/p.d;if(u<=0||u>=1)continue;const e=sine(u),z=Math.sin(p.a+u*4),x=CXW+lerp(.2*Math.cos(p.a),p.x1,e)+p.r*Math.cos(p.a+u*4)*Math.sin(Math.PI*u),y=lerp(YB,p.y1,e)+.5*p.r*Math.sin(p.a*2)*Math.sin(Math.PI*u)-.25*Math.sin(Math.PI*u),X=540+(x-v.cx+sway(0,t))*v.Z,Y=v.fy+y*v.Z;let al=sm(u*8)*sm((1-u)*9);al*=lerp(1,.2,sm((760-Y)/120));const hd=Math.hypot(X-540,Y-(v.fy-1.4*v.Z))/v.Z;al*=sm((hd-.3)/.25);if(al<.02)continue;leaf(g,{p:{f:3+2*sR(p.i,908),p:p.i,sp:[3,6,7,3,0,4,5][p.i%7]},X,Y,z:.1,al,s:p.s*v.Z},t)}}
// ---------- the long spiral staircase, seen from above ----------
const ST=24,TN=30,PIT=1.12;
function well(g,t,D,tilt,ap){const F=1180,vx=650,vy=lerp(1330,1190,tilt),d0=2.6,sq=lerp(.12,.74,tilt),P=(th,r,d)=>{const s=F/(d-D+d0);return [vx+(r*Math.cos(th)-.06)*s,vy+(r*Math.sin(th)*sq-.12)*s,s]};
  const q=g.createRadialGradient(vx,vy,10,vx,vy,1200);q.addColorStop(0,'#03051a');q.addColorStop(.25,'#070c2c');q.addColorStop(1,'#141b4c');g.fillStyle=q;g.fillRect(0,0,W,H);
  const fog=d=>.3+.7*(1-Math.exp(-Math.max(0,d-D)/6.4)),N6_=[5,8,32],poly=(c,a)=>{g.fillStyle=c;g.beginPath();a.forEach((p,i)=>g[i?'lineTo':'moveTo'](p[0],p[1]));g.closePath();g.fill()};
  for(let i=ST*TN;i>=-ST;i--){const d=i*PIT/ST,dd=d-D+d0;if(dd<.42)continue;const a=i*TAU/ST+.9,b=a+TAU/ST*1.04,f=fog(d),al=1;
    // wall of crumpled pages behind this step (up to the turn above)
    const du=Math.max(D-d0+.4,d-PIT);if(du<d){const w0=P(a,2.02,d),w1=P(b,2.02,d),w2=P(b,2.02,du),w3=P(a,2.02,du),c=mixc([[74,66,132],[58,56,118],[84,70,130],[64,60,126]][((i*7)%4+4)%4],N6_,cl(f*1.08+.12));poly(rgb(c),[w0,w1,w2,w3]);poly(rgb(mixc(c,[200,180,226],.16*(1-f))),[w0,w1,[(w2[0]+w3[0])/2,(w2[1]+w3[1])/2]])}
    const p0=P(a,1.18,d),p1=P(b,1.18,d),p2=P(b,2.02,d),p3=P(a,2.02,d),r0=P(a,1.18,d+.16),r1=P(b,1.18,d+.16),c=mixc([[196,180,220],[172,162,212],[208,180,212],[160,154,206]][((i*5)%4+4)%4],N6_,f);
    poly(rgb(mixc(c,[70,60,130],.55)),[p0,p1,r1,r0]);poly(rgb(c),[p0,p1,p2,p3]);const e0=P(a,1.2,d),e1=P(a,2.0,d);g.strokeStyle=rgb(mixc([120,96,176],N6_,f),.8);g.lineWidth=Math.max(.6,.02*p0[2]);g.beginPath();g.moveTo(e0[0],e0[1]);g.lineTo(e1[0],e1[1]);g.stroke();
    if(dd<7)for(let k=1;k<4;k++){const l0=P(a+TAU/ST*(.2*k+.05),1.36,d),l1=P(a+TAU/ST*(.2*k+.05),1.82-.1*(i%3===0),d);g.strokeStyle=rgb(mixc([132,104,184],N6_,f),.45);g.lineWidth=.014*p0[2];g.beginPath();g.moveTo(l0[0],l0[1]);g.lineTo(l1[0],l1[1]);g.stroke()}
    g.strokeStyle=rgb([255,160,200],.95*(1.15-f));g.lineWidth=Math.max(.6,.026*p0[2]);g.beginPath();g.moveTo(p0[0],p0[1]);g.lineTo(p1[0],p1[1]);g.stroke()}
  const deep=g.createRadialGradient(vx,vy-8,6,vx,vy-8,150);deep.addColorStop(0,'rgba(2,3,16,.95)');deep.addColorStop(1,'rgba(2,3,16,0)');g.fillStyle=deep;g.fillRect(vx-160,vy-170,320,320);
  // pages drifting down the spiral
  for(let i=0;i<95;i++){const u=(t*(.085+.05*sR(i,911))+sR(i,912))%1,d=-.6+30*Math.pow(u,1.3),dd=d-D+d0;if(dd<.7)continue;const a=sR(i,913)*TAU+t*(.5+.4*sR(i,914))+u*5,r=.35+.95*sR(i,915),p=P(a,r,d),f=fog(d);if(p[0]<-80||p[0]>W+80||p[1]>H+80)continue;const al=sm(u*14)*(1-.85*f)*lerp(1,.2,sm((780-p[1])/130));leaf(g,{p:{f:2+2*sR(i,916),p:i,sp:[3,6,7,3,5,4,0][i%7]},X:p[0],Y:p[1],z:.1,al,s:.2*p[2]*(.7+.5*sR(i,917))},t)}}
// ---------- paper cranes ----------
function crane8(g,s,t,ph,c1,c2,dir){const f=Math.sin(t*11+ph),w=.75*f;g.scale(s*dir,s);const tri=(c,...p)=>{g.fillStyle=c;g.beginPath();p.forEach((q,i)=>g[i?'lineTo':'moveTo'](...q));g.closePath();g.fill()};
  tri(c2,[-.12,0],[.24,-.02],[-.02-.12*f,-.82*w-.14]);tri(c2,[-.3,.04],[-.82,-.34],[-.1,.1]);tri(c1,[-.32,.02],[0,-.1],[.34,.0],[.02,.22]);tri(c1,[.2,.04],[.62,-.42],[.36,.06]);tri(c2,[.62,-.42],[.86,-.3],[.56,-.32]);tri(c1,[-.2,.02],[.2,.0],[-.14-.1*f,-.98*w-.1]);tri('rgba(150,110,190,.35)',[.02,.22],[-.32,.02],[.02,.02])}
const CR=Array.from({length:104},(_,i)=>{const k=i%8===7?-1:5-(i%6),s=sR(i,921)<.5?-1:1;return {i,k,tc:(k<0?TL[0]+.2:TL[k])+.1+.5*sR(i,922),x:s*(i%3?3.5+.75*sR(i,923):.6+2*sR(i,923)),y:(k<0?FEET-.4:TOPY+k*LH+.5+1.3*sR(i,924)),a:sR(i,925)*TAU,r:.95+1.25*Math.pow(sR(i,926),.8),yo:lerp(-1.85,1.0,sR(i,927)),s:.16+.1*sR(i,928),w:1.5+.7*sR(i,929),d:1.15+.45*sR(i,930)}});
function cranes8(g,t,v,front){for(const c of CR){const fly=t-c.tc,e=sine(fly/c.d),ks=sway(Math.max(0,c.y),t);const a=c.a+c.w*t,ox=c.r*Math.cos(a),oz=Math.sin(a);if((oz>0)!==front&&fly>0||fly<=0&&front)continue;
    const dx=.22*Math.sin(t*1.7+c.i),dy=.16*Math.sin(t*2.3+c.i*2);let x=lerp(c.x+dx+ks,CXW+sway(0,t)+ox,e)+Math.sign(c.x)*.8*Math.sin(Math.PI*e)*(Math.abs(c.x)<3?2.2:.4),y=lerp(c.y+dy,c.yo+.18*oz+.1*Math.sin(t*2+c.i),e);const X=540+(x-v.cx)*v.Z,Y=v.fy+y*v.Z;if(X<-90||X>W+90||Y<-90||Y>H+90)continue;
    let al=lerp(1,.16,sm((745-Y)/90));if(fly<=0)al*=sm((t-7.7)/.4);const hd=Math.hypot(X-540,Y-(v.fy+(FEET-1.5)*v.Z))/v.Z;if(front&&t>12.8)al*=sm((hd-.42)/.22);if(al<.02)continue;
    const m=cl(fly/.34),S_=c.s*v.Z*(1+.12*oz*e);g.save();g.globalAlpha=al;g.translate(X,Y);if(m<.5){const sx=Math.cos(Math.PI*m);g.rotate(.5*Math.sin(t*1.4+c.i)+m*3);g.scale(Math.max(.05,sx)*S_/.2,S_/.2*(1-.4*m));crum(g,0,0,.3,.36,0,c.i+1750,.08)}
    else{if(fly>0)glow(g,0,0,S_*1.5,[255,170,205],.3);const q=sm((m-.5)*2),vx=lerp(0,-Math.sin(a),e)+(1-e)*Math.sign(CXW-c.x)*.6;g.rotate((1-e)*-.5*Math.sign(vx||1)+.12*Math.sin(t*2+c.i));const b=oz<0&&!front?.25:0,P_=[[255,250,253],[255,222,236],[232,220,252]][c.i%3],R_=[[226,196,226],[244,164,196],[190,176,230]][c.i%3];crane8(g,S_*lerp(.5,1,q),t,c.i*1.3,rgb(mixc(P_,[84,74,140],b)),rgb(mixc(R_,[84,74,140],b)),vx<0?-1:1)}g.restore()}}
// ---------- the character ----------
let BO=null;
function hero8(t){ // pose shared by every view
  const T=V8+t,br=.008*Math.sin((W1+.3)*1.5+(T-1.5)*1.5)+.016*Math.sin(Math.PI*cl((t-.1)/1.3)),P=shiftP(STB,0),end=sm((t-12.4)/.8);P.neck=[P.neck[0],P.neck[1]-br];P.head=[P.head[0]+.015,P.head[1]-br+.02];P.ht=.13;P.lf=true;
  const dn=sm((t-1.9)/.9)*(1-end);P.head=[P.head[0]+.035*dn,P.head[1]+.035*dn];P.ht=lerp(lerp(.13,.2,dn),-.05+.06*Math.sin(t*1.7),end);P.ex=.02*dn;
  const tn=ease((t-3.3)/.75);if(t<8)P.ex+=.36*tn;const dm=t<8?lerp(.3+.05*Math.sin(T*3),.22,sm(t/2)):lerp(.2,0,end);
  if(end>0){const l=ease((t-13.25)/1.0);P.ra=lp(P.ra,[[CXW+.27,-1.12],[CXW+.43,-1.34+.03*Math.sin(t*3)]],l);P.la=lp(P.la,[[CXW-.27,-1.12],[CXW-.43,-1.3+.03*Math.sin(t*3+1)]],l)}
  return {P,dm,end,tn,look:{mouth:t<8?lerp(.45,.12,sm((t-1.7)/.7)):lerp(.2,1,end),sad:0,ey:.028+.014*dn-.02*end,dim:dm,turn:t<8&&tn>0,hs:t<8?Math.cos(Math.PI/2*cl(tn*1.5)):1,noheart:t<8&&tn>.65}}}
function drawHero(g,h,v,t){const{P,dm,end,look}=h,s=sway(0,t)*(v.sw??1),lum=1-dm;at6(g,v,0,0,g=>{g.translate(s,0);const b=t<8?sm((t-3)/1):1;gl(g,CXW,P.neck[1]+.1,.95+.5*end,[176,190,255],.3);gl(g,CXW,-1.128,.56+1.0*end,[255,110,170],.26+.22*end+.12*b*(h.tn>.6?1:0));me6(g,P,t,look);if(!look.noheart)gl(g,CXW,-1.128,.36+.14*end,[255,130,180],.12*look.hs+.06*end)})}
const MX8=mk(),mx8=MX8.getContext('2d');
function frame8(t){SWK=.4*sm((t-1.6)/1.6);clear(o);const v=cam8(t),h=hero8(t),T=V8+t;
  const wl=sm((t-3.55)/.5)*(1-sm((t-7.55)/.42)),sd=1-sm((t-3.65)/.5)+sm((t-7.5)/.45);
  if(sd>0||t<1){const g=o,up=t<7?9*ease((t-1.3)/2.3):9-ycam(t)*1.2;
    if(t<1.6){const q=g.createRadialGradient(540,1250,60,540,1150,1250);q.addColorStop(0,'#141c4a');q.addColorStop(.5,'#0a0f30');q.addColorStop(1,'#04071a');g.fillStyle=q;g.fillRect(0,0,W,H)}
    const ks=sm((t-.3)/1.3);if(ks>0){g.globalAlpha=ks;if(ks<1){clear(mx8);sky8(mx8,t,v,up);g.drawImage(MX8,0,0)}else sky8(g,t,v,up);g.globalAlpha=1}
    if(t<1.45){const k=1-sm((t-.8)/.6);for(const q of river(T,cam7(7.5)))leaf(g,{...q,al:q.al*k},T)}
    if(t>1.05&&t<4.3)side8(g,t,v,ease((t-1.25)/2.15));if(t>7.4){cranes8(g,t,v,false);side8(g,t,v,1)}}
  if(wl>0){const dive=t>6.9?(()=>{const u=t-6.9;return 8.5*u*u})():0,D=.25*sm((t-4)/3)+dive;if(wl<1){clear(mx8);well(mx8,t,D,ease((t-3.5)/1.0));o.globalAlpha=wl;o.drawImage(MX8,0,0);o.globalAlpha=1}else well(o,t,D,ease((t-3.5)/1.0))}
  // character: front at the top, then from behind over the shoulder, then in front again at the end
  if(t<8){const e=ease((t-3.4)/.95),p=sine((t-6.85)/.85),ft=v.fy+FEET*v.Z-620*ease((t-3.45)/.8),Z=lerp(lerp(v.Z/(1+.25*ease((t-3.45)/.8)),430,e),820,p),x=lerp(lerp(540,322,e),-560,p),y=lerp(lerp(ft,1760,e),2560,p)+6*Math.sin(t*1.2)*e;
    if(e>0){o.save();o.globalAlpha=e;o.translate(x-10,y);o.scale(Z,Z);for(let i=0;i<7;i++)crum(o,-.75+i*.25,.12+.05*(i%2),.5,.34,(sR(i,941)-.5)*.5,i+1850,.1);for(let i=0;i<6;i++)crum(o,-.8+i*.3,.36,.6,.4,(sR(i,942)-.5)*.5,i+1870,.22);o.restore()}
    const hv={Z,cx:CXW,fy:y-FEET*Z,sw:0};hv.cx=CXW-(x-540)/Z;
    const up8=1-sine((t-.55)/.42);if(up8<=0)drawHero(o,h,hv,t);
    if(t<2.4){const op=1-ease((t-.62)/.75),dr=ease((t-1.25)/.75),lift=1-ease((t-.3)/.42),upk=up8;
      // arm on the page (same as the end of scene 7), drawn over the book
      const c7=cam7(7.5+Math.min(t,.9)),P=h.P;BO={op,ap:1-sm((t-1.5)/.5),tc:1-sm(t/.5)};
      const wT=(X,Y)=>[(X-540)/hv.Z+hv.cx,(Y-hv.fy)/hv.Z],hand=lp(lp(P.ra[1],[CXW+.33,-1.15],upk),wT(c7.tx,c7.tty),lift),el=lp(lp(P.ra[0],[CXW+.23,-1.065],upk),[CXW+.27,-1.065],lift);hand[0]+=.06*Math.sin(Math.PI*upk)*(1-lift);
      if(upk>0){const h2={...h,P:{...P,ra:[el,hand]}};drawHero(o,h2,hv,t)}
      const bv={...hv,hx:540,hy:0,tx:c7.tx,tty:c7.tty};bv.Z=hv.Z*(1-.45*dr);bv.cx=CXW;bv.fy=hv.fy+(YB*hv.Z-YB*bv.Z)+dr*.75*hv.Z;book7(o,T,bv);
      if(lift>0)at6(o,hv,0,0,g=>{g.save();g.beginPath();g.rect(-3,-1.0,6,3);g.clip();g.lineCap=g.lineJoin='round';const path=(w,c)=>{g.strokeStyle=c;g.lineWidth=w;g.beginPath();g.moveTo(...P.neck);g.quadraticCurveTo((P.neck[0]+el[0])/2+(el[0]-P.neck[0])*.12,(P.neck[1]+el[1])/2,...el);g.lineTo(...hand);g.stroke()};g.save();g.translate(.012,.02);path(17*HK,'rgba(70,40,120,.28)');g.restore();path(16.5*HK,'rgba(150,120,200,.75)');path(14*HK,'#f4f5ff');disc(g,'#ffffff',...hand,11*HK);g.restore()});
      BO=null}
    if(t<4)build8(o,t,v)}
  else if(t>11.9){const hy=v.fy-1.72*v.Z,al=sm((hy-640)/120);if(al>0){clear(mx8);drawHero(mx8,h,v,t);o.globalAlpha=al;o.drawImage(MX8,0,0);o.globalAlpha=1}cranes8(o,t,v,true)}
  const ga=sm((t-7.5)/.5)*(1-sm((t-12.7)/.6));capDark(o,[7,11,36],lerp(.55,.9,Math.max(ga,.85*sm((t-3.6)/.6)*(1-sm((t-13)/.6)))));
  if(ga>0){const q=o.createLinearGradient(0,600,0,860);q.addColorStop(0,`rgba(7,11,36,${.75*ga})`);q.addColorStop(1,'rgba(7,11,36,0)');o.fillStyle=q;o.fillRect(0,600,W,260)}
  vig(o,.5);return O}
const [,,m,x,y]=process.argv,fs=require('fs');
(async()=>{await pictures();faces();sprites();
if(m==='still'){for(const v of x.split(','))fs.writeFileSync(y+v+'.png',frame8(+v).toBuffer('image/png'))}
else if(m==='range'){for(let i=+x;i<+y;i++){frame8(i/FPS);const d=o.getImageData(0,0,W,H).data;let k=0;while(k<d.length)k+=fs.writeSync(1,d,k)}}})();
