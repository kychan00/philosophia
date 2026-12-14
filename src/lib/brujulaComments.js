import {publicSupabaseUrl,publicSupabaseKey} from './brujulaPublicConfig.js'
const live=import.meta.env.VITE_BRUJULA_COMMENTS_LIVE==='true'
const url=(import.meta.env.VITE_BRUJULA_SUPABASE_URL||(live?publicSupabaseUrl:'')).replace(/\/$/,'')
const key=import.meta.env.VITE_BRUJULA_SUPABASE_PUBLISHABLE_KEY||(live?publicSupabaseKey:'')
export const commentsEnabled=/^https:\/\/[a-z0-9]+\.supabase\.co$/i.test(url)&&key.startsWith('sb_publishable_')
const endpoint=url+'/rest/v1/brujula_comments_2027a'
const headers={apikey:key,'Content-Type':'application/json'}
export async function readComments(courseId,signal){
  if(!commentsEnabled)throw new Error('Comentarios aún no habilitados.')
  const q=new URLSearchParams({course_id:'eq."'+courseId.replaceAll('\\','\\\\').replaceAll('"','\\"')+'"',select:'id,course_id,display_name,body,recommendation,created_at',order:'created_at.desc',limit:'100'})
  const response=await fetch(endpoint+'?'+q,{headers,signal,cache:'no-store'})
  if(!response.ok)throw new Error('No se pudieron consultar los comentarios.')
  return response.json()
}
export async function submitComment(courseId,{name,body,recommendation,accepted}){
  if(!commentsEnabled)throw new Error('Comentarios aún no habilitados.')
  const display_name=name.trim(),message=body.trim()
  if(display_name.length<2||display_name.length>60||message.length<10||message.length>1000||!['yes','no','neutral'].includes(recommendation)||!accepted)throw new Error('Revise su nombre, comentario y aceptación de reglas.')
  const response=await fetch(endpoint,{method:'POST',headers:{...headers,Prefer:'return=minimal'},body:JSON.stringify({course_id:courseId,display_name,body:message,recommendation,accepted_rules:true})})
  if(!response.ok)throw new Error('No se pudo enviar. Intente más tarde; puede haberse alcanzado el límite de publicaciones.')
}
