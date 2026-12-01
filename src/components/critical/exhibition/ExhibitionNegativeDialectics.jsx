import { useState } from 'react'
import { Link } from 'react-router'
import { exhibitionRoute, dialecticConcepts, constellationRelations } from '../../../data/criticalArtExhibition.js'
import './ExhibitionNegativeDialectics.css'

function SceneFrame({children,label}){
  return <svg viewBox="0 0 640 360" role="img" aria-label={label} className="art-expo-dialectic-engraving">
    <rect width="640" height="360" fill="#1c1517"/>
    <g fill="none" stroke="#b59061" strokeWidth="1.4">
      <rect x="8" y="8" width="624" height="344"/><rect x="15" y="15" width="610" height="330"/>
      {[0,1].map(i=><g key={i} transform={i?'translate(640 0) scale(-1 1)':undefined}><path d="M25 92Q28 28 94 25Q58 40 48 65Q68 46 88 46Q72 71 49 80Q68 78 81 98Q47 90 25 116Z" fill="#9c754b" fillOpacity=".25"/><path d="M25 268Q28 332 94 335Q58 320 48 295Q68 314 88 314Q72 289 49 280Q68 282 81 262Q47 270 25 244Z" fill="#9c754b" fillOpacity=".25"/></g>)}
      <path d="M205 32Q320 7 435 32M205 328Q320 353 435 328"/>
    </g>
    {children}
  </svg>
}
function ObjectScene({expanded}){
  return <SceneFrame label={expanded?'El concepto mercancía abarca una parte del objeto, que también contiene forma, historia y expresión':'Un marco estrecho intenta reducir la obra a su clasificación mercantil'}>
    <g transform="translate(320 180)" stroke="#d3af74" fill="none">
      <circle r="110" strokeDasharray="3 5"/><path d="M-110 10Q-90 -98 0 -84Q90 -105 112 0Q82 105 0 88Q-96 104 -110 10Z" fill="#513036" strokeWidth="2"/>
      <path d="M-82 35L-42 -24L-5 12L38 -58L83 31M-70 58Q0 12 70 58" strokeWidth="2"/>
      <rect x="-57" y="-42" width="114" height="84" strokeWidth="2.5" fill="#b88c50" fillOpacity=".18"/>
      <text y="5" fontSize="16" fill="#f3e6ce" textAnchor="middle" stroke="none">MERCANCÍA</text>
      {expanded&&<g fill="#f3e6ce" stroke="none" fontSize="16" textAnchor="middle"><text y="-64">FORMA</text><text x="-73" y="72">HISTORIA</text><text x="70" y="72">EXPRESIÓN</text></g>}
    </g>
    <text x="320" y="312" fill="#dfc497" fontSize="15" textAnchor="middle">{expanded?'EL OBJETO EXCEDE LA CLASIFICACIÓN':'UNA DETERMINACIÓN, NO LA TOTALIDAD'}</text>
  </SceneFrame>
}
function MediationScene({expanded}){
  return <SceneFrame label="Materiales, técnicas e historia se entrelazan en la configuración artística">
    <g stroke="#d3af74" fill="none" strokeWidth="1.5">
      <circle cx="190" cy="180" r="92" fill="#40292b"/><circle cx="450" cy="180" r="92" fill="#40292b"/>
      <path d="M282 150C325 94 360 105 360 150M282 210C325 266 360 255 360 210" strokeWidth={expanded?8:2}/>
      <path d="M282 150C324 226 340 124 360 210M282 210C324 134 340 236 360 150" stroke="#c78b80" strokeWidth={expanded?6:2}/>
      <circle cx="320" cy="180" r="24" fill="#211719"/><path d="M313 167L328 180L313 193"/>
    </g>
    <g fill="#f3e6ce" textAnchor="middle" fontSize="17"><text x="190" y="175">SOCIEDAD</text><text x="450" y="175">OBRA</text><text x="190" y="202" fontSize="12">Técnicas · historia</text><text x="450" y="202" fontSize="12">Organización propia</text></g>
    <text x="320" y="311" fill="#dfc497" textAnchor="middle" fontSize="15">{expanded?'RELACIONES CONSTITUTIVAS':'LOS POLOS NO SON ENTIDADES AISLADAS'}</text>
  </SceneFrame>
}
function ImmanentScene({expanded}){
  return <SceneFrame label="La promesa social de libertad se confronta con las condiciones materiales que la restringen">
    <g fill="none" stroke="#d3af74" strokeWidth="2"><path d="M320 75V275M267 275H373M165 127H475"/><path d="M165 127L120 213H210Z M475 127L430 213H520Z" fill="#40292b"/><circle cx="320" cy="127" r="13" fill="#a77e4b"/></g>
    <g fill="#dfc497" fontSize="16" textAnchor="middle"><text x="165" y="100">PROMESA</text><text x="475" y="100">REALIDAD</text></g>
    <g stroke="#e3c28a" strokeWidth="2.5" fill="none"><circle cx="165" cy="167" r="8"/><path d="M165 175V194M165 180L147 167M165 180L183 167M165 194L156 207M165 194L174 207"/><circle cx="475" cy="167" r="8"/><path d="M475 175V194M475 180L463 188M475 180L487 188M475 194L466 207M475 194L484 207"/>{[446,460,490,504].map(x=><path key={x} d={'M'+x+' 148V209'} stroke="#bf8075"/>)}</g>
    {expanded&&<g><path d="M320 110L308 146L328 161L309 183L331 207L320 240" stroke="#e3c28a" strokeWidth="3" fill="none"/><rect x="180" y="290" width="280" height="30" fill="#552d32" stroke="#b59061"/><text x="320" y="310" textAnchor="middle" fill="#f3e6ce" fontSize="15">CONTRADICCIÓN INMANENTE</text></g>}
  </SceneFrame>
}
function ConstellationScene({selected,expanded}){
  return <SceneFrame label={expanded?'Constelación dinámica de forma, expresión, sufrimiento, mercancía e historia alrededor de una obra':'Reducción de una obra a su condición de mercancía'}>
    <g stroke="#9b7650" fill="none">
      {constellationRelations.map(n=><path key={n.id} d={'M320 180L'+n.x+' '+n.y} opacity={expanded?1:n.id==='mercancia'?1:0.12} strokeWidth={selected===n.id?3:1.4}/>)}
      {expanded&&constellationRelations.map(n=>{const next=constellationRelations.find(item=>item.id===n.connectsTo);if(!next)return null;return <path key={n.id} d={'M'+n.x+' '+n.y+'L'+next.x+' '+next.y} stroke={selected===n.id||selected===next.id?'#e3c28a':'#88644c'} strokeDasharray="4 4" strokeWidth={selected===n.id||selected===next.id?2:1}/>})}
      <circle cx="320" cy="180" r="52" fill="#44272b" stroke="#d3af74" strokeWidth="2"/><circle cx="320" cy="180" r="43" strokeDasharray="2 4"/>
    </g>
    <text x="320" y="185" fill="#f3e6ce" fontSize="19" textAnchor="middle">OBRA</text>
    {constellationRelations.map(n=><g key={n.id} opacity={expanded||n.id==='mercancia'?1:.18}><rect x={n.x-59} y={n.y-18} width="118" height="36" rx="4" fill={selected===n.id?'#704249':'#342327'} stroke={selected===n.id?'#efd29e':'#b59061'}/><text x={n.x} y={n.y+5} textAnchor="middle" fontSize="15" fill="#f3e6ce">{n.label}</text></g>)}
  </SceneFrame>
}
const scenes={'no-identidad':ObjectScene,mediacion:MediationScene,'critica-inmanente':ImmanentScene,constelaciones:ConstellationScene}

