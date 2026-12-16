import {summarizeOpinions,communityNrcFilter,groupForNrc} from '../data/brujulaFilters.js'
import {sections,normalize} from '../data/offer2027a.js'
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

/* Optional prompts are saved as readable plain text in the existing opinion.
   No schema change: old clients, moderation and public counts still work. */
const yesNo=[['yes','Sí'],['no','No'],['partial','Parcialmente'],['unknown','No puedo valorarlo']]
export const opinionQuestions=[
 {id:'retake',question:'¿Volvería a tomar esta materia con este profesor?',label:'Volvería a cursar',options:[['yes','Sí'],['no','No'],['maybe','Tal vez'],['unknown','No puedo valorarlo']]},
 {id:'readings',question:'¿Qué lecturas le hubieran ayudado a aprovechar mejor el curso?',label:'Lecturas de apoyo',maxLength:240},
 {id:'method',question:'¿Cómo describiría la dinámica de clase?',hint:'Puede seleccionar varias opciones.',label:'Dinámica de clase',multiple:true,options:[['guided','Explicaciones didácticas y actividades guiadas'],['lecture','Cátedra o exposición'],['workshop','Taller o práctica'],['other','Otra modalidad'],['unknown','No puedo valorarlo']]},
 {id:'debates',question:'¿El profesor realiza debates o fomenta la discusión en clase?',label:'Debates y discusión',options:[['often','Con frecuencia'],['sometimes','En ocasiones'],['never','No'],['unknown','No puedo valorarlo']]},
 {id:'respect',question:'¿El profesor mantiene un trato respetuoso con los alumnos?',label:'Trato respetuoso',options:yesNo},
 {id:'attendance',question:'¿El profesor asiste con regularidad y avisa con anticipación cuando no puede asistir?',label:'Asistencia y avisos',options:[['regular','Asiste con regularidad'],['notified','Cuando falta, avisa con anticipación'],['mixed','Algunas ausencias sin aviso previo'],['frequent','Ausencias frecuentes sin aviso previo'],['unknown','No puedo valorarlo']]},
 {id:'syllabus',question:'¿Se abordaron los temas propuestos en el encuadre inicial?',label:'Temario del encuadre',options:[['yes','Sí, en su totalidad'],['partial','Parcialmente'],['no','No'],['unknown','No puedo valorarlo']]},
 {id:'assessment',question:'¿El profesor respetó el método de evaluación acordado al inicio del semestre?',label:'Evaluación acordada',options:yesNo},
]
export function toggleOpinionMethod(current,id,checked){
 const options=opinionQuestions.find(q=>q.id==='method').options
 if(!options.some(([key])=>key===id))throw Error('Respuesta no válida.')
 if(!checked)return current.filter(key=>key!==id)
 if(id==='unknown')return ['unknown']
 return [...new Set([...current.filter(key=>key!=='unknown'),id])]
}

/* Optional preparation path: exact offered NRCs in student-defined order.
   Keep the canonical human-readable suffix in the existing public body so
   old clients and the moderation process can still read the recommendation. */
