function average(rows){
  const credits=rows.reduce((n,r)=>n+Number(r[1]),0)
  return credits ? (rows.reduce((n,r)=>n+r[1]*r[2],0)/credits).toFixed(2) : '—'
}
function days(date,today){
  return (Date.parse(date)-Date.parse(today))/86400000
}
function localDate(d=new Date()){
  return [d.getFullYear(),String(d.getMonth()+1).padStart(2,'0'),String(d.getDate()).padStart(2,'0')].join('-')
}
if(typeof module!=='undefined') module.exports={average,days,localDate}
