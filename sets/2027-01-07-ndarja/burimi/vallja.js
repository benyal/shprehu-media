// vallja: hyr, ose "jo, jo, s'di" derisa mbetet vec fshesa
const DR=y=>`<path d="M-20 ${y} Q270 ${y+80} 540 ${y+18} Q810 ${y+80} 1100 ${y}" fill="none" stroke="${INK}" stroke-width="6"/>`+[...Array(9).keys()].map(i=>{const x=60+i*120,u=(x%540)/540,yy=y+Math.sin((x<540?x/540:(x-540)/540)*3.14)*50+(x<540?18*x/540:18*(1-(x-540)/540));return`<circle cx="${x}" cy="${yy+20}" r="15" fill="${[G,R,'#8FE3C4','#F29AC0'][i%4]}" stroke="${INK}" stroke-width="4"/>`}).join('');
const DF=y=>DR(y).replace(/fill="#[0-9A-Fa-f]{6}" stroke="#1E2433" stroke-width="4"/g,`fill="#5A648F" stroke="${INK}" stroke-width="4"`);
const N=[{col:V,hair:'bun'},{col:G,hair:'must'},{col:'#D9703F',hair:'bob'},{col:'#8C93B8',hair:'tuft'}];
const kemv=(x,t,i)=>{const a=Math.sin(t*6+i*.4)*26,u=Math.max(0,Math.sin(t*6+i*.4))*34;return L(`M${x-28} 494 L${x-28} 594 L${x-50} 596 M${x+28} 494 Q${x+48+a*.4} ${540-u*.4} ${x+30+a} ${594-u} l22 2`,9)};
const rend=(t,xs,o,sh)=>{const h=i=>-Math.abs(Math.sin(t*6+i*.4))*14;let s='';const g=xs.map((x,i)=>x+Math.sin(t*3)*16);
 g.forEach((x,i)=>{s+=`<g transform="translate(0,${h(i)})">${kemv(x,t,i)}${body(x,500,{eyes:'^',mouth:(Math.floor(t*2)+i)%3?'open':'smile',...o[i]})}</g>`});
 for(let i=0;i<g.length-1;i++)s+=L(`M${g[i]+58} ${364+h(i)} Q${(g[i]+g[i+1])/2} ${290} ${g[i+1]-58} ${364+h(i+1)}`,9);
 const p=sh=='L'?[g[0]-58,g[0]-110]:[g[g.length-1]+58,g[g.length-1]+104],q=sh=='L'?h(0):h(3);s+=L(`M${p[0]} ${364+q} L${p[1]} ${280+q}`,9)+`<path d="M${p[1]} ${280+q} q${Math.sin(t*9)*30} -40 ${-10+Math.sin(t*9)*46} -70 q34 6 40 34 q-4 26 -30 36Z" fill="#fff" stroke="${INK}" stroke-width="5" stroke-linejoin="round"/>`;return s};
