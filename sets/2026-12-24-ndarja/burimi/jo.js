// kur di te thuash "jo": kutite e te tjereve
const KU=[['PUNA','#C98F55'],['MACJA','#E3A857'],['BARTJA','#B9794A'],['DASMA','#D9A066'],['RAPORTI','#C98F55'],['VALIXHJA','#B9794A']];
const kuti=(x,y,i,r=0)=>`<g transform="translate(${x},${y}) rotate(${r})"><rect x="-92" y="-58" width="184" height="58" rx="6" fill="${KU[i][1]}" stroke="${INK}" stroke-width="6"/>${T(0,-14,42,KU[i][0],INK,'middle','Anton')}</g>`;
const mace=(x,y,t)=>`<g transform="translate(${x},${y})"><path d="M-40 0 C-46 -44 -20 -56 0 -54 C24 -56 44 -40 40 0 Z" fill="#8C93B8" stroke="${INK}" stroke-width="6"/><path d="M-30 -50 L-34 -80 L-8 -60 M8 -60 L30 -80 L28 -48" fill="#8C93B8" stroke="${INK}" stroke-width="6" stroke-linejoin="round"/>${L('M-18 -34 q6 5 12 0 M6 -34 q6 5 12 0 M-6 -22 q6 6 12 0',4)}${L(`M38 -8 C70 -10 ${70+Math.sin(t*3)*10} -40 60 -56`,8,'#8C93B8')}</g>`;
const VIZ=[[-1,4.6,V,'bun'],[4.7,8.6,'#C2477F','bob'],[8.7,12.6,G,'must']];
function dera(t,b){let s='';for(const[a,z,c,h]of VIZ){const x=mix(1180,800,E(P(t,a,.5)))+420*P(t,z-.45,.45);if(t>=a&&t<z)s+=njeri(x,{col:c,hair:h,mouth:t<a+2.3?fol(t):b?'smile':'flat',look:-8,lh:[x-110,t<a+3.1&&b?430:440],rh:[x+84,440]});}return s}
const KERK=[[705,165,'ma bën një punë?',.25,2.2,{sd:1}],[705,165,'ma ruan macen?',5.1,6.9,{sd:1}],[705,165,'veç 5 minuta?',9.1,10.8,{sd:1}]];
const raft=`<rect x="60" y="140" width="40" height="10" fill="none"/>`;
film({cut:23.6,fund:3.6,l1:'kur thua „jo“',l2:'kur s’thua dot „jo“',h:['„Jo“ është','fjali e plotë.'],p:'Provoje sot, veç një herë.',nate:t=>lerp(t,[[0,0],[16,1,3]]),
 siper(t){const n=lerp(t,[[0,0],[16,1,3]]);const caj=t>13.2;const b0=base(n)+win(205,140,140,140,n,P(t,0,14));let s='';const fr=t>15.2,fx=mix(1180,760,E(P(t,15.2,.6)));
  s+=njeri(470,{col:B,mouth:t>2.5&&t<4||t>7.1&&t<8.4||t>11&&t<12.3||t>18.6&&t<20?fol(t):t>13?'smile':'flat',eyes:t>13&&t<15||t>20.4?'^':'o',look:t<13||t>15?8:0,lh:[390,440],rh:caj?[570,400]:[550,440]});if(caj)s+=tea(584,412,.95);
  s+=dera(t,0);if(fr)s+=njeri(fx,{col:V,hair:'bun',mouth:t>16&&t<18.3?fol(t):'smile',eyes:t>20.4?'^':'o',look:-8,lh:[fx-108,400],rh:[fx+84,440]})+tea(fx-122,412,.95);
  return b0+zv(s)+BL(t,[...KERK,[540,300,'sot s’mundem',2.5,4.2,{c:B,tc:'#fff'}],[540,300,'kësaj radhe jo',7.1,8.6,{c:B,tc:'#fff'}],[540,300,'jo, faleminderit',11,12.6,{c:B,tc:'#fff'}],[670,165,'a pijmë një çaj?',16,18.3,{sd:1}],[560,165,'po!',18.6,20.4,{c:B,tc:'#fff'}]].map(q=>q[1]==300?[560,165,...q.slice(2)]:q))},
 poshte(t){const n=lerp(t,[[0,0],[16,1,3]]);const b0=base(n)+win(205,140,140,140,n,P(t,0,14));let s='';const X=470,ra=t>16.6,AR=[2.9,7.4,11.4,13,13.7,14.4];const lk=ra?0:Math.sin(t*3)*P(t,12,2)*5;
  if(!ra)s+=njeri(X,{col:B,mouth:t>2.5&&t<4||t>7.1&&t<8.4||t>11&&t<12.3?fol(t):step(t,[[0,'flat'],[2.5,'smile'],[7.1,'flat'],[12.6,'wob']]),eyes:step(t,[[0,'o'],[12.8,'w']]),look:t<13?8:0,lh:[380,430],rh:[560,430]});
  else s+=`<path d="M330 594 C360 520 560 520 620 594 Z" fill="${B}" stroke="${INK}" stroke-width="7"/>`+head(286,540,{rot:-80,eyes:t>19.6?'w':'-',mouth:t>19.6?'wob':'flat',s:.95});
  AR.forEach((a,i)=>{if(t<a)return;const k=E(P(t,a,.5)),yy=478-i*58,xx=X+Math.sin(t*3+i)*lk*(i+1)*.8;if(!ra)s+=kuti(mix(760,xx,k),mix(430,yy,k)-Math.sin(k*3.14)*60,i,lk*(i-2)*.5);else{const f=P(t,16.6,.45)**2,px=[430,600,360,540,690,470][i],py=[596,596,540,540,596,484][i],pr=[4,-6,-8,7,12,-3][i];s+=kuti(mix(xx,px,f),mix(yy,py,f),i,mix(0,pr,f))}});
  s+=dera(t,1);if(t>17.4)s+=mace(470,mix(300,424,P(t,17.4,.3)),t);
  return b0+zv(s)+cloud(t>17?300:395,t>17?430:222,lerp(t,[[0,.05],[3.4,.3,.4],[7.8,.5,.4],[11.6,.7,.4],[14,.95,.5],[17,.02,.3]]),t)+BL(t,[...KERK,[560,165,'po, s’ka problem',2.5,4.3,{c:B,tc:'#fff'}],[560,165,'po, po',7.1,8.6,{c:B,tc:'#fff'}],[560,165,'veç lëre aty',11,12.6,{c:B,tc:'#fff'}],[600,165,'s’ka... problem',14.8,16.5,{c:B,tc:'#fff',z:44}],[800,215,'hej, je i lirë?',18,20,{sd:1}],[336,418,'...po',20.4,99,{c:B,tc:'#fff'}]])},
 fig:u=>head(540,40,{eyes:'^',mouth:'smile'})+kuti(760,110,0,P(u,.6,.8)*24)});