export default function ExhibitionNegativeDialectics(){
  const [active,setActive]=useState('no-identidad')
  const [expanded,setExpanded]=useState(false)
  const [relation,setRelation]=useState('mercancia')
  const concept=dialecticConcepts.find(c=>c.id===active)??dialecticConcepts[0]
  const selected=constellationRelations.find(n=>n.id===relation)??constellationRelations[3]
  const Scene=scenes[concept.id]
  const action={'no-identidad':['Mostrar lo que excede al concepto','Volver a la clasificación'],mediacion:['Mostrar la relación constitutiva','Vista inicial'],'critica-inmanente':['Revelar la contradicción','Comparar de nuevo'],constelaciones:['Articular la constelación','Volver a una categoría']}
  function choose(id){setActive(id);setExpanded(false);setRelation('mercancia')}
  return <section className="art-expo-dialectic" aria-labelledby="dialectic-title">
    <p className="art-expo-eyebrow">Gabinete de la negatividad · Fundamentación metodológica</p>
    <h2 id="dialectic-title">Pensar sin clausurar la contradicción</h2>
    <p>La dialéctica negativa de Theodor W. Adorno cuestiona la reducción del objeto al concepto y rechaza imponer una reconciliación conceptual a contradicciones que siguen existiendo materialmente.</p>
    <aside className="art-expo-dialectic-attribution"><strong>Adorno: fundamento filosófico.</strong><p>Garrido de Anda (2025) es la fuente secundaria que reconstruye estos conceptos y procedimientos. Los ejemplos y las escenas son elaboraciones didácticas de esta investigación.</p></aside>
    <div className="art-expo-dialectic-choices" role="group" aria-label="Conceptos y procedimientos">
      {dialecticConcepts.map(c=><button key={c.id} type="button" aria-pressed={c.id===active} onClick={()=>choose(c.id)}><span>{c.roman}</span><strong>{c.title}</strong><small>{c.question}</small></button>)}
    </div>
    <article className="art-expo-dialectic-detail" data-concept={concept.id}>
      <div aria-live="polite"><p className="art-expo-eyebrow">{concept.roman} · {concept.title} · Garrido de Anda, pp. {concept.pages}</p><h3>{concept.question}</h3><p>{concept.definition}</p></div>
      <figure className="art-expo-figure"><Scene expanded={expanded} selected={relation}/><figcaption>Grabado vectorial original. Representación didáctica, no reproducción de una figura de Adorno.</figcaption></figure>
      <button className="art-expo-dialectic-action" type="button" aria-pressed={expanded} onClick={()=>setExpanded(x=>!x)}>{action[active][expanded?1:0]} {expanded?'↶':'→'}</button>
      {active==='constelaciones'&&expanded&&<div className="art-expo-constellation"><p className="art-expo-eyebrow">Explore las mediaciones</p><div className="art-expo-constellation-buttons" role="group" aria-label="Determinaciones de la obra">{constellationRelations.map(n=><button type="button" key={n.id} aria-pressed={relation===n.id} onClick={()=>setRelation(n.id)}>{n.label}</button>)}</div><div className="art-expo-constellation-reading" aria-live="polite" data-relation={selected.id}><strong>{selected.description}</strong><p>{selected.links}</p><small>Vínculo hipotético: debe justificarse en la obra concreta. El gráfico no es una explicación exhaustiva.</small></div></div>}
      <details className="art-expo-fold" key={concept.id}><summary>Aplicación a la investigación</summary><div><p>{concept.example}</p></div></details>
      <p className="art-expo-open-question">{concept.limit}</p>
    </article>
    <div className="art-expo-dialectic-synthesis"><p className="art-expo-eyebrow">Relación metodológica</p><h3>Dos procedimientos, una exigencia crítica</h3><div><article><h4>Crítica inmanente</h4><p>Reconstruir las propias pretensiones y determinaciones del objeto para hacer visibles sus contradicciones.</p></article><article><h4>Constelaciones</h4><p>Articular y revisar las mediaciones que permiten comprender esas contradicciones sin reducir la singularidad del objeto.</p></article></div><p>Son procedimientos relacionados, no pasos rígidos ni una fórmula de síntesis. La transformación material no equivale a la reconciliación en el pensamiento.</p><p className="art-expo-caption">Fuente secundaria: Garrido de Anda, E. T. (2025). Pensar lo no-idéntico. Protrepsis, 15(29), 145–158. <a href="https://doi.org/10.32870/prot.i29.504" target="_blank" rel="noreferrer">Consultar artículo.</a> El cotejo de las ediciones primarias queda como límite de la investigación.</p><Link className="art-expo-text-link" to={exhibitionRoute('doble-caracter')}>Del método a la estética →</Link></div>
  </section>
}
