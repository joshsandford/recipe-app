'use strict';
const $=(s,e=document)=>e.querySelector(s),$$=(s,e=document)=>[...e.querySelectorAll(s)],main=$('#main'),sheet=$('#sheet');
const IC={food:'M4 11h16a8 8 0 0 1-16 0zM8 7c0-2 2-2 2-4M13 7c0-2 2-2 2-4M8 21h8',cocktail:'M4 4h16l-8 9zM12 13v7M8 20h8',use:'M6 3h12v18H6zM6 10h12M9 6v1M9 13v3',shop:'M4 5h2l2 11h10l2-8H7M9 20h.01M17 20h.01',add:'M12 5v14M5 12h14',heart:'M12 20S4 15 4 9a4 4 0 0 1 8-1 4 4 0 0 1 8 1c0 6-8 11-8 11z',back:'M15 5l-7 7 7 7',search:'M11 4a7 7 0 1 0 0 14 7 7 0 0 0 0-14zM20 20l-4-4',swap:'M4 8h14l-4-4M20 16H6l4 4',x:'M6 6l12 12M18 6L6 18',edit:'M4 20l1-5L16 4l4 4L9 19z',cog:'M4 7h9M17 7h3M4 17h3M11 17h9M15 4v6M9 14v6',pic:'M4 5h16v14H4zM4 16l5-5 4 4 3-3 4 4M15 9h.01'};
const ic=n=>`<svg class="i" viewBox="0 0 24 24" aria-hidden="true"><path d="${IC[n]}"/></svg>`;
const LS={get(k,d){try{return JSON.parse(localStorage.getItem('rb.'+k))??d}catch{return d}},set(k,v){try{localStorage.setItem('rb.'+k,JSON.stringify(v))}catch{}}};
const UI={filters:{food:{},cocktail:{}},q:'',units:LS.get('units','cups'),bar:LS.get('bar','ml'),fridge:LS.get('fridge',[]),shop:LS.get('shop',{entries:[],ticks:{},extras:[],noStaples:true}),view:{},hideBar:LS.get('hideBar',false),limit:24};
const inClaude=!!(window.claude&&window.claude.use);let ai=null,assets=null,dl=null;

