// ===================== SCENE 9 (Audio Final 1:22.4-1:44.5) =====================
const V9=14.9,YEL=['#fffdf0','#fdf3c4','#f0da92','#e6d08c','#fffceb','#f3e2a6','#fffef4','#fdf4c8','#f3dfa0','#b0924c'];
// ---------- symbol: two open hands cupping a heart (px, centre 0,0) ----------
const FG=[[[-96,236],[-250,196],[-372,30],40],[[-92,214],[-232,150],[-338,-42],42],[[-88,190],[-206,100],[-288,-98],42],[[-84,168],[-178,64],[-226,-128],38]];
function handPath(g){g.lineCap=g.lineJoin='round';for(const[a,b,c,w]of FG){g.lineWidth=w*2;g.beginPath();g.moveTo(...a);g.quadraticCurveTo(...b,...c);g.stroke()}
  g.beginPath();g.moveTo(-14,330);g.bezierCurveTo(-150,330,-250,250,-268,150);g.bezierCurveTo(-200,60,-120,96,-60,150);g.bezierCurveTo(-30,180,-14,210,-12,240);g.closePath();g.fill();
  g.lineWidth=64;g.beginPath();g.moveTo(-70,220);g.quadraticCurveTo(-36,150,-62,66);g.stroke();g.lineWidth=124;g.beginPath();g.moveTo(-74,300);g.lineTo(-84,400);g.stroke()}
const [SYM,sy_]=cv(1080,1080);
{const [c,q]=cv(1080,1080);for(const s of[-1,1]){q.save();q.translate(540,470);q.scale(-s,1);q.fillStyle=q.strokeStyle='#fff';handPath(q);q.restore()}
  const g=sy_;g.save();g.shadowColor='rgba(255,170,210,.95)';g.shadowBlur=46;g.drawImage(c,0,0);g.restore();g.globalCompositeOperation='source-in';const G=g.createLinearGradient(0,330,0,930);G.addColorStop(0,'rgba(255,232,242,.9)');G.addColorStop(.6,'rgba(240,196,232,.78)');G.addColorStop(1,'rgba(176,150,230,0)');g.fillStyle=G;g.fillRect(0,0,1080,1080);g.globalCompositeOperation='source-over';
  for(const s of[-1,1]){g.save();g.translate(540,470);g.scale(-s,1);g.strokeStyle='rgba(160,96,170,.42)';g.lineWidth=5;g.lineCap='round';for(let i=0;i<3;i++){const A=FG[i],B=FG[i+1],m=(k,u)=>lerp(A[k][u],B[k][u],.5);g.beginPath();g.moveTo(m(0,0)-60,m(0,1)-34);g.quadraticCurveTo(m(1,0)+6,m(1,1),lerp(m(1,0),m(2,0),.8),lerp(m(1,1),m(2,1),.8));g.stroke()}g.beginPath();g.moveTo(-104,232);g.quadraticCurveTo(-74,150,-96,70);g.stroke();g.beginPath();g.moveTo(-210,220);g.quadraticCurveTo(-150,262,-70,262);g.stroke();g.restore()}}
// points for the cranes: along the fingers, palms and the heart
const hpt=(a,s)=>{const x=16*Math.pow(Math.sin(a),3),y=-(13*Math.cos(a)-5*Math.cos(2*a)-2*Math.cos(3*a)-Math.cos(4*a));return [x*s,y*s-72]};
const SP9=i=>{const r=k=>sR(i,950+k),s=r(0)<.5?-1:1;if(i%10<3){const p=hpt(r(1)*TAU,7.2*Math.sqrt(.35+.65*r(2)));return [...p,1]}if(i%10<8){const F=FG[Math.floor(r(1)*4)],u=.15+.85*r(2),q=1-u,x=q*q*F[0][0]+2*q*u*F[1][0]+u*u*F[2][0],y=q*q*F[0][1]+2*q*u*F[1][1]+u*u*F[2][1];return [(x+(r(3)-.5)*60)*-s*1,y+(r(4)-.5)*60,0]}return [s*(30+200*r(1)),170+180*r(2),0]};
const SCX=540,SCY=1120,SS=.98;
const EX9=Array.from({length:210},(_,i)=>{const a=sR(i,961)*TAU;return {i,x0:540+1000*Math.cos(a),y0:1250+1150*Math.sin(a)*(Math.sin(a)<0?.35:1),t0:.15+.75*sR(i,962),d:1.0+.4*sR(i,963),s:34+20*sR(i,964)}});
const cfade=t=>1-sm((t-1.95)/.75);
function symbol9(g,t){const a=sm((t-1.6)/.8)*(1-sm((t-3.05)/.8)),cx=SCX,cy=SCY+10*Math.sin(t*1.6),b=1+.03*Math.sin(t*2.6);if(a>0){glow(g,cx,cy,640,[255,120,180],.36*a);glow(g,cx,cy-72*SS,330,[255,150,190],.6*a);
    g.save();g.globalAlpha=a;g.translate(cx,cy);const k=SS*(1+.05*sm((t-3.05)/.8));g.scale(k,k);g.drawImage(SYM,-540,-470);g.translate(0,-72);g.scale(b,b);const q=g.createLinearGradient(0,-130,0,130);q.addColorStop(0,'#ffb4d2');q.addColorStop(1,'#f4639b');g.fillStyle=q;HEART(g,118);disc(g,'rgba(255,240,247,.75)',-46,-46,20,13,-.6);g.restore()}
  // extra cranes joining from everywhere
  const f=cfade(t);for(const c of EX9){const u=(t-c.t0)/c.d;if(u<=0||f<=0)continue;const e=sine(u),p=SP9(c.i+200),x=lerp(c.x0,cx+p[0]*SS,e)+170*Math.sin(Math.PI*e)*(c.i%2?1:-1),y=lerp(c.y0,cy+p[1]*SS,e)-120*Math.sin(Math.PI*e);const al=f*sm(u*5)*lerp(1,.15,sm((745-y)/90));if(al<.02)continue;g.save();g.globalAlpha=al;glow(g,x,y,c.s*1.3,p[2]?[255,120,170]:[255,190,225],.3);g.translate(x,y);crane8(g,c.s*lerp(1,.8,e),t,c.i,p[2]?'#ffb0cd':'#fff4fa',p[2]?'#f078a6':'#e6b8dc',(x<cx)===(c.i%3>0)?1:-1);g.restore()}
  // sparkles: the symbol dissolves and snows down into the park
  for(let i=0;i<330;i++){const t0=2.95+.85*sR(i,971),u=(t-t0)/(2.2+2.6*sR(i,972));if(u<=0||u>=1)continue;const p=SP9(i+600),q=u*(2.2+2.6*sR(i,972)),x=cx+p[0]*SS*(1+.35*u)+40*Math.sin(q*1.7+i)*Math.min(1,q),y=cy+p[1]*SS+(95+120*sR(i,973))*q+24*q*q*.3,al=sm(q*5)*sm((1-u)*3)*lerp(1,.1,sm((740-y)/70))*(.7+.3*Math.sin(t*7+i));if(al<.02||y>H+20)continue;const R_=3+4*sR(i,974);glow(g,x,y,R_*5,p[2]?[255,130,180]:[255,205,232],.6*al);disc(g,`rgba(255,246,251,${al})`,x,y,R_*.6)}}
