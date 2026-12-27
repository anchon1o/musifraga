// ===== LECTURA LONGA: partituras de 2 a 8 compases que trae o cempés (só co Peto) =====
// Aquí nunca hai figuras novas: só se le máis longo co que xa se domina.
Object.assign(TX,{cempes:['Cempés','Centpeus','Ehunzangoa','Ciempiés'],
m_lon:['Lectura longa: se te trabucas, segue co pulso','Lectura llarga: si t\'equivoques, segueix amb la pulsació','Irakurketa luzea: huts eginez gero, jarraitu pultsuarekin','Lectura larga: si te equivocas, sigue con el pulso'],
m_lon2:['A mesma partitura, outra vez. Xa a coñeces','La mateixa partitura, un altre cop. Ja la coneixes','Partitura bera, berriro. Ezagutzen duzu jada','La misma partitura, otra vez. Ya la conoces']});
Object.assign(HIST,{
'0cempes':['cempes',['Eu leo cos pés, e teño moitos. Por iso as miñas partituras son tan longas.','Jo llegeixo amb els peus, i en tinc molts. Per això les meves partitures són tan llargues.','Nik oinekin irakurtzen dut, eta asko ditut. Horregatik dira hain luzeak nire partiturak.','Yo leo con los pies, y tengo muchos. Por eso mis partituras son tan largas.']],
'1cempes':['cempes',['A sombra levou o que se cantaba, pero o escrito quedou. Menos mal que alguén apuntou.','L\'ombra es va endur el que es cantava, però l\'escrit va quedar. Sort que algú ho va apuntar.','Itzalak kantatzen zena eraman zuen, baina idatzita zegoena geratu da. Eskerrak norbaitek apuntatu zuen.','La sombra se llevó lo que se cantaba, pero lo escrito quedó. Menos mal que alguien apuntó.']],
'2cempes':['cempes',['Atopei no chan unha partitura rota. Era dela: quería aprender a nosa canción.','Vaig trobar a terra una partitura trencada. Era seva: volia aprendre la nostra cançó.','Partitura hautsi bat aurkitu nuen lurrean. Harena zen: gure abestia ikasi nahi zuen.','Encontré en el suelo una partitura rota. Era suya: quería aprender nuestra canción.']]});
NOME.lon='cempes';
// b pulsos · m pulsos por compás · k compás de 6/8 (só cando xa se coñece)
PLAN.lon_r=[{b:8,m:4,f:'AA'},{b:8,m:4},{b:12,m:4},{b:16,m:4},{b:12,m:3},{b:16,m:2},{b:24,m:4},{b:8,m:2,k:1},{b:18,m:3},{b:16,m:4},{b:16,m:2,k:1},{b:24,m:3},{b:32,m:4}];
const skLon=h=>h.sk.lon||(h.sk.lon={p:h.sk.ler.p>=9?4:h.sk.ler.p>=4?2:0,ok:0});
// figuras dominadas nos ecos e nas lecturas curtas
function sabidas(){const s=new Set(['q','ee']);['eco','ler'].forEach(k=>PLAN[k+'_r'].slice(0,H().sk[k].p).forEach(x=>{x.c.forEach(i=>s.add(i));if(x.n)s.add(x.n)}));return s}
function genL(st){const S1=sabidas(),comp=!!st.k&&S1.has('EEE'),m=comp?2:st.m,b=st.b,longo=!comp&&(b>16||m===3&&b>12),u=longo?m*2:comp?4:m===2?4:m,n=Math.round(b/u),fino=i=>FINA.includes(i);
 let c;if(comp)c=['Q','EEE',...(S1.has('QE')?['QE']:[])];else{const ex=[...S1].filter(i=>CEL.some(q=>q.id===i)&&!['q','ee','r'].includes(i)&&!(longo&&fino(i)));c=['q','ee',...(S1.has('r')?['r']:[]),...shuf(ex).slice(0,b>=16?3:2)]}
 // frases con forma, para que se lea por grupos e non pulso a pulso
 const forma=st.f||{1:'A',2:'AB',3:'ABA',4:'ABAC',6:'ABACAB'}[n]||'ABAC'.repeat(9).slice(0,n),F={};let cells=[];
 [...forma].forEach(f=>{if(!F[f]){let x,g=0;do x=genR({c,b:u,m,k:comp?1:0},{beats:u});while(Object.values(F).some(y=>ons(y).join()===ons(x).join())&&g++<60);F[f]=x}cells.push(...F[f].cells)});
 // remate claro: a derradeira nota é longa
 let z=cells.length-1;if(cells[z].n===2&&cells[z].id!=='h'){cells.splice(z,1,...(S1.has('h')?[CID.h]:[CID.q,CID.q]));z=cells.length-1}if(cells[z].n===1)cells[z]=CID[comp?'Q':'q'];if(!comp&&S1.has('h')&&cells[z-1]&&cells[z-1].n===1&&cells[z].n===1)cells.splice(z-1,2,CID.h);
 const denso=cells.some(q=>fino(q.id)),per=comp?4:m===3?(denso?3:6):denso||b<=8?4:8;return{cells,beats:b,m,comp,per}}
EX.lon=async o=>rhythm({...o,neu:false,r:o.again||genL(o.st),read:1,longa:1,msg:t(o.again?'m_lon2':'m_lon')});
PEZAS.cempes=a=>{const s=a.s?-1.5:0,f=a.f==null?0:a.f/8*6.283,o=[],Y=i=>21.5+Math.sin(i*1.25+f)*1.3;
 for(let i=0;i<5;i++){const x=4.5+i*4.6,w=Math.sin(f+i*1.6)*1.3;o.push(L('pel',[[x-1,Y(i)+3],[x-1.6+w,29.5]],.75,{t:1}),L('pel',[[x+1.4,Y(i)+3],[x+1.2-w,29.5]],.75,{t:1}))}
 for(let i=0;i<5;i++)o.push(E(i%2?'crema':'verm',4.5+i*4.6,Y(i),3.7,4.1));
 o.push(L('pel',[[26,12+s],[24,5.5+s]],.7,{t:2}),L('pel',[[29,12+s],[31,6+s]],.7,{t:2}),E('verm',27,16.5+s,5.4,5.6));return[...o,...ollo(27,15+s,a.b),X('#7a1f1f',[30,19+s],...(a.s?[[30,20+s],[29,20+s]]:[[29,20+s]]))]};
tools();hub();requestAnimationFrame(loop);
