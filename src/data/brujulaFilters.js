import {areas,sections,normalize,courses} from './offer2027a.js'
import {conflict,minutes,selectedSections} from './brujulaSchedule.js'

export const emptyFilters={area:'all',day:'all',period:'all',teacher:'all',credits:'all',start:'',end:'',schedule:'all',opinions:'all',sort:'name'}
export const normalizeTeacher=value=>normalize(value).trim().replace(/\s+/g,' ')
export const teacherOptions=[...new Map(sections.map(s=>[normalizeTeacher(s.teacher),s.teacher])).values()].sort((a,b)=>a.localeCompare(b,'es'))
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
// A conversation is a curricular title + teacher; NRC is the timetable identity.
export const offeredGroups=courses.flatMap(c=>{
 const byTeacher=new Map()
 for(const s of c.sections){
  const key=normalizeTeacher(s.teacher)
  if(!byTeacher.has(key))byTeacher.set(key,[])
  byTeacher.get(key).push(s)
 }
 return [...byTeacher.values()].map(list=>{
  const sorted=[...list].sort((a,b)=>Number(a.nrc)-Number(b.nrc))
  return {...c,id:sorted[0].nrc,courseId:c.id,sections:sorted}
 })
})
const byNrc=new Map(offeredGroups.flatMap(c=>c.sections.map(s=>[s.nrc,c])))
export const groupForNrc=nrc=>byNrc.get(nrc)
export const groupNrcs=nrc=>groupForNrc(nrc)?.sections.map(s=>s.nrc)||[]
export function communityNrcFilter(nrc){
 const list=groupNrcs(nrc)
 if(!list.length)throw Error('Grupo inválido.')
 return list.length===1?'eq.'+list[0]:'in.('+list.join(',')+')'
}
export const isQuestionId=id=>typeof id==='string'&&/^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i.test(id)
// Compact UUID encoding is reversible, not a secret or authorization token.
const compactAlphabet='ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789-_'
export function compactQuestionId(id){
 if(!isQuestionId(id))throw Error('Pregunta inválida.')
 const bytes=id.replaceAll('-','').match(/../g).map(x=>parseInt(x,16))
 let bits=0,value=0,out=''
 for(const byte of bytes){value=(value<<8)|byte;bits+=8;while(bits>=6){bits-=6;out+=compactAlphabet[(value>>bits)&63]}}
 if(bits)out+=compactAlphabet[(value<<(6-bits))&63]
 return out
}
export function expandQuestionId(token){
 if(typeof token!=='string'||!/^[A-Za-z0-9_-]{22}$/.test(token))return null
 let bits=0,value=0,hex=''
 for(const ch of token){value=(value<<6)|compactAlphabet.indexOf(ch);bits+=6;if(bits>=8){bits-=8;hex+=((value>>bits)&255).toString(16).padStart(2,'0')}}
 if(hex.length!==32)return null
 const id=hex.replace(/^(........)(....)(....)(....)(............)$/,'$1-$2-$3-$4-$5')
 return compactQuestionId(id)===token?id:null
}
export function parseQuestionLink(search){
 const params=new URLSearchParams(search)
 let id=params.get('pregunta'),nrc=params.get('grupo')
 if(params.has('q')){
  const match=/^(\d{4,6})\.([A-Za-z0-9_-]{22})$/.exec(params.get('q'))
  if(!match)return null
  nrc=match[1];id=expandQuestionId(match[2])
 }
 const group=groupForNrc(nrc)
 return isQuestionId(id)&&group?{id,nrc:group.id}:null
}
export function questionLink(base,nrc,id){
 const group=groupForNrc(nrc)
 if(!group||!isQuestionId(id))throw Error('Pregunta inválida.')
 const url=new URL(base)
 url.search='';url.hash=''
 url.searchParams.set('grupo',group.id);url.searchParams.set('pregunta',id)
 return url.href
}
export function shortQuestionLink(base,nrc,id){
 const group=groupForNrc(nrc)
 if(!group||!isQuestionId(id))throw Error('Pregunta inválida.')
 const url=new URL(base);url.search='';url.hash=''
 url.searchParams.set('q',group.id+'.'+compactQuestionId(id))
 return url.href
}
export function questionShareText(name,teacher,body){
 const text=String(body).trim().replace(/\s+/g,' ')
 const excerpt=Array.from(text).length>240?Array.from(text).slice(0,237).join('')+'…':text
 return '💬 '+excerpt+'\n'+name+' · '+teacher+'\nResponde en Horarios FILOSOFIA 2027-A:'
}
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
  if(f.teacher!=='all'&&normalizeTeacher(s.teacher)!==normalizeTeacher(f.teacher))return false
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
 const group=groupForNrc(row.nrc)
 if(!group)continue
 const s=out[group.id]??={total:0,yes:0,no:0,neutral:0};s.total++;s[row.recommendation]++}
 return out
}
