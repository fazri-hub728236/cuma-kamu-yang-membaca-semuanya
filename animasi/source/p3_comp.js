// ===================== SCENE 2, part 3: compositing, page-flip wipe, output =====================
const vig=(g,k)=>{const V=g.createRadialGradient(540,900,620,540,960,1250);V.addColorStop(0,'rgba(4,7,24,0)');V.addColorStop(1,`rgba(4,7,24,${k})`);g.fillStyle=V;g.fillRect(0,0,W,H)};
const capDark=(g,c,k)=>{const q=g.createLinearGradient(0,0,0,880);q.addColorStop(0,rgb(c,k*.7));q.addColorStop(.28,rgb(c,k));q.addColorStop(.74,rgb(c,k));q.addColorStop(1,rgb(c,0));g.fillStyle=q;g.fillRect(0,0,W,880)};
function leadDraw(g,C,t){const v=lead(t),fly=(1-v.land)*(1-v.e);const q=ori(5,t,Math.sin(t*2.6)*.45*fly-.25*v.land,Math.sin(t*3.4)*.95*fly,.3);picto(g,C,v,'baby',q[0],q[1],q[2],1,sm((t-.3)/.6))}
const R1=mk(),rg=R1.getContext('2d');
const dimA=(g,k,fn)=>{g.save();g.globalAlpha=k;fn();g.restore()};
function frameAB(t){const T=T0+t,C=cam2(t);
  if(C.z>=ZW-.02){clear(o);room(o,C,t);capDark(o,[30,14,32],.42);leadDraw(o,C,t);vig(o,.5);return}
  const op=sm(t/1.3),blur=lerp(9,1,op),dim=lerp(.56,.14,op),shut=lerp(1.7,1.1,op),n=10;C.look=9*Math.sin((t-.2)*1.7)*sm((t-.2)/.5);
  clear(a);city(a,C,T);
  dimA(a,lerp(1,.45,op),()=>{for(const c of cars)if(c.dir<0)car(a,C,c,T);for(const[x,z]of lamps)if(z>10)lamp(a,C,x,z)});
  crowdBlur(C,T,z=>z>6.3,shut,5);a.drawImage(B,0,0);for(const c of cars)if(c.dir>0)car(a,C,c,T);
  dimA(a,lerp(1,.45,op),()=>{for(const[x,z]of lamps)if(z>3&&z<10&&pr(C,x,0,z).D>1.2)lamp(a,C,x,z)});
  ripples(a,C,T);drops(a,T,0,1);const base=pr(C,0,0,0),hv=base.D>.9;
  if(hv){glow(a,base.x,base.y,base.s*2.2,[196,206,255],.4,base.s*2.2*Math.max(.14,C.s));glow(a,base.x,base.y,base.s*1.1,ROSE,.3,base.s*1.1*Math.max(.14,C.s))}
  crowdBlur(C,T,z=>z>0&&z<=6.3,shut,n);a.drawImage(B,0,0);
  clear(o);o.fillStyle='#070c24';o.fillRect(0,0,W,H);o.drawImage(A,-14,-25,W+28,H+50);blurTo(o,A,blur);
  o.fillStyle=`rgba(7,11,34,${dim})`;o.fillRect(0,0,W,H);capDark(o,[7,11,34],.62*sm(t/1.1));
  // the lit apartment window, seen through and then entered
  const wp=[[XW-WX,WY0],[XW+WX,WY0],[XW+WX,WY1],[XW-WX,WY1]].map(([x,y])=>pr(C,x,y,ZW)),lit=sm((t-2.9)/.8);
  if(lit>0&&wp[0].D>.05){const D=wp[0].D;if(D>1.5)glow(o,(wp[0].x+wp[1].x)/2,(wp[0].y+wp[2].y)/2,wp[0].s*2.3,[255,160,80],.34*lit*cl((D-1.5)/2));
    o.save();o.globalAlpha=lit;wall(o,C,XW-WX-.12,XW+WX+.12,WY0-.14,WY1+.12,ZW-.02,'#34406f');
    o.beginPath();wp.forEach((q,i)=>o[i?'lineTo':'moveTo'](q.x,q.y));o.closePath();o.clip();clear(rg);room(rg,C,t);capDark(rg,[30,14,32],.42*sm((t-4.4)/.7));o.drawImage(R1,0,0);o.fillStyle=`rgba(255,176,96,${.34*(1-sm((t-3.7)/1))})`;o.fillRect(0,0,W,H);
    const cw=lerp(.62,.2,sm((t-4)/1.1));curtain(o,C,XW-WX-.03,XW-WX+cw,WY0-.05,WY1+.05,ZW+.12,t*1.4,[206,116,104],.09);curtain(o,C,XW+WX+.03,XW+WX-cw,WY0-.05,WY1+.05,ZW+.12,t*1.4+1,[206,116,104],.09);o.restore();
    dimA(o,lit,()=>wall(o,C,XW-WX-.2,XW+WX+.2,WY0-.16,WY0-.04,ZW-.12,'#4a588f'))}
  if(hv){const mid=pr(C,0,1.3,0);glow(o,mid.x,mid.y,base.s*1.15,[150,166,245],.24);glow(o,mid.x,mid.y,base.s*.95,ROSE,.46)}
  drops(o,T,1,.55*(1-sm((t-4.3)/.5)));
  const L=pages.map((q,i)=>[q,flyPos(q,t),i]).filter(q=>!(starts.includes(q[2])&&t>.15)).sort((p,q)=>q[1].z-p[1].z);
  for(const[q,v]of L)if(v.z>=0)page(o,C,q,T,v,1);
  const cat=t>.15&&t<4.9;if(cat)for(const i of[4,3,2])catcher(o,C,CT[i],t);
  if(hv)hero(o,C,T,1);
  crowdBlur(C,T,z=>z<=0,shut,n);b.globalCompositeOperation='source-atop';b.fillStyle=`rgba(7,11,34,${lerp(.6,.25,op)})`;b.fillRect(0,0,W,H);blurTo(o,B,lerp(16,2.5,op));
  if(cat)for(const i of[0,1])if(pr(C,cpos(CT[i],t),0,CT[i].z).D>.9)catcher(o,C,CT[i],t);
  for(const[q,v]of L)if(v.z<0)page(o,C,q,T,v,1);
  for(const[x,z]of lamps)if(z<0&&pr(C,x,0,z).D>1.2)lamp(o,C,x,z);
  if(t>.15)leadDraw(o,C,t);
  drops(o,T,2,.5*(1-sm((t-4.4)/.6)));vig(o,.6)}

