// Música: xeración de exercicios, notación en píxel e puntuación. Nivel 0..12 por destreza.
const R0=Math.random,ri=n=>R0()*n|0,pick=a=>a[ri(a.length)],shuf=a=>{a=[...a];for(let i=a.length-1;i>0;i--){const j=ri(i+1);[a[i],a[j]]=[a[j],a[i]]}return a};
/* célula: n = pulsos, ev = [ataque,duración], s = silencios, l = nivel en que aparece */
const CEL=[{id:'q',n:1,l:0,ev:[[0,1]]},{id:'ee',n:1,l:0,ev:[[0,.5],[.5,.5]]},{id:'r',n:1,l:1,ev:[],s:[[0,1]]},{id:'h',n:2,l:2,ev:[[0,2]]},{id:'ssss',n:1,l:3,ev:[[0,.25],[.25,.25],[.5,.25],[.75,.25]]},
 {id:'ess',n:1,l:4,ev:[[0,.5],[.5,.25],[.75,.25]]},{id:'sse',n:1,l:4,ev:[[0,.25],[.25,.25],[.5,.5]]},{id:'qpe',n:2,l:5,ev:[[0,1.5],[1.5,.5]]},{id:'re',n:1,l:6,ev:[[.5,.5]],s:[[0,.5]]},{id:'eqe',n:2,l:6,ev:[[0,.5],[.5,1],[1.5,.5]]},
 {id:'es',n:1,l:7,ev:[[0,.75],[.75,.25]]},{id:'tri',n:1,l:8,ev:[[0,1/3],[1/3,1/3],[2/3,1/3]],tri:1}];
const CC=[{id:'Q',n:1,ev:[[0,1]]},{id:'EEE',n:1,ev:[[0,1/3],[1/3,1/3],[2/3,1/3]]},{id:'QE',n:1,ev:[[0,2/3],[2/3,1/3]]},{id:'EQ',n:1,l:11,ev:[[0,1/3],[1/3,2/3]]}];
const ons=r=>{const o=[];let t=0;r.cells.forEach(c=>{c.ev.forEach(e=>o.push(+(t+e[0]).toFixed(3)));t+=c.n});return o};

/* ===== PLAN DE APRENDIZAXE =====
 Cada paso cambia UNHA soa cousa: ou unha figura nova, ou a lonxitude, ou a axuda.
 c: figuras xa sabidas · n: figura nova (sae unha vez) · b: pulsos · h: axuda
 h: 'p' palitos á vista · 'v' partitura á vista · 'f' vese ao escoitar e desaparece · 'o' só de oído */