// ---------- the park ----------
const PV=(v,p)=>{const Z=lerp(195,v.Z,p);return {Z,cx:v.cx*p,fy:v.fy-lerp(250,0,p)*lerp(1,.8,sm((v.Z-200)/200))}};
const tree9=(g,x,h,c,c2,t,i)=>{g.save();g.translate(x,0);const s=.04*Math.sin(t*.9+i);st(g,.2,c2,[[0,0],[.03,-h*.5]]);st(g,.1,c2,[[.02,-h*.4],[-.35,-h*.62]]);st(g,.1,c2,[[.02,-h*.45],[.4,-h*.66]]);for(const[a,b,r]of[[0,-.86,.62],[-.55,-.7,.52],[.58,-.72,.55],[-.25,-1.05,.46],[.32,-1.04,.48]])disc(g,c,a*1.1+s*(-b)*1.5,b*h,r*h*.34,r*h*.3);for(const[a,b,r]of[[-.3,-.98,.3],[.3,-.82,.3],[-.6,-.74,.24]])disc(g,'rgba(120,110,190,.13)',a*1.1+s*(-b)*1.5,b*h-.05,r*h*.3,r*h*.24);g.restore()};
const dog9=(g,d,t,c='#e0a070',c2='#a86a50')=>{g.save();g.scale(d,1);const w=k=>.1*Math.sin(t*10+k);for(const[x,k]of[[-.24,0],[-.13,2],[.14,3.1],[.25,5]])st(g,.065,c,[[x,-.3],[x+w(k),-.02]]);rrct(g,c,-.32,-.5,.64,.26,.13);disc(g,c,.4,-.6,.145);rrct(g,c,.42,-.62,.2,.11,.05);disc(g,'#3a2444',.61,-.6,.028);disc(g,c2,.31,-.62,.06,.12,-.3);lids(g,'#4a2c48',.42,-.63,.04,.02,.012);st(g,.055,c,[[-.3,-.42],[-.46,-.62+.1*Math.sin(t*16)]]);g.restore()};
const balloon9=(g,x,y,hx,hy,c,t,i)=>{const X=x+.09*Math.sin(t*1.5+i),Y=y+.05*Math.sin(t*2+i);g.strokeStyle='rgba(230,220,255,.5)';g.lineWidth=.01;g.beginPath();g.moveTo(hx,hy);g.quadraticCurveTo(hx+.1*Math.sin(t+i),(hy+Y)/2,X,Y+.2);g.stroke();gl(g,X,Y,.4,hex(c),.22);disc(g,c,X,Y,.165,.2);disc(g,'rgba(255,255,255,.4)',X-.06,Y-.07,.035,.055,.4);g.fillStyle=c;g.beginPath();g.moveTo(X-.03,Y+.23);g.lineTo(X+.03,Y+.23);g.lineTo(X,Y+.19);g.fill()};
const wrap9=(x,r)=>((x+r)%(2*r)+2*r)%(2*r)-r;
function stall9(g,x,t,i){g.save();g.translate(x,0);const C_=[['#c9708f','#d9c3d6'],['#7474be','#c6c6e6'],['#c98a80','#dcc8d0']][i%3];gl(g,0,-1.1,1.7,[255,170,150],.3);rrct(g,'#54386c',-.9,-1.95,1.8,1.95,.04);rrct(g,'#b87a88',-.82,-1.72,1.64,.95,.03);for(let k=0;k<5;k++)rrct(g,['#c46a88','#8f6fc0','#e0a070'][k%3],-.72+k*.31,-1.66,.2,.22+.06*(k%2),.03);
  g.save();g.beginPath();g.rect(-.82,-1.72,1.64,.95);g.clip();g.translate(.1*Math.sin(t*.8+i),.12);fig(g,FK[(i*3+1)%10],{h:.95,laugh:1,ph:i*2,L:[-.25,-.98+.06*Math.sin(t*5+i)],R:[.25,-1.0-.06*Math.sin(t*5+i)]},t);g.restore();
  rrct(g,'#7a4a78',-.98,-.8,1.96,.8,.04);rrct(g,'#d99ab4',-1.02,-.86,2.04,.1,.03);for(let k=0;k<4;k++){const X=-.7+k*.45;rrct(g,'#5a4a86',X-.12,-1.0,.24,.15,.03);for(let s=0;s<2;s++){const u=(t*.45+k*.27+s*.5+i*.1)%1;disc(g,`rgba(255,236,244,${.26*Math.sin(Math.PI*u)})`,X+.07*Math.sin(u*7+k),-1.05-.9*u,.06+.13*u)}}
  for(let k=0;k<8;k++){g.fillStyle=C_[k%2];g.beginPath();const a=-1.04+k*.26;g.moveTo(a+.1-.025*k,-2.2);g.lineTo(a+.335-.025*k,-2.2);g.lineTo(a+.26,-1.84);g.arc(a+.13,-1.84,.13,0,Math.PI);g.fill()}g.restore()}