// page-flip wipe: the warm room is printed on a page that turns over its left edge
const F1=mk(),fg=F1.getContext('2d');
function flip(g,img,p){const N=180,sw=W/N,S=[];let x=0,z=0;for(let i=0;i<N;i++){const u=(i+.5)/N,th=Math.PI*.98*ease(p*1.75-(1-u)*.75),x0=x,z0=z;x+=sw*Math.cos(th);z+=sw*Math.sin(th);S.push([x0,z0,th,x,z])}
  const pj=(x,y,z)=>{const k=2600/(2600-z);return [540+(x-540)*k,960+(y-960)*k]};
  const e=pj(Math.max(...S.map(s=>s[3])),0,0)[0],q=g.createLinearGradient(e-60,0,e+260,0);q.addColorStop(0,`rgba(2,4,16,${.6*(1-p)})`);q.addColorStop(1,'rgba(2,4,16,0)');g.fillStyle=q;g.fillRect(0,0,W,H);
  S.forEach(([x0,z0,th,x1,z1],i)=>{const a=pj(x0,0,z0),b=pj(x1,0,z1),c=pj(x1,H,z1),d=pj(x0,H,z0),l=Math.round(Math.min(a[0],b[0])),r=Math.max(l+1,Math.round(Math.max(a[0],b[0]))),w=r-l,top=(a[1]+b[1])/2,ht=(c[1]+d[1])/2-top;if(r<0||l>W)return;
    if(a[0]<=b[0]){g.drawImage(img,i*sw,0,sw,H,l,top,w,ht);g.fillStyle=`rgba(20,8,24,${.55*Math.sin(th)})`;g.fillRect(l,top,w,ht)}
    else{const k=.4+.45*Math.abs(Math.cos(th));g.fillStyle=rgb([176*k,160*k,200*k]);g.fillRect(l,top,w,ht);g.fillStyle=`rgba(90,78,140,${.45*k})`;for(let j=0;j<15;j++)if(i>14&&i<N-14-(j%4)*9)g.fillRect(l,top+ht*(.12+j*.054)+ht*.002*Math.sin(i*.5+j),w,3.2)}})}
function frame2(t){const FA=8.5,FB=9.45;if(t<FA){frameAB(t);return O}if(t>=FB){clear(o);bedroom(o,cam3(t),t);return O}
  frameAB(t);fg.globalCompositeOperation='copy';fg.drawImage(O,0,0);clear(o);bedroom(o,cam3(t),t);flip(o,F1,(t-FA)/(FB-FA));return O}
const [,,m,x,y]=process.argv,fs=require('fs');
if(m==='still'){for(const v of x.split(','))fs.writeFileSync(y+v+'.png',frame2(+v).toBuffer('image/png'));console.log('people',people.length)}
else if(m==='range'){for(let i=+x;i<+y;i++){frame2(i/FPS);const d=o.getImageData(0,0,W,H).data;let k=0;while(k<d.length)k+=fs.writeSync(1,d,k)}}
