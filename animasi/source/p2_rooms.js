// ===================== SCENE 2, part 2: the parents' room and the 3 AM bedroom =====================
const at=(g,C,X,Y,Z,fn)=>{const p=pr(C,X,Y,Z);if(p.D<.4)return;g.save();g.translate(p.x,p.y);g.scale(p.s,p.s);g.lineCap=g.lineJoin='round';fn(g,p);g.restore()};
const st=(g,w,c,pts)=>{g.strokeStyle=c;g.lineWidth=w;g.beginPath();pts.forEach((q,i)=>g[i?'lineTo':'moveTo'](q[0],q[1]));g.stroke()};
const rrct=(g,c,x,y,w,h,r)=>{g.fillStyle=c;g.beginPath();g.roundRect(x,y,w,h,r);g.fill()};
const disc=(g,c,x,y,rx,ry=rx,a=0)=>{g.fillStyle=c;g.beginPath();g.ellipse(x,y,rx,ry,a,0,TAU);g.fill()};
const lids=(g,c,x,y,d,r,w)=>{g.strokeStyle=c;g.lineWidth=w;for(const k of[-d,d]){g.beginPath();g.arc(x+k,y,r,.45,2.7);g.stroke()}};
const floorY=(g,C,x0,x1,y,z0,z1,f)=>poly(g,C,[[x0,y,z0],[x1,y,z0],[x1,y,z1],[x0,y,z1]],f);
function adult(g,m,t){ // m: mother; feet at 0,0
  const sw=Math.sin(t*1.5)*.012,d=m?1:-1,sk=m?'#f0b48c':'#d99a74',c1=m?'#c9675f':'#8a5a5e',c2=m?'#a24c54':'#6c4450',hr=m?'#8c4a46':'#7d4b42',sh=m?-1.27:-1.36,hy=m?-1.47:-1.57,lg=m?'#8d4450':'#4d3348';
  st(g,.1,lg,[[-.07,-.75],[-.08,-.03]]);st(g,.1,lg,[[.07,-.75],[.08,-.03]]);st(g,.08,'#3c2438',[[-.08,-.03],[-.08+d*.07,-.03]]);st(g,.08,'#3c2438',[[.08,-.03],[.08+d*.07,-.03]]);
  const G=g.createLinearGradient(0,sh,0,-.4);G.addColorStop(0,c1);G.addColorStop(1,c2);g.fillStyle=G;g.beginPath();g.moveTo(-.1+sw,sh-.05);g.quadraticCurveTo(-.19+sw,sh,-.19+sw,sh+.15);g.lineTo(m?-.25:-.18,m?-.42:-.66);g.quadraticCurveTo(0,m?-.37:-.62,m?.25:.18,m?-.42:-.66);g.lineTo(.19+sw,sh+.15);g.quadraticCurveTo(.19+sw,sh,.1+sw,sh-.05);g.fill();
  const hx=d*.06+sw*1.5;if(m){disc(g,hr,hx-.11,hy-.1,.085);disc(g,hr,hx-.02,hy-.015,.165)}
  st(g,.09,sk,[[sw,sh+.02],[hx,hy+.1]]);disc(g,sk,hx,hy,.15);g.fillStyle=hr;g.beginPath();if(m){g.arc(hx-.01,hy-.03,.157,Math.PI*.82,TAU*.985);g.quadraticCurveTo(hx+.02,hy-.04,hx-.14,hy+.08)}else{g.arc(hx,hy-.03,.155,Math.PI*.98,TAU*1.02);g.quadraticCurveTo(hx+.04,hy-.09,hx-.155,hy+.0)}g.fill();
  lids(g,'#6b3640',hx+d*.035,hy+.035,.048,.026,.013);g.strokeStyle='#8a3f4c';g.lineWidth=.013;g.beginPath();g.arc(hx+d*.035,hy+.062,.034,.5,2.64);g.stroke();disc(g,'rgba(240,120,120,.3)',hx+d*.035-.085,hy+.07,.024);disc(g,'rgba(240,120,120,.3)',hx+d*.035+.085,hy+.07,.024)}
