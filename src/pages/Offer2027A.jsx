import { useMemo, useState, useEffect, useRef } from 'react'
import { ReactFlow, Background, Controls, MiniMap, Handle, Position, useReactFlow, Panel } from '@xyflow/react'
import '@xyflow/react/dist/style.css'
import { areas, sections, courses, related } from '../data/offer2027a.js'
import {addSection,loadSchedule,saveSchedule} from '../data/brujulaSchedule.js'
import BrujulaPlanner from './BrujulaPlanner.jsx'
import BrujulaComments from './BrujulaComments.jsx'
import BrujulaQuestions from './BrujulaQuestions.jsx'
import BrujulaFilters from './BrujulaFilters.jsx'
import CarbonIcon from './CarbonIcon.jsx'
import {emptyFilters,activeFilters,filterLabel,filterCourses,offeredGroups,parseQuestionLink} from '../data/brujulaFilters.js'
import {addOpinionCount} from '../lib/brujulaPublished.js'
import {commentsEnabled,readOpinionStats} from '../lib/brujulaComments.js'
import './Offer2027A.css'

const dayNames={L:'Lunes',M:'Martes',I:'Miércoles',J:'Jueves',V:'Viernes',S:'Sábado'}
const daysLabel=days=>[...days].filter(d=>dayNames[d]).map(d=>dayNames[d]).join(' · ')
const timeLabel=time=>time.replace(/(\d{2})(\d{2})/g,'$1:$2').replace('-','–')
const colors={historia:'#8a3ffc',logica:'#0f62fe',ciencia:'#007d79',politica:'#a56a00',estetica:'#9f1853',mente:'#198038',seminarios:'#6929c4',metodos:'#525252'}
const creditLabel=credits=>credits===null?'Créditos por confirmar':credits+' créditos'
function CourseNode({data,selected}){
  const c=data.course
  return <div className={'oa-node'+(selected?' oa-node-selected':'')} style={{'--oa-accent':colors[c.area]}}>
    <Handle type="target" position={Position.Top}/>
    <div className="oa-node-top"><span>{c.code}</span><span>{creditLabel(c.credits)}</span></div>
    <strong>{c.name}</strong><span className="oa-node-teacher">{c.sections[0].teacher}</span><span className="oa-node-teacher">{c.sections.length===1?daysLabel(c.sections[0].days)+' · '+timeLabel(c.sections[0].time):c.sections.length+' opciones de horario'}</span>
    <div className="oa-nrcs">{c.sections.map(s=><span key={s.nrc}>NRC {s.nrc}</span>)}</div>
    <Handle type="source" position={Position.Bottom}/>
  </div>
}
function AreaNode({data}){return <div className="oa-area-label" style={{borderLeftColor:colors[data.area]}}>{areas[data.area]} <small>{data.count} opciones docentes</small></div>}
const nodeTypes={course:CourseNode,area:AreaNode}
function Recenter({disabled}){const {fitView}=useReactFlow();return <Panel position="top-right"><button type="button" className="oa-button" disabled={disabled} onClick={()=>fitView({padding:.12,maxZoom:1,duration:250})}>Recentrar</button></Panel>}
function Graph({items,selected,onSelect,showRelations,compact,all}){
  const nodes=useMemo(()=>{
    let y=0,rowHeight=0,areaIndex=0
    return Object.keys(areas).flatMap(a=>{
      const group=items.filter(c=>c.area===a)
      if(!group.length)return []
      const cols=all?4:compact?1:3
      const x=all?(areaIndex%2)*1500:0
      const header={id:'area-'+a,type:'area',position:{x,y},data:{area:a,count:group.length},selectable:false,draggable:false}
      const result=group.map((c,i)=>({id:c.id,type:'course',position:{x:x+(i%cols)*350,y:y+88+Math.floor(i/cols)*260},data:{course:c},draggable:false,selected:c.id===selected,ariaLabel:c.name+' NRC '+c.id+' '+c.sections[0].teacher}))
      const height=100+Math.ceil(group.length/cols)*260+60
      if(all){rowHeight=Math.max(rowHeight,height);areaIndex++;if(areaIndex%2===0){y+=rowHeight;rowHeight=0}}else y+=height
      return [header,...result]
    })
  },[items,compact,selected,all])
  const edges=useMemo(()=>{
    if(!showRelations)return []
    const result=[]
    const seen=new Set()
    for(const c of items){
      for(const r of related(c,items)){
        const emphasized=!selected||c.id===selected||r.id===selected
        
        const id=[c.id,r.id].sort().join('|')
        if(seen.has(id))continue
        seen.add(id)
        result.push({id,source:c.id,target:r.id,type:'smoothstep',label:selected&&emphasized?r.kind:undefined,style:{stroke:r.kind==='misma clave curricular'?'#0f62fe':'#6f6f6f',strokeWidth:emphasized?2:1,opacity:emphasized?1:.2,strokeDasharray:'6 5'},labelStyle:{fontSize:10,fill:'#161616'},labelBgStyle:{fill:'#fff'},animated:false})
      }
    }
    return result
  },[items,selected,showRelations])
  const fit=!compact||all
  return <div className="oa-graph" data-group-count={items.length} data-relation-count={edges.length} aria-label="Mapa interactivo de materias">
    <ReactFlow nodes={nodes} edges={edges} nodeTypes={nodeTypes} onNodeClick={(_,n)=>{if(n.type==='course')onSelect(n.id)}} onNodeDoubleClick={(_,n)=>{if(n.type==='course')onSelect(n.id)}} nodesConnectable={false} nodesDraggable={false} edgesFocusable={false} onlyRenderVisibleElements minZoom={all?.025:.08} maxZoom={2} fitView={fit} fitViewOptions={{padding:.14,maxZoom:1}} defaultViewport={{x:12,y:12,zoom:compact ? .9 : .65}} zoomOnScroll={!compact} panOnScroll={false} zoomOnPinch panOnDrag>
      <Background gap={24} size={1} color="#c6c6c6"/>
      <Controls showInteractive={false} showFitView={!compact||all}/>
      {!compact&&<MiniMap pannable zoomable nodeColor={n=>colors[n.data.course?.area||n.data.area]||'#8d8d8d'}/>}
      <Recenter disabled={false}/>
    </ReactFlow>
  </div>
}
function Inspector({course,onSelect,onClose,compact=false,ids,onAdd,onRemove,tab,setTab,stats,onRefreshStats,sharedQuestion,onClearQuestion}){
  const [copyState,setCopyState]=useState('')
  if(!course)return <aside className="oa-inspector oa-empty"><h2>Ficha de materia</h2><p>Seleccione un grupo para consultar su horario, docente, opiniones y preguntas.</p></aside>
  const links=related(course,offeredGroups)
  async function copy(nrc){try{await navigator.clipboard.writeText(nrc);setCopyState(nrc)}catch{setCopyState('error')}}
  return <aside className="oa-inspector" aria-label="Ficha de materia">
    <div className="oa-inspector-header"><span>FICHA / {course.code} · {course.sections.length} NRC</span><button type="button" className="oa-button" onClick={onClose} aria-label="Cerrar ficha"><CarbonIcon name={compact?"arrow":"close"}/>{compact?"Volver a resultados":""}</button></div>
    <h2 id={compact?"oa-detail-title":undefined}>{course.name}</h2><p className="oa-meta">{areas[course.area]} · {creditLabel(course.credits)}</p><p className="ba-group-context"><CarbonIcon name="user" size={16}/> {course.sections[0].teacher}<br/><CarbonIcon name="clock" size={16}/> {course.sections.length===1?daysLabel(course.sections[0].days)+' · '+timeLabel(course.sections[0].time):course.sections.length+' opciones de horario · una conversación'}</p>
    <div className="ba-detail-tabs" role="group" aria-label="Ficha"><button type="button" aria-pressed={tab==='groups'} onClick={()=>setTab('groups')}><CarbonIcon name="list"/> Horarios</button><button type="button" className="ba-opinions-tab" aria-pressed={tab==='comments'} onClick={()=>setTab('comments')}><CarbonIcon name="chat"/> Opiniones{stats&&<span className="ba-counter">{stats[course.id]?.total||0}</span>}</button><button type="button" className="ba-questions-tab" aria-pressed={tab==='questions'} onClick={()=>setTab('questions')}><CarbonIcon name="question"/> Preguntas</button></div>
    {tab==='questions'?<BrujulaQuestions key={course.id} course={course} sharedQuestion={sharedQuestion} onClearQuestion={onClearQuestion}/>:tab==='comments'?<BrujulaComments key={course.id} course={course} summary={stats?(stats[course.id]||{total:0,yes:0,no:0,neutral:0}):null} onRefreshStats={onRefreshStats}/>:<>
    <button type="button" className="ba-opinions-callout" onClick={()=>setTab('comments')}><CarbonIcon name="chat" size={24}/><span><strong>Opiniones de este grupo</strong><small>Opiniones compartidas por materia y docente.</small></span><CarbonIcon name="forward"/></button>
    <button type="button" className="ba-opinions-callout ba-questions-callout" onClick={()=>setTab('questions')}><CarbonIcon name="question" size={24}/><span><strong>Preguntas y respuestas</strong><small>Resuelva dudas con otros estudiantes de esta materia y docente.</small></span><CarbonIcon name="forward"/></button>
    <h3>{course.sections.length===1?'Horario ofertado':'Horarios ofertados ('+course.sections.length+')'}</h3><p className="oa-meta">Al agregar este NRC, se sustituye cualquier otro grupo de la misma clave en su horario.</p>
    {course.sections.map(s=><section className="oa-section" key={s.nrc}>
      <div className="oa-section-head"><strong>NRC {s.nrc}</strong><button type="button" className="oa-button" onClick={()=>copy(s.nrc)}><CarbonIcon name={copyState===s.nrc?'check':'copy'} size={16}/>{copyState===s.nrc?'Copiado':'Copiar'}</button></div>
      <p>{daysLabel(s.days)} · {timeLabel(s.time)}</p><p>{s.teacher}</p>
      <small>Oferta {s.source} · pág. {s.page}</small>
      <button className={ids.includes(s.nrc)?"oa-button ba-add":"ba-primary ba-add"} type="button" aria-pressed={ids.includes(s.nrc)} onClick={()=>ids.includes(s.nrc)?onRemove(s.nrc):onAdd(s.nrc)}><CarbonIcon name={ids.includes(s.nrc)?"check":"add"}/>{ids.includes(s.nrc)?"En mi horario · Quitar":"Agregar a mi horario"}</button>
      {s.note&&<p className="oa-warning">{s.note} Confirmar reconocimiento de créditos con coordinación.</p>}
    </section>)}
    {copyState==='error'&&<p role="status">No se pudo copiar; seleccione el NRC manualmente.</p>}
    <h3>Conexiones de estudio ({links.length})</h3><p className="oa-meta">Afinidades temáticas, no orden recomendado ni requisitos de inscripción.</p>
    {links.length?links.map(r=>{const c=offeredGroups.find(v=>v.id===r.id);return <button key={r.id} className="oa-relation" type="button" onClick={()=>onSelect(r.id)}><span>{c.name}<small>{c.sections.length} NRC · {c.sections[0].teacher} · {r.kind}</small></span><span aria-hidden="true">↗</span></button>}):<p>Sin conexiones específicas registradas.</p>}
    <p className="oa-meta">Créditos: catálogo curricular de Filosofía. Grupos y horarios: exclusivamente los PDF del Departamento. No indican cupos.</p></>}
  </aside>
}
function MobileInspector({course,onSelect,onClose,ids,onAdd,onRemove,tab,setTab,stats,onRefreshStats,sharedQuestion,onClearQuestion}){
  const dialog=useRef(null)
  const open=Boolean(course)
  useEffect(()=>{
    const el=dialog.current
    if(!open||!el)return
    const previous=document.activeElement
    el.showModal()
    return()=>{if(el.open)el.close();if(previous instanceof HTMLElement&&previous.isConnected)previous.focus({preventScroll:true})}
  },[open])
  useEffect(()=>{if(open&&dialog.current)dialog.current.scrollTop=0},[open,course?.id])
  return <dialog ref={dialog} className="oa-mobile-dialog" aria-labelledby="oa-detail-title" onCancel={e=>{e.preventDefault();onClose()}}>
    {course&&<Inspector key={course.id} course={course} onSelect={onSelect} onClose={onClose} compact ids={ids} onAdd={onAdd} onRemove={onRemove} tab={tab} setTab={setTab} stats={stats} onRefreshStats={onRefreshStats} sharedQuestion={sharedQuestion} onClearQuestion={onClearQuestion}/>}
  </dialog>
}
function CourseCards({items,onSelect,ids,stats,compact}){
 return <div className={'oa-course-cards'+(compact?' oa-mobile-cards':'')}>{items.map(c=>{
 const count=stats?.[c.id]?.total||0
 const picked=offeredGroups.find(g=>g.id===c.id).sections.some(s=>ids.includes(s.nrc))
 const first=c.sections[0]
 return <article className="ba-course-tile" key={c.id} style={{'--oa-accent':colors[c.area]}}>
  <button className="oa-mobile-card" type="button" onClick={()=>onSelect(c.id,'groups')}>
   <span className="oa-card-meta"><span className="ba-area-tag">{areas[c.area]}</span><span>{creditLabel(c.credits)}</span></span>
   <strong>{c.name}</strong>
   <span className="oa-card-nrcs"><span>{c.code}</span>{c.sections.slice(0,3).map(s=><span key={s.nrc}>NRC {s.nrc}</span>)}{c.sections.length>3&&<span>+{c.sections.length-3}</span>}</span>
   <span className="oa-card-preview">{c.sections.map(s=><span key={s.nrc}><CarbonIcon name="clock" size={16}/>{daysLabel(s.days)} · {timeLabel(s.time)}{c.sections.length>1?' · NRC '+s.nrc:''}</span>)}<span><CarbonIcon name="user" size={16}/>{first.teacher}</span></span>
   <span className="oa-card-bottom">{c.sections.length===1?'1 horario':c.sections.length+' horarios'}{picked&&<span className="ba-picked-tag"><CarbonIcon name="check" size={16}/> En mi horario</span>}</span>
  </button>
  <div className="ba-course-actions"><button type="button" onClick={()=>onSelect(c.id,'groups')}><CarbonIcon name="list"/> Grupo</button><button type="button" className="ba-open-opinions" onClick={()=>onSelect(c.id,'comments')}><CarbonIcon name="chat"/> Opiniones{stats&&<span className="ba-counter">{count}</span>}</button><button type="button" className="ba-open-questions" onClick={()=>onSelect(c.id,'questions')}><CarbonIcon name="question"/> Preguntas</button></div>
 </article>})}</div>
}
const compactQuery='(max-width: 1194px), (pointer: coarse)'
export default function Offer2027A(){
 const [compact,setCompact]=useState(()=>typeof window!=='undefined'&&window.matchMedia(compactQuery).matches)
 useEffect(()=>{const m=window.matchMedia(compactQuery);const change=()=>setCompact(m.matches);m.addEventListener('change',change);return()=>m.removeEventListener('change',change)},[])
 const [filters,setFilters]=useState(()=>({...emptyFilters}))
 const [query,setQuery]=useState('')
 const [viewChoice,setViewChoice]=useState(null)
 const [ids,setIds]=useState(()=>{try{return loadSchedule(window.localStorage)}catch{return []}})
 const [storageOk,setStorageOk]=useState(true)
 useEffect(()=>{let result=false;try{result=saveSchedule(window.localStorage,ids)}catch{result=false};const timeout=window.setTimeout(()=>setStorageOk(result),0);return()=>window.clearTimeout(timeout)},[ids])
 const [link]=useState(()=>parseQuestionLink(window.location.search))
 const [sharedQuestion,setSharedQuestion]=useState(link?.id||null)
 const [selected,setSelected]=useState(link?.nrc||null)
 const [tab,setTab]=useState(link?'questions':'groups')
 const [showRelations,setShowRelations]=useState(true)
 const [filtersOpen,setFiltersOpen]=useState(false)
 const [mapArea,setMapArea]=useState('')
 const [stats,setStats]=useState(null)
 const [statsRefresh,setStatsRefresh]=useState(0)
 const statsEpoch=useRef(0)
 useEffect(()=>{if(!commentsEnabled)return;const controller=new AbortController(),version=++statsEpoch.current;readOpinionStats(controller.signal).then(s=>{if(!controller.signal.aborted&&version===statsEpoch.current)setStats(s)}).catch(()=>{if(!controller.signal.aborted&&version===statsEpoch.current)setStats(null)});return()=>controller.abort()},[statsRefresh])
 const view=viewChoice??'list'
 const effectiveFilters=useMemo(()=>stats?filters:{...filters,opinions:'all',sort:filters.sort==='opinions'?'name':filters.sort},[filters,stats])
 const items=useMemo(()=>filterCourses(query,effectiveFilters,ids,stats),[query,effectiveFilters,ids,stats])
 const current=offeredGroups.find(c=>c.id===selected)
 const mapAreas=Object.keys(areas).filter(a=>items.some(c=>c.area===a))
 const activeMapArea=mapArea==='all'||mapAreas.includes(mapArea)?mapArea:compact?mapAreas[0]:'all'
 const graphItems=useMemo(()=>activeMapArea==='all'?items:items.filter(c=>c.area===activeMapArea),[items,activeMapArea])
 const active=activeFilters(effectiveFilters)
 function clearQuestion(){setSharedQuestion(null);const url=new URL(window.location.href);if(url.searchParams.has('pregunta')||url.searchParams.has('grupo')||url.searchParams.has('q')||url.pathname.endsWith('/p.html')){url.searchParams.delete('pregunta');url.searchParams.delete('grupo');url.searchParams.delete('q');if(url.pathname.endsWith('/p.html'))url.pathname=url.pathname.slice(0,-6)+'brujula.html';window.history.replaceState(null,'',url.href)}}
 function closeCourse(){clearQuestion();setSelected(null)}
 function openCourse(id,target='groups'){clearQuestion();setTab(target);setSelected(id)}
 function openRelated(id){if(!compact){const target=offeredGroups.find(c=>c.id===id);setFilters({...emptyFilters,area:target.area});setQuery('')}openCourse(id)}
 function add(nrc){setIds(old=>addSection(old,nrc))}
 function remove(nrc){setIds(old=>old.filter(id=>id!==nrc))}
 function openPlanner(){closeCourse();setViewChoice('schedule')}
 function browse(){setViewChoice('list')}
 function search(value){setQuery(value);closeCourse()}
 function clear(){setFilters({...emptyFilters});setQuery('');closeCourse()}
 function change(patch){setFilters(old=>({...old,...patch}));closeCourse()}
 function apply(next){setFilters(next);closeCourse();setFiltersOpen(false)}
 const inspectorProps={course:current,onClose:closeCourse,onSelect:openRelated,ids,onAdd:add,onRemove:remove,tab,setTab,stats,sharedQuestion,onClearQuestion:clearQuestion,onRefreshStats:row=>{statsEpoch.current++;if(row&&current)setStats(old=>addOpinionCount(old,current.id,row.recommendation));setStatsRefresh(v=>v+1)}}
 return <main className={'oa-shell ba-touch'+(compact?' oa-compact':'')}>
  <header className="oa-top"><strong>Horarios FILOSOFIA 2027-A</strong><button className="ba-top-schedule" type="button" onClick={openPlanner}><CarbonIcon name="calendar"/> Mi horario ({ids.length})</button></header>
  <div className="oa-heading"><p>CUCSH · Licenciatura en Filosofía</p><h1>Horarios FILOSOFIA 2027-A</h1><p>{courses.length} materias · {sections.length} NRC oficiales</p></div>
  <div className="ba-disclaimer" role="note"><CarbonIcon name="info"/><div><strong>Proyecto estudiantil independiente · No oficial de la UdeG.</strong> Aquí solo se previsualizan horarios. No registra materias, reserva lugares ni sustituye a SIIAU/LEO.</div></div>
  <div className="oa-navigation">
   <div className="oa-toolbar" hidden={view==='schedule'}>
    <label className="oa-search">Buscar materia, NRC, clave o docente<span className="ba-search-box"><CarbonIcon name="search"/><input type="search" value={query} onChange={e=>search(e.target.value)} placeholder="Ej. Dinora, Kant, 55732"/></span></label>
    <button type="button" className="oa-filter-toggle" aria-expanded={filtersOpen} aria-haspopup="dialog" onClick={()=>setFiltersOpen(true)}><CarbonIcon name="filter"/> Filtros{active.length>0&&<span className="ba-counter">{active.length}</span>}</button>
   </div>
   {view!=='schedule'&&<div className="oa-quick" role="group" aria-label="Filtros rápidos">
    <button type="button" aria-pressed={effectiveFilters.day==='all'&&effectiveFilters.period==='all'} onClick={()=>change({day:'all',period:'all'})}>Todos los días</button>
    <button type="button" aria-pressed={effectiveFilters.day==='LI'} onClick={()=>change({day:effectiveFilters.day==='LI'?'all':'LI'})}>Lun y Mié</button>
    <button type="button" aria-pressed={effectiveFilters.day==='MJ'} onClick={()=>change({day:effectiveFilters.day==='MJ'?'all':'MJ'})}>Mar y Jue</button>
    <button type="button" aria-pressed={effectiveFilters.day==='V'} onClick={()=>change({day:effectiveFilters.day==='V'?'all':'V'})}>Viernes</button>
    <button type="button" aria-pressed={effectiveFilters.period==='night'} onClick={()=>change({period:effectiveFilters.period==='night'?'all':'night'})}>Desde 19:00</button>
   </div>}
   {view!=='schedule'&&active.length>0&&<div className="ba-active-filters" aria-label="Filtros activos">{active.map(k=><button type="button" key={k} onClick={()=>change({[k]:emptyFilters[k]})} aria-label={'Quitar filtro '+filterLabel(k,effectiveFilters[k])}>{filterLabel(k,effectiveFilters[k])}<CarbonIcon name="close" size={16}/></button>)}<button type="button" className="ba-clear" onClick={clear}>Limpiar todo</button></div>}
   <div className="oa-viewbar"><div role="group" aria-label="Vista" className="ba-view-tabs"><button type="button" aria-pressed={view==='list'} onClick={()=>setViewChoice('list')}><CarbonIcon name="list"/> Lista</button><button type="button" aria-pressed={view==='map'} onClick={()=>setViewChoice('map')}><CarbonIcon name="map"/> Mapa 2D</button><button type="button" aria-pressed={view==='schedule'} onClick={openPlanner}><CarbonIcon name="calendar"/> Mi horario ({ids.length})</button></div>{view==='map'&&<label><input type="checkbox" checked={showRelations} onChange={e=>setShowRelations(e.target.checked)}/> Conexiones</label>}{view!=='schedule'&&<span className="ba-result-count" aria-live="polite">{new Set(items.map(c=>c.courseId)).size} materias · {items.length} materia-docente · {items.reduce((n,c)=>n+c.sections.length,0)} grupos</span>}</div>
  </div>
  {filtersOpen&&<BrujulaFilters filters={effectiveFilters} query={query} ids={ids} stats={stats} onApply={apply} onClose={()=>setFiltersOpen(false)}/>}
  {view==='schedule'?<BrujulaPlanner ids={ids} onRemove={remove} onClear={()=>setIds([])} onBrowse={browse} storageOk={storageOk}/>:<div className="oa-layout">
   <section className="oa-workspace" aria-label="Resultados de búsqueda">
    {items.length===0?<div className="oa-empty"><CarbonIcon name="search" size={32}/><h2>No hay resultados</h2><p>Pruebe con otros filtros o una búsqueda distinta.</p><button className="oa-button" type="button" onClick={clear}>Limpiar filtros</button></div>:view==='map'?<>
     <div className="oa-map-picker"><label>Área visible en el mapa<select value={activeMapArea||''} onChange={e=>setMapArea(e.target.value)}><option value="all">Todas las materias</option>{mapAreas.map(a=><option key={a} value={a}>{areas[a]}</option>)}</select></label><p>Deslice el mapa, amplíe con dos dedos y toque una materia. Elija todas las materias o un área. Las conexiones representan afinidades temáticas.</p></div>
     <Graph key={JSON.stringify(effectiveFilters)+'|'+query+'|'+compact+'|'+activeMapArea} items={graphItems} selected={selected} onSelect={openCourse} showRelations={showRelations} compact={compact} all={activeMapArea==='all'}/>
    </>:<CourseCards items={items} onSelect={openCourse} ids={ids} stats={stats} compact={compact}/>}
    {view==='map'&&<p className="oa-legend">Línea discontinua: afinidad temática o clave compartida. No representa un orden de estudio ni prerrequisitos oficiales.</p>}
   </section>
   {compact?<MobileInspector {...inspectorProps}/>:<div className="oa-inspector-anchor"><Inspector key={current?.id||'empty'} {...inspectorProps}/></div>}
  </div>}
  <footer className="oa-footer">Fuente exclusiva: PDF departamentales 2027-A Lunes–Miércoles, Martes–Jueves y Viernes. Créditos: catálogo curricular. No se incluye la oferta anterior de SIIAU. NRC 60662 duplicado en la fuente, contado una sola vez. Solo previsualización, sin cupos en tiempo real.</footer>
 </main>
}