const B2=['q','ee'],B3=['q','ee','r'],S1=['q','ee','ssss'],S2=['q','ee','ssss','ess','sse'];
const PLAN={
 eco_r:[{c:B2,b:4,h:'p'},{c:B2,b:4,h:'v'},{c:B2,b:4,h:'o'},{c:B2,n:'r',b:4,h:'v'},{c:B2,n:'r',b:4,h:'f'},{c:B2,n:'r',b:4,h:'o'},{c:B2,n:'ssss',b:4,h:'v'},{c:B2,n:'ssss',b:4,h:'f'},{c:B2,n:'ssss',b:4,h:'o'},
  {c:B2,n:'ess',b:4,h:'v'},{c:B2,n:'ess',b:4,h:'f'},{c:B2,n:'ess',b:4,h:'o'},{c:B2,n:'sse',b:4,h:'v'},{c:B2,n:'sse',b:4,h:'f'},{c:B2,n:'sse',b:4,h:'o'},{c:B2,b:6,h:'v'},{c:B2,b:6,h:'f'},{c:B2,b:6,h:'o'},{c:S2,b:4,h:'f'},{c:S2,b:4,h:'o'},
  {c:B2,n:'qpe',b:4,h:'v'},{c:B2,n:'qpe',b:4,h:'o'},{c:B3,b:8,h:'v'},{c:B3,b:8,h:'f'},{c:B3,b:8,h:'o'},{c:B2,n:'re',b:4,h:'v'},{c:B2,n:'re',b:4,h:'f'},{c:B2,n:'re',b:4,h:'o'},{c:B2,n:'eqe',b:4,h:'v'},{c:B2,n:'eqe',b:4,h:'f'},{c:B2,n:'eqe',b:4,h:'o'},
  {c:B2,n:'es',b:4,h:'v'},{c:B2,n:'es',b:4,h:'o'},{c:B2,n:'ssss',b:8,h:'v'},{c:B2,n:'ssss',b:8,h:'f'},{c:B2,n:'ssss',b:8,h:'o'},{c:B2,n:'tri',b:4,h:'v'},{c:B2,n:'tri',b:4,h:'o'},{c:['Q','EEE'],b:4,h:'v',k:1},{c:['Q','EEE'],b:4,h:'o',k:1},{c:['Q','EEE'],n:'QE',b:4,h:'v',k:1},{c:['Q','EEE'],n:'QE',b:4,h:'o',k:1},
  {c:S2,b:8,h:'v'},{c:S2,b:8,h:'f'},{c:S2,b:8,h:'o'},{c:[...S2,'es','eqe'],b:8,h:'f'},{c:[...S2,'es','eqe'],b:8,h:'o'}],
 ler_r:[{c:B2,b:4},{c:B2,n:'r',b:4},{c:B2,n:'h',b:4},{c:B2,b:6},{c:B2,n:'ssss',b:4},{c:B2,n:'ess',b:4},{c:B2,n:'sse',b:4},{c:S2,b:4},{c:B3,b:8},{c:B2,n:'qpe',b:4},{c:B2,n:'re',b:4},{c:B2,n:'eqe',b:4},{c:B2,n:'es',b:4},{c:S1,b:8},{c:B2,n:'tri',b:4},{c:['Q','EEE'],b:4,k:1},{c:['Q','EEE'],n:'QE',b:4,k:1},{c:S2,b:8},{c:[...S2,'es','eqe','re'],b:8}],
 son_r:[['2/4','3/4'],['2/4','3/4'],['2/4','3/4','6/8'],['2/4','3/4','6/8'],['3/4','6/8','5/8'],['2/4','3/4','6/8','5/8'],['6/8','5/8','7/8'],['2/4','3/4','6/8','5/8','7/8']],
 cal_r:[{c:B2,b:4},{c:B2,n:'r',b:4},{c:B2,n:'ssss',b:4},{c:B2,n:'ess',b:4},{c:B2,n:'sse',b:4},{c:S2,b:4},{c:B2,n:'qpe',b:4},{c:B2,n:'re',b:4},{c:B2,n:'eqe',b:4},{c:B2,n:'es',b:4},{c:B2,n:'tri',b:4},{c:['Q','EEE','QE'],b:4,k:1},{c:[...S2,'es','re'],b:4}],
 // melodía: p grados da escala (orde sol mi la do re fa si), n nota nova, l lonxitude, t tonalidade, x salto máximo
 eco_m:[{p:[4,2],l:3,h:'v'},{p:[4,2],l:3,h:'o'},{p:[4,2],n:5,l:3,h:'v'},{p:[4,2],n:5,l:3,h:'o'},{p:[4,2,5],l:4,h:'v'},{p:[4,2,5],l:4,h:'o'},{p:[4,2],n:0,l:3,h:'v'},{p:[4,2],n:0,l:3,h:'o'},{p:[4,2,0,5],l:4,h:'o'},{p:[0,2,4],n:1,l:3,h:'v'},{p:[0,2,4],n:1,l:4,h:'v'},{p:[0,2,4],n:1,l:4,h:'o'},{p:[0,1,2,4,5],l:5,h:'v'},{p:[0,1,2,4,5],l:5,h:'o'},
  {p:[2,4,1],n:3,l:4,h:'v'},{p:[0,1,2,4,5],n:3,l:4,h:'o'},{p:[0,1,2,3,4,5],l:5,h:'o'},{p:[4,5],n:7,l:4,h:'v'},{p:[4,5,7],n:6,l:4,h:'v'},{p:[4,5,7],n:6,l:4,h:'o'},{p:[0,1,2,3,4,5,6,7],l:5,h:'o'},{p:[0,1,2,3,4],l:4,h:'v',t:1},{p:[0,1,2,3,4,5,6,7],l:5,h:'v',t:1},{p:[0,1,2,3,4,5,6,7],l:5,h:'o',t:1},{p:[0,1,2,3,4,5,6,7],l:5,h:'v',t:2},{p:[0,1,2,3,4,5,6,7],l:5,h:'o',t:2},
  {p:[0,1,2,3,4,5,6,7],l:6,h:'v'},{p:[0,1,2,3,4,5,6,7],l:6,h:'f'},{p:[0,1,2,3,4,5,6,7],l:6,h:'o'},{p:[0,1,2,3,4,5,6,7],l:5,h:'v',t:3},{p:[0,1,2,3,4,5,6,7],l:5,h:'o',t:3},{p:[0,1,2,3,4,5,6,7],l:5,h:'v',t:4},{p:[0,1,2,3,4,5,6,7],l:5,h:'o',t:4},{p:[0,1,2,3,4,5,6,7],l:7,h:'f'},{p:[0,1,2,3,4,5,6,7],l:7,h:'o',x:7}],
 ler_m:[{p:[4,2],l:3},{p:[4,2],n:5,l:3},{p:[4,2,5],l:4},{p:[4,2],n:0,l:4},{p:[0,2,4],n:1,l:4},{p:[0,1,2,4,5],l:5},{p:[1,2,4],n:3,l:4},{p:[0,1,2,3,4,5],l:6},{p:[4,5],n:7,l:4},{p:[4,5,7],n:6,l:5},{p:[0,1,2,3,4,5,6,7],l:6},{p:[0,1,2,3,4,5,6,7],l:5,t:1},{p:[0,1,2,3,4,5,6,7],l:5,t:2},{p:[0,1,2,3,4,5,6,7],l:7},{p:[0,1,2,3,4,5,6,7],l:6,t:3},{p:[0,1,2,3,4,5,6,7],l:6,t:4},{p:[0,1,2,3,4,5,6,7],l:7,t:3,x:7}],
 son_m:[{l:3,g:1},{l:3},{l:4,g:1},{l:4},{l:5},{l:6}],
 cal_m:[[2,8],[2,5],[2,5,8],[2,3,5],[2,3,5,8],[2,3,4,5],[2,3,4,5,8],[3,4,5,6],[2,3,4,5,6,8],[2,3,4,5,6,7,8],['2ª m','2ª M'],['3ª m','3ª M'],['2ª m','2ª M','3ª m','3ª M'],['4ª J','4ª A','5ª J'],['3ª M','4ª J','5ª J','6ª M'],['6ª m','6ª M'],['7ª m','7ª M','8ª J'],['2ª m','2ª M','3ª m','3ª M','4ª J','4ª A','5ª J','6ª m','6ª M','7ª m','7ª M','8ª J']]};
