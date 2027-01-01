// darka: kush e thote cka do dhe kush thote "krejt njesoj"
const feta=(x,y,r=0,z=1)=>`<g transform="translate(${x},${y}) rotate(${r}) scale(${z})"><path d="M-44 -30 L44 -30 L0 58 Z" fill="${G}" stroke="${INK}" stroke-width="6" stroke-linejoin="round"/><path d="M-50 -30 q50 -26 100 0 l-4 14 q-46 -20 -92 0Z" fill="#C98F55" stroke="${INK}" stroke-width="5" stroke-linejoin="round"/><circle cx="-12" cy="-4" r="8" fill="${R}"/><circle cx="14" cy="-2" r="8" fill="${R}"/><circle cx="0" cy="22" r="8" fill="${R}"/></g>`;
const buke=(x,y,r=0)=>`<g transform="translate(${x},${y}) rotate(${r})"><path d="M-36 30 L-36 -8 C-56 -34 -20 -48 0 -44 C20 -48 56 -34 36 -8 L36 30 Z" fill="#E3B877" stroke="${INK}" stroke-width="6" stroke-linejoin="round"/><path d="M-22 14 q10 -16 22 -6 q12 -12 22 4 q-4 14 -22 12 q-18 2 -22 -10Z" fill="${R}"/></g>`;
const kuti=(x,y)=>`<g transform="translate(${x},${y})"><rect x="-90" y="-24" width="180" height="24" rx="4" fill="#C98F55" stroke="${INK}" stroke-width="6"/><path d="M-90 -24 L-70 -92 L110 -92 L90 -24" fill="#D9A066" stroke="${INK}" stroke-width="6" stroke-linejoin="round"/>${T(18,-46,38,'PICA',INK,'middle','Anton')}</g>`;
const ORA=[[0,'19:00'],[6,'19:40'],[11.4,'21:00'],[18.2,'23:15']],XA=420,XD=640;
const skena=(t,s)=>base(1)+win(800,120,120,120,1,0)+badge(285,305,step(t,ORA),0,t)+zv(s);
const gr=(t,a,b)=>t>a&&t<b?`<g transform="translate(${540+Math.sin(t*40)*4},438) rotate(-4)"><text font-family="Anton" font-size="70" text-anchor="middle" fill="${R}" stroke="${INK}" stroke-width="12" paint-order="stroke" stroke-linejoin="round">GRRR</text></g>`:'';
film({cut:24.4,fund:3.6,l1:'kur e thua çka do',l2:'kur thua „krejt njësoj“',h:['Thuaje','çka do.'],p:'Edhe kur është veç një pica.',nate:()=>1,
 siper(t){const pi=t>6,fi=t>11.4,gj=t>18.2,ku=Math.abs(Math.sin(t*3));let s=divP;
  s+=body(XA,510,{col:B,eyes:gj?'-':fi?'^':pi?'^':'o',mouth:t>2.4&&t<4?fol(t):gj?'smile':fi?'open':pi?(Math.floor(t*5)%2?'flat':'smile'):'smile',look:gj?0:t<6?8:0,rot:gj?10:0,dx:gj?14:0,dy:fi&&!gj?Math.sin(t*13)*4:0,lh:[350,470],rh:pi&&!fi?[mix(500,450,ku),mix(440,320,ku)]:[496,470]});
  s+=body(XD,510,{col:V,hair:'bun',eyes:gj?'-':fi?'^':pi?'^':'o',mouth:t>.4&&t<2.2||t>4.2&&t<5.6?fol(t):gj?'smile':fi?'open':pi?(Math.floor(t*5+1)%2?'flat':'smile'):'smile',look:gj?0:t<6?-8:0,rot:gj?-10:0,dx:gj?-14:0,dy:fi&&!gj?Math.sin(t*13+1)*4:0,lh:pi&&!fi?[mix(570,610,1-ku),mix(440,320,1-ku)]:[566,470],rh:[720,470]});
  if(pi&&!fi)s+=feta(mix(506,456,ku),mix(420,300,ku),-10,.7)+feta(mix(566,606,1-ku),mix(420,300,1-ku),10,.7);
  s+=divM;if(pi&&!gj)s+=kuti(530,592);
  return skena(t,s)+(gj?zzz(560,250,t):'')+BL(t,[[600,165,'çka hamë?',.35,2.2,{sd:1}],[500,165,'pica!',2.4,4,{c:B,tc:'#fff'}],[600,165,'po!',4.2,5.7,{sd:1}],[500,165,'hahaha',12.4,16,{c:B,tc:'#fff'}]])},
 poshte(t){const fu=t>18.2,ku=Math.abs(Math.sin(t*2.4)),k=lerp(t,[[0,0],[7.2,.12],[10.3,.3],[12.8,.55],[16.4,.95,.3],[18.4,.35,.4],[21.9,1.1,.4]]),sc=1+k*.22;let s=divP;
  const av=(a,b)=>t>a&&t<b;
  s+=body(XA,510,{col:B,eyes:fu?(t>21.6?'o':'h'):av(8.8,10.2)||av(12.8,14.4)?'-':'o',mouth:av(2.4,4)||av(5.8,7.1)||av(8.8,10.2)||av(12.8,14.4)||av(16.4,18)||av(21.6,23.2)?fol(t):fu?(Math.floor(t*4)%2?'flat':'wob'):'flat',look:fu&&t<21.6?0:8,lh:[350,470],rh:fu&&t<21.6?[mix(500,450,ku),mix(440,330,ku)]:[496,470]});
  s+=body(XD,510,{col:V,hair:'bun',s:sc,f:hx('#FFF6E6','#F0573A',cl(k)),dy:-(sc-1)*60,eyes:av(14.7,16.2)||t>21.9?'w':k>.5||fu?'h':'o',mouth:av(.4,2.2)||av(4.3,5.6)||av(7.4,8.6)||av(10.5,12.6)||av(14.7,16.2)?fol(t):t>21.9?'wob':k>.4||fu?'sad':'smile',look:fu&&t<21.6?0:-8,lh:fu&&t<21.6?[mix(570,610,1-ku),mix(440,330,1-ku)]:[566,470],rh:[720,470]});
  if(fu&&t<21.6)s+=buke(mix(506,456,ku),mix(424,314,ku),-8)+buke(mix(566,606,1-ku),mix(424,314,1-ku),8);
  s+=divM;
  return skena(t,s)+gr(t,8.7,10)+gr(t,13,14.4)+gr(t,17,18.1)+BL(t,[[600,165,'çka hamë?',.35,2.2,{sd:1}],[500,165,'krejt njësoj',2.4,4,{c:B,tc:'#fff'}],[600,165,'pica?',4.3,5.6,{sd:1}],[500,165,'jo pica',5.8,7.1,{c:B,tc:'#fff'}],[600,165,'burger?',7.4,8.6,{sd:1}],[500,165,'hëm... jo',8.8,10.2,{c:B,tc:'#fff'}],[610,165,'çorbë? pasul?',10.5,12.6,{sd:1}],[500,165,'jo dhe jo',12.8,14.4,{c:B,tc:'#fff'}],[610,155,'PO ÇKA DO?!',14.7,16.2,{sd:1}],[500,165,'krejt njësoj!',16.4,18,{c:B,tc:'#fff'}],[500,165,'kisha dashtë pica',21.6,99,{c:B,tc:'#fff'}]])},
 fig:u=>head(470,40,{eyes:'^',mouth:'open'})+feta(630,40,Math.sin(u*3)*10,1.1)});
