import {useEffect,useState,useRef} from 'react'
import CarbonIcon from './CarbonIcon.jsx'
import {shortQuestionLink,questionShareText,groupForNrc} from '../data/brujulaFilters.js'
import {mergePublished} from '../lib/brujulaPublished.js'
import {qaClient,questionsEnabled} from '../lib/brujulaQuestions.js'

function useFeed(nrc,questionId){
 const [page,setPage]=useState(0),[refresh,setRefresh]=useState(0)
 const [state,setState]=useState({rows:[],more:false,loading:true,error:''})
 const epoch=useRef(0)
 const changePage=next=>{epoch.current++;setState(s=>({...s,loading:true,error:''}));setPage(next)}
 const reload=()=>{epoch.current++;setState(s=>({...s,loading:true,error:''}));setRefresh(v=>v+1)}
 useEffect(()=>{
  if(!questionsEnabled)return
  const controller=new AbortController(),version=++epoch.current
  const task=questionId?qaClient.answers(nrc,questionId,page,controller.signal):qaClient.questions(nrc,page,controller.signal)
  task.then(data=>{if(!controller.signal.aborted&&version===epoch.current)setState({...data,loading:false,error:''})}).catch(e=>{if(!controller.signal.aborted&&version===epoch.current)setState(s=>({...s,loading:false,error:e.message}))})
  return()=>controller.abort()
 },[nrc,questionId,page,refresh])
 const confirm=row=>{epoch.current++;setState(s=>({...s,rows:mergePublished(s.rows,[row],Boolean(questionId)),loading:false,error:''}));setRefresh(v=>v+1)}
 return {...state,page,changePage,reload,confirm}
}
function Pager({feed}){
 return (feed.page>0||feed.more)&&<div className="ba-qa-pager"><button type="button" className="oa-button" disabled={feed.page===0||feed.loading} onClick={()=>feed.changePage(feed.page-1)}>Anterior</button><span>Página {feed.page+1}</span><button type="button" className="oa-button" disabled={!feed.more||feed.loading} onClick={()=>feed.changePage(feed.page+1)}>Siguiente</button></div>
}
function Composer({answer,onSend,onDone,onCancel}){
 const [name,setName]=useState(''),[body,setBody]=useState(''),[accepted,setAccepted]=useState(false),[sending,setSending]=useState(false),[error,setError]=useState('')
 const lock=useRef(false)
 async function submit(e){e.preventDefault();if(lock.current)return;lock.current=true;setSending(true);setError('');try{const row=await onSend({name,body,accepted});onDone(row)}catch(e){setError(e.message)}finally{lock.current=false;setSending(false)}}
 return <form className="ba-comment-form ba-qa-composer" onSubmit={submit}>
  <strong>{answer?'Escribir respuesta':'Nueva pregunta'}</strong>
  <div className="ba-rules"><strong>Reglas de participación</strong><p>Respete a estudiantes y docentes. No publique insultos, datos privados ni rumores. Use su propio nombre o seudónimo. Las respuestas son aportaciones de alumnos, no información oficial.</p></div>
  <label>Nombre público o seudónimo<input required minLength={2} maxLength={60} value={name} onChange={e=>setName(e.target.value)} placeholder="Ej. Ana M." disabled={sending}/></label>
  <label>{answer?'Respuesta':'Pregunta'}<textarea required minLength={10} maxLength={1000} rows={4} value={body} onChange={e=>setBody(e.target.value)} placeholder={answer?'Comparta lo que sabe…':'Ej. ¿Qué lecturas suelen trabajar en clase?'} disabled={sending}/></label>
  <small>{body.length}/1000</small>
  <label className="ba-consent"><input type="checkbox" required checked={accepted} onChange={e=>setAccepted(e.target.checked)} disabled={sending}/> {answer?'Acepto las reglas y entiendo que mi respuesta y nombre o seudónimo serán públicos.':'Acepto las reglas y entiendo que mi pregunta y nombre o seudónimo serán públicos.'}</label>
  {error&&<p role="alert" className="oa-warning">{error}</p>}
  <div className="ba-qa-form-actions"><button type="button" className="oa-button" disabled={sending} onClick={onCancel}>Cancelar</button><button type="submit" className="ba-primary" disabled={sending||!accepted}>{sending?'Enviando…':answer?'Publicar respuesta':'Publicar pregunta'}</button></div>
 </form>
}
function Author({row}){return <div className="ba-qa-author"><CarbonIcon name="user" size={16}/><strong>{row.display_name}</strong><small>{new Date(row.created_at).toLocaleString('es-MX',{dateStyle:'medium',timeStyle:'short'})}</small></div>}
function Thread({row,initialExpanded=false}){
 const [expanded,setExpanded]=useState(initialExpanded)
 const [shareStatus,setShareStatus]=useState('')
 const [showLink,setShowLink]=useState(false)
 const group=groupForNrc(row.nrc)
 const link=shortQuestionLink(new URL(import.meta.env.BASE_URL+'p.html',window.location.origin).href,row.nrc,row.id)
 const shareText=questionShareText(group.name,group.sections[0].teacher,row.body)
 const message=shareText+'\n'+link
 async function share(){
  try{if(navigator.share){await navigator.share({text:shareText,url:link});return}if(navigator.clipboard){await navigator.clipboard.writeText(message);setShareStatus('Pregunta y enlace copiados.');return}}catch(e){if(e.name==='AbortError')return}
  setShowLink(true)
 }
 return <article className="ba-qa-thread">
  <Author row={row}/><p className="ba-qa-body">{row.body}</p>
  <div className="ba-qa-thread-actions"><button type="button" className="oa-button ba-qa-thread-toggle" aria-expanded={expanded} onClick={()=>setExpanded(v=>!v)}><CarbonIcon name="reply"/>{expanded?'Ocultar respuestas':'Ver respuestas / Responder'}</button><button type="button" className="oa-button ba-qa-share" onClick={share}><CarbonIcon name="share"/> Compartir</button></div>{shareStatus&&<p role="status">{shareStatus}</p>}{showLink&&<label className="ba-qa-link">Mensaje para compartir<textarea readOnly rows={4} value={message} onFocus={e=>e.target.select()}/></label>}
  {expanded&&<Answers nrc={row.nrc} questionId={row.id}/>}
 </article>
}
function Answers({nrc,questionId}){
 const feed=useFeed(nrc,questionId)
 const [writing,setWriting]=useState(false),[receipt,setReceipt]=useState(''),[recent,setRecent]=useState([])
 const visible=mergePublished(feed.rows,recent,true)
 return <div className="ba-qa-answers">
  <div className="ba-qa-heading-row"><h4>Respuestas</h4><button type="button" className="oa-button ba-icon-button" aria-label="Actualizar respuestas" onClick={()=>{setRecent([]);feed.reload()}}><CarbonIcon name="refresh"/></button></div>
  {feed.loading&&!visible.length?<p role="status">Cargando respuestas…</p>:feed.error&&!visible.length?<p role="alert" className="oa-warning">{feed.error}</p>:visible.length?visible.map(row=><article className="ba-qa-answer" key={row.id}><Author row={row}/><p className="ba-qa-body">{row.body}</p></article>):<p className="oa-meta">Todavía no hay respuestas publicadas.</p>}
  {!feed.loading&&!feed.error&&<Pager feed={feed}/>}
  {receipt&&<p role="status" className="ba-notice">{receipt}</p>}
  {(!feed.error||visible.length>0)&&(!feed.loading||visible.length>0)&&(writing?<Composer answer onSend={input=>qaClient.answer(nrc,questionId,input)} onCancel={()=>setWriting(false)} onDone={row=>{setWriting(false);setReceipt(row?'¡Respuesta publicada!':'Respuesta recibida. Consultando la publicación…');if(row){setRecent(old=>mergePublished(old,[row],true));feed.confirm(row)}else feed.reload()}}/>:<button type="button" className="ba-primary ba-qa-action" onClick={()=>{setWriting(true);setReceipt('')}}><CarbonIcon name="reply"/> Responder</button>)}
 </div>
}
function SharedQuestion({course,id,onBack}){
 const [state,setState]=useState({loading:true,row:null,error:''}),[refresh,setRefresh]=useState(0)
 useEffect(()=>{if(!questionsEnabled)return;const controller=new AbortController();qaClient.question(course.id,id,controller.signal).then(row=>{if(!controller.signal.aborted)setState({loading:false,row,error:''})}).catch(e=>{if(!controller.signal.aborted)setState({loading:false,row:null,error:e.message})});return()=>controller.abort()},[course.id,id,refresh])
 return <div className="ba-shared-question"><div className="ba-qa-heading-row"><button type="button" className="oa-button" onClick={onBack}><CarbonIcon name="arrow"/> Todas las preguntas</button><button type="button" className="oa-button ba-icon-button" aria-label="Actualizar pregunta compartida" onClick={()=>{setState({loading:true,row:null,error:''});setRefresh(v=>v+1)}}><CarbonIcon name="refresh"/></button></div>{!questionsEnabled?<p className="oa-warning">Preguntas todavía no disponibles en esta versión.</p>:state.loading?<p role="status">Cargando pregunta…</p>:state.error?<p role="alert" className="oa-warning">{state.error}</p>:state.row?<Thread key={state.row.id} row={state.row} initialExpanded/>:<p role="status">Esta pregunta no está disponible públicamente. Puede haber sido retirada.</p>}</div>
}
export default function BrujulaQuestions({course,sharedQuestion,onClearQuestion,onRefreshQuestions}){
 const feed=useFeed(course.id)
 const [writing,setWriting]=useState(false),[receipt,setReceipt]=useState(''),[published,setPublished]=useState([])
 const visible=mergePublished(feed.rows,published)
 return <section className="ba-questions" data-nrc={course.id} aria-label="Preguntas y respuestas del grupo">
  <h3 className="ba-conversation-heading"><CarbonIcon name="question" size={24}/> Preguntas y respuestas</h3>
  <p className="oa-meta">{course.sections.length>1?'Conversación compartida entre los horarios de este docente.':'Conversación de esta materia y docente.'} Pregunte sobre lecturas, tareas, evaluaciones o dinámica de clase. No es un canal oficial del docente.</p>
  {sharedQuestion?<SharedQuestion key={sharedQuestion} course={course} id={sharedQuestion} onBack={onClearQuestion}/>:!questionsEnabled?<p className="oa-warning">Preguntas todavía no disponibles en esta versión.</p>:<>
  <div className="ba-comment-actions"><button type="button" className="ba-primary ba-qa-action" onClick={()=>{setWriting(v=>!v);setReceipt('')}}><CarbonIcon name={writing?'close':'add'}/>{writing?'Cancelar':'Hacer una pregunta'}</button><button type="button" className="oa-button ba-icon-button" aria-label="Actualizar preguntas" onClick={()=>{setPublished([]);feed.reload();onRefreshQuestions?.()}}><CarbonIcon name="refresh"/></button></div>
  {receipt&&<p role="status" className="ba-notice">{receipt}</p>}
  {writing&&<Composer onSend={input=>qaClient.ask(course.id,input)} onCancel={()=>setWriting(false)} onDone={row=>{setWriting(false);onRefreshQuestions?.(row);if(row)setPublished(old=>mergePublished(old,[row]));setReceipt(row?'¡Pregunta publicada!':'Pregunta recibida. Consultando la publicación…');if(feed.page!==0)feed.changePage(0);else if(row)feed.confirm(row);else feed.reload()}}/>}
  {feed.loading&&!visible.length?<p role="status">Cargando preguntas…</p>:feed.error&&!visible.length?<p role="alert" className="oa-warning">{feed.error}</p>:visible.length?<div className="ba-qa-feed">{visible.map(row=><Thread key={row.id} row={row}/>)}</div>:<div className="ba-community-empty"><CarbonIcon name="question" size={32}/><strong>Aún no hay preguntas publicadas.</strong><p>Sea la primera persona en preguntar.</p></div>}
  {!feed.loading&&!feed.error&&<Pager feed={feed}/>}
  </>}
 </section>
}
