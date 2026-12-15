import {communityNrcFilter,groupForNrc} from '../data/brujulaFilters.js'
import {confirmedPost,addQuestionToStats} from './brujulaPublished.js'
import {publicSupabaseUrl,publicSupabaseKey} from './brujulaPublicConfig.js'
const env=import.meta.env||{}
const live=env.VITE_BRUJULA_COMMENTS_LIVE==='true'
const url=(env.VITE_BRUJULA_SUPABASE_URL||(live?publicSupabaseUrl:'')).replace(/\/$/,'')
const key=env.VITE_BRUJULA_SUPABASE_PUBLISHABLE_KEY||(live?publicSupabaseKey:'')
export const questionsEnabled=/^https:\/\/[a-z0-9]+\.supabase\.co$/i.test(url)&&key.startsWith('sb_publishable_')
export const qaPageSize=20
export function createQuestionsClient(base,key,request=fetch){
 const headers={apikey:key,'Content-Type':'application/json'}
 const valid=(nrc,questionId)=>{if(!groupForNrc(nrc)||questionId!==undefined&&!/^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i.test(questionId))throw Error('Grupo o pregunta inválidos.')}
 async function read(nrc,questionId,page,signal){
  valid(nrc,questionId)
  if(!Number.isSafeInteger(page)||page<0)throw Error('Página inválida.')
  const answers=questionId!==undefined
  const q=new URLSearchParams({nrc:answers?'eq.'+nrc:communityNrcFilter(nrc),select:answers?'id,nrc,question_id,display_name,body,created_at':'id,nrc,display_name,body,created_at',order:answers?'created_at.asc,id.asc':'created_at.desc,id.desc',limit:String(qaPageSize+1),offset:String(page*qaPageSize)})
  if(answers)q.set('question_id','eq.'+questionId)
  const res=await request(base+'/rest/v1/brujula_'+(answers?'answers':'questions')+'_2027a?'+q,{headers,signal,cache:'no-store'})
  if(!res.ok)throw Error('No se pudo consultar. Intente actualizar.')
  const rows=await res.json()
  if(!Array.isArray(rows))throw Error('Respuesta no válida.')
  return {rows:rows.slice(0,qaPageSize),more:rows.length>qaPageSize}
 }
 async function write(nrc,questionId,{name,body,accepted}){
  valid(nrc,questionId)
  const display_name=name.trim(),message=body.trim()
  if(!accepted||display_name.length<2||display_name.length>60||message.length<10||message.length>1000)throw Error('Revise el nombre, el texto y la aceptación de reglas.')
  const payload={nrc:questionId===undefined?groupForNrc(nrc).id:nrc,display_name,body:message,accepted_rules:true}
  if(questionId!==undefined)payload.question_id=questionId
  const isAnswer=questionId!==undefined
  const select='?'+new URLSearchParams({select:isAnswer?'id,nrc,question_id,display_name,body,created_at':'id,nrc,display_name,body,created_at'})
  const res=await request(base+'/rest/v1/brujula_'+(isAnswer?'answers':'questions')+'_2027a'+select,{method:'POST',headers:{...headers,Prefer:'return=representation'},body:JSON.stringify(payload)})
  if(!res.ok)throw Error('No se pudo enviar. La pregunta puede haber dejado de estar disponible o se alcanzó un límite temporal.')
  return confirmedPost(await res.json().catch(()=>null),isAnswer?{nrc:payload.nrc,question_id:questionId}:{nrc:payload.nrc})
 }
 async function question(nrc,id,signal){
  valid(nrc,id)
  const q=new URLSearchParams({nrc:communityNrcFilter(nrc),id:'eq.'+id,select:'id,nrc,display_name,body,created_at',limit:'1'})
  const res=await request(base+'/rest/v1/brujula_questions_2027a?'+q,{headers,signal,cache:'no-store'})
  if(!res.ok)throw Error('No se pudo consultar la pregunta.')
  const rows=await res.json()
  if(!Array.isArray(rows))throw Error('Respuesta no válida.')
  return rows[0]||null
 }
 return {question,questions:(nrc,page,signal)=>read(nrc,undefined,page,signal),answers:(nrc,id,page,signal)=>read(nrc,id,page,signal),ask:(nrc,input)=>write(nrc,undefined,input),answer:(nrc,id,input)=>write(nrc,id,input)}
}
export const qaClient=createQuestionsClient(url,key)

/* Read only approved question identities through the existing public RLS.
   Batch across communities, never issue one request per card. */
export function createQuestionStatsClient(base,key,request=fetch){
 return async function questionStats(signal){
  let result={}
  for(let page=0;page<10;page++){
   const params=new URLSearchParams({select:'id,nrc',order:'id.asc',limit:'500',offset:String(page*500)})
   const response=await request(base+'/rest/v1/brujula_questions_2027a?'+params,{headers:{apikey:key},signal,cache:'no-store'})
   if(!response.ok)throw Error('No se pudieron consultar los recuentos de preguntas.')
   const rows=await response.json()
   if(!Array.isArray(rows)||rows.length>500)throw Error('Recuento de preguntas inválido.')
   for(const row of rows)result=addQuestionToStats(result,row,groupForNrc)
   if(rows.length<500)return result
  }
  throw Error('Recuento de preguntas demasiado amplio.')
 }
}
const statsClient=createQuestionStatsClient(url,key)
export async function readQuestionStats(signal){
 if(!questionsEnabled)throw Error('Preguntas todavía no disponibles.')
 return statsClient(signal)
}