const zq=s=>`<g transform="translate(540,596) scale(.82) translate(-540,-596)">${s}</g>`;const nota=(t)=>[0,1,2,3].map(i=>{const u=(t*.5+i/4)%1;return`<g opacity="${1-u}">${T(360+i*110,300-u*90,56,i%2?'♪':'♫','#F7C948')}</g>`}).join('');
const karr=x=>L(`M${x-50} 400 L${x-50} 596 M${x-50} 512 L${x+44} 512 M${x+44} 512 L${x+44} 596`,12,'#8B5E34');
const fsh=(x,y,r)=>`<g transform="translate(${x},${y}) rotate(${r})">${L('M0 -230 L0 0',12,'#A8743A')}<path d="M-34 60 L-20 0 L20 0 L34 60Z" fill="${G}" stroke="${INK}" stroke-width="6" stroke-linejoin="round"/>${L('M-14 58 L-8 10 M14 58 L8 10 M0 58 L0 10',4)}</g>`;
const O=[[0,'21:00'],[4.4,'22:30'],[8.4,'00:10'],[12.4,'01:50'],[15.8,'03:40']];
film({cut:24.6,fund:3.6,l1:'kur hyn në valle',l2:'kur thua „jo, jo, s’di“',h:['Hyr në valle.'],p:'Hapat askush s’i numëron.',nate:()=>1,
 siper(t){const av=(a,b)=>t>a&&t<b,k=E(P(t,5.2,.6)),pr=t>14;let s='';
  if(t<5.8)s=rend(t,[470,610,750,890],N.map((o,i)=>i?o:{...o,look:-8,mouth:av(.4,1.8)||av(3.5,5)?fol(t):'smile'}),'R')+njeri(mix(250,320,k),{col:B,look:8,eyes:'o',mouth:av(2,3.3)?fol(t):t>4?'smile':'wob',lh:[mix(170,240,k),440],rh:[332,440]});
  else{const xs=[320,460,600,740,880],q=[{col:B},...N];if(pr)q[0]={col:B,hair:'tuft'};s=rend(t,xs,q.map((o,i)=>i==0?{...o,eyes:av(5.8,8)?'w':'^',mouth:av(16,18.4)?fol(t):'open'}:o),pr?'L':'R')}
  return base(1)+DR(96)+badge(845,222,step(t,O),0,t)+zv(zq(s))+nota(t)+BL(t,[[520,215,'hajde!',.4,1.9,{}],[385,215,'po s’di...',2,3.4,{c:B,tc:'#fff'}],[520,215,'as unë!',3.5,5,{}],[420,215,'OPA!!',16,18.6,{c:B,tc:'#fff',z:60}]].map(q=>q))},
 poshte(t){const av=(a,b)=>t>a&&t<b;let s='';const ik=t>15.8;
  const o={col:B,look:8};
  if(!ik){s=rend(t,[480,620,760,900],N.map((q,i)=>(i==0&&(av(.4,1.8)||av(4.5,6)))||(i==1&&av(8.6,10))?{...q,look:-8,mouth:fol(t)}:q),'R');
   s+=t<4.2?njeri(250,{...o,eyes:'o',mouth:av(2,3.6)?fol(t):'wob',lh:[172,440],rh:av(2,3.6)?[348,mix(330,380,Math.abs(Math.sin(t*8)))]:[332,440]}):karr(250)+L(`M286 520 L326 520 L326 594 l20 0 M262 520 L296 520 L${300} ${594} l${18} ${-Math.abs(Math.sin(t*6))*16}`,10)+body(250,522,{...o,eyes:av(12.6,15.6)?'-':'o',mouth:av(6.2,7.8)||av(10.2,12)?fol(t):av(12.6,15.6)?'smile':'flat',dy:Math.sin(t*6)*3,lh:[196,472],rh:[322,472]})}
  else{const u=t>21,fx=u?mix(700,440,E(P(t,21,.4))):700+Math.sin(t*3)*34,m=u?Math.sin(t*6)*30:0,bx=u?380+m:t>17.4?340:250,h=u?-Math.abs(Math.sin(t*6))*16:0;
   s=karr(210)+njeri(780,{col:'#7D8597',hair:'plak',look:-8,eyes:u?'w':'o',mouth:av(19.4,20.8)?fol(t):u&&t>22.6?'open':'flat',lh:u?[690,440]:[fx+20,370],rh:u?[870,440]:[fx+24,430]})+(u?'':fsh(fx,520,Math.sin(t*3)*8));
   s+=t>17.4?`<g transform="translate(0,${h})">${u?kemv(bx,t,0)+body(bx,500,{...o,eyes:'^',mouth:'open',lh:[bx-100,290],rh:[bx+92,330]})+fsh(bx+100,520,8):njeri(bx,{...o,eyes:'^',mouth:av(17.6,19.2)?fol(t):'smile',lh:[bx-100,300],rh:[bx+100,300]})}</g>`:karr(210).slice(0,0)+L('M246 520 L286 520 L286 594 l20 0 M222 520 L256 520 L260 594 l18 0',10)+body(210,522,{...o,eyes:'w',mouth:'flat',lh:[156,472],rh:[282,472]})}
  return base(1)+(ik?DF(96):DR(96))+badge(845,222,step(t,O),0,t)+zv(zq(s))+(ik?(t>21?nota(t):''):nota(t))+BL(t,[[525,215,'hajde!',.4,1.9,{}],[360,215,'jo, jo, s’di',2,3.7,{c:B,tc:'#fff'}],[525,215,'hajde!!',4.5,6.1,{}],[360,215,'më vonë',6.2,7.9,{c:B,tc:'#fff'}],[600,215,'hajde more!',8.6,10.1,{}],[360,215,'më dhemb këmba',10.2,12.1,{c:B,tc:'#fff',z:46}],[360,215,'sa mirë po luajnë',12.6,15.4,{m:1,z:44}],[420,215,'tash po!!',17.6,19.3,{c:B,tc:'#fff'}],[690,215,'mbaruam.',19.4,20.9,{sd:1}]])},
 fig:u=>head(450,40,{eyes:'^',mouth:'open'})+`<g transform="translate(640,40)">${T(0,46,150,'♫',V)}</g>`});
