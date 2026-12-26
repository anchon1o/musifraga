// Arte: sprites por pezas rasterizadas a píxel, con rampas [contorno,sombra,base,luz,brillo]
const RP={
 negro:['#15131f','#262638','#373a52','#525a78','#8390ab'],crema:['#6b4a3d','#c9a98c','#f0ddb8','#fff5da','#ffffff'],verm:['#5a1226','#a3212f','#d93a35','#f4664a','#ffb07a'],
 lar:['#6b2c14','#c9601b','#f3952a','#ffc34d','#ffe9a0'],gris:['#2e3040','#5c6274','#8d95a5','#bcc4cc','#eef2ef'],oliva:['#25340f','#4c6a1c','#7f9a2b','#b2c645','#e3eb86'],
 castan:['#33190f','#6b3a1e','#9c5c2c','#c98744','#eebd74'],cuncha:['#4a1f1c','#96442f','#cf6f3e','#eda055','#ffd58c'],pel:['#4d3a2c','#a58058','#d5b484','#efd9ab','#fff3d2'],
 sapo:['#12332f','#256052','#3d8f68','#6bb977','#b4e08d'],lila:['#2f2145','#5f4a86','#9078b5','#bda8d6','#e8dcf2'],xab:['#1f1416','#40292a','#64443a','#8b6450','#b98d6b'],
 rosa:['#5c2433','#a84f5c','#d98080','#f3aea0','#ffd9c5'],folla:['#10302c','#1f5a3f','#3a8649','#6cb350','#b4da67'],tronco:['#2c1a18','#523126','#7a4c33','#a57346','#cfa264'],pedra:['#2f3546','#56607a','#828da0','#b0bac0','#dfe4dc'],auga:['#1c3f63','#2f6f9a','#4aa3c4','#83d0dc','#d8f5ee'],ouro:['#5b3410','#b06d16','#e9aa25','#ffd95a','#fff6bd']};
const HEX={};const rgb=h=>HEX[h]||(HEX[h]=[1,3,5].map(i=>parseInt(h.substr(i,2),16)));
// pezas: E elipse, P polígono, L liña grosa, X píxel solto
const E=(c,x,y,rx,ry,o={})=>({k:0,c,x,y,rx,ry,...o}),P=(c,p,o={})=>({k:1,c,p,...o}),L=(c,p,r,o={})=>({k:2,c,p,r,...o}),X=(h,...q)=>({k:3,h,q});
function raster(w,h,ps,flip){
 const R=Array(w*h).fill(null),T=new Int8Array(w*h);
 for(const s of ps){const r=RP[s.c]||s.c,m=s.o?[]:null;
  if(s.k===3){for(const[x,y]of s.q){const X0=Math.round(flip?w-1-x:x),i=Math.round(y)*w+X0;if(X0>=0&&X0<w&&y>=0&&y<h){R[i]=[s.h,s.h];T[i]=0}}continue}
  let y0=99,y1=-99;if(s.k===1)s.p.forEach(q=>{y0=Math.min(y0,q[1]);y1=Math.max(y1,q[1])});
  for(let y=0;y<h;y++)for(let sx=0;sx<w;sx++){const x=(flip?w-1-sx:sx)+.0,py=y;let t=-1;
   if(s.k===0){let dx=x-s.x,dy=py-s.y;if(s.a){const c=Math.cos(s.a),n=Math.sin(s.a);[dx,dy]=[dx*c+dy*n,dy*c-dx*n]}const u=dx/s.rx,v=dy/s.ry,d=u*u+v*v;if(d<=1){let nx=u,ny=v;if(s.a){const c=Math.cos(s.a),n=Math.sin(s.a);[nx,ny]=[u*c-v*n,v*c+u*n]}const z=Math.sqrt(1-d),l=(flip?-nx:nx)*-.5+ny*-.68+z*.52;t=l>.9?4:l>.62?3:l>.08?2:1}}
   else if(s.k===1){let c=false;const p=s.p;for(let i=0,j=p.length-1;i<p.length;j=i++){if((p[i][1]>py)!==(p[j][1]>py)&&x<(p[j][0]-p[i][0])*(py-p[i][1])/(p[j][1]-p[i][1])+p[i][0])c=!c}if(c){const v=(py-y0)/(y1-y0||1);t=v<.3?3:v<.72?2:1}}
   else{for(let i=0;i<s.p.length-1;i++){const[a,b]=s.p[i],[c,d]=s.p[i+1],q=Math.max(0,Math.min(1,((x-a)*(c-a)+(py-b)*(d-b))/((c-a)**2+(d-b)**2||1)));if(Math.hypot(x-a-q*(c-a),py-b-q*(d-b))<=s.r)t=2}}
   if(t<0)continue;if(s.t!=null)t=s.t;const i=y*w+sx;R[i]=r;T[i]=t;if(m)m[i]=1}
  if(m)for(let i=0;i<w*h;i++)if(R[i]&&!m[i]&&(m[i-1]||m[i+1]||m[i-w]||m[i+w])){R[i]=r;T[i]=s.o===2?1:0}}
 const c=document.createElement('canvas');c.width=w;c.height=h;const g=c.getContext('2d'),im=g.createImageData(w,h);
 for(let i=0;i<w*h;i++){let q=R[i]&&R[i][T[i]];if(!R[i]){const x=i%w,n=(x>0&&R[i-1])||(x<w-1&&R[i+1])||R[i-w]||R[i+w];if(n)q=n[0]}if(q){const a=rgb(q);im.data.set([a[0],a[1],a[2],255],i*4)}}
 g.putImageData(im,0,0);return c}
