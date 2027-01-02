// mesazhi: e dergon, ose e fshin (dhe tjetri po ashtu)
const O1=[[0,'22:10'],[5.4,'22:12'],[9,'22:40'],[14.2,'23:05'],[19.8,'00:30']],O2=[[0,'22:10'],[6,'22:40'],[9.2,'23:20'],[14.6,'23:55'],[19.8,'00:30']];
const Q='po mendoja për ty';
const shk=(t,l)=>{for(const[a,s,b]of l)if(t>=a&&t<b+.8){const n=t<b?Math.floor((t-a)*13):Math.floor(s.length*(1-(t-b)/.7));return(s.slice(0,cl(n,0,s.length))||' ')+(Math.floor(t*4)%2?'|':' ')}return''};
const vesh=(x,y)=>`<g transform="translate(${x},${y}) rotate(-12)"><rect x="-22" y="-44" width="44" height="88" rx="10" fill="${INK}"/><rect x="-15" y="-35" width="30" height="70" rx="4" fill="#DDF6FF"/></g>`;
const dh=(t,o,col,hair)=>divP+body(500,510,{col,hair,look:8,lh:[440,470],rh:[596,440],...o})+divM+phone(632,404,8,t);
const pg=(s,x,y,z)=>!s?'':z>60?`<g transform="translate(${x},${y}) scale(1.7)">${bub(0,0,s,1,{c:B,tc:'#fff',z:50})}</g>`:bub(x,y,s,1,{c:B,tc:'#fff',z});
film({cut:24.4,fund:3.6,l1:'kur e dërgon',l2:'kur e fshin',h:['Dërgoje','mesazhin.'],p:'Ndoshta edhe tjetri po e fshin.',nate:()=>1,
 siper(t){const av=(a,b)=>t>a&&t<b;let s='';const tel=av(7.8,14.2);
  if(t<7.8)s=dh(t,{eyes:av(3.2,5.6)?'w':t>5.6?'^':'o',mouth:av(3.2,5.6)?'wob':t>5.6?'open':'flat'},B);
  else if(tel)s=divP+body(500,510,{col:B,eyes:'^',mouth:av(8,9)||av(9.3,11.8)?fol(t):'smile',dy:av(9.3,11.8)?Math.sin(t*13)*4:0,lh:[430,470],rh:[572,308]})+divM+vesh(566,268);
  else{const gj=t>19.8,h=av(17.8,19.8);s=divP+body(420,510,{col:B,eyes:gj?'-':h?'^':'o',mouth:h?'open':'smile',look:gj?0:8,rot:gj?10:0,dx:gj?14:0,dy:h?Math.sin(t*12)*4:0,lh:[350,470],rh:gj?[496,470]:[500,420]})+body(640,510,{col:V,hair:'bun',eyes:gj?'-':h?'^':'o',mouth:av(14.8,17.4)?fol(t):h?'open':'smile',look:gj?0:-8,rot:gj?-10:0,dx:gj?-14:0,dy:h?Math.sin(t*12+1)*4:0,lh:gj?[566,470]:[566,420],rh:[720,470]})+(gj?'':tea(506,432,.85)+tea(560,432,.85))+divM}
  return base(1)+win(800,120,120,120,1,0)+badge(285,158,step(t,O1),0,t)+zv(s)+(t>20.2?zzz(560,250,t):'')+(t<3?pg(shk(t,[[.3,Q,9]]),560,165,46):'')+BL(t,[[560,165,Q,3,3.5,{c:B,tc:'#fff',z:46}],[560,165,'pse e dërgova...',3.8,5.4,{m:1,z:46}],[570,165,'edhe unë për ty!',5.7,7.6,{z:46}],[560,165,'alo!',8,9,{c:B,tc:'#fff'}],[560,165,'hahaha',9.4,11.8,{c:B,tc:'#fff'}],[620,165,'po vij aty',12,14,{}],[720,165,'mirë që shkrove',14.8,17.4,{sd:1,z:46}]].map(q=>q[2]==Q?[q[0],q[1],q[2],3,3.5,q[5]]:q))},
 poshte(t){const av=(a,b)=>t>a&&t<b,c=E(P(t,15.2,1.3)),z=E(P(t,19.9,1.1)),sc=mix(1,.42,z),cx0=mix(mix(540,1620,c),1080,z);
  const A=shk(t,[[.3,Q,2.9],[4,'hej',5.2],[6.2,'çka po bën?',8.3],[9.4,'gëzuar ditëlindjen!',13.2],[21.3,Q,23]]),W=shk(t,[[16.9,Q,18.9],[21.5,Q,23.2]]),zz=t>19.9;
  const ndr=(b)=>b?'wob':'flat';
  const sh=k=>`<path d="M-20 -150 L540 -305 L1100 -150Z" fill="#C2477F" stroke="${INK}" stroke-width="14" stroke-linejoin="round" opacity="${z}"/><rect x="2" y="-150" width="1076" height="746" fill="#46558F" stroke="${INK}" stroke-width="14" opacity="${z}"/>`;
  const dhA=dh(t,{eyes:av(3,4)||av(13.2,14.4)?'w':av(11.2,13)?'h':t>14.4&&!zz?'-':'o',mouth:av(3,4)||av(13.2,14.4)?'wob':t>14.4?'sad':ndr(0)},B),dhV=dh(t+.7,{eyes:av(18.9,19.9)?'w':'o',mouth:t>18.9?'sad':'flat'},V,'bun');
  const k=mix(1,1,z),bz=zz?92:46,bx=zz?330:560,by=zz?-40:165,zm=q=>`<g transform="translate(540,596) scale(${mix(1,1.4,z)}) translate(-540,-596)">${q}</g>`;
  const w=`<g transform="translate(540,596) scale(${sc}) translate(${-cx0},-596)">${z>0?sh():''}${win(800,120,120,120,1,0)}${zm(zv(dhA))}${pg(t>15.6&&t<20.6?'':A,bx,by,bz)}<g transform="translate(1080,0)">${z>0?sh():''}${win(800,120,120,120,1,0)}${zm(zv(dhV))}${pg(W&&!(t>20.2&&t<21)?W:'',bx,by,bz)}</g></g>`;
  return base(1)+w+badge(285,158,step(t,O2),0,t)+BL(t,[[640,275,'e ka në maj',11.2,13,{m:1,z:46}]])},
 fig:u=>head(440,40,{eyes:'o',mouth:'smile',look:8})+`<g transform="translate(545,40) scale(1.1)">${vesh(0,0)}</g>`+head(650,40,{hair:'bun',eyes:'^',mouth:'smile'})});
