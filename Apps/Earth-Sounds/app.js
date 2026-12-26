{
const $=i=>document.getElementById(i),R=Math.PI/180,DAY=86400,STEP=60/92/4;
const COL=['#ffd48a','#ff6a4d','#7fe6e2'],bin=d=>d<70?0:d<300?1:2,NAME=['shallow','intermediate depth','deep'];
const still=matchMedia('(prefers-reduced-motion:reduce)');
const css=getComputedStyle(document.documentElement),C=k=>css.getPropertyValue(k).trim();
const fd=new Intl.DateTimeFormat('en-GB',{day:'numeric',month:'long',year:'numeric',timeZone:'UTC'}),date=t=>fd.format(t*1000);
let Q=[],land=[],t0=0,t1=1,ctx,band,playing=false,idle=true,pos=0,nextAt=0,len=720,timer=0;
let lon=150,lat=12,held=0,drag=null,shown=null,shownAt=0,pinned=0,last=0;
const rate=()=>(t1-t0)/len;
const first=t=>{let a=0,b=Q.length;while(a<b){const m=a+b>>1;Q[m].t<t?a=m+1:b=m}return a};
const vec=(la,lo)=>[Math.cos(la*R)*Math.cos(lo*R),Math.cos(la*R)*Math.sin(lo*R),Math.sin(la*R)];
const head=()=>idle?t1+1e7:playing?Math.max(t0,Math.min(t1,pos-(nextAt-ctx.currentTime+(ctx.outputLatency||0))*rate())):pos;

let mix={...SETS[0].mix},want=0;
try{const old=SETS.find(s=>s.id===localStorage.ensemble);if(old)mix={...old.mix};const m=JSON.parse(localStorage.mix||'null');if(m)for(const r of ROLES)if(INST[m[r.id]])mix[r.id]=m[r.id]}catch{}
/* sound */
async function audio(){if(!ctx){ctx=new (window.AudioContext||webkitAudioContext)();band=makeBand(ctx)}await ctx.resume();await pick()}
// Hand the chosen mix to the band once its recordings are here.
async function pick(){
  const n=++want,m={...mix},wait=setTimeout(()=>{if(n===want)$('note').textContent='Loading recordings…'},150);
  try{const b=await loadMix(m);if(n===want){band.use(m,b);$('note').textContent=HELP}}
  catch(e){if(n===want)$('note').textContent='A recording did not load. Choose the instrument again to retry.';throw e}
  finally{clearTimeout(wait)}
}
const HELP='The best matches for your mix are at the top of each list.';
const panOf=q=>Math.max(-.85,Math.min(.85,Math.sin((q.lon-lon)*R)*Math.cos(q.lat*R)));
// One beat: play the quakes that fall in it, biggest first, with a limit on the faint ones.
function beat(b,a,z,when){
  b.setChord(Math.floor((a-t0)/(7*DAY))%CHORDS.length,when);
  const e=Q.slice(first(a),first(z)).sort((x,y)=>y.mag-x.mag);
  b.pad(.16+Math.min(.12,e.length*.015),when);
  e.slice(0,7).filter((q,i)=>q.mag>=5||i<4).forEach((q,i)=>b.quake(q,panOf(q),when+i*.011));
}
function tick(){
  if(!playing)return;
  const ahead=document.hidden?1.6:.18;
  if(nextAt<ctx.currentTime)nextAt=ctx.currentTime+.05;
  while(nextAt<ctx.currentTime+ahead&&pos<t1){const w=STEP*rate();beat(band,pos,pos+w,nextAt);pos+=w;nextAt+=STEP}
  if(pos>=t1&&ctx.currentTime>nextAt+4)stop(true);
}
async function start(at){
  const b=$('play'),was=b.textContent;if(!playing)b.textContent='Loading instruments…';
  try{await audio()}catch{b.textContent=was;return}
  clearTimeout(audio.off);
  if(at!=null)pos=at;else if(idle||pos>=t1)pos=t0;
  idle=false;playing=true;shown=null;nextAt=ctx.currentTime+.08;
  band.out.gain.cancelScheduledValues(0);band.out.gain.setTargetAtTime(1,ctx.currentTime,.03);
  clearInterval(timer);timer=setInterval(tick,40);tick();$('play').textContent='Pause';
}
function stop(end){
  pos=head();playing=false;clearInterval(timer);if(end){idle=true;shown=null;intro()}
  band.out.gain.setTargetAtTime(0,ctx.currentTime,.08);audio.off=setTimeout(()=>ctx.suspend(),600);
  $('play').textContent=end?'Play again':'Resume';
}
async function solo(q){
  try{await audio()}catch{return}
  if(!playing){clearTimeout(audio.off);band.out.gain.cancelScheduledValues(0);band.out.gain.setTargetAtTime(1,ctx.currentTime,.01);audio.off=setTimeout(()=>{if(!playing)ctx.suspend()},9000)}
  band.quake(q,0,ctx.currentTime+.05);
}
function seek(t){pos=Math.max(t0,Math.min(t1-1,t));idle=false;shown=null;pinned=0;if(playing)nextAt=ctx.currentTime+.06;else $('play').textContent='Play from here'}

/* caption */
function say(q){shown=q;shownAt=performance.now();$('mag').textContent=q.mag.toFixed(1);$('mag').style.color=COL[bin(q.depth)];$('place').textContent=q.place;$('sub').textContent=`${Math.round(q.depth)} km down, ${NAME[bin(q.depth)]}`+(pinned?`, ${date(q.t)}`:'')}
function intro(){$('mag').textContent='';$('place').textContent='Every light is one earthquake';$('sub').textContent='Pale is shallow, red is deeper, blue is deepest'}

/* globe */
const g=$('globe'),x=g.getContext('2d');let W=0,H=0,rad=0,V;
function size(c){const d=Math.min(2,devicePixelRatio||1),w=c.clientWidth,h=c.clientHeight;c.width=w*d;c.height=h*d;c.getContext('2d').setTransform(d,0,0,d,0,0);return[w,h]}
function basis(){const a=lon*R,b=lat*R,ca=Math.cos(a),sa=Math.sin(a),cb=Math.cos(b),sb=Math.sin(b);V=[-sa,ca,-sb*ca,-sb*sa,cb,cb*ca,cb*sa,sb]}
const px=v=>v[0]*V[0]+v[1]*V[1],py=v=>v[0]*V[2]+v[1]*V[3]+v[2]*V[4],pz=v=>v[0]*V[5]+v[1]*V[6]+v[2]*V[7];
// Cut each coastline at the globe's edge, then join the cut ends along the rim.
// Rings run clockwise round land, so from every exit the land lies clockwise along the rim.
function coast(cx,cy){
  const cut=[],TAU=2*Math.PI;
  const edge=(a,b)=>{const p=pz(a),t=p/(p-pz(b)),v=[0,1,2].map(i=>a[i]+(b[i]-a[i])*t);return Math.atan2(-py(v),px(v))};
  for(const r of land){
    const n=r.length-1,up=r.map(v=>pz(v)>0);let s=-1,any=false; // the last point repeats the first
    for(let i=0;i<n;i++){any=any||up[i];if(!up[i]&&up[i+1])s=i}
    if(!any)continue;
    if(s<0){for(let i=0;i<n;i++){const X=cx+px(r[i])*rad,Y=cy-py(r[i])*rad;i?x.lineTo(X,Y):x.moveTo(X,Y)}x.closePath();continue}
    let seg=null;
    for(let k=0;k<n;k++){const i=(s+k)%n,a=r[i],b=r[i+1];
      if(!up[i]&&up[i+1])seg={from:edge(a,b),pts:[b]};
      else if(up[i]&&up[i+1])seg.pts.push(b);
      else if(up[i]){seg.to=edge(a,b);cut.push(seg)}}
  }
  for(const s0 of cut){
    if(s0.done)continue;let s=s0;x.moveTo(cx+Math.cos(s.from)*rad,cy+Math.sin(s.from)*rad);
    while(!s.done){
      s.done=true;for(const v of s.pts)x.lineTo(cx+px(v)*rad,cy-py(v)*rad);
      let next=s0,d=9;for(const o of cut){let e=((o.from-s.to)%TAU+TAU)%TAU;if(e>TAU-1e-6)e=0; // shared date-line edges meet at one point
        if(e<d&&(!o.done||o===s0)){d=e;next=o}}
      x.arc(cx,cy,rad,s.to,s.to+d);s=next;
    }
    x.closePath();
  }
}
function globe(h){
  const cx=W/2,cy=H/2;basis();x.clearRect(0,0,W,H);
  x.fillStyle=C.sea;x.beginPath();x.arc(cx,cy,rad,0,7);x.fill();
  x.fillStyle=C.land;x.beginPath();
  coast(cx,cy);
  x.fill();
  const n=idle?Q.length:first(h);
  for(let c=0;c<3;c++){x.fillStyle=COL[c];x.globalAlpha=.62;
    for(let i=0;i<n;i++){const q=Q[i];if(q.c!==c||pz(q.v)<.02)continue;const s=q.r;
      if(s<2.4)x.fillRect(cx+px(q.v)*rad-s/2,cy-py(q.v)*rad-s/2,s,s);
      else{x.beginPath();x.arc(cx+px(q.v)*rad,cy-py(q.v)*rad,s/2,0,7);x.fill()}}}
  if(!idle)for(let i=n-1;i>=0;i--){ // recent quakes still ringing
    const q=Q[i],age=(h-q.t)/rate();if(age>5)break;
    const life=q.mag<5?.5:q.mag<6?1.1:q.mag<7?2.6:5;if(age>life)continue;
    const k=age/life,z=pz(q.v);x.fillStyle=x.strokeStyle=COL[q.c];
    if(z>0){x.globalAlpha=(1-k)**1.5;x.beginPath();x.arc(cx+px(q.v)*rad,cy-py(q.v)*rad,(1+(q.mag-4)**1.7*1.6)*(1-.4*k),0,7);x.fill()}
    if(q.mag>=5)wave(q,(q.mag<6?5:q.mag<7?16:55+30*(q.mag-7))*(1-(1-k)**2),(1-k)*.9,q.mag<6?1:q.mag<7?1.8:3);
  }
  x.globalAlpha=1;
}
// A ring that spreads over the curved surface.
function wave(q,deg,al,w){
  const a=deg*R,[X,Y,Z]=q.v,s=Math.hypot(X,Y)||1e-6,e=[-Y/s,X/s,0],n=[-Z*X/s,-Z*Y/s,s],N=deg>12?60:24;
  x.globalAlpha=al;x.lineWidth=w;x.beginPath();let on=false;
  for(let i=0;i<=N;i++){const b=i/N*2*Math.PI,c=Math.cos(a),se=Math.sin(a)*Math.cos(b),sn=Math.sin(a)*Math.sin(b),v=[c*X+se*e[0]+sn*n[0],c*Y+se*e[1]+sn*n[1],c*Z+sn*n[2]];
    if(pz(v)<0){on=false;continue}
    const A=W/2+px(v)*rad,B=H/2-py(v)*rad;on?x.lineTo(A,B):x.moveTo(A,B);on=true}
  x.stroke();
}

/* year strip */
const st=$('strip'),sx=st.getContext('2d');let SW=0,SH=0,days=[],top=1;
function strip(h){
  sx.clearRect(0,0,SW,SH);const w=SW/days.length,f=idle?1:(h-t0)/(t1-t0);
  days.forEach((d,i)=>{const y=Math.sqrt(d.n/top)*(SH-14);sx.fillStyle=(i+.5)/days.length<=f?C.soft:C.line;sx.fillRect(i*w,SH-y,Math.max(.8,w-.4),y);if(d.m>=7){sx.fillStyle=COL[0];sx.beginPath();sx.arc(i*w+w/2,5,3.5,0,7);sx.fill()}});
  if(!idle){sx.fillStyle=C.ink;sx.fillRect(f*SW-1,0,2,SH)}
}

function draw(now){
  const dt=Math.min(.1,(now-last)/1000);last=now;const h=head();
  if(!idle&&Q.length){
    const a=first(h-2.5*rate()),b=first(h);let best=null,face=null;
    for(let i=a;i<b;i++){if(!best||Q[i].mag>best.mag)best=Q[i];if(Q[i].mag>=6.5&&(!face||Q[i].mag>face.mag))face=Q[i]}
    if(now>pinned){if(pinned){pinned=0;shown=null}if(best&&best!==shown&&(!shown||now-shownAt>2600||best.mag>shown.mag+.3))say(best)}
    if(playing&&now>held&&!drag&&!still.matches){
      if(face){let d=face.lon-lon;d-=360*Math.round(d/360);const e=1-Math.exp(-dt*2.2);lon+=d*e;lat+=(face.lat*.7-lat)*e}
      else{lon-=dt*5;lat+=(8-lat)*dt*.2}
    }
    $('date').textContent=date(Math.min(h,t1));$('tally').textContent=b.toLocaleString('en')+' quakes so far';
  }else if(Q.length){if(!drag&&now>held&&!still.matches)lon-=dt*4;$('date').textContent=date(t0)+' to '+date(t1);$('tally').textContent=Q.length.toLocaleString('en')+' quakes'}
  st.setAttribute('aria-valuenow',idle?0:Math.round((h-t0)/DAY));st.setAttribute('aria-valuetext',$('date').textContent);
  globe(h);strip(h);
}
function frame(now){draw(now);requestAnimationFrame(frame)}

/* touch */
g.onpointerdown=e=>{drag={x:e.clientX,y:e.clientY,l:lon,a:lat,far:0};g.setPointerCapture(e.pointerId)};
g.onpointermove=e=>{if(!drag)return;const dx=e.clientX-drag.x,dy=e.clientY-drag.y;drag.far=Math.max(drag.far,Math.hypot(dx,dy));lon=drag.l-dx/rad/R;lat=Math.max(-80,Math.min(80,drag.a+dy/rad/R))};
g.onpointercancel=()=>{drag=null};
g.onpointerup=e=>{
  if(!drag)return;const tap=drag.far<8;drag=null;held=performance.now()+5000;if(!tap)return;
  const b=g.getBoundingClientRect(),X=e.clientX-b.left,Y=e.clientY-b.top,n=idle?Q.length:first(head());let best=null,s=24;basis();
  for(let i=0;i<n;i++){const q=Q[i];if(pz(q.v)<.05)continue;const d=Math.hypot(W/2+px(q.v)*rad-X,H/2-py(q.v)*rad-Y)-(q.mag-4.5)*5;if(d<s){s=d;best=q}}
  if(best){pinned=performance.now()+7000;say(best);solo(best)}
};
let scrub=false;const to=e=>{const b=st.getBoundingClientRect();seek(t0+(e.clientX-b.left)/b.width*(t1-t0))};
st.onpointerdown=e=>{scrub=true;st.setPointerCapture(e.pointerId);to(e)};st.onpointermove=e=>{if(scrub)to(e)};st.onpointerup=st.onpointercancel=()=>{scrub=false};
st.onkeydown=e=>{const d={ArrowLeft:-1,ArrowDown:-1,ArrowRight:1,ArrowUp:1,PageDown:-30,PageUp:30}[e.key];if(d&&Q.length){e.preventDefault();seek((idle?t0:head())+d*DAY)}};
$('play').onclick=()=>playing?stop():start();
$('pace').onclick=e=>{const v=+e.target.dataset.v;if(!v)return;const h=head();len=v;if(!idle){pos=h;if(playing)nextAt=ctx.currentTime+.06}for(const b of $('pace').children)b.setAttribute('aria-pressed',b===e.target)};

/* tap-to-hear examples */
function demos(el,list){el.replaceChildren(...list.map(([q,w,a,b])=>row(`<i style="--w:${w}px;--c:${COL[bin(q.depth)]}"></i>`,a,b,()=>solo(q))))}
function row(icon,a,b,fn){const e=document.createElement('button');e.className='row';e.innerHTML=icon+'<span><b></b><small></small></span>';e.querySelector('span b').textContent=a;e.querySelector('small').textContent=b;e.onclick=fn;return e}
const mk=(mag,depth)=>({mag,depth,lat:0,lon:0});
// "Violin, plucked" reads as "plucked violin" inside a sentence.
const words=id=>{const [a,b]=INST[id].name.split(', '),n=a==='French horn'?a:a[0].toLowerCase()+a.slice(1);return!b||/notes/.test(b)?n:b+' '+n},cap=s=>s[0].toUpperCase()+s.slice(1),nm=r=>words(mix[r]);
const part=r=>{const l=INST[mix[r]].low;return nm(r)+(l?', with '+words(l)+' on low notes':'')};
function sizes(){
  const t=[part('small'),part('mid'),nm('high')+' over '+nm('bass'),nm('big')+', with '+nm('high')+' and '+nm('bass')].map(cap);
  demos($('dm'),[[4.6,8,'Magnitude 4.5 to 4.9'],[5.5,16,'Magnitude 5'],[6.5,28,'Magnitude 6'],[7.6,46,'Magnitude 7 and up']].map(([m,w,a],i)=>[mk(m,30),w,a,t[i]]));
}
$('sets').replaceChildren(...SETS.map(s=>{const b=document.createElement('button');b.textContent=s.name;b.onclick=()=>{mix={...s.mix};change()};return b}));
$('slots').replaceChildren(...ROLES.map(r=>{
  const l=document.createElement('label'),a=document.createElement('span'),b=document.createElement('small'),e=document.createElement('select');
  a.textContent=r.name;b.textContent=r.sub;a.append(b);e.id='slot-'+r.id;e.onchange=()=>{mix[r.id]=e.value;change(r.id)};l.append(a,e);return l;
}));
// Redraw the choices: matches for the current mix come first in every list.
function mark(){
  SETS.forEach((s,i)=>$('sets').children[i].setAttribute('aria-pressed',ROLES.every(r=>s.mix[r.id]===mix[r.id])));
  for(const r of ROLES){
    const e=$('slot-'+r.id),k=rank(r.id,mix),grp=(label,l)=>{const g=document.createElement('optgroup');g.label=label;g.append(...l.map(q=>new Option(q.name,q.id)));return g};
    e.replaceChildren(grp('Goes well with your mix',k.good),grp('Everything else',k.rest));e.value=mix[r.id];
  }
  sizes();
}
async function change(role){
  mark();try{localStorage.mix=JSON.stringify(mix)}catch{}
  const mine=want+1;try{await audio()}catch{return}
  if(playing||want!==mine)return;
  // Not playing: a taste of the new part, or a short phrase for a whole group.
  clearTimeout(audio.off);band.out.gain.cancelScheduledValues(0);band.out.gain.setTargetAtTime(1,ctx.currentTime,.01);
  const t=ctx.currentTime+.08;
  if(role)band.taste(role,t);
  else{band.pad(.2,t);[[6.4,40,0],[4.8,10,2],[5.6,15,3],[4.8,12,4],[5.7,60,6],[4.9,10,7],[5.8,25,8],[4.8,20,10],[5.6,120,11],[7.1,30,14]].forEach(([m,d,k],i)=>band.quake(mk(m,d),(i%3-1)*.4,t+k*STEP))}
  audio.off=setTimeout(()=>{if(!playing)ctx.suspend()},9000);
}
mark();$('note').textContent=HELP;loadMix(mix).catch(()=>{});
demos($('dd'),[[mk(5.8,10),22,'Shallow, less than 70 km','High notes, pale lights'],[mk(5.8,150),22,'Intermediate, 70 to 300 km','Middle notes, red lights'],[mk(5.8,600),22,'Deep, 300 km or more','Low notes, blue lights']]);

async function load(){
  for(const k of['sea','land','ink','soft','line'])C[k]=C('--'+k);
  const [l,c]=await Promise.all(['land.json','quakes.csv'].map(f=>fetch(f).then(r=>{if(!r.ok)throw Error(f);return r.text()})));
  land=JSON.parse(l).map(r=>{const o=[];for(let i=0;i<r.length;i+=2)o.push(vec(r[i+1],r[i]));return o});
  Q=c.trim().split('\n').slice(1).map(s=>{const p=s.split(','),[t,la,lo,depth,mag]=p.map(Number);return{t,lat:la,lon:lo,depth,mag,place:p.slice(5).join(','),v:vec(la,lo),c:bin(depth),r:1.5+Math.max(0,mag-4.5)**1.5*2.2}});
  t0=Math.floor(Q[0].t/DAY)*DAY;t1=Q[Q.length-1].t+1;
  days=Array.from({length:Math.ceil((t1-t0)/DAY)},()=>({n:0,m:0}));
  for(const q of Q){const d=days[Math.floor((q.t-t0)/DAY)];d.n++;d.m=Math.max(d.m,q.mag)}
  top=Math.max(...days.map(d=>d.n));
  $('big').replaceChildren(...Q.slice().sort((a,b)=>b.mag-a.mag).slice(0,10).map(q=>row(`<b class="n" style="color:${COL[q.c]}">${q.mag.toFixed(1)}</b>`,q.place,`${date(q.t)}, ${Math.round(q.depth)} km down`,()=>{start(Math.max(t0,q.t-2*rate()));$('stage').scrollIntoView({behavior:still.matches?'auto':'smooth'})})));
  $('src').innerHTML='Data: <a href="https://earthquake.usgs.gov/earthquakes/search/">USGS earthquake catalog</a>, magnitude 4.5 and up, <span></span>. It is a snapshot, so later revisions are not included. Coastlines: Natural Earth.';
  $('src').querySelector('span').textContent=date(t0)+' to '+date(t1);
  intro();$('play').disabled=false;
}
const ro=new ResizeObserver(()=>{[W,H]=size(g);rad=Math.max(1,Math.min(W,H)/2-3);[SW,SH]=size(st);draw(performance.now())});
load().then(()=>{ro.observe(g);ro.observe(st);requestAnimationFrame(frame)}).catch(()=>{$('place').textContent='The earthquake data did not load. Reload the page to try again.'});
}