const patas=(c,x1,x2,y,f,o={})=>{const a=f==null?0:f/8*6.283,s=(x,p)=>{const u=f==null?0:Math.sin(a+p),l=f==null?0:Math.max(0,Math.cos(a+p));return L(c,[[x,y],[x+u*2.4,y+(29-y)*.55-l],[x+u*3.4,29-l*2.6],[x+u*3.4+2.2,29-l*2.6]],.62)};return[s(x1,3.14),s(x2,0)]};
// a: {f:fase de andar|null, b:pechar ollos, s:cantar}
const ollo=(x,y,b,h='#15131f')=>b?[X(h,[x,y+1],[x+1,y+1],[x+2,y+1])]:[X('#fffdf0',[x,y],[x+2,y+1]),X(h,[x+1,y],[x+2,y],[x,y+1],[x+1,y+1],[x+1,y+2],[x+2,y+2],[x,y+2]),X('#ffffff',[x+1,y])];
const PEZAS={
 peto(a){const h=a.s?2:0,k=a.s?2:0;return[...patas('gris',13,17,24,a.f),P('negro',[[2,28],[8,18],[13,21],[6,29.5]]),L('crema',[[5,27],[8,23]],.5),
  E('crema',15,19.5,6.8,7,{a:.25}),E('verm',12.5,25,3.6,2.4,{a:-.3}),E('negro',11,18,4.8,7.4,{a:.35,o:1}),X('#f0ddb8',[9,15],[10,15],[12,15],[8,18],[9,18],[11,18],[12,18],[7,21],[8,21],[10,21],[11,21],[7,24],[9,24]),
  P('verm',[[14+k,11],[7+k,7],[11+k,6.5],[9+k,2],[14.5+k,3.5],[16+k,.5],[19+k,3],[23+k,5],[24.5+k,8.5],[17+k,9]]),
  E('crema',19+k,10+h*.4,5.6,5.2),P('verm',[[13+k,8],[15+k,4],[20+k,3.4],[24+k,6.5],[19+k,7]],{t:2}),P('negro',[[13+k,12],[19+k,12.4],[24+k,12.5],[22+k,14.6],[15+k,15.6]]),
  P('gris',[[24+k,8.6],[31,11+h],[31,12+h],[24+k,12.6]]),...ollo(19+k,8,a.b)]},
 merlo(a,pega){const c='negro',k=a.s?-1:0;return[...patas('lar',13,17,24,a.f),P(c,pega?[[9,16],[0,24],[1,28],[11,22]]:[[9,15],[1,9],[1,13],[8,22]]),
  E(c,14.5,19,8,6.8,{a:-.18}),...(pega?[E('crema',17,21.5,5,4.4)]:[]),E(c,11.5,18.6,5.8,4.4,{a:.38,o:2}),L(pega?'auga':['#15131f','#15131f','#4a5372'],[[8,20],[13,21.6]],.5),L(['','','#4a5372'],[[9,17],[14,18.6]],.5),
  E(c,20,11+k,5.6,5.4),...(a.s?[P(pega?'gris':'lar',[[24,8],[30.5,5],[26,10.5]]),P(pega?'gris':'lar',[[24,11],[30,12.5],[24,13]])]:[P(pega?'gris':'lar',[[24.5,9],[31,11.6],[24.5,13]])]),
  ...(pega?[]:[X('#f3952a',[20,8+k],[21,8+k],[22,8+k],[19,9+k],[19,10+k],[23,9+k],[23,10+k],[20,12+k],[21,12+k],[22,12+k],[19,11+k],[23,11+k])]),...ollo(20,9+k,a.b)]},
 pega(a){return PEZAS.merlo(a,1)},
 grilo(a){const s=a.s?1.6:0,f=a.f==null?0:Math.sin(a.f/8*6.283);return[L('oliva',[[25,17],[27,9],[31,5]],.4,{t:1}),L('oliva',[[23,16],[22,8],[25,3]],.4,{t:1}),L('oliva',[[20,23],[21+f,26],[23+f,29]],.6,{t:1}),L('oliva',[[15,24],[15-f,27],[17-f,29]],.6,{t:1}),
  E('oliva',14,21.5,9.5,4.3,{a:.06}),X('#4c6a1c',[8,23],[8,24],[11,24],[11,25],[14,24],[14,25],[17,24]),P('castan',[[3,19-s],[10,15-s],[19,16.5],[20,21],[8,22]],{o:1}),L(['','#6b3a1e'],[[6,20-s],[18,18.5]],.4,{t:1}),L(['','#6b3a1e'],[[9,17-s],[17,17]],.4,{t:1}),
  E('oliva',22.5,19,4.6,5),E('oliva',18.5,19.6,2.4,4.2,{t:3}),P('oliva',[[13,23],[5,11],[7,9],[10,11],[18,22]],{o:1}),L('oliva',[[6,11],[3+f,21],[1+f,28.5],[4+f,28.5]],.7,{t:1}),...ollo(22,17,a.b),X('#25340f',[24,22],[25,21])]},
 caracol(a){const s=a.s?-2:0,f=a.f==null?0:Math.sin(a.f/8*6.283);return[P('pel',[[1,29.5],[7,25],[20,24],[21,18+s],[25,15+s],[29,18+s],[28,24],[30-f,29.5]]),L('pel',[[23,17+s],[21.5,9+s]],.7,{t:2}),L('pel',[[26.5,17+s],[28,9.5+s]],.7,{t:2}),E('pel',21.5,8+s,1.6,1.6),E('pel',28,8.5+s,1.6,1.6),X('#2b1b22',[22,8+s],[28,8+s]),
  E('cuncha',12,16,9.8,9.6,{o:1}),L('cuncha',[[21,18],[18,23.5],[11,24],[5.5,19],[6,12.5],[11,9.6],[16,11.5],[17.5,16],[14.5,19.6],[11,18.6],[10.4,15.4],[13,14.6]],.55,{t:0}),X('#ffd58c',[8,10],[9,9],[10,8]),
  X('#a58058',[5,28],[9,28],[13,28],[17,28],[21,28]),X('#4d3a2c',a.b?[25,20+s]:[26,21+s],[27,20+s]),X('#e88f7a',[24,21+s])]},
 sapo(a){const s=a.s?1:0,f=a.f==null?0:Math.max(0,Math.sin(a.f/8*6.283))*2.5;return[E('sapo',7,24-f,5.5,5),L('sapo',[[4,29-f],[10,29-f]],.9,{t:1}),E('sapo',15,21-f,10.5,7.6),E('crema',18,24.5-f,7,4.2+s,{}),...(s?[E('rosa',22,21,6.4,6.2,{o:1})]:[]),
  E('sapo',12.5,12.8-f,3.6,3.6,{o:2}),E('sapo',22,12.8-f,3.6,3.6,{o:2}),E('sapo',17.5,16.6-f,8.4,4.6),...(a.b?[L('sapo',[[11,13-f],[14,13-f]],.4,{t:0}),L('sapo',[[21,13-f],[24,13-f]],.4,{t:0})]:[E('ouro',13,12.4-f,2.4,2.2),E('ouro',22.6,12.4-f,2.4,2.2),X('#12332f',[12,12-f],[13,12-f],[14,12-f],[22,12-f],[23,12-f],[24,12-f])]),
  L('sapo',[[11,18.6-f],[15,20-f],[21,20-f],[25,18-f]],.45,{t:0}),X('#12332f',[17,15-f],[19,15-f]),X('#256052',[6,17-f],[7,17-f],[8,20-f],[5,21-f],[10,21-f],[11,17-f]),X('#b4e08d',[7,16-f],[9,19-f]),
  L('sapo',[[12,26-f],[11,29-f],[14,29-f]],1,{t:1}),L('sapo',[[23,26-f],[23,29-f],[26,29-f]],1,{t:2})]},
 avelaina(a){const q=a.f!=null?Math.abs(Math.cos(a.f/8*6.283)):a.s?.55:1,g=x=>16+(x-16)*(.45+.55*q),W=(p)=>[P('lila',p.map(([x,y])=>[g(x),y])),P('lila',p.map(([x,y])=>[g(32-x),y]))];
  return[...W([[16,16],[22,17],[27,21],[25,27],[21,28],[17,23]]),...W([[16,15],[20,8],[28,4],[31,7],[30,14],[25,19],[18,18]]),E('ouro',g(25.5),11,2.8*q+.5,2.8),E('ouro',g(6.5),11,2.8*q+.5,2.8),E('negro',g(25.5),11,1.5*q+.3,1.5),E('negro',g(6.5),11,1.5*q+.3,1.5),
  L('lila',[[g(20),20],[g(26),17]],.45,{t:4}),L('lila',[[g(12),20],[g(6),17]],.45,{t:4}),E('crema',16,20,2.9,6,{o:1}),X('#c9a98c',[14,20],[16,21],[18,20],[15,23],[17,23]),E('crema',16,12.5,4,3.8,{o:1}),L('castan',[[14,9],[11,4],[8,3]],.5),L('castan',[[18,9],[21,4],[24,3]],.5),L('castan',[[11,6],[9,6]],.4),L('castan',[[21,6],[23,6]],.4),
  ...(a.b?[X('#2f2145',[13,13],[14,13],[18,13],[19,13])]:[X('#2f2145',[13,11],[14,11],[13,12],[14,12],[13,13],[14,13],[18,11],[19,11],[18,12],[19,12],[18,13],[19,13]),X('#ffffff',[13,11],[18,11])])]},
 xabaril(a){const f=a.f==null?0:Math.sin(a.f/8*6.283)*3,k=a.s?-3:0,leg=(x,d,t)=>P('xab',[[x-3,29],[x+4,29],[x+2.5+d,36],[x+2.5+d,41.5],[x-2+d,41.5],[x-2+d,36]],{t});
  const cr=[];for(let i=0;i<9;i++){const x=6+i*3.6,y=15.5-Math.sin(i/8*2.6)*6.5;cr.push([x-1.6,y+4],[x-1.8,y-2.8])}
  return[leg(12,-f,1),leg(30,f,1),L('xab',[[4,20],[1,24],[2,28]],.8),P('xab',[...cr,[40,14],[36,24],[6,24]],{t:0}),E('xab',19,24,16.5,11.5),E('xab',31,22,10.5,11),leg(9,f,2),leg(26,-f,2),
  L('castan',[[12,20],[15,19]],.5),L('castan',[[17,25],[21,24]],.5),L('castan',[[10,27],[13,26]],.5),L('castan',[[23,17],[26,16]],.5),
  P('xab',[[31,14+k],[29,6+k],[37,10+k],[38,16+k]],{o:1}),P('rosa',[[32.5,12+k],[31.4,9+k],[35.5,11.6+k]],{t:1}),E('xab',38,22+k,8,8.2,{o:1}),P('xab',[[40,17+k],[49,23+k],[49,31+k],[38,31+k]]),E('rosa',48,27+k,2.8,4.2),X('#5c2433',[48,25+k],[49,25+k],[48,29+k],[49,29+k]),
  ...(a.s?[P('verm',[[37,30+k],[47,31+k],[42,36+k]],{t:1})]:[]),P('crema',[[40,32+k],[41,25+k],[43.5,22+k],[43,27+k],[45,32+k]],{o:1}),
  P('ouro',[[34,13+k],[33,7+k],[36.5,10+k],[39,5+k],[41,10+k],[45,8+k],[43,14.5+k]],{o:1}),X('#d93a35',[38,12+k],[39,12+k]),
  ...(a.b?[X('#1f1416',[39,20+k],[40,20+k],[41,20+k])]:[X('#ffd95a',[39,19+k],[40,19+k],[41,19+k],[39,20+k]),X('#1f1416',[40,20+k],[41,20+k],[38,18+k],[39,18+k],[40,17+k],[41,17+k])])]}};
