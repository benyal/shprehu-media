// gabimi: kush ia fal vetes dhe kush e mban mend 40 vjet
const DTG=[[0,'sot'],[5.6,'nesër'],[8.9,'pas|1 viti'],[12.4,'pas|10 vjetësh'],[16.8,'pas|40 vjetësh']];
const mjekr=t=>t<12.4?'tuft':t<16.8?'must':'plak';
function dhoma(t,o,ex,kd){let s=base(0)+win(700,140,170,170,0,.3)+badge2(300,210,step(t,DTG).split('|'));return s+zv(ex)}
const tav=L('M560 452 L860 452',16,'#A8743A')+L('M590 460 L582 596 M830 460 L838 596',12,'#A8743A');
const cop=(k)=>`<g opacity="${k}">`+[[640,590,20],[676,584,-30],[606,586,60],[704,592,10]].map(([x,y,r])=>`<path transform="translate(${x},${y}) rotate(${r})" d="M-14 0 L0 -26 L14 0 Z" fill="#DDF3FA" stroke="${INK}" stroke-width="5" stroke-linejoin="round"/>`).join('')+'</g>';
function rrezimi(t){const k=P(t,0,.75);return t<.75?gota(660,452+k*k*140,k*150):''}
const krak=t=>t>.72&&t<1.7?`<g transform="translate(650,520) rotate(-8) scale(${S(P(t,.72,.3))})">${T(0,0,96,'KRAK!',R,'middle','Anton')}</g>`:'';
const gc=(x,y,z,t)=>z<.03?'':cloud(x,y,z,t)+`<g transform="translate(${x},${y+24*z}) scale(${z*1.05})">${gota(0,0,Math.sin(t*2)*10)}</g>`;
const nip=(x,t)=>`<g transform="translate(${x},596) scale(.62)">${L('M-30 -8 L-30 0 M30 -8 L30 0',9)}${body(0,-6,{col:R,hair:'tuft',mouth:t>18&&t<20.2?fol(t):'smile',look:-10,lh:[-100,-60],rh:[100,-60]})}</g>`;
const shkop=L('M372 440 C372 410 340 410 340 436 M372 440 L372 594',9,'#8B5E34');
film({cut:23.8,fund:3.6,l1:'kur ia fal vetes',l2:'kur s’ia fal vetes',h:['Askush s’e mban','mend. Veç ti.'],p:'Fale veten. Ishte veç një gotë.',nate:()=>0,
 siper(t){let e='';if(t<5.6)e+=tav+gota(760,452)+gota(820,452)+cop(t>.75?1-P(t,4.2,.6):0)+rrezimi(t);const sw=t>2.9&&t<5.2;
  if(t<5.6)e+=njeri(460,{col:B,eyes:t<1.6?'w':t>4.6?'^':'o',mouth:t>1.5&&t<2.9?fol(t):t<1.5?'wob':'smile',look:8,lh:[390,440],rh:t<.4?[640,430]:[560+(sw?Math.sin(t*9)*24:0),440]})+(sw?L(`M${560+Math.sin(t*9)*24} 380 L${620+Math.sin(t*9)*40} 570`,9,'#A8743A')+`<path d="M${600+Math.sin(t*9)*40} 562 h44 l10 30 h-64 Z" fill="${G}" stroke="${INK}" stroke-width="6"/>`:'')+krak(t);
  else if(t<8.9)e+=njeri(460,{col:B,eyes:'^',mouth:'open',dy:Math.sin(t*14)*5,lh:[380,380+Math.sin(t*12)*30],rh:[550,330+Math.sin(t*12)*30]})+njeri(770,{col:V,hair:'bun',eyes:'^',mouth:'open',dy:Math.sin(t*14+1)*5,lh:[680,330-Math.sin(t*12)*30],rh:[850,380]});
  else if(t<12.4)e+=njeri(460,{col:B,eyes:'^',mouth:'smile',lh:[380,440],rh:[590,356]})+njeri(770,{col:V,hair:'bun',eyes:'^',mouth:'smile',lh:[646,356],rh:[850,440]})+gota(596,352,10+Math.sin(t*7)*6)+gota(640,352,-10-Math.sin(t*7)*6);
  else if(t<16.8)e+=njeri(460,{col:'#3A4152',hair:'must',eyes:'^',mouth:'smile',lh:[380,440],rh:[600,440]})+njeri(720,{col:'#fff',hair:'nuse',eyes:'^',mouth:'smile',lh:[606,440],rh:[800,430]});
  else e+=shkop+njeri(460,{col:B,hair:'plak',eyes:t>20.4&&t<22?'o':'^',mouth:t>20.6&&t<22.2?fol(t):'smile',look:8,lh:[372,430],rh:[540,440]})+nip(705,t);
  return dhoma(t,0,e)+BL(t,[[570,165,'ups, më fal',1.5,3,{c:B,tc:'#fff'}],[570,165,'gëzuar!',9.3,11.6,{c:B,tc:'#fff'}],[565,165,'po!',13.4,15.8,{c:B,tc:'#fff'}],[600,352,'a ke thyer gjë?',17.9,20.2,{z:44}],[565,165,'cila gotë?',20.6,99,{c:B,tc:'#fff'}]])},
 poshte(t){let e='';if(t<5.6)e+=tav+gota(760,452)+gota(820,452)+cop(t>.75?1:0)+rrezimi(t);
  if(t<5.6)e+=njeri(460,{col:B,eyes:'w',mouth:'wob',look:8,lh:t>2?[410,250]:[390,440],rh:t<.4?[640,430]:t>2?[512,250]:[560,440]})+krak(t);
  else if(t<8.9)e+=njeri(560,{col:B,eyes:'h',mouth:'sad',lh:[480,440],rh:[640,440]});
  else if(t<12.4)e+=`<path d="M400 596 L400 470 L820 470 L820 596" fill="#fff" stroke="${INK}" stroke-width="8"/>`+[0,1,2,3,4,5].map(i=>`<circle cx="${430+i*72}" cy="${470-(i%2)*14}" r="32" fill="#fff" stroke="${INK}" stroke-width="6"/>`).join('')+head(560,370,{eyes:'w',mouth:'flat'})+`<rect x="396" y="482" width="428" height="112" fill="#fff"/>`+L('M400 482 L400 596 M820 482 L820 596',8)+[0,1,2,3].map(i=>`<path d="M${676+i*16} ${310+((t*160+i*40)%130)} l0 20" stroke="#7FB6CC" stroke-width="7" stroke-linecap="round"/>`).join('')+L('M790 470 L790 270 L700 270 L700 292',9,'#8C93B8');
  else if(t<16.8)e+=njeri(460,{col:'#3A4152',hair:'must',eyes:'h',mouth:'flat',look:-6,lh:[380,440],rh:[600,440]})+njeri(720,{col:'#fff',hair:'nuse',eyes:'^',mouth:'smile',lh:[606,440],rh:[800,430]});
  else e+=shkop+njeri(460,{col:B,hair:'plak',eyes:t>20.4?'w':'h',mouth:t>20.6?fol(t):'flat',look:8,lh:[372,430],rh:[540,440]})+nip(705,t);
  const cxx=t<5.6?430:t<8.9?530:t<12.4?530:430;
  return dhoma(t,0,e)+gc(t<5.6||t>=12.4?462:548,t>8.9&&t<12.4?250:166,lerp(t,[[0,0],[1.6,.6,.4],[5.6,.7,.2],[12.4,.72,.3],[16.8,.78,.3]]),t)+BL(t,[[580,165,'e thyva para të gjithëve',2.2,5,{m:1,z:44}],[660,190,'çka mendojnë tash?',6,8.7,{m:1,z:44}],[650,290,'pse s’e mbajta më fort?',9.3,12.2,{m:1,z:42}],[580,165,'ajo gota...',13.4,16.4,{m:1}],[600,352,'a ke thyer gjë?',17.9,20.2,{z:44}],[565,165,'e martë, ora 19:42',20.6,99,{c:B,tc:'#fff',z:46}]])},
 fig:u=>head(540,40,{eyes:'^',mouth:'smile'})+gota(680,100,P(u,.6,.5)*0)});
