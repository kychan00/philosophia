import { useState } from 'react'
import ExhibitionArtwork from './ExhibitionArtwork.jsx'
import { Link } from 'react-router'
import { exhibitionRoute, lechowskiScenes } from '../../../data/criticalArtExhibition.js'
import { artDefense } from '../../../data/criticalArtDefense.js'
import './ExhibitionLechowski.css'

// Grabado original: ciudad nocturna, voz, jardín y saxofón. Sin retratos ni arte ajeno.
function NightEngraving({active}){
  const lights=['injusticia','ambivalencia','melancolia','apertura']
  return <svg viewBox="0 0 680 384" role="img" aria-label="Alegoría de una ciudad nocturna, un jardín entre muros, un micrófono y un saxofón bajo luces de escenario" className="art-expo-jazz-engraving">
    <rect width="680" height="384" fill="#111820"/>
    <g stroke="#b99a69" fill="none" strokeWidth="1.4"><rect x="8" y="8" width="664" height="368"/><rect x="15" y="15" width="650" height="354"/>
      {[0,1].map(i=><g key={i} transform={i?'translate(680 0) scale(-1 1)':undefined}><path d="M25 95Q28 26 103 25Q60 40 47 65Q74 47 94 48Q74 74 49 83Q70 79 86 98Q52 94 25 122Z" fill="#b99a69" fillOpacity=".22"/><path d="M25 289Q28 358 103 359Q60 344 47 319Q74 337 94 336Q74 310 49 301Q70 305 86 286Q52 290 25 262Z" fill="#b99a69" fillOpacity=".22"/></g>)}
      <path d="M150 37Q340 0 530 37M150 347Q340 384 530 347"/>
      <path d="M42 330V92Q42 45 105 37M638 330V92Q638 45 575 37"/>
    </g>
    <circle cx="340" cy="75" r="25" fill="#d3c49f" opacity=".75"/><circle cx="352" cy="65" r="23" fill="#111820"/>
    {[105,195,265,415,485,575].map((x,i)=><circle key={x} cx={x} cy={45+(i%3)*12} r="1.7" fill="#d7bf91"/>)}
    <g fill="none" stroke="#70828e" strokeWidth="1.4" opacity=".55"><path d="M30 224H650M30 310H650"/>{[80,210,340,470,600].map(x=><path key={x} d={'M340 224L'+x+' 310'}/>)}</g>
    {lights.map((id,i)=><g key={id} opacity={active===id?1:.25}><path d={'M'+(100+160*i)+' 40L'+(35+160*i)+' 300H'+(165+160*i)+'Z'} fill={i===2?'#7798ae':'#c6a26f'} fillOpacity=".10"/><ellipse cx={100+160*i} cy="300" rx="63" ry="13" fill="#b99a69" fillOpacity=".14" stroke="#b99a69"/></g>)}
    <g className="art-expo-jazz-symbol" data-active={active==='injusticia'} stroke="#c7b28b" fill="#293640" strokeWidth="1.6">
      <path d="M48 292V167H83V292M83 292V124H122V292M122 292V194H155V292"/><path d="M91 124V109H113V124M58 167V151H74V167"/>
      {[144,169,194,219,244].map(y=><g key={y}><rect x="94" y={y} width="8" height="13" fill="#cb9e61"/><rect x="109" y={y} width="7" height="13" fill="#68808d"/></g>)}
      {[185,211,237,263].map(y=><rect key={y} x="58" y={y} width="10" height="12" fill="#68808d"/>)}
      <circle cx="130" cy="145" r="18" fill="#946e43"/><path d="M130 135V155M139 139H127Q121 139 121 144Q121 149 131 149Q138 149 138 154H123" fill="none"/>
    </g>
    <g className="art-expo-jazz-symbol" data-active={active==='ambivalencia'} fill="none" stroke="#bca17b" strokeWidth="2">
      <path d="M201 290V221H239V290M282 290V221H319V290" fill="#3a3035"/>
      {[230,250,270].map(y=><path key={y} d={'M202 '+y+'H238M283 '+y+'H318'}/>)}
      <path d="M260 291V183M260 248Q228 226 236 202Q261 211 260 248M260 235Q292 205 299 226Q285 241 260 248" stroke="#8b9b86" strokeWidth="3"/>
      <path d="M260 184C230 161 233 142 249 145Q260 147 260 162Q269 140 283 149Q297 168 260 184Z" fill="#7e3a45" stroke="#c39182"/>
      <path d="M260 180L253 171L265 160L260 150" stroke="#f0d7aa"/>
    </g>
    <g className="art-expo-jazz-symbol" data-active={active==='melancolia'} stroke="#d3c49f" strokeWidth="2.3" fill="none">
      <rect x="402" y="139" width="36" height="75" rx="17" fill="#465763"/>
      {[152,161,170,179,188,197].map(y=><path key={y} d={'M408 '+y+'H432'}/>)}
      <path d="M391 187V200Q391 229 420 229Q449 229 449 200V187M420 229V285M392 285H448"/>
      <path d="M371 168Q358 182 371 196M360 157Q336 181 360 207M467 168Q480 182 467 196M478 157Q502 181 478 207" stroke="#7798ae"/>
    </g>
    <g className="art-expo-jazz-symbol" data-active={active==='apertura'} stroke="#e1c395" strokeLinejoin="round" strokeWidth="2">
      <path d="M558 129Q541 117 550 102Q563 88 580 108L591 123L581 130L567 116Q559 108 555 116L573 147V242Q573 264 590 265Q610 266 610 245V202H631V246Q631 286 590 286Q551 285 551 245V147Z" fill="#997343"/>
      <path d="M605 201L636 186L641 204L613 219Z" fill="#c69c62"/>
      {[163,181,199,217].map(y=><circle key={y} cx="565" cy={y} r="4.5" fill="#24313a"/>)}
      <path d="M582 145Q607 134 614 112M597 150Q629 138 636 121" stroke="#8fa6b5" fill="none" strokeDasharray="3 5"/>
    </g>
    <g fill="#d7bf91" fontFamily="Georgia,serif" fontSize="13" textAnchor="middle"><text x="100" y="325">CIUDAD</text><text x="260" y="325">AFECTOS</text><text x="420" y="325">VOZ</text><text x="580" y="325">APERTURA</text></g>
  </svg>
}