// ás abertas para voar: 0 arriba, 1 abaixo
const ALA=(c,c2)=>i=>i?[P(c,[[8,16],[3,25],[5,30],[11,29],[18,19]],{o:1}),P(c2,[[8,20],[6,26],[11,26],[14,20]],{t:3})]:[P(c,[[9,19],[1,9],[2,3],[8,2],[14,8],[18,17]],{o:1}),P(c2,[[9,15],[5,8],[8,6],[13,12]],{t:3})];
const AVES={peto:ALA('negro','crema'),merlo:ALA('negro','gris'),curuxa:ALA('castan','pel'),pega:ALA('negro','auga')};
const SP={};
function sprite(n){if(SP[n])return SP[n];const big=n==='xabaril',w=big?52:34,h=big?44:32,o={w,h,F:[{},{}]};for(const fl of[0,1]){const m=(k,a)=>o.F[fl][k]=raster(w,h,PEZAS[n]({f:null,...a}).map(z=>z),fl);m('i',{});m('b',{b:1});m('s',{s:1});for(let i=0;i<8;i++)m('w'+i,{f:i});if(AVES[n])[0,1].forEach(i=>o.F[fl]['v'+i]=raster(w,h,[...PEZAS[n]({f:null}),...AVES[n](i)],fl));const s=o.F[fl].i,c=document.createElement('canvas');c.width=w;c.height=h;const g=c.getContext('2d');g.drawImage(s,0,0);g.globalCompositeOperation='source-in';g.fillStyle='#fffdf0';g.fillRect(0,0,w,h);o.F[fl].x=c}return SP[n]=o}
// debuxa cos pés en (x,y); fr: i b s x w0..7; res: respiración (só a metade superior)
function put(g,n,fr,left,x,y,res){const s=sprite(n),im=s.F[left?1:0][fr],X0=Math.round(x-s.w/2),Y=Math.round(y-s.h+(n==='xabaril'?2:2));if(res){const c=Math.round(s.h*.66);g.drawImage(im,0,c,s.w,s.h-c,X0,Y+c,s.w,s.h-c);g.drawImage(im,0,0,s.w,c,X0,Y+1,s.w,c)}else g.drawImage(im,X0,Y)}
const IC={
 loita:()=>[L('gris',[[2,2],[11,11]],1),L('gris',[[13,2],[4,11]],1),L('castan',[[1,10],[5,14]],.8),L('castan',[[10,14],[14,10]],.8),E('ouro',2,14,1.2,1.2),E('ouro',13,14,1.2,1.2)],
 elite:()=>[P('ouro',[[1,13],[1,3],[5,7],[7.5,1],[10,7],[14,3],[14,13]]),X('#d93a35',[7,9],[8,9],[7,10],[8,10]),X('#4aa3c4',[4,11],[11,11])],
 cofre:()=>[P('castan',[[1,6],[3,2],[12,2],[15,6],[15,14],[1,14]]),L('ouro',[[1,7],[14,7]],.8),P('ouro',[[6,6],[10,6],[10,11],[6,11]],{o:1}),X('#33190f',[7,8],[8,8],[7,9])],
 fonte:()=>[P('auga',[[7.5,0],[12,8],[4,8]]),E('auga',7.5,9.5,4.8,4.6),X('#d8f5ee',[5,9],[5,10],[6,11])],
 tenda:()=>[E('ouro',7.5,8,6.4,6.4),E('ouro',7.5,8,4.2,4.2,{o:2,t:2}),L('ouro',[[7.5,6],[7.5,10]],.8,{t:0})],
 xefe:()=>[E('xab',7.5,8,6.5,6),P('xab',[[2,5],[1,0],[6,3]]),P('xab',[[13,5],[14,0],[9,3]]),E('rosa',7.5,10.5,3.2,2.2,{o:1}),P('crema',[[2.5,13],[2.5,8],[5,12.5]]),P('crema',[[12.6,13],[12.6,8],[10,12.5]]),X('#ffd95a',[4,6],[5,6],[10,6],[11,6])],
 semente:()=>[E('ouro',7.5,9,4,5.4),P('ouro',[[4,8],[7.5,1],[11,8]]),L('castan',[[7,4],[7,12]],.4)],
 cuncha:()=>[P('rosa',[[7.5,14],[1,7],[3,3],[7.5,1],[12,3],[14.5,7]]),L('rosa',[[7.5,13],[4,3]],.4,{t:1}),L('rosa',[[7.5,13],[7.5,2]],.4,{t:1}),L('rosa',[[7.5,13],[11,3]],.4,{t:1}),P('rosa',[[4,14.5],[7.5,11],[11,14.5]])],
 metro:()=>[P('castan',[[5,1],[10,1],[14,14.5],[1,14.5]]),P('crema',[[6,3],[9,3],[11,11],[4,11]],{t:2}),L('negro',[[7.5,11],[11,3]],.5,{t:0}),E('ouro',10,6,1.3,1.3)],
 pluma:()=>[P('ouro',[[2,13],[3,6],[8,1],[14,1],[12,7],[6,12]]),L('ouro',[[1,14],[11,4]],.5,{t:0}),L('ouro',[[8,10],[11,8]],.3,{t:1})],
 cortiza:()=>[P('tronco',[[2,2],[13,2],[14,8],[7.5,15],[1,8]]),L('tronco',[[5,3],[5,10]],.5,{t:0}),L('tronco',[[9,3],[10,10]],.5,{t:0}),P('folla',[[8,6],[13,3],[12,8]],{o:1})],
 mel:()=>[E('ouro',7.5,9,6,5.6),P('castan',[[3,1],[12,1],[12,5],[3,5]],{o:1}),X('#fff6bd',[4,8],[4,9],[5,7]),P('lar',[[9,5],[11,5],[11,10],[9,9]],{t:1})],
 barra:()=>[P('crema',[[0,1],[15,1],[15,15],[0,15]],{t:2}),L('negro',[[12,3],[12,13]],1,{t:0}),L('negro',[[9,3],[9,13]],.3,{t:0}),X('#15131f',[6,6],[5,6],[6,7],[5,7],[6,10],[5,10],[6,11],[5,11])],
 abela:()=>[E('castan',7.5,9.5,5.4,5),P('folla',[[1,7],[4,1],[7,4],[9,1],[14,6],[12,8],[3,8]])],
 calderon:()=>[E('ouro',7.5,10,7,7.6),E('noite',7.5,11,4.6,5.2),P('noite',[[0,11],[15,11],[15,16],[0,16]]),E('ouro',7.5,10.4,1.7,1.7)],
 acento:()=>[L('verm',[[2,3],[13,7.5],[2,12]],1.5)],
 saco:()=>[E('pel',7.5,10,6,5),P('pel',[[4,7],[3,1],[12,1],[11,7]]),L('castan',[[4,5],[11,5]],.7),X('#b06d16',[7,9],[8,9],[7,10],[8,10],[7,11],[8,11])],
 vida:()=>[E('verm',4.8,5.6,4,3.9),E('verm',10.2,5.6,4,3.9),P('verm',[[1,7],[14,7],[7.5,14.6]],{t:2}),X('#ffb07a',[3,4],[4,4],[3,5])],
 oido:()=>[E('rosa',8,6,5.4,5.4),P('rosa',[[4,7],[12,8],[8,15],[5,14]]),L('rosa',[[5,6],[8,3],[11,6],[8,9],[8,11]],.6,{t:0})],
 calma:()=>[P('folla',[[1,14],[2,5],[8,1],[14,1],[14,7],[9,13]]),L('folla',[[1,14],[12,3]],.5,{t:0})],
 sorte:()=>[...[[4.5,4.5],[10.5,4.5],[4.5,10],[10.5,10]].map(q=>E('folla',...q,3.4,3.2,{o:2})),L('folla',[[8,8],[11,15]],.5,{t:1})],
 son:()=>[P('negro',[[1,5],[4,5],[9,1],[9,14],[4,10],[1,10]],{t:1}),L('negro',[[11,5],[12,7.5],[11,10]],.6,{t:1}),L('negro',[[13,3],[14.4,7.5],[13,12]],.5,{t:1})],
 mudo:()=>[P('negro',[[1,5],[4,5],[9,1],[9,14],[4,10],[1,10]],{t:1}),L('verm',[[10,5],[14,10]],.7),L('verm',[[14,5],[10,10]],.7)]};