// Storage. On the phone recipes live in the phone's own database. In the Claude preview they live with the preview.
const idb=()=>new Promise((ok,no)=>{const q=indexedDB.open('recipe-book',1);q.onupgradeneeded=()=>q.result.createObjectStore('recipes',{keyPath:'id'});q.onsuccess=()=>ok(q.result);q.onerror=()=>no(q.error)});
const tx=async(m,f)=>{const d=await idb();return new Promise((ok,no)=>{const t=d.transaction('recipes',m),r=f(t.objectStore('recipes'));t.oncomplete=()=>ok(r&&r.result);t.onerror=t.onabort=()=>no(t.error)})};
const store={db:null,
 async start(){
  if(inClaude){const lim=(p,ms)=>Promise.race([p,new Promise(r=>setTimeout(()=>r(null),ms))]);
   claude.use('sample').then(x=>{ai=x;if(location.hash==='#add')route()}).catch(()=>{});claude.use('assets').then(x=>assets=x).catch(()=>{});claude.use('downloads').then(x=>dl=x).catch(()=>{});
   this.db=await lim(claude.use('db').catch(()=>null),10000);
   if(this.db){await new Promise(ok=>{const t=setTimeout(ok,10000);this.db.collection('recipes').onSnapshot(s=>{clearTimeout(t);own=s.docs.map(d=>JSON.parse(JSON.stringify(d.data())));merge();ok();if(ready&&!sheet.open&&!/^#(add|edit)/.test(location.hash))keepScroll(route)},()=>{clearTimeout(t);ok()})});return}
   this.off=true;return}
  try{own=await tx('readonly',s=>s.getAll())||[];navigator.storage?.persist?.()}catch{this.off=true}merge()},
 async save(r,stamp=true){if(stamp)r.updated=Date.now();r=JSON.parse(JSON.stringify(r));const was=own.slice();own=own.filter(x=>x.id!==r.id).concat(r);merge();
  try{if(this.db)await this.db.doc('recipes/'+r.id).set(r);else if(this.off)throw 0;else await tx('readwrite',s=>s.put(r))}catch(e){own=was;merge();toast('That did not save. Please try again.');throw e}},
 async del(id){if(this.db)await this.db.doc('recipes/'+id).delete();else await tx('readwrite',s=>s.delete(id));own=own.filter(x=>x.id!==id);merge()}};
let own=[],all=[],ready=false;const merge=()=>{all=own.length?own.slice():SAMPLES.slice();all.sort((a,b)=>a.title.localeCompare(b.title));knownChefs=[...new Set(all.map(r=>r.chef).filter(Boolean))]};
const find=id=>all.find(r=>r.id===id),src=p=>p.startsWith('asset:')?'/_blob/'+p.slice(6):p;
const okPic=p=>typeof p==='string'&&/^(asset:[\w.-]+|data:image\/)/.test(p);
const pic=(r,c='art')=>okPic(r.photo)?`<img src="${esc(src(r.photo))}" alt="${esc(r.title)}">`:heroSVG(r,c);
const mins=m=>!m?'':m<60?m+' min':(Math.floor(m/60)+' hr'+(m%60?' '+m%60+' min':''));
const total=r=>(r.prep||0)+(r.cook||0);
let tt;function toast(m,act,fn){const t=$('#toast');t.textContent=m;if(act){const b=document.createElement('button');b.textContent=act;b.onclick=()=>{t.className='';fn()};t.append(b)}t.className='on';clearTimeout(tt);tt=setTimeout(()=>t.className='',act?7000:3200)}
const keepScroll=f=>{const y=scrollY;f();scrollTo(0,y)};
function openSheet(html){sheet.innerHTML='<div class="sh">'+html+'</div>';if(!sheet.open)sheet.showModal();sheet.scrollTop=0}
sheet.addEventListener('click',e=>{if(e.target===sheet||e.target.closest('[data-close]'))sheet.close()});
const shHead=(t,s='')=>`<div class="bar"><h2>${t}</h2><button class="ib" data-close aria-label="Close">${ic('x')}</button></div>${s?`<p class="mute">${s}</p>`:''}`;
async function copy(t){try{await navigator.clipboard.writeText(t);toast('Copied');return true}catch{openSheet(shHead('Copy this text','Press and hold, then choose Select All and Copy.')+`<textarea id="copybox" rows="14" readonly></textarea>`);$('#copybox').value=t;$('#copybox').select();return false}}

function nav(){const h=location.hash.slice(1)||'recipes',tabs=[['recipes','Recipes','food'],['cocktails','Cocktails','cocktail'],['use-it-up','Use it up','use'],['shopping','Shopping','shop'],['add','Add','add']].filter(t=>!(UI.hideBar&&t[0]==='cocktails'));
 const cur=h.startsWith('r-')?(find(h.slice(2))?.section==='cocktail'?'cocktails':'recipes'):h.startsWith('edit')?'add':h;
 $('#nav').innerHTML=tabs.map(([k,l,i])=>`<a href="#${k}" ${k===cur?'aria-current="page"':''}>${ic(i)}${l}${k==='shopping'&&UI.shop.entries.length?`<b aria-label="${UI.shop.entries.length} recipes">${UI.shop.entries.length}</b>`:''}</a>`).join('')}
const card=r=>`<article class="card"><a href="#r-${esc(r.id)}"><div class="pic" data-pic="${esc(r.id)}"></div><h3>${esc(r.title)}</h3><p>${[r.chef,mins(total(r)),r.sample?'Sample':''].filter(Boolean).map(esc).join(', ')}</p></a>${heart(r)}</article>`;
const heart=r=>`<button class="heart" data-fave="${esc(r.id)}" aria-pressed="${!!r.fave}" aria-label="Family favourite">${ic('heart')}</button>`;
let io;function lazyPics(){io?.disconnect();io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){const r=find(e.target.dataset.pic);if(r)e.target.innerHTML=pic(r);io.unobserve(e.target)}}),{rootMargin:'400px'});$$('[data-pic]').forEach(e=>io.observe(e))}

// Front pages
const FILT={food:[['kid','Kid friendly',r=>r.kid],['fave','Family favourites',r=>r.fave],['quick','Quick and easy',r=>r.difficulty==='quick','d'],['medium','Medium',r=>r.difficulty==='medium','d'],['special','Dinner party special',r=>r.difficulty==='special','d'],['ahead','Cook in advance',r=>r.ahead],['veg','Vegetarian',r=>r.diet==='veg'],['ask','Needs checking',r=>r.checks?.length]],
 cocktail:[['fave','Family favourites',r=>r.fave],['short','Short and strong',r=>r.style!=='long','d'],['long','Long and refreshing',r=>r.style==='long','d'],['zero','No alcohol',r=>r.zero],['ask','Needs checking',r=>r.checks?.length]]};
function results(sec){const f=UI.filters[sec],q=UI.q.toLowerCase().split(/[\s,]+/).filter(Boolean);
 const on=FILT[sec].filter(x=>f[x[0]]),ds=on.filter(x=>x[3]),rest=on.filter(x=>!x[3]);
 return all.filter(r=>r.section===sec&&rest.every(x=>x[2](r))&&(!ds.length||ds.some(x=>x[2](r)))&&(!f.chef||(r.chef||'')===f.chef)&&q.every(w=>{const s=w.replace(/(oes|s)$/,m=>m==='oes'?'o':'');return(r.title+' '+r.chef+' '+(r.tags||[]).join(' ')+' '+r.ingredients.map(i=>i.n+' '+(lookup(i.n)?.n||'')).join(' ')).toLowerCase().includes(s)}))}
function home(sec){const drink=sec==='cocktail',list=all.filter(r=>r.section===sec),d=new Date(),day=Math.floor((d-d.getTimezoneOffset()*6e4)/864e5);
 const favs=list.filter(r=>r.fave),pool=favs.length>2?favs:list,f=pool.length?pool[day%pool.length]:null,F=UI.filters[sec];
 const chefs=[...new Set([...CHEFS,...list.map(r=>r.chef).filter(Boolean)])],cnt=c=>list.filter(r=>r.chef===c).length;
 main.innerHTML=`<div class="wrap"><header class="top"><h1>${drink?'What are we pouring?':'What are we cooking?'}</h1><button class="ib" data-settings aria-label="Backup and settings">${ic('cog')}</button></header>
 <div class="search">${ic('search')}<input id="q" type="search" placeholder="${drink?'Search drinks or ingredients':'Search dishes or ingredients'}" aria-label="Search" autocomplete="off" enterkeyhint="search"></div>
 <div class="duo">${f?`<a class="feat" href="#r-${esc(f.id)}">${pic(f)}<div><h2>${esc(f.title)}</h2><p>${esc(f.desc||mins(total(f)))}</p></div></a>`:''}
 <section class="ins"><h2>${drink?'Can’t decide on a drink?':'No idea what to make?'}</h2><p>Answer a few quick questions and get three ideas.</p><button class="btn" data-inspire="${sec}">Inspire me</button></section></div>
 <div class="chips">${FILT[sec].filter(x=>x[0]!=='ask'||list.some(r=>r.checks?.length)).map(x=>`<button class="chip" data-f="${x[0]}" aria-pressed="${!!F[x[0]]}">${x[1]}</button>`).join('')}${drink?'':`<select class="chip" id="chef" aria-label="Chef"><option value="">Any chef</option>${chefs.map(c=>`<option value="${esc(c)}" ${F.chef===c?'selected':''}>${esc(c)} (${cnt(c)})</option>`).join('')}</select>`}</div>
 <div class="grid" id="grid"></div></div>`;
 const box=$('#q');box.value=UI.q;
 const draw=()=>{const R=results(sec);$('#grid').innerHTML=R.slice(0,UI.limit).map(card).join('')+(R.length>UI.limit?`<div class="empty"><button class="btn" id="more">Show more (${R.length-UI.limit})</button></div>`:'')||
  `<div class="empty"><div class="ic">${DRAW.bowl&&ingIcon({icon:'round',c:'#ecd2a0'})}</div><h2>${F.chef?`No ${esc(F.chef)} recipes match`:'Nothing matches yet'}</h2><div class="row"><button class="btn" id="clear">Clear search and filters</button><a class="btn pri" href="#add">Add a recipe</a></div></div>`;
  lazyPics();$('#more')&&($('#more').onclick=()=>{UI.limit+=24;draw()});$('#clear')&&($('#clear').onclick=()=>{UI.q='';UI.filters[sec]={};home(sec)})};
 box.oninput=()=>{UI.q=box.value;UI.limit=24;draw()};$('#chef')&&($('#chef').onchange=e=>{F.chef=e.target.value;draw()});
 $$('[data-f]').forEach(b=>b.onclick=()=>{F[b.dataset.f]=!F[b.dataset.f];b.setAttribute('aria-pressed',F[b.dataset.f]);UI.limit=24;draw()});draw()}

// Recipe
let wake=null,wantWake=false;
async function setWake(on){wantWake=on;if(!on){try{await wake?.release()}catch{}wake=null;return true}try{wake=await navigator.wakeLock.request('screen');return true}catch{return false}}
document.addEventListener('visibilitychange',()=>{if(wantWake&&document.visibilityState==='visible')setWake(true)});
function recipe(id){const r=find(id);if(!r){main.innerHTML=`<div class="wrap"><div class="empty"><h2>That recipe isn’t here</h2><a class="btn pri" href="#recipes">All recipes</a></div></div>`;return}
 const v=UI.view[id]??={scale:1,swaps:{},ing:{},st:{},cook:false},drink=r.section==='cocktail',mode=drink?UI.bar:UI.units,serves=r.serves||(drink?1:4);
 const sv=Math.round(serves*v.scale*100)/100,items=r.ingredients.map((i,k)=>applySwap(i,v.swaps[k])),flat=[],seen=new Set();
 items.forEach(i=>{if(i.left||/^water$/i.test(i.n))return;const p=lookup(i.n),k=p?p.n:i.n;if(!seen.has(k)){seen.add(k);flat.push([p,p?.n==='chicken thigh'||!p?i.n:p.n])}});
 let g='';const ingHtml=items.map((i,k)=>{const a=amount(i,v.scale,mode),can=swapsFor(r.ingredients[k]).length,hd=(i.g||'')!==g?(g=i.g||'',g?`</ul><ul class="ing"><h3>${esc(g)}</h3>`:'</ul><ul class="ing">'):'';
  return hd+`<li><label class="${v.ing[k]||i.left?'done':''}"><input class="ck" type="checkbox" data-ing="${k}" ${v.ing[k]?'checked':''}><span>${a?`<b>${esc(a)}</b> `:''}${i.left?esc(r.ingredients[k].n)+' <small>left out</small>':esc(nameFor(i,v.scale))}${i.note&&!i.left?` <small>${esc(i.note)}</small>`:''}</span></label>${can?`<button class="swapbtn ${v.swaps[k]?'on':''}" data-swap="${k}" aria-label="Swap ${esc(r.ingredients[k].n)}">${ic('swap')}</button>`:''}</li>`}).join('');
 const stepAmt=v.scale!==1&&r.steps.some(s=>/\d\s*(g|ml|cups?|tbsp|tsp)\b/i.test(s));
 main.innerHTML=`<div class="${v.cook?'cooking':''}"><div class="pic2"><div class="hero">${pic(r)}<div class="hbar"><button class="ib" data-back aria-label="Back">${ic('back')}</button><div class="row">${heart(r)}<a class="ib" href="#edit-${esc(r.id)}" aria-label="Edit recipe">${ic('edit')}</a></div></div></div>
 <div class="lead wrap"><h1>${esc(r.title)}</h1><p class="mute">${esc([r.chef&&'From '+r.chef,r.sample&&'Sample recipe'].filter(Boolean).join('. '))}</p>${r.desc?`<p>${esc(r.desc)}</p>`:''}
 <div class="facts"><div><b>${r.serves?dec(sv):'?'}</b><span>${drink?(sv===1?'Drink':'Drinks'):'Serves'}</span></div><div><b>${mins(r.prep)||'?'}</b><span>Prep</span></div><div><b>${r.cook===0?'None':mins(r.cook)||'?'}</b><span>Cook</span></div></div>
 <div class="tags">${[!drink&&DIFF[r.difficulty],r.kid&&!drink&&'Kid friendly',r.ahead&&'Cook in advance',r.diet==='veg'&&!drink&&'Vegetarian',r.zero&&'No alcohol',...(r.tags||[])].filter(Boolean).map(t=>`<span class="tag">${esc(t)}</span>`).join('')}</div></div></div>
 <div class="wrap">${r.checks?.length?`<div class="ask" style="margin-top:22px"><h3>To confirm</h3><ul>${r.checks.map(c=>`<li>${esc(c.q)}</li>`).join('')}</ul><a class="btn" href="#edit-${esc(r.id)}">Answer</a></div>`:''}
 <div class="cols"><section class="sec"><div class="bar"><h2>Ingredients</h2><div class="seg" role="group" aria-label="Units">${(drink?[['ml','ml'],['oz','oz']]:[['cups','Cups'],['metric','Metric']]).map(([k,l])=>`<button data-unit="${k}" aria-pressed="${mode===k}">${l}</button>`).join('')}</div></div>
 <div class="bar"><div class="seg" role="group" aria-label="Make more">${[1,2,3].map(n=>`<button data-x="${n}" aria-pressed="${v.scale===n}">${['','1x','Double','Triple'][n]}</button>`).join('')}</div><div class="step"><button class="ib" data-sv="-1" aria-label="Fewer" ${(r.serves?sv:v.scale)<=1?'disabled':''}>−</button><b>${r.serves?`${dec(sv)} ${drink?(sv===1?'drink':'drinks'):sv===1?'serve':'serves'}`:dec(v.scale)+(v.scale===1?' batch':' batches')}</b><button class="ib" data-sv="1" aria-label="More">+</button></div></div>
 ${v.scale!==1?`<p class="sm mute">Cooking times and pan sizes may need adjusting.${stepAmt?' Amounts written in the method are for the original batch.':''}</p>`:''}
 ${okPic(r.ingPhoto)?`<img class="ingphoto" src="${esc(src(r.ingPhoto))}" alt="Ingredients for ${esc(r.title)}">`:`<div class="flat">${flat.map(([p,n])=>`<figure>${ingIcon(p)}<figcaption>${esc(n[0].toUpperCase()+n.slice(1))}</figcaption></figure>`).join('')}</div>`}
 <ul class="ing">${ingHtml}</ul><button class="btn pri wide" data-list>${UI.shop.entries.some(e=>e.id===id)?'Update shopping list':'Add to shopping list'}</button></section>
 <section class="sec"><button class="cook" role="switch" aria-checked="${v.cook}" data-cook><span><b>Cook mode</b><small>Keeps the screen on, with bigger text</small></span><span class="sw"></span></button>
 <h2>${drink?'How to make it':'Method'}</h2><ol class="steps">${r.steps.map((s,k)=>`<li data-st="${k}" class="${v.st[k]?'done':''}" tabindex="0"><span>${esc(s)}</span></li>`).join('')}</ol>
 ${r.notes?.length?`<div class="notes"><h3>Notes</h3><ul>${r.notes.map(n=>`<li>${esc(n)}</li>`).join('')}</ul></div>`:''}<div class="row"><button class="btn" data-pics>${ic('pic')}Change pictures</button></div></section></div></div></div>`;
 const re=()=>keepScroll(()=>recipe(id));
 main.onclick=async e=>{const b=e.target.closest('button,[data-st],[data-ing]');if(!b)return;const D=b.dataset;
  if('back'in D){if(history.length>1&&cameFrom)history.back();else location.hash=drink?'cocktails':'recipes'}
  else if(D.unit){if(drink)LS.set('bar',UI.bar=D.unit);else LS.set('units',UI.units=D.unit);re()}
  else if(D.x){v.scale=+D.x;re()}else if(D.sv){v.scale=r.serves?Math.max(1,Math.round(sv)+ +D.sv)/serves:Math.max(1,v.scale+ +D.sv);re()}
  else if(D.ing){v.ing[D.ing]=b.checked;b.closest('label').classList.toggle('done',b.checked)}
  else if(D.st){v.st[D.st]=!v.st[D.st];b.classList.toggle('done')}
  else if('cook'in D){v.cook=!v.cook;const ok=await setWake(v.cook);re();if(v.cook)toast(ok?'Your screen will stay on':'This preview can’t keep the screen on. The installed app can.')}
  else if('list'in D){const n={id,scale:v.scale,swaps:v.swaps};UI.shop.entries=UI.shop.entries.filter(x=>x.id!==id).concat(n);saveShop();nav();re();toast('On your shopping list','View',()=>location.hash='shopping')}
  else if('pics'in D)pictures(r);else if(D.swap)swapSheet(r,+D.swap,v,mode,re)};
 main.onkeydown=e=>{if((e.key==='Enter'||e.key===' ')&&e.target.dataset?.st){e.preventDefault();e.target.click()}}}
function swapSheet(r,k,v,mode,re){const i=r.ingredients[k],S=swapsFor(i),cur=v.swaps[k];
 openSheet(shHead('Instead of '+esc(i.n),i.q!=null?'Amounts match '+esc(amount(i,v.scale,mode))+' of the original.':'')+(cur?`<button class="opt" data-k="-1"><b>Use ${esc(i.n)} again</b></button>`:'')+
 S.map((s,n)=>{const a=s.q!=null?amount(s,v.scale,mode):'';return`<button class="opt" data-k="${n}" aria-pressed="${cur?.n===s.n}"><b>${esc((a?a+' ':'')+(s.leave?'Leave it out':nameFor(s,v.scale)))}</b><span>${esc(s.e)}</span></button>`}).join(''));
 $$('[data-k]',sheet).forEach(b=>b.onclick=()=>{const n=+b.dataset.k;if(n<0)delete v.swaps[k];else v.swaps[k]=S[n];sheet.close();re()})}
async function shrink(file){const u=URL.createObjectURL(file);try{const im=new Image;im.src=u;await im.decode();const k=Math.min(1,1400/Math.max(im.width,im.height)),c=document.createElement('canvas');c.width=im.width*k;c.height=im.height*k;c.getContext('2d').drawImage(im,0,0,c.width,c.height);return await new Promise(r=>c.toBlob(r,'image/jpeg',.82))}finally{URL.revokeObjectURL(u)}}
const toData=b=>new Promise((ok,no)=>{const f=new FileReader;f.onload=()=>ok(f.result);f.onerror=no;f.readAsDataURL(b)});
async function keepPhoto(file){const b=await shrink(file);if(inClaude){if(!assets)throw Error('no uploads');return'asset:'+(await assets.upload(b)).id}return toData(b)}
function pictures(r){openSheet(shHead('Pictures','The app draws both pictures from the recipe. You can use your own photos instead.')+[['photo','hero','Finished dish'],['ingPhoto','ing','Ingredients laid out']].map(([k,w,l])=>`<section class="sec"><h3>${l}</h3><div class="row"><label class="btn">Choose a photo<input type="file" accept="image/*" data-up="${k}" hidden></label>${r[k]?`<button class="btn" data-rm="${k}">Go back to the drawing</button>`:''}<button class="btn" data-pr="${w}">Copy a request for an image maker</button></div></section>`).join('')+`<p class="sm mute">To make a realistic picture, paste the request into an app such as ChatGPT or Gemini, save the picture, then choose it here.</p>`);
 $$('[data-up]',sheet).forEach(i=>i.onchange=async()=>{if(!i.files[0])return;try{toast('Adding photo');const p=await keepPhoto(i.files[0]);await store.save({...r,sample:false,[i.dataset.up]:p});sheet.close();route();toast('Photo added')}catch{toast('That photo could not be added')}});
 $$('[data-rm]',sheet).forEach(b=>b.onclick=async()=>{const n={...r};delete n[b.dataset.rm];await store.save(n);sheet.close();route()});$$('[data-pr]',sheet).forEach(b=>b.onclick=()=>copy(imagePrompt(r,b.dataset.pr)))}

// Inspire me
function inspire(sec){const A={},drink=sec==='cocktail',P1=(id,t)=>({id,title:t}),D=(o,t)=>heroSVG({id:t,title:t,art:o});
 const Q=drink?[['style','Short or long?',[['short','Short and strong',D({kind:'rocks',bg:'#e7a23a',food:'#c8281e',top:['orange']},'a')],['long','Long and refreshing',D({kind:'highball',bg:'#3c6fb0',food:'#eef2c4',top:['lemon','mint']},'b')]]],['zero','With alcohol?',[['no','Yes please',D({kind:'coupe',bg:'#1f6f63',food:'#d6e07a',top:['lime']},'c')],['yes','No alcohol',D({kind:'highball',bg:'#c2476a',food:'#f6b73c',top:['passion','mint']},'d')]]]]
 :[['diet','Meat or vegetarian?',[['meat','Meat or fish',D({kind:'tray',bg:'#ef7a4c',dish:'#5b6470',top:['chicken*4','lemon*4','potato*8','rosemary*2']},'e')],['veg','Vegetarian',D({kind:'bowl',bg:'#8db84f',dish:'#ffffff',fill:'leaves',top:['tomato*6','chickpea*10','feta*9']},'f')]]],
 ['weight','Lighter or more filling?',[['light','Lighter',D({kind:'plate',bg:'#7db7a4',food:'#e9f0d8',fill:'rice',dish:'#ffffff',top:['salmon','broccoli*4','lime*2']},'g')],['hearty','More filling',D({kind:'bowl',bg:'#d8412f',food:'#8f3d1f',dish:'#ffffff',fill:'stew',top:['cream','kidney*10','coriander*3']},'h')]]],
 ['pace','Quick or more interesting?',[['quick','Quick',D({kind:'pan',bg:'#f6b52e',food:'#f5c84c',fill:'set',top:['tomato*5','leaf*5']},'i')],['slow','More interesting',D({kind:'plate',bg:'#5b2a55',food:'#eebf62',fill:'pasta',dish:'#ffffff',top:['meat*9','basil*4','parmesan*7']},'j')]]],['chef','Any particular chef?',null]];
 let n=0;const ask=()=>{if(n>=Q.length)return show();const[k,t,o]=Q[n];const cs=[...new Set(all.filter(r=>r.section===sec).map(r=>r.chef).filter(Boolean))];
  openSheet(shHead(t)+(o?`<div class="big2">${o.map(x=>`<button data-a="${x[0]}"><div class="pic">${x[2]}</div>${x[1]}</button>`).join('')}</div>`:`<div class="chips w">${cs.map(c=>`<button class="chip" data-a="${esc(c)}">${esc(c)}</button>`).join('')||'<p class="mute">No chefs added yet.</p>'}</div>`)+`<div class="bar">${n?'<button class="btn" id="bk">Back</button>':'<span></span>'}<button class="btn" data-a="">I don’t mind</button></div>`);
  $$('[data-a]',sheet).forEach(b=>b.onclick=()=>{A[k]=b.dataset.a;n++;ask()});$('#bk')&&($('#bk').onclick=()=>{n--;ask()})};
 const show=()=>{const sc=r=>(A.diet?(r.diet===A.diet?6:-20):0)+(A.weight&&r.weight===A.weight?2:0)+(A.pace?((A.pace==='quick')===(r.difficulty==='quick')?2:0):0)+(A.chef?(r.chef===A.chef?5:0):0)+(A.style?((r.style||'short')===A.style?3:0):0)+(A.zero?((A.zero==='yes')===!!r.zero?6:-20):0)+Math.random()*1.5;
  const best=all.filter(r=>r.section===sec).map(r=>[sc(r),r]).filter(x=>x[0]>-10).sort((a,b)=>b[0]-a[0]).slice(0,3).map(x=>x[1]);
  openSheet(shHead(best.length?'How about one of these?':'Nothing fits yet')+best.map(r=>`<a class="hit" href="#r-${esc(r.id)}" data-close><div class="pic">${pic(r)}</div><div><h3>${esc(r.title)}</h3><p>${esc(r.desc||'')}</p><p class="mute">${esc([mins(total(r)),r.chef].filter(Boolean).join(', '))}</p></div></a>`).join('')+`<div class="bar"><button class="btn" id="again">Start again</button><button class="btn sun" id="shuf">Show me others</button></div>`);
  $('#again').onclick=()=>{n=0;ask()};$('#shuf').onclick=show};ask()}

// Use it up
const COMMON=['eggs','chicken','beef mince','carrot','zucchini','spinach','mushrooms','tomatoes','capsicum','potatoes','yoghurt','cheese','bananas','bread','rice','lemons'];
function useUp(){const save=()=>LS.set('fridge',UI.fridge),F=UI.fridge;
 main.innerHTML=`<div class="wrap"><header class="top"><h1>What’s in the fridge?</h1></header><form class="search" id="ff">${ic('search')}<input id="fq" list="fl" placeholder="Type an ingredient, or a few with commas" aria-label="Ingredient" autocomplete="off" enterkeyhint="done"><datalist id="fl">${PANTRY.filter(p=>p.aisle!==8&&!p.staple).map(p=>`<option value="${esc(p.n)}">`).join('')}</datalist></form>
 <div class="sec"><div class="fr">${F.map((f,k)=>`<span class="fi ${f.soon?'soon':''}"><button data-soon="${k}" aria-pressed="${!!f.soon}">${ingIcon(lookup(f.n))}${esc(f.n)}${f.soon?', use first':''}</button><button data-rm="${k}" aria-label="Remove ${esc(f.n)}">${ic('x')}</button></span>`).join('')}</div>
 ${F.length?`<div class="bar"><p class="sm mute">Tap anything about to expire to use it first.</p><button class="btn" id="fclear">Clear</button></div>`:''}
 <div class="chips">${COMMON.filter(c=>!F.some(f=>f.n===c)).map(c=>`<button class="chip" data-add="${c}">+ ${c}</button>`).join('')}</div></div><div id="hits" class="list hits"></div></div>`;
 const add=t=>{t.split(',').map(x=>x.trim().toLowerCase()).filter(Boolean).forEach(n=>{if(!F.some(f=>f.n===n))F.push({n,soon:false})});save();useUp()};
 $('#ff').onsubmit=e=>{e.preventDefault();if($('#fq').value.trim()){add($('#fq').value);$('#fq').focus()}};
 $$('[data-add]').forEach(b=>b.onclick=()=>add(b.dataset.add));$$('[data-rm]').forEach(b=>b.onclick=()=>{F.splice(+b.dataset.rm,1);save();useUp()});$$('[data-soon]').forEach(b=>b.onclick=()=>{const f=F[+b.dataset.soon];f.soon=!f.soon;save();useUp()});
 $('#fclear')&&($('#fclear').onclick=()=>{const o=F.splice(0);save();useUp();toast('Fridge cleared','Undo',()=>{UI.fridge.push(...o);save();useUp()})});
 const M=F.length?matchFridge(all.filter(r=>r.section==='food'),F).slice(0,20):[];
 $('#hits').innerHTML=!F.length?`<div class="empty"><h2>Even three things are enough</h2><p class="mute">Add what needs eating and you’ll see dishes that use the most of it, what else they need, and any swaps.</p></div>`:!M.length?`<div class="empty"><h2>No dish uses that yet</h2><p class="mute">Try a simpler name, or add a recipe that does.</p></div>`:
 M.map(m=>`<a class="hit" href="#r-${esc(m.r.id)}"><div class="pic" data-pic="${esc(m.r.id)}"></div><div><h3>${esc(m.r.title)}</h3><p><strong>Uses ${esc(m.used.concat(m.swap.map(s=>s.f)).map(f=>f.n).join(', '))}</strong></p>${m.swap.map(s=>`<p class="mute">Your ${esc(s.f.n)} can replace the ${esc(s.i.n)}</p>`).join('')}<p class="mute">${m.missing.length?'You also need '+esc(m.missing.slice(0,4).map(i=>i.n).join(', '))+(m.missing.length>4?` and ${m.missing.length-4} more`:''):'You have everything, apart from staples to check'}</p></div></a>`).join('');lazyPics()}

// Shopping
const saveShop=()=>LS.set('shop',UI.shop);
function shop(){const S=UI.shop;S.entries=S.entries.filter(e=>find(e.id));const E=S.entries.map(e=>({...e,r:find(e.id)})),G=shopping(E,S,S.extras);
 main.innerHTML=`<div class="wrap shop"><header class="top"><h1>Shopping list</h1></header><div class="sec">
 ${E.length?`<div class="fr">${E.map(e=>`<span class="fi"><button data-go="${esc(e.id)}">${esc(e.r.title)}${e.scale===1?'':e.r.serves?`, ${dec(Math.round(e.r.serves*e.scale*100)/100)} ${e.r.section==='cocktail'?'drinks':'serves'}`:`, ${dec(e.scale)} batches`}</button><button data-rm="${esc(e.id)}" aria-label="Remove ${esc(e.r.title)}">${ic('x')}</button></span>`).join('')}</div>`:''}
 <button class="cook" role="switch" aria-checked="${S.noStaples}" id="st"><span><b>Exclude staples</b><small>Skips oil, butter, salt, pepper, basic spices and similar</small></span><span class="sw"></span></button>
 <form class="search" id="xf" style="margin:0">${ic('add')}<input id="xq" placeholder="Add something else" aria-label="Add something else" autocomplete="off" enterkeyhint="done"></form>
 ${G.length?`<div class="row"><button class="btn pri" id="cp">Copy list</button><button class="btn" id="cl">Clear all</button></div>`:''}</div>
 <div class="list" style="margin-top:22px">${G.length?G.map(g=>`<section><h3>${g.a}</h3>${g.items.map(i=>`<label class="${S.ticks[i.key]?'done':''}"><input class="ck" type="checkbox" data-t="${esc(i.key)}" ${S.ticks[i.key]?'checked':''}><span>${esc(i.name[0].toUpperCase()+i.name.slice(1))}</span><span>${esc(i.amt)}</span></label>`).join('')}</section>`).join(''):`<div class="empty"><h2>Your list is empty</h2><p class="mute">Open a recipe and choose Add to shopping list. Add a few and the amounts are combined.</p><a class="btn pri" href="#recipes">Find a recipe</a></div>`}</div></div>`;
 const re=()=>{saveShop();nav();keepScroll(shop)};
 $('#st').onclick=()=>{S.noStaples=!S.noStaples;re()};$('#xf').onsubmit=e=>{e.preventDefault();const x=$('#xq').value.trim();if(x){if(!S.extras.includes(x))S.extras.push(x);re();$('#xq').focus()}};
 $$('[data-rm]').forEach(b=>b.onclick=()=>{S.entries=S.entries.filter(e=>e.id!==b.dataset.rm);re()});$$('[data-go]').forEach(b=>b.onclick=()=>location.hash='r-'+b.dataset.go);
 $$('[data-t]').forEach(b=>b.onchange=()=>{S.ticks[b.dataset.t]=b.checked;saveShop();b.closest('label').classList.toggle('done',b.checked)});
 $('#cp')&&($('#cp').onclick=()=>copy(listText(G,S.ticks)));$('#cl')&&($('#cl').onclick=()=>{const o=JSON.stringify(S);UI.shop={entries:[],ticks:{},extras:[],noStaples:S.noStaples};re();toast('List cleared','Undo',()=>{UI.shop=JSON.parse(o);re()})})}

// Add and edit
let draft=null,queue=[];
function add(){const t=LS.get('paste','');
 main.innerHTML=`<div class="wrap" style="max-width:760px"><header class="top"><h1>Add a recipe</h1></header><div class="form"><label>Paste the recipe<textarea id="pt" rows="12" placeholder="Paste from Notes, a message or a website. Messy is fine."></textarea></label>
 <div class="row"><button class="btn pri" id="conv">Convert</button><label class="btn">Choose text files<input id="files" type="file" accept=".txt,text/plain" multiple hidden></label><button class="btn" id="blank">Start from blank</button></div>
 <p class="sm mute" id="how">${ai?'Claude tidies it into the app’s layout and lists anything unclear for you to answer.':'The app reads it on this device, with no internet needed. You can fix anything it misses.'}</p></div></div>`;
 const box=$('#pt');box.value=t;box.oninput=()=>LS.set('paste',box.value);
 $('#blank').onclick=()=>{draft=finish({section:'food',title:'',chef:'',ingredients:[],steps:[],notes:[],tags:[],checks:[{k:'x',q:''}]});draft.checks=[];draft.id='';location.hash='edit-new'};
 $('#files').onchange=async e=>{const f=[...e.target.files];if(!f.length)return;queue=await Promise.all(f.map(x=>x.text()));toast(f.length+(f.length>1?' recipes to check, one at a time':' recipe loaded'));convert(queue.shift())};
 $('#conv').onclick=()=>box.value.trim()?convert(box.value):toast('Paste a recipe first')}
async function convert(text){text=text.slice(0,24000);const b=$('#conv');if(b){b.disabled=true;b.textContent='Converting'}let note='';
 if(ai){try{draft=fromAI(await ai.json(AI_PROMPT(text)),text)}catch(e){note=e?.code==='rate_limited'?'Claude is busy, so the app read this itself. Check it closely.':'Claude could not be reached, so the app read this itself. Check it closely.';draft=readRecipe(text)}}
 else draft=readRecipe(text);
 LS.set('paste','');LS.set('draft',draft);if(note)toast(note);if(location.hash==='#edit-new')route();else location.hash='edit-new'}
function edit(id){const isNew=id==='new',r=isNew?(draft||LS.get('draft',null)):JSON.parse(JSON.stringify(find(id)||null));if(!r){location.hash='add';return}
 if(isNew)draft=r;const drink=()=>r.section==='cocktail',ans={};
 const chefs=[...new Set([...CHEFS,...all.map(x=>x.chef).filter(Boolean)])];
 const tg=[['kid','Kid friendly'],['fave','Family favourite'],['ahead','Cook in advance']];
 main.innerHTML=`<div class="wrap" style="max-width:760px"><header class="top"><h1>${isNew?'Check and save':'Edit recipe'}</h1><button class="ib" id="cancel" aria-label="Cancel">${ic('x')}</button></header><div class="form">
 <div class="pic" style="height:220px;border-radius:22px;overflow:hidden" id="pv">${pic(r)}</div>
 ${r.checks.length?`<div class="ask"><h3>To confirm</h3>${r.checks.map((c,k)=>c.k==='oven'?`<label>${esc(c.q)}<select data-c="${k}"><option value="">Not sure yet</option><option>Fan forced</option><option>Conventional</option></select></label>`:['chef','serves'].includes(c.k)?`<p><b>${esc(c.q)}</b> Fill it in below.</p>`:`<label>${esc(c.q)}<input data-c="${k}" placeholder="Leave blank to answer later"></label>`).join('')}</div>`:''}
 <div class="seg" role="group" aria-label="Section" style="justify-self:start"><button data-sec="food" aria-pressed="${!drink()}">Recipe</button><button data-sec="cocktail" aria-pressed="${drink()}">Cocktail</button></div>
 <label>Name<input id="e-title"></label><label>Chef or source<input id="e-chef" list="cl"><datalist id="cl">${chefs.map(c=>`<option value="${esc(c)}">`).join('')}</datalist></label><label>One line about it<input id="e-desc"></label>
 <div class="f3"><label>Serves<input id="e-serves" inputmode="numeric"></label><label>Prep (min)<input id="e-prep" inputmode="numeric"></label><label>Cook (min)<input id="e-cook" inputmode="numeric"></label></div>
 <div class="sec"><h3>Suggested tags</h3><div class="chips w">${tg.map(([k,l])=>`<button class="chip" data-t="${k}" aria-pressed="${!!r[k]}">${l}</button>`).join('')}<button class="chip" data-t="veg" aria-pressed="${r.diet==='veg'}">Vegetarian</button><button class="chip" data-t="light" aria-pressed="${r.weight==='light'}">Light</button><button class="chip" data-t="zero" aria-pressed="${!!r.zero}">No alcohol</button></div>
 <div class="chips w" role="group" aria-label="Difficulty">${Object.entries(DIFF).map(([k,l])=>`<button class="chip" data-d="${k}" aria-pressed="${r.difficulty===k}">${l}</button>`).join('')}</div><label>Other tags, separated by commas<input id="e-tags"></label></div>
 <label>Ingredients, one per line. Start a line with # for a heading.<textarea id="e-ing" rows="${Math.min(18,r.ingredients.length+4)}"></textarea></label>
 <label>Method, one step per line<textarea id="e-steps" rows="${Math.min(20,r.steps.length*2+3)}"></textarea></label><label>Notes, one per line<textarea id="e-notes" rows="4"></textarea></label>
 <div class="row"><button class="btn pri" id="save">Save recipe</button>${isNew?`<button class="btn" id="drop">${queue.length?'Skip this one':'Discard'}</button>`:`<button class="btn" id="del">Delete</button>`}</div>${queue.length?`<p class="mute sm">${queue.length} more to check after this.</p>`:''}</div></div>`;
 const V={title:r.title,chef:r.chef||'',desc:r.desc||'',serves:r.serves??'',prep:r.prep??'',cook:r.cook??'',tags:(r.tags||[]).join(', '),ing:ingredientText(r.ingredients),steps:r.steps.join('\n'),notes:(r.notes||[]).join('\n')};
 for(const k in V)$('#e-'+k).value=V[k];
 const read=()=>{const g=k=>$('#e-'+k).value.trim(),n=k=>{const x=parseInt(g(k));return Number.isFinite(x)&&x>=0?x:null},old=r.ingredients;
  Object.assign(r,{title:g('title')||'Untitled recipe',chef:g('chef'),desc:g('desc'),serves:n('serves')||null,prep:n('prep'),cook:n('cook'),tags:g('tags').split(',').map(x=>x.trim()).filter(Boolean),steps:g('steps').split('\n').map(x=>x.trim()).filter(Boolean),notes:g('notes').split('\n').map(x=>x.trim()).filter(Boolean)});
  r.ingredients=parseIngredients(g('ing')).map(i=>{const o=old.find(x=>x.n===i.n&&x.swaps);return o?{...i,swaps:o.swaps.map(s=>({...s,q:s.q!=null&&o.q&&i.q?s.q*i.q/o.q:s.q}))}:i})};
 const keep=()=>{if(isNew){const c=JSON.parse(JSON.stringify(r));read();LS.set('draft',r);r.ingredients=r.ingredients||c.ingredients}};$$('input,textarea').forEach(i=>i.addEventListener('change',keep));
 $$('[data-sec]',main).forEach(b=>b.onclick=()=>{read();r.section=b.dataset.sec;r.art=null;r.art=suggestArt(r);$$('[data-sec]',main).forEach(x=>x.setAttribute('aria-pressed',x===b));$('#pv').innerHTML=pic(r);document.body.dataset.sec=r.section});
 $$('[data-t]').forEach(b=>b.onclick=()=>{const k=b.dataset.t;if(k==='veg')r.diet=r.diet==='veg'?'meat':'veg';else if(k==='light')r.weight=r.weight==='light'?'hearty':'light';else r[k]=!r[k];b.setAttribute('aria-pressed',b.getAttribute('aria-pressed')!=='true')});
 $$('[data-d]').forEach(b=>b.onclick=()=>{r.difficulty=b.dataset.d;$$('[data-d]').forEach(x=>x.setAttribute('aria-pressed',x===b))});
 $('#cancel').onclick=()=>{location.hash=isNew?'add':'r-'+id};
 const next=()=>{draft=null;LS.set('draft',null);if(queue.length){location.hash='add';setTimeout(()=>convert(queue.shift()),50);return true}};
 $('#drop')&&($('#drop').onclick=()=>{if(!next())location.hash='add'});
 $('#del')&&($('#del').onclick=()=>{openSheet(shHead('Delete '+esc(r.title)+'?','You can undo this for a few seconds.')+'<div class="row"><button class="btn pri" id="yes">Delete</button><button class="btn" data-close>Keep it</button></div>');$('#yes').onclick=async()=>{sheet.close();const keepR=find(id);try{await store.del(id)}catch{return toast('That did not delete')}location.hash='recipes';toast('Deleted','Undo',async()=>{await store.save(keepR);route()})}});
 $('#save').onclick=async e=>{read();
  if(!isNew&&!drink()&&!r.artKeep&&r.title!==V.title)r.art=suggestArt(r);
  r.checks=r.checks.filter((c,k)=>{if(c.k==='chef')return!r.chef;if(c.k==='serves')return!r.serves;const a=$(`[data-c="${k}"]`)?.value.trim();if(!a)return!(c.k==='time'&&(r.prep||r.cook))&&!(c.k==='noing'&&r.ingredients.length)&&!(c.k==='nosteps'&&r.steps.length);
   r.notes.push(c.k==='oven'?`Oven temperatures are for ${a.toLowerCase()==='conventional'?'a conventional oven. For fan forced, use 20°C less':'fan forced. For a conventional oven, use 20°C more'}.`:c.q.replace(/\?$/,'')+': '+a);return false});
  if(!r.id)r.id=uid(r.title);r.sample=false;e.target.disabled=true;try{await store.save(r)}catch{e.target.disabled=false;return}
  toast('Saved');if(isNew&&next())return;if(last==='r-'+r.id)route();else location.hash='r-'+r.id}}

// Backup and settings
function settings(){openSheet(shHead('Backup and settings',own.length?`${own.length} recipes saved ${store.db?'with this preview':'on this device'}.`:'Showing sample recipes until you add your own.')+
 `<section class="sec"><h3>Move or back up recipes</h3><p class="sm mute">Save one file with every recipe and photo. Open it on another phone or iPad to add them there.</p><div class="row"><button class="btn pri" id="bk" ${own.length?'':'disabled'}>Save a backup</button><label class="btn">Open a backup<input type="file" id="rs" accept=".json,application/json" hidden></label></div></section>
 <button class="cook" role="switch" aria-checked="${UI.hideBar}" id="hb"><span><b>Hide cocktails</b><small>For the kids’ devices</small></span><span class="sw"></span></button>`);
 $('#hb').onclick=()=>{UI.hideBar=!UI.hideBar;LS.set('hideBar',UI.hideBar);if(UI.hideBar&&location.hash==='#cocktails')location.hash='recipes';nav();settings()};
 $('#bk').onclick=async()=>{try{const L=await Promise.all(own.map(async r=>{const n={...r};for(const k of['photo','ingPhoto'])if(n[k]?.startsWith('asset:'))try{n[k]=await toData(await(await fetch(src(n[k]))).blob())}catch{delete n[k]}return n}));
   const name='recipes-backup.json',data=JSON.stringify({app:'recipe-book',v:1,recipes:L});
   if(inClaude){if(dl)await dl.save({filename:name,data});else toast('Saving files is not available here')}
   else{const f=new File([data],name,{type:'application/json'});if(navigator.canShare?.({files:[f]}))await navigator.share({files:[f]});else{const a=document.createElement('a');a.href=URL.createObjectURL(f);a.download=name;a.click()}}}catch(e){if(e?.name!=='AbortError')toast('The backup was not saved')}};
 $('#rs').onchange=async e=>{try{const j=JSON.parse(await e.target.files[0].text());const L=(j.recipes||[]).filter(r=>r&&/^[\w-]+$/.test(r.id)&&r.title&&Array.isArray(r.ingredients)&&Array.isArray(r.steps));if(!L.length)throw 0;let n=0;
   for(const r of L){const h=own.find(x=>x.id===r.id);
     if(j.fromClaude){if(h&&!(h.base!=null&&h.updated===h.base&&r.updated>h.base)){ // yours may have edits: only fill in what is blank
        const f={...h};let ch=false;for(const k of['chef','desc','serves','prep','cook'])if((f[k]==null||f[k]==='')&&r[k]!=null&&r[k]!==''){f[k]=r[k];ch=true}
        if(ch){f.checks=(f.checks||[]).filter(c=>!(c.k==='chef'&&f.chef||c.k==='serves'&&f.serves));await store.save(f);n++}continue}
       r.base=r.updated;if(h?.fave)r.fave=true}
     else if(h&&(h.updated||0)>=(r.updated||0))continue;if(inClaude)for(const k of['photo','ingPhoto'])if(r[k]?.startsWith('data:')){if(assets)r[k]=await keepPhoto(await(b=>new Blob([Uint8Array.from(atob(b[1]),c=>c.charCodeAt(0))],{type:'image/jpeg'}))(r[k].split(',')));else delete r[k]}r.checks??=[];r.updated??=Date.now();await store.save(r,false);n++}
   sheet.close();route();toast(n?`${n} ${n===1?'recipe':'recipes'} added or updated`:'You already have all of these')}catch{toast('That file is not a recipe backup')}}}

// Moving around
let cameFrom=false,last='';
function route(){const h=location.hash.slice(1)||'recipes';main.onclick=main.onkeydown=null;const moved=h!==last;if(moved){cameFrom=!!last;if(wantWake){setWake(false);Object.values(UI.view).forEach(v=>v.cook=false)}if(['recipes','cocktails'].includes(last)&&['recipes','cocktails'].includes(h)){UI.q='';UI.limit=24}}
 let sec='food';
 if(h==='cocktails'&&!UI.hideBar){sec='cocktail';home(sec)}else if(h==='use-it-up')useUp();else if(h==='shopping')shop();else if(h==='add')add();
 else if(h.startsWith('r-')){sec=find(h.slice(2))?.section||'food';recipe(h.slice(2))}else if(h.startsWith('edit-')){sec=(h==='edit-new'?draft||LS.get('draft',null):find(h.slice(5)))?.section||'food';edit(h.slice(5))}else home('food');
 document.body.dataset.sec=sec;nav();if(moved){const y=pos[h];scrollTo(0,['recipes','cocktails','use-it-up'].includes(h)&&y||0);last=h}}
const pos={};addEventListener('scroll',()=>{if(last)pos[last]=scrollY},{passive:true});if('scrollRestoration'in history)history.scrollRestoration='manual';
addEventListener('hashchange',()=>{if((location.hash.slice(1)||'recipes')===last)return;if(sheet.open)sheet.close();if(location.hash.slice(1)!==last&&!/^#(r-|add|edit|recipes)/.test(location.hash))$('#toast').className='';route()});
document.addEventListener('click',async e=>{const f=e.target.closest('[data-fave]');if(f){e.preventDefault();const r=find(f.dataset.fave);f.setAttribute('aria-pressed',!r.fave);if(r.sample){r.fave=!r.fave;return}try{await store.save({...r,fave:!r.fave})}catch{f.setAttribute('aria-pressed',!!r.fave)}return}
 const i=e.target.closest('[data-inspire]');if(i)inspire(i.dataset.inspire);if(e.target.closest('[data-settings]'))settings()});
(async()=>{nav();main.innerHTML='<div class="wrap"><header class="top"><h1>What are we cooking?</h1></header><p class="mute">Opening your recipes</p></div>';
 try{await store.start()}catch{}if(!all.length)merge();ready=true;route();if(store.off)toast('Your saved recipes could not be opened, so these are samples.');
 if(!inClaude&&'serviceWorker'in navigator&&/^https:|localhost/.test(location.href))navigator.serviceWorker.register('sw.js').catch(()=>{})})();