export default function ExhibitionLechowski(){
  const [active,setActive]=useState('melancolia')
  const [layer,setLayer]=useState('forma')
  const scene=lechowskiScenes.find(s=>s.id===active)??lechowskiScenes[2]
  const layers=[['forma','Configuración formal',scene.form],['lectura','Lectura filosófica',scene.reading],['limite','Límite de la interpretación',scene.limit]]
  const current=layers.find(item=>item[0]===layer)??layers[0]
  const findings=artDefense.findings.filter(([title])=>scene.findings.includes(title))
  const video=artDefense.sources.find(([label])=>label==='Video oficial')?.[1]
  return <section className="art-expo-jazz" aria-labelledby="jazz-title">
    <p className="art-expo-eyebrow">Nocturno · Primer ejemplo artístico</p>
    <h2 id="jazz-title">Por amor al odio</h2>
    <p className="art-expo-jazz-credit">Rafael Lechowski y Glaç · versión jazz (2011, según la referencia de trabajo)</p>
    <p className="art-expo-jazz-lead">La contradicción social experimentada desde la intimidad: una voz áspera en una atmósfera melancólica.</p>
    <ExhibitionArtwork work="lechowski"/>
    <div className="art-expo-jazz-listen"><span aria-hidden="true">♫</span><div><strong>Escuchar la obra</strong><p>Enlace al video oficial. Sin reproducción automática ni cronometraje inventado.</p></div>{video&&<a href={video} target="_blank" rel="noreferrer">Abrir canción ↗</a>}</div>
    <figure className="art-expo-figure"><NightEngraving active={active}/><figcaption>Nocturno vectorial original. Ciudad, jardín, micrófono y saxofón son alegorías de la lectura propuesta, no imágenes del artista ni un registro literal de la grabación.</figcaption></figure>
    <div className="art-expo-jazz-scenes" role="group" aria-label="Escenas de la obra">{lechowskiScenes.map(s=><button key={s.id} type="button" aria-pressed={active===s.id} onClick={()=>{setActive(s.id);setLayer('forma')}}><span>{s.roman}</span><strong>{s.title}</strong><small>{s.subtitle}</small></button>)}</div>
    <article className="art-expo-jazz-detail" data-scene={scene.id}>
      <p className="art-expo-eyebrow">{scene.roman} · {scene.subtitle}</p><h3>{scene.title}</h3>
      <div className="art-expo-jazz-layers" role="group" aria-label="Capas del análisis">{layers.map(([id,label])=><button key={id} type="button" aria-pressed={layer===id} onClick={()=>setLayer(id)}>{label}</button>)}</div>
      <div className="art-expo-jazz-reading" data-layer={current[0]} aria-live="polite"><strong>{current[1]}</strong><p>{current[2]}</p></div>
      <details className="art-expo-fold" key={scene.id}><summary>Hallazgos del análisis previo ({findings.length})</summary><div>{findings.map(([title,body])=><article key={title}><h4>{title}</h4><p>{body}</p></article>)}</div></details>
    </article>
    <section className="art-expo-jazz-synthesis" aria-labelledby="jazz-synthesis"><p className="art-expo-eyebrow">Aplicación del doble carácter</p><h3 id="jazz-synthesis">La melancolía transforma la experiencia de la palabra</h3>
      <div className="art-expo-jazz-triptych"><article><h4>Mediación social</h4><p>Desigualdad, dinero y conflictos afectivos.</p></article><article><h4>Forma artística</h4><p>Contrastes poéticos y sonoros.</p></article><article><h4>Lectura propuesta</h4><p>La agresividad puede escucharse como vulnerabilidad.</p></article></div>
      <p className="art-expo-open-question">La potencia crítica es una posibilidad interpretativa, no una propiedad demostrada por la tristeza.</p>
      <details className="art-expo-fold"><summary>Fuentes y límites</summary><div><p>{artDefense.limits}</p><p>Fundamento: Teoría estética de Adorno; Garrido de Anda, pp. 150–153; Videira (2016), autonomía musical; Godoy, recepción estética y emociones difíciles. Los ocho hallazgos proceden del análisis de trabajo. Las descripciones musicales son observaciones aportadas, no una verificación independiente.</p></div></details>
      <Link className="art-expo-text-link" to={exhibitionRoute('nach')}>De la melancolía a la confrontación: Nach →</Link>
    </section>
  </section>
}
