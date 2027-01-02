// vendi: "ulu me ne" ose askush s'te sheh
const taba=(x,y)=>L(`M${x-56} ${y} L${x+56} ${y}`,12,'#A8743A')+`<path d="M${x-40} ${y-8} q28 -34 56 0Z" fill="#E3B877" stroke="${INK}" stroke-width="5"/>`+tea(x+38,y-4,.6);
const tavG=L('M400 470 L950 470',18,'#A8743A')+L('M440 478 L432 596 M910 478 L918 596',12,'#A8743A');
const karr=x=>L(`M${x-50} 400 L${x-50} 596 M${x-50} 510 L${x+44} 510 M${x+44} 510 L${x+44} 596`,12,'#8B5E34');
const N=[[V,'bun'],[G,'must'],['#D9703F','bob']];
const gru=(t,xs,o=[])=>xs.map((x,i)=>body(x,512,{col:N[i][0],hair:N[i][1],eyes:'o',mouth:'smile',lh:[x-54,462],rh:[x+54,462],...(o[i]||{})})).join('');
const bg=()=>base(0)+win(230,102,92,92,0,.2);
film({cut:24.4,fund:3.6,l1:'kur dikush të bën vend',l2:'kur askush s’të sheh',h:['Bëji vend','dikujt sot.'],p:'Mjafton një „ulu me ne“.',nate:()=>0,
 siper(t){const av=(a,b)=>t>a&&t<b,m=E(P(t,3.8,.6)),ul=t>5,xs=[mix(520,610,m),mix(680,745,m),mix(840,880,m)],qe=av(12,15.6);const wk=t<1.1,bx=mix(-80,262,E(P(t,-.4,1.5)));let s='';
  const o=[{mouth:av(1.8,3.6)||av(7.4,8.8)||av(10.6,12)?fol(t):qe?'open':'smile',eyes:qe?'^':'o',look:t>1.3&&t<19||t>19.6?-8:4},{mouth:qe?'open':'smile',eyes:qe?'^':'o',look:t>2.2&&t<12?-8:0},{mouth:qe?'open':'smile',eyes:qe?'^':'o',look:t>2.6&&t<12?-8:-4}].map((q,i)=>({...q,dy:qe?Math.sin(t*13+i)*4:0}));
  if(!ul)s+=(wk?ecje(bx,t,10,{col:B,look:8,mouth:'flat',lh:[bx+30,430],rh:[bx+110,430]}):njeri(262,{col:B,look:8,eyes:t>2.6?'o':'w',mouth:t>2.6?'smile':'wob',lh:[300,432],rh:[372,432]}))+taba(wk?bx+72:334,424);
  if(t>19){const x=mix(-80,250,E(P(t,19,1)));s+=(t<20?ecje(x,t,10,{col:'#8C93B8',hair:'tuft',look:8,mouth:'flat',lh:[x+20,430],rh:[x+90,430]}):njeri(250,{col:'#8C93B8',look:8,eyes:t>22.6?'o':'w',mouth:t>22.6?'smile':'wob',lh:[270,432],rh:[332,432]}))+taba(x+56,424)}
  s+=gru(t,xs,o);if(ul)s+=body(464,512,{col:B,eyes:qe?'^':'o',look:t>19.4?-8:8,mouth:av(9,10.4)||av(20.6,22.8)?fol(t):qe?'open':'smile',dy:qe?Math.sin(t*13+2)*4:0,lh:t>20.4?[390,420]:[420,462],rh:[524,462]});
  s+=tavG;s+=ul?tea(500,458,.8)+tea(570,458,.8)+tea(690,458,.8)+tea(820,458,.8):tea(600,458,.8)+tea(700,458,.8)+tea(800,458,.8);
  return bg()+zv(s)+BL(t,[[600,165,'hej, ulu me ne!',1.8,3.8,{z:50}],[660,165,'nga je?',7.4,8.8,{}],[510,165,'nga Peja',9,10.4,{c:B,tc:'#fff'}],[660,165,'edhe unë!!',10.6,12,{}],[600,165,'hahaha',12.4,15,{c:B,tc:'#fff'}],[510,165,'hej, ulu me ne!',20.6,99,{c:B,tc:'#fff',z:50}]])},
 poshte(t){const av=(a,b)=>t>a&&t<b;let s='';const bx=mix(-80,262,E(P(t,-.4,1.5))),qe=av(5.8,7.8),iku=t>16.4,x2=mix(262,-120,P(t,16.4,2));
  const o=[{mouth:av(1.6,2.4)||av(18.9,20.6)?fol(t):qe?'open':'smile',eyes:qe?'^':'o',look:t>18.6?-8:8},{mouth:av(3,4.4)||av(20.9,22.4)?fol(t):qe?'open':'smile',eyes:qe?'^':t>22.6?'o':'o',look:t>20.6?-8:0},{mouth:av(8.6,10)||av(12,13.4)?fol(t):qe?'open':'smile',eyes:qe?'^':'o',look:t>21.4?-8:-8}].map((q,i)=>({...q,mouth:t>22.6?'sad':q.mouth,dy:qe?Math.sin(t*13+i)*4:0}));
  if(t<1.1)s+=ecje(bx,t,10,{col:B,look:8,mouth:'flat',lh:[bx+30,430],rh:[bx+110,430]})+taba(bx+72,424);
  else if(t<9)s+=njeri(262,{col:B,look:t>8?-8:8,eyes:av(4.8,5.8)?'o':t>8?'o':'w',mouth:av(4.8,5.7)?fol(t):t>5.8?'sad':'wob',lh:[300,432],rh:[372,432]})+taba(334,424);
  else if(!iku)s+=karr(262)+L('M296 516 L330 516 L330 594 M270 516 L300 516 L300 594',10)+body(262,520,{col:B,look:6,dy:6,eyes:t>13.6?'-':'o',mouth:t>13.6?'sad':'flat',lh:[230,470],rh:[332,440]})+phone(350,408,8,t,t<13.6);
  else s+=karr(262)+(t<18.4?ecje(x2,t,9,{col:B,look:-8,mouth:'sad',eyes:'o'}):'');
  s+=gru(t,[520,680,840],o)+tavG+tea(600,458,.8)+tea(700,458,.8)+tea(800,458,.8);
  return bg()+zv(s)+BL(t,[[430,165,'a t’i pyes?',2.4,4.4,{m:1}],[430,165,'a është i li...',4.8,5.8,{c:B,tc:'#fff',z:36}],[600,165,'HAHAHA',5.9,7.8,{z:60}],[430,165,'s’ka gjë.',8,9.2,{m:1}],[440,165,'po bëj sikur shkruaj',10,13,{m:1,z:46}],[600,165,'kush ishte ai?',18.9,20.7,{}],[720,165,'cili?',20.9,99,{}]])},
 fig:u=>karr(440).replace(/^/,'<g transform="translate(330,-160) scale(.36)">')+'</g>'+head(470,40,{eyes:'^',mouth:'smile'})+head(620,40,{hair:'bun',eyes:'^',mouth:'smile'})});
