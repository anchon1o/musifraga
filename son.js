// Son: todo sintetizado con WebAudio
let AC=null,OUT=null,MUS=null,mute=false;
function audio(){if(!AC){AC=new (window.AudioContext||webkitAudioContext)();const c=AC.createDynamicsCompressor();OUT=AC.createGain();OUT.gain.value=mute?0:.9;OUT.connect(c);c.connect(AC.destination);MUS=AC.createGain();MUS.gain.value=0;MUS.connect(OUT)}if(AC.state!=='running')AC.resume();return AC}
const now=()=>AC?AC.currentTime:0,lagOut=()=>AC?(AC.outputLatency||AC.baseLatency||0):0;
const hz=m=>440*2**((m-69)/12);
function osc(type,f,t,d,v,f2,out){if(!AC)return;const o=AC.createOscillator(),g=AC.createGain();o.type=type;o.frequency.setValueAtTime(f,t);if(f2)o.frequency.exponentialRampToValueAtTime(f2,t+d);g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(v,t+.006);g.gain.exponentialRampToValueAtTime(.0008,t+d);o.connect(g);g.connect(out||OUT);o.start(t);o.stop(t+d+.03);live.push(o);if(live.length>200)live.splice(0,100)}
let live=[],nb=null;
function hush(){live.forEach(o=>{try{o.stop()}catch(e){}});live=[]}
function noise(t,d,v,f,q=1){if(!AC)return;if(!nb){nb=AC.createBuffer(1,AC.sampleRate/2,AC.sampleRate);const a=nb.getChannelData(0);for(let i=0;i<a.length;i++)a[i]=Math.random()*2-1}const s=AC.createBufferSource(),b=AC.createBiquadFilter(),g=AC.createGain();s.buffer=nb;b.type='bandpass';b.frequency.value=f;b.Q.value=q;g.gain.setValueAtTime(v,t);g.gain.exponentialRampToValueAtTime(.0008,t+d);s.connect(b);b.connect(g);g.connect(OUT);s.start(t);s.stop(t+d);live.push(s)}
const nota=(m,t,d=.6,v=.34)=>{osc('triangle',hz(m),t,d,v);osc('sine',hz(m)*2,t,d*.6,v*.3);osc('sine',hz(m)*4,t,.07,v*.18)};
const toc=(t,v=.6)=>{osc('triangle',760,t,.07,v,420);noise(t,.035,v*.8,1900,2)};
const tic=(t,f)=>osc('sine',f?1750:1300,t,.045,f?.13:.08);
const SFX={
 golpe(){const t=now();noise(t,.18,.7,500,.7);osc('square',190,t,.16,.16,60)},dano(){const t=now();osc('sawtooth',260,t,.28,.16,70);noise(t,.12,.4,300)},
 ben(){const t=now();[72,76,79,84].forEach((m,i)=>osc('square',hz(m),t+i*.06,.14,.07))},moeda(){const t=now();osc('square',988,t,.07,.07);osc('square',1319,t+.07,.25,.07)},
 porta(){const t=now();noise(t,.25,.25,700);osc('triangle',220,t,.25,.2,330)},cura(){const t=now();[67,71,74,79].forEach((m,i)=>osc('sine',hz(m),t+i*.09,.35,.14))},
 fin(){const t=now();[64,60,57,53].forEach((m,i)=>nota(m,t+i*.24,.6,.2))},paso(){noise(now(),.03,.05,2600)}};
// Música de paseo (cala nos combates: aí manda o oído)
const TEMA=[0,,4,7,,9,7,,4,,7,4,2,,,,2,,5,9,,7,5,,4,,2,0,-3,,,,0,,4,7,,12,9,,7,,4,7,9,,,,5,,9,7,,4,2,,0,,2,-3,0,,,],BAIXO=[0,-3,5,-5,0,-3,5,0];
let mStep=0,mT=0;
// v = voces recuperadas: a música da fraga énchese a medida que os bichos lembran
function music(on,w,v=5,mine=null){if(!AC)return;MUS.gain.setTargetAtTime(on?.6:0,now(),on?.7:.06);if(!on){mT=0;return}
 const d=[.2,.23,.26][w%3],k=[60,57,55][w%3];if(mT<now())mT=now()+.1;while(mT<now()+.25){const i=mStep%64,b=BAIXO[i>>3],eu=mine&&i>=32,n=eu?null:TEMA[i];
  // a frase que compuxeches volve na música da fraga
  if(eu&&i%4===0)mine.forEach(([x,m])=>{const p=(i-32)/4;if(x>=p&&x<p+1){const q=mT+(x-p)*4*d;m==null?osc('triangle',640,q,.07,.2,400,MUS):osc('triangle',hz(m+k-60),q,.6,.13,0,MUS)}});
  if(i%16===0)osc('sine',hz(k-12+b),mT,2.6,.13,0,MUS);
  if(v>0&&i%2===0)osc('square',i%4?5200:4100,mT,.03,.018,0,MUS);
  if(v>1&&(i%8===0||i%8===5))osc('triangle',hz(k-12+b),mT,.5,.2,0,MUS);
  if(v>2&&n!=null)osc('triangle',hz(k+12+n),mT,.42,.1,0,MUS);
  if(v>3&&i%4===2)osc('sine',hz(k+[0,4,7,4][(i>>2)%4]+(b===-3?-3:b===5?5:b===-5?-5:0)),mT,.5,.07,0,MUS);
  if(v>4&&n!=null&&i%4===0)osc('sine',hz(k+7+n),mT,.4,.05,0,MUS);mStep++;mT+=d}}