function strings9(g,t,xs,y){for(let s=0;s<xs.length-1;s++){const d=.5;g.strokeStyle='rgba(120,104,170,.8)';g.lineWidth=.014;g.beginPath();for(let i=0;i<=18;i++)g.lineTo(...sag(xs[s],xs[s+1],y,d+.03*Math.sin(t*1.3+s),i/18));g.stroke();for(let i=1;i<11;i++){const p=sag(xs[s],xs[s+1],y,d+.03*Math.sin(t*1.3+s),i/11),c=[[255,214,160],[255,160,195],[255,232,205]][(i+s)%3],a=.72+.28*Math.sin(t*2.6+i*1.9+s);gl(g,p[0],p[1]+.07,.24,c,.55*a);disc(g,rgb(c),p[0],p[1]+.07,.036,.046)}}}
function bench9(g,c1='#7d5c96',c2='#553f78'){for(const x of[-.95,.95]){st(g,.06,c2,[[x,-.48],[x,0]]);st(g,.05,c2,[[x,-.5],[x*1.02,-1.02]])}for(const y of[-.98,-.8,-.62])rrct(g,c1,-1.12,y,2.24,.11,.03)}
const seat9=(g,c1='#8c68a6',c2='#553f78')=>{rrct(g,c1,-1.16,-.5,2.32,.1,.03);rrct(g,c2,-1.16,-.41,2.32,.04,.01)};
const couple9=(g,x,t,i,s=1)=>{g.save();g.translate(x,0);g.scale(s,s);bench9(g,'#5d4a86','#3f3468');g.save();g.beginPath();g.rect(-1.3,-2,2.6,1.56);g.clip();g.translate(0,.36);fig(g,FK[i%10],{h:.95,d:.7,laugh:1,ph:i},t);g.translate(.02,0);g.restore();g.save();g.beginPath();g.rect(-1.3,-2,2.6,1.56);g.clip();for(const[q,d,k]of[[-.25,.7,i],[.25,-.7,i+3]]){g.save();g.translate(q,.36);fig(g,FK[k%10],{h:.95,d,laugh:1,ph:k,R:d>0?[.3,-1.0]:undefined,L:d<0?[-.3,-1.02]:undefined,tilt:d*.12},t);g.restore()}g.restore();seat9(g,'#6a5494','#3f3468');for(const q of[-.3,-.18,.18,.3])st(g,.085,'#453a70',[[q,-.42],[q+.04,-.05]]);g.restore()};
const WK9=Array.from({length:15},(_,i)=>({x:sR(i,981)*15,d:i%2?1:-1,v:.55+.45*sR(i,982),k:['dog','balloon','walk','dog','balloon','cups'][i%6],f:(i*3+2)%10,y:[-.0,.16,.3][i%3],i})).sort((a,b)=>a.y-b.y);
function walk9(g,w,t){const d=w.d;g.scale(d,1);if(w.k==='balloon'){fig(g,FK[w.f],{h:.68,d:1,v:w.v*1.5,ph:w.i,laugh:1,R:[.26,-1.25]},t);balloon9(g,.12,-1.7,.18,-.85,['#f58fb2','#a99cf0','#ffd08a'][w.i%3],t,w.i);if(w.i%4===0)balloon9(g,.36,-1.55,.18,-.85,'#8fc0f0',t,w.i+2)}
  else if(w.k==='dog'){fig(g,FK[w.f],{h:1,d:1,v:w.v,ph:w.i,R:[.28,-.95]},t);st(g,.014,'#e8c8dc',[[.28,-.95],[.62,-.6],[.82,-.45]]);g.save();g.translate(.95,0);dog9(g,1,t+w.i,['#e0a070','#cfc0e0','#8a6a80'][w.i%3],['#a86a50','#8f7fb0','#5a4058'][w.i%3]);g.restore()}
  else{fig(g,FK[w.f],{h:1,d:1,v:w.v,ph:w.i,laugh:w.i%2,R:[.2,-1.05]},t);if(w.k==='cups')thing('coffee',1)(g);g.save();g.translate(-.42,0);fig(g,FK[(w.f+4)%10],{h:.97,d:1,v:w.v,ph:w.i+1,laugh:1},t);g.restore()}}
