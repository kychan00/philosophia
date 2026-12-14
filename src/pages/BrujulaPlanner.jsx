import {useState} from 'react'
import CarbonIcon from './CarbonIcon.jsx'
import {scheduleSummary,weekdays,minutes,formatTime} from '../data/brujulaSchedule.js'
const palette=['#0f62fe','#007d79','#8a3ffc','#9f1853','#198038','#a56a00','#005d5d','#6929c4']
export default function BrujulaPlanner({ids,onRemove,onClear,onBrowse,storageOk}){
 const [copyStatus,setCopyStatus]=useState('')
 const {groups,pairs,credits,unknown}=scheduleSummary(ids)
 const conflicting=new Set(pairs.flat())
 const activeDays=weekdays.filter(([d])=>d!=='S'||groups.some(s=>s.days.includes(d)))
 const start=groups.length?Math.floor(Math.min(...groups.map(s=>minutes(s.time.split('-')[0])))/60)*60:420
 const end=groups.length?Math.ceil(Math.max(...groups.map(s=>minutes(s.time.split('-')[1])))/60)*60:1260
 const duration=end-start
 const hours=Array.from({length:duration/60+1},(_,i)=>start+i*60)
 const label=m=>String(Math.floor(m/60)).padStart(2,'0')+':00'
 function exportText(){return groups.map(s=>s.nrc+' · '+s.name+' · '+weekdays.filter(([d])=>s.days.includes(d)).map(([,n])=>n).join('/')+' '+formatTime(s.time)).join('\n')}
 return <section className="ba-planner" aria-label="Mi horario">
 <div className="ba-planner-heading"><div><h2><CarbonIcon name="calendar" size={28}/> Mi horario · 2027-A</h2><p>Previsualización personal, no inscripción.</p></div><button type="button" className="oa-button" onClick={onBrowse}><CarbonIcon name="add"/> Agregar materias</button></div>
 <div className="ba-summary"><div><small>Materias</small><strong>{groups.length}</strong></div><div><small>Créditos conocidos</small><strong>{credits}{unknown?'+ ?':''}</strong></div><div><small>Empalmes</small><strong className={pairs.length?'ba-conflict':''}>{pairs.length}</strong></div></div>
 <p className="ba-notice">{storageOk?'Guardado solo en este navegador. No se envía a ningún servidor.':'El navegador no permitió guardar; este horario solo se conserva durante la sesión.'}</p>
 {pairs.length>0&&<div className="oa-warning" role="status">Hay empalmes de horario: {pairs.map(p=>p.join(' y ')).join(' · ')}. Cambie los grupos antes de registrar en el sistema oficial.</div>}
 {groups.length===0?<div className="oa-empty"><h3>Aún no hay materias</h3><p>Abra una materia y elija el NRC que desea agregar a su horario.</p><button type="button" className="ba-primary" onClick={onBrowse}>Explorar materias</button></div>:<>
 <div className={"ba-week"+(pairs.length?" ba-week-conflicted":"")} aria-label="Vista semanal gráfica" style={{'--ba-days':activeDays.length}}>
 <div className="ba-hour-column"><div className="ba-day-heading">Hora</div><div className="ba-track" style={{height:duration*.9}}>{hours.map(h=><span className="ba-hour" key={h} style={{top:(h-start)*.9}}>{label(h)}</span>)}</div></div>
 {activeDays.map(([d,name])=><div key={d} className="ba-day"><div className="ba-day-heading">{name}</div><div className="ba-track" style={{height:duration*.9}}>
 {hours.map(h=><div className="ba-gridline" key={h} style={{top:(h-start)*.9}}/>)}
 {groups.filter(s=>s.days.includes(d)).map(s=>{const [a,b]=s.time.split('-').map(minutes);const color=palette[groups.indexOf(s)%palette.length];return <div className={'ba-event'+(conflicting.has(s.nrc)?' ba-event-conflict':'')} key={s.nrc} style={{top:(a-start)*.9,height:(b-a)*.9,background:color}}><strong>{s.name}</strong><small>{formatTime(s.time)} · {s.nrc}</small></div>})}
 </div></div>)}
 </div>
 <div className={"ba-agenda"+(pairs.length?" ba-agenda-conflicted":"")}>{activeDays.map(([d,name])=>{const dayGroups=groups.filter(s=>s.days.includes(d)).sort((a,b)=>a.time.localeCompare(b.time));return <section key={d}><h3>{name}</h3>{dayGroups.length?dayGroups.map(s=><article key={s.nrc} style={{borderLeftColor:palette[groups.indexOf(s)%palette.length]}}><strong>{s.name}</strong><p>{formatTime(s.time)} · NRC {s.nrc}</p><small>{s.teacher}</small>{conflicting.has(s.nrc)&&<small className="ba-conflict">Revisar posible empalme</small>}</article>):<p>Sin clases</p>}</section>})}</div>
 <h3>Grupos elegidos</h3><div className="ba-picked">{groups.map(s=><div key={s.nrc}><span><strong>{s.name}</strong><small>NRC {s.nrc} · {s.credits??'?' } créditos</small></span><button className="oa-button" type="button" onClick={()=>onRemove(s.nrc)}><CarbonIcon name="close" size={16}/> Quitar</button></div>)}</div>
 <div className="ba-planner-actions"><button className="ba-primary" type="button" onClick={()=>window.print()}><CarbonIcon name="print"/> Imprimir / PDF</button><button className="oa-button" type="button" onClick={async()=>{try{await navigator.clipboard.writeText(exportText());setCopyStatus('Horario copiado.')}catch{setCopyStatus('No se pudo copiar; use la opción de impresión.')}}}><CarbonIcon name="copy"/> Copiar horario</button><button className="oa-button" type="button" onClick={()=>{if(window.confirm('¿Borrar este horario del navegador?'))onClear()}}>Vaciar horario</button></div>{copyStatus&&<p role="status">{copyStatus}</p>}
 </>}
 </section>
}