function family(g,C,t){const x=XW,z=ZW+3.4,bob=.012*Math.sin(t*1.5);at(g,C,x,Y0,z,g=>{
    disc(g,'rgba(40,14,28,.35)',0,0,.62,.07);g.save();g.translate(.27,0);adult(g,0,t);g.restore();g.save();g.translate(-.25,0);adult(g,1,t+.4);g.restore();
    st(g,.085,'#7c5058',[[.43,-1.27],[.47,-1.02],[.2,-.95+bob]]); // father's arm
    g.save();g.translate(0,-1.05+bob);g.rotate(-.12+.03*Math.sin(t*1.5)); // newborn main character
    const G=g.createLinearGradient(0,-.12,0,.12);G.addColorStop(0,'#fff');G.addColorStop(1,'#dfe3fb');g.fillStyle=G;g.beginPath();g.ellipse(.08,.015,.17,.075,.1,0,TAU);g.fill();const k=Math.sin(t*2.3)*.03;st(g,.035,'#fff',[[.2,.0],[.27,-.05+k]]);st(g,.035,'#f2f4ff',[[.19,.04],[.28,.02-k]]);st(g,.032,'#fff',[[.02,-.04],[.06,-.13-k*1.5]]);disc(g,'#fff',.06,-.135-k*1.5,.02);
    disc(g,'#fff',-.11,-.045,.1);lids(g,'#9d95dc',-.1,-.04,.036,.02,.011);g.fillStyle='#f4639b';g.save();g.translate(.06,.005);HEART(g,.045*(1+.08*Math.sin(t*3)));g.restore();g.restore();
    st(g,.085,'#d4756b',[[-.4,-1.17],[-.42,-.95],[.0,-.93+bob]]);disc(g,'#f0b48c',.02,-.93+bob,.045);disc(g,'#d99a74',.19,-.95+bob,.045)});
  const p=pr(C,x-.02,Y0+1.07,z);glow(g,p.x,p.y,p.s*.5,[255,236,228],.16);glow(g,p.x+.06*p.s,p.y,p.s*.26,ROSE,.16)}
function curtain(g,C,X0,X1,YA,YB,Z,t,col,amp){const n=7,L=[];for(let i=0;i<=n;i++){const u=i/n;L.push([lerp(X0,X1,u),Math.sin(t*1.7+u*4+X0)*amp*(.4+u)])}
  for(let i=0;i<n;i++){const a=L[i],b=L[i+1];poly(g,C,[[a[0],YB,Z],[b[0]+.004*Math.sign(X1-X0),YB,Z],[b[0]+b[1]+.004*Math.sign(X1-X0),YA+.02*Math.sin(t*2+i),Z-.02],[a[0]+a[1],YA+.02*Math.sin(t*2+i-1),Z-.02]],rgb(mixc(col,[40,16,36],i%2?.32:.1)))}}