RP.noite=['#16302f','#16302f','#16302f','#16302f','#16302f'];
const icC={};const icon=n=>icC[n]||(icC[n]=raster(16,16,IC[n](),0));
function icEl(n,s=2){const c=document.createElement('canvas');c.width=c.height=16;c.getContext('2d').drawImage(icon(n),0,0);c.style.width=c.style.height=16*s+'px';return c}
// Escenario: tres ambientes (día, solpor, noite)
const AMB=[{ceo:'#8fd0d8',nube:['#c9ebe4','#f4fbee'],lon:'#6fb3a8',med:'#3f8a72',chan:'#69ac4c',chan2:'#5a9b45',chan3:'#8cc75a',cam:'#cfa56a',cam2:'#b3864f',f:['#10302c','#1f5a3f','#3a8649','#6cb350','#b4da67']},
 {ceo:'#f2a56b',nube:['#f7c388','#ffe2ac'],lon:'#c5705f',med:'#7c4a5c',chan:'#a98a3c',chan2:'#957536',chan3:'#cbab4e',cam:'#d99b62',cam2:'#b87848',f:['#3b1a26','#7a2f2c','#b9512d','#e0843a','#f7bf5f']},
 {ceo:'#27375f',nube:['#33487a','#46619a'],lon:'#2a4a6b',med:'#1f3d57',chan:'#2f6a68',chan2:'#285d5f',chan3:'#458a7b',cam:'#6f7f94',cam2:'#59687f',f:['#0d1c30','#173a50','#235a66','#37837d','#74b89a']}];
