import {useEffect,useState,useRef} from 'react'
import CarbonIcon from './CarbonIcon.jsx'
import {commentsEnabled,readComments,submitComment,opinionQuestions,composeOpinionBody,opinionBodyLimit,toggleOpinionMethod,preparationLimit,searchPreparation,resolvePreparation,movePreparation,parseOpinionPreparation,opinionBrowserToken,readOpinionLikes,setOpinionLike} from '../lib/brujulaComments.js'
import {weekdays,formatTime} from '../data/brujulaSchedule.js'
import {mergePublished} from '../lib/brujulaPublished.js'
const labels={yes:'Sí la recomienda',no:'No la recomienda',neutral:'Sin recomendación'}

function PreparationCard({section}){
 return <div className="ba-prep-info"><strong>{section.name}</strong><small><CarbonIcon name="clock" size={14}/> {weekdays.filter(([day])=>section.days.includes(day)).map(([,name])=>name).join(' y ')} · {formatTime(section.time)}</small><small><CarbonIcon name="user" size={14}/> {section.teacher}</small><small>NRC {section.nrc}</small></div>
}
function PreparationPath({route,course,onChange,disabled=false}){
 return <ol className="ba-prep-path">
  {route.map((section,index)=><li key={section.nrc}><span className="ba-prep-step">{index+1}</span><div className="ba-prep-node"><PreparationCard section={section}/>{onChange&&<div className="ba-prep-controls">
   <button type="button" className="oa-button" aria-label={'Subir '+section.name} disabled={disabled||index===0} onClick={()=>onChange(movePreparation(route.map(s=>s.nrc),index,-1))}>↑</button>
   <button type="button" className="oa-button" aria-label={'Bajar '+section.name} disabled={disabled||index===route.length-1} onClick={()=>onChange(movePreparation(route.map(s=>s.nrc),index,1))}>↓</button>
   <button type="button" className="oa-button" aria-label={'Quitar '+section.name} disabled={disabled} onClick={()=>onChange(route.filter(s=>s.nrc!==section.nrc).map(s=>s.nrc))}><CarbonIcon name="close" size={16}/></button>
  </div>}</div></li>)}
  <li className="ba-prep-destination"><span className="ba-prep-step"><CarbonIcon name="check" size={16}/></span><div className="ba-prep-node"><small>Materia de destino</small><strong>{course.name}</strong></div></li>
 </ol>
}
function PreparationEditor({course,value,onChange,disabled}){
 const [query,setQuery]=useState('')
 const route=resolvePreparation(value,course.id)
 const results=searchPreparation(query,course.id,value)
 return <details className="ba-review-optional ba-preparation-editor">
  <summary><span>Materias que recomienda cursar antes</span><small>Opcional · {route.length} de {preparationLimit} materias</small></summary>
  <div className="ba-prep-content">
   <p className="oa-meta">Sugiera una ruta desde los conocimientos básicos hasta esta materia. Es una recomendación estudiantil, no un requisito oficial del plan de estudios.</p>
   <label>Buscar materia, profesor o NRC<input type="search" value={query} onChange={e=>setQuery(e.target.value)} placeholder="Ej. Filosofía de…" disabled={disabled||value.length>=preparationLimit}/></label>
   {query.trim().length>=2&&<div className="ba-prep-results" aria-label="Materias encontradas">{results.length?results.map(section=><button type="button" key={section.nrc} className="ba-prep-result" disabled={disabled} onClick={()=>{onChange([...value,section.nrc]);setQuery('')}}><PreparationCard section={section}/><CarbonIcon name="add" size={20}/></button>):<p className="oa-meta">{value.length>=preparationLimit?'Se alcanzó el máximo de materias.':'No se encontraron otros grupos para esa búsqueda.'}</p>}</div>}
   {route.length>0&&<><strong>Orden recomendado · de primero a último</strong><PreparationPath route={route} course={course} onChange={onChange} disabled={disabled}/></>}
  </div>
 </details>
}
function OpinionBody({row,course}){
 const {text,route}=parseOpinionPreparation(row.body,row.nrc)
 return <><p>{text}</p>{route.length>0&&<section className="ba-prep-published" aria-label="Ruta de preparación sugerida"><strong>Ruta de preparación sugerida</strong><small>Recomendación estudiantil · No es seriación oficial</small><PreparationPath route={route} course={course}/></section>}</>
}

