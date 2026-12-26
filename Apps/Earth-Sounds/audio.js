// Instruments and harmony. Works with a live or an offline audio context.
const CHORDS=[[2,5,9,0,4],[10,2,5,9,0],[5,9,0,2,7],[0,4,7,9,2],[7,10,2,5,9],[3,7,10,2,5],[10,2,5,7,0],[9,0,4,7,2]];
const PADS=[[38,53,57,64],[34,50,57,60],[41,53,60,67],[36,52,55,62],[43,50,58,65],[39,55,58,65],[34,50,55,60],[33,52,55,60]];

/* Instruments. Every sound is a recording; bank.js says where each note sits in sounds/<id>.mp3.
   family: wood, metal, plucked, bowed, reed, brass, keys, drum.
   fits: how well it suits each role, 0 to 3, in the order of ROLES.
   low: the partner that takes notes below its range. level evens out loudness. */
const ROLES=[
  {id:'small',name:'Small quakes',sub:'4.5 to 4.9'},{id:'mid',name:'Medium quakes',sub:'5 to 5.9'},{id:'high',name:'Large quakes',sub:'6 to 6.9'},
  {id:'big',name:'Major quakes',sub:'7 and up'},{id:'bass',name:'Low note',sub:'added at 6 and up'},{id:'pad',name:'Held chords',sub:'always playing'}];
const INST={};
for(const [id,name,family,fits,level,wet,low] of [
  ['xylophone','Xylophone','wood','321000',1,.3,'marimba'],['marimba','Marimba','wood','231131',1,.35],
  ['glockenspiel','Glockenspiel','metal','322000',.8,.4,'vibraphone'],['vibraphone','Vibraphone','metal','233122',.9,.4],['bowedvibes','Vibraphone, bowed','metal','012113',.8,.5],
  ['bells','Tubular bells','metal','013300',.85,.4],['handchimes','Hand chimes','metal','233111',1,.45],['wineglass','Wine glasses','metal','013103',.8,.55],
  ['harp','Harp','plucked','232121',1.1,.4],['violinpluck','Violin, plucked','plucked','320000',1,.35,'cellopluck'],['cellopluck','Cellos, plucked','plucked','321030',1,.35],['basspluck','Double bass, plucked','plucked','110130',1.2,.2],
  ['violin','Violin, bowed','bowed','023102',.8,.5,'cellos'],['violas','Violas','bowed','012103',.85,.5,'cellos'],['cellos','Cellos','bowed','013233',.85,.45],['bass','Double bass, bowed','bowed','001232',.9,.35],
  ['flute','Flute','reed','132002',.85,.45,'bassoon'],['oboe','Oboe','reed','133001',.75,.45,'bassoon'],['shortclarinet','Clarinet, short notes','reed','320000',1,.35,'shortbassoon'],['clarinet','Clarinet, long notes','reed','022013',.9,.45],
  ['shortbassoon','Bassoon, short notes','reed','320020',1,.35],['bassoon','Bassoon, long notes','reed','022132',.9,.4],['saxophone','Tenor saxophone','reed','023111',.8,.4],
  ['horn','French horn','brass','023223',.9,.5],['trumpet','Trumpet','brass','023200',.7,.45,'trombone'],['trombone','Trombone','brass','013331',.8,.4],['tuba','Tuba','brass','011331',.95,.35],
  ['softpiano','Piano, soft','keys','332221',.95,.25],['piano','Grand piano','keys','232331',1.1,.3],['harpsichord','Harpsichord','keys','331120',.9,.3],['organ','Pipe organ','keys','112323',.75,.45],
  ['timpani','Kettledrum','drum','011320',1,.4],['gong','Gong','drum','001300',1,.3],['bassdrum','Bass drum','drum','001310',1.1,.35]
])INST[id]={id,name,family,fits:Object.fromEntries(ROLES.map((r,i)=>[r.id,+fits[i]])),level,wet,low};
INST.horn.top=68; // above this the recordings would be stretched too far

