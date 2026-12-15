import {useState} from 'react'
import CarbonIcon from './CarbonIcon.jsx'
import {scheduleSummary,weekdays,minutes,formatTime,scheduleColor,scheduleWeek} from '../data/brujulaSchedule.js'

const shortDays={L:'Lun',M:'Mar',I:'Mié',J:'Jue',V:'Vie',S:'Sáb'}
function eventStyle(s){
 const [surface,ink]=scheduleColor(s.code)
 return {'--ba-event-surface':surface,'--ba-event-ink':ink}
}
export default function BrujulaPlanner({ids,onRemove,onClear,onBrowse,storageOk}){
 const [copyStatus,setCopyStatus]=useState('')
 const [mode,setMode]=useState('week')
 const {groups,pairs,credits,unknown}=scheduleSummary(ids)
 const days=scheduleWeek(groups)
 const [selectedDay,setSelectedDay]=useState(()=>days.find(d=>d.groups.length)?.day||'L')
 const [selectedNrc,setSelectedNrc]=useState(null)
 const activeDay=days.find(d=>d.day===selectedDay)||days[0]
 const selected=activeDay.groups.find(s=>s.nrc===selectedNrc)||null
 const conflicting=new Set(pairs.flat())
 const start=groups.length?Math.floor(Math.min(...groups.map(s=>minutes(s.time.split('-')[0])))/60)*60:420
 const end=groups.length?Math.ceil(Math.max(...groups.map(s=>minutes(s.time.split('-')[1])))/60)*60:1260
 const duration=end-start
 const hours=Array.from({length:duration/60+1},(_,i)=>start+i*60)
 const label=m=>String(Math.floor(m/60)).padStart(2,'0')+':00'
 function chooseDay(day,nrc=null){setSelectedDay(day);setSelectedNrc(nrc)}
 function selectNeighbor(delta){const index=days.indexOf(activeDay);chooseDay(days[(index+delta+days.length)%days.length].day)}
 function exportText(){return groups.map(s=>s.nrc+' · '+s.name+' · '+weekdays.filter(([d])=>s.days.includes(d)).map(([,n])=>n).join('/')+' '+formatTime(s.time)).join('\n')}
 function remove(s){if(selectedNrc===s.nrc)setSelectedNrc(null);onRemove(s.nrc)}
 function detail(s){return <article key={s.nrc} className={'ba-calendar-detail'+(conflicting.has(s.nrc)?' ba-calendar-clash':'')+(selected?.nrc===s.nrc?' ba-calendar-highlight':'')} style={eventStyle(s)}>
  <div className="ba-calendar-detail-time"><strong>{formatTime(s.time).split('–')[0]}</strong><small>{formatTime(s.time).split('–')[1]}</small></div>
  <div className="ba-calendar-detail-copy"><strong>{s.name}</strong><span>{s.teacher}</span><small>NRC {s.nrc} · {s.credits??'?'} créditos</small>{conflicting.has(s.nrc)&&<small className="ba-calendar-warning">Empalme de horario</small>}</div>
  <button type="button" className="ba-calendar-remove" aria-label={'Quitar '+s.name+' NRC '+s.nrc} onClick={()=>remove(s)}><CarbonIcon name="close" size={16}/></button>
 </article>}
 return <section className="ba-planner ba-calendar-planner" aria-label="Mi horario">
 <div className="ba-planner-heading"><div><h2><CarbonIcon name="calendar" size={28}/> Mi horario</h2><p>2027-A · Previsualización personal, no inscripción.</p></div><button type="button" className="ba-primary" onClick={onBrowse}><CarbonIcon name="add"/> Agregar materias</button></div>
 <div className="ba-summary"><div><small>Materias</small><strong>{groups.length}</strong></div><div><small>Créditos conocidos</small><strong>{credits}{unknown?'+ ?':''}</strong></div><div><small>Empalmes</small><strong className={pairs.length?'ba-conflict':''}>{pairs.length}</strong></div></div>
 <p className="ba-notice">{storageOk?'Guardado solo en este navegador. No se envía a ningún servidor.':'El navegador no permitió guardar; este horario solo se conserva durante la sesión.'}</p>
 {pairs.length>0&&<div className="oa-warning" role="status">Hay empalmes de horario: {pairs.map(p=>p.join(' y ')).join(' · ')}. Cambie los grupos antes de registrar en el sistema oficial.</div>}
 <div className="ba-calendar-surface">
  <div className="ba-calendar-heading"><div><span>SEMESTRE 2027-A</span><h3>Semana de clases</h3><small>Horario recurrente · sin fechas inventadas</small></div><div className="ba-calendar-modes" role="group" aria-label="Vista del calendario"><button type="button" aria-pressed={mode==='week'} onClick={()=>setMode('week')}><CarbonIcon name="calendar" size={16}/> Semana</button><button type="button" aria-pressed={mode==='agenda'} onClick={()=>setMode('agenda')}><CarbonIcon name="list" size={16}/> Agenda</button></div></div>
  {mode==='week'&&<>
   <div className="ba-calendar-week" style={{'--ba-days':days.length}} aria-label="Calendario semanal de clases">
    {days.map(({day,name,groups:dayGroups})=><section key={day} className={'ba-calendar-day'+(activeDay.day===day?' ba-calendar-day-active':'')}>
     <button className="ba-calendar-day-select" type="button" aria-label={name+', '+dayGroups.length+' clases'} aria-pressed={activeDay.day===day} onClick={()=>chooseDay(day)}><span className="ba-calendar-day-name">{shortDays[day]}</span><strong>{dayGroups.length}</strong><small>{dayGroups.length===1?'clase':'clases'}</small></button>
     <div className="ba-calendar-chips">{dayGroups.slice(0,3).map(s=><button type="button" key={s.nrc} className={'ba-calendar-chip'+(conflicting.has(s.nrc)?' ba-calendar-chip-conflict':'')+(activeDay.day===day&&selectedNrc===s.nrc?' ba-calendar-chip-selected':'')} style={eventStyle(s)} title={s.name+' · '+formatTime(s.time)} aria-label={name+' · '+s.name+' · '+formatTime(s.time)+(conflicting.has(s.nrc)?' · Empalme':'')} onClick={()=>chooseDay(day,s.nrc)}><span>{formatTime(s.time).split('–')[0]}</span><strong>{s.name}</strong></button>)}{dayGroups.length>3&&<button className="ba-calendar-more" type="button" onClick={()=>chooseDay(day)}>+ {dayGroups.length-3}</button>}{!dayGroups.length&&<span className="ba-calendar-free">—</span>}</div>
    </section>)}
   </div>
   <div className="ba-calendar-agenda-head"><div><h3>{activeDay.name}</h3><small>{activeDay.groups.length} {activeDay.groups.length===1?'clase':'clases'}</small></div><div className="ba-calendar-nav"><button type="button" aria-label="Día anterior" onClick={()=>selectNeighbor(-1)}><CarbonIcon name="arrow"/></button><button type="button" aria-label="Día siguiente" onClick={()=>selectNeighbor(1)}><CarbonIcon name="forward"/></button></div></div>
   <div className="ba-calendar-details">{activeDay.groups.length?activeDay.groups.map(detail):<p className="ba-calendar-empty">Sin clases programadas este día.</p>}</div>
  </>}
  {mode==='agenda'&&<div className="ba-calendar-full-agenda" aria-label="Agenda semanal">{days.map(d=><section key={d.day}><div className="ba-calendar-agenda-head"><h3>{d.name}</h3><small>{d.groups.length} {d.groups.length===1?'clase':'clases'}</small></div><div className="ba-calendar-details">{d.groups.length?d.groups.map(detail):<p className="ba-calendar-empty">Sin clases</p>}</div></section>)}</div>}
 </div>
 {groups.length===0?<div className="ba-calendar-empty-state"><CarbonIcon name="calendar" size={32}/><div><h3>Aún no hay materias</h3><p>Abra una materia y elija el NRC que desea agregar.</p></div><button type="button" className="ba-primary" onClick={onBrowse}>Explorar materias</button></div>:<>
 {!pairs.length&&<details className="ba-calendar-timeline"><summary><CarbonIcon name="clock"/> Ver distribución por horas</summary><div className="ba-calendar-scroll"><div className="ba-week" aria-label="Vista semanal gráfica" style={{'--ba-days':days.length}}>
 <div className="ba-hour-column"><div className="ba-day-heading">Hora</div><div className="ba-track" style={{height:duration*.9}}>{hours.map(h=><span className="ba-hour" key={h} style={{top:(h-start)*.9}}>{label(h)}</span>)}</div></div>
 {days.map(({day,name,groups:dayGroups})=><div key={day} className="ba-day"><div className="ba-day-heading">{name}</div><div className="ba-track" style={{height:duration*.9}}>
 {hours.map(h=><div className="ba-gridline" key={h} style={{top:(h-start)*.9}}/>)}
 {dayGroups.map(s=>{const [a,b]=s.time.split('-').map(minutes);return <div className="ba-event" key={s.nrc} style={{top:(a-start)*.9,height:(b-a)*.9,background:scheduleColor(s.code)[0],color:scheduleColor(s.code)[1]}}><strong>{s.name}</strong><small>{formatTime(s.time)} · {s.nrc}</small></div>})}
 </div></div>)}
 </div></div></details>}
 <div className="ba-calendar-picked"><h3>Grupos elegidos</h3><div className="ba-picked">{groups.map(s=><div key={s.nrc} style={eventStyle(s)}><span className="ba-calendar-swatch"/><span className="ba-calendar-picked-copy"><strong>{s.name}</strong><small>NRC {s.nrc} · {s.credits??'?'} créditos</small></span><button className="oa-button" type="button" onClick={()=>remove(s)}><CarbonIcon name="close" size={16}/> Quitar</button></div>)}</div></div>
 <div className="ba-planner-actions"><button className="ba-primary" type="button" onClick={()=>window.print()}><CarbonIcon name="print"/> Imprimir / PDF</button><button className="oa-button" type="button" onClick={async()=>{try{await navigator.clipboard.writeText(exportText());setCopyStatus('Horario copiado.')}catch{setCopyStatus('No se pudo copiar; use la opción de impresión.')}}}><CarbonIcon name="copy"/> Copiar horario</button><button className="oa-button" type="button" onClick={()=>{if(window.confirm('¿Borrar este horario del navegador?'))onClear()}}>Vaciar horario</button></div>{copyStatus&&<p role="status">{copyStatus}</p>}
 <div className="ba-calendar-print">{days.map(d=><section key={d.day}><h3>{d.name}</h3>{d.groups.length?d.groups.map(s=><p key={s.nrc}>{formatTime(s.time)} · {s.name} · NRC {s.nrc} · {s.teacher}</p>):<p>Sin clases</p>}</section>)}</div>
 </>}
 </section>
}
