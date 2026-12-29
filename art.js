// Drawings. Everything is made on the phone from the recipe, so it works offline.
// Each drawing sits in a box from -50 to 50. Light comes from the top left.
function shade(hex,amt){ // amt -1 darker .. 1 lighter
  const n=parseInt(hex.slice(1),16),t=amt<0?0:255,p=Math.abs(amt);
  return '#'+[n>>16,n>>8&255,n&255].map(v=>Math.round(v+(t-v)*p).toString(16).padStart(2,'0')).join('');
}
function rng(seed){let h=2166136261;for(const c of seed)h=Math.imul(h^c.charCodeAt(0),16777619);
  return()=>{h+=0x6D2B79F5;let t=h;t=Math.imul(t^t>>>15,t|1);t^=t+Math.imul(t^t>>>7,t|61);return((t^t>>>14)>>>0)/4294967296}}
const P=(d,f,x='')=>`<path d="${d}" fill="${f}" ${x}/>`;
const C=(x,y,r,f,e='')=>`<circle cx="${x}" cy="${y}" r="${r}" fill="${f}" ${e}/>`;
const E=(x,y,a,b,f,e='')=>`<ellipse cx="${x}" cy="${y}" rx="${a}" ry="${b}" fill="${f}" ${e}/>`;
const R=(x,y,w,h,r,f,e='')=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${f}" ${e}/>`;
const L=(d,s,w,e='')=>`<path d="${d}" fill="none" stroke="${s}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round" ${e}/>`;
const G=(x,y,a,s,b)=>`<g transform="translate(${x} ${y}) rotate(${a}) scale(${s})">${b}</g>`;
const ring=(n,f)=>Array.from({length:n},(_,i)=>f(i*360/n,i)).join('');
const dots=(n,seed,r,f)=>{const q=rng(seed);let o='';for(let i=0;i<n;i++){const a=q()*6.283,d=Math.sqrt(q())*r;o+=f(Math.cos(a)*d,Math.sin(a)*d,q)}return o};
const leafy=(c,l=34,w=13)=>P(`M0 ${l*.5}C${-w*1.5} ${l*.1} ${-w} ${-l*.45} 0 ${-l*.6}C${w} ${-l*.45} ${w*1.5} ${l*.1} 0 ${l*.5}Z`,c)+P(`M0 ${l*.5}C${w*1.5} ${l*.1} ${w} ${-l*.45} 0 ${-l*.6}Z`,shade(c,-.14))+L(`M0 ${l*.62}L0 ${-l*.35}`,shade(c,.35),1.6);

