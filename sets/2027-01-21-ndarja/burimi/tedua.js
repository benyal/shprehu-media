// tedua: "te..." dhe pastaj cdo gje pervec "te dua"
window.W0='#F7D3C6';window.F0='#D99A86';
const VC={c:'#E4DCF6',z:46},MC={c:B,tc:'#fff',z:46};
const zem=(x,y,s)=>`<path transform="translate(${x},${y}) scale(${s})" d="M0 26 C-44 -6 -30 -40 0 -20 C30 -40 44 -6 0 26Z" fill="${R}" stroke="${INK}" stroke-width="5"/>`;
const shall=(x,y)=>`<path d="M${x-58} ${y-14} Q${x} ${y+18} ${x+58} ${y-14} L${x+54} ${y+18} Q${x} ${y+48} ${x-54} ${y+18}Z" fill="${G}" stroke="${INK}" stroke-width="6" stroke-linejoin="round"/><path d="M${x+22} ${y+22} L${x+50} ${y+14} L${x+58} ${y+104} L${x+28} ${y+108}Z" fill="${G}" stroke="${INK}" stroke-width="6" stroke-linejoin="round"/>`+L(`M${x+32} ${y+108} l0 14 M${x+44} ${y+107} l0 14 M${x+56} ${y+104} l0 14`,5);
const kap=`<path d="M-60 -24 C-68 -82 68 -82 60 -24Z" fill="${R}" stroke="${INK}" stroke-width="6" stroke-linejoin="round"/><rect x="-66" y="-42" width="132" height="28" rx="13" fill="#fff" stroke="${INK}" stroke-width="6"/><circle cy="-74" r="16" fill="#fff" stroke="${INK}" stroke-width="6"/>`;
HAIR.kap=kap;
const zmr=(t,a,x)=>[0,1,2].map(i=>{const u=((t-a)*.45+i/3)%1;return`<g opacity="${Math.sin(u*3.14)}">${zem(x+Math.sin(u*7+i*2)*50,170-u*70,.5+u*.5)}</g>`}).join('');
const perq=(t,k)=>njeri(mix(400,506,k),{col:B,look:4,eyes:'^',mouth:'smile',rot:8*k,rh:[mix(480,662,k),420]})+njeri(mix(700,644,k),{col:V,hair:'bun',look:-4,eyes:'^',mouth:'smile',rot:-8*k,lh:[mix(630,488,k),440]});
film({cut:24.6,fund:3.6,l1:'kur e thua „të dua“',l2:'kur s’di si ta thuash',h:['Çaji s’e thotë','gjithmonë.'],p:'Thuaje vetë: „të dua“.',nate:()=>0,
 siper(t){const av=(a,b)=>t>a&&t<b;let s='',x='';
  if(t<13.5||t>17)s=njeri(400,{col:B,look:8,eyes:av(18.9,20.8)||t>21.2?'^':'o',mouth:av(.6,1.9)||av(3.6,5.4)||av(9.3,10.9)||av(18.9,20.7)?fol(t):'smile',lh:[322,440],rh:[478,440]})+njeri(700,{col:V,hair:'bun',look:-8,eyes:av(4.4,7)?'w':t>9.6?'^':'o',mouth:av(2.2,3.3)||av(7.2,9)||av(11.3,13.1)||av(17.1,18.6)||t>21.1?fol(t):av(4.4,7)?'flat':'smile',lh:[622,440],rh:[778,440]});
  else{s=perq(t,E(P(t,13.5,.5)));x=t>14?zmr(t,14,575):''}
  return base(0)+win(222,130,110,110,0,.25)+zv(s+x)+BL(t,[[470,165,'e di çka?',.6,2,MC],[655,165,'çka?',2.2,3.4,VC],[470,165,'të dua',3.6,5.6,{...MC,z:60}],[655,165,'...',5.8,6.9,VC],[655,165,'thuaje prapë',7.2,9.1,VC],[470,165,'të dua',9.3,11,{...MC,z:60}],[655,165,'edhe unë ty',11.3,13.2,VC],[655,165,'pse sot?',17.1,18.7,VC],[470,165,'pse jo sot?',18.9,20.8,MC],[655,165,'thuaje edhe nesër',21.1,99,VC]])},
 poshte(t){const av=(a,b)=>t>a&&t<b;const sh=t>8.5,kp=t>11.5,cj=t>14.3,dv=E(P(t,16.9,.9)),ul=t>17.9;let s='';
  const red=t<3.6?0:t<20.6?(av(3.6,6.5)?P(t,3.6,1.4):.75):.75,ff=hx('#FFF6E6','#F2A58E',red);
  const v={col:V,hair:kp?'kap':'bun',look:-8,eyes:av(6.9,8.3)||av(12.4,13.6)||av(16.5,18.3)?'w':t>18.4?'^':'o',mouth:av(2.2,3.3)||av(18.5,20.3)||t>22.4?fol(t):t>18.4?'smile':'flat'};
  const go=(a)=>{const q=P(t,a,.5),r=P(t,a+.9,.5);return 400+(E(q)-E(r))*110};
  const mx=go(8)+go(11)+go(13.8)-800;
  const b={col:B,look:8,f:ff,eyes:av(20.5,22.2)?'w':t>22.4?'^':'o',mouth:av(.6,1.9)||av(3.7,4.8)||av(5.1,6.2)||av(6.7,8)||av(9.5,11)||av(12.2,13.6)||av(14.7,16.4)||av(20.6,22)||t>23.6?fol(t):av(3.6,17)?'wob':'smile'};
  if(!ul){s=(dv>0?`<g transform="translate(${mix(-700,20,dv)},0)">${divP+divM}</g>`:'')+njeri(mx,{...b,lh:[mx-78,440],rh:mx>420?[mx+120,360]:[mx+78,440]})+njeri(700,{...v,lh:cj?[640,420]:[622,440],rh:[778,440]})+(t>6.6?L('M800 540 L800 572 Q800 588 818 588 L842 588',26)+L('M800 540 L800 572 Q800 588 818 588 L842 588',14,G)+L('M793 548 L807 548',6,R):'')+(sh?shall(700,318):'')+(cj?tea(634,416,.9):'')}
  else s=`<g transform="translate(20,0)">${divP}</g>`+body(420,510,{...b,lh:[350,470],rh:[494,470]})+body(680,510,{...v,lh:[612,430],rh:[752,470]})+shall(680,328)+tea(604,426,.9)+`<g transform="translate(20,0)">${divM}</g>`+(t>21?zmr(t,21,550):'');
  return base(0)+win(222,130,110,110,0,.25)+zv(s)+BL(t,[[470,165,'e di çka?',.6,2,MC],[655,165,'çka?',2.2,3.4,VC],[470,165,'të...',3.7,4.9,MC],[470,165,'të...',5.1,6.3,MC],[470,165,'të ra çorapi',6.7,8.2,MC],[470,165,'të solla shall',9.5,11.1,MC],[470,165,'të solla kapelë',12.2,13.7,MC],[470,165,'të bëra çaj',14.7,16.5,MC],[640,165,'edhe unë të dua',18.5,20.4,VC],[440,165,'e ke ditur?!',20.6,22.2,MC],[640,165,'prej çorapit',22.4,99,VC]])},
 fig:u=>head(484,40,{eyes:'^',mouth:'smile',rot:6,f:'#F7C2B0'})+head(606,40,{hair:'kap',eyes:'^',mouth:'smile',rot:-6})});