const ENTRADA={eco_r:[0,6,18],ler_r:[0,4,9],son_r:[0,2,4],cal_r:[0,2,6],eco_m:[0,8,20],ler_m:[0,5,11],son_m:[0,1,3],cal_m:[0,3,10]};
const CID={};[...CEL,...CC].forEach(c=>CID[c.id]=c);
const FINA=['ssss','ess','sse','es','tri'];
// RESPIRACIÓN: pulsos onde remata cada ciclo (4 en 4 pulsos; 3 e 6 en 6; 4 e 8 en 8). Alí prefírese unha soa figura
const cadPulsos=(beats,m,comp)=>{const o=[];for(let b=comp?beats:m;b<=beats;b+=m)o.push(b-1);return o};
const respira=r=>{const n=ons(r);return cadPulsos(r.beats,r.m,r.comp).reduce((p,b)=>{const k=n.filter(t=>t>=b-.001&&t<b+.999).length;return p*(k<2?1:k===2?.2:.03)},1)};
function genR(st,o={}){const comp=!!st.k,beats=o.beats||st.b,m=st.m||(comp?2:beats===6?3:4),mix=!st.n&&st.c.length>3;
 for(let g=0;;g++){const cells=[];let b=0;while(b<beats){const left=m-b%m,c=CID[pick(st.c)];if(c.n>left)continue;cells.push(c);b+=c.n}
  if(st.n){const nc=CID[st.n],ps=[];let q=0;cells.forEach((c,i)=>{if(c.n===1&&(nc.n===1||(cells[i+1]&&cells[i+1].n===1&&(q%m)+2<=m)))if(i>0||(st.n!=='r'&&st.n!=='re'))ps.push([i,q]);q+=c.n});if(!ps.length)continue;const cd=cadPulsos(beats,m,comp),bo=st.n==='r'?ps:ps.filter(([,q])=>!cd.some(b=>b>=q&&b<q+nc.n)||nc.n>1);if(!bo.length)continue;const i=pick(bo)[0];cells.splice(i,nc.n,nc);if(beats>=8&&R0()<.5&&nc.n===1){const k=pick(bo)[0];if(cells[k]&&cells[k].n===1)cells[k]=nc}}
  const r={cells,beats,m,comp,nw:st.n},fin=cells.filter(c=>FINA.includes(c.id)).length;if(!cells[0].ev.length||cells[0].id==='re')continue;if(g<400&&(ons(r).length<3||new Set(cells.map(c=>c.id)).size<2||fin>(mix?beats/2:beats/4)||cells.filter(c=>c.id==='r').length>beats/4))continue;if(g<400&&R0()>respira(r))continue;return r}}