const DRAW={
 mince:c=>P('M-38 12C-46-6-34-26-14-28C2-38 30-32 36-14C46 0 40 24 20 28C2 36-30 32-38 12Z',c)+dots(30,'m'+c,30,(x,y,q)=>E(x,y*.8,6,3.4,shade(c,q()>.5?.18:-.16),`transform="rotate(${q()*180} ${x} ${y*.8})"`)),
 chicken:c=>P('M-36 10C-42-14-20-34 6-30C32-28 44-6 34 14C26 34-28 38-36 10Z',c)+P('M34 14C26 34-28 38-36 10C-20 26 16 26 34 14Z',shade(c,-.14))+L('M-22-8C-12-18 4-20 16-16',shade(c,.45),4)+L('M-12 8L-4-2M4 12L12 0M20 8L26-2',shade(c,-.32),3.4),
 steak:c=>P('M-38 4C-44-18-22-34 2-30C30-32 46-12 36 8C32 26 10 24-4 32C-22 38-34 24-38 4Z','#f5dfcf')+P('M-32 3C-37-14-19-28 2-24C26-26 38-10 30 6C26 19 8 18-6 26C-20 30-29 20-32 3Z',c)+L('M-20-4C-8-12 2-6 10-14M-14 10C-4 4 8 8 18 0','#f5dfcf',2.6),
 bacon:c=>G(0,0,-12,1,[-16,14].map(y=>L(`M-38 ${y}C-26 ${y-12}-16 ${y+12}-2 ${y}S24 ${y-12} 38 ${y}`,c,18)+L(`M-38 ${y}C-26 ${y-12}-16 ${y+12}-2 ${y}S24 ${y-12} 38 ${y}`,'#f8ddcf',4.5)+L(`M-38 ${y+7}C-26 ${y-5}-16 ${y+19}-2 ${y+7}S24 ${y-5} 38 ${y+7}`,shade(c,-.2),2)).join('')),
 sausage:c=>G(0,0,-24,1,[-13,13].map(y=>R(-38,y-10,76,20,10,c)+L(`M-28 ${y-4}H16`,shade(c,.3),3)+L(`M-16 ${y+4}l6-8M4 ${y+4}l6-8M20 ${y+4}l6-8`,shade(c,-.3),2.6)).join('')),
 salmon:c=>P('M-42 14C-40-14-16-28 14-26C34-24 44-10 42 8C40 22 20 24-2 24C-22 26-40 28-42 14Z',c)+P('M-42 14C-22 20 18 20 42 6C41 22 20 24-2 24C-22 26-40 28-42 14Z',shade(c,-.18))+L('M-28 8C-22-4-14-12-4-18M-12 12C-6-2 2-12 12-18M6 12C12 0 18-8 28-14M24 9C27 3 30-2 35-6',shade(c,.45),2.6),
 prawn:c=>L('M22-22C-6-36-34-14-28 12C-24 28-4 34 12 26',c,17)+L('M22-22C-6-36-34-14-28 12C-24 28-4 34 12 26',shade(c,.32),6)+L('M4-33L-1-20M-16-26L-14-12M-35-6L-21-2M-33 14L-20 10M-16 32L-12 19',shade(c,-.22),2.4)+P('M10 18L32 16L26 28L32 38L10 34Z',shade(c,-.2)),
 can:c=>E(0,32,28,9,shade(c,-.35))+R(-28,-28,56,60,0,'#c9ced2')+R(-28,-20,56,44,0,c)+R(12,-20,16,44,0,shade(c,-.18))+E(0,-28,28,9,'#e8ebed')+E(0,-28,22,6,'#cfd4d8')+R(-18,-8,28,18,3,'#fff')+R(-13,-3,18,3,1,c)+R(-13,3,12,3,1,c),
 block:c=>P('M-34-10L6-26L36-12L-4 6Z',shade(c,.25))+P('M-34-10L-4 6V32L-34 16Z',c)+P('M-4 6L36-12V14L-4 32Z',shade(c,-.15)),
 onion:c=>P('M0-38C4-26 34-22 36 6C36 26 16 34 0 34S-36 26-36 6C-34-22-4-26 0-38Z',c)+P('M0-38C4-26 34-22 36 6C36 26 16 34 0 34C20 20 18-16 0-38Z',shade(c,-.15))+L('M-6-22C-22-10-24 14-12 28M-14-18C-30-6-32 10-26 20',shade(c,.35),2.2)+L('M-6 34l-3 6M0 34v7M6 34l3 6',shade(c,-.35),2),
 spring:c=>G(0,0,28,1,[-13,0,13].map((x,i)=>L(`M${x} 38L${x*1.1}-8`,'#f6f7ea',9)+L(`M${x*1.05} 6L${x*1.3}-22`,shade(c,.25),9)+L(`M${x*1.2}-12L${x*2-5}-42M${x*1.2}-12L${x*2+6}-40`,c,6)).join('')),
 garlic:c=>P('M0-40C2-22 32-16 32 10C32 28 14 32 0 32S-32 28-32 10C-32-16-2-22 0-40Z',c)+P('M0-40C2-22 32-16 32 10C32 28 14 32 0 32C12 16 12-10 0-40Z',shade(c,-.1))+L('M-2-20C-16-4-16 16-8 30M4-18C16-4 18 14 10 30',shade(c,-.22),2)+L('M-8 33h16','#a98f73',3),
 ginger:c=>P('M-40 6C-42-8-26-14-16-10C-16-28 2-34 8-18C22-24 42-16 38 0C36 10 24 8 18 8C22 24 8 34-2 24C-8 14-10 14-18 18C-30 24-38 18-40 6Z',c)+E(33,-6,7,9,shade(c,.5))+L('M-30 2C-26-2-22-2-18 0M-2-10C2-6 6-6 10-8M-4 12C0 16 4 16 8 14',shade(c,-.25),2),
 tomato:c=>C(0,3,34,c)+P('M22-23A34 34 0 1 1-26 25A40 40 0 0 0 22-23Z',shade(c,-.16))+E(-13,-10,8,5,shade(c,.4),'transform="rotate(-35 -13 -10)"')+P('M0-32L5-22L20-26L9-15L14-4L0-12L-14-4L-9-15L-20-26L-5-22Z','#4c8a34'),
 cherry:c=>L('M-34-26C-12-30 14-28 36-34M-18-28L-18-8M8-28L12 4M-6-28L-10 14','#4c8a34',3)+[[-22,2],[14,14],[-10,24]].map(([x,y])=>C(x,y,15,c)+C(x-5,y-5,4,shade(c,.45))).join(''),
 capsicum:c=>P('M-4-24C-20-36-40-22-36 0C-34 24-20 38-8 32C-2 38 6 38 12 32C28 36 38 18 36-4C36-26 18-34 4-24Z',c)+P('M10-26C26-32 36-22 36-4C38 18 28 36 12 32C24 14 22-10 10-26Z',shade(c,-.17))+L('M-22-14C-26 0-22 14-16 22',shade(c,.4),4)+L('M0-24C0-34 4-38 10-42','#4c8a34',7),
 chilli:c=>P('M-28-24C-18-34-6-24-2-12C4 6 20 18 42 24C18 36-10 26-22 4C-28-8-32-16-28-24Z',c)+L('M-18-18C-12-2 0 14 18 22',shade(c,.4),3)+L('M-26-24C-32-30-34-34-32-40','#4c8a34',6),
 carrot:c=>G(0,0,38,1,P('M-14-18C-10-26 10-26 14-18C14 4 6 30 0 44C-6 30-14 4-14-18Z',c)+P('M4-24C10-24 13-22 14-18C14 4 6 30 0 44C6 18 8-6 4-24Z',shade(c,-.15))+L('M-11-6h9M10 6h-8M-6 18h7',shade(c,-.25),2)+L('M0-22L-12-42M0-22V-46M0-22L12-42','#4f9a3a',5)),
 potato:c=>P('M-36 8C-42-12-20-28 0-28C24-30 42-12 38 8C36 26 16 30-2 28C-20 32-32 24-36 8Z',c)+P('M38 8C36 26 16 30-2 28C-20 32-32 24-36 8C-16 22 20 20 38 8Z',shade(c,-.14))+[[-14,-6],[8,-14],[18,4],[-4,10]].map(([x,y])=>E(x,y,3,1.8,shade(c,-.32))).join(''),
 pumpkin:c=>P('M-40-8C-30 26 30 26 40-8L32-14C20 8-20 8-32-14Z',shade(c,-.35))+P('M-34-14C-22 16 22 16 34-14C24-2 10 0 0 0S-24-2-34-14Z',c)+P('M-34-14C-24-2-10 0 0 0S24-2 34-14C14-22-14-22-34-14Z',shade(c,.25))+[[-12,-9],[0,-6],[12,-9]].map(([x,y])=>E(x,y,4,2.6,'#fbeac2')).join(''),
 cucumber:c=>G(0,0,-20,1,R(-40,-15,66,30,15,c)+R(-34,3,56,9,4,shade(c,-.18))+E(24,0,11,15,shade(c,.6))+E(24,0,7,11,shade(c,.78))+[[22,-5],[26,0],[22,5]].map(([x,y])=>E(x,y,1.6,1.1,shade(c,.2))).join('')),
 eggplant:c=>G(0,0,40,1,P('M-12-22C-28 0-28 38 0 40C28 38 28 0 12-22Z',c)+L('M-14-2C-19 10-17 22-12 28',shade(c,.35),4)+P('M-16-16C-14-32 14-32 16-16L8-20L0-12L-8-20Z','#5f8f3c')+L('M0-28V-40','#5f8f3c',6)),
 broccoli:c=>P('M-10 4H10L14 36C6 42-6 42-14 36Z',c<'#c'?'#a9cf7a':'#f5efdb')+P('M2 4H10L14 36C10 40 6 41 2 41Z',c<'#c'?'#8bb85e':'#e2d8b8')+[[-22,-4,15],[22,-4,15],[-12,-20,16],[12,-20,16],[0,-4,16]].map(([x,y,r])=>C(x,y,r,c)+C(x-4,y-4,r*.55,shade(c,.18))).join('')+dots(16,'b',26,(x,y)=>C(x,y*.6-12,1.8,shade(c,-.25))),
 mushroom:c=>P('M-11 2H11L13 28C8 36-8 36-13 28Z','#f6ecda')+P('M3 2H11L13 28C10 33 6 34 3 34Z','#e2d3b9')+P('M-38 4C-38-22-18-34 0-34S38-22 38 4C20 12-20 12-38 4Z',c)+L('M-24-10C-18-20-10-24-2-25',shade(c,.45),4),
 leaf:c=>G(-14,6,-32,1.15,leafy(shade(c,-.08)))+G(15,6,34,1.15,leafy(shade(c,.12)))+G(0,-4,0,1.35,leafy(c)),
 corn:c=>G(0,0,32,1,R(-15,-38,30,70,15,c)+[-9,0,9].map(x=>Array.from({length:8},(_,i)=>R(x-3.6,-32+i*8,7,6.4,3,shade(c,(i+x)%2?.22:.1))).join('')).join('')+P('M-20 0C-24 24-10 40 0 42C-4 26-10 12-20 0Z','#7db24a')+P('M20 0C24 24 10 40 0 42C4 26 10 12 20 0Z','#5f9638')),
 peas:c=>P('M-42-8C-26 24 22 30 42 2C30 6-12 8-42-8Z',shade(c,-.2))+P('M-42-8C-20-24 24-22 42 2C22 14-20 12-42-8Z',shade(c,.12))+[-20,-6,8,22].map((x,i)=>C(x,[-5,-3,-2,0][i],7.5,c)+C(x-2,[-5,-3,-2,0][i]-2.4,2.2,shade(c,.5))).join(''),
 avocado:c=>P('M0-40C16-38 18-16 28 0C38 22 20 38 0 38S-38 22-28 0C-18-16-16-38 0-40Z','#3e5a2a')+P('M0-34C12-32 14-14 22 2C30 20 16 32 0 32S-30 20-22 2C-14-14-12-32 0-34Z','#d8e58a')+C(0,12,13,'#8a5530')+C(-4,8,4,'#b67c50'),
 lemon:c=>C(0,0,36,c)+C(0,0,32,'#fffdf0')+ring(8,a=>G(0,0,a,1,P('M0-3L-9.5-24C-6-29 6-29 9.5-24Z',shade(c,.12))))+C(0,0,2.6,'#fffdf0'),
 banana:c=>P('M-34-28C-30 8 0 30 38 18C42 24 38 30 32 32C-8 42-44 14-42-24Z',c)+P('M-39-10C-30 18 4 34 36 27C36 30 34 31 32 32C-4 41-37 20-39-10Z',shade(c,-.16))+R(-43,-36,9,11,2,'#7d6428','transform="rotate(8 -38 -30)"')+C(37,24,4,'#7d6428'),
 apple:c=>P('M0-20C12-32 38-26 36 2C34 26 16 40 0 33C-16 40-34 26-36 2C-38-26-12-32 0-20Z',c)+P('M14-26C28-26 37-18 36 2C34 26 16 40 0 33C22 24 26-6 14-26Z',shade(c,-.16))+E(-18,-8,5,9,shade(c,.45),'transform="rotate(20 -18 -8)"')+L('M0-18C0-28 2-34 6-40','#6d4a2c',4)+P('M6-32C14-42 26-40 30-36C24-28 14-26 6-32Z','#5a9a3c'),
 berry:c=>[[-16,-10],[14,-14],[0,12],[-26,14],[26,12]].map(([x,y],i)=>C(x,y,15,i%2?'#d23a4e':c)+C(x-5,y-5,3.6,'#ffffff','opacity=".45"')+C(x+2,y+1,3.5,shade(i%2?'#d23a4e':c,-.4))).join(''),
 passion:c=>C(0,0,36,c)+C(0,0,30,'#f6ead2')+C(0,0,25,'#f2a71b')+dots(18,'pf',20,(x,y,q)=>E(x,y,3,2,'#2b1a22',`transform="rotate(${q()*180} ${x} ${y})"`)),
 herb:c=>L('M0 40C-2 16 2-6 0-30M0 20C-10 12-16 6-22 2M0 12C10 6 16 0 22-4',shade(c,-.25),2.6)+[[0,-28,0],[-14,-18,-40],[14,-20,40],[-25,-2,-65],[25,-8,65],[-14,14,-50],[14,12,50]].map(([x,y,a],i)=>G(x,y,a,.62,leafy(shade(c,i%2?.1:0),36,15))).join(''),
 bread:c=>P('M-42 4C-42-18-22-28 0-28S42-18 42 4C42 20 34 26 24 26H-24C-34 26-42 20-42 4Z',c)+P('M-42 4C-42 20-34 26-24 26H24C34 26 42 20 42 4C30 16-30 16-42 4Z',shade(c,-.18))+L('M-22-10L-14-20M-4-10L4-22M14-10L22-20',shade(c,.55),5),
 round:c=>C(2,3,38,shade(c,-.2))+C(0,0,38,c)+dots(12,'t',30,(x,y,q)=>E(x,y,2+q()*4,2+q()*2,shade(c,-.25))),
 bowl:c=>E(0,20,30,8,'#00000022')+C(0,0,38,'#fff')+C(0,0,38,'#26202a','opacity=".07"')+C(0,0,32,'#fff')+C(0,0,30,c)+P('M-30 0A30 30 0 0 0 30 0C22 18-22 18-30 0Z',shade(c,-.12))+dots(22,'d'+c,24,(x,y,q)=>C(x,y,1.5,shade(c,q()>.5?-.2:.35))),
 butter:c=>R(-42,14,84,12,6,'#e7e9ec')+P('M-32 14V-8L-22-18H32V4L24 14Z',c)+P('M-32-8L-22-18H32L22-8Z',shade(c,.45))+P('M22-8L32-18V4L22 14Z',shade(c,-.14))+L('M4-8V14',shade(c,-.14),2),
 bottle:c=>R(-7,-42,14,10,2,'#3a3338')+P('M-6-32H6V-20C16-14 17-8 17 0V34C17 39 14 41 10 41H-10C-14 41-17 39-17 34V0C-17-8-16-14-6-20Z',c)+P('M2-32H6V-20C16-14 17-8 17 0V34C17 39 14 41 10 41H4C8 20 8-10 2-20Z',shade(c,-.14))+R(-17,4,34,20,0,'#fff')+R(-9,10,18,3,1,shade(c,-.25))+R(-6,16,12,2.6,1,shade(c,-.1)),
 tub:c=>P('M-30-14H30L24 32C23 36 20 38 16 38H-16C-20 38-23 36-24 32Z','#e9eef0')+P('M12-14H30L24 32C23 36 20 38 16 38H8Z','#d3dadd')+E(0,-14,32,11,'#fff')+E(0,-14,27,8.5,c)+L('M-14-14C-8-20 0-9 6-15S16-17 18-13',shade(c,-.12),3),
 egg:c=>[[-14,4,-12],[15,8,14]].map(([x,y,a],i)=>G(x,y,a,1,P('M0-30C14-30 21-6 21 6C21 20 12 27 0 27S-21 20-21 6C-21-6-14-30 0-30Z',shade(c,i?0:.18))+P('M8-26C16-18 21-4 21 6C21 20 12 27 0 27C14 16 16-8 8-26Z',shade(c,i?-.12:.02)))).join(''),
 cheese:c=>P('M-40 6L26-24C36-18 40-6 40 6Z',shade(c,.35))+P('M-40 6H40V28H-40Z',c)+[[-20,17,5],[4,14,4],[24,20,6]].map(([x,y,r])=>C(x,y,r,shade(c,-.2))).join('')+C(16,-6,4,shade(c,-.02)),
 pasta:c=>G(0,0,16,1,[-14,-9,-4,1,6,11].map((x,i)=>L(`M${x*2.1}-40L${x*.6} 0L${x*2.3+2} 40`,shade(c,i%2?.18:-.08),3.6)).join('')+R(-12,-5,24,10,4,'#d9472f')),
 beans:c=>dots(17,'bn',28,(x,y,q)=>G(x,y,q()*360,.95,P('M-9 0C-9-8 9-8 9 0C9 7 3 5 0 4S-9 7-9 0Z',c)+L('M-5-3C-2-5 2-5 4-3',shade(c,.45),1.6))),
 chickpeas:c=>dots(17,'cp',28,(x,y)=>C(x,y,8,shade(c,-.12))+C(x-.8,y-.8,7,c)+C(x-3,y-3,2,shade(c,.5))),
 carton:c=>P('M-20-22L-12-38H18L26-22Z',shade(c,.35))+R(-20,-22,46,60,2,c)+R(12,-22,14,60,2,shade(c,-.16))+R(-13,-8,20,22,3,'#fff')+C(-3,3,6,shade(c,-.1)),
 nuts:c=>dots(12,'n',27,(x,y,q)=>G(x,y,q()*360,1.1,P('M-11-3C-8-11 9-10 11 0C12 7 5 8 3 3C0-1-5 2-8 3C-12 4-12 0-11-3Z',shade(c,q()*.25))+L('M-6-5C-1-8 5-6 7-1',shade(c,-.2),1.5))),
 cup:c=>E(0,30,38,8,'#dfe3e6')+P('M-26-20H26C26 10 18 28 0 28S-26 10-26-20Z','#fff')+P('M10-20H26C26 10 18 28 0 28C10 16 12-4 10-20Z','#e6e9ec')+L('M26-12C42-14 42 10 20 10','#fff',6)+E(0,-20,26,7,'#e6e9ec')+E(0,-20,22,5.4,c),
 ice:c=>[[-15,8,-14],[16,10,12],[0,-15,4]].map(([x,y,a])=>G(x,y,a,1,R(-15,-15,30,30,7,c)+R(-10,-10,20,20,5,shade(c,.5))+L('M-7-7H2','#fff',3))).join(''),
};
// Cooked pieces that go on top of a dish
const TOP={
 lemon:()=>G(0,0,0,.8,DRAW.lemon('#f7cf2f')), lime:()=>G(0,0,0,.72,DRAW.lemon('#7fbd3c')), orange:()=>G(0,0,0,.85,DRAW.lemon('#f58f23')),
 coriander:()=>G(0,0,0,.6,DRAW.herb('#4c9a3f')), basil:()=>leafy('#3c9140',44,17), parsley:()=>G(0,0,0,.5,DRAW.herb('#2f7f34')), mint:()=>G(0,0,0,.6,DRAW.herb('#46a562')),
 rosemary:()=>L('M0 34V-34','#4d6a45',3)+ring(1,()=>[-28,-19,-10,-1,8,17].map(y=>L(`M0 ${y+8}L-11 ${y}M0 ${y+8}L11 ${y}`,'#5f7f5a',4)).join('')),
 beans:()=>P('M-14 0C-14-13 14-13 14 0C14 11 5 8 0 6S-14 11-14 0Z','#3a1f28')+L('M-8-5C-3-8 3-8 7-5','#8d6675',2.4),
 kidney:()=>P('M-14 0C-14-13 14-13 14 0C14 11 5 8 0 6S-14 11-14 0Z','#7d2226')+L('M-8-5C-3-8 3-8 7-5','#d08a86',2.4),
 chickpea:()=>C(1,1.5,12,'#b98a45')+C(0,0,11.4,'#e8bf79')+C(-4,-4,3,'#f8e4bd'),
 chilliring:()=>C(0,0,11,'#d92b20')+C(0,0,6.5,'#f59a7e')+C(-2,1,1.6,'#fff3d6')+C(3,-1,1.6,'#fff3d6'),
 springring:()=>C(0,0,8,'#4f9a3c')+C(0,0,5.4,'#d5ecae')+C(0,0,2.4,'#8abf5c'),
 cream:()=>P('M-28 2C-30-16-8-26 8-22C26-20 34-4 26 10C20 24-24 24-28 2Z','#fffdf6')+L('M-14 0C-12-12 10-14 12-2C13 8-2 9-3 2','#e6dcc8',3.4),
 chicken:()=>G(2,4,0,1.15,P('M-36 10C-42-14-20-34 6-30C32-28 44-6 34 14C26 34-28 38-36 10Z','#00000026'))+G(0,0,0,1.15,DRAW.chicken('#d98a3e')),
 potato:()=>P('M-24 0C-24-16 24-16 24 0C24 16-24 16-24 0Z','#c98a34')+E(-1,-2,20,10,'#f4cf72')+L('M-10-4C-4-8 4-8 10-4','#fbe6a8',3),
 pumpkin:()=>P('M-30-10C-20 22 20 22 30-10L24-14C14 4-14 4-24-14Z','#9c4f14')+P('M-26-13C-16 9 16 9 26-13C12-19-12-19-26-13Z','#f2902b')+L('M-14-10C-6-13 4-13 12-10','#fbc06a',3),
 tomato:()=>C(0,0,17,'#c42a1e')+C(0,0,14.5,'#ee5843')+ring(3,a=>G(0,0,a,1,E(0,-7.5,5,4,'#f9a27c')+C(-1.5,-8,1,'#fdf0c0')+C(2,-6.5,1,'#fdf0c0'))),
 prawn:()=>G(0,0,0,.92,DRAW.prawn('#f58457')),
 egg:()=>P('M-32 4C-38-16-14-32 6-28C28-30 38-8 30 10C24 30-26 32-32 4Z','#fffdf7')+C(1,0,13.5,'#f6a81c')+C(-4,-5,4,'#fcd77a'),
 pea:()=>C(0,0,7,'#5fa83c')+C(-2,-2,2.2,'#b5df8c'), corn:()=>R(-6,-5,12,10,4,'#f6c532')+R(-4,-4,6,3,1.5,'#fde58d'),
 carrot:()=>R(-9,-7,18,14,3,'#ef7f22')+R(-7,-5,11,4,2,'#fbb067'), capsicum:()=>L('M-14 6C-8-10 8-10 14 6','#dc3227',6)+L('M-11 1C-6-7 2-8 6-6','#f58a7c',2),
 banana:()=>C(0,0,18,'#e9c85d')+C(0,0,15.5,'#fdf0bd')+ring(3,a=>G(0,0,a,1,E(0,-5,1.6,3,'#c9a24a'))),
 blueberry:()=>C(0,0,11,'#3f4f98')+C(-3,-3,3.4,'#8c9bd8')+C(1,1,2.8,'#232c5c'), raspberry:()=>dots(12,'r',8,(x,y)=>C(x,y,4.4,'#d2344e')+C(x-1,y-1,1.4,'#f48c9c')),
 pancake:()=>C(3,5,52,'#a9662a')+C(0,0,52,'#d2893c')+C(0,0,45,'#eab05c')+dots(9,'pk',34,(x,y,q)=>E(x,y,3+q()*5,2+q()*3,'#d99644')),
 butter:()=>P('M-13-7L8-13L15 4L-7 11Z','#fbe07a')+P('M-7 11L15 4V9L-7 16Z','#e6bf45'),
 salmon:()=>G(3,5,0,1.35,P('M-42 14C-40-14-16-28 14-26C34-24 44-10 42 8C40 22 20 24-2 24C-22 26-40 28-42 14Z','#00000028'))+G(0,0,0,1.35,DRAW.salmon('#f27c50')),
 broccoli:()=>G(0,0,0,.66,DRAW.broccoli('#3f8a3c')), leaf:()=>leafy('#4a9445',50,20), rocket:()=>P('M0 28C-3 14-12 14-11 6C-5 6-12-4-9-10C-4-8-6-24 0-28C6-24 4-8 9-10C12-4 5 6 11 6C12 14 3 14 0 28Z','#4d9440')+L('M0 28V-18','#a4cf85',1.8),
 feta:()=>P('M-9-5L3-11L11-3L7 9L-7 8Z','#fffdf5')+P('M11-3L7 9L-7 8L2 1Z','#e8e0cd'), parmesan:()=>P('M-16-3L10-9L16 1L-9 8Z','#f8e6a4')+P('M-9 8L16 1V4L-8 11Z','#dcc272'),
 seeds:()=>E(0,0,4.4,2.5,'#fbeec8'), nut:()=>G(0,0,0,1.25,P('M-11-3C-8-11 9-10 11 0C12 7 5 8 3 3C0-1-5 2-8 3C-12 4-12 0-11-3Z','#e2b778')+L('M-6-5C-1-8 5-6 7-1','#b98a4a',1.5)),
 mushroom:()=>P('M-17 0C-17-15 17-15 17 0C17 5 6 3 5 6L6 14H-6L-5 6C-6 3-17 5-17 0Z','#b98a5c')+P('M-12-1C-11-10 11-10 12-1C10 1 3 0 2 5L3 11H-3L-2 5C-3 0-10 1-12-1Z','#f3e4c8'),
 meat:()=>P('M-20 4C-24-12-6-18 6-14C22-14 24 4 16 11C6 18-16 17-20 4Z','#6d2f1e')+L('M-12-2C-4-8 6-8 12-3M-8 6C0 1 6 2 11 4','#a55a3c',3),
 onion:()=>L('M-15 5A15 13 0 0 1 15 5','#b0568f',4.6)+L('M-15 5A15 13 0 0 1 15 5','#ecc4dd',1.6), cheese:()=>L('M-12-4L10 5','#fbbf3f',4.6),
};
const SURFACE={ // what fills the dish
 stew:c=>dots(60,'s'+c,140,(x,y,q)=>E(x,y,8+q()*12,6+q()*7,shade(c,q()>.5?.1:-.12),`transform="rotate(${q()*180} ${x} ${y})"`)),
 soup:c=>L('M-90-20C-50-70 40-70 80-20C100 20 40 70-20 60C-70 50-60 0-10-10C30-16 40 20 10 26',shade(c,.22),13,'opacity=".7"'),
 rice:c=>dots(340,'r'+c,142,(x,y,q)=>E(x,y,6.4,2.5,shade(c,q()>.5?-.09:.4),`transform="rotate(${q()*180} ${x} ${y})"`)),
 pasta:c=>dots(34,'p'+c,84,(x,y,q)=>{const r=26+q()*32;return L(`M${x-r} ${y}A${r} ${r*.8} ${q()*180} 0 1 ${x+r*.7} ${y+r*.6}`,shade(c,q()*.4-.16),7)}),
 leaves:()=>dots(52,'lv',124,(x,y,q)=>G(x,y,q()*360,1.05+q()*.4,TOP[q()>.45?'rocket':'leaf']())),
 set:c=>C(0,0,146,shade(c,-.18))+C(0,0,136,c)+dots(26,'e',126,(x,y,q)=>E(x,y,10+q()*16,7+q()*9,shade(c,q()>.55?-.13:.25))),
 bare:()=>'',
};
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const col=(c,d)=>/^#[0-9a-f]{6}$/i.test(c||'')?c:d;
function scatter(list,seed,R0){ // spread pieces without heavy overlap; big ones first
  const q=rng(seed),put=[];let out='';
  const big={chicken:62,salmon:78,pancake:0,egg:40,cream:40,pumpkin:36,potato:30,prawn:40,lemon:32,lime:30,orange:34,broccoli:34,leaf:26,coriander:26,mint:26,parsley:24,rosemary:30,basil:26,banana:22,meat:24,tomato:22,mushroom:20,capsicum:18};
  const items=list.flatMap(t=>{const [n,k]=t.split('*');return Array(Math.min(+k||1,60)).fill(n)}).filter(n=>TOP[n]).sort((a,b)=>(big[b]??12)-(big[a]??12));
  for(const n of items){const r=big[n]??12;let best,bs=-1e9;
    for(let i=0;i<26;i++){const a=q()*6.283,d=Math.sqrt(q())*(R0-r*.8),x=Math.cos(a)*d,y=Math.sin(a)*d;
      const s=Math.min(60,...put.map(p=>Math.hypot(p[0]-x,p[1]-y)-(p[2]+r)*.92));if(s>bs){bs=s;best=[x,y,r]}}
    put.push(best);out+=G(best[0].toFixed(1),best[1].toFixed(1),(['egg'].includes(n)?q()*40-20:q()*360).toFixed(0),(.95+q()*.15).toFixed(2),TOP[n]())}
  return out}
