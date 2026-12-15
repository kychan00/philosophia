import {useEffect,useState,useRef} from 'react'
import CarbonIcon from './CarbonIcon.jsx'
import {readingsClient,readingsEnabled,readingDisclaimer} from '../lib/brujulaReadings.js'
import {mergePublished} from '../lib/brujulaPublished.js'
const empty={name:'',title:'',author:'',body:'',accepted:false}
function ReadingForm({courseId,onDone,onCancel}){
 const [form,setForm]=useState(empty),[sending,setSending]=useState(false),[error,setError]=useState('')
 const lock=useRef(false)
 const field=(key,value)=>setForm(old=>({...old,[key]:value}))
 async function submit(e){
  e.preventDefault();if(lock.current)return
  lock.current=true;setSending(true);setError('')
  try{onDone(await readingsClient.publish(courseId,form))}catch(err){setError(err.message)}finally{lock.current=false;setSending(false)}
 }
 return <form className="ba-comment-form ba-reading-form" onSubmit={submit}>
  <strong>Recomendar una lectura</strong>
  <label>Nombre público o seudónimo<input required minLength={2} maxLength={60} value={form.name} onChange={e=>field('name',e.target.value)} disabled={sending}/></label>
  <label>Autor o autora<input required maxLength={180} value={form.author} onChange={e=>field('author',e.target.value)} disabled={sending} placeholder="Ej. Immanuel Kant"/></label>
  <label>Título de la obra, artículo o capítulo<input required maxLength={240} value={form.title} onChange={e=>field('title',e.target.value)} disabled={sending}/></label>
  <label>¿Por qué recomienda esta lectura?<textarea required minLength={10} maxLength={1000} rows={4} value={form.body} onChange={e=>field('body',e.target.value)} disabled={sending} placeholder="Explique qué ayuda a comprender. Puede indicar capítulos o una edición."/></label>
  <small>{form.body.length}/1000</small>
  <p className="ba-rules">Respete a la comunidad. No publique datos privados, spam, fragmentos extensos de obras ni enlaces a copias no autorizadas.</p>
  <label className="ba-consent"><input type="checkbox" required checked={form.accepted} onChange={e=>field('accepted',e.target.checked)} disabled={sending}/> Acepto las reglas y entiendo que mi recomendación y nombre o seudónimo serán públicos.</label>
  {error&&<p className="oa-warning" role="alert">{error}</p>}
  <div className="ba-qa-form-actions"><button type="button" className="oa-button" onClick={onCancel} disabled={sending}>Cancelar</button><button type="submit" className="ba-primary" disabled={sending||!form.accepted}>{sending?'Publicando…':'Publicar lectura'}</button></div>
 </form>
}
export default function BrujulaReadings({course,onRefreshReadings}){
 const [page,setPage]=useState(0),[refresh,setRefresh]=useState(0),[writing,setWriting]=useState(false),[receipt,setReceipt]=useState('')
 const [state,setState]=useState({rows:[],more:false,loading:true,error:''})
 const epoch=useRef(0)
 const courseId=course.courseId
 useEffect(()=>{
  if(!readingsEnabled)return
  const controller=new AbortController(),version=++epoch.current
  readingsClient.read(courseId,page,controller.signal).then(data=>{if(!controller.signal.aborted&&version===epoch.current)setState({...data,loading:false,error:''})}).catch(e=>{if(!controller.signal.aborted&&version===epoch.current)setState(old=>({...old,loading:false,error:e.message}))})
  return()=>controller.abort()
 },[courseId,page,refresh])
 function reload(next=page){epoch.current++;setState(old=>({...old,loading:true,error:''}));setPage(next);setRefresh(n=>n+1)}
 function published(row){
  onRefreshReadings?.(row)
  epoch.current++;setWriting(false);setReceipt(row?'¡Lectura publicada!':'Recomendación recibida. Consultando la publicación…')
  setState(old=>({...old,rows:row?mergePublished(page===0?old.rows:[],[row]):[],loading:!row,error:''}));setPage(0);setRefresh(n=>n+1)
 }
 return <section className="ba-readings" aria-label="Lecturas recomendadas por estudiantes">
  <h3 className="ba-conversation-heading"><CarbonIcon name="book" size={24}/> Lecturas recomendadas</h3>
  <div className="ba-reading-disclaimer" role="note"><CarbonIcon name="info"/><p>{readingDisclaimer}</p></div>
  <p className="oa-meta">Bibliografía complementaria compartida por alumnos de la misma materia, independientemente del docente. No es un programa oficial.</p>
  {!readingsEnabled?<p className="oa-warning">Lecturas todavía no disponibles en esta versión.</p>:<>
  <div className="ba-comment-actions"><button type="button" className="ba-primary" onClick={()=>{setWriting(v=>!v);setReceipt('')}}><CarbonIcon name={writing?'close':'add'}/> {writing?'Cancelar':'Recomendar lectura'}</button><button type="button" className="oa-button ba-icon-button" aria-label="Actualizar lecturas" onClick={()=>{reload();onRefreshReadings?.()}}><CarbonIcon name="refresh"/></button></div>
  {receipt&&<p role="status" className="ba-notice">{receipt}</p>}
  {writing&&<ReadingForm courseId={courseId} onDone={published} onCancel={()=>setWriting(false)}/>}
  {state.loading&&!state.rows.length?<p role="status">Cargando lecturas…</p>:state.error?<p role="alert" className="oa-warning">{state.error}</p>:state.rows.length?<div className="ba-qa-feed">{state.rows.map(row=><article className="ba-reading-card" key={row.id}><div className="ba-reading-title"><CarbonIcon name="book" size={24}/><div><strong>{row.title}</strong><span>{row.author}</span></div></div><p>{row.body}</p><div className="ba-qa-author"><CarbonIcon name="user" size={16}/><strong>{row.display_name}</strong><small>{new Date(row.created_at).toLocaleString('es-MX',{dateStyle:'medium',timeStyle:'short'})}</small></div></article>)}</div>:<div className="ba-community-empty"><CarbonIcon name="book" size={32}/><strong>Aún no hay lecturas recomendadas.</strong><p>Sea la primera persona en compartir una obra.</p></div>}
  {!state.loading&&!state.error&&(page>0||state.more)&&<div className="ba-qa-pager"><button type="button" className="oa-button" disabled={page===0} onClick={()=>reload(page-1)}>Anterior</button><span>Página {page+1}</span><button type="button" className="oa-button" disabled={!state.more} onClick={()=>reload(page+1)}>Siguiente</button></div>}
  </>}
 </section>
}