function mutR(r,st){const k=ons(r).join(),pool=[...st.c,...(st.n?[st.n]:[])].map(i=>CID[i]);for(let g=0;g<600;g++){const cells=[...r.cells],i=ri(cells.length),c=pick(pool);if(c.n!==cells[i].n||c===cells[i]||(i===0&&(!c.ev.length||c.id==='re')))continue;cells[i]=c;const q={...r,cells};if(ons(q).join()!==k&&R0()<=respira(q)+(g>300?1:0))return q}
 for(;;){const q=genR(st);if(ons(q).join()!==k)return q}}
// ---------- notación ----------
const INK='#1b2324',DG={2:'111001111100111',3:'111001111001111',4:'101101111001001',5:'111100111001111',6:'111100111101111',7:'111001010010010',8:'111101111101111',9:'111101111001111',0:'111101101101111',1:'010110010010111'};
function dig(g,s,x,y,k,c){g.fillStyle=c||INK;for(const ch of String(s)){const d=DG[ch];if(d){for(let i=0;i<15;i++)if(d[i]==='1')g.fillRect(x+(i%3)*k,y+(i/3|0)*k,k,k)}else if(ch==='-')g.fillRect(x,y+2*k,3*k,k);else if(ch==='+'){g.fillRect(x,y+2*k,3*k,k);g.fillRect(x+k,y+k,k,3*k)}x+=4*k}}
const bm=(g,rows,x,y,c)=>{g.fillStyle=c||INK;rows.forEach((r,j)=>{for(let i=0;i<r.length;i++)if(r[i]==='#')g.fillRect(x+i,y+j,1,1)})};
const H1=['.####','#####','#####','####.'],H2=['.####','##..#','#..##','####.'],RQ=['#...','.#..','.##.','###.','##..','.#..','..#.','.##.','#...','.#..'],RE=['##..#','####.','...#.','..#..','..#..','.#...'];
// debuxa un ritmo; devolve pos(t) → [x, liña de base] para aliñar as pulsacións do xogador
// pulsos por liña (as lecturas longas din o seu)
const perR=r=>r.per||(r.beats<=4?r.beats:r.beats/2);
function geoR(r,x,y,w,rh){const per=perR(r),gp=r.per?7:0,bw=(w-9-gp*(per/r.m-1))/per;return t=>{let k=Math.floor(t/per+1e-6);if(k<0)k=0;if(k*per>=r.beats)k=Math.ceil(r.beats/per)-1;return[x+(t-k*per)*bw+3+gp*Math.floor((t-k*per)/r.m+1e-6),y+k*rh]}}
function drawR(g,r,x,y,w,rh,o={}){const sig=o.sig!==false?13:0,pos=geoR(r,x+sig,y,w-sig,rh),per=perR(r),base=17;
 if(sig){dig(g,r.comp?6:r.m,x+1,y+4,2);dig(g,r.comp?8:4,x+1,y+15,2)}
 for(let b=r.m;b<=r.beats;b+=r.m){const end=b%per===0||b===r.beats,k=Math.ceil(b/per)-1,X=end?x+w-1:Math.round(pos(b)[0]-(r.per?5:4));g.fillStyle=INK;g.fillRect(X,y+k*rh+6,1,16);if(b===r.beats&&!o.open)g.fillRect(X-3,y+k*rh+6,1,16)}
 let t=0;const u=r.comp?1.5:1;
 r.cells.forEach(c=>{const N=c.ev.map(e=>{const[X,Y]=pos(t+e[0]),d=e[1]*u*(c.tri?1.5:1);return{x:Math.round(X),y:Math.round(Y)+base,d,b:Math.floor(t+e[0]+1e-6)}});
  (c.s||[]).forEach(e=>{const[X,Y]=pos(t+e[0]);bm(g,e[1]===1?RQ:RE,Math.round(X),Math.round(Y)+(e[1]===1?9:11))});
  N.forEach((n,i)=>{const near=(a,b)=>Math.abs(a-b)<.02,col=o.hl===c.id?'#d93a35':INK;bm(g,near(n.d,2)?H2:H1,n.x,n.y,col);g.fillStyle=col;g.fillRect(n.x+4,n.y-12,1,13);if(near(n.d,1.5)||near(n.d,.75))g.fillRect(n.x+7,n.y+1,2,2);
   if(n.d<.99){const nx=N[i+1],pv=N[i-1],jn=a=>a&&a.b===n.b&&a.d<.99&&a.y===n.y;if(jn(nx))g.fillRect(n.x+4,n.y-12,nx.x-n.x+1,2);
    if(!jn(nx)&&!jn(pv)){g.fillRect(n.x+5,n.y-11,1,3);g.fillRect(n.x+6,n.y-9,1,3);g.fillRect(n.x+7,n.y-7,1,3)}
    if(n.d<.3){if(jn(nx)&&nx.d<.3)g.fillRect(n.x+4,n.y-9,nx.x-n.x+1,2);else if(!(jn(pv)&&pv.d<.3))g.fillRect(jn(pv)?n.x+1:n.x+4,n.y-9,4,2)}}});
  if(c.tri)dig(g,3,Math.round((N[0].x+N[2].x)/2)+3,N[0].y-19,1);t+=c.n});return pos}