// art = {kind:'bowl|plate|pan|tray|stack|coupe|martini|rocks|highball', bg, dish, food, fill, top:['lime*2',...]}
function heroSVG(r,cls=''){
  const a=r.art||{},bg=col(a.bg,'#f2b134'),food=col(a.food,'#c8552b'),dish=col(a.dish,'#ffffff'),q=rng(r.id||r.title||'x');
  const glass=['coupe','martini','rocks','highball'].includes(a.kind);
  let b='';
  if(glass)b=glassArt(a,bg,food);
  else{
    b+=P('M0 0H400V130C300 190 120 90 0 170Z',shade(bg,.13));
    b+=`<g transform="translate(200 200)">`;
    const fill=(SURFACE[a.fill]||SURFACE.stew)(food),cid='c'+Math.floor(q()*1e9).toString(36);
    if(a.kind==='tray')b+=R(-172,-132,356,284,30,shade(bg,-.3),'opacity=".45"')+R(-180,-142,360,284,30,shade(dish,-.12))+R(-166,-128,332,256,22,dish)+R(-166,-128,332,256,22,shade(dish,-.2),'opacity=".5"')+G(0,0,0,1,trayPut(a.top||[],q));
    else{
      const pan=a.kind==='pan';
      if(pan)b+=G(0,0,38,1,R(150,-17,150,38,18,shade(bg,-.32),'opacity=".45"')+R(150,-22,150,38,18,'#2b272c')+R(262,-9,24,12,6,shade(bg,0)));
      b+=C(10,14,168,shade(bg,-.32),'opacity=".45"')+C(0,0,168,pan?'#2b272c':dish);
      b+=pan?C(0,0,156,'#454047'):C(0,0,168,shade(dish,-.18),'opacity=".35"')+C(-3,-3,160,dish);
      const rr=a.kind==='plate'||a.kind==='stack'?128:148;
      if(a.kind==='plate'||a.kind==='stack')b+=C(0,0,132,shade(dish,-.09));
      if(a.kind==='stack')b+=G(12,10,0,2,TOP.pancake())+G(4,2,0,1.95,TOP.pancake())+G(-5,-7,0,1.9,TOP.pancake());
      else if(a.fill!=='bare')b+=`<clipPath id="${cid}"><circle r="${rr}"/></clipPath><g clip-path="url(#${cid})">`+(a.fill==='leaves'?C(0,0,rr,'#3c7d3a'):C(0,0,rr,food))+G(0,0,0,rr/148,fill)+L(`M${-rr} 6A${rr} ${rr} 0 0 1 6 ${-rr}`,'#000',16,'opacity=".13"')+`</g>`;
      b+=scatter(a.top||[],r.id||'x',a.kind==='stack'?74:rr-8);
    }
    b+='</g>';
  }
  return `<svg class="${cls}" viewBox="0 0 400 400" preserveAspectRatio="xMidYMid slice" role="img" aria-label="Drawing of ${esc(r.title)}"><rect width="400" height="400" fill="${bg}"/>${b}</svg>`;
}
function trayPut(top,q){let o='';const spots=[];for(let y=-84;y<=84;y+=56)for(let x=-128;x<=128;x+=64)spots.push([x+(q()-.5)*18,y+(q()-.5)*14]);
  const big=top.filter(t=>/^(chicken|salmon)/.test(t)).flatMap(t=>{const[n,k]=t.split('*');return Array(+k||1).fill(n)}),rest=top.flatMap(t=>{const[n,k]=t.split('*');return big.includes(n)||!TOP[n]?[]:Array(Math.min(+k||1,40)).fill(n)});
  const bp=[[-92,-58],[84,-52],[-4,18],[-104,68],[100,72],[2,-84]].slice(0,big.length);
  for(let i=spots.length-1;i>0;i--){const j=Math.floor(q()*(i+1));[spots[i],spots[j]]=[spots[j],spots[i]]}
  const free=spots.filter(s=>!bp.some(p=>Math.hypot(p[0]-s[0],p[1]-s[1])<46));
  rest.forEach((n,i)=>{const s=free[i%free.length],k=i>=free.length?18:0;o+=G((s[0]+k).toFixed(0),(s[1]+k*.7).toFixed(0),(q()*360).toFixed(0),1.05,TOP[n]())});
  bp.forEach((p,i)=>o+=G(p[0],p[1],(q()*50-25).toFixed(0),1.05,TOP[big[i]]()));return o}
