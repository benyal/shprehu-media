// mbajdera: mbaje deren dy sekonda, ose per krejt boten
const nt=t=>lerp(t,[[0,0],[11,1,1],[14.4,0,1]]);
const D=(k)=>`<rect x="640" y="190" width="200" height="406" fill="#FFE9B0" stroke="${INK}" stroke-width="8"/>`+(k<1?`<path d="M640 190 L${640-(-200*(1-k))-0} ${190} L${840-200*k} 596 L640 596Z" fill="#A8743A" stroke="${INK}" stroke-width="7" stroke-linejoin="round"/>`:'')+(k>=1?`<path d="M640 190 L592 226 L592 604 L640 596Z" fill="#A8743A" stroke="${INK}" stroke-width="7" stroke-linejoin="round"/><circle cx="604" cy="404" r="8" fill="${G}" stroke="${INK}" stroke-width="4"/>`:`<circle cx="${820-200*k}" cy="400" r="10" fill="${G}" stroke="${INK}" stroke-width="5"/>`);
const korn=L('M640 190 L840 190 L840 596',9);
HAIR.port=HAIR.tuft+`<path d="M-54 -40 L-48 -86 Q0 -106 48 -86 L54 -40 Q0 -58 -54 -40Z" fill="#C2477F" stroke="${INK}" stroke-width="6" stroke-linejoin="round"/><path d="M-50 -52 Q0 -70 50 -52" fill="none" stroke="${G}" stroke-width="9"/>`;
HAIR.portm=HAIR.port+`<path d="M-56 6 C-60 60 -26 96 0 96 C26 96 60 60 56 6 C42 22 20 12 0 12 C-20 12 -42 22 -56 6Z" fill="#8A6A4A" stroke="${INK}" stroke-width="6" stroke-linejoin="round"/>`;
const clip=s=>`<clipPath id="dr"><rect x="-400" y="0" width="1234" height="700"/></clipPath><g clip-path="url(#dr)">${s}</g>`;
const div2=(x)=>`<g transform="translate(${x-522},-20)"><rect x="372" y="372" width="300" height="130" rx="34" fill="#C2477F" stroke="${INK}" stroke-width="7"/><rect x="352" y="450" width="340" height="66" rx="22" fill="#C2477F" stroke="${INK}" stroke-width="7"/></g>`;
const lop=(x,t)=>`<g transform="translate(${x},596)">${[-86,-50,46,84].map((q,i)=>L(`M${q} -90 L${q+Math.sin(t*9+i*2)*14} 0`,12)).join('')}<rect x="-110" y="-190" width="220" height="116" rx="44" fill="#fff" stroke="${INK}" stroke-width="7"/><path d="M-60 -186 q30 50 -10 60 q-40 -6 -36 -40Z M30 -150 q40 -10 44 30 q-30 34 -54 6Z" fill="${INK}"/><g transform="translate(128,-196)"><path d="M-30 -30 L-44 -56 M22 -34 L38 -58" stroke="#E3B877" stroke-width="11" stroke-linecap="round"/><ellipse rx="42" ry="38" fill="#fff" stroke="${INK}" stroke-width="7"/><ellipse cx="14" cy="18" rx="32" ry="20" fill="#F3C6D6" stroke="${INK}" stroke-width="5"/><circle cx="4" cy="-10" r="6" fill="${INK}"/></g></g>`;
const badgeO=(t,l)=>badge(285,158,step(t,l),0,t,200);
film({cut:24.6,fund:3.6,l1:'kur e mban derën pak',l2:'kur e mban derën për krejt',h:['Edhe dera','lëshohet.'],p:'S’e ke ti radhën gjithmonë.',nate:nt,
 siper(t){const av=(a,b)=>t>a&&t<b;let s='';
  if(t<6){const vx=mix(150,960,P(t,1,2.6)),bx=t<3.6?500:mix(500,960,P(t,3.6,1.6));s=D(1)+clip((t<3.6&&t>.2?ecje(vx,t,10,{col:V,hair:'bun',look:8,eyes:'^',mouth:av(1.2,3)?fol(t):'smile'}):'')+(t>=3.6?ecje(bx,t,10,{col:B,look:8,eyes:'^',mouth:'smile'}):''))+korn+(t<3.6?njeri(500,{col:B,look:-6,eyes:'o',mouth:av(2.6,3.6)?fol(t):'smile',lh:[420,440],rh:[598,400]}):'')}
  else{const q=av(9,13)||t>19;s=divP+body(420,510,{col:B,look:8,eyes:q?'^':'o',mouth:av(6.4,8.4)?fol(t):q?'open':'smile',dy:q?Math.sin(t*13)*4:0,lh:[350,470],rh:[500,424]})+body(640,510,{col:V,hair:'bun',look:-8,eyes:q?'^':'o',mouth:av(14.8,17)?fol(t):q?'open':'smile',dy:q?Math.sin(t*13+1)*4:0,lh:[566,424],rh:[720,470]})+tea(506,436,.9)+tea(560,436,.9)+divM}
  return base(nt(t))+zv(s)+BL(t,[[340,165,'faleminderit!',1.2,3.2,{z:46}],[500,165,'ç’ka sot?',6.4,8.4,{c:B,tc:'#fff'}],[690,165,'asgjë, rrimë',14.8,17,{sd:1,z:46}]])},
 poshte(t){const av=(a,b)=>t>a&&t<b;let s='',w='';const N=t<11?'tuft':t<14.4?'port':'portm';
  const ec=(a,d,o)=>t>a&&t<a+d?ecje(mix(-120,960,(t-a)/d),t+o.fz,11,{look:8,eyes:'^',mouth:Math.floor(t*4)%2?'open':'smile',...o}):'';
  w+=ec(.6,2.4,{col:V,hair:'bun',fz:0})+ec(3.2,2,{col:G,hair:'must',fz:1})+ec(4,2,{col:'#D9703F',hair:'bob',fz:2})+ec(4.8,2,{col:'#8C93B8',hair:'tuft',fz:3});
  if(av(6.9,9.8)){const X=mix(-200,1140,(t-6.9)/2.9);w+=ecje(X-190,t,10,{col:G,hair:'must',look:8,mouth:'wob',rh:[X-150,440]})+ecje(X+170,t+1,10,{col:'#8C93B8',look:8,mouth:'wob',lh:[X+140,440]})+div2(X)}
  if(av(11.2,14.2))w+=lop(mix(-200,1000,(t-11.2)/3),t);
  const pu=E(P(t,21.8,.5)),lk=E(P(t,22.6,.35));
  const fl=av(1.2,1.3)||av(5.6,6.8)||av(9.8,11)||av(16.6,18.2)||av(19.8,21.4);
  if(t>18.2)w+=''; 
  s=D(t>22.6?Math.max(0,1-lk):1)+clip(w)+korn;
  const bx=mix(500,330,pu);
  if(t>15)s+=njeri(mix(-100,300,E(P(t,15,1.2)))-pu*130,{col:V,hair:'bun',look:8,eyes:t>21.8?'^':'o',mouth:av(16.2,18)?fol(t):t>21.8?'open':'flat',lh:[mix(-180,220,E(P(t,15,1.2)))-pu*130,440],rh:t>21.4?[mix(400,250,pu),420]:[mix(-20,380,E(P(t,15,1.2))),440]});
  s+=njeri(bx,{col:B,hair:N,look:t>15&&t<21.8?-8:av(6.9,14.4)?-6:-4,eyes:av(6.9,9.6)||av(11.2,14.2)?'w':t>22.4?'^':t>9?'h':'o',bags:t>11&&t<22.4,mouth:t<11&&fl||av(18.4,21)?fol(t):t>22.4?'open':t>5?'wob':'smile',lh:t>21.4?[mix(420,262,pu),420]:[420,440],rh:t<21.8?[598,400]:[bx+84,440]});
  const O=[[0,'sot'],[9.6,'nesër'],[14.4,'dita 40']];
  const tr=av(22.9,23.8)?`<g transform="translate(${740+Math.sin(t*60)*4},400) rotate(-6)"><text font-family="Anton" font-size="84" text-anchor="middle" fill="${R}" stroke="${INK}" stroke-width="15" paint-order="stroke" stroke-linejoin="round">TRAK!</text></g>`:'';
  return base(nt(t))+(t>3?badgeO(t,O):'')+zv(s)+tr+BL(t,[[340,165,'faleminderit!',1.1,2.8,{z:42}],[540,165,'s’ka gjë!',3.2,4.8,{c:B,tc:'#fff'}],[540,165,'...s’ka gjë',5.6,7,{c:B,tc:'#fff',z:46}],[540,165,'edhe divani?',7.6,9.5,{c:B,tc:'#fff',z:46}],[540,165,'LOPË?!',11.8,14,{c:B,tc:'#fff'}],[400,165,'ende këtu?!',16.2,18.1,{}],[540,165,'s’di si lëshohet',18.4,21,{c:B,tc:'#fff',z:46}],[400,165,'kështu.',21.2,22.6,{}]])},
 fig:u=>head(450,40,{hair:'port',eyes:'^',mouth:'smile'})+`<g transform="translate(560,-60) scale(.42)"><g transform="translate(-600,-160)">${D(1)}${korn}</g></g>`});
