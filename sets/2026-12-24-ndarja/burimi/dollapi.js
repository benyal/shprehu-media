// dollapi: kush therret dike dhe kush "s'ka nevoje"
const ORD=[[0,'14:00'],[4.4,'14:30'],[8,'15:10'],[11.2,'17:30'],[14.4,'21:00'],[17.6,'23:40']];
const DR='#D9A066',DE='#A8743A';
function dollap(x,y,k,r=0,keq=0){if(k<=0)return'';const h=280,w=210;let s=`<g transform="translate(${x},${y}) rotate(${r})">`;const q=(a)=>E(P(k,a,.2));
 s+=`<rect x="${-w/2}" y="${-h*q(0)}" width="${w}" height="${h*q(0)}" fill="${DR}" stroke="${INK}" stroke-width="7"/>`;
 if(k>.3)s+=keq?`<g transform="translate(-52,${-h+26}) rotate(${14*q(.3)})"><rect x="-44" y="0" width="92" height="226" fill="${DE}" stroke="${INK}" stroke-width="6"/><circle cx="-28" cy="180" r="8" fill="${G}" stroke="${INK}" stroke-width="4"/></g>`:`<rect x="${-w/2+10}" y="${-h+14}" width="${w/2-14}" height="${h-30}" fill="${DE}" stroke="${INK}" stroke-width="6"/><circle cx="-18" cy="${-h/2}" r="8" fill="${G}" stroke="${INK}" stroke-width="4"/>`;
 if(k>.6)s+=keq?`<g transform="translate(56,-30) rotate(${-26*q(.6)})"><rect x="-44" y="-190" width="88" height="190" fill="${DE}" stroke="${INK}" stroke-width="6"/><circle cx="0" cy="-20" r="8" fill="${G}" stroke="${INK}" stroke-width="4"/></g>`:`<rect x="4" y="${-h+14}" width="${w/2-14}" height="${h-30}" fill="${DE}" stroke="${INK}" stroke-width="6"/><circle cx="18" cy="${-h/2}" r="8" fill="${G}" stroke="${INK}" stroke-width="4"/>`;
 return s+'</g>'}
