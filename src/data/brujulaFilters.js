import {areas,sections,normalize,courses} from './offer2027a.js'
import {conflict,minutes,selectedSections} from './brujulaSchedule.js'

export const emptyFilters={area:'all',day:'all',period:'all',teacher:'all',credits:'all',start:'',end:'',schedule:'all',opinions:'all',sort:'name'}
export const teacherOptions=[...new Set(sections.map(s=>s.teacher))].sort((a,b)=>a.localeCompare(b,'es'))
export const creditOptions=[...new Set(sections.map(s=>s.credits).filter(n=>n!==null))].sort((a,b)=>a-b)
export const dayOptions=[['all','Todos los días'],['LI','Lunes y miércoles'],['MJ','Martes y jueves'],['V','Viernes'],['L','Lunes'],['M','Martes'],['I','Miércoles'],['J','Jueves'],['S','Sábado']]
export const periodOptions=[['all','Cualquier turno'],['morning','Mañana · antes de 12:00'],['afternoon','Tarde · 12:00 a 18:59'],['night','Desde 19:00']]
export const scheduleOptions=[['all','Todas'],['selected','En mi horario'],['unselected','Fuera de mi horario'],['compatible','Sin empalmes con mi horario']]
export const opinionOptions=[['all','Todas'],['with','Con opiniones publicadas'],['without','Sin opiniones publicadas'],['recommended','Más recomendaciones positivas que negativas']]
export const sortOptions=[['name','Nombre A–Z'],['early','Horario más temprano'],['late','Horario más tarde'],['credits','Más créditos'],['opinions','Más opiniones publicadas']]
export function activeFilters(f){return Object.keys(emptyFilters).filter(k=>f[k]!==emptyFilters[k])}
const labelFor=(list,value)=>list.find(([id])=>id===value)?.[1]||value
export function filterLabel(key,value){switch(key){
 case 'area':return areas[value]||value
 case 'day':return labelFor(dayOptions,value)
 case 'period':return labelFor(periodOptions,value)
 case 'teacher':return value
 case 'credits':return value==='unknown'?'Créditos por confirmar':value+' créditos'
 case 'start':return 'Desde '+value
 case 'end':return 'Hasta '+value
 case 'schedule':return labelFor(scheduleOptions,value)
 case 'opinions':return labelFor(opinionOptions,value)
 case 'sort':return labelFor(sortOptions,value)
 default:return value
}}
export const offeredGroups=courses.flatMap(c=>c.sections.map(s=>({...c,id:s.nrc,courseId:c.id,sections:[s]})))
export function filterCourses(query,f,ids=[],stats=null){
 const chosen=selectedSections(ids)
 const words=normalize(query.trim()).split(/\s+/).filter(Boolean)
 const start=f.start?minutes(f.start.replace(':','')):null
 const end=f.end?minutes(f.end.replace(':','')):null
 const result=offeredGroups.filter(c=>{
  if(f.area!=='all'&&c.area!==f.area)return false
  if(f.credits!=='all'&&(f.credits==='unknown'?c.credits!==null:String(c.credits)!==f.credits))return false
  const count=stats?.[c.id]||{total:0,yes:0,no:0}
  if(stats&&f.opinions==='with'&&!count.total)return false
  if(stats&&f.opinions==='without'&&count.total)return false
  if(stats&&f.opinions==='recommended'&&count.yes<=count.no)return false
  return true
 }).map(c=>({...c,sections:c.sections.filter(s=>{
  const searchable=normalize([c.name,c.code,s.nrc,s.teacher,c.credits,areas[c.area],s.time,s.time.replace(/(\d{2})(\d{2})/g,'$1:$2')].join(' '))
  if(!words.every(word=>searchable.includes(word)))return false
  const [a,b]=s.time.split('-').map(minutes)
  if(f.day!=='all'&&![...f.day].every(d=>s.days.includes(d)))return false
  if(f.period==='morning'&&a>=720||f.period==='afternoon'&&(a<720||a>=1140)||f.period==='night'&&a<1140)return false
  if(f.teacher!=='all'&&s.teacher!==f.teacher)return false
  if(start!==null&&a<start||end!==null&&b>end)return false
  if(f.schedule==='selected'&&!ids.includes(s.nrc)||f.schedule==='unselected'&&ids.includes(s.nrc))return false
  if(f.schedule==='compatible'&&chosen.some(other=>other.code!==s.code&&conflict(s,other)))return false
  return true
 })})).filter(c=>c.sections.length)
 const first=c=>Math.min(...c.sections.map(s=>minutes(s.time.split('-')[0])))
 const last=c=>Math.max(...c.sections.map(s=>minutes(s.time.split('-')[0])))
 const name=(a,b)=>a.name.localeCompare(b.name,'es')||a.sections[0].teacher.localeCompare(b.sections[0].teacher,'es')||a.id.localeCompare(b.id)
 return result.sort((a,b)=>{
  if(f.sort==='early')return first(a)-first(b)||name(a,b)
  if(f.sort==='late')return last(b)-last(a)||name(a,b)
  if(f.sort==='credits')return (b.credits??-1)-(a.credits??-1)||name(a,b)
  if(f.sort==='opinions'&&stats)return (stats[b.id]?.total||0)-(stats[a.id]?.total||0)||name(a,b)
  return name(a,b)
 })
}
export function summarizeOpinions(rows){
 const out=Object.create(null)
 for(const row of rows){if(typeof row.nrc!=='string'||!['yes','no','neutral'].includes(row.recommendation))continue
 const s=out[row.nrc]??={total:0,yes:0,no:0,neutral:0};s.total++;s[row.recommendation]++}
 return out
}
