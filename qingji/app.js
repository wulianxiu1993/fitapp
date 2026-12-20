'use strict'
const $=s=>document.querySelector(s)
const icons={
 log:'M13 5H5a2 2 0 0 0-2 2v12a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-8 M10 14l1-4 9-9 3 3-9 9-4 1z',
 trend:'M3 3v17h18 M6 14l5-6 4 4 6-8',
 more:'M5 3h14a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2 M7 8h10M7 12h10M7 16h6',
 left:'M15 6l-6 6 6 6',right:'M9 6l6 6-6 6',down:'M6 9l6 6 6-6',
 lock:'M6 10h12a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2v-8a2 2 0 0 1 2-2M7 10V7a5 5 0 0 1 10 0v3M12 15v2',
 sun:'M17 12a5 5 0 1 1-10 0 5 5 0 1 1 10 0M12 1v2m0 18v2M1 12h2m18 0h2M4 4l2 2m12 12 2 2M4 20l2-2M18 6l2-2',
 sunset:'M2 18h20M5 22h14M6 15a6 6 0 1 1 12 0M12 2v3M2 7l2 2M20 9l2-2',
 moon:'M20 15A9 9 0 0 1 9 4a9 9 0 1 0 11 11ZM17 2v6M14 5h6',
 cal:'M7 2v5m10-5v5M3 10h18M5 4h14q2 0 2 2v13q0 2-2 2H5q-2 0-2-2V6q0-2 2-2z',
 check:'M4 13l5 5L20 6',close:'M6 6l12 12M6 18L18 6',
 info:'M22 12a10 10 0 1 0-20 0 10 10 0 0 0 20 0M12 11v6m0-10v.4',
 copy:'M9 8h10q2 0 2 2v10q0 2-2 2H9q-2 0-2-2V10q0-2 2-2M3 16V4q0-2 2-2h10',
 trash:'M3 6h18M9 6V3h6v3M5 6l1 15h12l1-15M10 10v7M14 10v7',
 download:'M12 2v13m-5-5 5 5 5-5M3 16v4h18v-4',
 upload:'M12 15V2m-5 5 5-5 5 5M3 16v4h18v-4',
 phone:'M7 2h10a2 2 0 0 1 2 2v16a2 2 0 0 1-2 2H7q-2 0-2-2V4q0-2 2-2M11 18h2',
 book:'M12 6q-5-4-10-2v15q5-2 10 2 5-4 10-2V4q-5-2-10 2v15',
 heart:'M12 21 3.5 12A5.6 5.6 0 0 1 12 5a5.6 5.6 0 0 1 8.5 7z',
 share:'M12 15V2m-5 5 5-5 5 5M6 10H3v11h18V10h-3'
}
function ico(k,size=20){return '<svg aria-hidden="true" width="'+size+'" height="'+size+'" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.85" stroke-linecap="round" stroke-linejoin="round"><path d="'+icons[k]+'"/></svg>'}
function sea(p){
 const pal=[
 ['#afe0ec','#fff2cb','#ffca6d','#83bec7','#539bab','#2a7b90','#194f63','#e9fbfc'],
 ['#f6c4a7','#fff0c9','#fff9cc','#c6afae','#9e99ab','#636f8e','#344964','#ffecd5'],
 ['#223966','#8588b1','#fff8d6','#716f9d','#505f8d','#304975','#142f57','#bebde3']
 ][p]
 const [sky,glow,sun,hill,water,rock,dark,foam]=pal
 const stars=Array.from({length:27},(_,i)=>'<circle cx="'+(415+((17+i*83)%560))+'" cy="'+(10+(i*37)%93)+'" r="'+(i%3?1:1.6)+'" />').join('')
 const waves=Array.from({length:35},(_,i)=>'<path d="M'+(260+(i*113)%702)+' '+(137+(i*31)%53)+' h'+(5+(i*19)%38)+'"/>').join('')
 return `<svg viewBox="0 0 1000 190" class="art" aria-hidden="true" preserveAspectRatio="none">
 <defs>
 <linearGradient id="sky" x2="0" y2="1"><stop stop-color="${sky}"/><stop offset=".73" stop-color="${glow}"/></linearGradient>
 <linearGradient id="sea" x2="0" y2="1"><stop stop-color="${water}"/><stop offset="1" stop-color="${rock}"/></linearGradient>
 <linearGradient id="mist"><stop stop-color="${p===2?'#233c66':p===1?'#ffe6d0':'#d8f0f3'}"/><stop offset=".21" stop-color="${p===2?'#233c66':p===1?'#ffe6d0':'#d8f0f3'}"/><stop offset=".72" stop-color="${sky}" stop-opacity="0"/></linearGradient>
 </defs>
 <rect fill="url(#sky)" width="1000" height="190"/>
 ${p===2?`<g fill="#fff" opacity=".8">${stars}</g><path fill="${sun}" d="M727 29a23 23 0 1 0 20 36 22 22 0 0 1-20-36"/>`:`
 <circle cx="725" cy="${p===1?104:68}" r="38" fill="${glow}" opacity=".28"/>
 <circle cx="725" cy="${p===1?104:68}" r="29" fill="${sun}"/>
 <g fill="#fff" opacity=".62"><path d="M396 65q23-7 36-6c11-8 23-10 36-8q21-25 47-2q25-6 42 7l32 4-14 4zM761 73l28-6q29-18 51 1l28 6zM903 47q19-4 33-3 15-15 39-6 22-6 38 8z"/></g>
 <g fill="none" stroke="${dark}" stroke-width="2.3" stroke-linecap="round"><path d="M582 53q9-1 14 6 3-9 13-11M620 33q6 0 10 5 3-7 10-8M636 70q4 0 7 4 3-5 9-6"/></g>`}
 <path fill="${hill}" opacity=".5" d="M0 62 320 98Q390 48 462 86T546 100Q594 109 621 116L705 138H0ZM754 132q58-11 102-47t84-11l60-14v75z"/>
 <path fill="${hill}" d="M0 110 199 65Q267 27 385 96T618 135H0ZM807 135l98-33 42-2 53-17v53z"/>
 <path fill="url(#sea)" d="M0 131h1000v59H0z"/>
 <path fill="none" stroke="${foam}" stroke-width="1.6" opacity=".5" d="M0 132h988"/>
 <g fill="none" stroke="${foam}" opacity=".5" stroke-linecap="round" stroke-width="1.5">${waves}</g>
 <path stroke="${sun}" fill="none" opacity=".8" stroke-width="2.3" stroke-linecap="round" d="M692 135h61m-54 5h46m-27 6h35m-57 1h14m10 7h20m-28 8h12m12 4h7m-31 8h23"/>
 <g fill="#fff8e4"><path d="M620 149l22-2-3 5h-15zM633 145l1-20 9 19zM630 145l1-14-10 14z"/></g>
 <path fill="${rock}" d="M765 174l27-14 14 1 18-17 27-4 26-19 44 3 22 18 38-25 19-2v75z"/>
 <g transform="translate(875 35)">
 <path d="M-18 106l9-73H9l10 73z" fill="#fff3d8"/><path d="M3 33h6l10 73H6z" fill="#d6c7b9"/>
 <path d="M-12 56h24l2 16h-28zM-16 31h32v7h-32zM-14 16Q0-6 14 16z" fill="#dc6644"/>
 <path d="M-10 17h20v13h-20z" fill="#ffdb7c" stroke="${dark}" stroke-width="2"/>
 <path d="M-3 80h6v9h-6zM-2 43h4v6h-4z" fill="${dark}"/>
 <path d="M0 2v5M0 17v11M-16 32h32m-15-7h14m-30 0h14m-13 0v7m26-7v7" fill="none" stroke="${dark}" stroke-width="2.2"/>
 <path fill="#fff3d8" d="M14 83h33v22H14z"/><path fill="#d56345" d="M9 84l10-12h24l9 12z"/>
 <path fill="${dark}" d="M23 91h8v14h-8zM36 91h6v7h-6z"/></g>
 <path fill="${dark}" d="m748 190 41-13 27-4 19-17 25-5 9-14 22-3 11-4 22 1 14-10 13 2 11-12 22-1 16-14v94z"/>
 <path fill="${rock}" d="M809 190l64-38 32-9-26 17-19 3-15 19zM898 190l51-43 35-18-23 29z"/>
 <rect fill="url(#mist)" width="1000" height="190"/>
 </svg>`
}
// Phrase boundaries allow natural line breaks on small screens.
const scorePhrases=[
 ['完全不痒'],['特意留意','才感觉到'],['轻微，','容易忽略'],
 ['偶尔想挠，','容易忍住'],['明显，','但还能专心'],['想挠，','需要主动克制'],
 ['很难忽略，','容易分心'],['很难忍受，','影响做事或入睡'],
 ['几乎无法专心，','迫切想止痒'],['接近忍耐极限，','注意力全在痒上'],
 ['能想象的','最严重瘙痒']
]
const scale=scorePhrases.map(parts=>parts.join(''))
const periods=['白天','晚间','夜间'], hours=['09:00–18:00','18:00–21:00','21:00–次日 09:00'], pIcons=['sun','sunset','moon']
const questions={
 scratch:['抓挠',['没有','有','不清楚']],rub:['清洗时揉搓',['没有','有','未清洗']],
 skin:['皮肤变化',['无异常','破皮','结痂','渗液','出血','刺痛','发白']],
 wake:['因痒醒来',['没有','有','未入睡']],
 morning:['早间抹药',['已涂','未涂','无需涂']],evening:['晚间抹药',['已涂','未涂','无需涂']],
 stool:['大便情况',['成形','软黏','偏干','稀便','未排便']],after:['便后更痒',['没有','有','不确定']]
}
const key='qingji.records.1'
let rows={},page='log',period=nowSlot().i,date=nowSlot().date,span=7
// Only a confirmed save can move a draft into history, reports and backups.
let draft=null,afterSave=null
function today(d=new Date()){return [d.getFullYear(),d.getMonth()+1,d.getDate()].map(v=>('0'+v).slice(v>1000?-4:-2)).join('-')}
function toDate(s){return new Date(s+'T12:00:00')}
function move(s,n){const d=toDate(s);d.setDate(d.getDate()+n);return today(d)}
function nowSlot(){const h=new Date().getHours();return {date:h<9?move(today(),-1):today(),i:h<9||h>=21?2:h<18?0:1}}
function nice(s){const d=toDate(s);return (d.getMonth()+1)+'月'+d.getDate()+'日'}
function short(s){return +s.slice(5,7)+'/'+ +s.slice(-2)}
function week(s){return '周'+'日一二三四五六'[toDate(s).getDay()]}
function id(s=date,i=period){return s+'_'+i}
function row(s=date,i=period){return rows[id(s,i)]||{}}
function formRow(){return draft?.fields??row()}
function startDraft(){
 if(!draft)draft={slot:id(),base:JSON.stringify(row()),fields:{...row()}}
}
function dirty(){return !!draft&&JSON.stringify(draft.fields)!==draft.base}
function hasInput(){
 return Object.entries(formRow()).some(([field,value])=>field!=='note'||value.trim())
}
function clean(s){return String(s).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;').replaceAll("'","&#39;")}
function num(v){return Number.isInteger(v)&&v>=0&&v<=10}
function valid(data){
 if(!data||Array.isArray(data)||typeof data!=='object')return false
 for(const [k,r] of Object.entries(data)){
  const d=k.slice(0,10)
  if(!/^\d{4}-\d{2}-\d{2}_[0-2]$/.test(k)||today(toDate(d))!==d||!r||typeof r!=='object'||Array.isArray(r))return false
  for(const [f,v] of Object.entries(r)){
   if(f==='score'){if(!num(v)&&v!=='?')return false}
   else if(f==='note'){if(typeof v!=='string'||v.length>300)return false}
   else if(f==='skin'){if(!Array.isArray(v)||!v.every(x=>questions.skin[1].includes(x)))return false}
   else if(!Object.hasOwn(questions,f)||!questions[f][1].includes(v))return false
  }
 }
 return true
}
function warn(msg){$('#error').hidden=!msg;$('#error').textContent=msg}
function read(){
 try{const raw=localStorage.getItem(key),data=raw===null?{}:JSON.parse(raw)
 if(!valid(data))throw Error()
 rows=data;return true
 }catch{return false}
}
let canWrite=read()
function status(){
 const s=$('#status')
 s.innerHTML=ico(!canWrite?'info':'lock',16)+(!canWrite?'存储异常':'仅存本机')
 const bar=$('#savebar')
 if(!bar)return
 const saved=!!rows[id()],editing=!!draft,changed=dirty()
 const state=changed?'未保存':editing&&saved?'修改中':saved?'已记录':'待记录'
 const label=saved?'保存修改':'记录'
 bar.innerHTML=`<div class="saveInfo" aria-live="polite"><b>${short(date)} ${periods[period]}</b><small class="${changed?'unsaved':''}">${state}</small></div>
 ${editing?'<button class="textbtn" data-act="cancelEdit">'+(saved?'取消修改':'取消')+'</button>':''}
 ${saved&&!editing?`<button class="primary" data-act="edit">${ico('log',18)}修改记录</button>`:
 `<button class="primary" data-act="save" ${!changed||!hasInput()?'disabled':''}>${ico('check',19)}${label}</button>`}`
 const remove=$('[data-act="remove"]')
 if(remove)remove.disabled=!saved||editing
}
function persist(next){
 if(canWrite)try{
 localStorage.setItem(key,JSON.stringify(next));rows=next;warn('');return true
 }catch{}
 warn('本机存储不可用，未保存。请保持页面打开，检查可用存储空间后重试。')
 toast('保存失败，请勿关闭页面');return false
}
function change(field,value){
 startDraft()
 const r=draft.fields
 if(value==null||value===''||(Array.isArray(value)&&!value.length))delete r[field]
 else r[field]=value
 status()
}
function discard(){
 draft=null;afterSave=null
 if(canWrite)warn('')
 render()
}
function saveRecord(next=null,force=false){
 if(!draft||draft.slot!==id()||!dirty()||!hasInput())return
 canWrite=read()
 if(canWrite&&!force&&JSON.stringify(row())!==draft.base){
  afterSave=next
  modal('这条记录已经更新','<p>其他页面修改过这个时段。要用当前填写的内容覆盖本机记录吗？</p><div class="actions"><button class="plain" data-act="close">继续编辑</button><button class="primary" data-act="overwrite">确认覆盖</button></div>')
  return
 }
 const saved=!!rows[id()]
 if(!persist({...rows,[id()]:{...draft.fields}}))return
 draft=null;afterSave=null
 toast(periods[period]+(saved?'记录已更新':'记录已保存'))
 render()
 if(next)next()
}
function leaveForm(next){
 if(!dirty()){
  if(draft)discard()
  return next()
 }
 afterSave=next
 modal('还有内容没保存',`<p>${nice(date)}${periods[period]}的改动尚未保存。${hasInput()?'':'要删除整条记录，请先取消修改，再点「清空本时段」。'}</p>
 <div class="leaveActions">${hasInput()?'<button class="primary" data-act="saveLeave">保存并继续</button>':''}
 <button class="plain" data-act="close">继续填写</button><button class="textbtn" data-act="discardLeave">放弃改动</button></div>`)
}
let timer
function toast(msg){
 const t=$('#toast');t.textContent=msg;t.classList.add('on');clearTimeout(timer)
 timer=setTimeout(()=>t.classList.remove('on'),2200)
}
function modal(title,html){
 $('#modalTitle').textContent=title;$('#detail').innerHTML=html
 if(!$('#dialog').open)$('#dialog').showModal()
 $('#dialog').scrollTop=0
}
function close(){ $('#dialog').close() }
function go(dest){page=dest;render();window.scrollTo(0,0)}
function home(){date=nowSlot().date;period=nowSlot().i;go('log')}
function tabLabels(){
 return periods.map((p,i)=>{
 const value=row(date,i).score
 return `<button class="slot" data-slot="${i}" aria-pressed="${i===period}"><span>${ico(pIcons[i],19)}${p}${value!==undefined?'<b>'+value+'</b>':''}</span><small>${hours[i]}</small></button>`
 }).join('')
}
function hero(){
 const cur=nowSlot(),caption=date===today()?'今天':date===move(today(),-1)?'昨天':date.slice(0,4)+'年'
 return `<section class="sky p${period}">${sea(period)}
 <div class="calbox"><div class="datecap">${caption} <i></i> ${week(date)}</div>
 <button class="bare date" data-act="dates" aria-label="选择记录日期，当前 ${date}">${nice(date)}${ico('cal',19)}</button>
 <div class="calrow"><button class="bare square" data-move="-1" aria-label="前一天">${ico('left')}</button>
 <button class="bare curr" data-act="home">${date===cur.date&&period===cur.i?'当前时段':'回到现在'}</button>
 <button class="bare square" data-move="1" aria-label="后一天" ${date>=today()?'disabled':''}>${ico('right')}</button></div></div></section>
 <div class="slots" id="slots">${tabLabels()}</div>`
}
function chips(f){
 const opts=questions[f][1],v=formRow()[f]
 return opts.map((x,j)=>`<button class="chip" data-field="${f}" data-option="${j}" aria-pressed="${Array.isArray(v)?v.includes(x):v===x}">${x}</button>`).join('')
}
function line(f){
 const title=questions[f][0]
 return `<div class="line ${f==='skin'||f==='stool'?'long':''}"><span>${title}${f==='skin'?'<small>可多选</small>':''}</span><div role="group" aria-label="${title}" id="f-${f}" class="choices">${chips(f)}</div></div>`
}
function scores(){
 const v=formRow().score
 return scale.concat(['记不清']).map((txt,j)=>{
 const x=j===11?'?':j
 const parts=scorePhrases[j]||[txt]
 const label=parts.map(part=>`<span>${part}</span>`).join('')
 return `<button class="point" data-score="${x}" aria-pressed="${v===x}" aria-label="${j===11?'记不清':x+'分，'+txt}"><b aria-hidden="true">${x}</b><span class="pointText">${label}</span></button>`
 }).join('')
}
function scoreTip(){
 const v=formRow().score
 return num(v)?`<b>${v} 分</b>${scale[v]}`:v==='?'?'已标记为记不清，不计入均值':'选这个时段最痒一刻的分数'
}
function logPage(){
 const d=nowSlot()
 const night=period===2
 const future=date>d.date||date===d.date&&period>d.i
 const prev=move(today(),-1)
 const recall=period===0&&date===today()&&d.i===0&&row(prev,2).score===undefined
 return `<div id="hero">${hero()}</div>
 ${recall?`<button class="recall" data-when="${prev}" data-period="2">${ico('moon',16)}补记昨夜的痒感与睡眠${ico('right',17)}</button>`:''}
 ${night?`<div class="nightline">${ico('moon',15)}${short(date)} 21:00 至 ${short(move(date,1))} 09:00，按夜间开始日期记录</div>`:''}
 ${future?`<div class="empty card"><h2>这个时段还没开始</h2><p>可以先查看评分标准，或回到当前时段记录。</p><button class="primary" data-act="home">回到当前时段</button><button class="textbtn" data-act="guide">评分标准</button></div>`:`
 <div class="layout">
 <div class="column">
 <section class="card rating">
 <div class="title"><h2>最痒时有几分？</h2><button class="textbtn" data-act="guide">${ico('book',17)}评分标准</button></div>
 <div class="scoreTip" aria-live="polite">${scoreTip()}</div>
 <div class="points" role="group" aria-label="最高痒感">${scores()}</div>
 </section>
 <section class="card lines"><h2>皮肤状态</h2>${line('skin')}${line('scratch')}${line('rub')}${night?line('wake'):''}</section>
 </div>
 <div class="column">
 <section class="card lines"><h2>日常护理</h2>${night?'<p class="muted drug">早间抹药请记在次日「白天」，晚间抹药记在当天「晚间」。</p>':line(period===0?'morning':'evening')+'<p class="muted drug">按医嘱记录，已停药可选「无需涂」。</p>'}
 ${line('stool')}${line('after')}</section>
 <section class="card"><label for="note" class="title"><h2>随手记</h2><span class="muted">可选</span></label>
 <textarea id="note" rows="3" maxlength="300" placeholder="例如，便后更痒，涂药后从 6 分降到 2 分。">${clean(formRow().note||'')}</textarea>
 <div class="actions"><button class="plain" data-act="daily">${ico('copy',18)}当日摘要</button><button class="plain" data-act="remove">清空本时段</button></div></section>
 </div></div>
 <p class="foot">${ico('lock',14)}点击记录后保存在本机，可随时修改</p>
 <div class="savebar" id="savebar" role="group" aria-label="保存本时段"></div>`}`
}
const colors=['#147e8a','#cb6b37','#6257a1']
function daysInView(){return Array.from({length:span},(_,n)=>move(nowSlot().date,1+n-span))}
function calc(days){
 const entries=days.flatMap(d=>periods.map((_,i)=>rows[id(d,i)]).filter(Boolean))
 const stats=periods.map((name,i)=>{
 const xs=days.map(d=>row(d,i).score).filter(num)
 return {name,n:xs.length,avg:xs.length?(xs.reduce((a,b)=>a+b,0)/xs.length).toFixed(1):'—',max:xs.length?Math.max(...xs):'—'}
 })
 const count=days.filter(d=>periods.some((_,i)=>rows[id(d,i)])).length
 function tally(f,val='有'){
 const reported=entries.filter(r=>f==='skin'?r.skin?.length:['有','没有'].includes(r[f]))
 const hits=reported.filter(r=>f==='skin'?r.skin.includes(val):r[f]===val).length
 return reported.length?hits+'/'+reported.length:'未记录'
 }
 return {count,stats,tally}
}
function describe(s,i){
 const r=row(s,i),x=[]
 if(r.score!==undefined)x.push(num(r.score)?r.score+'分':'分数记不清')
 for(const [k,[label]] of Object.entries(questions))if(r[k]!==undefined)x.push(label+' '+(k==='skin'?r[k].join('、'):r[k]))
 if(r.note)x.push('备注 '+r.note)
 return x.length?periods[i]+'　'+x.join('，'):''
}
function daily(s){
 const lines=periods.map((_,i)=>describe(s,i)).filter(Boolean)
 return lines.length?s+'（夜间按开始日期）\n'+lines.join('\n'):''
}
function summary(days){
 const {count,stats,tally}=calc(days)
 return ['晴记 · 复查摘要',days[0]+' 至 '+days.at(-1)+'，有记录 '+count+' 天','各时段最痒一刻，0–10 分。漏填和记不清不计入均值。',...stats.map(a=>a.name+'　'+(a.n?'均值 '+a.avg+'，最高 '+a.max+'，共 '+a.n+' 次':'暂无评分')),'','出现次数 / 该项有效记录次数','抓挠 '+tally('scratch')+'，清洗揉搓 '+tally('rub')+'，痒醒 '+tally('wake'),'破皮 '+tally('skin','破皮')+'，渗液 '+tally('skin','渗液')+'，出血 '+tally('skin','出血'),'',...days.map(daily).filter(Boolean)].join('\n')
}
function chart(days,stats){
 const w=330,h=162,L=23,R=315,y=v=>132-11.8*v,x=i=>L+(R-L)*i/(days.length-1)
 let g=''
 for(const v of [0,2,4,6,8,10])g+=`<text x="1" y="${y(v)+4}">${v}</text><path stroke="#e1e9ed" stroke-dasharray="3 3" d="M${L} ${y(v)}H${R}"/>`
 const ticks=days.length===7?[0,1,2,3,4,5,6]:[0,Math.round(days.length/4),Math.floor(days.length/2),Math.floor(days.length*3/4),days.length-1]
 for(const i of ticks)g+=`<text text-anchor="middle" x="${x(i)}" y="156">${short(days[i])}</text>`
 stats.forEach((a,j)=>{
 let prev=null,line='',pts=''
 days.forEach((d,i)=>{
 const v=row(d,j).score
 if(!num(v)){prev=null;return}
 const px=x(i)+(j-1)*(days.length===7?3:2)
 if(prev)line+=`M${prev[0]} ${prev[1]}L${px} ${y(v)}`
 prev=[px,y(v)]
 pts+=`<circle cx="${px}" cy="${y(v)}" fill="${colors[j]}" stroke="white" stroke-width="1" r="${days.length===7?4:3}"><title>${nice(d)} ${a.name} ${v} 分</title></circle>`
 })
 g+=`<path d="${line}" stroke="${colors[j]}" stroke-width="2" fill="none"/>${pts}`
 })
 return `<svg class="chart" viewBox="0 0 ${w} ${h}" role="img" aria-label="三个时段的最高痒感变化，明细见下方表格" fill="#597080" font-size="10.5">${g}</svg>`
}
function historyPage(){
 const days=daysInView(),{count,stats,tally}=calc(days)
 const current=nowSlot()
 return `<div class="slim"><div class="rowTitle"><h1>记录回顾</h1><div class="segment">${[7,14,30].map(n=>`<button aria-pressed="${span===n}" data-span="${n}">${n} 天</button>`).join('')}</div></div>
 <div class="sectionlist"><section class="card">
 <div class="title"><h2>痒感趋势</h2><button class="textbtn" data-act="report">${ico('copy',16)}复查摘要</button></div>
 <p class="muted">${short(days[0])} – ${short(days.at(-1))}　共记录 ${count} 天</p>
 <div class="stats">${stats.map((s,i)=>`<div><span><i style="background:${colors[i]}"></i>${s.name}</span><b>${s.avg}</b><small>${s.n?'均分 · '+s.n+' 次':'暂无评分'}</small></div>`).join('')}</div>
 ${stats.some(s=>s.n)?chart(days,stats):'<div class="empty"><p>选一次分数，这里就会出现第一个点。</p><button class="primary" data-act="home">记录现在</button></div>'}
 <p class="muted chartfoot">抓挠 ${tally('scratch')}　揉搓 ${tally('rub')}　痒醒 ${tally('wake')}</p>
 <p class="muted">以上为出现次数 / 有效回答次数。分数留空或记不清时不计算均值。</p></section>
 <section class="card"><h2>每日明细</h2><p class="muted">点日期看摘要，点对应时段的分数可修改，点横线可补记。问号表示记不清。</p>
 <div class="hist light"><span>日期</span><span>白天</span><span>晚间</span><span>夜间</span></div>
 ${days.slice().reverse().map(d=>`<div class="hist"><button class="textbtn" data-summary="${d}" style="justify-content:start">${short(d)} ${week(d)}</button>${periods.map((p,i)=>{
 const v=row(d,i).score
 return `<button data-when="${d}" data-period="${i}" aria-label="${nice(d)} ${p} ${v??'未评分'}" ${d===current.date&&i>current.i?'disabled':''} class="${v===undefined?'off':''}">${v??'—'}</button>`
 }).join('')}</div>`).join('')}</section>
 <button class="plain" data-act="dates">${ico('cal',18)}跳转到其他日期</button></div></div>`
}
function menu(act,icon,title,desc=''){
 return `<button class="menurow" data-act="${act}">${ico(icon,21)}<span>${title}${desc?'<small>'+desc+'</small>':''}</span>${ico('right',18)}</button>`
}
let offlineState='正在准备离线启动…'
function settings(){
 const n=new Set(Object.keys(rows).map(k=>k.slice(0,10))).size
 return `<div class="slim"><div class="rowTitle"><h1>更多</h1></div>
 <div class="sectionlist">
 <section class="card"><h2>使用晴记</h2><p class="muted" id="offline-state" role="status">${offlineState}</p>
 ${menu('install','phone','添加到手机主屏幕')}${menu('guide','book','评分标准','每段只记最痒的一刻')}${menu('how','info','时段与提醒','夜间按开始日期归档')}${menu('calendar','cal','手机日历提醒','可选，每天 09:00 和 21:00 提醒记录')}
 </section>
 <section class="card"><h2>我的记录</h2><p class="muted">本机有 ${n} 天记录。清理网站数据、换浏览器或换设备前，请先导出备份。</p>
 ${menu('backup','download','导出备份','保存为 JSON 文件，内含个人记录')}${menu('restore','upload','导入备份','从晴记备份中补回记录')}${menu('privacy','lock','本机存储与隐私')}
 <input type="file" accept=".json,application/json" id="restoreFile" hidden></section>
 <p class="foot">晴记 · 日常状态记录</p></div></div>`
}
function render(){
 $('#nav').innerHTML=[['log','log','填写'],['history','trend','回顾'],['settings','more','更多']].map(([dest,icon,title])=>`<button data-page="${dest}" ${dest===page?'aria-current="page"':''}>${ico(icon)}${title}</button>`).join('')
 $('#main').innerHTML=page==='log'?logPage():page==='history'?historyPage():settings()
 status()
}
function selectScore(value){
 change('score',value)
 const v=formRow().score
 $('.points').querySelectorAll('button').forEach(b=>b.setAttribute('aria-pressed',String(v)===b.dataset.score))
 $('.scoreTip').innerHTML=scoreTip()
}
function showGuide(){
 const canPick=page==='log'&&!!$('.points')
 modal('评分标准',`<p class="muted">每段回想最痒的那一刻。抓挠、痒醒和刺痛分开记。${canPick?'点一行就能填入分数。':''}</p>`+
 scale.map((s,i)=>canPick?`<button class="guide" data-pick="${i}" aria-pressed="${formRow().score===i}"><i>${i}</i>${s}</button>`:`<div class="guide"><i>${i}</i>${s}</div>`).join('')+
 '<p class="muted">例如用药前最痒时 7 分，之后降到 1 分，仍记 7 分。记不清就选「记不清」。</p>')
}
function showText(title,txt){
 if(!txt)return modal(title,'<p>这一天尚未填写记录。</p>')
 modal(title,`<p class="muted">核对内容后，可以复制给医生或粘贴回对话。</p><textarea id="out" rows="9" readonly>${clean(txt)}</textarea><div class="actions"><button class="primary" data-act="copy">${ico('copy',18)}复制文字</button><button class="plain" data-act="saveTxt">${ico('download',18)}存为文本</button></div><p id="copyStatus" role="status" class="muted"></p>`)
}
function download(text,name,mime){
 const blob=URL.createObjectURL(new Blob([text],{type:mime+';charset=utf-8'}))
 const a=document.createElement('a');a.href=blob;a.download=name;document.body.append(a);a.click();a.remove()
 setTimeout(()=>URL.revokeObjectURL(blob),60000)
}
let imported=null
async function restore(file){
 if(!file)return
 try{
 if(file.size>12e6)throw Error()
 const data=JSON.parse(await file.text())
 if(data.format!=='qingji-v1'||!valid(data.rows))throw Error()
 imported=data.rows
 const keys=Object.keys(imported)
 const conflicts=keys.filter(k=>Object.hasOwn(rows,k)).length
 modal('导入备份',`<p>备份含 ${keys.length} 条时段记录，其中 ${conflicts} 条和本机时段重合。将保留本机已有内容，补充缺少的字段。</p><div class="actions"><button class="plain" data-act="close">取消</button><button class="primary" data-act="merge">确认导入</button></div>`)
 }catch{modal('无法导入','<p>请选择由晴记导出的有效 JSON 备份。本机记录没有变化。</p>')}
}
function showDate(){
 modal('选择记录日期',`<input id="day" aria-label="记录日期" type="date" min="1900-01-01" max="${today()}" value="${date}"><div class="actions"><button class="plain" data-act="home">当前时段</button><button class="primary" data-act="selectDate">查看记录</button></div>`)
}
function calendarFile(){
 const stamp=new Date().toISOString().replace(/[-:]/g,'').replace(/\.\d{3}/,'')
 const lines=['BEGIN:VCALENDAR','VERSION:2.0','PRODID:-//Qingji//Check-in//ZH','CALSCALE:GREGORIAN']
 for(const hour of ['09','21']){
 const day=move(today(),new Date().getHours()>=+hour?1:0).replaceAll('-','')
 lines.push('BEGIN:VEVENT','UID:qingji-daily-'+hour+'@'+location.hostname,'DTSTAMP:'+stamp,
 'DTSTART:'+day+'T'+hour+'0000','DURATION:PT5M','RRULE:FREQ=DAILY','SUMMARY:晴记 · 日常记录','TRANSP:TRANSPARENT',
 'BEGIN:VALARM','TRIGGER:PT0S','ACTION:DISPLAY','DESCRIPTION:晴记 · 日常记录','END:VALARM','END:VEVENT')
 }
 lines.push('END:VCALENDAR','')
 download(lines.join('\r\n'),'晴记提醒.ics','text/calendar')
}
async function action(x){
 switch(x){
 case 'close':afterSave=null;return close()
 case 'save':return saveRecord()
 case 'edit':startDraft();status();return toast('修改后请点「保存修改」')
 case 'cancelEdit':discard();return toast('已取消，本时段的记录未变')
 case 'saveLeave':
 case 'overwrite':{
 const next=afterSave;afterSave=null;close()
 return saveRecord(next,x==='overwrite')}
 case 'discardLeave':{
 const next=afterSave;close();discard();return next?.()}
 case 'home':close();return home()
 case 'dates':return showDate()
 case 'selectDate':{
 const input=$('#day')
 if(!input.value||!input.reportValidity())return
 date=input.value
 if(date===nowSlot().date&&period>nowSlot().i)period=nowSlot().i
 close();return go('log')}
 case 'guide':return showGuide()
 case 'calendar':return modal('手机日历提醒','<p>下载后，在支持 ICS 的日历里导入两条每日提醒，时间为 09:00 和 21:00。提醒只写「晴记 · 日常记录」，不包含任何健康数据。</p><p>导入一次即可。请确认日历通知已打开。如需停用，请在日历中删除这两组重复日程。</p><button class="primary" data-act="ics">下载日历文件</button>')
 case 'ics':return calendarFile()
 case 'privacy':return modal('仅存本机','<p>填写的分数、用药和备注保存在这个浏览器里，不会自动发送到聊天、同步到电脑或上传到应用服务器。应用没有独立密码，请保护好设备。</p><p>请固定使用同一浏览器或主屏幕入口。无痕模式、清除网站数据、删除应用或更换设备可能导致记录丢失。建议在「更多」里定期导出备份。</p><p>备份和摘要是明文文件，分享前请确认内容。</p>')
 case 'how':return modal('时段与提醒','<p>按手机本地时间，白天 09:00–18:00，晚间 18:00–21:00，夜间 21:00–次日 09:00。夜间算在开始那天，凌晨打开会选中前一晚。</p><p>早上 9 点可点前一天的「夜间」补记，再回到今天「白天」记录抹药。晚上 9 点可选今天的白天、晚间补记。</p><p>聊天中的提醒独立运行。晴记不发送手机通知，不能自动读取聊天或更新医嘱。</p>')
 case 'install':return modal('添加到主屏幕','<h3>iPhone</h3><p>用 Safari 打开页面，点分享按钮，找到「添加到主屏幕」，再点「添加」。</p><h3>安卓</h3><p>用 Chrome 打开页面，在菜单中选择「添加到主屏幕」或「安装应用」。</p><p>无需登录。建议添加后从主屏幕打开再开始记录。浏览器和主屏幕应用的存储空间可能独立，已有记录可以导出再导入。</p>')
 case 'remove':if(!rows[id()])return toast('这个时段没有记录')
 return modal('清空本时段',`<p>确定删除 ${nice(date)}${periods[period]}的全部记录吗？其他时段不受影响。</p><div class="actions"><button class="plain" data-act="close">取消</button><button class="danger" data-act="confirmRemove">确认删除</button></div>`)
 case 'confirmRemove':{
 const next={...rows};delete next[id()];close()
 if(persist(next))toast('已清空这个时段')
 return render()}
 case 'daily':return showText('当日摘要',daily(date))
 case 'report':{const ds=daysInView();return showText('复查摘要',calc(ds).count?summary(ds):'所选时段尚无记录。')}
 case 'copy':{
 const out=$('#out')
 try{await navigator.clipboard.writeText(out.value);$('#copyStatus').textContent='已复制，请粘贴到需要的地方。'}
 catch{out.focus();out.select();$('#copyStatus').textContent='已选中，请长按文字复制。'}return}
 case 'saveTxt':return download($('#out').value,'晴记-'+today()+'.txt','text/plain')
 case 'backup':return download(JSON.stringify({format:'qingji-v1',rows},null,2),'晴记备份-'+today()+'.json','application/json')
 case 'restore':$('#restoreFile').value='';return $('#restoreFile').click()
 case 'merge':if(imported){
 const next={...rows}
 for(const [k,v] of Object.entries(imported))next[k]={...v,...rows[k]}
 imported=null;close();if(persist(next))toast('已合并备份');render()
 }return
 }
}
const savedTime=()=>{const s=nowSlot();return id(s.date,s.i)}
let lastTime=savedTime()
function updateSlot(){
 const t=savedTime()
 if(t!==lastTime&&!draft&&!$('#dialog').open&&document.activeElement?.id!=='note'){
 if(page==='log'&&id()===lastTime){date=nowSlot().date;period=nowSlot().i;render()}
 lastTime=t
 }
}
document.addEventListener('click',e=>{
 const b=e.target.closest('button')
 if(!b||b.disabled)return
 const a=b.dataset
 if(['home','dates','daily'].includes(a.act))return leaveForm(()=>action(a.act))
 if(a.act)return action(a.act)
 if(a.page)return a.page===page?window.scrollTo(0,0):leaveForm(()=>go(a.page))
 if(a.slot!==undefined)return +a.slot===period?undefined:leaveForm(()=>{period=Number(a.slot);render()})
 if(a.move)return leaveForm(()=>{date=move(date,+a.move);if(date===nowSlot().date&&period>nowSlot().i)period=nowSlot().i;render()})
 if(a.score!==undefined)return selectScore(a.score==='?'?'?':+a.score)
 if(a.pick!==undefined){close();return selectScore(+a.pick)}
 if(a.field){
 const f=a.field,x=questions[f][1][+a.option],v=formRow()[f]
 let result=x===v?null:x
 if(f==='skin'){
 const set=new Set(v||[])
 if(set.has(x))set.delete(x)
 else {if(x==='无异常')set.clear();else set.delete('无异常');set.add(x)}
 result=[...set]
 }
 change(f,result)
 const el=$('#f-'+f)
 el.querySelectorAll('button').forEach((button,i)=>{
 const option=questions[f][1][i]
 button.setAttribute('aria-pressed',Array.isArray(result)?result.includes(option):option===result)
 })
 return
 }
 if(a.span){span=+a.span;return render()}
 if(a.when)return leaveForm(()=>{date=a.when;period=+a.period;go('log')})
 if(a.summary)return showText('当日摘要',daily(a.summary))
})
document.addEventListener('input',e=>{if(e.target.id==='note')change('note',e.target.value)})
document.addEventListener('change',e=>{if(e.target.id==='restoreFile')restore(e.target.files[0])})
$('#close').innerHTML=ico('close')
$('#dialog').addEventListener('click',e=>{if(e.target===$('#dialog')&&e.clientY<$('#dialog').getBoundingClientRect().top)close()})
window.addEventListener('storage',e=>{if((e.key===key||e.key===null)&&read()&&!draft)render()})
window.addEventListener('beforeunload',e=>{if(dirty()){e.preventDefault();e.returnValue=true}})
window.addEventListener('pageshow',updateSlot)
document.addEventListener('visibilitychange',()=>{if(!document.hidden)updateSlot()})
setInterval(updateSlot,60000)
if(!canWrite)warn('无法读取本机存储。请在正常浏览模式下使用，当前更改可能丢失。')
render()
function offlineLabel(value){
 offlineState=value
 if($('#offline-state'))$('#offline-state').textContent=value
}
async function offlineStartup(){
 if (!('serviceWorker' in navigator)||location.protocol==='file:'){
  offlineLabel('当前入口不支持离线启动')
  return
 }
 const sw=navigator.serviceWorker
 const timer=setTimeout(()=>offlineLabel('离线启动尚未就绪，请联网后重新打开'),15000)
 function probe(){
  if(!sw.controller)return
  const channel=new MessageChannel()
  channel.port1.onmessage=e=>{
   if(e.data==='ready'){
    clearTimeout(timer)
    offlineLabel('离线启动已就绪')
   }
   channel.port1.close()
  }
  sw.controller.postMessage('offline-status',[channel.port2])
 }
 sw.addEventListener('controllerchange',probe)
 probe()
 try{
  const registration=await sw.register('./sw.js',{updateViaCache:'none'})
  if(registration.active)probe()
  await sw.ready
  probe()
 }catch{
  if(!sw.controller){
   clearTimeout(timer)
   offlineLabel('离线启动尚未就绪，请联网后重新打开')
  }
 }
}
offlineStartup()