const derr=(k)=>[0,1,2,3].map(i=>`<rect x="${640+i*6}" y="${572-i*20*1}" width="230" height="18" rx="4" fill="${i%2?DE:DR}" stroke="${INK}" stroke-width="5" opacity="${k>i/4?0:1}"/>`).join('');
const cek=(x,y,t)=>`<g transform="translate(${x},${y}) rotate(${-30+Math.abs(Math.sin(t*8))*60})">${L('M0 0 L0 -74',10,'#A8743A')}<rect x="-30" y="-96" width="60" height="30" rx="5" fill="#8C93B8" stroke="${INK}" stroke-width="6"/></g>`;
const TOK=t=>Math.floor(t*2.5)%2?`<g transform="rotate(-10 690 300)">${T(690,300,54,'TOK!',R,'middle','Anton')}</g>`:'';
const nD=t=>lerp(t,[[0,0],[11.2,.15,.5],[14.4,1,1]]);
film({cut:24,fund:3.6,l1:'kur thërret dikë',l2:'kur „s’ka nevojë“',h:['Thirre.','Do të vijë.'],p:'S’je barrë. Je shok.',nate:nD,
 siper(t){const n=nD(t),bl=lerp(t,[[0,0],[4.8,1,5.6]]),pn=t>4.2&&t<9.6,fx=mix(1190,870,E(P(t,3.2,.6))),ul=t>10.4;const f=t>3.2;const b0=base(n)+win(200,130,150,130,n,P(t,0,14))+badge(275,330,step(t,ORD),0,t);let s='';
  s+=derr(P(t,4.6,3))+dollap(ul?mix(690,860,E(P(t,10.4,.4))):690,592,P(t,4.6,5),0);
  if(!ul){s+=njeri(480,{col:B,mouth:t<2.8?t>.6?fol(t):'flat':'smile',eyes:t>9.6?'^':'o',look:8,lh:[400,440],rh:t<3?[540,330]:pn?[570,400+Math.sin(t*8)*20]:[560,440]});if(t<3)s+=phone(552,300,6,t);if(pn)s+=cek(574,404,t)}
  else s+=body(420,592,{col:B,eyes:t>21?'^':'o',mouth:t>12&&t<14||t>18.4&&t<20?fol(t):'smile',look:8,lh:[340,560],rh:[505,545]})+tea(518,560,.9);
  if(f&&!ul)s+=njeri(fx,{col:V,hair:'bun',mouth:t>3.6&&t<5?fol(t):'smile',look:-8,lh:pn?[790,400-Math.sin(t*8)*20]:[fx-90,440],rh:[fx+70,440]});
  if(ul)s+=body(640,592,{col:V,hair:'bun',eyes:t>21?'^':'o',mouth:t>15&&t<17||t>20&&t<21?fol(t):'smile',look:-8,lh:[568,545],rh:[720,560]})+tea(556,560,.9);
  return b0+zv(s)+(pn&&t>5?TOK(t):'')+BL(t,[[585,165,'a vjen pak?',.5,2.8,{c:B,tc:'#fff'}],[750,165,'erdha!',3.7,5.2,{sd:1}],[500,240,'edhe një çaj?',11.8,14,{c:B,tc:'#fff',z:44}],[575,240,'edhe një',15,17,{sd:1,z:44}],[500,240,'a e mban mend kur...',18,20.6,{c:B,tc:'#fff',z:42}],[690,240,'hahaha',21,99,{z:44}]])},
 poshte(t){const n=nD(t);const b0=base(n)+win(200,130,150,130,n,P(t,0,14))+badge(275,330,step(t,ORD),0,t);let s='';const ham=t>5.2&&t<11||t>12.6&&t<14.2,bie=t>14.6,br=t>17.6,fr=t>18.6,fx=mix(1190,850,E(P(t,18.6,.6)));
  s+=derr(P(t,5.4,4));s+=dollap(700,592,P(t,5.4,6),lerp(t,[[0,0],[7,-7,2],[11,8,.6],[14.6,3,.2]]),1);
  if(!br)s+=njeri(480,{col:B,bags:t>13,mouth:t>.6&&t<2.4||t>3&&t<4.8||t>11.4&&t<13.6||t>15.2&&t<17.2?fol(t):ham?'flat':'wob',eyes:step(t,[[0,'o'],[11.2,'w'],[15,'h']]),look:8,lh:t>2.8&&t<4.6?[380,330]:[400,440],rh:ham?[570,400+Math.sin(t*8)*20]:[560,440]});
  else s+=body(480,592,{col:B,bags:1,eyes:step(t,[[0,'h'],[19,'w'],[21.8,'o']]),mouth:t>20.6&&t<22?fol(t):t>22.4?'smile':'sad',look:fr?8:0,lh:[400,570],rh:[560,570]});
  if(t>2.8&&t<4.8){const k=P(t,3.4,1);s+=`<g transform="translate(${mix(380,230,k)},${mix(300,560,k*k)}) rotate(${-k*200})"><rect x="-34" y="-44" width="68" height="88" fill="#fff" stroke="${INK}" stroke-width="6"/>${L('M-18 -20 L18 -20 M-18 0 L18 0 M-18 20 L6 20',5)}</g>`}
  if(ham)s+=cek(574,404,t)+'';if(t>11.2)s+=[[606,590],[626,584],[590,582]].map(([x,y])=>`<circle cx="${x}" cy="${y}" r="7" fill="#8C93B8" stroke="${INK}" stroke-width="4"/>`).join('');
  if(fr)s+=njeri(fx,{col:V,hair:'bun',mouth:t>19&&t<20.6||t>22.2&&t<23.4?fol(t):'smile',look:-8,lh:[fx-100,430],rh:[fx+70,440]});
  return b0+zv(s)+(t>5.2&&t<11?TOK(t):'')+cloud(br?408:400,br?262:215,lerp(t,[[0,.05],[7,.35,1],[11.4,.65,.4],[14.8,.95,.4],[22.2,.3,1]]),t)+BL(t,[[585,165,'s’më duhet kush',.5,2.5,{c:B,tc:'#fff'}],[585,165,'as udhëzuesi',2.9,4.9,{c:B,tc:'#fff'}],[585,165,'këto vida tepruan',11.4,13.8,{m:1,z:44}],[585,165,'kështu e desha',15.1,17.3,{c:B,tc:'#fff'}],[745,165,'pse s’më thirre?',19,20.5,{sd:1,z:46}],[560,192,'mendova s’ke kohë',20.6,22.1,{c:B,tc:'#fff',z:42}],[745,165,'për ty kam',22.2,99,{sd:1}]])},
 fig:u=>head(440,40,{eyes:'^',mouth:'smile'})+head(640,40,{hair:'bun',eyes:'^',mouth:'smile'})});
