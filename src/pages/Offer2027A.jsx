import { useMemo, useState, useEffect, useRef } from 'react'
import { ReactFlow, Background, Controls, MiniMap, Handle, Position, useReactFlow, Panel } from '@xyflow/react'
import '@xyflow/react/dist/style.css'
import { areas, sections, courses, searchCourses, related } from '../data/offer2027a.js'
import {addSection,loadSchedule,saveSchedule} from '../data/brujulaSchedule.js'
import BrujulaPlanner from './BrujulaPlanner.jsx'
import BrujulaComments from './BrujulaComments.jsx'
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
    <strong>{c.name}</strong>
    <div className="oa-nrcs">{c.sections.map(s=><span key={s.nrc}>NRC {s.nrc}</span>)}</div>
    <Handle type="source" position={Position.Bottom}/>
  </div>
}
function AreaNode({data}){return <div className="oa-area-label" style={{borderLeftColor:colors[data.area]}}>{areas[data.area]} <small>{data.count} materias</small></div>}
const nodeTypes={course:CourseNode,area:AreaNode}
function Recenter({disabled}){const {fitView}=useReactFlow();return <Panel position="top-right"><button type="button" className="oa-button" disabled={disabled} onClick={()=>fitView({padding:.12,maxZoom:1,duration:250})}>Recentrar</button></Panel>}
function Graph({items,selected,onSelect,showRelations,compact}){
  const nodes=useMemo(()=>{
    let y=0
    return Object.keys(areas).flatMap(a=>{
      const group=items.filter(c=>c.area===a)
      if(!group.length)return []
      const cols=compact?1:3
      const header={id:'area-'+a,type:'area',position:{x:0,y},data:{area:a,count:group.length},selectable:false,draggable:false}
      const result=group.map((c,i)=>({id:c.id,type:'course',position:{x:(i%cols)*350,y:y+88+Math.floor(i/cols)*216},data:{course:c},draggable:false,selected:c.id===selected,ariaLabel:c.name+' '+c.code}))
      y+=100+Math.ceil(group.length/cols)*216+60
      return [header,...result]
    })
  },[items,compact,selected])
  const edges=useMemo(()=>{
    if(!showRelations)return []
    const result=[]
    const seen=new Set()
    for(const c of items){
      for(const r of related(c,items)){
        if(selected&&c.id!==selected&&r.id!==selected)continue
        
        const id=[c.id,r.id].sort().join('|')
        if(seen.has(id))continue
        seen.add(id)
        result.push({id,source:c.id,target:r.id,type:'smoothstep',label:selected?r.kind:undefined,style:{stroke:r.kind==='misma clave curricular'?'#0f62fe':'#6f6f6f',strokeWidth:2,strokeDasharray:'6 5'},labelStyle:{fontSize:10,fill:'#161616'},labelBgStyle:{fill:'#fff'},animated:false})
      }
    }
    return result
  },[items,selected,showRelations])
  const fit=!compact
  return <div className="oa-graph" aria-label="Mapa interactivo de materias">
    <ReactFlow nodes={nodes} edges={edges} nodeTypes={nodeTypes} onNodeClick={(_,n)=>{if(n.type==='course')onSelect(n.id)}} onNodeDoubleClick={(_,n)=>{if(n.type==='course')onSelect(n.id)}} nodesConnectable={false} nodesDraggable={false} edgesFocusable={false} onlyRenderVisibleElements minZoom={.08} maxZoom={2} fitView={fit} fitViewOptions={{padding:.14,maxZoom:1}} defaultViewport={{x:12,y:12,zoom:compact ? .9 : .65}} zoomOnScroll={!compact} panOnScroll={false} zoomOnPinch panOnDrag>
      <Background gap={24} size={1} color="#c6c6c6"/>
      <Controls showInteractive={false} showFitView={!compact}/>
      {!compact&&<MiniMap pannable zoomable nodeColor={n=>colors[n.data.course?.area||n.data.area]||'#8d8d8d'}/>}
      {!compact&&<Recenter disabled={false}/>}
    </ReactFlow>
  </div>
}
function Inspector({course,onSelect,onClose,compact=false,ids,onAdd,onRemove}){
  const [copyState,setCopyState]=useState('')
  const [tab,setTab]=useState('groups')
  if(!course)return <aside className="oa-inspector oa-empty"><h2>Ficha de materia</h2><p>Seleccione un nodo o resultado para consultar los grupos y las conexiones.</p></aside>
  const links=related(course)
  async function copy(nrc){try{await navigator.clipboard.writeText(nrc);setCopyState(nrc)}catch{setCopyState('error')}}
  return <aside className="oa-inspector" aria-label="Ficha de materia">
    <div className="oa-inspector-header"><span>FICHA / {course.code}</span><button type="button" className="oa-button" onClick={onClose} aria-label="Cerrar ficha">{compact?"Volver a resultados":"×"}</button></div>
    <h2 id={compact?"oa-detail-title":undefined}>{course.name}</h2><p className="oa-meta">{areas[course.area]} · {creditLabel(course.credits)}</p>
    <div className="ba-detail-tabs" role="group" aria-label="Ficha"><button type="button" aria-pressed={tab==='groups'} onClick={()=>setTab('groups')}>Grupos</button><button type="button" aria-pressed={tab==='comments'} onClick={()=>setTab('comments')}>Opiniones</button></div>
    {tab==='comments'?<BrujulaComments key={course.id} course={course}/>:<>
    <h3>Grupos ofertados ({course.sections.length})</h3><p className="oa-meta">Elija un NRC. Al seleccionar otro grupo de la misma clave, se sustituye el anterior.</p>
    {course.sections.map(s=><section className="oa-section" key={s.nrc}>
      <div className="oa-section-head"><strong>NRC {s.nrc}</strong><button type="button" className="oa-button" onClick={()=>copy(s.nrc)}>{copyState===s.nrc?'Copiado':'Copiar'}</button></div>
      <p>{daysLabel(s.days)} · {timeLabel(s.time)}</p><p>{s.teacher}</p>
      <small>Oferta {s.source} · pág. {s.page}</small>
      <button className={ids.includes(s.nrc)?"oa-button ba-add":"ba-primary ba-add"} type="button" aria-pressed={ids.includes(s.nrc)} onClick={()=>ids.includes(s.nrc)?onRemove(s.nrc):onAdd(s.nrc)}>{ids.includes(s.nrc)?"✓ En mi horario · Quitar":"＋ Agregar a mi horario"}</button>
      {s.note&&<p className="oa-warning">{s.note} Confirmar reconocimiento de créditos con coordinación.</p>}
    </section>)}
    {copyState==='error'&&<p role="status">No se pudo copiar; seleccione el NRC manualmente.</p>}
    <h3>Conexiones de estudio ({links.length})</h3><p className="oa-meta">Afinidades temáticas, no orden recomendado ni requisitos de inscripción.</p>
    {links.length?links.map(r=>{const c=courses.find(v=>v.id===r.id);return <button key={r.id} className="oa-relation" type="button" onClick={()=>onSelect(r.id)}><span>{c.name}<small>{r.kind}</small></span><span aria-hidden="true">↗</span></button>}):<p>Sin conexiones específicas registradas.</p>}
    <p className="oa-meta">Créditos: catálogo curricular de Filosofía. Grupos y horarios: exclusivamente los PDF del Departamento. No indican cupos.</p></>}
  </aside>
}
function MobileInspector({course,onSelect,onClose,ids,onAdd,onRemove}){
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
    {course&&<Inspector key={course.id} course={course} onSelect={onSelect} onClose={onClose} compact ids={ids} onAdd={onAdd} onRemove={onRemove}/>}
  </dialog>
}
function MobileCards({items,onSelect}){
  return <div className="oa-mobile-cards">{items.map(c=><button className="oa-mobile-card" type="button" key={c.id} onClick={()=>onSelect(c.id)} style={{'--oa-accent':colors[c.area]}}>
    <span className="oa-card-meta"><span>{c.code}</span><span>{creditLabel(c.credits)}</span></span>
    <strong>{c.name}</strong>
    <span className="oa-card-nrcs">{c.sections.map(s=><span key={s.nrc}>NRC {s.nrc}</span>)}</span>
    <span className="oa-card-preview">{daysLabel(c.sections[0].days)} · {timeLabel(c.sections[0].time)}<br/>{c.sections[0].teacher}</span>
    <span className="oa-card-bottom">{c.sections.length} {c.sections.length===1?'grupo':'grupos'} <span>Ver ficha ↗</span></span>
  </button>)}</div>
}
const compactQuery='(max-width: 1024px)'
export default function Offer2027A(){
  const [compact,setCompact]=useState(()=>typeof window!=='undefined'&&window.matchMedia(compactQuery).matches)
  useEffect(()=>{const m=window.matchMedia(compactQuery);const change=()=>setCompact(m.matches);m.addEventListener('change',change);return()=>m.removeEventListener('change',change)},[])
  const [area,setArea]=useState(()=>typeof window!=='undefined'&&window.matchMedia(compactQuery).matches?'all':'historia')
  const [day,setDay]=useState('all')
  const [query,setQuery]=useState('')
  const [viewChoice,setViewChoice]=useState(null)
  const [ids,setIds]=useState(()=>{try{return loadSchedule(window.localStorage)}catch{return []}})
  const [storageOk,setStorageOk]=useState(true)
  useEffect(()=>{let result=false;try{result=saveSchedule(window.localStorage,ids)}catch{result=false};const timeout=window.setTimeout(()=>setStorageOk(result),0);return()=>window.clearTimeout(timeout)},[ids])
  function add(nrc){setIds(old=>addSection(old,nrc))}
  function remove(nrc){setIds(old=>old.filter(id=>id!==nrc))}
  function openPlanner(){setSelected(null);setViewChoice('schedule')}
  function browse(){setViewChoice('list')}
  const view=viewChoice??(compact?'list':'map')
  const [selected,setSelected]=useState(null)
  const [showRelations,setShowRelations]=useState(true)
  const [filtersOpen,setFiltersOpen]=useState(false)
  const [night,setNight]=useState(false)
  const [mapArea,setMapArea]=useState('')
  const items=useMemo(()=>searchCourses(query,area,day).map(c=>({...c,sections:night?c.sections.filter(s=>Number(s.time.slice(0,4))>=1900):c.sections})).filter(c=>c.sections.length).sort((a,b)=>a.name.localeCompare(b.name,'es')),[query,area,day,night])
  const current=useMemo(()=>{const course=courses.find(c=>c.id===selected);const matched=items.find(c=>c.id===selected);if(!course||!matched)return course;const ids=new Set(matched.sections.map(s=>s.nrc));return {...course,sections:[...matched.sections,...course.sections.filter(s=>!ids.has(s.nrc))]}},[selected,items])
  const mapAreas=Object.keys(areas).filter(a=>items.some(c=>c.area===a))
  const activeMapArea=mapAreas.includes(mapArea)?mapArea:mapAreas[0]
  const graphItems=useMemo(()=>compact?items.filter(c=>c.area===activeMapArea):items,[compact,items,activeMapArea])
  function openRelated(id){if(!compact){const target=courses.find(c=>c.id===id);setArea(target.area);setDay('all');setQuery('');setNight(false)}setSelected(id)}
  function search(value){setQuery(value);if(value.trim())setArea('all');setSelected(null)}
  function clear(){setArea('all');setDay('all');setQuery('');setNight(false);setSelected(null)}
  function changeDay(value){setDay(value);setSelected(null)}
  const filterCount=Number(area!=='all')+Number(day!=='all')+Number(night)
  const areaSelect=<label>Área temática<select value={area} onChange={e=>{setArea(e.target.value);setSelected(null)}}><option value="all">Todas las áreas</option>{Object.entries(areas).map(([id,name])=><option key={id} value={id}>{name}</option>)}</select></label>
  const daySelect=<label>Día<select value={day} onChange={e=>changeDay(e.target.value)}><option value="all">Todos los días</option>{Object.entries(dayNames).map(([id,name])=><option key={id} value={id}>{name}</option>)}</select></label>
  return <main className={'oa-shell'+(compact?' oa-compact':'')}>
    <header className="oa-top"><strong>Horarios FILOSOFIA 2027-A</strong><span>Planificador estudiantil</span><button className="ba-top-schedule" type="button" onClick={openPlanner}>Mi horario ({ids.length})</button></header>
    <div className="oa-heading"><p>CUCSH · Licenciatura en Filosofía</p><h1>Horarios FILOSOFIA 2027-A</h1><p className="oa-desktop-description">Explore la oferta oficial del Departamento, sus grupos y sus relaciones de estudio. Solo se incluyen los tres documentos departamentales de 2027-A.</p>{compact&&<p>{courses.length} materias · {sections.length} NRC oficiales</p>}</div>
    {!compact&&<div className="oa-stats"><div><small>Materias / títulos</small><strong>{courses.length}</strong></div><div><small>NRC únicos</small><strong>{sections.length}</strong></div><div><small>Claves curriculares</small><strong>{new Set(sections.map(s=>s.code)).size}</strong></div></div>}
    <div className="ba-disclaimer" role="note"><strong>Proyecto estudiantil independiente · No oficial de la UdeG.</strong> Aquí solo se previsualizan horarios. No registra materias, reserva lugares ni sustituye a SIIAU/LEO. Confirme la oferta y realice el registro en los sistemas oficiales.</div>
    <div className="oa-navigation">
      <div className="oa-toolbar" hidden={view==='schedule'}>
        <label className="oa-search">Buscar materia, NRC, clave o docente<input type="search" value={query} onChange={e=>search(e.target.value)} placeholder="Ej. Dinora, Kant, 55732"/></label>
        {!compact&&<>{areaSelect}{daySelect}</>}
        {compact&&<button type="button" className="oa-filter-toggle" aria-expanded={filtersOpen} aria-controls="oa-mobile-filters" onClick={()=>setFiltersOpen(v=>!v)}>Filtros{filterCount?' ('+filterCount+')':''} <span aria-hidden="true">{filtersOpen?'−':'+'}</span></button>}
      </div>
      {compact&&view!=='schedule'&&<div className="oa-quick" role="group" aria-label="Filtros rápidos">
        <button type="button" aria-pressed={day==='all'&&!night} onClick={()=>{changeDay('all');setNight(false)}}>Todos los días</button>
        <button type="button" aria-pressed={day==='V'} onClick={()=>changeDay(day==='V'?'all':'V')}>Viernes</button>
        <button type="button" aria-pressed={night} onClick={()=>{setNight(v=>!v);setSelected(null)}}>Desde 19:00</button>
      </div>}
      {compact&&view!=='schedule'&&<div id="oa-mobile-filters" hidden={!filtersOpen} className="oa-mobile-filters">{areaSelect}{daySelect}<button className="oa-button" type="button" onClick={clear}>Limpiar filtros</button></div>}
      {!compact&&view!=='schedule'&&<nav className="oa-areas" aria-label="Áreas temáticas"><button type="button" aria-pressed={area==='all'} onClick={()=>{setArea('all');setSelected(null)}}>Todas</button>{Object.entries(areas).map(([id,name])=><button type="button" key={id} aria-pressed={area===id} onClick={()=>{setArea(id);setSelected(null)}} style={{'--oa-accent':colors[id]}}>{name}</button>)}</nav>}
      <div className="oa-viewbar"><div role="group" aria-label="Vista"><button type="button" aria-pressed={view==='list'} onClick={()=>setViewChoice('list')}>Lista</button><button type="button" aria-pressed={view==='map'} onClick={()=>setViewChoice('map')}>Mapa 2D</button><button type="button" aria-pressed={view==='schedule'} onClick={openPlanner}>Mi horario ({ids.length})</button></div>{view==='map'&&<label><input type="checkbox" checked={showRelations} onChange={e=>setShowRelations(e.target.checked)}/> Conexiones</label>}{view!=='schedule'&&<span aria-live="polite">{items.length} materias · {items.reduce((n,c)=>n+c.sections.length,0)} grupos</span>}</div>
    </div>
    {view==='schedule'?<BrujulaPlanner ids={ids} onRemove={remove} onClear={()=>setIds([])} onBrowse={browse} storageOk={storageOk}/>:<div className="oa-layout">
      <section className="oa-workspace" aria-label="Resultados de búsqueda">
        {items.length===0?<div className="oa-empty"><h2>No hay resultados</h2><button className="oa-button" type="button" onClick={clear}>Limpiar filtros</button></div>:view==='map'?<>
          {compact&&<div className="oa-map-picker"><label>Área visible en el mapa<select value={activeMapArea||''} onChange={e=>setMapArea(e.target.value)}>{mapAreas.map(a=><option key={a} value={a}>{areas[a]}</option>)}</select></label><p>Deslice el mapa, amplíe con dos dedos y toque una materia. Se muestra una familia a la vez para facilitar la lectura.</p></div>}
          <Graph key={area+'|'+day+'|'+query+'|'+compact+'|'+night+'|'+activeMapArea} items={graphItems} selected={selected} onSelect={setSelected} showRelations={showRelations} compact={compact}/>
        </>:compact?<MobileCards items={items} onSelect={setSelected}/>:<div className="oa-list">{items.map(c=><button type="button" key={c.id} onClick={()=>setSelected(c.id)} aria-pressed={selected===c.id}><span className="oa-list-title">{c.name}<small>{c.code} · {areas[c.area]}</small></span><span>{c.sections.map(s=>s.nrc).join(' / ')}</span><span>{creditLabel(c.credits)}</span><span aria-hidden="true">↗</span></button>)}</div>}
        {view==='map'&&<p className="oa-legend"><span>●</span> Línea discontinua: afinidad temática o clave compartida. No representa un orden de estudio ni prerrequisitos oficiales.</p>}
      </section>
      {compact?<MobileInspector course={current} onClose={()=>setSelected(null)} onSelect={openRelated} ids={ids} onAdd={add} onRemove={remove}/>:<div className="oa-inspector-anchor"><Inspector key={current?.id||'empty'} course={current} onClose={()=>setSelected(null)} onSelect={openRelated} ids={ids} onAdd={add} onRemove={remove}/></div>}
    </div>}
    <footer className="oa-footer">Fuente exclusiva de la oferta: PDF oficiales 2027-A Lunes–Miércoles, Martes–Jueves y Viernes (Coordinación de la Licenciatura en Filosofía). El catálogo curricular se usa únicamente para los créditos. No se incorpora la consulta anterior de oferta de SIIAU. Se elimina una fila duplicada de NRC 60662; no se acreditan dos veces las claves compartidas. Ciclo 2027-A únicamente.</footer>
  </main>
}