function room(g,C,t){const x=XW,y=Y0,zb=ZB,hw=1.62;
  const ty=pr(C,x,y+2.8,zb).y,by=pr(C,x,y,zb).y,G=g.createLinearGradient(0,ty,0,by);G.addColorStop(0,'#2b1830');G.addColorStop(.42,'#4d2a3c');G.addColorStop(.62,'#8a4c48');G.addColorStop(1,'#a05a4c');
  g.fillStyle='#24142a';g.fillRect(0,0,W,H);floorY(g,C,x-hw,x+hw,y+2.8,ZW,zb,'#24142b');
  wall(g,C,x-hw,x+hw,y,y+2.8,zb,G);const SW=g.createLinearGradient(0,ty-80,0,by+160);SW.addColorStop(0,'#281630');SW.addColorStop(.5,'#4b2938');SW.addColorStop(1,'#7a4240');for(const s of[-1,1])poly(g,C,[[x+s*hw,y,ZW],[x+s*hw,y,zb],[x+s*hw,y+2.8,zb],[x+s*hw,y+2.8,ZW]],SW);
  for(let i=-7;i<=7;i++)wall(g,C,x+i*.22-.012,x+i*.22+.012,y+.1,y+1.5,zb,'rgba(255,190,140,.07)');wall(g,C,x-hw,x+hw,y,y+.1,zb,'#5d3038');
  floorY(g,C,x-hw,x+hw,y,ZW-.4,zb,'#6a3a38');for(let z=ZW;z<zb;z+=.42)floorY(g,C,x-hw,x+hw,y+.001,z,z+.02,'rgba(50,20,30,.4)');
  at(g,C,x,y,ZW+3.2,(g,p)=>{const k=Math.max(.16,(C.y-y)/p.D);disc(g,'#a5505a',0,0,1.25,1.25*k);disc(g,'#bd6a64',0,0,1.08,1.08*k);disc(g,'#a5505a',0,0,.94,.94*k)});
  // night window with moving curtains
  wall(g,C,x-1.42,x-.5,y+.92,y+1.86,zb-.01,'#4a2836');wall(g,C,x-1.37,x-.55,y+.97,y+1.81,zb-.015,'#1a2659');for(let i=0;i<6;i++)wall(g,C,x-1.34+i*.13,x-1.23+i*.13,y+.97,y+1.15+((i*31)%9)/30,zb-.02,'#121b45');for(let i=0;i<8;i++){const X=x-1.33+((i*37)%70)/90,v=((i*23)%30)/100;wall(g,C,X,X+.018,y+1.02+v,y+1.045+v,zb-.022,i%3?'#aac4ff':'#ff9cc2')}
  wall(g,C,x-.975,x-.945,y+.97,y+1.81,zb-.025,'#4a2836');curtain(g,C,x-1.5,x-1.16,y+.72,y+1.94,zb-.05,t,[196,104,104],.07);curtain(g,C,x-.42,x-.74,y+.72,y+1.94,zb-.05,t+1,[196,104,104],.07);wall(g,C,x-1.54,x-.38,y+1.92,y+1.955,zb-.06,'#c98a66');
  // photos and clock
  for(const[a,b,w,h,k]of[[.52,1.62,.26,.32,0],[.86,1.5,.22,.22,1],[.56,1.24,.2,.24,2],[.86,1.19,.3,.22,3],[1.22,1.3,.2,.26,0]])at(g,C,x+a,y+b,zb-.02,g=>{g.rotate(.03*Math.sin(a*30));rrct(g,'#d69a6a',-w/2-.025,-h/2-.025,w+.05,h+.05,.015);rrct(g,k%2?'#51304a':'#5d3a4e',-w/2,-h/2,w,h,.008);const f=(X,s,c)=>{disc(g,c,X,h/2-.15*s-.03,.042*s);g.beginPath();g.ellipse(X,h/2,.065*s,.1*s,0,Math.PI,TAU);g.fill()};if(k===3){f(-.07,1,'#d8846c');f(.07,1.05,'#b8705e')}else if(k===2)f(0,1.2,'#e9b08a');else if(k===1){g.fillStyle='#f08a9c';HEART(g,.055)}else{f(-.045,1,'#d8846c');f(.05,1.1,'#e9b08a')}});
  at(g,C,x+1.2,y+1.72,zb-.02,g=>{disc(g,'#d69a6a',0,0,.165);disc(g,'#f6dcc0',0,0,.14);for(let i=0;i<12;i++)disc(g,'#8a4c48',.115*Math.sin(i*TAU/12),.115*Math.cos(i*TAU/12),.007);const k=Math.floor(t*2)/2+sm((t*2%1)*5)/2;st(g,.018,'#5d3038',[[0,0],[.05,-.045]]);st(g,.013,'#5d3038',[[0,0],[-.03,-.1]]);st(g,.007,'#e0566a',[[0,0],[.105*Math.sin(k*TAU/12),-.105*Math.cos(k*TAU/12)]]);st(g,.012,'#d69a6a',[[0,.16],[.07*Math.sin(t*4),.36]]);disc(g,'#f0bd80',.07*Math.sin(t*4),.37,.035)});
  // side table + lamp
  at(g,C,x+1.2,y,ZW+4.1,g=>{rrct(g,'#5a2f38',-.24,-.55,.48,.05,.02);st(g,.035,'#5a2f38',[[-.18,-.52],[-.2,0]]);st(g,.035,'#5a2f38',[[.18,-.52],[.2,0]]);st(g,.035,'#d69a6a',[[0,-.56],[0,-.8]]);disc(g,'#d69a6a',0,-.57,.08,.02);g.fillStyle='#ffd9a0';g.beginPath();g.moveTo(-.1,-1.02);g.lineTo(.1,-1.02);g.lineTo(.18,-.76);g.lineTo(-.18,-.76);g.fill()});
  {const p=pr(C,x+1.2,y+.9,ZW+4.1);glow(g,p.x,p.y,p.s*1.25,[255,170,90],.5);glow(g,p.x,p.y,p.s*.35,[255,220,160],.45)}
  // sofa, crib, mobile
  at(g,C,x+.15,y,ZW+4,g=>{rrct(g,'#7d3f50',-.85,-.82,1.6,.7,.14);rrct(g,'#96505c',-.95,-.5,1.8,.42,.12);rrct(g,'#e0937c',.38,-.72,.26,.26,.06)});
  at(g,C,x-1.02,y,ZW+3.95,g=>{rrct(g,'#e9c3a2',-.4,-.5,.8,.2,.05);rrct(g,'#f4ded0',-.36,-.56,.3,.12,.06);for(let i=0;i<=8;i++)st(g,.022,'#b97858',[[-.4+i*.1,-.74],[-.4+i*.1,-.16]]);st(g,.045,'#c98a66',[[-.43,-.75],[.43,-.75]]);st(g,.045,'#c98a66',[[-.43,-.16],[.43,-.16]]);for(const k of[-.42,.42])st(g,.045,'#c98a66',[[k,-.8],[k,0]])});
  at(g,C,x-.98,y+1.62,ZW+3.7,g=>{const a=.1*Math.sin(t*1.4);g.rotate(a*.4);st(g,.01,'#b98070',[[0,-1.2],[0,0]]);st(g,.024,'#e2b088',[[-.3,.02],[0,-.03],[.3,.02]]);[[-.3,.24],[-.1,.34],[.11,.27],[.3,.36]].forEach(([X,L],i)=>{g.save();g.translate(X*Math.cos(t*.7)*.25+X*.75,0);g.rotate(.22*Math.sin(t*1.9+i*1.4));st(g,.008,'#d9a58c',[[0,0],[0,L]]);g.translate(0,L+.04);if(i===0){g.fillStyle='#ffd9a0';g.beginPath();for(let k=0;k<10;k++){const q=k*TAU/10-Math.PI/2,r=k%2?.03:.07;g.lineTo(r*Math.cos(q),r*Math.sin(q))}g.fill()}else if(i===1){disc(g,'#f7e2d0',-.04,.01,.04);disc(g,'#f7e2d0',.04,.01,.04);disc(g,'#f7e2d0',0,-.02,.05)}else if(i===2){g.fillStyle='#f08a9c';HEART(g,.055)}else{g.fillStyle='#ffe6b8';g.beginPath();g.arc(0,0,.065,.5,4.6);g.quadraticCurveTo(-.01,.0,.057,.03);g.fill()}g.restore()})});
  family(g,C,t);
  // toys, cat, tea
  at(g,C,x+.32,y,ZW+2.9,g=>{rrct(g,'#d8846c',-.02,-.13,.13,.13,.02);rrct(g,'#e9b98a',.12,-.12,.12,.12,.02);rrct(g,'#a45a76',.05,-.25,.12,.12,.02)});
  at(g,C,x-.5,y,ZW+2.55,g=>{const b=1+.035*Math.sin(t*2.1);disc(g,'rgba(40,14,28,.35)',0,.01,.4,.06);disc(g,'#c9675f',0,-.04,.37,.085);g.fillStyle='#f0b27c';g.beginPath();g.ellipse(.02,-.13,.25,.125*b,0,0,TAU);g.fill();for(const k of[-.02,.07,.15]){g.strokeStyle='#cf8558';g.lineWidth=.024;g.beginPath();g.moveTo(k,-.13-.1*b);g.quadraticCurveTo(k+.03,-.18,k+.02,-.13);g.stroke()}
    g.strokeStyle='#e09c66';g.lineWidth=.055;g.beginPath();g.moveTo(.24,-.09);g.quadraticCurveTo(.2,.0,-.02,-.035+.008*Math.sin(t*1.3));g.stroke();disc(g,'#f0b27c',-.19,-.11,.1,.085);g.fillStyle='#f0b27c';for(const k of[-.25,-.14]){g.beginPath();g.moveTo(k-.04,-.16);g.lineTo(k+.005,-.25);g.lineTo(k+.045,-.16);g.fill()}lids(g,'#7a4240',-.195,-.115,.036,.018,.01);disc(g,'#e0566a',-.195,-.088,.01)});
  at(g,C,x+.56,y,ZW+2.35,g=>{disc(g,'rgba(40,14,28,.3)',0,0,.36,.06);st(g,.04,'#5a2f38',[[-.2,-.36],[-.23,0]]);st(g,.04,'#5a2f38',[[.2,-.36],[.23,0]]);disc(g,'#8c4c48',0,-.37,.36,.085);disc(g,'#a8625a',0,-.385,.36,.08);
    for(const[X,Y,c]of[[-.13,-.4,'#f6dcc0'],[.12,-.37,'#f2a6a0']]){disc(g,'rgba(60,20,30,.3)',X,Y+.01,.085,.022);g.fillStyle=c;g.beginPath();g.moveTo(X-.06,Y-.1);g.lineTo(X+.06,Y-.1);g.quadraticCurveTo(X+.055,Y,X,Y);g.quadraticCurveTo(X-.055,Y,X-.06,Y-.1);g.fill();g.strokeStyle=c;g.lineWidth=.016;g.beginPath();g.arc(X+.07,Y-.06,.025,-1.4,1.6);g.stroke();disc(g,'#8f4a3c',X,Y-.1,.055,.014);
      for(const k of[-.02,.02]){g.lineWidth=.016;g.beginPath();for(let i=0;i<=12;i++){const u=i/12;g.lineTo(X+k+.028*Math.sin(u*6-t*3+k*80+X*9)*u,Y-.13-u*.3)}const q=g.createLinearGradient(0,Y-.1,0,Y-.44);q.addColorStop(0,'rgba(255,240,225,0)');q.addColorStop(.35,'rgba(255,240,225,.5)');q.addColorStop(1,'rgba(255,240,225,0)');g.strokeStyle=q;g.stroke()}}});
  for(let i=0;i<16;i++){const p=pr(C,x-1.1+((i*47)%100)/45,y+.2+((i*.31+t*.06)%1)*1.6,ZW+1.6+((i*29)%100)/45);if(p.D>.5)glow(g,p.x+8*Math.sin(t+i),p.y,9,[255,214,160],.4*(1-zone(p.y))*Math.sin(Math.PI*((i*.31+t*.06)%1)))}
  const p=pr(C,x,y+.9,ZW+3);glow(g,p.x,p.y,p.s*1.7,[255,150,80],.12)}