// ---------- melodía ----------
const KEYS=[{d:0,m:60,s:0},{d:4,m:67,s:1},{d:3,m:65,s:-1},{d:1,m:62,s:2},{d:-1,m:58,s:-2}],MAJ=[0,2,4,5,7,9,11,12],SOL=['Do','Re','Mi','Fa','Sol','La','Si'],ORD=[4,2,5,0,1,3,6,7],SH=[3,0,4,1,5,2,6],FL=[6,2,5,1,4,0,3],mod7=n=>(n%7+7)%7;
const midiOf=(k,d)=>k.m+MAJ[d],diaOf=(k,d)=>k.d+d;
const nameOf=(k,d)=>{const i=mod7(diaOf(k,d));return SOL[i]+(k.s>0&&SH.slice(0,k.s).includes(i)?'♯':k.s<0&&FL.slice(0,-k.s).includes(i)?'♭':'')};
function genM(st,n0){const k=KEYS[st.t||0],pool=[...new Set([...st.p,...(st.n!=null?[st.n]:[])])].sort((a,b)=>a-b),n=n0||st.l,mx=st.x||(st.p.length<4?5:n<5?4:3);
 for(let g=0;;g++){const s=[pick(st.p)];while(s.length<n){const d=s[s.length-1],c=pool.filter(q=>Math.abs(q-d)<=mx&&(q!==d||R0()<.2));s.push(c.length?pick(c):d)}if(new Set(s).size<2)continue;if(g<300&&st.n!=null&&s.filter(q=>q===st.n).length!==1)continue;return{k,pool,d:s,nw:st.n}}}