function cyclist9(g,t){const x=wrap9(t*2.5-9.5,8.5);g.save();g.translate(x,.06);const a=t*8;for(const X of[-.48,.48]){g.strokeStyle='#8fa0ee';g.lineWidth=.04;g.beginPath();g.arc(X,-.33,.31,0,TAU);g.stroke();for(let k=0;k<4;k++)st(g,.01,'rgba(170,180,250,.6)',[[X,-.33],[X+.3*Math.cos(a+k*TAU/4),-.33+.3*Math.sin(a+k*TAU/4)]])}st(g,.045,'#f08cae',[[-.48,-.33],[-.05,-.36],[.36,-.8],[-.22,-.8],[-.05,-.36]]);st(g,.045,'#f08cae',[[.48,-.33],[.36,-.95],[.5,-1.0]]);gl(g,.85,-.7,.8,[255,236,200],.5);
  const f=FK[5];for(const s of[0,1]){const b=a*.6+s*Math.PI,fx=-.05+.14*Math.cos(b),fy=-.36+.14*Math.sin(b);st(g,.1,tc(f.bot),[[-.24,-.95],[.08,-.72+.06*Math.sin(b)],[fx,fy]])}st(g,.27,tc(f.top),[[-.22,-1.02],[.06,-1.42]]);st(g,.075,tc('#5b86ae'),[[.06,-1.4],[.26,-1.16],[.48,-1.02]]);g.save();g.translate(.14,-.14);g.translate(0,0);disc(g,tc(f.skin),0,-1.6,.15);disc(g,tc(f.hair),-.02,-1.66,.15,.11);rrct(g,'#f08cae',-.16,-1.75,.32,.09,.05);lids(g,'#4a2c48',.05,-1.58,.04,.03,.013);g.restore();g.restore()}
function park9(g,t,v,quiet){const b=PV(v,.3),m=PV(v,.62);
  // far trees, stalls, strings
  const gy=b.fy;{const q=g.createLinearGradient(0,gy-330,0,gy);q.addColorStop(0,'rgba(90,60,130,0)');q.addColorStop(1,'rgba(120,78,150,.55)');g.fillStyle=q;g.fillRect(0,gy-330,W,330)}
  at6(g,b,0,0,g=>{for(let i=0;i<15;i++){const h=.6+1.0*sR(i,991);rrct(g,'#2b2a66',-5.4+i*.75,-h-1,.6,h+1.1,.02);for(let k=0;k<5;k++)if(sR(i*9+k,992)<.5)rrct(g,'rgba(255,200,180,.35)',-5.3+i*.75+(k%2)*.22,-h-.85+(k>>1)*.28,.1,.14,.01)}
    for(const[x,h]of[[-4.6,2.9],[-2.35,3.1],[2.5,3.0],[4.7,3.2],[.1,2.6]])tree9(g,x,h,'#262c6a','#1b1d4e',t,x);
    const q=g.createLinearGradient(0,-.05,0,1.6);q.addColorStop(0,'#34316f');q.addColorStop(.5,'#2a2d68');q.addColorStop(1,'#20265c');g.fillStyle=q;g.fillRect(-7,-.03,14,9);
    NIGHT=.3;strings9(g,t,[-4.6,-2.35,.1,2.5,4.7],-2.12);stall9(g,-1.75,t,0);stall9(g,1.8,t,1);stall9(g,3.7,t,2);stall9(g,-3.9,t,2);
    for(let i=0;i<8;i++){const d=i%2?1:-1,x=wrap9(sR(i,993)*11+d*(.4+.3*sR(i,994))*t,5.5);g.save();g.translate(x,.1+.05*(i%3));fig(g,FK[(i*7+1)%10],{h:.92,d,v:.6,ph:i,laugh:i%3===0,after:i%2?thing(['coffee','bag'][i%4>1?1:0],d):undefined},t);g.restore()}NIGHT=0});
  // path and lamps, middle distance
  at6(g,m,0,0,g=>{g.fillStyle='#2f2f70';g.beginPath();g.ellipse(0,.55,7,.75,0,0,TAU);g.fill();for(const x of[-2.75,2.8]){st(g,.06,'#4a4488',[[x,0],[x,-2.0]]);gl(g,x,-2.05,1.3,[255,206,180],.5);disc(g,'#ffe6d2',x,-2.08,.13);disc(g,'rgba(255,200,190,.12)',x,.05,1.0,.16)}NIGHT=.24;couple9(g,-2.15,t,2,.92);couple9(g,2.15,t,4,.92);cyclist9(g,t);
    for(const w of WK9){const x=wrap9(w.x+w.d*w.v*t,7);if(Math.abs(x-m.cx)*m.Z>760)continue;g.save();g.translate(x,w.y+.1);walk9(g,w,t);g.restore()}NIGHT=0});
  if(quiet>0){const q=g.createRadialGradient(540,1200,160,540,1200,1000);q.addColorStop(0,`rgba(9,12,42,${.5*quiet})`);q.addColorStop(1,`rgba(6,8,30,${.8*quiet})`);g.fillStyle=q;g.fillRect(0,0,W,H)}
  // near ground
  at6(g,v,0,0,g=>{const q=g.createLinearGradient(0,-.12,0,1.5);q.addColorStop(0,'#3b3a80');q.addColorStop(.35,'#2c2f70');q.addColorStop(1,'#171c4c');g.fillStyle=q;g.beginPath();g.moveTo(-6,-.1);g.quadraticCurveTo(0,-.2,6,-.1);g.lineTo(6,6);g.lineTo(-6,6);g.fill();for(let i=0;i<46;i++){const x=-4+8*sR(i,995),y=-.08+1.5*sR(i,996);if(Math.abs(x+.36)<.8&&y>.1&&y<.6)continue;const w=.03*Math.sin(t*2+i);for(const a of[-.04,0,.04])st(g,.014,`rgba(130,126,210,${.4})`,[[x+a,y],[x+a*1.8+w,y-.1-.05*sR(i,997)]])}
    for(let i=0;i<12;i++){const x=wrap9(sR(i,998)*9+t*(.12+.1*sR(i,999)),4.5);disc(g,['#d58aa8','#b08fd0'][i%2],x,.18+.9*sR(i,1000),.045,.02,i+t*.3)}})}
