import {useEffect,useState,useRef} from 'react'
import CarbonIcon from './CarbonIcon.jsx'
import {commentsEnabled,readComments,submitComment,opinionQuestions,composeOpinionBody,opinionBodyLimit} from '../lib/brujulaComments.js'
import {mergePublished} from '../lib/brujulaPublished.js'
const labels={yes:'Sí la recomienda',no:'No la recomienda',neutral:'Sin recomendación'}
export default function BrujulaComments({course,summary,onRefreshStats}){
 const [rows,setRows]=useState([]),[error,setError]=useState(''),[loading,setLoading]=useState(commentsEnabled),[refresh,setRefresh]=useState(0)
 const lock=useRef(false),epoch=useRef(0)
 const [writing,setWriting]=useState(false),[name,setName]=useState(''),[body,setBody]=useState(''),[recommendation,setRecommendation]=useState(''),[answers,setAnswers]=useState({}),[accepted,setAccepted]=useState(false),[sending,setSending]=useState(false),[receipt,setReceipt]=useState('')
 useEffect(()=>{if(!commentsEnabled)return;const controller=new AbortController(),version=++epoch.current;readComments(course.id,controller.signal).then(items=>{if(!controller.signal.aborted&&version===epoch.current){setRows(items);setError('')}}).catch(e=>{if(!controller.signal.aborted&&version===epoch.current)setError(e.message)}).finally(()=>{if(!controller.signal.aborted&&version===epoch.current)setLoading(false)});return()=>controller.abort()},[course.id,refresh])
 const composed=composeOpinionBody(body,answers)
 const answered=Object.values(answers).filter(value=>value.trim()).length
 const complete=Boolean(recommendation)&&body.trim().length>=10&&composed.length<=opinionBodyLimit
 async function submit(e){e.preventDefault();if(lock.current)return;lock.current=true;setSending(true);setReceipt('');setError('');try{const row=await submitComment(course.id,{name,body,recommendation,accepted,answers});epoch.current++;if(row)setRows(old=>mergePublished(old,[row]).slice(0,100));setReceipt(row?'¡Opinión publicada!':'Opinión recibida. Consultando la publicación…');setBody('');setRecommendation('');setAnswers({});setAccepted(false);setWriting(false);setLoading(false);setRefresh(v=>v+1);onRefreshStats?.(row)}catch(e){setError(e.message)}finally{lock.current=false;setSending(false)}}
 return <section className="ba-comments" aria-label="Conversación de materia">
 <h3 className="ba-conversation-heading"><CarbonIcon name="chat" size={24}/> Opiniones de este grupo</h3><p className="oa-meta">Opiniones sobre esta materia con este docente, compartidas entre sus horarios; no verificadas. Los nombres son elegidos por quien escribe y no acreditan identidad.</p>
 {!commentsEnabled?<p className="oa-warning">La conversación todavía no está habilitada. El horario sigue funcionando sin conexión a la base de datos.</p>:<>
 <div className="ba-community-summary" aria-label="Resumen de recomendaciones">{[['yes','Recomiendan','check'],['neutral','Sin recomendación','minus'],['no','No recomiendan','close']].map(([id,label,icon])=><div key={id} className={'ba-community-'+id}><CarbonIcon name={icon}/><strong>{summary?summary[id]:(loading||error?'—':rows.filter(r=>r.recommendation===id).length)}</strong><small>{label}</small></div>)}</div><p className="oa-meta">{summary?summary.total+' opiniones publicadas':'Resumen de las últimas 100 opiniones disponibles'} · Experiencias individuales, no evaluación oficial.</p>
 <div className="ba-comment-actions"><button type="button" className="ba-primary ba-write-opinion" onClick={()=>setWriting(v=>!v)}><CarbonIcon name={writing?'close':'edit'}/>{writing?'Cancelar':'Escribir opinión'}</button><button type="button" className="oa-button ba-icon-button" aria-label="Actualizar opiniones" onClick={()=>{setLoading(true);setRefresh(v=>v+1);onRefreshStats?.()}}><CarbonIcon name="refresh"/></button></div>
 {receipt&&<p role="status" className="ba-notice">{receipt}</p>}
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
  <div className="ba-review-prompts">{opinionQuestions.map((q,index)=><label key={q.id}>{index+3}. {q.question}{q.hint&&<small>{q.hint}</small>}{q.options?<select value={answers[q.id]||''} onChange={e=>setAnswers(old=>({...old,[q.id]:e.target.value}))} disabled={sending}><option value="">Sin responder</option>{q.options.map(([value,label])=><option key={value} value={value}>{label}</option>)}</select>:<textarea rows={3} maxLength={q.maxLength} value={answers[q.id]||''} onChange={e=>setAnswers(old=>({...old,[q.id]:e.target.value}))} disabled={sending} placeholder="Autor, título o capítulos que le habrían ayudado"/>}</label>)}</div>
 </details>
 <small className="ba-review-length" aria-live="polite">{composed.length}/{opinionBodyLimit} caracteres de la publicación completa</small>
 {composed.length>opinionBodyLimit&&<p className="oa-warning" role="status">Reduzca el motivo o las respuestas opcionales para publicar. No se recortará su texto.</p>}
 <label className="ba-consent"><input type="checkbox" required checked={accepted} onChange={e=>setAccepted(e.target.checked)}/> Acepto las reglas y entiendo que mi opinión y recomendación serán públicas.</label>
 <button className="ba-primary" type="submit" disabled={sending||!accepted||!complete}>{sending?'Enviando…':'Publicar opinión'}</button>
 </form>}
 {loading&&rows.length===0?<p role="status">Cargando opiniones…</p>:error&&rows.length===0?<p>No se pudo consultar la conversación. Use Actualizar.</p>:rows.length===0?<div className="ba-community-empty"><CarbonIcon name="chat" size={32}/><strong>Sea la primera persona en compartir su experiencia.</strong></div>:<div className="ba-feed">{rows.map(row=><article key={row.id} className="ba-message"><div><CarbonIcon name="user"/><strong>{row.display_name}</strong><span className={'ba-vote ba-vote-'+row.recommendation}><CarbonIcon name={row.recommendation==='yes'?'check':row.recommendation==='no'?'close':'minus'} size={16}/>{labels[row.recommendation]}</span></div><p>{row.body}</p><small>{new Date(row.created_at).toLocaleString('es-MX',{dateStyle:'medium',timeStyle:'short'})}</small></article>)}</div>}
 </>}
 </section>
}
