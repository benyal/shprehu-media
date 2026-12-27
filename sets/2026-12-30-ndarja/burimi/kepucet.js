// kepucet: vishi sot, ose ruaji per "nje dite"
const XA=410,XD=700;
const kp=(x,y,q,o={})=>`<g transform="translate(${x},${y}) rotate(${o.r||0}) scale(${q*(o.z||1)},${o.z||1})">${o.g?`<circle cx="48" cy="-8" r="10" fill="#FFF6E6" stroke="${INK}" stroke-width="4"/>`:''}<path d="M-18 -40 L16 -40 L19 -22 C38 -20 52 -12 52 0 L-18 0Z" fill="${o.c||R}" stroke="${INK}" stroke-width="6" stroke-linejoin="round"/>${L('M-18 1 L52 1',9,o.g?'#D9D2BF':'#fff')}${L('M-18 6 L52 6',4)}${o.g?`<path d="M34 -16 L56 -14 L54 -3 L38 -3Z" fill="#FFF6E6"/>`+L('M34 -17 L42 -9 L36 -2',4)+L('M-6 -30 l12 10 M4 -32 l-8 14',4):L('M14 -32 l12 6 M20 -24 l12 6',4,'#fff')}</g>`;
const kemb=(x,o)=>kp(x-36,592,-1,o)+kp(x+36,592,1,o);
const kuti=(x,y,z=1,hap=0,pl=0)=>`<g transform="translate(${x},${y}) scale(${z})">${hap?kp(-26,-30,-1,{r:-12,z:.8})+kp(26,-30,1,{r:-12,z:.8}):''}<rect x="-72" y="-46" width="144" height="46" fill="${G}" stroke="${INK}" stroke-width="6"/>${hap?'':`<rect x="-80" y="-66" width="160" height="24" rx="4" fill="${R}" stroke="${INK}" stroke-width="6"/>`}${pl?L('M-80 -66 L-40 -20 M-80 -30 L-34 -66 M-76 -48 q24 6 26 -18',4,'#8E8672'):''}</g>`;
const raft=L('M790 300 L950 300',15,'#A8743A')+L('M812 306 L812 340 M928 306 L928 340',9,'#A8743A');
const O=[[0,'sot'],[7.2,'dita 40'],[11.6,'dita 300'],[15.8,'+10 vjet']];
const big=(x,y,s,t,z=1)=>`<g transform="translate(${x+Math.sin(t*60)*4},${y}) rotate(-6) scale(${z})"><text font-family="Anton" font-size="92" text-anchor="middle" fill="${R}" stroke="${INK}" stroke-width="15" paint-order="stroke" stroke-linejoin="round">${s}</text></g>`;
HAIR.bunkap=HAIR.bun+`<path d="M-40 -48 L4 -140 L44 -46 Z" fill="${G}" stroke="${INK}" stroke-width="6" stroke-linejoin="round"/><circle cx="4" cy="-142" r="12" fill="${R}" stroke="${INK}" stroke-width="5"/>`;
const yje=(x,y,t)=>[0,1,2].map(i=>{const a=t*5+i*2.1;return`<path transform="translate(${x+Math.cos(a)*78},${y+Math.sin(a)*20})" d="M0 -14 L4 -4 14 -3 6 4 9 14 0 8 -9 14 -6 4 -14 -3 -4 -4Z" fill="${G}" stroke="${INK}" stroke-width="3"/>`}).join('');
const nota=(t)=>[0,1,2].map(i=>{const u=(t*.6+i/3)%1;return`<g opacity="${1-u}">${T(480+i*80,240-u*90,70,'♪',V)}</g>`}).join('');
const bg=t=>base(0)+win(222,252,104,104,0,.2)+badge(285,158,step(t,O),0,t,step(t,O).length>7?230:200);
const dhur=(t)=>[mix(616,560,E(P(t,.2,.5))),404];
film({cut:24.6,fund:3.6,l1:'kur i vesh sot',l2:'kur i ruan për „një ditë“',h:['Sot është','ajo dita.'],p:'Vishi këpucët e reja.',nate:()=>0,
 siper(t){const av=(a,b)=>t>a&&t<b,ka=t>4.8,vj=t>15.8,lo=av(7.2,15.6)||t>21.6;let s='';const hop=lo?Math.abs(Math.sin(t*7))*16:0;const m=Math.abs(Math.sin(t*5));
  const f=(x,c)=>`<g transform="translate(0,${-hop})">${c}</g>`;
  s=f(XA,njeri(XA,{col:B,look:8,eyes:lo?'^':'o',mouth:av(2.4,4.4)||av(18.6,20.8)?fol(t):lo?'open':'smile',lh:lo?[318,mix(430,290,m)]:[330,440],rh:lo?[502,mix(290,430,m)]:av(2.2,4.8)?[500,410]:[492,440]})+kemb(XA,ka?(vj?{g:1}:{}):{c:'#A9B0A2',g:1}));
  s+=`<g transform="translate(0,${lo?-Math.abs(Math.sin(t*7+1))*12:0})">${njeri(XD,{col:V,hair:av(7.2,11.4)?'bunkap':'bun',look:-8,eyes:lo?'^':'o',mouth:av(.4,2.2)||av(16.2,18.2)?fol(t):lo?'open':'smile',lh:lo?[610,mix(430,290,m)]:t<4.8?dhur(t):[616,440],rh:lo?[792,mix(290,430,m)]:[784,440]})}</g>`;
  if(!ka)s+=kuti(548,424,.85,t>2.2);
  return bg(t)+zv(s)+(lo?nota(t):'')+BL(t,[[680,165,'për ty!',.4,2.2,{sd:1}],[500,165,'sa të bukura!',2.4,4.6,{c:B,tc:'#fff'}],[700,165,'ende i ke?',16.2,18.3,{sd:1}],[500,165,'kemi ecur shumë',18.6,21,{c:B,tc:'#fff',z:46}]])},
 poshte(t){const av=(a,b)=>t>a&&t<b,vj=t>15.8,ul=t>17.6,fl=P(t,19.6,.5),go=t>20.1;let s=raft,x='';
  const vx=ul?760:XD;s+=njeri(vx,{col:V,hair:av(7.2,11.4)?'bunkap':'bun',look:-8,eyes:go?'w':ul?'o':av(10,15.8)?'h':av(7.2,9.8)?'^':'o',mouth:av(.4,2.2)||av(7.6,9.4)||av(11.8,13.4)?fol(t):go?'wob':av(10,15.8)?'flat':'smile',rot:go&&t<20.6?14:0,dx:go&&t<20.6?12:0,lh:t<2.4?dhur(t):[vx-84,440],rh:[vx+84,440]});
  if(go)s+=yje(vx,186,t);
  if(!ul){s+=njeri(XA,{col:B,look:av(5,6.6)?14:8,eyes:vj?'^':'o',mouth:av(2.4,4.8)||av(9.6,11.2)||av(13.6,15.2)||av(16,17.5)?fol(t):'smile',lh:[330,440],rh:av(2.2,5.2)||vj?[500,410]:[492,440]})+kemb(XA,{c:'#A9B0A2',g:1});
   const k=E(P(t,5,.9)),k2=E(P(t,15.8,.6));if(t<2.4)s+=kuti(548,424,.85);else if(t<15.8)s+=kuti(mix(548,870,k),mix(424,296,k)-Math.sin(k*3.14)*90,.85,t<4.8);else s+=kuti(mix(870,548,k2),mix(296,424,k2)-Math.sin(k2*3.14)*90,.85,0,1)}
  else{const sh=t<19.6?Math.sin(t*34)*5:0,p=t<19.6;
   s+=L('M330 520 L480 520 M350 526 L344 596 M460 526 L466 596',13,'#8B5E34')+body(400,524,{col:B,look:8,dx:p?-8+sh:0,rot:p?-10:0,eyes:p?'-':'w',f:p?hx('#FFF6E6','#F0705A',P(t,17.8,1.6)*.8):'#FFF6E6',mouth:p?'wob':av(21.4,23.4)?fol(t):'sad',lh:p?[540+sh,440]:[330,470],rh:p?[560+sh,430]:[478,470]})
    +L(`M430 520 L548 ${p?474:560}`,13)+(p?'':L('M548 560 L552 592',10))+`<g transform="translate(${p?556:566},${p?470:592}) rotate(${p?-14:0})"><path d="M-22 4 C-26 -34 20 -40 58 -22 C74 -14 72 4 58 4Z" fill="#FFF6E6" stroke="${INK}" stroke-width="6"/>${[56,44,33].map((q,i)=>`<circle cx="${q}" cy="${-22-i*4}" r="8" fill="#FFF6E6" stroke="${INK}" stroke-width="4"/>`).join('')}</g>`+L('M396 524 L400 592 l24 2',9)+kp(404,592,1,{c:'#A9B0A2',g:1});
   s+=p?kp(610+sh,456,1,{r:-14,z:.86}):fl<1?kp(mix(620,745,fl),456-fl*200,1,{r:fl*400,z:.86}):kp(mix(745,850,E(P(t,20.1,.6))),mix(256,592,P(t,20.1,.6)**2),1,{z:.86,r:P(t,20.1,.6)*360});
   s+=kuti(250,592,.8,0,1);if(av(17.9,19.5))x=big(600,300,'UHHH!',t,.72);if(av(20,20.9))x=big(640,215,'TUP!',t,.8)}
  return bg(t)+zv(s)+x+BL(t,[[680,165,'për ty!',.4,2.2,{sd:1}],[430,165,'i ruaj për një ditë',2.4,4.9,{c:B,tc:'#fff',z:46}],[740,165,'ditëlindja jote!',7.6,9.4,{sd:1,z:46}],[500,165,'jo sot',9.6,11.3,{c:B,tc:'#fff'}],[700,165,'kemi dasmë!',11.8,13.4,{sd:1}],[500,165,'jo, bëhen pis',13.6,15.4,{c:B,tc:'#fff',z:46}],[500,165,'sot është dita!',16,17.5,{c:B,tc:'#fff',z:46}],[480,165,'...u rritën këmbët',21.4,99,{c:B,tc:'#fff',z:44}]])},
 fig:u=>head(450,40,{eyes:'^',mouth:'smile'})+kp(600,76,1,{z:1.3})});
