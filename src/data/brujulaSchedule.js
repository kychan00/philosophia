import {sections} from './offer2027a.js'
export const storageKey='brujula-academica:2027a:schedule:v1'
const byNrc=new Map(sections.map(s=>[s.nrc,s]))
export const weekdays=[['L','Lunes'],['M','Martes'],['I','Miércoles'],['J','Jueves'],['V','Viernes'],['S','Sábado']]
export const minutes=t=>Number(t.slice(0,2))*60+Number(t.slice(2))
export const formatTime=t=>t.replace(/(\d{2})(\d{2})/g,'$1:$2').replace('-','–')
export function sanitizeSchedule(value){
  if(!Array.isArray(value))return []
  const codes=new Set()
  return value.filter(nrc=>{const s=byNrc.get(nrc);if(!s||codes.has(s.code))return false;codes.add(s.code);return true})
}
export const selectedSections=ids=>sanitizeSchedule(ids).map(nrc=>byNrc.get(nrc))
export function addSection(ids,nrc){
  const s=byNrc.get(nrc)
  if(!s)return sanitizeSchedule(ids)
  return [...sanitizeSchedule(ids).filter(id=>byNrc.get(id).code!==s.code),nrc]
}
export function conflict(a,b){
  if(!weekdays.some(([d])=>a.days.includes(d)&&b.days.includes(d)))return false
  const [as,ae]=a.time.split('-').map(minutes),[bs,be]=b.time.split('-').map(minutes)
  return as<be&&bs<ae
}
export function scheduleSummary(ids){
  const groups=selectedSections(ids),pairs=[]
  for(let i=0;i<groups.length;i++)for(let j=i+1;j<groups.length;j++)if(conflict(groups[i],groups[j]))pairs.push([groups[i].nrc,groups[j].nrc])
  return {groups,pairs,credits:groups.reduce((sum,s)=>sum+(s.credits??0),0),unknown:groups.filter(s=>s.credits===null).length}
}
export function loadSchedule(storage){try{return sanitizeSchedule(JSON.parse(storage.getItem(storageKey)||'[]'))}catch{return []}}
export function saveSchedule(storage,ids){try{storage.setItem(storageKey,JSON.stringify(sanitizeSchedule(ids)));return true}catch{return false}}

// Stable Carbon-inspired paired surface/ink colors, independent of selection order.
export const schedulePalette=[
 ['#002d9c','#d0e2ff'],['#004144','#9ef0f0'],['#491d8b','#e8daff'],['#740937','#ffd6e8'],
 ['#044317','#a7f0ba'],['#5d3b00','#fddc69'],['#003a6d','#bae6ff'],['#6f1a00','#ffd7d9'],
]
export function scheduleColor(code){
 let hash=0
 for(const char of String(code))hash=(Math.imul(hash,31)+char.charCodeAt(0))>>>0
 return schedulePalette[hash%schedulePalette.length]
}
export function scheduleWeek(groups){
 return weekdays.filter(([day])=>day!=='S'||groups.some(s=>s.days.includes(day))).map(([day,name])=>({
  day,name,groups:groups.filter(s=>s.days.includes(day)).sort((a,b)=>a.time.localeCompare(b.time)||a.nrc.localeCompare(b.nrc))
 }))
}