const CLEF=(()=>{const p=[];const bz=(a,b,c,d)=>{for(let t=0;t<=1;t+=.04){const u=1-t;p.push([0,1].map(i=>u*u*u*a[i]+3*u*u*t*b[i]+3*u*t*t*c[i]+t*t*t*d[i]))}};bz([7,24],[4,24],[4,19],[8,19]);bz([8,19],[13,19],[13,28],[7,28]);bz([7,28],[-1,28],[-1,19],[4,15]);bz([4,15],[9,11],[12,7],[10,2]);bz([10,2],[8,-1],[6,3],[7,9]);bz([7,9],[8,18],[9,26],[9.5,33]);bz([9.5,33],[9.5,38],[3,37],[4,34]);return p})();
function staff(g,x,y,w,k){g.fillStyle='#7d6f5a';for(let i=0;i<5;i++)g.fillRect(x,y+i*6,w,1);g.fillStyle=INK;CLEF.forEach(([a,b])=>g.fillRect(Math.round(x+2+a),Math.round(y-5+b),2,1));g.fillRect(x+6,y+28,3,3);let X=x+19;if(k&&k.s){const up=k.s>0,pos=up?[8,5,9,6,3,7,4]:[4,7,3,6,2,5,1];for(let i=0;i<Math.abs(k.s);i++){const Y=y+24-(pos[i]-0)*3+0;bm(g,up?['.#.#.','.#.##','###..','.#.##','###..','.#.#.']:['#...','#...','#...','###.','#..#','#.#.','##..'],X,y+24-pos[i]*3-(up?3:5));X+=6}}return X}
const HM=['..####.','.######','#######','######.','.####..'];
function drawM(g,mel,x,y,w,o={}){const X=staff(g,x,y,w,mel.k),n=mel.d.length,st=Math.min(22,(x+w-X-4)/n);mel.d.forEach((d,i)=>{if(o.upto!=null&&i>=o.upto)return;const nx=Math.round(X+4+i*st),p=diaOf(mel.k,d)-2,Y=y+24-p*3,c=o.col?o.col(i):INK;for(let q=-2;q>=p;q-=2){g.fillStyle='#7d6f5a';g.fillRect(nx-2,y+24-q*3,11,1)}for(let q=10;q<=p;q+=2){g.fillStyle='#7d6f5a';g.fillRect(nx-2,y+24-q*3,11,1)}bm(g,HM,nx,Y-2,c);g.fillStyle=c;if(p<4)g.fillRect(nx+6,Y-16,1,16);else g.fillRect(nx,Y,1,16)})}
function drawC(g,ds,w,h,c){const mn=Math.min(...ds),mx=Math.max(...ds),X=i=>9+i*(w-18)/(ds.length-1),Y=d=>h-9-(d-mn)*(h-18)/(mx-mn||1);g.fillStyle=c||'#c9601b';for(let i=0;i<ds.length-1;i++){const n=Math.ceil(Math.hypot(X(i+1)-X(i),Y(ds[i+1])-Y(ds[i])));for(let j=0;j<=n;j++)g.fillRect(Math.round(X(i)+(X(i+1)-X(i))*j/n),Math.round(Y(ds[i])+(Y(ds[i+1])-Y(ds[i]))*j/n),2,2)}ds.forEach((d,i)=>{g.fillStyle=INK;disc(g,Math.round(X(i))+1,Math.round(Y(d))+1,4);g.fillStyle='#ffc83d';disc(g,Math.round(X(i))+1,Math.round(Y(d))+1,2)})}
// ---------- compases e intervalos ----------
const MET={'2/4':[3,1,2,1],'3/4':[3,1,2,1,2,1],'6/8':[3,1,1,2,1,1],'5/8':[3,1,1,2,1],'7/8':[3,1,2,1,2,1,1]};
const INT=[['2ª m',1],['2ª M',2],['3ª m',3],['3ª M',4],['4ª J',5],['4ª A',6],['5ª J',7],['6ª m',8],['6ª M',9],['7ª m',10],['7ª M',11],['8ª J',12]],NUM={2:[1,2],3:[3,4],4:[5],5:[7],6:[8,9],7:[10,11],8:[12]};
function genI(s){const a=pick(s);return typeof a==='number'?{ops:s.map(n=>n+'ª'),a:a+'ª',st:pick(NUM[a])}:{ops:s,a,st:INT.find(q=>q[0]===a)[1]}}
// ---------- puntuación do ritmo ----------
function scoreR(exp,taps,tol){const near=exp.map(e=>{let b=null;taps.forEach(t=>{if(b==null||Math.abs(t-e)<Math.abs(b))b=t-e});return b}).filter(d=>d!=null&&Math.abs(d)<.2).sort((a,b)=>a-b),md=near.length>1?near[near.length>>1]:0,sh=Math.max(-.07,Math.min(.09,md)),used=new Set(),ok=[];let s=0;
 exp.forEach((e,i)=>{let b=-1,bd=tol;taps.forEach((t,j)=>{const d=Math.abs(t-sh-e);if(!used.has(j)&&d<=bd){bd=d;b=j}});if(b>=0){used.add(b);ok[i]=1;s+=bd<tol*.65?1:.75}});return{acc:s/Math.max(exp.length,taps.length,1),ok,used,md}}
