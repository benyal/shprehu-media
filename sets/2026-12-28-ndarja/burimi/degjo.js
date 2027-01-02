// degjo: dikush te degjon, ose dikush te jep keshilla
const XA=420,XD=640;
const jog=(x,y,r=0)=>`<g transform="translate(${x},${y}) rotate(${r})"><rect x="-86" y="-24" width="172" height="48" rx="22" fill="#7FB6CC" stroke="${INK}" stroke-width="6"/><circle cx="66" cy="0" r="13" fill="none" stroke="${INK}" stroke-width="5"/>${L('M-46 -22 L-46 22',6,'#fff')}</g>`;
const zgj=(x,y,t)=>`<g transform="translate(${x+Math.sin(t*50)*2},${y})"><circle cx="-26" cy="-40" r="14" fill="${R}" stroke="${INK}" stroke-width="5"/><circle cx="26" cy="-40" r="14" fill="${R}" stroke="${INK}" stroke-width="5"/><circle r="42" fill="#fff" stroke="${INK}" stroke-width="7"/>${L('M0 0 L0 -26 M0 0 L18 10',6)}</g>`;
const lib=(x,y,r=0,c='#C2477F',tt='')=>`<g transform="translate(${x},${y}) rotate(${r})"><rect x="-74" y="-20" width="148" height="40" rx="5" fill="${c}" stroke="${INK}" stroke-width="6"/>${T(0,11,30,tt,'#fff','middle','Anton')}</g>`;
const pr=(x,y,r=0)=>`<g transform="translate(${x},${y}) rotate(${r})"><rect x="-70" y="-11" width="96" height="22" rx="10" fill="#fff" stroke="${INK}" stroke-width="5"/><path d="M22 -11 L86 -30 L78 -2 L90 24 L22 11Z" fill="#2F9F6B" stroke="${INK}" stroke-width="5" stroke-linejoin="round"/></g>`;
const bg=(t)=>base(1)+win(800,120,120,120,1,0);
film({cut:24.4,fund:3.6,l1:'kur dikush veç të dëgjon',l2:'kur dikush të jep këshilla',h:['Veç dëgjo.'],p:'S’ke pse e rregullon.',nate:()=>1,
 siper(t){const av=(a,b)=>t>a&&t<b,fl=av(.4,2.3)||av(4.4,10)||av(13.6,15.4)||av(19.2,21),z=lerp(t,[[0,.85],[4.6,.7,2],[7,.5,2],[9.4,.28,2],[12.4,.02,1.4]]),q=t>21.4;let s=divP;
  s+=body(XA,510,{col:B,look:8,eyes:t<4.4?'o':t>13.4?(q?'-':'o'):Math.floor(t)%4==3?'-':'o',mouth:fl?fol(t):t>10.4?'smile':'sad',rot:q?10:0,dx:q?14:0,lh:[350,470],rh:t>11?[500,424]:[496,470]});
  s+=body(XD,510,{col:V,hair:'bun',look:q?0:-8,eyes:q?'-':'o',mouth:av(2.6,4.2)||av(16,18.6)?fol(t):t>13?'smile':'flat',dy:av(4.6,10)?Math.max(0,Math.sin(t*2.6))*9:0,rot:q?-10:0,dx:q?-14:0,lh:t>11&&!q?[566,424]:[566,470],rh:[720,470]});
  if(t>11)s+=tea(506,436,.9);if(t>11&&!q)s+=tea(560,436,.9);s+=divM;
  return bg(t)+zv(s)+cloud(300,250,z,t)+BL(t,[[500,165,'sot ishte keq',.4,2.4,{c:B,tc:'#fff'}],[600,165,'trego',2.6,4.2,{sd:1}],[500,165,'së pari, në punë...',4.6,6.6,{c:B,tc:'#fff'}],[500,165,'...dhe pastaj...',7,9.6,{c:B,tc:'#fff'}],[500,165,'uh. mirë jam',13.6,15.6,{c:B,tc:'#fff'}],[600,165,'s’bëra asgjë',16,18.6,{sd:1}],[500,165,'pikërisht',19.2,21.2,{c:B,tc:'#fff'}]])},
 poshte(t){const av=(a,b)=>t>a&&t<b,z=lerp(t,[[0,.5],[2.8,.58,.4],[5.6,.68,.4],[8.4,.78,.4],[11.4,.88,.4],[14.4,.98,.4],[20.8,.6,.5]]);const vt=av(2.6,4.6)||av(5.4,7.4)||av(8.2,10.4)||av(11.2,13.4)||av(14.2,16)||av(16.8,18.4)||av(21.2,23.8);let s=divP;
  const bie=(a,y)=>mix(y-420,y,E(P(t,a,.45))),wb=Math.sin(t*3)*2;
  s+=body(XA,510,{col:B,look:t>12?0:8,eyes:t>14.4?'w':t>5.6?'h':'o',mouth:av(.4,2.3)||av(18.8,20)?fol(t):t>5.6?'wob':'sad',dy:Math.min(26,(t>5.6?7:0)+(t>8.4?7:0)+(t>11.4?7:0)+(t>14.4?5:0)),lh:[350,470],rh:[496,470]});
  s+=body(XD,510,{col:V,hair:'bun',look:-8,eyes:t>21?'^':'o',mouth:vt?fol(t):'smile',lh:vt&&t<18?[570,mix(410,350,Math.abs(Math.sin(t*6)))]:[566,470],rh:t>21?[720,350]:[720,470]});
  if(t>2.8)s+=gota(XA+22,bie(2.8,490),0,1);
  if(t>5.6)s+=`<g transform="rotate(${wb} ${XA} 210)">`+jog(XA+4,bie(5.6,206),-4)+(t>8.4?zgj(XA-2,bie(8.4,140),t):'')+(t>11.4?pr(XA+6,bie(11.4,86),8):'')+(t>14.4?lib(XA,bie(14.4,54),-5,'#5B4B8A','BUZËQESH'):'')+'</g>';
  s+=divM;if(t>21)s+=`<g transform="translate(728,330) rotate(12)"><rect x="-24" y="-44" width="48" height="88" rx="10" fill="${INK}"/><rect x="-17" y="-35" width="34" height="70" rx="4" fill="#DDF6FF"/></g>`;
  return bg(t)+zv(s)+(t>18.7&&t<20.8?'':cloud(290,330,z*.7,t))+BL(t,[[500,165,'sot ishte keq',.4,2.4,{c:B,tc:'#fff'}],[640,165,'pi ujë!',2.6,4.8,{}],[640,165,'provo joga!',5.4,7.6,{}],[640,165,'çohu në orën 5!',8.2,10.6,{z:46}],[640,165,'ha presh!',11.2,13.6,{}],[640,165,'veç buzëqesh!',14.2,16.4,{z:46}],[640,165,'a je më mirë?',16.8,18.5,{z:46}],[372,262,'...po',18.8,20.6,{sd:1,c:B,tc:'#fff'}],[640,165,'e ndihmova!',21.2,99,{z:48}]])},
 fig:u=>head(470,40,{eyes:'-',mouth:'smile'})+head(620,40,{hair:'bun',eyes:'o',mouth:'smile',look:-8})});