export const preparationLimit=5
const preparationMarker='\n\nRuta de preparación sugerida (no oficial):\n'
const sectionsByNrc=new Map(sections.map(s=>[s.nrc,s]))
const searchTerms=value=>normalize(value).replace(/[^a-z0-9]+/g,' ').trim().split(/\s+/).filter(Boolean).map(word=>({'1':'i','2':'ii','3':'iii','4':'iv','5':'v'}[word]||word))
export function searchPreparation(query,targetNrc,selected=[]){
 const words=searchTerms(query)
 const target=groupForNrc(targetNrc)
 if(!target||normalize(query).trim().length<2||!words.length||selected.length>=preparationLimit)return []
 const blocked=new Set([target.courseId,...selected.map(nrc=>groupForNrc(nrc)?.courseId)])
 return sections.filter(s=>!blocked.has(groupForNrc(s.nrc)?.courseId)).map(s=>{
  const title=searchTerms(s.name+' '+s.code)
  const all=[...title,...searchTerms(s.teacher+' '+s.nrc)]
  const matches=(word,token)=>/^(i|ii|iii|iv|v)$/.test(word)?token===word:token.startsWith(word)
  if(!words.every(word=>all.some(token=>matches(word,token))))return null
  const rank=words.every(word=>title.some(token=>matches(word,token)))?0:1
  return {s,rank}
 }).filter(Boolean).sort((a,b)=>a.rank-b.rank||a.s.name.localeCompare(b.s.name,'es')||a.s.time.localeCompare(b.s.time)||a.s.nrc.localeCompare(b.s.nrc)).slice(0,8).map(x=>x.s)
}
export function resolvePreparation(nrcs,targetNrc){
 if(!Array.isArray(nrcs)||nrcs.length>preparationLimit)throw Error('Ruta de preparación inválida.')
 if(!nrcs.length)return []
 const target=groupForNrc(targetNrc)
 if(!target)throw Error('Materia de destino inválida.')
 const seen=new Set([target.courseId])
 return nrcs.map(nrc=>{
  const section=sectionsByNrc.get(nrc),group=groupForNrc(nrc)
  if(!section||!group||seen.has(group.courseId))throw Error('La ruta contiene una materia repetida o inválida.')
  seen.add(group.courseId);return section
 })
}
export function movePreparation(nrcs,index,delta){
 if(!Number.isInteger(index)||![-1,1].includes(delta)||index<0||index>=nrcs.length||index+delta<0||index+delta>=nrcs.length)return nrcs
 const next=[...nrcs];[next[index],next[index+delta]]=[next[index+delta],next[index]];return next
}
function preparationText(route){
 return route.length?preparationMarker+route.map((s,index)=>(index+1)+'. '+s.name+' (NRC '+s.nrc+')').join('\n'):''
}
export function parseOpinionPreparation(body,targetNrc){
 const index=body.lastIndexOf(preparationMarker)
 if(index<0)return {text:body,route:[]}
 const suffix=body.slice(index)
 const ids=suffix.slice(preparationMarker.length).split('\n').map(line=>/ \(NRC (\d{4,6})\)$/.exec(line)?.[1])
 try{
  const route=resolvePreparation(ids,targetNrc)
  if(route.length&&preparationText(route)===suffix)return {text:body.slice(0,index),route}
 }catch{/* Preserve legacy or malformed text verbatim. */}
 return {text:body,route:[]}
}

export const opinionBodyLimit=1000
export function composeOpinionBody(reason,answers={},preparation=[],targetNrc){
 if(typeof reason!=='string'||!answers||typeof answers!=='object'||Array.isArray(answers))throw Error('Revise las respuestas.')
 if(Object.keys(answers).some(id=>!opinionQuestions.some(q=>q.id===id)))throw Error('Pregunta no válida.')
 const parts=[]
 for(const q of opinionQuestions){
  const value=answers[q.id]??(q.multiple?[]:'')
  if(q.multiple){
   if(!Array.isArray(value)||value.some(id=>typeof id!=='string'||!q.options.some(([key])=>key===id))||value.includes('unknown')&&value.length>1)throw Error('Respuesta no válida.')
   const selected=q.options.filter(([id])=>value.includes(id)).map(([,label])=>label)
   if(selected.length)parts.push(q.label+': '+selected.join('; '))
   continue
  }
  if(typeof value!=='string')throw Error('Respuesta no válida.')
  if(!value.trim())continue
  if(q.options){
   const option=q.options.find(([id])=>id===value)
   if(!option)throw Error('Respuesta no válida.')
   parts.push(q.label+': '+option[1])
  }else{
   if(value.trim().length>q.maxLength)throw Error('La sugerencia de lecturas es demasiado extensa.')
   parts.push(q.label+': '+value.trim())
  }
 }
 return reason.trim()+(parts.length?'\n\nRespuestas opcionales:\n'+parts.join('\n'):'')+preparationText(resolvePreparation(preparation,targetNrc))
}