function rnd(s){return()=>{s|=0;s=s+0x6D2B79F5|0;let t=Math.imul(s^s>>>15,1|s);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296}}
const trC={};
function tree(w,v){const k=w+'_'+v;if(trC[k])return trC[k];const r=rnd(v*77+5),f=AMB[w].f,ps=[P('tronco',[[17,30],[23,30],[24,42],[27,46],[13,46],[16,42]]),L('tronco',[[19,34],[19,43]],.5,{t:3})];
 const lob=[];for(let i=0;i<15;i++){const a=i/15*6.28,d=i%3===0?5:10.5;lob.push([20+Math.cos(a)*d*1.15,18+Math.sin(a)*d*.95,5+r()*2.4])}lob.sort((a,b)=>b[1]-a[1]);
 ps.push(E(f,20,19,14,13,{t:1}));lob.forEach(([x,y,q])=>ps.push(E(f,x,y,q+.8,q*.86)));for(let i=0;i<6;i++){const x=11+r()*14,y=8+r()*13;ps.push(X(f[4],[x,y],[x+1,y],[x-1,y+1]))}
 for(let i=0;i<7;i++){const x=12+r()*18,y=16+r()*12;ps.push(X(f[1],[x,y],[x+1,y],[x+2,y+1]))}return trC[k]=raster(41,48,ps,0)}
