import {courses} from '../data/offer2027a.js'
import {publicSupabaseUrl,publicSupabaseKey} from './brujulaPublicConfig.js'
import {confirmedPost} from './brujulaPublished.js'
const env=import.meta.env||{}
const live=env.VITE_BRUJULA_COMMENTS_LIVE==='true'
const url=(env.VITE_BRUJULA_SUPABASE_URL||(live?publicSupabaseUrl:'')).replace(/\/$/,'')
const key=env.VITE_BRUJULA_SUPABASE_PUBLISHABLE_KEY||(live?publicSupabaseKey:'')
export const readingsEnabled=/^https:\/\/[a-z0-9]+\.supabase\.co$/i.test(url)&&key.startsWith('sb_publishable_')
export const readingPageSize=20
const knownCourses=new Set(courses.map(c=>c.id))
const select='id,course_id,display_name,title,author,body,created_at'
export const readingDisclaimer='Estas lecturas son recomendaciones de estudiantes y no reemplazan las lecturas que los profesores dejen en sus clases.'
export function createReadingsClient(base,key,request=fetch){
 const endpoint=base+'/rest/v1/brujula_readings_2027a'
 const headers={apikey:key,'Content-Type':'application/json'}
 const valid=id=>{if(!knownCourses.has(id))throw Error('Materia inválida.')}
 async function read(courseId,page=0,signal){
  valid(courseId)
  if(!Number.isSafeInteger(page)||page<0)throw Error('Página inválida.')
  const q=new URLSearchParams({course_id:'eq.'+courseId,select,order:'created_at.desc,id.desc',limit:String(readingPageSize+1),offset:String(page*readingPageSize)})
  const res=await request(endpoint+'?'+q,{headers,signal,cache:'no-store'})
  if(!res.ok)throw Error('No se pudieron consultar las lecturas. Intente actualizar.')
  const rows=await res.json()
  if(!Array.isArray(rows))throw Error('Respuesta inválida.')
  return {rows:rows.slice(0,readingPageSize),more:rows.length>readingPageSize}
 }
 async function publish(courseId,input){
  valid(courseId)
  const trim=value=>typeof value==='string'?value.trim():''
  const payload={course_id:courseId,display_name:trim(input.name),title:trim(input.title),author:trim(input.author),body:trim(input.body),accepted_rules:input.accepted===true}
  if(!payload.accepted_rules||payload.display_name.length<2||payload.display_name.length>60||!payload.title||payload.title.length>240||!payload.author||payload.author.length>180||payload.body.length<10||payload.body.length>1000)throw Error('Revise el autor, título, motivo, nombre y aceptación de reglas.')
  const res=await request(endpoint+'?'+new URLSearchParams({select}),{method:'POST',headers:{...headers,Prefer:'return=representation'},body:JSON.stringify(payload)})
  if(!res.ok)throw Error('No se pudo publicar. Intente más tarde.')
  return confirmedPost(await res.json().catch(()=>null),{course_id:courseId,title:payload.title,author:payload.author})
 }
 async function stats(signal){
  let result={}
  for(let page=0;page<10;page++){
   const q=new URLSearchParams({select:'id,course_id',order:'id.asc',limit:'500',offset:String(page*500)})
   const res=await request(endpoint+'?'+q,{headers,signal,cache:'no-store'})
   if(!res.ok)throw Error('No se pudieron consultar los recuentos de lecturas.')
   const rows=await res.json()
   if(!Array.isArray(rows)||rows.length>500)throw Error('Recuento de lecturas inválido.')
   for(const row of rows)result=addReadingToStats(result,row)
   if(rows.length<500)return result
  }
  throw Error('Recuento de lecturas demasiado amplio.')
 }
 return {read,publish,stats}
}
export const readingsClient=createReadingsClient(url,key)

/* Count actual published recommendations by curricular title + code.
   Keep UUIDs so immediate publication and reconciliation cannot double count. */
export function addReadingToStats(stats,row){
 if(!stats||!row||!knownCourses.has(row.course_id)||typeof row.id!=='string'||!/^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i.test(row.id))return stats
 const previous=stats[row.course_id]||[]
 if(previous.includes(row.id))return stats
 return {...stats,[row.course_id]:[...previous,row.id]}
}
export function readingCount(stats,courseId){
 return stats==null?null:(stats[courseId]?.length||0)
}
export async function readReadingStats(signal){
 if(!readingsEnabled)throw Error('Lecturas todavía no disponibles.')
 return readingsClient.stats(signal)
}
