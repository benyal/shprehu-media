// audio: 8 sekonda, ose "shkurt po ta them"
const XA=330,XD=750;
const tel=(x,y,r=0)=>`<g transform="translate(${x},${y}) rotate(${r})"><rect x="-22" y="-42" width="44" height="84" rx="10" fill="${INK}"/><rect x="-15" y="-33" width="30" height="66" rx="4" fill="#DDF6FF"/></g>`;
const kart=(x,y,s,t,on,al)=>`<g transform="translate(${x},${y}) scale(.84)"><rect x="-150" y="-52" width="300" height="104" rx="26" fill="${al?R:B}" stroke="${INK}" stroke-width="6"/><path d="M-122 -20 L-94 0 L-122 20Z" fill="#fff"/>${[...Array(13).keys()].map(i=>{const h=on?10+Math.abs(Math.sin(t*(6+i%4)+i*1.7))*30:12;return`<rect x="${-78+i*10}" y="${-h/2}" width="6" height="${h}" rx="3" fill="#fff"/>`}).join('')}${T(100,17,46,s,'#fff')}</g>`;
const mm=q=>`${Math.floor(q/60)}:${String(Math.floor(q%60)).padStart(2,'0')}`;
const tigan=(x,y,t)=>L(`M${x-96} ${y} L${x-40} ${y}`,13,'#4A5268')+`<path d="M${x-44} ${y-12} L${x+44} ${y-12} L${x+34} ${y+14} L${x-34} ${y+14}Z" fill="#4A5268" stroke="${INK}" stroke-width="6" stroke-linejoin="round"/><g transform="translate(${x},${y-22-Math.abs(Math.sin(t*4))*70}) rotate(${Math.sin(t*4)*60})"><ellipse rx="34" ry="13" fill="#fff" stroke="${INK}" stroke-width="5"/><circle r="9" fill="${G}"/></g>`;
const shall=(k)=>{const n=Math.floor(k*12);return[...Array(n).keys()].map(i=>`<rect x="${XD-26-Math.max(0,i-4)*48}" y="${390+Math.min(i,4)*42}" width="52" height="46" fill="${i%2?R:G}" stroke="${INK}" stroke-width="4"/>`).join('')};
HAIR.bungri=`<circle cx="0" cy="-78" r="22" fill="#C3C8D8" stroke="${INK}" stroke-width="5"/>`+L('M-50 -38 C-30 -70 30 -70 50 -38',14,'#AEB4C8')+L('M-34 -6 a14 14 0 1 0 28 0 a14 14 0 1 0 -28 0 M6 -6 a14 14 0 1 0 28 0 a14 14 0 1 0 -28 0 M-6 -6 L6 -6',4);
film({cut:24.6,fund:3.6,l1:'kur dërgon zë 8 sekonda',l2:'kur thua „shkurt po ta them“',h:['Mbaje afër'],p:'atë që të dëgjon deri në fund.',nate:()=>0,
 siper(t){const av=(a,b)=>t>a&&t<b;let s='',x='';
  if(t<7.2)s=njeri(XA,{col:B,look:8,mouth:av(.3,3)?fol(t):'smile',lh:[XA-80,440],rh:[XA+76,320]})+tel(XA+82,288,12)+njeri(XD,{col:V,hair:'bun',look:-8,eyes:t>3.2?'^':'o',mouth:av(4.6,6.4)?fol(t):'smile',lh:[XD-74,316],rh:[XD+80,440]})+tel(XD-80,284,-12),x=kart(540,452,'0:0'+Math.min(8,Math.floor(t*2.8)),t,t<3,0);
  else{const q=av(12.4,16)||t>20;s=njeri(430,{col:B,look:8,eyes:q?'^':'o',mouth:av(8.4,12)?fol(t):q?'open':'smile',dy:q?Math.sin(t*13)*4:0,lh:av(8.4,12)?[340,mix(430,320,Math.abs(Math.sin(t*4)))]:[350,440],rh:[540,404]})+njeri(730,{col:V,hair:'bun',look:-8,eyes:q?'^':av(9.6,12)?'w':'o',mouth:av(16.8,19)?fol(t):q?'open':'smile',dy:q?Math.sin(t*13+1)*4:0,lh:[620,404],rh:[810,440]})+tea(552,416,.95)+tea(608,416,.95)}
  return base(0)+zv(s)+x+BL(t,[[400,165,'hajde, ta tregoj',.4,3,{c:B,tc:'#fff',z:46}],[740,165,'erdha!',4.6,6.6,{sd:1}],[520,165,'...dhe ajo: „ÇKA?“',8.6,11.8,{c:B,tc:'#fff',z:46}],[520,165,'hahaha',12.6,15.6,{c:B,tc:'#fff'}],[720,165,'prapë, tregoje!',16.8,19.2,{sd:1,z:46}]])},
 poshte(t){const av=(a,b)=>t>a&&t<b;let s='',x='';const q=lerp(t,[[0,0]]) + (t<3?t*8:t<6?24+(t-3)*60:t<10?204+(t-6)*110:t<14?644+(t-10)*170:t<19?1324+(t-14)*230:2474);
  const st=step(t,[[0,0],[3.4,1],[6.6,2],[9.8,3],[13,4],[16.2,5]]),fl=t<19&&!av(6.9,7.3);
  s=njeri(XA,{col:B,look:8,eyes:av(13.4,15.4)?'w':av(7,9)||av(10,12)?'o':'o',mouth:t<19||av(21.6,24)?fol(t):'flat',dy:av(13.4,15.4)?Math.sin(t*20)*5:0,lh:t<19?[XA-80,mix(440,330,Math.abs(Math.sin(t*2.4)))]:[XA-80,440],rh:[XA+76,320]})+tel(XA+82,288,12);
  const vo={col:V,hair:st==5?'bungri':'bun',look:-8};
  if(st==0)s+=njeri(XD,{...vo,mouth:'smile',lh:[XD-74,316],rh:[XD+80,440]})+tel(XD-80,284,-12);
  if(st==1)s+=njeri(XD,{...vo,mouth:'smile',look:0,lh:[XD-74,316],rh:[XD+66,420]})+tel(XD-80,284,-12)+tigan(XD+158,410,t);
  if(st==2)s+=njeri(XD,{...vo,eyes:'-',mouth:'flat',look:0,rot:14+Math.sin(t*2)*5,dx:12,lh:[XD-74,316],rh:[XD+80,440]})+tel(XD-80,284,-12);
  if(st==3)s+=njeri(XD,{...vo,mouth:'flat',look:0,lh:[XD-34+Math.sin(t*14)*8,404],rh:[XD+34-Math.sin(t*14)*8,404]})+shall(P(t,9.8,3))+L(`M${XD-60} 372 L${XD+20} 410 M${XD+60} 372 L${XD-20} 410`,7,'#A8743A')+tel(XD+116,300,12);
  if(st==4)s+=njeri(XD,{...vo,eyes:'w',mouth:av(13.6,15.4)?'open':'smile',lh:[XD-74,316],rh:[XD+80,440]})+tel(XD-80,284,-12)+`<g>${[...Array(18).keys()].map(i=>`<circle cx="${XD-150+(i*53)%300}" cy="${120+((i*71+t*90)%460)}" r="8" fill="#fff" stroke="#9DB7C9" stroke-width="3"/>`).join('')}</g><path d="M${XD-150} 596 q70 -40 150 -16 q80 -30 150 16Z" fill="#fff" stroke="${INK}" stroke-width="5"/>`;
  if(st==5)s+=njeri(XD,{...vo,eyes:t>19.4?'w':'o',mouth:av(19.6,21.3)?fol(t):t>19.4?'open':'flat',lh:[XD-74,316],rh:[XD+80,440]})+tel(XD-80,284,-12);
  if(st==2)x+=zzz(750,250,t).replace(/#fff/g,'#7A6FA8');
  x+=t<21.5?kart(540,452,mm(q),t,fl,t>13):kart(540,452,'0:0'+Math.floor((t-21.5)*1),t,1,0);
  return base(0)+zv(s)+x+BL(t,[[400,165,'shkurt po ta them',.4,2.8,{c:B,tc:'#fff',z:46}],[400,165,'po nejse...',3.8,5.8,{c:B,tc:'#fff'}],[400,165,'prit, harrova',7.2,9.2,{c:B,tc:'#fff',z:46}],[400,165,'ku mbeta?',10.2,12.4,{c:B,tc:'#fff'}],[400,165,'dhe ajo: „ÇKA?“',13.4,15.6,{c:B,tc:'#fff',z:46}],[400,165,'hajt, s’ka rëndësi',16.6,19,{c:B,tc:'#fff',z:46}],[740,165,'PO PASTAJ??',19.6,21.3,{sd:1,z:54}],[400,165,'pjesa e dytë...',21.6,99,{c:B,tc:'#fff',z:46}]])},
 fig:u=>head(400,40,{hair:'bun',eyes:'^',mouth:'smile'})+`<g transform="translate(640,40)">${kart(0,0,'36:04',u*3,1,0)}</g>`});