// ---------- props for the story ----------
const cup9=(g,x,y,t)=>{gl(g,x,y,.3,[255,190,160],.4);rrct(g,'#fff3ec',x-.058,y-.1,.116,.17,.025);rrct(g,'#ef7fa4',x-.058,y-.04,.116,.055,.01);g.strokeStyle='#fff3ec';g.lineWidth=.02;g.beginPath();g.arc(x+.07,y-.02,.035,-1.4,1.4);g.stroke();for(let k=0;k<4;k++){const u=(t*.55+k/4)%1;disc(g,`rgba(255,244,248,${.42*Math.sin(Math.PI*u)})`,x+.05*Math.sin(u*8+k*2),y-.14-.42*u,.025+.05*u)}};
const cloudB=(g,r,a,s=1)=>{g.beginPath();for(let i=0;i<9;i++){const q=i*TAU/9;g.moveTo(r*.74*Math.cos(q)*s+r*.42,r*.6*Math.sin(q));g.ellipse(r*.74*Math.cos(q)*s,r*.6*Math.sin(q),r*.42,r*.42,0,0,TAU)}g.ellipse(0,0,r*.8*s,r*.7,0,0,TAU);g.fill()};
const icon9={x:(g,r)=>{g.lineCap='round';for(const s of[-1,1])st(g,r*.24,'#ef3350',[[-r*.4*s,-r*.4],[r*.4*s,r*.4]])},
 point:(g,r)=>{g.save();g.scale(r,r);const c='#d9cdf0',k='#4a3a78';rrct(g,c,-.62,-.22,.62,.5,.16);rrct(g,c,-.2,-.24,.86,.2,.1);for(const y of[-.02,.12,.25])rrct(g,c,-.16,y-.03,.34,.14,.07);st(g,.1,c,[[-.36,-.2],[-.12,-.38]]);for(const y of[-.03,.1,.22])st(g,.025,k,[[-.08,y],[.14,y]]);rrct(g,'#ef3350',-.82,-.24,.22,.54,.06);g.restore()},
 mirror:(g,r)=>{g.save();g.scale(r,r);g.lineCap='round';st(g,.2,'#e58fb0',[[0,.6],[0,1.0]]);disc(g,'#e58fb0',0,-.05,.66,.7);disc(g,'#b9d0f4',0,-.05,.52,.56);g.fillStyle='rgba(255,255,255,.55)';g.beginPath();g.moveTo(-.4,-.15);g.lineTo(-.1,-.55);g.lineTo(.04,-.56);g.lineTo(-.38,.08);g.fill();for(const p of[[[.12,-.02],[.0,-.28],[.14,-.58]],[[.12,-.02],[.34,-.1],[.5,-.22]],[[.12,-.02],[.2,.24],[.1,.5]],[[.12,-.02],[-.16,.08],[-.48,.16]],[[.2,.24],[.42,.28]]])st(g,.055,'#1b1c4c',p);g.restore()},
 storm:(g,r,t)=>{g.save();g.scale(r*.95,r*.95);g.fillStyle='#8088c4';for(const[p,b,q]of[[0,-.12,.34],[.36,0,.27],[-.36,0,.27],[0,.08,.3]])disc(g,'#8088c4',p,b,q,q*.8);g.fillStyle=Math.sin(t*9)>-.2?'#ffd0dc':'#ef7f9a';g.beginPath();g.moveTo(.06,.2);g.lineTo(-.18,.56);g.lineTo(0,.54);g.lineTo(-.1,.88);g.lineTo(.24,.44);g.lineTo(.06,.46);g.lineTo(.2,.2);g.fill();for(const x of[-.42,.44])st(g,.05,'#9fc0ff',[[x,.32],[x-.06,.58]]);g.restore()},
 page:(g,r)=>{g.save();g.scale(r,r);crum(g,0,0,1.05,1.0,.3,2301,.08);g.restore()}};
function thought9(g,x,y,r,k,t,a,tail,i=0){if(a<=0)return;g.save();g.translate(x,y);const p=a<1?1.0*a+.18*Math.sin(Math.PI*a):1,w=1+.02*Math.sin(t*3+i);g.scale(p*w,p/w);const wd=k==='both'?1.5:1;gl(g,0,0,r*1.9*(wd>1?1.2:1),[150,50,110],.28);g.fillStyle='#7a68b4';g.save();g.scale(1.07,1.09);cloudB(g,r,1,wd);g.restore();g.fillStyle='#16143c';cloudB(g,r,1,wd);
  if(k==='both'){g.save();g.translate(-r*.66,0);icon9.x(g,r*.95);g.restore();g.save();g.translate(r*.62,.0);g.rotate(.12*Math.sin(t*6));g.scale(-1,1);icon9.point(g,r*.72);g.restore()}else icon9[k](g,r*.72,t);g.restore();
  if(tail)for(const[q,s]of[[.35,.2],[.72,.12]]){const X=lerp(x,tail[0],q*.6+.28),Y=lerp(y+r*.75,tail[1],q);disc(g,`rgba(122,104,180,${a})`,X,Y,r*s*1.12);disc(g,`rgba(22,20,60,${a})`,X,Y,r*s*.95)}}