/* How well two families blend, 0 to 3. */
const FAM=['wood','metal','plucked','bowed','reed','brass','keys','drum'];
const BLEND=['23212123','33322132','22332222','12332233','22223322','11223313','23232121','32232311'].map(r=>[...r].map(Number));
const blend=(a,b)=>BLEND[FAM.indexOf(INST[a].family)][FAM.indexOf(INST[b].family)];
// Sort the instruments for one role by how they suit it and blend with the rest of the mix.
function rank(role,mix){
  const others=ROLES.filter(r=>r.id!==role).map(r=>mix[r.id]);
  const all=Object.values(INST).map(q=>{
    const b=others.reduce((s,o)=>s+blend(q.id,o),0)/others.length,f=q.fits[role];
    return{q,f,b,score:f*1.2+b*1.6-(others.includes(q.id)?1:0)};
  }).sort((a,b)=>b.score-a.score);
  const good=all.filter(a=>a.f>=2&&a.b>=1.8),now=good.findIndex(a=>a.q.id===mix[role]);
  if(now>5)good.splice(5,0,...good.splice(now,1)); // keep the current pick in sight
  good.length=Math.min(6,good.length);
  return{good:good.map(a=>a.q),rest:all.filter(a=>!good.includes(a)).map(a=>a.q)};
}

/* Ready-made groups, in the order of ROLES. */
const SETS=[
  ['mallets','Mallets and gong','xylophone marimba bells gong marimba bowedvibes'],
  ['strings','Harp and strings','violinpluck harp violin timpani bass violas'],
  ['glass','Chimes and glass','glockenspiel handchimes wineglass bells vibraphone wineglass'],
  ['piano','Piano and vibraphone','softpiano piano vibraphone piano basspluck violas'],
  ['winds','Woodwinds and horn','shortclarinet flute horn timpani bassoon clarinet'],
  ['musicbox','Haunted music box','glockenspiel harpsichord wineglass bells cellopluck bowedvibes'],
  ['jazz','Midnight jazz club','softpiano vibraphone saxophone piano basspluck clarinet'],
  ['monster','Monster movie','violinpluck shortbassoon trombone gong tuba cellos'],
  ['cathedral','Cathedral','handchimes organ trumpet bells tuba organ'],
  ['ocean','Bottom of the ocean','vibraphone harp cellos gong bass wineglass'],
  ['parade','Runaway parade','xylophone trumpet trombone bassdrum tuba horn'],
  ['ballroom','Powdered wig ball','harpsichord oboe violin timpani bassoon violas'],
  ['cartoon','Cartoon chase','xylophone shortclarinet trumpet bassdrum shortbassoon softpiano']
].map(([id,name,l])=>({id,name,mix:Object.fromEntries(l.split(' ').map((v,i)=>[ROLES[i].id,v]))}));

/* Loading: one MP3 per instrument, fetched when first needed. */
const ready=new Map();
function loadOne(id){
  if(!ready.has(id)){
    const p=(async()=>{const r=await fetch('sounds/'+id+'.mp3');if(!r.ok)throw Error(id);return new OfflineAudioContext(1,1,44100).decodeAudioData(await r.arrayBuffer())})();
    ready.set(id,p);p.catch(()=>ready.delete(id));
  }
  return ready.get(id);
}
const needs=mix=>[...new Set(Object.values(mix).flatMap(id=>INST[id].low?[id,INST[id].low]:[id]))];
async function loadMix(mix){
  const ids=needs(mix),b=await Promise.all(ids.map(loadOne));
  if(ready.size>16)for(const k of [...ready.keys()])if(!ids.includes(k)&&ready.size>12)ready.delete(k); // keep phone memory in check
  return Object.fromEntries(ids.map((id,i)=>[id,b[i]]));
}