export function createCommentPublisher(base,key,request=fetch){
 return async function publish(nrc,{name,body,recommendation,accepted,answers={},preparation=[]}){
  if(!groupForNrc(nrc))throw new Error('NRC inválido.')
  const display_name=name.trim(),reason=body.trim(),message=composeOpinionBody(reason,answers,preparation,nrc)
  if(display_name.length<2||display_name.length>60||reason.length<10||message.length>opinionBodyLimit||!['yes','no','neutral'].includes(recommendation)||!accepted)throw new Error('Revise su nombre, motivo, recomendación y aceptación de reglas. El texto completo no puede superar 1000 caracteres.')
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

/* Reactions are aggregate server state, never a local counter. A random
   browser capability permits undo without creating accounts or exposing voters. */
export const opinionLikeStorageKey='brujula-opinion-likes-browser-v1'
const likeUuid=/^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i
const browserUuid=/^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i
const validUuid=(value,pattern)=>typeof value==='string'&&pattern.test(value)
export function opinionBrowserToken(storage,generate=()=>globalThis.crypto.randomUUID()){
 try{
  const target=storage??globalThis.localStorage
  const existing=target.getItem(opinionLikeStorageKey)
  if(validUuid(existing,browserUuid))return existing.toLowerCase()
  const token=generate()
  if(!validUuid(token,browserUuid))return null
  target.setItem(opinionLikeStorageKey,token.toLowerCase())
  const saved=target.getItem(opinionLikeStorageKey)
  return validUuid(saved,browserUuid)?saved.toLowerCase():null
 }catch{return null}
}

export function createOpinionLikesClient(base,key,request=fetch){
 async function rpc(method,body,ids,signal){
  const response=await request(base+'/rest/v1/rpc/'+method,{method:'POST',headers:{apikey:key,'Content-Type':'application/json'},body:JSON.stringify(body),signal,cache:'no-store'})
  if(!response.ok)throw Error('No se pudieron consultar o guardar los Me gusta. Intente actualizar.')
  const rows=await response.json(),result={}
  if(!Array.isArray(rows))throw Error('Respuesta de reacciones inválida.')
  for(const row of rows){
   if(!row||!ids.includes(row.comment_id)||Object.hasOwn(result,row.comment_id)||!Number.isSafeInteger(row.like_count)||row.like_count<0||typeof row.liked!=='boolean'||row.liked&&row.like_count===0)throw Error('Respuesta de reacciones inválida.')
   result[row.comment_id]={count:row.like_count,liked:row.liked}
  }
  return result
 }
 return {
  async read(ids,browser,signal){
   if(!Array.isArray(ids)||ids.length>100||ids.some(id=>!validUuid(id,likeUuid))||browser!==null&&!validUuid(browser,browserUuid))throw Error('Consulta de reacciones inválida.')
   const unique=[...new Set(ids)]
   if(!unique.length)return {}
   return rpc('brujula_opinion_like_stats_2027a',{p_comment_ids:unique,p_browser:browser},unique,signal)
  },
  async set(id,browser,liked){
   if(!validUuid(id,likeUuid)||!validUuid(browser,browserUuid)||typeof liked!=='boolean')throw Error('Reacción inválida.')
   const result=await rpc('brujula_set_opinion_like_2027a',{p_comment_id:id,p_browser:browser,p_liked:liked},[id])
   if(!Object.hasOwn(result,id)||result[id].liked!==liked)throw Error('No se pudo confirmar el Me gusta. Actualice las opiniones.')
   return result[id]
  }
 }
}
const opinionLikesClient=createOpinionLikesClient(url,key)
export async function readOpinionLikes(ids,browser,signal){
 if(!commentsEnabled)throw Error('Reacciones no disponibles.')
 return opinionLikesClient.read(ids,browser,signal)
}
export async function setOpinionLike(id,browser,liked){
 if(!commentsEnabled)throw Error('Reacciones no disponibles.')
 return opinionLikesClient.set(id,browser,liked)
}