// ---------- timeline of the bench ----------
const XA=-.4,XB=.44,OUT9=t=>sm((t-18.1)/1.6);
function cam9(t){const d=ease((t-3.05)/1.65),z=sine((t-4.2)/2.6),q=sine((t-17.2)/4.7),Z=lerp(lerp(205,312,z),408,q),cx=lerp(lerp(-.25,.02,z),XA,q),fy=lerp(lerp(1430,1545,z),1600,q)+1650*(1-d);return {Z,cx,fy}}
const sit9=(x)=>({hip:[x,-.53],neck:[x,-1.17],head:[x+.01,-1.4],ht:0,ex:0,ll:[[x-.1,-.47],[x-.11,-.02]],rl:[[x+.1,-.47],[x+.11,-.02]],la:[[x-.17,-.86],[x-.1,-.56]],ra:[[x+.17,-.86],[x+.1,-.56]]});
function heroP(t){const S=sit9(XA),u=sm((t-5.55)/.65);let P;if(u<1){const x=lerp(-3.6,XA,cl((t-3.6)/2.0)),w=walkP(t*7.6,1),W_=shiftP({...w,ht:.04},x),st_=shiftP({...STAND,ht:0},XA),k=sm((t-5.4)/.25);P=mixP(mixP(W_,st_,k),S,u);P.ex=w.ex*(1-k);if(k<1)P.fd=1-k}else P={...S};
  const br=.007*Math.sin(t*1.7);P.neck=[P.neck[0],P.neck[1]-br*u];P.head=[P.head[0],P.head[1]-br*u];
  const lean=sm((t-6.1)/.6)*(1-sm((t-16)/.6)),pat=sm((t-11.9)/.5)*(1-sm((t-15.4)/.5)),pt=pat*.045*Math.max(0,Math.sin(t*9));P.neck=[P.neck[0]+.03*lean,P.neck[1]];P.head=[P.head[0]+.06*lean,P.head[1]+.01*lean];P.ht+=.1*lean;P.ex+=.03*lean;
  // right arm around the friend's shoulders
  const ar=ease((t-6.1)/.6)*(1-ease((t-15.75)/.5));P.ra=lp(P.ra,[[XA+.34,-1.22],[XB+.15-.12*pat,-1.04+.03*pat-pt]],ar);
  // left hand: carries the drink, offers it, later pops the bubble, waves back
  const of=ease((t-6.75)/.55)*(1-ease((t-7.75)/.5)),pk=sm((t-9.75)/.45)*(1-sm((t-10.6)/.5)),wv=sm((t-16.5)/.35)*(1-sm((t-18.0)/.5));P.la=lp(P.la,[[XA-.02,-.86],[XB-.2,-.8]],of);if(t<6.8){const c=sm((t-3)/.2)*(1-ease((t-6.75)/.55)*0);P.la=lp(P.la,[[P.neck[0]-.1,-.92],[P.neck[0]+.12,-1.0]],c*(1-of))}P.la=lp(P.la,[[XA-.3,-1.42],[XA-.2,-1.86]],pk);P.la=lp(P.la,[[XA-.27,-1.3],[XA-.32+.07*Math.sin(t*11),-1.62]],wv);
  // "no, never": shake of the head
  const sh=sm((t-8.85)/.2)*(1-sm((t-9.85)/.25));P.ex+=.085*sh*Math.sin((t-8.85)*13);P.ht=lerp(P.ht,.0,sh)+.05*sh*Math.sin((t-8.85)*13+.6);P.head=[P.head[0]+.02*sh*Math.sin((t-8.85)*13),P.head[1]];
  const lk=sm((t-8.15)/.3)*(1-sm((t-8.8)/.2))+pk;P.ht-=.13*lk;
  // alone: looks down at both hands
  const al=sm((t-18.9)/.9);P.neck=[P.neck[0]-.0,P.neck[1]+.045*al];P.head=[P.head[0]+.015*al,P.head[1]+.085*al];P.ht+=.1*al;P.la=lp(P.la,[[XA-.2,-.84],[XA-.1,-.7+.01*Math.sin(t*2)]],al);P.ra=lp(P.ra,[[XA+.2,-.84],[XA+.1,-.7+.01*Math.sin(t*2+1)]],al);
  return {P,al,ar,of,pk}}