function makeBand(ctx){
  const out=ctx.createGain(),lim=ctx.createDynamicsCompressor(),dry=ctx.createGain(),wet=ctx.createGain(),rev=ctx.createConvolver();
  lim.threshold.value=-10;lim.ratio.value=8;lim.attack.value=.004;lim.release.value=.25;
  const n=Math.floor(ctx.sampleRate*3.2),ir=ctx.createBuffer(2,n,ctx.sampleRate);
  for(let c=0;c<2;c++){const d=ir.getChannelData(c);let l=0;for(let i=0;i<n;i++){const k=i/n;l+=(.6-.5*k)*(Math.random()*2-1-l);d[i]=l*(1-k)**3}}
  rev.buffer=ir;
  dry.connect(lim);const cut=ctx.createBiquadFilter();cut.type="highpass";cut.frequency.value=170;wet.connect(cut);cut.connect(rev);rev.connect(lim);const trim=ctx.createGain();trim.gain.value=.95;lim.connect(trim);trim.connect(out);out.connect(ctx.destination);
  let mix=null,audio={},chord=0,padNext=0;
  // Longest a note may ring in each role, struck then held.
  const LEN={small:[1.1,.6],mid:[3,1.8],high:[6,3.6],big:[9,4],bass:[3.2,3.2],pad:[4.5,6]},HELD=['bowed','reed','brass'];
  const held=q=>HELD.includes(q.family)||['bowedvibes','wineglass','organ'].includes(q.id);
  // Take on a new mix. Its recordings must already be loaded.
  function use(m,buffers){const p=mix;mix={...m};audio=buffers;if(!p||p.pad!==m.pad)padNext=0}
  // Play the recorded note nearest to the wanted one, shifted the rest of the way.
  function hit(role,m,gain,pan,when){
    if(!mix)return;
    let q=INST[mix[role]],t=BANK[q.id],lo=t[0][0],rate=1;
    if(q.low&&m<lo-2.5){q=INST[q.low];t=BANK[q.id];lo=t[0][0]}
    let n=t[0];
    if(lo==null)rate=2**((m-50)/24); // gong and bass drum have no clear note: only tilt them
    else{
      if(role==='big'&&q.family==='keys')m-=12;
      const hi=q.top||t[t.length-1][0]+3;while(m<lo-2.5)m+=12;while(m>hi)m-=12;
      for(const c of t)if(Math.abs(c[0]-m)<Math.abs(n[0]-m))n=c;
      rate=2**((m-n[0])/12);
    }
    const s=ctx.createBufferSource(),g=ctx.createGain(),p=ctx.createStereoPanner(),w=ctx.createGain(),v=gain*q.level*n[3]*1.6;
    const own=n[2]/rate,L=Math.min(own,LEN[role][held(q)?1:0]);
    s.buffer=audio[q.id];s.playbackRate.value=rate;
    if(role==='pad'&&held(q)){g.gain.setValueAtTime(0,when);g.gain.linearRampToValueAtTime(v,when+Math.min(1.6,L*.35))}else g.gain.setValueAtTime(v,when);
    if(L<own-.05){g.gain.setValueAtTime(v,when+L*.55);g.gain.linearRampToValueAtTime(0,when+L)}
    p.pan.value=pan;w.gain.value=q.wet;s.connect(g);g.connect(p);p.connect(dry);p.connect(w);w.connect(wet);
    s.start(when,n[1],n[2]);s.stop(when+L+.02);
  }
  const snap=(x)=>{let best=0,e=99;for(let m=Math.floor(x)-4;m<=x+4;m++)if(CHORDS[chord].includes(((m%12)+12)%12)&&Math.abs(m-x)<e){e=Math.abs(m-x);best=m}return best};
  return{out,use,
    setChord(i,when){if(i!==chord){chord=i;padNext=Math.min(padNext,when+.1)}},
    // Held notes of the week's chord, each entering before the last has faded.
    pad(level,when){
      if(when<padNext&&padNext-when<8)return;
      padNext=when+3.2;PADS[chord].forEach((m,i)=>hit('pad',m,level*(mix&&held(INST[mix.pad])?.55:.7),[-.5,.4,-.2,.6][i],when+i*.12));
    },
    // A short taste of one role on its own.
    taste(role,when){
      if(role==='pad'){PADS[chord].forEach((m,i)=>hit('pad',m,.25,[-.5,.4,-.2,.6][i],when+i*.12));return}
      if(role==='big')hit('big',snap(50),.75,0,when);
      else if(role==='bass')[38,45].forEach((m,i)=>hit('bass',snap(m),.4,0,when+i*.9));
      else [74,65,52].forEach((m,i)=>hit(role,snap(m),{small:.16,mid:.26,high:.36}[role],(i-1)*.4,when+i*(role==='high'?1.1:.45)));
    },
    // The mapping: depth and latitude choose the note, magnitude the instrument and loudness.
    quake(q,pan,when){
      const x=Math.log(1+Math.max(0,q.depth)/10)/Math.log(65),m=snap(81-41*x+q.lat/60*7),a=q.mag;
      if(a<5)hit('small',m,.085+.13*(a-4.5),pan,when);
      else if(a<6)hit('mid',m,.13+.2*(a-5),pan,when);
      else if(a<7){hit('mid',m,.3,pan,when);hit('high',m,.24+.22*(a-6),pan,when);hit('bass',snap(m-24<33?38:m-24),.3,pan*.3,when)}
      else{hit('high',m,.42,pan,when);hit('big',snap(50),Math.min(1,.62+.3*(a-7)),pan*.3,when);hit('bass',snap(38),.45,0,when)}
    }};
}
