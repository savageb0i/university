// Run from the repository root with Node and an installed Chromium browser.
const fs=require('node:fs'),path=require('node:path')
const source=fs.readFileSync('site/index.html','utf8')
function check(){
  function expect(condition){if(!condition)throw Error('check failed')}
  function add(i,values){
    document.querySelectorAll('nav button')[i].click()
    values.forEach((v,j)=>$('form').elements[j].value=v)
    $('form').requestSubmit()
  }
  demo=true
  rows=empty()
  add(0,['Task','2030-01-01'])
  $('article input').click()
  expect(rows[0][0][2])
  add(1,['Exam','2030-02-01'])
  expect(rows[1].length===1)
  add(2,['Lab','1','10:00','09:00'])
  expect(!rows[2].length)
  add(2,['Lab','1','10:00','11:00'])
  expect(rows[2].length===1)
  add(3,['Art','2','16'])
  expect($('.stats').textContent.includes('16.00'))
  demo=false
  rows=data
  const saved=JSON.stringify(data)
  $('#sample').click()
  expect(average(rows[3])==='18.20'&&JSON.stringify(data)===saved)
  tab=0
  fa=location.hash==='#fa'
  render()
  expect(document.documentElement.scrollWidth<=innerWidth)
  document.title='PASS'
}
const result=source.replace('</html>','<script>('+check.toString()+')()</script></html>')
fs.writeFileSync('site/check.html',result)