function glassArt(a,bg,c){
  const g='#ffffff',top=(a.top||[]).map(t=>t.split('*')[0]),has=n=>top.includes(n);
  let b=C(200,168,150,shade(bg,.12))+R(0,318,400,82,0,shade(bg,-.28))+E(212,344,92,13,shade(bg,-.5));
  const slice=(x,y,s,k)=>TOP[k]?G(x,y,-18,s,TOP[k]()):'',cit=['lime','lemon','orange'].find(has);
  if(a.kind==='coupe'||a.kind==='martini'){
    const m=a.kind==='martini',cup=m?'M92 96H308L200 226Z':'M96 104H304C304 180 254 214 200 214S96 180 96 104Z',liq=m?'M108 115H292L200 226Z':'M99 124H301C294 184 250 208 200 208S106 184 99 124Z';
    b+=L('M200 214V336',g,8,'opacity=".85"')+E(200,340,56,9,g,'opacity=".9"')+P(cup,g,'opacity=".3"')+P(liq,c)+P(m?'M200 226L292 115H240Z':'M301 124C294 184 250 208 200 208C240 190 258 160 262 124Z',shade(c,-.15));
    if(has('foam'))b+=P(m?'M106 112H294L274 137C250 131 236 143 212 137S160 131 126 137Z':'M98 118H302C301 132 298 142 294 150C260 140 230 152 196 146S130 142 106 150C101 140 99 130 98 118Z','#f3dcb8');
    if(has('coffeebeans'))b+=[[184,-18],[204,8],[222,24]].map(([x,r])=>G(x,122,r,1,E(0,0,8,5,'#3a2016')+L('M-6 0H6','#7d5238',1.4))).join('');
    if(has('salt'))b+=L(m?'M94 97H306':'M97 105H303','#fff',8,'stroke-dasharray="1 9"');
    b+=L(m?'M112 108L164 170':'M110 116C114 156 132 178 152 190','#fff',6,'opacity=".6"');
    if(cit)b+=slice(290,102,1.05,cit);
  }else{
    const h=a.kind==='highball',x=h?138:112,w=h?124:176,y=h?58:152,H=h?284:190;
    b+=R(x,y,w,H,14,g,'opacity=".28"')+R(x+8,y+34,w-16,H-46,8,c)+R(x+w*.68,y+34,w*.32-8,H-46,8,shade(c,-.13));
    if(has('pulp'))b+=dots(26,'pu',1,(p,s,q)=>E(x+18+q()*(w-36),y+H-80+q()*62,3.6,2.4,'#3a1f2b'));
    const ices=h?[[34,56,-12],[78,96,14],[40,140,8],[80,182,-10]]:[[50,62,-12],[112,78,14],[66,122,6]];
    b+=`<g opacity=".72">`+ices.map(([i,j,r])=>G(x+i,y+j,r,h?1.2:1.5,R(-16,-16,32,32,6,shade(c,.55))+R(-11,-11,20,20,4,shade(c,.78)))).join('')+`</g>`;
    if(h)b+=dots(18,'bub',1,(p,s,q)=>C(x+16+q()*(w-32),y+50+q()*200,2.6,'#fff','opacity=".7"'));
    b+=R(x+15,y+14,7,H-46,3.5,'#fff','opacity=".65"');
    if(cit)b+=slice(x+w-10,y+4,1.15,cit);
    if(has('mint'))b+=G(x+32,y-12,-14,1.5,TOP.mint());
    if(has('passion'))b+=G(x+w-8,y+6,-10,1.0,DRAW.passion('#6d3a63'));
  }
  return b}
function ingIcon(p){const d=DRAW[p?.icon]||DRAW.bowl;return `<svg viewBox="-50 -50 100 100" aria-hidden="true">${d(p?.c||'#e2c797')}</svg>`}