function friendP(t){const S=sit9(XB),up=ease((t-13.1)/1.2),ct=(1-sm((t-12.6)/1.2)),s=.014*Math.sin(t*14)*(.5+.5*Math.sin(t*2.1))*ct;let P={...S};P.neck=[XB-.03+.02*up+s,lerp(-1.08,-1.17,up)];P.head=[XB-.1+.08*up+s,lerp(-1.25,-1.4,up)+s];P.ht=lerp(-.36,-.1,up);P.ex=lerp(-.03,-.03,up);
  const got=ease((t-7.35)/.5);P.la=lp([[XB-.2,-.9],[P.head[0]-.07,P.head[1]+.13]],[[XB-.19,-.84],[XB-.07,-.74]],got);P.ra=lp([[XB+.17,-.9],[P.head[0]+.1,P.head[1]+.13]],[[XB+.19,-.84],[XB+.07,-.74]],got);
  const stand=ease((t-16.0)/.6);if(stand>0){const w=sm((t-16.75)/.3),u=Math.max(0,t-16.75),x=XB+1.45*(u-.25*(1-Math.exp(-u/.25))),D=shiftP({...STAND,ht:-.04},x),K=shiftP(walkP(t*7.4,1),x);P=mixP(P,mixP(D,K,w),stand);P.fd=w;const wv=sm((t-16.35)/.3)*(1-sm((t-18.3)/.4));P.ht=lerp(P.ht,-.1,wv);P.ex=lerp(.04*w,-.05,wv);P.la=lp(P.la,[[x-.27,-1.4],[x-.33+.08*Math.sin(t*11.5),-1.76]],wv);P.ra=lp(P.ra,[[x+.17,-1.0],[x+.2,-1.02]],stand);P.x=x}
  return {P,up,ct,got,warm:sm((t-12.5)/1.9)}}
function popFx(g,x,y,t,t0){const u=(t-t0)/.6;if(u<=0||u>=1)return;const a=1-u;for(let i=0;i<16;i++){const q=i*TAU/16+.2,r=.2+.5*Math.sqrt(u);disc(g,`rgba(150,130,210,${a})`,x+r*1.25*Math.cos(q),y+r*.85*Math.sin(q)+.25*u*u,.035*a+.01);if(i%2)disc(g,`rgba(255,176,206,${a})`,x+r*.8*Math.cos(q+.2),y+r*.6*Math.sin(q+.2),.022)}gl(g,x,y,.8,[255,190,215],.5*a)}
const SW9=Array.from({length:11},(_,i)=>({k:['x','point','mirror','storm','page','x','storm','point','x','page','mirror'][i],t0:17.95+.21*i,a:i*TAU/11*3+.4,r:[.215,.2,.21,.19,.18][i%5],i}));
function swarm9(g,t,P,front){for(const b of SW9){const u=cl((t-b.t0)/.45);if(u<=0)continue;const ring=b.i%2,f=(b.i+.5)/11;if((ring===0)!==front)continue;
  const a=lerp(-3.5,.36,f)+.34*Math.sin(t*(1.1+.12*(b.i%3))+b.i*1.9)+.1*Math.sin(t*4.1+b.i*2.3),r=(ring?.86:.56)+.05*Math.sin(t*2.3+b.i*1.3),side=Math.abs(Math.cos(a)),x=P.head[0]+r*1.04*Math.cos(a)+.018*Math.sin(t*9+b.i),y=-1.42+r*(ring?.68:.84)*Math.sin(a)+.018*Math.cos(t*8+b.i*2);g.save();g.globalAlpha=front?1:.85;thought9(g,x,y,b.r*(front?.84:.94),b.k,t,u,null,b.i);g.restore()}}
