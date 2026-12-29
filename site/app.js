const $=q=>document.querySelector(q)
const empty=()=>[[],[],[],[]]
let data=empty(),fa=false,tab=0,demo=false,temporary=false
try{
  data=JSON.parse(localStorage.getItem('uniflow.v1'))||empty()
  fa=localStorage.getItem('uniflow.fa')==='true'
}catch{temporary=true}
let rows=data
const tr=(a,b)=>fa?b:a
const weekdays=()=>tr(['Saturday','Sunday','Monday','Tuesday','Wednesday','Thursday','Friday'],['شنبه','یکشنبه','دوشنبه','سه‌شنبه','چهارشنبه','پنجشنبه','جمعه'])
function persist(){
  try{
    localStorage.setItem('uniflow.fa',fa)
    if(!demo)localStorage.setItem('uniflow.v1',JSON.stringify(data))
  }catch{temporary=true}
}
function node(tag,text,parent){
  const el=document.createElement(tag)
  el.textContent=text
  parent.append(el)
  return el
}
function render(){
  document.documentElement.lang=fa?'fa':'en'
  document.documentElement.dir=fa?'rtl':'ltr'
  const today=localDate(), names=tr(['Assignments','Exams','Timetable','Grades'],['تکالیف','امتحان‌ها','برنامه هفتگی','نمرات'])
  $('#language').textContent=tr('فارسی','English')
  $('#sample').textContent=demo?tr('Exit demo','خروج از نمونه'):tr('Try demo','نمایش نمونه')
  $('#date').textContent=new Date().toLocaleDateString(fa?'fa-IR-u-ca-gregory':'en-US',{dateStyle:'full'})
  $('h1').textContent=demo?tr('Sample semester','ترم نمونه'):tr('My semester','ترم من')
  const stats=$('.stats')
  stats.replaceChildren()
  const next=rows[1].filter(r=>r[1]>=today).map(r=>days(r[1],today))
  const due=n=>n===0?tr('Today','امروز'):n<0?tr('Overdue','گذشته'):n+tr(n===1?' day':' days',' روز')
  ;[[tr('Open tasks','تکالیف باقی‌مانده'),rows[0].filter(r=>!r[2]).length],[tr('Next exam','امتحان بعدی'),next.length?due(Math.min(...next)):'—'],[tr('GPA / 20','معدل از ۲۰'),average(rows[3])]].forEach(([title,value])=>node('b',value,node('div',title,stats)))
  $('nav').replaceChildren()
  names.forEach((name,i)=>{
    const b=node('button',name,$('nav'))
    b.className=tab===i?'active':''
    b.setAttribute('aria-pressed',String(tab===i))
    b.onclick=()=>{tab=i;render()}
  })
  $('h2').textContent=names[tab]
  const form=$('form')
  form.replaceChildren()
  const fields=[[tab===0?tr('Task','تکلیف'):tr('Course','درس'),'text',{maxLength:90,pattern:'.*\\S.*'}]]
  if(tab<2)fields.push([tr('Date (Gregorian)','تاریخ میلادی'),'date'])
  if(tab===2)fields.push([tr('Weekday','روز'),'select'],[tr('Start','شروع'),'time'],[tr('End','پایان'),'time'])
  if(tab===3)fields.push([tr('Credits','واحد'),'number',{min:0.5,max:100,step:0.5}],[tr('Grade / 20','نمره از ۲۰'),'number',{min:0,max:20,step:0.01}])
  const inputs=fields.map(([title,type,opts])=>{
    const el=node(type==='select'?'select':'input','',node('label',title,form))
    if(type==='select') weekdays().forEach((day,i)=>node('option',day,el).value=i)
    else Object.assign(el,{type,required:true},opts)
    el.oninput=()=>inputs.at(-1).setCustomValidity('')
    return el
  })
  node('button',tr('+ Add','افزودن +'),form)
  form.onsubmit=e=>{
    e.preventDefault()
    const item=inputs.map(el=>el.value.trim())
    if(tab===2&&item[2]>=item[3]){
      inputs[3].setCustomValidity(tr('End must be after start','پایان باید بعد از شروع باشد'))
      return inputs[3].reportValidity()
    }
    rows[tab].push(item)
    persist();render()
    $('input').focus()
  }
  const list=$('#list')
  list.replaceChildren()
  if(!rows[tab].length)node('p',tr('Add your first entry above or try the demo.','اولین مورد را اضافه کنید یا نمونه را ببینید.'),list)
  if(tab!==3)rows[tab].sort((a,b)=>(a[1]+(tab===2?a[2]:'')).localeCompare(b[1]+(tab===2?b[2]:'')))
  rows[tab].forEach((r,i)=>{
    const line=node('article','',list)
    if(tab===0){
      const box=node('input','',line)
      box.type='checkbox';box.checked=!!r[2]
      box.setAttribute('aria-label',tr('Complete ','تکمیل ')+r[0])
      box.onchange=()=>{r[2]=box.checked;persist();render()}
    }
    const title=node('span',r[0],line)
    title.dir='auto'
    node('br','',title)
    node('small',tab<2?r[1]:tab===2?weekdays()[r[1]]:r[1]+tr(' credits',' واحد'),title)
    node('b',tab===0&&r[2]?tr('Done','انجام شد'):tab<2?due(days(r[1],today)):tab===2?r[2]+' – '+r[3]:r[2]+' / 20',line).dir='auto'
    const del=node('button','×',line)
    del.setAttribute('aria-label',tr('Delete ','حذف ')+r[0])
    del.onclick=()=>{if(confirm(tr('Delete ','حذف ')+r[0]+'?')){rows[tab].splice(i,1);persist();render()}}
  })
  $('footer small').textContent=demo?tr('Demo changes disappear on exit.','تغییرات نمونه با خروج پاک می‌شوند.'):temporary?tr('Storage unavailable. Changes may be lost.','ذخیره‌سازی در دسترس نیست.'):tr('Saved in this browser only · Gregorian dates','فقط در همین مرورگر ذخیره می‌شود · تاریخ میلادی')
}
$('#language').onclick=()=>{fa=!fa;persist();render()}
$('#sample').onclick=()=>{
  demo=!demo
  function after(n){const d=new Date();d.setDate(d.getDate()+n);return localDate(d)}
  rows=demo?[[['Sketch the interface',after(0)],['Physics lab report',after(2)],['Read chapter 4',after(4),true]],[['Calculus',after(5)],['Algorithms',after(12)]],[['Physics','0','09:00','10:30'],['Calculus','2','11:00','12:00']],[['Design','3','19'],['Physics','2','17']]]:data
  render()
}
$('#rings').innerHTML=Array.from({length:21},(_,i)=>'<ellipse cx="'+(210+i*4)+'" cy="142" rx="'+(210-i*6)+'" ry="'+(95-i*3)+'"/>').join('')
render()
let last=localDate()
setInterval(()=>{if(last!==localDate()&&!$('form').contains(document.activeElement)){last=localDate();render()}},30000)