export default function BrujulaComments({course,summary,onRefreshStats}){
 const [rows,setRows]=useState([]),[error,setError]=useState(''),[loading,setLoading]=useState(commentsEnabled),[refresh,setRefresh]=useState(0)
 const lock=useRef(false),epoch=useRef(0)
 const [browserToken]=useState(()=>commentsEnabled?opinionBrowserToken():null)
 const [likes,setLikes]=useState({}),[likeBusy,setLikeBusy]=useState(''),[likeReadError,setLikeReadError]=useState(false),[likeActionError,setLikeActionError]=useState(''),[likeRefresh,setLikeRefresh]=useState(0)
 const likeLock=useRef(false),likeEpoch=useRef(0)
 useEffect(()=>{
  if(!commentsEnabled||!rows.length)return
  const controller=new AbortController(),version=++likeEpoch.current
  readOpinionLikes(rows.map(row=>row.id),browserToken,controller.signal).then(items=>{
   if(!controller.signal.aborted&&version===likeEpoch.current){setLikes(items);setLikeReadError(false)}
  }).catch(()=>{
   if(!controller.signal.aborted&&version===likeEpoch.current){setLikes({});setLikeReadError(true)}
  })
  return()=>controller.abort()
 },[rows,browserToken,likeRefresh])
 async function reactToOpinion(id){
  if(likeLock.current||!browserToken||!likes[id])return
  likeLock.current=true;likeEpoch.current++;setLikeBusy(id);setLikeActionError('')
  try{
   const reaction=await setOpinionLike(id,browserToken,!likes[id].liked)
   likeEpoch.current++;setLikes(old=>({...old,[id]:reaction}))
  }catch(e){
   likeEpoch.current++;setLikes(old=>Object.fromEntries(Object.entries(old).filter(([key])=>key!==id)))
   setLikeActionError(e.message)
  }finally{
   likeLock.current=false;setLikeBusy('');setLikeRefresh(v=>v+1)
  }
 }

 const [writing,setWriting]=useState(false),[name,setName]=useState(''),[body,setBody]=useState(''),[recommendation,setRecommendation]=useState(''),[answers,setAnswers]=useState({}),[preparation,setPreparation]=useState([]),[accepted,setAccepted]=useState(false),[sending,setSending]=useState(false),[receipt,setReceipt]=useState('')
 useEffect(()=>{if(!commentsEnabled)return;const controller=new AbortController(),version=++epoch.current;readComments(course.id,controller.signal).then(items=>{if(!controller.signal.aborted&&version===epoch.current){setRows(items);setError('')}}).catch(e=>{if(!controller.signal.aborted&&version===epoch.current)setError(e.message)}).finally(()=>{if(!controller.signal.aborted&&version===epoch.current)setLoading(false)});return()=>controller.abort()},[course.id,refresh])
 const composed=composeOpinionBody(body,answers,preparation,course.id)
 const answered=Object.values(answers).filter(value=>Array.isArray(value)?value.length>0:value.trim()).length
 const complete=Boolean(recommendation)&&body.trim().length>=10&&composed.length<=opinionBodyLimit
 async function submit(e){e.preventDefault();if(lock.current)return;lock.current=true;setSending(true);setReceipt('');setError('');try{const row=await submitComment(course.id,{name,body,recommendation,accepted,answers,preparation});epoch.current++;if(row)setRows(old=>mergePublished(old,[row]).slice(0,100));setReceipt(row?'¡Opinión publicada!':'Opinión recibida. Consultando la publicación…');setBody('');setRecommendation('');setAnswers({});setPreparation([]);setAccepted(false);setWriting(false);setLoading(false);setRefresh(v=>v+1);onRefreshStats?.(row)}catch(e){setError(e.message)}finally{lock.current=false;setSending(false)}}
 return <section className="ba-comments" aria-label="Conversación de materia">
 <h3 className="ba-conversation-heading"><CarbonIcon name="chat" size={24}/> Opiniones de este grupo</h3><p className="oa-meta">Opiniones sobre esta materia con este docente, compartidas entre sus horarios; no verificadas. Los nombres son elegidos por quien escribe y no acreditan identidad.</p>
 {!commentsEnabled?<p className="oa-warning">La conversación todavía no está habilitada. El horario sigue funcionando sin conexión a la base de datos.</p>:<>
 <div className="ba-community-summary" aria-label="Resumen de recomendaciones">{[['yes','Recomiendan','check'],['neutral','Sin recomendación','minus'],['no','No recomiendan','close']].map(([id,label,icon])=><div key={id} className={'ba-community-'+id}><CarbonIcon name={icon}/><strong>{summary?summary[id]:(loading||error?'—':rows.filter(r=>r.recommendation===id).length)}</strong><small>{label}</small></div>)}</div><p className="oa-meta">{summary?summary.total+' opiniones publicadas':'Resumen de las últimas 100 opiniones disponibles'} · Experiencias individuales, no evaluación oficial.</p>
 <div className="ba-comment-actions"><button type="button" className="ba-primary ba-write-opinion" onClick={()=>setWriting(v=>!v)}><CarbonIcon name={writing?'close':'edit'}/>{writing?'Cancelar':'Escribir opinión'}</button><button type="button" className="oa-button ba-icon-button" aria-label="Actualizar opiniones" onClick={()=>{setLoading(true);setRefresh(v=>v+1);onRefreshStats?.()}}><CarbonIcon name="refresh"/></button></div>
 {receipt&&<p role="status" className="ba-notice">{receipt}</p>}
 {rows.length>0&&likeReadError&&<p role="status" className="oa-meta">No se pudieron consultar los Me gusta. Use Actualizar opiniones.</p>}
 {rows.length>0&&!browserToken&&<p className="oa-meta">Para dar Me gusta, habilite el almacenamiento de su navegador.</p>}
 {likeActionError&&<p role="alert" className="oa-warning">{likeActionError}</p>}
 {error&&<p role="alert" className="oa-warning">{error}</p>}
 {writing&&<form className="ba-comment-form" onSubmit={submit}>
 <div className="ba-rules"><strong>Antes de publicar</strong><ul><li>Comparta su experiencia académica de buena fe.</li><li>Critique contenidos o experiencias, no ataque a personas. Sin insultos, acoso ni discriminación.</li><li>No publique datos privados, rumores, acusaciones no verificables ni información de terceros.</li><li>Use un nombre o seudónimo propio; no suplante a nadie. </li></ul></div>
 <label>Nombre público o seudónimo<input required minLength={2} maxLength={60} value={name} onChange={e=>setName(e.target.value)} placeholder="Ej. Ana M."/></label>
 <div className="ba-review-section"><strong>Su experiencia · 2 preguntas obligatorias</strong>
 <label>1. ¿Recomendaría esta materia con este docente? <span className="ba-review-required">Obligatoria</span><select required value={recommendation} onChange={e=>setRecommendation(e.target.value)} disabled={sending}><option value="" disabled>Seleccione una opción</option><option value="yes">Sí la recomiendo</option><option value="no">No la recomiendo</option><option value="neutral">Solo quiero compartir una opinión</option></select></label>
 <label>2. {recommendation==='neutral'?'¿Qué le gustaría contar sobre su experiencia?':'¿Por qué la recomienda o no la recomienda?'} <span className="ba-review-required">Obligatoria</span><textarea required minLength={10} maxLength={opinionBodyLimit} rows={4} value={body} onChange={e=>setBody(e.target.value)} disabled={sending} placeholder="Cuente su experiencia con ejemplos concretos y de buena fe."/></label>
 </div>
 <details className="ba-review-optional">
  <summary><span>Preguntas opcionales</span><small>{answered} de {opinionQuestions.length} respondidas</small></summary>
  <p className="oa-meta">Responda únicamente lo que conozca de primera mano. Puede omitir todas estas preguntas.</p>
  <div className="ba-review-prompts">{opinionQuestions.map((q,index)=>q.multiple?<fieldset className="ba-review-multiple" key={q.id}><legend>{index+3}. {q.question}</legend><small>{q.hint}</small>{q.options.map(([value,label])=><label className="ba-review-check" key={value}><input type="checkbox" checked={(answers[q.id]||[]).includes(value)} onChange={e=>{const checked=e.target.checked;setAnswers(old=>({...old,[q.id]:toggleOpinionMethod(old[q.id]||[],value,checked)}))}} disabled={sending}/><span>{label}</span></label>)}</fieldset>:<label key={q.id}>{index+3}. {q.question}{q.hint&&<small>{q.hint}</small>}{q.options?<select value={answers[q.id]||''} onChange={e=>setAnswers(old=>({...old,[q.id]:e.target.value}))} disabled={sending}><option value="">Sin responder</option>{q.options.map(([value,label])=><option key={value} value={value}>{label}</option>)}</select>:<textarea rows={3} maxLength={q.maxLength} value={answers[q.id]||''} onChange={e=>setAnswers(old=>({...old,[q.id]:e.target.value}))} disabled={sending} placeholder="Autor, título o capítulos que le habrían ayudado"/>}</label>)}</div>
 </details>
 <PreparationEditor course={course} value={preparation} onChange={setPreparation} disabled={sending}/>
 <small className="ba-review-length" aria-live="polite">{composed.length}/{opinionBodyLimit} caracteres de la publicación completa</small>
 {composed.length>opinionBodyLimit&&<p className="oa-warning" role="status">Reduzca el motivo, las respuestas opcionales o la ruta para publicar. No se recortará su texto.</p>}
 <label className="ba-consent"><input type="checkbox" required checked={accepted} onChange={e=>setAccepted(e.target.checked)}/> Acepto las reglas y entiendo que mi opinión y recomendación serán públicas.</label>
 <button className="ba-primary" type="submit" disabled={sending||!accepted||!complete}>{sending?'Enviando…':'Publicar opinión'}</button>
 </form>}
 {loading&&rows.length===0?<p role="status">Cargando opiniones…</p>:error&&rows.length===0?<p>No se pudo consultar la conversación. Use Actualizar.</p>:rows.length===0?<div className="ba-community-empty"><CarbonIcon name="chat" size={32}/><strong>Sea la primera persona en compartir su experiencia.</strong></div>:<div className="ba-feed">{rows.map(row=><article key={row.id} className="ba-message"><div><CarbonIcon name="user"/><strong>{row.display_name}</strong><span className={'ba-vote ba-vote-'+row.recommendation}><CarbonIcon name={row.recommendation==='yes'?'check':row.recommendation==='no'?'close':'minus'} size={16}/>{labels[row.recommendation]}</span></div><OpinionBody row={row} course={course}/><footer className="ba-opinion-footer"><small>{new Date(row.created_at).toLocaleString('es-MX',{dateStyle:'medium',timeStyle:'short'})}</small><button type="button" className="ba-opinion-like" aria-pressed={likes[row.id]?.liked??false} aria-label={(likes[row.id]?.liked?'Quitar Me gusta':'Dar Me gusta')+' · '+(likes[row.id]?.count??'recuento no disponible')} disabled={!browserToken||!likes[row.id]||Boolean(likeBusy)} onClick={()=>reactToOpinion(row.id)}><CarbonIcon name="heart" size={18}/><span>Me gusta</span><strong aria-live="polite">{likes[row.id]?.count??'—'}</strong></button></footer></article>)}</div>}
 </>}
 </section>
}