// ---------- 3 AM bedroom ----------
const K3=[{x:-.34,y:1.3,z:-3.45,hy:850,f:1500,o:430},{x:.3,y:1.24,z:-3.1,hy:850,f:1500,o:655}];
const cam3=t=>{const u=sine((t-8.0)/5.2),C={};for(const k in K3[0])C[k]=lerp(K3[0][k],K3[1][k],u);fin(C);C.calm=1;return C};
const sR=(i,k)=>{const x=Math.sin(i*127.1+k*311.7)*43758.5453;return x-Math.floor(x)};
const papers=Array.from({length:34},(_,i)=>({x:-1.5+3*sR(i,1),z:-1.7+2.6*sR(i,2),a:sR(i,3)*TAU,s:.8+.4*sR(i,4),i})).filter(p=>Math.abs(p.x+.05)>.42||p.z<-.45).sort((a,b)=>b.z-a.z);
const glass3=Array.from({length:46},(_,i)=>({x:sR(i,5),y:sR(i,6),v:.12+.5*sR(i,7),l:.05+.16*sR(i,8)}));
const floatP=Array.from({length:9},(_,i)=>({x:(i%2?1:-1)*(.5+.8*sR(i,9)),y:1.5*sR(i,10),z:-1.3+2.2*sR(i,11),i}));
function city3(g,C,t){const q=g.createLinearGradient(0,500,0,1000);q.addColorStop(0,'#0c1436');q.addColorStop(1,'#1d2c68');g.fillStyle=q;g.fillRect(0,0,W,H);
  for(const[z,col,n,w]of[[46,'#192861',16,3.2],[32,'#142155',14,2.6],[22,'#0f1a47',9,2.5]])for(let i=0;i<n;i++){const x=-z*.5+i*w,h=-1+sR(i,z)*z*.11+(z===22?.3:1.2);if(z===22&&Math.abs(x+w/2+4.2)<1.5)continue;wall(g,C,x,x+w*.94,-14,h,z,col);for(let k=0;k<5;k++){if(sR(i*9+k,z)<.5)continue;const X=x+.25+sR(i+k,z+2)*(w-.9),Y=h-.7-sR(i,k+z)*3.2;wall(g,C,X,X+.36,Y,Y+.46,z-.01,sR(k,i)<.2?'rgba(255,150,190,.3)':'rgba(170,196,255,.26)')}}
  // the parents' building; its one warm window goes dark
  const z=21,x=-5.35;wall(g,C,x,x+2.5,-14,3.5,z,'#1b2963');wall(g,C,x,x+2.5,3.4,3.5,z-.01,'#2c3d80');for(let r=0;r<4;r++)for(let c=0;c<3;c++){if(r===1&&c===1)continue;wall(g,C,x+.2+c*.78,x+.74+c*.78,2.55-r*1.05,3.2-r*1.05,z-.02,'#0d163e')}
  const on=1-sm((t-11.35)/.28),X0=x+.93,Y=1.42;wall(g,C,X0-.04,X0+.68,Y-.04,Y+.8,z-.03,'#2c3d80');wall(g,C,X0,X0+.64,Y,Y+.76,z-.04,rgb(mixc([16,24,64],[255,186,104],on)));if(on>0){wall(g,C,X0,X0+.13,Y,Y+.76,z-.05,rgb([206,116,104],on));wall(g,C,X0+.51,X0+.64,Y,Y+.76,z-.05,rgb([206,116,104],on))}wall(g,C,X0+.3,X0+.34,Y,Y+.76,z-.06,'#2c3d80');
  const p=pr(C,X0+.32,Y+.38,z);glow(g,p.x,p.y,p.s*2.1,[255,165,85],.6*on);glow(g,p.x,p.y,p.s*.9,[255,200,130],.4*on)}