const hb9=Array.from({length:15},(_,i)=>({t0:12.1+i*.21,d:1.5+.5*sR(i,1011),h:.35+.35*sR(i,1012),s:.045+.035*sR(i,1013),i}));
const N9=mk(),n9=N9.getContext('2d');
let UP9=0,CR9=null;
function frame9(t){
  const T=V9+t,d=ease((t-3.05)/1.65);
  if(t<3.2){UP9=1500*ease((t-.15)/1.9);const f=cfade(t);CR9=(c,X,Y,al)=>{const e=ease((t-.1-.5*sR(c.i,1021))/1.25),p=SP9(c.i);return [lerp(X,SCX+p[0]*SS,e),lerp(Y-UP9*sm(e*1.5),SCY+p[1]*SS,e),f]};frame8(T);CR9=null;UP9=0}
  else{clear(o);sky8(o,T,null,15+9*d*0);}
  if(t>=3.2){capDark(o,[7,11,36],.55)}
  const v=cam9(t),q=OUT9(t);
  if(t>3.0&&v.fy<H+1500){park9(o,T,v,q);
    const A=heroP(t),B=friendP(t),P=A.P,Q=B.P,hx=P.hip[0];
    at6(o,v,0,0,g=>{
      // puddle with soft reflections
      const px=XA,py=.36;for(const[a,b,c,d]of[[0,0,.73,.195],[-.5,.05,.3,.11],[.52,-.04,.29,.1],[.2,.1,.4,.12]])disc(g,'rgba(62,72,146,.75)',px+a,py+b,c,d);g.save();g.beginPath();g.ellipse(px,py,.7,.18,0,0,TAU);g.clip();const G=g.createLinearGradient(0,py-.18,0,py+.18);G.addColorStop(0,'#5a5aa6');G.addColorStop(1,'#3a4690');g.fillStyle=G;g.fillRect(px-1,py-.3,2,.6);for(let i=0;i<6;i++)disc(g,`rgba(255,190,200,${.2*(1-.7*q)})`,px-.55+i*.22+.02*Math.sin(t*2+i),py-.08+.04*(i%2),.05,.02);
      const rf=sm((t-19.3)/.9);if(rf>0){g.globalAlpha=rf;gl(g,px,py,.5,[170,186,255],.4);g.save();g.translate(px+.008*Math.sin(t*3),py+.0);g.scale(.86,.74);g.translate(-XA-.02,1.315);me6(g,{...P,head:[XA+.02,-1.315],neck:[XA,-1.06],ht:.06},t,{ref:1,sad:1,mouth:-1,tears:1,noheart:1});g.restore();g.globalAlpha=1}
      for(let i=0;i<2;i++){const u=(t*.4+i*.5)%1;g.strokeStyle=`rgba(200,210,255,${.35*(1-u)})`;g.lineWidth=.012;g.beginPath();g.ellipse(px+.1,py+.03,.6*u+.05,(.6*u+.05)*.27,0,0,TAU);g.stroke()}g.restore();
      disc(g,'rgba(8,10,38,.45)',0,.02,1.25,.07);bench9(g)});
    const tail=[P.head[0]-.02,P.head[1]-.24],bx=XA-.08,by=-2.06,ba=sm((t-8.0)/.45)*(t<10.32?1:0);
    if(t>17.8)at6(o,v,0,0,g=>swarm9(g,t,P,false));
    const dm=t<16?.05+.04*Math.sin(t*2):lerp(.08,.95,sm((t-17.9)/2.4))-(t>19?.1*flick(t):0);
    const mouth=t<6?.5:t<8?.55:t<8.6?lerp(.55,-.5,sm((t-8.1)/.3)):t<10.4?-.5:t<11.2?lerp(-.5,.7,sm((t-10.4)/.4)):t<16.2?.75:t<17.8?.9:lerp(.9,-.75,sm((t-17.9)/.8));
    const walking=t<5.55,hero=g=>{gl(g,P.neck[0],P.neck[1]+.15,1.0,[176,190,255],.34);gl(g,P.neck[0],P.neck[1]+.2,.6,[255,120,175],.3*(1-cl(dm)));me6(g,{...P,lf:true},t,{mouth,sad:t>8.15&&t<10.4||t>18.1,dim:cl(dm),ey:.02+.02*A.al})};
    const friend=g=>{const w=B.warm;gl(g,Q.neck[0],Q.neck[1]+.1,.8+.5*w,[255,226,130],.16+.34*w);me6(g,{...Q,lf:true},t,{pal:YEL,noheart:1,sad:B.up<.6,tears:B.ct,mouth:lerp(-.9,1,sm((t-13.5)/.6)),ey:.02+.02*(1-B.up)});if(B.ct>0)for(let i=0;i<4;i++){const u=(t*.7+i/4)%1,k=i%2?1:-1;tear(g,Q.head[0]-.03+k*.06,Q.head[1]+.14+.5*u*u,B.ct*(1-u)*.9,.8)}};
    at6(o,v,0,0,g=>{if(!walking)seat9(g);if(!walking)hero(g);else seat9(g);friend(g);if(walking)hero(g);
      // the hand that rests on the friend's shoulder, and the raised left arm stay in front
      if(A.ar>.5)disc(g,'#ffffff',...P.ra[1],11*HK*sm((A.ar-.5)*4));
      const cupx=t<7.45?P.la[1]:t<16.1?[XB,-.76]:[lerp(XB,Q.ra[1][0],sm((t-16.1)/.5)),lerp(-.76,Q.ra[1][1]-.02,sm((t-16.1)/.5))],cc=t<7.45?cupx:lp(P.la[1],cupx,t<16?sm((t-7.45)/.35):1);const ce=t<7.45?cupx:(t<7.85?cc:cupx);cup9(g,ce[0]+.02,ce[1]-.03,t);
      if(t>7.45){for(const s of[Q.la,Q.ra])if(t<16.1)disc(g,YEL[1],...s[1],11*HK)}
      if(A.of>.02||t<7.8)disc(g,'#ffffff',...P.la[1],11*HK);
      if(ba>0)thought9(g,bx,by,.25,'both',t,cl((t-8.0)/.45),tail);popFx(g,bx,by,t,10.32);
      for(const h of hb9){const u=(t-h.t0)/h.d;if(u<=0||u>=1)continue;const x=lerp(P.neck[0]+.05,XB-.13,sine(u)),y=lerp(-.97,-1.0+.1*(h.i%3-1),u)-((h.i%4)*.1-.14)*Math.sin(Math.PI*u)+.035*Math.sin(t*3+h.i),a=sm(u*6)*sm((1-u)*6),s=h.s*(1+.12*Math.sin(t*6+h.i));gl(g,x,y,s*3.2,[255,130,180],.5*a);disc(g,`rgba(255,190,215,${.3*a})`,x,y,s*1.5);g.save();g.globalAlpha=a;g.translate(x,y);g.fillStyle='#ff8fb9';HEART(g,s);disc(g,'rgba(255,255,255,.7)',-s*.4,-s*.35,s*.2,s*.13,-.6);g.restore()}
      if(t>17.8)swarm9(g,t,P,true)})}
  if(t>=3.0)symbol9(o,t);else symbol9(o,t);
  if(t>=3.2){const k=sm((t-3.2)/.8);const q1=o.createLinearGradient(0,0,0,790);q1.addColorStop(0,`rgba(7,11,36,${.5*k})`);q1.addColorStop(.78,`rgba(7,11,36,${.62*k})`);q1.addColorStop(1,'rgba(7,11,36,0)');o.fillStyle=q1;o.fillRect(0,0,W,790);vig(o,.5)}
  return O}
const [,,m,x,y]=process.argv,fs=require('fs');
(async()=>{await pictures();faces();sprites();
if(m==='still'){for(const v of x.split(','))fs.writeFileSync(y+v+'.png',frame9(+v).toBuffer('image/png'))}
else if(m==='range'){for(let i=+x;i<+y;i++){frame9(i/FPS);const d=o.getImageData(0,0,W,H).data;let k=0;while(k<d.length)k+=fs.writeSync(1,d,k)}}})();
