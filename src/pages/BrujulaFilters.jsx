import {useEffect,useRef,useState} from 'react'
import {areas} from '../data/offer2027a.js'
import {emptyFilters,teacherOptions,creditOptions,dayOptions,periodOptions,scheduleOptions,opinionOptions,sortOptions,filterCourses} from '../data/brujulaFilters.js'
import CarbonIcon from './CarbonIcon.jsx'
const options=(list)=>list.map(([id,label])=><option key={id} value={id}>{label}</option>)
function Field({name,label,value,onChange,children,disabled=false}){return <label className="ba-filter-field">{label}<select name={name} value={value} onChange={e=>onChange(name,e.target.value)} disabled={disabled}>{children}</select></label>}
export default function BrujulaFilters({filters,query,ids,stats,onApply,onClose,headerDock,onEscape}){
 const [draft,setDraft]=useState(filters)
 const ref=useRef(null)
 const invalid=Boolean(draft.start&&draft.end&&draft.start>=draft.end)
 const count=invalid?0:filterCourses(query,draft,ids,stats).length
 const change=(name,value)=>setDraft(old=>({...old,[name]:value}))
 useEffect(()=>{const el=ref.current,previous=document.activeElement;el.showModal();return()=>{if(el.open)el.close();if(previous instanceof HTMLElement&&previous.isConnected)previous.focus({preventScroll:true})}},[])
 return <dialog ref={ref} className="ba-filter-dialog" aria-labelledby="ba-filter-title" onCancel={e=>{e.preventDefault();if(onEscape)onEscape();else onClose()}}>
  {headerDock}
  <div className="ba-filter-head"><div><span>Explorar oferta</span><h2 id="ba-filter-title"><CarbonIcon name="filter"/> Filtros</h2></div><button type="button" className="oa-button ba-icon-button" onClick={onClose} aria-label="Cerrar filtros"><CarbonIcon name="close"/></button></div>
  <form className="ba-filter-form" onSubmit={e=>{e.preventDefault();if(!invalid)onApply(draft)}}>
   <div className="ba-filter-fields">
    <fieldset><legend><CarbonIcon name="list"/> Materias</legend>
     <Field name="area" label="Área temática" value={draft.area} onChange={change}>{options([['all','Todas las áreas'],...Object.entries(areas)])}</Field>
     <Field name="teacher" label="Docente" value={draft.teacher} onChange={change}>{options([['all','Todos los docentes'],...teacherOptions.map(t=>[t,t])])}</Field>
     <Field name="credits" label="Créditos" value={draft.credits} onChange={change}>{options([['all','Todos'],...creditOptions.map(n=>[String(n),n+' créditos']),['unknown','Por confirmar']])}</Field>
    </fieldset>
    <fieldset><legend><CarbonIcon name="clock"/> Horarios</legend>
     <Field name="day" label="Días de clase" value={draft.day} onChange={change}>{options(dayOptions)}</Field>
     <Field name="period" label="Turno (hora de inicio)" value={draft.period} onChange={change}>{options(periodOptions)}</Field>
     <div className="ba-time-range"><label className="ba-filter-field">Desde<input name="start" type="time" value={draft.start} onChange={e=>change('start',e.target.value)}/></label><label className="ba-filter-field">Hasta<input name="end" type="time" value={draft.end} onChange={e=>change('end',e.target.value)}/></label></div>
     <small>Al elegir un par de días, el grupo debe impartirse ambos días. El grupo debe quedar completamente dentro del intervalo indicado.</small>{invalid&&<p role="alert" className="oa-warning">La hora final debe ser posterior a la inicial.</p>}
    </fieldset>
    <fieldset><legend><CarbonIcon name="calendar"/> Mi horario y comunidad</legend>
     <Field name="schedule" label="Mi selección" value={draft.schedule} onChange={change}>{options(scheduleOptions)}</Field>
     <Field name="opinions" label="Opiniones" value={draft.opinions} onChange={change} disabled={!stats}>{options(opinionOptions)}</Field>
     {!stats&&<small>Filtros comunitarios disponibles cuando se puedan consultar los recuentos públicos.</small>}
     <Field name="sort" label="Ordenar por" value={draft.sort} onChange={change}>{options(sortOptions.filter(([id])=>id!=='opinions'||stats))}</Field>
    </fieldset>
   </div>
   <div className="ba-filter-footer"><button type="button" className="oa-button" onClick={()=>setDraft({...emptyFilters})}>Restablecer</button><button type="submit" className="ba-primary" disabled={invalid}>Ver {count} resultados <CarbonIcon name="forward"/></button></div>
  </form>
 </dialog>
}
