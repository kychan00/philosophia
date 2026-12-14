import {useEffect,useState} from 'react'
import CarbonIcon from './CarbonIcon.jsx'
import {commentsEnabled,readComments,submitComment} from '../lib/brujulaComments.js'
const labels={yes:'Sí la recomienda',no:'No la recomienda',neutral:'Sin recomendación'}
export default function BrujulaComments({course,summary,onRefreshStats}){
 const [rows,setRows]=useState([]),[error,setError]=useState(''),[loading,setLoading]=useState(commentsEnabled),[refresh,setRefresh]=useState(0)
 const [writing,setWriting]=useState(false),[name,setName]=useState(''),[body,setBody]=useState(''),[recommendation,setRecommendation]=useState('neutral'),[accepted,setAccepted]=useState(false),[sending,setSending]=useState(false),[receipt,setReceipt]=useState('')
 useEffect(()=>{if(!commentsEnabled)return;const controller=new AbortController();readComments(course.id,controller.signal).then(items=>{setRows(items);setError('')}).catch(e=>{if(!controller.signal.aborted)setError(e.message)}).finally(()=>{if(!controller.signal.aborted)setLoading(false)});return()=>controller.abort()},[course.id,refresh])
 async function submit(e){e.preventDefault();if(sending)return;setSending(true);setReceipt('');setError('');try{await submitComment(course.id,{name,body,recommendation,accepted});setReceipt('Comentario recibido. Será visible públicamente cuando se apruebe en moderación.');setBody('');setAccepted(false);setWriting(false)}catch(e){setError(e.message)}finally{setSending(false)}}
 return <section className="ba-comments" aria-label="Conversación de materia">
 <h3 className="ba-conversation-heading"><CarbonIcon name="chat" size={24}/> Opiniones de este grupo</h3><p className="oa-meta">Opiniones sobre esta materia con este docente, compartidas entre sus horarios; no verificadas. Los nombres son elegidos por quien escribe y no acreditan identidad.</p>
 {!commentsEnabled?<p className="oa-warning">La conversación todavía no está habilitada. El horario sigue funcionando sin conexión a la base de datos.</p>:<>
 <div className="ba-community-summary" aria-label="Resumen de recomendaciones">{[['yes','Recomiendan','check'],['neutral','Sin recomendación','minus'],['no','No recomiendan','close']].map(([id,label,icon])=><div key={id} className={'ba-community-'+id}><CarbonIcon name={icon}/><strong>{summary?summary[id]:(loading||error?'—':rows.filter(r=>r.recommendation===id).length)}</strong><small>{label}</small></div>)}</div><p className="oa-meta">{summary?summary.total+' opiniones publicadas':'Resumen de las últimas 100 opiniones disponibles'} · Experiencias individuales, no evaluación oficial.</p>
 <div className="ba-comment-actions"><button type="button" className="ba-primary ba-write-opinion" onClick={()=>setWriting(v=>!v)}><CarbonIcon name={writing?'close':'edit'}/>{writing?'Cancelar':'Escribir opinión'}</button><button type="button" className="oa-button ba-icon-button" aria-label="Actualizar opiniones" onClick={()=>{setLoading(true);setRefresh(v=>v+1);onRefreshStats?.()}}><CarbonIcon name="refresh"/></button></div>
 {receipt&&<p role="status" className="ba-notice">{receipt}</p>}
 {error&&<p role="alert" className="oa-warning">{error}</p>}
 {writing&&<form className="ba-comment-form" onSubmit={submit}>
 <div className="ba-rules"><strong>Antes de publicar</strong><ul><li>Comparta su experiencia académica de buena fe.</li><li>Critique contenidos o experiencias, no ataque a personas. Sin insultos, acoso ni discriminación.</li><li>No publique datos privados, rumores, acusaciones no verificables ni información de terceros.</li><li>Use un nombre o seudónimo propio; no suplante a nadie. Su nombre y comentario serán públicos tras revisión.</li></ul></div>
 <label>Nombre público o seudónimo<input required minLength={2} maxLength={60} value={name} onChange={e=>setName(e.target.value)} placeholder="Ej. Ana M."/></label>
 <label>¿Recomendaría esta materia con este docente?<select value={recommendation} onChange={e=>setRecommendation(e.target.value)}><option value="neutral">Prefiero no decirlo</option><option value="yes">Sí la recomiendo</option><option value="no">No la recomiendo</option></select></label>
 <label>Comentario<textarea required minLength={10} maxLength={1000} rows={4} value={body} onChange={e=>setBody(e.target.value)} placeholder="¿Qué le gustaría contar a otros estudiantes?"/></label><small>{body.length}/1000</small>
 <label className="ba-consent"><input type="checkbox" required checked={accepted} onChange={e=>setAccepted(e.target.checked)}/> Acepto las reglas y entiendo que mi opinión será pública después de la revisión.</label>
 <button className="ba-primary" type="submit" disabled={sending||!accepted}>{sending?'Enviando…':'Enviar opinión'}</button>
 </form>}
 {loading?<p role="status">Cargando opiniones…</p>:error&&rows.length===0?<p>No se pudo consultar la conversación. Use Actualizar.</p>:rows.length===0?<div className="ba-community-empty"><CarbonIcon name="chat" size={32}/><strong>Sea la primera persona en compartir su experiencia.</strong><p>Las opiniones serán visibles después de la revisión.</p></div>:<div className="ba-feed">{rows.map(row=><article key={row.id} className="ba-message"><div><CarbonIcon name="user"/><strong>{row.display_name}</strong><span className={'ba-vote ba-vote-'+row.recommendation}><CarbonIcon name={row.recommendation==='yes'?'check':row.recommendation==='no'?'close':'minus'} size={16}/>{labels[row.recommendation]}</span></div><p>{row.body}</p><small>{new Date(row.created_at).toLocaleString('es-MX',{dateStyle:'medium',timeStyle:'short'})}</small></article>)}</div>}
 </>}
 </section>
}