function sit(g,C,t){at(g,C,-.02,0,0,g=>{g.scale(-HK,HK);const br=Math.sin(t*1.5)*2.2; // the "hugging knees" pose, facing the window
    g.fillStyle='rgba(4,6,22,.5)';g.beginPath();g.ellipse(45,2,130,13,0,0,TAU);g.fill();const G=g.createLinearGradient(0,-340,0,10);G.addColorStop(0,'#fff');G.addColorStop(.65,'#eff2ff');G.addColorStop(1,'#c6d0f8');
    const ln=(w,q,c=G)=>{g.strokeStyle=c;g.lineWidth=w;g.beginPath();q.forEach((a,i)=>g[i?'lineTo':'moveTo'](...a));g.stroke()},nx=8,ny=-196+br;
    ln(15,[[-18,-18],[96,-142],[120,-8],[140,-7]],'#b9c3ee');
    g.strokeStyle=G;g.lineWidth=34;g.beginPath();g.moveTo(-20,-22);g.quadraticCurveTo(-38,-110,nx-4,ny+20);g.stroke();ln(24,[[nx,ny+14],[34,-246+br]]);
    ln(16,[[-16,-16],[84,-150],[104,-8],[126,-7]]);
    g.lineWidth=14;g.beginPath();g.moveTo(nx-6,ny+26);g.quadraticCurveTo(26,-96,88,-92);g.lineTo(112,-96);g.stroke();g.fillStyle=G;g.beginPath();g.arc(112,-96,11,0,TAU);g.fill();
    g.save();g.translate(-6,-140+br*.7);g.rotate(.2);g.fillStyle='#f4639b';HEART(g,24*(1+.04*Math.sin(t*2.2)));g.restore();
    const hx=56,hy=-270+br,F=g.createRadialGradient(hx+10,hy-20,6,hx,hy,66);F.addColorStop(0,'#fff');F.addColorStop(.75,'#f8f9ff');F.addColorStop(1,'#dde3ff');g.fillStyle=F;g.beginPath();g.arc(hx,hy,62,0,TAU);g.fill();g.strokeStyle='#9d95dc';g.lineWidth=4.6;for(const k of [2,42]){g.beginPath();g.arc(hx+k,hy+16,11.5,Math.PI*.15,Math.PI*.85);g.stroke()}})}
