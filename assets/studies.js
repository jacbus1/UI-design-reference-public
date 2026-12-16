// All names and metrics in these original studies are fictional.
const loop=(n,fn)=>Array.from({length:n},(_,i)=>fn(i)).join('');
const pick=(...values)=>values[period];
const amt=v=>v.toLocaleString('en-US');
function tabs(labels=['1W','1M','1Y']){
 return '<div class="period">'+labels.map((v,i)=>`<button data-period="${i}" aria-pressed="${period===i}">${v}</button>`).join('')+'</div>'
}
function bar(title,kicker,labels){
 return `<div class="studybar"><div class="identity"><span class="logo"></span>${title}</div><span class="kicker">${kicker}</span>${tabs(labels)}</div>`;
}
function line(color,seed=0){
 let value=0;
 const pts=Array.from({length:85},(_,i)=>{
 value+=.65+Math.sin(i*2.1+seed+period*2)*4+Math.cos(i*.53+period)*3+Math.cos(i*.22+seed)*2.8;
 return [i*10,148-value*1.65+Math.sin(i*.48+period)*5]
 });
 const dy=pts.map(p=>p[1]),min=Math.min(...dy),max=Math.max(...dy);
 pts.forEach(p=>p[1]=13+166*(p[1]-min)/(max-min));
 const d='M'+pts.map(p=>p.join(',')).join(' L');
 return `<svg class="spark" viewBox="0 0 860 205" preserveAspectRatio="none" aria-hidden="true"><defs><linearGradient id="wash" x2="0" y2="1"><stop stop-color="${color}" stop-opacity=".32"/><stop offset="1" stop-color="${color}" stop-opacity="0"/></linearGradient></defs>
 ${loop(4,i=>`<path d="M0 ${28+i*51}H840" stroke="currentColor" stroke-opacity=".16" stroke-dasharray="4 5"/>`)}
 <path fill="url(#wash)" d="${d} V205 H0Z"/><path d="${d}" fill="none" stroke="${color}" stroke-width="3.4" stroke-linejoin="round" vector-effect="non-scaling-stroke"/>
 <circle cx="840" cy="${pts[84][1]}" r="7" fill="${color}" stroke="white" stroke-width="3"/></svg>`;
}
function axis(){
 return '<div class="axis">'+pick(['Mon','Tue','Wed','Thu','Fri','Sat','Sun'],['01','06','11','16','21','26','31'],['Jan','Mar','May','Jul','Sep','Nov','Dec']).map(x=>'<span>'+x+'</span>').join('')+'</div>';
}
function alpine(){
 let seed=214;
 function rand(){seed=seed*16807%2147483647;return seed/2147483647}
 const range=(layer,color)=>{
 const vals=Array.from({length:801},(_,i)=>{
 const y=300+layer*61+Math.sin(i*.012+layer*.66)*94+Math.cos(i*.034+layer)*28+Math.sin(i*.12)*9+Math.sin(i*.24)*4;
 return y+rand()*7-65*Math.abs(i-400)/400});
 return `<path d="M0 900 V${vals[0]} ${vals.map((y,i)=>'L'+(i*2)+' '+y).join(' ')} V900Z" fill="${color}"/>`+
 (layer<3?loop(95,i=>{let k=Math.floor(rand()*735);return `<path d="M${k*2} ${vals[k]}l${15+rand()*55} ${rand()*78+18} -${rand()*40} -${rand()*30}Z" fill="#fff" opacity=".14"/>`}):'')
 };
 return `<svg class="backdrop" viewBox="0 0 1600 900" preserveAspectRatio="xMidYMid slice" aria-hidden="true"><defs><linearGradient id="sky" x2=".26" y2=".76"><stop stop-color="#638fcd"/><stop offset=".43" stop-color="#f6d9d6"/><stop offset=".76" stop-color="#adc8eb"/><stop offset="1" stop-color="#4078b0"/></linearGradient><radialGradient id="sun"><stop stop-color="#fffce4"/><stop offset="1" stop-color="#ffd29b" stop-opacity="0"/></radialGradient></defs><path fill="url(#sky)" d="M0 0h1600v900H0Z"/><circle cx="1180" cy="230" r="300" fill="url(#sun)"/><circle cx="1180" cy="230" r="60" fill="#fff9db"/>${['#e6dee7','#c3c6df','#99adcf','#7296bd','#4878a2','#2e5684'].map((c,i)=>range(i,c)).join('')}<path fill="url(#sky)" d="M0 620H1600V900H0Z" opacity=".48"/>${loop(260,i=>`<path d="M${rand()*1600} ${620+rand()*280}h${rand()*90}" stroke="white" opacity=".24"/>`)}</svg>`;
}
function glacier(){
 const net=pick(148260,145930,154820),parts=pick([54,31,15],[60,26,14],[56,23,21]);
 return alpine()+bar('Glacier','Wealth overview')+`
 <div class="gmain"><section class="pane balance"><div class="caption">Portfolio value</div><h2>$${amt(net)}<small>.00</small></h2><span class="delta">↗ ${pick('4.62','7.89','18.25')}%</span> <span class="subtle"> ${pick('This week','This month','This year')}</span>${line('#225bd2')}${axis()}</section>
 <section class="pane allocation"><h3>Allocation</h3><div class="donut" style="--s:${parts[0]}%;--t:${100-parts[2]}%"><b>3<small>Classes</small></b></div>${['Equities','Fixed income','Cash'].map((a,i)=>`<div class="row"><i style="background:${['#225bd2','#849dd6','#fdfefe'][i]}"></i>${a}<b>${parts[i]}%</b></div>`).join('')}</section></div>
 <div class="gbase">${['Equities','Fixed income','Cash balance'].map((v,i)=>`<section class="pane"><div class="caption">${v}</div><strong>$${amt(Math.round(net*parts[i]/100))}</strong><div class="micro">${loop(29,k=>`<i style="height:${18+Math.abs(Math.cos(k*.39+i+period))*56+k*.65}%"></i>`)}</div></section>`).join('')}</div>`;
}
function eclipse(){
 const total=pick(8.46,24.75,92.18);
 return bar('Eclipse','Network explorer',['24H','7D','30D'])+`
 <div class="eTitle"><div><div class="caption">Transfer volume · USD</div><h2>$${total.toFixed(2)}M</h2></div><div><div class="caption">Transactions</div><strong>${amt(pick(1245,6781,24589))}</strong></div><div><div class="caption">Active wallets</div><strong>${amt(pick(347,1289,3821))}</strong></div></div>
 <section class="flows"><div class="row"><h3>Asset paths</h3><b class="subtle">ETHEREUM &nbsp; / &nbsp; USD</b></div>
 <div class="rivers"><div>${['Exchange','Treasury','Bridge'].map((s,i)=>`<p>${s}<small>${[58,26,16][i]}%</small></p>`).join('')}</div>
 <svg viewBox="0 0 720 310" preserveAspectRatio="none" aria-hidden="true"><defs><linearGradient id="river"><stop stop-color="#897aff"/><stop offset=".5" stop-color="#c3b2ff"/><stop offset="1" stop-color="#d8ff86"/></linearGradient></defs>
 ${loop(3,i=>loop([52,23,14][i],j=>{let y=51+i*103+(j-[26,11,7][i])*1.36,z=51+(j+i+period)%3*103+j*.87-18;return `<path d="M0 ${y} C165 ${y} 214 ${142+j*1.4} 360 ${132+j*.97} S565 ${z} 720 ${z}" stroke="url(#river)" stroke-width=".98" opacity=".65" fill="none"/>`}))}
 </svg><div>${['Custody','Merchant','Other'].map((s,i)=>`<p>${s}<small>$${(total*([.42,.34,.24][i])).toFixed(2)}M</small></p>`).join('')}</div></div></section>
 <div class="ticker"><span>01 &nbsp; Inbound sources</span><span>02 &nbsp; Network routing</span><span>03 &nbsp; Destinations</span></div>`;
}
function folio(){
 return bar('Folio','RISK OFFICE &nbsp; / &nbsp; MONDAY EDITION')+`
 <div class="fHead"><h2>Risk <em>briefing.</em></h2><span>INTERNAL REVIEW<br>ISSUE &nbsp; 024</span></div><div class="fbody">
 <section><h3>Cases reviewed</h3><div class="figure">${amt(pick(1284,5148,65428))} <small>↗ ${pick('8.4','5.7','11.3')}%</small></div>${line('#164c3c',4)}${axis()}</section>
 <section><h3>Review queue</h3>${['Identity checks','Transfer patterns','Document review','Escalated cases'].map((v,i)=>`<div class="row"><em>0${i+1}</em>${v}<b>${[84,45,23,12][i]*(period+1)}</b></div>`).join('')}</section></div>
 <div class="fFoot"><em>Focus</em> ${pick('Review exceptions in cross-border transfers.','Follow up on outstanding identity checks.','Compare closure times across review teams.')}</div>`;
}
function tempo(){
 const pc=pick(78,84,92),steps=pick(7835,8430,9212);
 return bar('Tempo','ACTIVITY JOURNAL',['Week 1','Week 2','Week 3'])+`
 <h2>Find your rhythm<span>.</span></h2><div class="bento">
 <section class="lime"><h3>Daily steps</h3><strong>${amt(steps)}</strong><p>of 10,000 steps</p><div class="bars">${loop(7,i=>`<div><b style="height:${[72,44,59,86,69,95,61][(i+period)%7]}%"></b><small>${'MTWTFSS'[i]}</small></div>`)}</div></section>
 <section class="lilac"><h3>Goal progress</h3><div class="ring" style="--pc:${pc}%">${pc}%</div></section>
 <section class="pink"><h3>Heart rate</h3><strong>${pick(72,68,74)} <small>bpm</small></strong><svg viewBox="0 0 300 95" aria-hidden="true"><path d="M0 55H44l12-12 12 12h25l13 24 15-68 19 78 14-34h42l12-14 11 14h81" fill="none" stroke="currentColor" stroke-width="5" stroke-linejoin="round"/></svg></section>
 <section class="black"><h3>Active minutes</h3><strong>${pick(312,336,368)} <small>/ 400 min</small></strong></section>
 <section class="white"><h3>Distance</h3><strong>${pick('5.8','6.2','6.9')} <small>km / day</small></strong></section></div>`;
}
function meridian(){
 const to=pick('LHR','CDG','HND'),dest=pick('London','Paris','Tokyo');
 const routes=[[686,192],[731,292],[717,476]];
 return `<svg class="backdrop" viewBox="0 0 1280 800" preserveAspectRatio="xMidYMid slice" aria-hidden="true"><defs><radialGradient id="world" cx=".46" cy=".44"><stop stop-color="#117297"/><stop offset="1" stop-color="#031a33"/></radialGradient><pattern id="dots" width="7" height="7" patternUnits="userSpaceOnUse"><circle r="1.3" cx="2" cy="2" fill="#9ce7ef" opacity=".6"/></pattern></defs>
 <rect width="1280" height="800" fill="url(#world)"/>
 <g fill="none" stroke="#90e2ff" opacity=".18">${loop(12,i=>`<circle cx="330" cy="401" r="${65+i*80}"/><path d="M330 401l${1220*Math.cos(i*.524)} ${1220*Math.sin(i*.524)}"/>`)}</g>
 <path fill="url(#dots)" d="M0 56l120 35 110 77 79 4 138 75-23 62-40 8-28 86-68 35-55 102-40-12-33 59L39 495 0 424ZM290 603l71-47 73 24 68 90-48 98-77 32-57-107ZM395 79l168 18 56 49-95 97-46 5-27-99ZM593 404l66-62 171 27 91 125-103 185-117-27-15-128-94-20ZM647 258l77-161 191 45 99-44 266 91v259l-177-48-14 87-61 23-98-123-111-79-60 27-70-43-38 29Z"/>
 ${routes.map(([x,y],i)=>`<path d="M330 401 Q${(x+330)/2} ${y-184} ${x} ${y}" stroke="${period===i?'#ffde8d':'#7fe6ff'}" stroke-width="${i===period?3:1.5}" stroke-dasharray="${i===period?'none':'6 7'}" fill="none"/><circle cx="${x}" cy="${y}" r="7" fill="${i===period?'#ffde8d':'white'}"/><text x="${x+18}" y="${y+5}" fill="white" font-size="18">${['LHR','CDG','HND'][i]}</text>`).join('')}
 <circle cx="330" cy="401" r="30" fill="#75ecfc" opacity=".26"/><circle cx="330" cy="401" r="9" fill="#fff"/><text x="302" y="461" font-size="22" fill="white">YYZ</text>
 <path transform="translate(${pick(480,551,578)} ${pick(207,225,346)}) rotate(${pick(-40,0,32)})" d="M-28 3L-8 -2 -26 -27 -19 -27 6 -5 27 -4Q40 0 27 4L6 5 -19 27 -26 27 -8 2 -28 8Z" fill="#ffe29f"/>
 </svg>`+bar('Meridian','FLIGHT OPERATIONS',['LHR','CDG','HND'])+`
 <div class="flight"><section class="pane"><div class="caption">Flight &nbsp; MR ${pick(206,824,317)} &nbsp;·&nbsp; On time</div><h2>YYZ <small>→</small> ${to}</h2><p>Toronto &nbsp; / &nbsp; ${dest}</p>
 <div class="track"><i style="width:${pick(42,55,64)}%"></i></div><div class="row">Remaining <b>${pick('4h 08','3h 24','5h 01')}</b></div><div class="row">Altitude <b>${pick('36','37','39')},000 ft</b></div><div class="row">Ground speed <b>${pick(882,848,904)} km/h</b></div></section></div>
 <div class="mFoot"><div><p>Fleet overview</p><strong>24 airborne</strong></div><span>SCHEMATIC &nbsp; / &nbsp; SIMULATION</span></div>`;
}
function relay(){
 return bar('Relay','OBSERVABILITY &nbsp; / &nbsp; PRODUCTION',['1H','24H','7D'])+`
 <div class="rhead"><h2>System status</h2><span>● &nbsp; ${pick('1','2','3')} DEGRADED</span></div>
 <div class="readouts">${['Requests','P95 latency','Error rate'].map((v,i)=>`<section><div class="caption">0${i+1} / ${v}</div><strong>${[[ '1.28M','184ms','0.12%'],['24.7M','213ms','0.16%'],['173M','218ms','0.18%']][period][i]}</strong></section>`).join('')}</div>
 <div class="matrix"><div class="row">Service latency <b>LOW &nbsp; ░▒▓ &nbsp; HIGH</b></div>${['Gateway','Payments','Identity','Ledger','Storage'].map((s,i)=>`<div class="band"><span>${s}</span>${loop(56,k=>`<i style="background:${i<=period&&Math.abs(k-36+i*5)<5?'#ff5621':['#e4e6e4','#bfc6c2','#87918d','#58645f'][Math.floor(Math.abs(Math.sin(k*k+i*4+period))*3.2)]}"></i>`)}<b>${i<=period?'Slow':'OK'}</b></div>`).join('')}</div>`;
}
function renderStudy(x){
 return `<div class="study ${x.id} ${solid?'solid':''}" aria-label="${x.name}"><div class="canvas">${({glacier,eclipse,folio,tempo,meridian,relay})[x.id]()}</div></div>`
}
