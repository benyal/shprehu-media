// kalon: reja mbi koke
const VC={c:'#E4DCF6',z:46},MC={c:B,tc:'#fff',z:46},TC={c:'#F9D3E3',z:46},GC={c:'#FCE7A8',z:46},KC={c:'#FAD3C5',z:46};
HAIR.tez=`<path d="M-62 18 C-78 -70 -34 -86 0 -80 C34 -86 78 -70 62 18 C54 -26 32 -46 0 -48 C-32 -46 -54 -26 -62 18Z" fill="${INK}"/><circle cx="-60" cy="30" r="9" fill="${G}" stroke="${INK}" stroke-width="4"/><circle cx="60" cy="30" r="9" fill="${G}" stroke="${INK}" stroke-width="4"/>`;
const rri=(x,o)=>njeri(x,{lh:[x-72,440],rh:[x+72,440],...o});
const fj=(t,a,d,x,y,s,z=110)=>t>a&&t<a+d?`<g transform="translate(${x},${y}) rotate(-6) scale(${S(P(t,a,.3))})"><text font-family="Anton" font-size="${z}" text-anchor="middle" fill="${R}" stroke="${INK}" stroke-width="16" paint-order="stroke" stroke-linejoin="round">${s}</text></g>`:'';
window.W0='#CBDDE8';window.F0='#AFC0CF';window.LIM=200;
const re=(x,y,k=1,c='#7C86A3')=>k<.03?'':`<g transform="translate(${x},${y}) scale(${k})"><path d="M-84 26 C-116 22 -108 -18 -78 -16 C-76 -48 -28 -54 -16 -32 C4 -58 52 -46 50 -18 C88 -26 110 20 78 26Z" fill="${c}" stroke="${INK}" stroke-width="7" stroke-linejoin="round"/></g>`;
const shi=(t,x,w,y0,y1,n=12)=>[...Array(n).keys()].map(i=>{const u=(t*1.5+i*.37)%1,xx=x-w/2+((i*73)%w),y=mix(y0,y1,u);return y>y1-16?'':L(`M${xx} ${y} l-4 20`,5,'#4E86B8')}).join('');
const cad=(x,y,k,w=190)=>k<.03?'':`<g transform="translate(${x},${y}) scale(${k},${Math.min(1,k)})">${L('M0 -60 L0 222',8)}<path d="M${-w} 0 C${-w*.9} -74 ${-w*.4} -62 0 -62 C${w*.4} -62 ${w*.9} -74 ${w} 0 Q${w*.84} -20 ${w*.67} 0 Q${w*.5} -20 ${w*.33} 0 Q${w*.17} -20 0 0 Q${-w*.17} -20 ${-w*.33} 0 Q${-w*.5} -20 ${-w*.67} 0 Q${-w*.84} -20 ${-w} 0Z" fill="${R}" stroke="${INK}" stroke-width="7" stroke-linejoin="round"/></g>`;
const uje=(t,h,o)=>h<2?'':`<path d="M-120 ${596-h} ${[...Array(14).keys()].map(i=>`q25 ${Math.sin(t*3+i)*9-9} 50 0 t50 0`).join(' ')} L1300 597 L-120 597Z" fill="#6FA9D6" opacity="${o}"/>`;
const rose=(x,y,t)=>`<g transform="translate(${x},${y+Math.sin(t*3)*5}) rotate(${Math.sin(t*3)*4})"><path d="M-46 0 C-58 -34 -30 -30 -6 -26 C4 -30 2 -44 2 -52 C4 -84 50 -80 46 -46 C46 -24 52 14 4 16 C-22 18 -40 14 -46 0Z" fill="${G}" stroke="${INK}" stroke-width="6" stroke-linejoin="round"/><path d="M44 -58 L70 -50 L44 -42Z" fill="${R}" stroke="${INK}" stroke-width="5" stroke-linejoin="round"/><circle cx="28" cy="-58" r="5" fill="${INK}"/></g>`;
const O1=[[0,'16:00'],[9,'16:40'],[16,'17:30'],[20.6,'18:10']],O2=[[0,'16:00'],[3.6,'16:40'],[8,'17:30'],[12,'18:10'],[18,'19:00']];
film({cut:24.6,fund:3.6,l1:'kur rrinë me ty derisa kalon',l2:'kur të thonë „kalon“ dhe kalojnë',h:['Rri me dikë','derisa të kalojë.'],p:'Ndonjëherë mjafton kaq.',nate:()=>0,
 siper(t){const av=(a,b)=>t>a&&t<b,u=E(P(t,5.7,.5)),c=S(P(t,6,.4)),h=av(10.9,12.6),j=h?Math.sin(t*12)*4:0,fu=E(P(t,18.6,2.2)),rk=mix(mix(.92,.55,c),0,fu);
  const rx=mix(500,430,c),ry=mix(192,164,c),kaf=t>13;let s='';
  if(fu<.9)s+=shi(t,t<6?500:600,t<6?150:380,t<6?226:150,t<6?300:186,t<6?8:0)+(t<6?shi(t,500,190,300,588,10):'');
  if(t>6&&fu<.8)s+=shi(t,330,120,200,590,7)+shi(t+.4,846,90,200,590,6);
  s+=re(rx,ry,rk);
  s+=`<g>${cad(600,246,c)}</g>`;
  s+=body(500,592+(t<0?0:0),{col:B,look:8,eyes:h||t>20.8?'^':'o',mouth:av(.5,2.2)||av(4.5,5.3)||av(8,8.7)||av(14.6,15.8)||av(16.4,17.5)||av(20.8,22)?fol(t):h?'open':t<4.4?'sad':t<16?'smile':'smile',dy:j,lh:[436,560],rh:kaf?[548,524]:[560,566]});
  const vo={col:V,hair:'bun',look:-8,eyes:h||t>22.4?'^':'o',mouth:av(2.7,4.1)||av(6.4,7.7)||av(9.1,10.7)||av(13.1,14.2)||av(17.9,19.5)||av(22.5,24)?fol(t):h?'open':t<2.6?'flat':'smile',dy:-j};
  s+=u<.02?rri(690,vo):(u<.98?kembe(690,mix(500,592,u)):'')+body(690,mix(500,592,u),{...vo,lh:c>.3?[602,446]:[640,500],rh:kaf?[728,528]:[754,560]});
  if(kaf)s+=tea(552,546,.8)+tea(728,552,.8);
  return base(0)+badge(285,158,step(t,O1),0,t)+zv(s)+BL(t,[[425,345,'s’po kalon',.5,2.4,{...MC,sd:1}],[685,165,'a rri me ty?',2.6,4.2,VC],[425,345,'po.',4.4,5.5,{...MC,sd:1}],[685,165,'kam edhe unë',6.3,7.8,VC],[425,345,'ku?',7.9,8.9,{...MC,sd:1}],[685,165,'e lashë n’shpi',9.1,10.8,VC],[425,345,'HAHAHA',10.9,12.6,{...MC,sd:1}],[685,165,'çaj?',13,14.3,VC],[425,345,'me shi.',14.5,15.9,{...MC,sd:1}],[425,345,'a kalon?',16.3,17.6,{...MC,sd:1}],[685,165,'s’e di. po rri.',17.8,19.7,VC],[425,345,'pushoi!',20.7,22.1,{...MC,sd:1}],[685,165,'rrimë edhe pak',22.4,99,VC]])},
 poshte(t){const av=(a,b)=>t>a&&t<b,c=S(P(t,21.9,.4)),H=lerp(t,[[0,0],[3,30,2],[7,80,2],[11,150,2],[21.9,40,2]]),u=E(P(t,21.4,.5));
  const kal=(a,b,e,o,f)=>{if(t<a||t>e+1.9)return'';const x=t<e?mix(1260,750,E(P(t,a,b-a))):mix(750,-160,P(t,e,1.9));return t>b&&t<e?rri(750,o)+(f?f(750):''):ecje(x,t,9,o)+(f?f(x):'')};
  let s=kal(.2,1.2,2.5,{col:'#C2477F',hair:'tez',look:-8,eyes:'o',mouth:av(1.2,2.4)?fol(t):'smile'})+kal(3.6,4.6,6,{col:G,hair:'must',look:-8,eyes:'o',mouth:av(4.6,5.9)?fol(t):'flat'})+kal(8.2,9.2,10.7,{col:'#7FB6CC',hair:'bob',look:-8,eyes:'o',mouth:av(9.2,10.6)?fol(t):'smile'});
  if(t>11.8&&t<17){const x=t<15?mix(1320,740,E(P(t,11.8,1.2))):mix(740,-260,P(t,15,1.9)),y=596-H+8+Math.sin(t*3)*5;s+=`<g transform="rotate(${Math.sin(t*3)*2.5} ${x} ${y})">${body(x,y+10,{col:R,hair:'plak',look:-8,eyes:'o',mouth:av(13,14.7)?fol(t):'flat',lh:[x-112,y-60],rh:[x+96,y-60]})}${L(`M${x-118} ${y-92} L${x-176+Math.sin(t*4)*20} ${y+70}`,10,'#8A5A2B')}<path d="M${x-170} ${y-26} L${x+170} ${y-26} C${x+150} ${y+44} ${x+96} ${y+52} ${x} ${y+52} C${x-96} ${y+52} ${x-150} ${y+44} ${x-170} ${y-26}Z" fill="#B9793F" stroke="${INK}" stroke-width="7" stroke-linejoin="round"/></g>`}
  if(t>10&&t<18.6)s+=rose(t<16.6?mix(1240,520,E(P(t,10,5))):mix(520,-160,P(t,17.2,1.4)),596-H,t);
  s+=re(mix(330,440,c),mix(204,160,c),mix(.8,.5,c));
  s+=c<.3?shi(t,330,150,236,596-H,12):shi(t,160,100,200,560,6)+shi(t+.4,690,80,200,560,5);
  s+=cad(430,246,c);
  const ko={col:V,hair:'bun',look:-8,eyes:t>23.6?'^':'o',mouth:av(19.4,20.5)||av(22.5,24)?fol(t):t>21.5?'smile':'flat'};
  if(t>17.9)s+=t<19.2?ecje(mix(1260,530,E(P(t,17.9,1.3))),t,9,ko):(u<.98?kembe(530,mix(500,592,u)):'')+body(530,mix(500,592,u),{...ko,lh:c>.3?[434,446]:[470,mix(440,500,u)],rh:[596,mix(440,560,u)]});
  s+=body(330,592,{col:B,look:8,eyes:t>22.6?'^':av(13,15.5)?'w':'o',mouth:av(7.5,8)||av(16.9,17)||av(20.9,21.7)||av(7.2,8.1)?fol(t):t>22?'smile':'sad',lh:[266,560],rh:[392,560]});
  s+=uje(t,H,.62);
  return base(0)+badge(285,158,step(t,O2),0,t)+zv(s)+BL(t,[[700,165,'kalon.',1.2,2.5,{...TC,sd:1,z:52}],[700,165,'kalon, kalon',4.6,6,{...GC,sd:1}],[450,320,'kur?',7.1,8.2,MC],[700,165,'gjithçka kalon',9.2,10.7,{c:'#CFE6EF',sd:1}],[690,165,'KALON!',13,15,{...KC,sd:1,z:56}],[545,330,'mak.',16.4,17.3,{z:46}],[560,165,'a kaloi?',19.3,20.6,VC],[395,165,'jo.',20.8,21.5,MC],[560,165,'rri me ty',22.4,99,VC]])},
 fig:u=>cad(540,-40,.8)+head(470,50,{eyes:'^',mouth:'smile'})+head(620,50,{hair:'bun',eyes:'^',mouth:'smile'})});