function matas(g,w,W,y0,H,r,n){const A=AMB[w];for(let i=0;i<n;i++){const x=r()*W|0,y=y0+r()*(H-y0)|0,q=r();if(q<.62){g.fillStyle=q<.3?A.chan3:A.chan2;g.fillRect(x,y,1,3);g.fillRect(x+2,y-1,1,4);g.fillRect(x+4,y+1,1,2)}else if(q<.72){g.fillStyle=['#f8edc9','#f4664a','#ffd95a'][r()*3|0];g.fillRect(x,y-1,1,3);g.fillRect(x-1,y,3,1);g.fillStyle='#b06d16';g.fillRect(x,y,1,1)}else{g.fillStyle=A.chan2;g.fillRect(x,y,5,1);g.fillRect(x+1,y+1,3,1)}}}
function sceneFight(w,W,H,seed){const c=document.createElement('canvas');c.width=W;c.height=H;const g=c.getContext('2d'),A=AMB[w],r=rnd(seed),G=H-26;g.fillStyle=A.ceo;g.fillRect(0,0,W,H);
 if(w===2){g.fillStyle='#f8edc9';disc(g,W*.5|0,24,9);g.fillStyle=A.ceo;disc(g,(W*.5|0)+4,21,8);g.fillStyle='#dfe9e4';for(let i=0;i<26;i++)g.fillRect(r()*W|0,r()*G*.6|0,1,1)}else if(w===1){g.fillStyle='#ffe28a';disc(g,W*.6|0,G-26,13)}
 for(let i=0;i<W/60+1;i++){const x=i*66+r()*20|0,y=12+r()*20|0;g.fillStyle=A.nube[0];[[0,0,6],[9,-3,8],[19,0,6]].forEach(q=>cap(g,x+q[0],y+q[1]+2,q[2],y+4));g.fillStyle=A.nube[1];[[-1,-1,5],[8,-4,7],[18,-1,5]].forEach(q=>cap(g,x+q[0],y+q[1]+2,q[2],y+2))}
 for(let x=0;x<W;x++){const y=G-20+Math.sin(x*.045+seed)*6+Math.sin(x*.11)*2|0;g.fillStyle=A.lon;g.fillRect(x,y,1,H)}
 for(let i=0;i<W/9;i++){const x=i*9+r()*5|0,q=6+r()*5|0;g.fillStyle=A.med;disc(g,x,G-7-r()*5|0,q)}g.fillStyle=A.med;g.fillRect(0,G-6,W,30);
 for(let i=0;i<W/34+1;i++){const x=i*38-14+r()*10|0;if(Math.abs(x+20-W/2)<W*.17&&W>110)continue;g.drawImage(tree(w,i%4),x,G-41)}
 g.fillStyle=A.chan;g.fillRect(0,G+2,W,H);g.fillStyle=A.chan3;for(let x=0;x<W;x++)g.fillRect(x,G+2-(x*7%5===0?2:x%3===0?1:0),1,2);g.fillStyle=A.cam;g.fillRect(0,G+10,W,9);g.fillStyle=A.cam2;g.fillRect(0,G+18,W,2);for(let i=0;i<W/9;i++)g.fillRect(r()*W|0,G+12+r()*5|0,3,1);matas(g,w,W,G+20,H,r,W/9);return c}
