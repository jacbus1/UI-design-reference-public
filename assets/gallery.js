const app=document.querySelector('#app');
const read=k=>{try{return localStorage.getItem('uidr.'+k)}catch{return null}};
const save=(k,v)=>{try{localStorage.setItem('uidr.'+k,v)}catch{}};
let lang=read('lang')||'en',filter='all',saved=new Set((read('saved')||'').split(',').filter(Boolean)),period=0,solid=false,notice;
const tr=(en,zh)=>lang==='zh'?zh:en;
const icon=(d)=>'<svg viewBox="0 0 24 24" width="18" height="18" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" fill="none" aria-hidden="true"><path d="'+d+'"/></svg>';
const arrow=icon('M5 19 19 5M6 5h13v13'),heart=icon('M12 20 4 12C-2 6 6-1 12 6 18-1 26 6 20 12Z');
const current=()=>studies.find(x=>x.id===location.hash.slice(1).split('/').pop());
const mark=x=>`<button data-fav="${x.id}" class="heart" aria-label="${tr('Save','收藏')} ${x.name}" aria-pressed="${saved.has(x.id)}">${heart}</button>`;
const head=()=>`<header class="mast"><a href="#gallery" class="word"><img src="assets/mark.svg" width="34" alt="">UI design reference</a><nav><a href="#gallery" aria-current="${location.hash!=='#resources'}">${tr('Collection','收藏集')}</a><a href="#resources" aria-current="${location.hash==='#resources'}">${tr('Resources','參考來源')}</a></nav><button data-lang>${tr('繁中','EN')}</button></header>`;
function gallery(){
 const list=studies.filter(x=>filter==='all'||(filter==='saved'?saved.has(x.id):x.tags.includes(filter)));
 return head()+`<main class="wrap"><div class="intro"><div><div class="over">INDEX &nbsp; / &nbsp; VOL. 01</div><h1>${tr('Dashboard <i>studies.</i>','儀表板<i>設計集。</i>')}</h1></div><p>${tr('Six interactive dashboards. Explore the layouts, try the controls and copy a palette for your next build.','六款互動儀表板。開啟範例體驗操作、比較版面，也可以複製配色用於下一個專案。')}</p></div>
 <section class="filters" aria-label="Filter">${[['all',tr('All studies','全部')],['glass','Liquid Glass'],['light',tr('Light','淺色')],['dark',tr('Dark','深色')],['saved',heart+' '+tr('Saved','已收藏')]].map(([key,label])=>`<button aria-pressed="${filter===key}" data-filter="${key}">${label}</button>`).join('')}</section>
 <div class="cards">${list.map(x=>`<article><a class="cover" href="#${x.id}"><img width="1280" height="800" src="previews/${x.id}.png" alt="${x.name} · ${x.area}"></a><div class="meta"><span class="num">${x.num}</span><a href="#${x.id}"><b>${x.name}</b>${arrow}</a><small>${x.style} · ${tr(x.area,x.zh)}</small>${mark(x)}</div></article>`).join('')||`<p>${tr('Select the heart beside a study to save it here.','按設計旁的愛心即可收藏。')}</p>`}</div></main>`;
}
function detail(x){
 const next=studies[(studies.indexOf(x)+1)%studies.length];
 return head()+`<main class="wrap single"><div class="guide"><a href="#gallery">← ${tr('Collection','收藏集')}</a><a href="#${next.id}">${tr('Next','下一款')} · ${next.name} →</a></div>
 <div class="detailhead"><h1>${x.name}<i>.</i></h1>${mark(x)}<span>${x.style} / ${tr(x.area,x.zh)}</span></div>
 <div class="stage">${renderStudy(x)}</div><div class="spec"><div><div class="over">${tr('Design notes','設計筆記')}</div><p>${tr(x.note,x.cn)}</p>${x.tags.includes('glass')?`<button class="pill" data-solid aria-pressed="${solid}">${solid?'✓ ':''}${tr('Reduce transparency','降低透明度')}</button>`:''}</div>
 <div><div class="over">${tr('Colour tokens','色彩變數')}</div><div class="swatches">${x.colors.map(c=>`<button data-copy="${c}"><i style="background:${c}"></i>${c}</button>`).join('')}</div><button class="pill" data-css>${tr('Copy CSS variables','複製 CSS 變數')}</button></div></div></main>`;
}
function resources(){
 return head()+`<main class="wrap"><div class="intro"><div><div class="over">FIELD NOTES &nbsp; / &nbsp; ${refs.length}</div><h1>${tr('Reading <i>list.</i>','設計<i>參考。</i>')}</h1></div></div>${refs.map(([name,url,cat,note],i)=>`<a class="resource" target="_blank" rel="noopener noreferrer" href="${url}"><small>${cat}</small><b>${name}</b><span>${tr(note,resourceZh[i])}</span>${arrow}</a>`).join('')}</main>`
}
function draw(){
 const x=current(),bare=location.hash.startsWith('#demo/')&&x;
 document.documentElement.lang=lang==='zh'?'zh-Hant':'en';
 document.title=(x?x.name+' · ':'')+'UI design reference';
 document.body.classList.toggle('bare',Boolean(bare));
 app.innerHTML=bare?renderStudy(x):(x?detail(x):location.hash==='#resources'?resources():gallery())+`<footer>UI design reference <span>${tr('Original interface studies · Illustrative data','原創介面設計 · 模擬資料')}</span></footer>`;
}
async function copy(v){
 try{await navigator.clipboard.writeText(v)}catch{return window.prompt(tr('Copy this value','複製內容'),v)}
 const box=document.querySelector('#toast');clearTimeout(notice);box.textContent=tr('Copied','已複製');notice=setTimeout(()=>box.textContent='',1500);
}
app.addEventListener('click',ev=>{
 const b=ev.target.closest('button');if(!b)return;
 const d=b.dataset,x=current();
 if('fav'in d){saved.has(d.fav)?saved.delete(d.fav):saved.add(d.fav);save('saved',[...saved].join(','))}
 else if('filter'in d)filter=d.filter;
 else if('lang'in d){lang=lang==='en'?'zh':'en';save('lang',lang)}
 else if('period'in d)period=Number(d.period);
 else if('solid'in d)solid=!solid;
 else if('copy'in d)return copy(d.copy);
 else if('css'in d)return copy(':root {\n'+x.colors.map((c,i)=>'  --'+x.id+'-'+['base','primary','accent','surface'][i]+': '+c+';').join('\n')+'\n}');
 else return;
 const key=Object.keys(d)[0];draw();app.querySelector('[data-'+key+'="'+d[key]+'"]')?.focus({preventScroll:true});
});
addEventListener('hashchange',()=>{period=0;solid=false;draw();scrollTo(0,0)});
draw();
