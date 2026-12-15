import {summarizeOpinions,communityNrcFilter,groupForNrc} from '../data/brujulaFilters.js'
import {confirmedPost,activitySnapshot,activityLimit} from './brujulaPublished.js'
import {publicSupabaseUrl,publicSupabaseKey} from './brujulaPublicConfig.js'
const env=import.meta.env||{}
const live=env.VITE_BRUJULA_COMMENTS_LIVE==='true'
const url=(env.VITE_BRUJULA_SUPABASE_URL||(live?publicSupabaseUrl:'')).replace(/\/$/,'')
const key=env.VITE_BRUJULA_SUPABASE_PUBLISHABLE_KEY||(live?publicSupabaseKey:'')
export const commentsEnabled=/^https:\/\/[a-z0-9]+\.supabase\.co$/i.test(url)&&key.startsWith('sb_publishable_')
const endpoint=url+'/rest/v1/brujula_group_comments_2027a'
const headers={apikey:key,'Content-Type':'application/json'}
export async function readComments(nrc,signal){
  if(!commentsEnabled)throw new Error('Comentarios aún no habilitados.')
  if(!groupForNrc(nrc))throw new Error('NRC inválido.')
  const q=new URLSearchParams({nrc:communityNrcFilter(nrc),select:'id,nrc,display_name,body,recommendation,created_at',order:'created_at.desc',limit:'100'})
  const response=await fetch(endpoint+'?'+q,{headers,signal,cache:'no-store'})
  if(!response.ok)throw new Error('No se pudieron consultar los comentarios.')
  return response.json()
}
export function createCommentPublisher(base,key,request=fetch){
 return async function publish(nrc,{name,body,recommendation,accepted}){
  if(!groupForNrc(nrc))throw new Error('NRC inválido.')
  const display_name=name.trim(),message=body.trim()
  if(display_name.length<2||display_name.length>60||message.length<10||message.length>1000||!['yes','no','neutral'].includes(recommendation)||!accepted)throw new Error('Revise su nombre, comentario y aceptación de reglas.')
  const payload={nrc:groupForNrc(nrc).id,display_name,body:message,recommendation,accepted_rules:true}
  const select=new URLSearchParams({select:'id,nrc,display_name,body,recommendation,created_at'})
  const response=await request(base+'/rest/v1/brujula_group_comments_2027a?'+select,{method:'POST',headers:{apikey:key,'Content-Type':'application/json',Prefer:'return=representation'},body:JSON.stringify(payload)})
  if(!response.ok)throw new Error('No se pudo enviar. Intente más tarde; puede haberse alcanzado el límite de publicaciones.')
  return confirmedPost(await response.json().catch(()=>null),{nrc:payload.nrc,recommendation})
 }
}
const publishComment=createCommentPublisher(url,key)
export async function submitComment(nrc,input){
 if(!commentsEnabled)throw new Error('Comentarios aún no habilitados.')
 return publishComment(nrc,input)
}

export async function readOpinionStats(signal){
 if(!commentsEnabled)throw new Error('Comentarios aún no habilitados.')
 // Batch reads, never one request per course. Bounded to avoid unbounded traffic.
 const rows=[]
 for(let page=0;page<10;page++){
  const params=new URLSearchParams({select:'nrc,recommendation',order:'id.asc',limit:'500',offset:String(page*500)})
  const response=await fetch(endpoint+'?'+params,{headers,signal,cache:'no-store'})
  if(!response.ok)throw new Error('No se pudieron obtener recuentos públicos.')
  const batch=await response.json()
  if(!Array.isArray(batch))throw new Error('Respuesta de recuentos inválida.')
  rows.push(...batch)
  if(batch.length<500)return summarizeOpinions(rows)
 }
 // Do not mislabel incomplete counts as exact or show fake zeroes.
 throw new Error('Recuento demasiado amplio; consulte cada materia.')
}

export function createActivityClient(base,key,request=fetch){
 const sources=[
  ['opinion','brujula_group_comments_2027a','id,nrc,recommendation,created_at'],
  ['question','brujula_questions_2027a','id,nrc,created_at'],
  ['answer','brujula_answers_2027a','id,nrc,question_id,created_at'],
 ]
 return async function activity(signal){
  const batches=await Promise.all(sources.map(async([kind,table,select])=>{
   const q=new URLSearchParams({select,order:'created_at.desc,id.desc',limit:String(activityLimit)})
   const response=await request(base+'/rest/v1/'+table+'?'+q,{headers:{apikey:key},signal,cache:'no-store'})
   if(!response.ok)throw Error('No se pudo consultar la actividad.')
   const rows=await response.json()
   if(!Array.isArray(rows))throw Error('Respuesta de actividad inválida.')
   return [kind,rows]
  }))
  return activitySnapshot(Object.fromEntries(batches),groupForNrc)
 }
}
const activityClient=createActivityClient(url,key)
export async function readActivity(signal){
 if(!commentsEnabled)throw Error('Actividad no disponible.')
 return activityClient(signal)
}
