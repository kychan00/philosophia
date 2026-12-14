import { useMemo, useState, useEffect, useRef } from 'react'
import { Link } from 'react-router'
import { ReactFlow, Background, Controls, MiniMap, Handle, Position, useReactFlow, Panel } from '@xyflow/react'
import '@xyflow/react/dist/style.css'
import { areas, sections, courses, searchCourses, related } from '../data/offer2027a.js'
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
function Graph({items,selected,onSelect,showRelations,compact,area}){
  const nodes=useMemo(()=>{
    let y=0
    return Object.keys(areas).flatMap(a=>{
      const group=items.filter(c=>c.area===a)
      if(!group.length)return []
      const cols=compact?2:3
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
        if(!selected&&r.kind==='afinidad temática')continue
        const id=[c.id,r.id].sort().join('|')
        if(seen.has(id))continue
        seen.add(id)
        result.push({id,source:c.id,target:r.id,type:'smoothstep',label:selected?r.kind:undefined,style:{stroke:r.kind==='secuencia sugerida'?'#0f62fe':'#6f6f6f',strokeWidth:2,strokeDasharray:r.kind==='secuencia sugerida'?'0':'6 5'},labelStyle:{fontSize:10,fill:'#161616'},labelBgStyle:{fill:'#fff'},animated:false})
      }
    }
    return result
  },[items,selected,showRelations])
  const fit=!(compact&&area==='all')
  return <div className="oa-graph" aria-label="Mapa interactivo de materias">
    <ReactFlow nodes={nodes} edges={edges} nodeTypes={nodeTypes} onNodeClick={(_,n)=>{if(n.type==='course')onSelect(n.id)}} onNodeDoubleClick={(_,n)=>{if(n.type==='course')onSelect(n.id)}} nodesConnectable={false} nodesDraggable={false} edgesFocusable={false} onlyRenderVisibleElements minZoom={.08} maxZoom={2} fitView={fit} fitViewOptions={{padding:.14,maxZoom:1}} defaultViewport={{x:20,y:20,zoom:.65}} zoomOnScroll={!compact} panOnScroll={false} zoomOnPinch panOnDrag>
      <Background gap={24} size={1} color="#c6c6c6"/>
      <Controls showInteractive={false}/>
      {!compact&&<MiniMap pannable zoomable nodeColor={n=>colors[n.data.course?.area||n.data.area]||'#8d8d8d'}/>}
      <Recenter disabled={compact&&area==='all'}/>
    </ReactFlow>
  </div>
}
function Inspector({course,onSelect,onClose}){
  const [copyState,setCopyState]=useState('')
  if(!course)return <aside className="oa-inspector oa-empty"><h2>Ficha de materia</h2><p>Seleccione un nodo o resultado para consultar los grupos y las conexiones.</p></aside>
  const links=related(course)
  async function copy(nrc){try{await navigator.clipboard.writeText(nrc);setCopyState(nrc)}catch{setCopyState('error')}}
  return <aside className="oa-inspector" aria-label="Ficha de materia">
    <div className="oa-inspector-header"><span>FICHA / {course.code}</span><button type="button" className="oa-button" onClick={onClose} aria-label="Cerrar ficha">×</button></div>
    <h2>{course.name}</h2><p className="oa-meta">{areas[course.area]} · {creditLabel(course.credits)}</p>
    <h3>Grupos ofertados ({course.sections.length})</h3>
    {course.sections.map(s=><section className="oa-section" key={s.nrc}>
      <div className="oa-section-head"><strong>NRC {s.nrc}</strong><button type="button" className="oa-button" onClick={()=>copy(s.nrc)}>{copyState===s.nrc?'Copiado':'Copiar'}</button></div>
      <p>{daysLabel(s.days)} · {timeLabel(s.time)}</p><p>{s.teacher}</p>
      <small>Oferta {s.source} · pág. {s.page}</small>
      {s.note&&<p className="oa-warning">{s.note} Confirmar reconocimiento de créditos con coordinación.</p>}
    </section>)}
    {copyState==='error'&&<p role="status">No se pudo copiar; seleccione el NRC manualmente.</p>}
    <h3>Conexiones de estudio ({links.length})</h3><p className="oa-meta">Orientación editorial, no requisitos de inscripción.</p>
    {links.length?links.map(r=>{const c=courses.find(v=>v.id===r.id);return <button key={r.id} className="oa-relation" type="button" onClick={()=>onSelect(r.id)}><span>{c.name}<small>{r.kind}</small></span><span aria-hidden="true">↗</span></button>}):<p>Sin conexiones específicas registradas.</p>}
    <p className="oa-meta">Créditos: catálogo curricular de Filosofía. Grupos y horarios: exclusivamente los PDF oficiales del Departamento. No indican cupos.</p>
  </aside>
}
export default function Offer2027A(){
  const [compact,setCompact]=useState(()=>typeof window!=='undefined'&&window.matchMedia('(max-width: 850px)').matches)
  useEffect(()=>{const m=window.matchMedia('(max-width: 850px)');const change=()=>setCompact(m.matches);m.addEventListener('change',change);return()=>m.removeEventListener('change',change)},[])
  const [area,setArea]=useState('historia')
  const [day,setDay]=useState('all')
  const [query,setQuery]=useState('')
  const [view,setView]=useState('map')
  const [selected,setSelected]=useState(null)
  const [showRelations,setShowRelations]=useState(true)
  const items=useMemo(()=>searchCourses(query,area,day),[query,area,day])
  const current=courses.find(c=>c.id===selected)
  const inspectorAnchor=useRef(null)
  useEffect(()=>{if(compact&&selected)inspectorAnchor.current?.scrollIntoView({block:'start',behavior:'instant'})},[compact,selected])
  function openRelated(id){const target=courses.find(c=>c.id===id);setArea(target.area);setDay('all');setQuery('');setSelected(id)}
  function search(value){setQuery(value);if(value.trim())setArea('all');setSelected(null)}
  return <main className="oa-shell">
    <header className="oa-top"><Link to="/">PHILOSOPHIA</Link><span> / Oferta académica / 2027-A</span></header>
    <div className="oa-heading"><p>CUCSH · Departamento de Filosofía</p><h1>Explorador de materias 2027-A</h1><p>Explore la oferta oficial del Departamento, sus grupos y sus relaciones de estudio. Solo se incluyen los tres documentos departamentales de 2027-A.</p></div>
    <div className="oa-stats"><div><small>Materias / títulos</small><strong>{courses.length}</strong></div><div><small>NRC únicos</small><strong>{sections.length}</strong></div><div><small>Claves curriculares</small><strong>{new Set(sections.map(s=>s.code)).size}</strong></div></div>
    <div className="oa-toolbar">
      <label className="oa-search">Buscar materia, NRC, clave o docente<input type="search" value={query} onChange={e=>search(e.target.value)} placeholder="Ej. Dinora, Kant, 55732"/></label>
      <label>Área temática<select value={area} onChange={e=>{setArea(e.target.value);setSelected(null)}}><option value="all">Todas las áreas</option>{Object.entries(areas).map(([id,name])=><option key={id} value={id}>{name}</option>)}</select></label>
      <label>Día<select value={day} onChange={e=>{setDay(e.target.value);setSelected(null)}}><option value="all">Todos los días</option>{Object.entries(dayNames).map(([id,name])=><option key={id} value={id}>{name}</option>)}</select></label>
    </div>
    <nav className="oa-areas" aria-label="Áreas temáticas"><button type="button" aria-pressed={area==='all'} onClick={()=>{setArea('all');setSelected(null)}}>Todas</button>{Object.entries(areas).map(([id,name])=><button type="button" key={id} aria-pressed={area===id} onClick={()=>{setArea(id);setSelected(null)}} style={{'--oa-accent':colors[id]}}>{name}</button>)}</nav>
    <div className="oa-viewbar"><div role="group" aria-label="Vista"><button type="button" aria-pressed={view==='map'} onClick={()=>setView('map')}>Mapa 2D</button><button type="button" aria-pressed={view==='list'} onClick={()=>setView('list')}>Lista</button></div><label><input type="checkbox" checked={showRelations} onChange={e=>setShowRelations(e.target.checked)}/> Conexiones</label><span aria-live="polite">{items.length} materias · {items.reduce((n,c)=>n+c.sections.length,0)} grupos</span></div>
    <div className="oa-layout">
      <section className="oa-workspace" aria-label="Resultados de búsqueda">
        {items.length===0?<div className="oa-empty"><h2>No hay resultados</h2><button className="oa-button" type="button" onClick={()=>{setArea('all');setDay('all');setQuery('')}}>Limpiar filtros</button></div>:view==='map'?<Graph key={area+'|'+day+'|'+query+'|'+compact} items={items} selected={selected} onSelect={setSelected} showRelations={showRelations} compact={compact} area={area}/>:<div className="oa-list">{items.map(c=><button type="button" key={c.id} onClick={()=>setSelected(c.id)} aria-pressed={selected===c.id}><span className="oa-list-title">{c.name}<small>{c.code} · {areas[c.area]}</small></span><span>{c.sections.map(s=>s.nrc).join(' / ')}</span><span>{creditLabel(c.credits)}</span><span aria-hidden="true">↗</span></button>)}</div>}
        <p className="oa-legend"><span>●</span> Azul: secuencia de estudio sugerida · línea discontinua: afinidad o clave compartida. Seleccione una materia para resaltar sus vínculos. No son prerrequisitos oficiales.</p>
      </section>
      <div ref={inspectorAnchor} className="oa-inspector-anchor"><Inspector key={current?.id||'empty'} course={current} onClose={()=>setSelected(null)} onSelect={openRelated}/></div>
    </div>
    <footer className="oa-footer">Fuente exclusiva de la oferta: PDF oficiales 2027-A Lunes–Miércoles, Martes–Jueves y Viernes (Coordinación de la Licenciatura en Filosofía). El catálogo curricular se usa únicamente para los créditos. No se incorpora la consulta anterior de oferta de SIIAU. Se elimina una fila duplicada de NRC 60662; no se acreditan dos veces las claves compartidas. Ciclo 2027-A únicamente.</footer>
  </main>
}
