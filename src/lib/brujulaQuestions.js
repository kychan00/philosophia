import {communityNrcFilter,groupForNrc} from '../data/brujulaFilters.js'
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
  const select=isAnswer?'':'?'+new URLSearchParams({select:'id,nrc,display_name,body,created_at'})
  const res=await request(base+'/rest/v1/brujula_'+(isAnswer?'answers':'questions')+'_2027a'+select,{method:'POST',headers:{...headers,Prefer:isAnswer?'return=minimal':'return=representation'},body:JSON.stringify(payload)})
  if(!res.ok)throw Error('No se pudo enviar. La pregunta puede haber dejado de estar disponible o se alcanzó un límite temporal.')
  if(isAnswer)return
  const rows=await res.json().catch(()=>null)
  const row=Array.isArray(rows)&&rows.length===1?rows[0]:null
  if(!row||row.nrc!==payload.nrc||!(/^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i.test(row.id)))return null
  return row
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