function disc(g,x,y,q){for(let i=-q;i<=q;i++){const d=Math.sqrt(q*q-i*i)|0;g.fillRect(x-d,y+i,d*2+1,1)}}
function cap(g,x,y,q,b){for(let i=-q;i<=0;i++){if(y+i>b)break;const d=Math.sqrt(q*q-i*i)|0;g.fillRect(x-d,y+i,d*2+1,1)}g.fillRect(x-q,y,q*2+1,Math.max(0,b-y))}

// ===== Mundo continuo: claros escavados na fraga, unidos por camiños. Versión en cor e versión "sen voz" (gris) =====
const CW=200,CH=190,MG=44,cellX=c=>MG+(c%3)*CW+CW/2,cellY=c=>MG+30+(c/3|0)*CH+CH/2,WW=MG*2+3*CW,WH=MG*2+30+4*CH,Q4=4;
function mata(w,v){const k='m'+w+v;if(trC[k])return trC[k];const r=rnd(v*31+9),f=AMB[w].f,ps=[];for(let i=0;i<6;i++)ps.push(E(f,5+i*2.6,9-Math.sin(i/5*3.1)*3-r()*1.5,3.6+r(),3.4+r()*.8));ps.push(E(f,8,7,4,3.4),X(f[4],[7,5],[8,4],[12,5]));if(v===2)ps.push(X('#f4664a',[6,8],[12,9],[15,8]));return trC[k]=raster(24,16,ps,0)}
const rioY=(sd,x)=>(cellY(6)+cellY(9))/2+Math.sin(x*.02+sd)*4+Math.sin(x*.047)*2;
function buildWorld(w,seed,links,rio){const wet=(x,y)=>rio&&Math.abs(y-rioY(seed,x))<13;const r=rnd(seed),mw=WW/Q4|0,mh=WH/Q4|0,M=new Uint8Array(mw*mh),dot=(x,y,q)=>{for(let j=Math.floor((y-q)/Q4);j<=(y+q)/Q4;j++)for(let i=Math.floor((x-q)/Q4);i<=(x+q)/Q4;i++)if(i>0&&j>0&&i<mw&&j<mh&&(i*Q4+2-x)**2+(j*Q4+2-y)**2<=q*q)M[j*mw+i]=1};
 for(let c=0;c<12;c++){const cx=cellX(c),cy=cellY(c),rx=70+r()*10,ry=58+r()*9,a1=r()*6,a2=r()*6;for(let y=cy-84;y<cy+84;y+=Q4)for(let x=cx-94;x<cx+94;x+=Q4){const u=Math.abs(x-cx)/rx,v=Math.abs(y-cy)/ry,an=Math.atan2(y-cy,x-cx);if(u**2.5+v**2.5<1+.16*Math.sin(an*3+a1)+.09*Math.sin(an*5+a2))M[(y/Q4|0)*mw+(x/Q4|0)]=1}}
 const cam=[];links.forEach(([a,b])=>{const x0=cellX(a),y0=cellY(a),x1=cellX(b),y1=cellY(b),am=(r()-.5)*16;for(let t=0;t<=1;t+=.02){const s=Math.sin(t*6.28)*am,x=x0+(x1-x0)*t+(y1!==y0?s:0),y=y0+(y1-y0)*t+(x1!==x0?s:0);dot(x,y,19);cam.push([x,y])}});
 const open=(x,y)=>x>0&&y>0&&x<WW&&y<WH&&M[(y/Q4|0)*mw+(x/Q4|0)]===1;
 const c=document.createElement('canvas');c.width=WW;c.height=WH;const g=c.getContext('2d'),A=AMB[w];g.fillStyle=A.f[1];g.fillRect(0,0,WW,WH);
 for(const[q,cl]of[[15,A.chan2],[11,A.chan]]){g.fillStyle=cl;for(let j=1;j<mh-1;j++)for(let i=1;i<mw-1;i++)if(M[j*mw+i]){if(M[j*mw+i-1]&&M[j*mw+i+1]&&M[j*mw+i-mw]&&M[j*mw+i+mw])g.fillRect(i*Q4-1,j*Q4-1,Q4+2,Q4+2);else disc(g,i*Q4+2,j*Q4+2,q)}}
 for(const s of[0,1])cam.forEach(([x,y],i)=>{g.fillStyle=s?A.cam:A.cam2;const q=7+Math.sin(i*.9)*1.2|0;disc(g,x|0,(y|0)+(s?0:1),s?q-1:q)});
 g.fillStyle=A.cam2;cam.forEach(([x,y],i)=>{if(i%7===0)g.fillRect(x-4+r()*8|0,y-3+r()*6|0,2,1)});
 for(let i=0;i<900;i++){const x=r()*WW|0,y=r()*WH|0;if(!open(x-5,y)||!open(x+6,y+4)||!open(x,y-4)||cam.some(q=>Math.abs(q[0]-x)<9&&Math.abs(q[1]-y)<8))continue;const q=r();if(q<.66){g.fillStyle=q<.33?A.chan3:A.chan2;g.fillRect(x,y,1,3);g.fillRect(x+2,y-1,1,4);g.fillRect(x+4,y+1,1,2)}else if(q<.76){g.fillStyle=['#f8edc9','#f4664a','#ffd95a'][r()*3|0];g.fillRect(x,y-1,1,3);g.fillRect(x-1,y,3,1);g.fillStyle='#b06d16';g.fillRect(x,y,1,1)}else{g.fillStyle=A.chan2;g.fillRect(x,y,5,1);g.fillRect(x+1,y+1,3,1)}}
 if(rio){const C=[['#1c4a63','#2f7fa6','#4aa3c4','#a8e2e6'],['#5a2f52','#96567a','#c98084','#f7cf9a'],['#0f2440','#1d4a70','#2c6b8f','#7fc4d6']][w];for(let X=0;X<WW;X++){const y=Math.round(rioY(seed,X));g.fillStyle=A.cam2;g.fillRect(X,y-13,1,26);g.fillStyle=C[0];g.fillRect(X,y-11,1,22);g.fillStyle=C[1];g.fillRect(X,y-9,1,20);g.fillStyle=C[2];g.fillRect(X,y-5,1,11)}g.fillStyle=C[3];for(let i=0;i<110;i++){const X=r()*WW|0;g.fillRect(X,rioY(seed,X)-8+r()*16|0,3+r()*5|0,1)}
  links.forEach(([p,q])=>{if(Math.abs(p-q)!==3||Math.min(p,q)<6)return;const X=cellX(p)|0,y=rioY(seed,X)|0;if(Math.abs((rio.tr||-99)-X)<3)return;g.fillStyle='#2c1a18';g.fillRect(X-15,y-16,30,33);for(let k=0;k<6;k++){g.fillStyle=k%2?'#a57346':'#b98450';g.fillRect(X-14,y-15+k*5,28,4);g.fillStyle='#7a4c33';g.fillRect(X-14,y-12+k*5,28,1)}g.fillStyle='#cfa264';g.fillRect(X-16,y-17,3,34);g.fillRect(X+13,y-17,3,34)})}
 const T=[];for(let y=0;y<WH+46;y+=11)for(let x=-6+((y/11)&1)*8;x<WW+12;x+=16){const X=x+r()*6,Y=y+r()*5,o=(a,b)=>open(X+a,Y+b)||wet(X+a,Y+b);if(o(0,0)||o(-5,-3)||o(5,-3))continue;if([[-9,-8],[9,-8],[-13,-26],[13,-26],[0,-38],[0,-18],[-9,-36],[9,-36]].some(q=>o(...q)))T.push([X,Y,1]);else T.push([X,Y,0])}
 T.sort((a,b)=>a[1]-b[1]).forEach(([x,y,m])=>m?g.drawImage(mata(w,r()*4|0),x-12|0,y-11|0):g.drawImage(tree(w,r()*4|0),x-20|0,y-44|0));
 const cc=document.createElement('canvas');cc.width=WW;cc.height=WH;const h=cc.getContext('2d'),im=g.getImageData(0,0,WW,WH),d=im.data,tb=w===2?[.8,.88,1.02]:[.88,.93,.96];for(let i=0;i<d.length;i+=4){const l=d[i]*.3+d[i+1]*.55+d[i+2]*.15;for(let k=0;k<3;k++)d[i+k]=(d[i+k]*.2+l*.8)*tb[k]}h.putImageData(im,0,0);
 return{cor:c,vis:cc,open}}
const ARCO=o=>raster(48,46,[P('pedra',[[2,45],[3,16],[13,14],[14,45]]),P('pedra',[[34,45],[34,14],[44,16],[45,45]]),P('pedra',[[1,17],[5,6],[16,1],[32,1],[42,6],[47,17],[36,18],[30,12],[18,12],[12,18]],{o:1}),X('#56607a',[6,24],[7,24],[8,24],[5,33],[6,33],[38,27],[39,27],[40,27],[41,36],[42,36],[20,4],[20,5],[28,4],[28,5]),X('#6cb350',[3,16],[4,15],[5,15],[4,16],[42,15],[43,16],[44,16],[6,14]),...(o?[]:[14,20,26,32].map(x=>L('tronco',[[x+1,16],[x+1,45]],2.2)).concat([L('tronco',[[13,26],[35,24]],1.4,{t:3}),L('tronco',[[13,37],[35,38]],1.4,{t:3})]))],0);
IC.voz=()=>[E('ouro',5,12,3.6,2.8,{a:-.4}),L('ouro',[[8,11],[8,2]],.8),P('ouro',[[8,1],[14,4],[14,8],[8,5]])];
