const headlines={"20": "Додаткові $300 млн податку щорічно: як позначиться нове вуглецеве мито на українських експортерах", "56": "«Кернел» вперше у світі продав низьковуглецеву соняшникову олію з кліматичною премією", "67": "В Ірпінському ліцеї №1 встановили сонячну електростанцію (відео)"};
function initHub(casesData,criteria){
 const $=s=>document.querySelector(s),all=s=>[...document.querySelectorAll(s)]
 const pick=id=>casesData.find(x=>x.id===+id)
 const states={'+':'Дотримано','±':'Частково','–':'Потребує документа'}
 const questions=['Хто незалежно підтвердить заяву?','Яка одиниця виміру та з чим порівнювали результат?','Які етапи й види викидів охоплює розрахунок?','Які показники вже виміряні, а які прогнозуються?','Хто перевіряв дані та де висновок перевірки?','Які істотні наслідки могли залишитися поза матеріалом?','Хто фінансував публікацію і чи є конфлікт інтересів?']
 const press=(list,b)=>list.forEach(x=>x.setAttribute('aria-pressed',String(x===b)))
 function summary(el,id){
 const hints=['Чотири акти ЄС','Оборот і чисельність','Компанія або товар','Норма і строк дії','Національне право','Код і межі обліку','Інтерес покупця']
 el.innerHTML='<h3>'+(id?'Сім критеріїв · матеріал № '+id:'Сім питань до регуляторної новини')+'</h3>'+(id?'':'<p>Методична пам’ятка поза вибіркою. Числової оцінки немає.</p>')+'<div class="strip">'+criteria.map((c,i)=>{
 const m=id?pick(id).c[i]:''
 return '<div><small>'+c.n+'</small>'+c.crit+'<b class="'+({'+':'good','±':'some','–':'missing'}[m]||'')+'">'+(states[m]||hints[i])+'</b></div>'}).join('')+'</div>'
 }
 all('.summary').forEach(el=>summary(el,+el.dataset.case))
 const local=all('#local button')
 local.forEach((b,i)=>b.onclick=()=>{press(local,b);all('#localText>div').forEach((d,j)=>d.hidden=i!==j);summary($('#issue-3 .summary'),[67,64,66][i])})
 $('#why').onclick=e=>{const r=$('#reason');r.hidden=!r.hidden;e.target.setAttribute('aria-expanded',!r.hidden);e.target.textContent=r.hidden?'Чому суми не можна додати?':'Згорнути пояснення'}
 function legal(){
 $('#answer').innerHTML='<p><b>Звітність компанії. </b>'+($('#eu').checked?'Обидва пороги виконано. Перевірте, чи поширюється пряма вимога на цю юридичну особу у відповідному році.':'Перевищення обох порогів не підтверджено. Запит контрагента розгляньте окремо.')+'</p><p><b>CBAM. </b>'+($('#goods').checked?'Товар є в переліку. З імпортером уточніть застосовність правил та дані про викиди під час виробництва.':'Належність товару до переліку не підтверджено. Звірте код із додатком I.')+'</p>'
 }
 $('#eu').onchange=$('#goods').onchange=legal;legal()
 const presets=all('#presets button')
 $('#marks').innerHTML=criteria.map(c=>'<label>'+c.n+' · '+c.crit+'<select>'+Object.entries(states).map(([v,t])=>'<option value="'+v+'">'+t+'</option>').join('')+'</select></label>').join('')
 const selects=all('#marks select')
 function update(){
 const vals=selects.map(s=>s.value),count=v=>vals.filter(m=>m===v).length
 $('#ring').setAttribute('stroke-dasharray',count('+')+' 7')
 $('#score').textContent=count('+')+' / 7'
 $('#result').textContent='Дотримано — '+count('+')+' · Частково — '+count('±')+' · Потребує документа — '+count('–')
 $('#asks').innerHTML=questions.map((q,i)=>vals[i]==='+'?'':'<li>'+q+' <small>'+states[vals[i]]+'</small></li>').join('')||'<li>За вашою оцінкою відкритих питань немає.</li>'
 $('#notice').textContent='';$('#manual').hidden=true
 }
 function load(b){
 press(presets,b);let id=+b.dataset.p
 $('#claim').value=headlines[id]||''
 selects.forEach((s,i)=>s.value=id?pick(id).c[i]:'–')
 update()
 }
 presets.forEach(b=>b.onclick=()=>{load(b);if(b.dataset.p==='0')$('#claim').focus()})
 $('#claim').oninput=$('#marks').onchange=()=>{press(presets,presets[3]);update()}
 load(presets[0])
 all('.cover a[href="#workbench"]').forEach(a=>a.onclick=()=>{
 const id={'issue-2':20,'issue-3':67,'issue-4':0}[a.closest('article').id]
 load(presets.find(b=>+b.dataset.p===id))
 })
 all('[role=tablist]').forEach(group=>group.addEventListener('keydown',e=>{
 const tabs=[...group.querySelectorAll('[role=tab]')],idx=tabs.indexOf(e.target)
 if(idx<0||!['ArrowRight','ArrowLeft','Home','End'].includes(e.key))return
 e.preventDefault()
 const t=tabs[e.key==='Home'?0:e.key==='End'?tabs.length-1:(idx+(e.key==='ArrowRight'?1:-1)+tabs.length)%tabs.length]
 t.focus();t.click()
 }))
 $('#copy').onclick=async()=>{
 const txt=[$('#claim').value||'Редакційний запит',$('#result').textContent,...all('#asks li').map((x,i)=>(i+1)+'. '+x.textContent)].join('\n')
 try{await navigator.clipboard.writeText(txt);$('#notice').textContent='Скопійовано.'}
 catch{let el=$('#manual');el.hidden=false;el.value=txt;el.select();$('#notice').textContent='Виділіть текст і скопіюйте вручну.'}
 }
 try{const saved=JSON.parse(sessionStorage.getItem('esgDraft'));if(saved)for(const k of ['name','url','note','segment'])$('#feedbackForm').elements.namedItem(k).value=saved[k]}catch{}
 function route(){
 const id=location.hash.slice(1),target=document.getElementById(id),a=target?.closest('article')
 if(a||!id){
 all('article').forEach((x,i)=>x.hidden=a?x!==a:i!==0)
 all('.issues a').forEach((x,i)=>{if(!all('article')[i].hidden)x.setAttribute('aria-current','page');else x.removeAttribute('aria-current')})
 document.title=$('article:not([hidden]) h1').textContent+' — ESG-трансформація українського бізнесу'
 dispatchEvent(new Event('resize'))
 }
 if(id.startsWith('issue-')||!id)scrollTo({top:0,behavior:'instant'})
 else target?.scrollIntoView({behavior:'instant'})
 }
 addEventListener('hashchange',route)
 all('.issues a').forEach(a=>a.onclick=e=>{if(location.hash===a.hash){e.preventDefault();route()}})
 if(location.hash&&!location.hash.startsWith('#issue-'))$('.issues a').setAttribute('aria-current','page')
 route()
}