function fp3(g,C,f,t){const y=((f.y-.07*t)%1.55+1.55)%1.55,a={...pages[f.i+70],sz:.62},v={x:f.x+.08*Math.sin(t*.8+f.i),y,z:f.z,al:.85*cl(y/.15)*cl((1.55-y)/.3)},p=pr(C,v.x,v.y,v.z);if(p.D>1.1)page(g,{...C,free:1},a,t,v,1)}
function bedroom(g,C,t){const zb=1.5,hw=1.75;g.fillStyle='#0a1030';g.fillRect(0,0,W,H);
  const wx0=-1.32,wx1=-.22,wy0=.92,wy1=2.2,q=[[wx0,wy0],[wx1,wy0],[wx1,wy1],[wx0,wy1]].map(([x,y])=>pr(C,x,y,zb));
  const ty=pr(C,0,2.7,zb).y,by=pr(C,0,0,zb).y,G=g.createLinearGradient(0,ty,0,by);G.addColorStop(0,'#0b1231');G.addColorStop(1,'#1a2658');wall(g,C,-hw,hw,0,2.7,zb,G);
  for(const s of[-1,1])poly(g,C,[[s*hw,0,-3],[s*hw,0,zb],[s*hw,2.7,zb],[s*hw,2.7,-3]],'#111a42');floorY(g,C,-hw,hw,2.7,-3,zb,'#090f2a');
  floor(g,C,-hw,hw,-3.2,zb,'#131c48');for(let x=-1.7;x<1.7;x+=.3)floor(g,C,x,x+.012,-3.2,zb,'rgba(80,100,170,.22)');wall(g,C,-hw,hw,0,.09,zb-.01,'#24326c');
  g.save();g.beginPath();q.forEach((a,i)=>g[i?'lineTo':'moveTo'](a.x,a.y));g.closePath();g.clip();city3(g,C,t);
  const ww=q[1].x-q[0].x,wh=q[0].y-q[3].y;g.lineCap='round';for(const d of glass3){const y=((d.y+d.v*t)%1.2)-.1,x=d.x+.012*Math.sin(y*22+d.x*40),X=q[3].x+x*ww,Y=q[3].y+y*wh;g.strokeStyle='rgba(190,210,255,.3)';g.lineWidth=2.4;g.beginPath();g.moveTo(X,Y-d.l*wh);g.quadraticCurveTo(X+3,Y-d.l*wh*.5,X,Y);g.stroke();disc(g,'rgba(214,226,255,.6)',X,Y,3.2,4.4)}
  g.strokeStyle='rgba(176,200,255,.3)';g.lineWidth=1.8;g.beginPath();for(let i=0;i<50;i++){const X=q[3].x+sR(i,20)*ww*1.1,Y=q[3].y+((sR(i,21)+t*(2.1+sR(i,22)))%1.15-.1)*wh;g.moveTo(X,Y);g.lineTo(X-4,Y+36)}g.stroke();g.restore();
  const F='#31427f',wm=(wx0+wx1)/2+.12;wall(g,C,wx0-.06,wx0,wy0-.05,wy1+.06,zb-.02,F);wall(g,C,wx1,wx1+.06,wy0-.05,wy1+.06,zb-.02,F);wall(g,C,wx0-.06,wx1+.06,wy1,wy1+.06,zb-.02,F);wall(g,C,wm-.018,wm+.018,wy0,wy1,zb-.02,F);wall(g,C,wx0-.12,wx1+.12,wy0-.08,wy0,zb-.08,'#42559c');
  curtain(g,C,wx0-.2,wx0+.06,wy0-.35,wy1+.12,zb-.1,t*.7,[52,68,132],.03);curtain(g,C,wx1+.2,wx1-.02,wy0-.35,wy1+.12,zb-.1,t*.7+1,[52,68,132],.03);
  // clock spinning to 3:00, crooked notes
  at(g,C,.98,1.56,zb-.02,g=>{const u=1-Math.pow(1-cl((t-8.7)/2.4),3),h=lerp(8.2,15,u);disc(g,'rgba(5,8,26,.5)',.015,.02,.235);disc(g,'#5269b6',0,0,.225);disc(g,'#1a265c',0,0,.195);for(let i=0;i<12;i++)disc(g,i%3?'#7f95dc':'#e6ecff',.16*Math.sin(i*TAU/12),-.16*Math.cos(i*TAU/12),i%3?.009:.015);const a=h/12*TAU,m=(h%1)*TAU;st(g,.026,'#f0f3ff',[[0,0],[.095*Math.sin(a),-.095*Math.cos(a)]]);st(g,.017,'#f0f3ff',[[0,0],[.145*Math.sin(m),-.145*Math.cos(m)]]);const s=Math.floor(t)+sm((t%1)*7);st(g,.008,'#ff8fb1',[[0,0],[.15*Math.sin(s*TAU/60),-.15*Math.cos(s*TAU/60)]]);disc(g,'#ff8fb1',0,0,.016)});
  for(const[x,y,a,c]of[[.18,1.32,.09,'#3a4c92'],[.42,1.42,-.07,'#4a4a8c'],[.28,1.0,-.12,'#32458a'],[.56,1.1,.1,'#3a4c92']])at(g,C,x,y,zb-.02,g=>{g.rotate(a+.015*Math.sin(t*1.3+x*9));rrct(g,c,-.1,-.13,.2,.26,.01);for(let i=0;i<4;i++)st(g,.008,'rgba(190,205,255,.3)',[[-.07,-.07+i*.05],[.06-(i%2)*.04,-.07+i*.05]])});
  // bed, duvet, laptop
  at(g,C,1.05,0,1.2,g=>rrct(g,'#26346f',-.72,-.98,1.5,.8,.1));poly(g,C,[[.36,.44,.25],[1.9,.44,.25],[1.9,.44,1.3],[.36,.44,1.3]],'#4a60ae');wall(g,C,.36,1.9,.08,.44,.25,'#33458a');
  at(g,C,.98,.44,1.02,g=>{rrct(g,'#7f93d6',-.3,-.2,.56,.22,.1);rrct(g,'#667bc4',.16,-.17,.5,.2,.09)});
  at(g,C,1.1,.44,.22,g=>{g.fillStyle='#5a70c0';g.beginPath();g.moveTo(-.74,.0);g.quadraticCurveTo(-.5,-.13,-.2,-.06);g.quadraticCurveTo(.1,-.2,.8,-.1);g.lineTo(.8,.3);g.quadraticCurveTo(.4,.22,.2,.3);g.quadraticCurveTo(-.1,.2,-.3,.28);g.quadraticCurveTo(-.6,.16,-.74,.0);g.fill();g.strokeStyle='rgba(30,42,100,.45)';g.lineWidth=.014;for(const k of[-.35,.05,.4]){g.beginPath();g.moveTo(k,-.04);g.quadraticCurveTo(k-.06,.1,k+.03,.22);g.stroke()}});
  const fl=.85+.07*Math.sin(t*5)+.05*Math.sin(t*13);at(g,C,.86,.56,.3,g=>{g.transform(1,-.06,0,1,0,0);rrct(g,'#24326c',-.27,-.4,.54,.36,.025);rrct(g,`rgba(196,216,255,${fl})`,-.245,-.375,.49,.31,.012);rrct(g,'#6f87d4',-.21,-.34,.14,.24,.01);for(let i=0;i<5;i++)rrct(g,i===Math.floor(t*1.2)%5?'#ff9cc2':'#8fa5e6',-.04,-.335+i*.05,.24-(i*37%9)/90,.024,.008);g.fillStyle='#3a4d95';g.beginPath();g.moveTo(-.27,-.04);g.lineTo(.27,-.04);g.lineTo(.33,.05);g.lineTo(-.33,.05);g.fill()});
  {const p=pr(C,.86,.75,.3);glow(g,p.x,p.y,p.s*1.15,[140,175,255],.42*fl);glow(g,p.x,p.y,p.s*.45,[190,212,255],.15*fl)}
  // chair with clothes, books
  at(g,C,-1.18,0,.75,g=>{st(g,.045,'#33458a',[[-.2,-.48],[-.24,0]]);st(g,.045,'#33458a',[[.2,-.48],[.24,0]]);rrct(g,'#3d5198',-.26,-.52,.52,.07,.03);rrct(g,'#33458a',-.24,-1.02,.48,.32,.06);g.fillStyle='#7a5590';g.beginPath();g.moveTo(-.3,-.98);g.quadraticCurveTo(0,-1.14,.2,-1.02);g.lineTo(.26,-.6);g.quadraticCurveTo(.1,-.5,.02,-.64);g.quadraticCurveTo(-.16,-.46,-.32,-.56);g.fill();g.fillStyle='#5a70b8';g.beginPath();g.moveTo(-.22,-.6);g.quadraticCurveTo(.05,-.74,.3,-.56);g.lineTo(.34,-.2);g.quadraticCurveTo(.2,-.28,.12,-.44);g.lineTo(-.2,-.48);g.fill()});
  at(g,C,-.86,0,.1,g=>{[['#5269b6',.4,0],['#a05a8c',.36,.03],['#3f549e',.42,-.02],['#7f93d6',.32,.02]].forEach(([c,w,d],i)=>{rrct(g,c,-w/2+d,-.07*(i+1),w,.062,.012);rrct(g,'rgba(240,244,255,.35)',w/2+d-.05,-.07*(i+1)+.012,.04,.038,.005)});rrct(g,'#c9d4ff',-.06,-.38,.11,.1,.02);g.strokeStyle='#c9d4ff';g.lineWidth=.018;g.beginPath();g.arc(.06,-.33,.03,-1.4,1.5);g.stroke()});
  // papers on the floor
  for(const p of papers){const w=.11*p.s,h=.15*p.s,lift=.025+.03*Math.max(0,Math.sin(t*1.6+p.i*2)),ca=Math.cos(p.a),sa=Math.sin(p.a),pt=(u,v,y)=>[p.x+u*ca-v*sa,y,p.z+u*sa+v*ca];if(p.i%6===0){at(g,C,p.x,.05,p.z,g=>{g.fillStyle='#8fa0d8';g.beginPath();for(let k=0;k<9;k++){const a=k*TAU/9,r=.055+.02*sR(p.i,k);g.lineTo(r*Math.cos(a),r*Math.sin(a))}g.fill();st(g,.007,'#5f74bc',[[-.03,-.01],[.01,.015],[.035,-.02]])});continue}
    poly(g,C,[pt(-w,-h,.003),pt(w,-h,.003),pt(w,h,lift),pt(-w,h,.003)],p.i%4?'#94a5de':'#b4bfec');for(let k=0;k<4;k++){const v=-h*.6+k*h*.4,e=w*(k===3?.1:.7);poly(g,C,[pt(-w*.7,v,.012),pt(e,v,.012),pt(e,v+.008,.012),pt(-w*.7,v+.008,.012)],'rgba(70,84,150,.55)')}}
  const hp=pr(C,0,.5,0),fp=pr(C,0,0,0);glow(g,fp.x,fp.y,fp.s*.95,[180,196,255],.3,fp.s*.3);glow(g,hp.x,hp.y,hp.s*.95,[150,166,245],.26);glow(g,hp.x,hp.y,hp.s*.62,ROSE,.34);
  for(const f of floatP)if(f.z>0)fp3(g,C,f,t);
  sit(g,C,t);{const p=pr(C,.02,.44,0);glow(g,p.x,p.y,p.s*.22,ROSE,.3)}
  // phone: lights up, two sent bubbles, typing dots that stop, goes dark again
  {const on=sm((t-9.7)/.2)*(1-sm((t-12.15)/.45)),x=.5,z=-.95,a=-.28,ca=Math.cos(a),sa=Math.sin(a),pt=(u,v)=>[x+u*ca-v*sa,.02,z+u*sa+v*ca],Q=(u0,u1,v0,v1,c)=>poly(g,C,[pt(u0,v0),pt(u1,v0),pt(u1,v1),pt(u0,v1)],c);Q(-.135,.135,-.25,.25,'#33458a');Q(-.118,.118,-.228,.228,rgb(mixc([10,15,42],[206,220,255],on)));
    if(on>0){Q(-.02,.1,.08,.15,rgb([240,98,154],on));Q(-.05,.1,-.02,.05,rgb([240,98,154],on));for(let k=0;k<3;k++)Q(-.1+k*.03,-.083+k*.03,-.12,-.1,rgb([120,138,200],on*(.35+.65*Math.max(0,Math.sin(t*5-k*.9)))*(1-sm((t-11.1)/.4))));const p=pr(C,x,.03,z);glow(g,p.x,p.y,p.s*.75,[170,196,255],.4*on,p.s*.45)}}
  for(const f of floatP)if(f.z<=0)fp3(g,C,f,t);
  capDark(g,[7,10,32],.5);vig(g,.7)}
