import { useState } from 'react'
import ExhibitionArtwork from './ExhibitionArtwork.jsx'
import { Link } from 'react-router'
import { exhibitionRoute, nachScenes, musicalContrast } from '../../../data/criticalArtExhibition.js'
import { defenseGuide } from '../../../data/criticalArtDefenseGuide.js'
import './ExhibitionNach.css'

function IndustrialEngraving({active}){
  return <svg viewBox="0 0 680 384" role="img" aria-label="Grabado alegórico industrial: engranajes y ciudad, marioneta suspendida, megáfono y una puerta abierta hacia la luz" className="art-expo-nach-engraving">
    <rect width="680" height="384" fill="#21191a"/>
    <g stroke="#c2a172" fill="none" strokeWidth="1.4"><rect x="8" y="8" width="664" height="368"/><rect x="15" y="15" width="650" height="354"/>
      {[0,1].map(i=><g key={i} transform={i?'translate(680 0) scale(-1 1)':undefined}><path d="M25 91Q27 26 102 25Q62 40 48 65Q73 45 96 49Q77 73 49 83Q71 79 86 100Q52 94 25 123Z" fill="#b18b58" fillOpacity=".25"/><path d="M25 293Q27 358 102 359Q62 344 48 319Q73 339 96 335Q77 311 49 301Q71 305 86 284Q52 290 25 261Z" fill="#b18b58" fillOpacity=".25"/></g>)}
      <path d="M45 317H635M45 325H635M150 42Q340 5 530 42M150 344Q340 379 530 344"/>
      {[100,260,420,580].map(x=><g key={x} transform={'translate('+x+' 0)'}><path d="M-70 310V125Q-70 82 0 57Q70 82 70 125V310M-62 306V126Q-62 87 0 65Q62 87 62 126V306"/><circle cy="82" r="6" fill="#b18b58"/></g>)}
    </g>
    <g className="art-expo-nach-symbol" data-active={active==='progreso'} fill="none" stroke="#e4c799" strokeWidth="2" transform="translate(100 188)">
      <g fill="#624039"><path d="M-52 91V17L-25 0V17L2 0V17H49V91Z"/><path d="M-42 9V-52H-26V0M29 17V-65H43V17"/></g>
      {[-35,-6,24].map(x=><g key={x} fill="#bc8b51"><rect x={x} y="33" width="12" height="14"/><rect x={x} y="59" width="12" height="14"/></g>)}
      <g transform="translate(0 -48)"><circle r="31" fill="#825541"/><circle r="18" fill="#281d1d"/>{Array.from({length:8},(_,i)=><rect key={i} x="-5" y="-39" width="10" height="12" fill="#825541" transform={'rotate('+(45*i)+')'}/>)}</g>
    </g>
    <g className="art-expo-nach-symbol" data-active={active==='libertad'} transform="translate(260 190)" stroke="#e4c799" strokeWidth="2" fill="none">
      <path d="M-52 -74H52M0 -74V-49M-37 -74L-44 -7M37 -74L44 -7M-18 -74L-24 82M18 -74L24 82" stroke="#b38579"/>
      <circle cy="-28" r="16" fill="#735448"/><path d="M0 -12V39M0 0L-44 -7M0 0L44 -7M0 39L-24 82M0 39L24 82" strokeWidth="5" strokeLinecap="round"/>
      <circle cx="-44" cy="-7" r="4" fill="#e4c799"/><circle cx="44" cy="-7" r="4" fill="#e4c799"/>
      <path d="M-35 94H35" stroke="#b38579" strokeDasharray="4 4"/>
    </g>
    <g className="art-expo-nach-symbol" data-active={active==='voz'} transform="translate(420 190)" stroke="#e4c799" strokeWidth="2.5" strokeLinejoin="round" fill="none">
      <path d="M-52 -16L-16 -16L48 -50V43L-16 12H-52Z" fill="#8a493e"/>
      <path d="M-34 12L-25 57H-8L-16 12Z" fill="#ab7956"/><path d="M48 -50V43M-16 -16V12"/>
      <path d="M53 -24L67 -33M55 -2H73M53 20L67 29" stroke="#e6b77d"/>
      <path d="M-49 82L-27 67L-13 78L5 58L24 74L46 59" stroke="#b38579"/>
    </g>
    <g className="art-expo-nach-symbol" data-active={active==='chaplin'} transform="translate(580 191)" stroke="#e4c799" strokeWidth="2" fill="none">
      <path d="M-44 98V-31Q-44 -66 0 -78Q44 -66 44 -31V98Z" fill="#453130"/>
      <path d="M-31 92V-27Q-31 -48 0 -59Q31 -48 31 -27V92Z" fill="#c6a674" fillOpacity=".3"/>
      <path d="M-31 -28L-54 -11V85L-31 92Z" fill="#6d453b"/><circle cx="-39" cy="32" r="3" fill="#e4c799"/>
      <path d="M0 -35V40M-27 1H27M-20 -22L20 24M20 -22L-20 24" stroke="#f2d5a2"/>
      <path d="M-27 93L-53 109M27 93L53 109" stroke="#c6a674"/>
    </g>
    <g fill="#e0c49a" fontFamily="Georgia,serif" fontSize="14" textAnchor="middle"><text x="100" y="305">PROGRESO</text><text x="260" y="305">CONTROL</text><text x="420" y="305">DENUNCIA</text><text x="580" y="305">LIBERTAD</text></g>
  </svg>
}

export default function ExhibitionNach(){
  const [active,setActive]=useState('progreso')
  const [layer,setLayer]=useState('forma')
  const [compare,setCompare]=useState('nach')
  const scene=nachScenes.find(s=>s.id===active)??nachScenes[0]
  const contrast=musicalContrast.find(c=>c.id===compare)??musicalContrast[1]
  const layers=[['social','Mediación social',scene.social],['forma','Configuración formal',scene.form],['lectura','Lectura filosófica',scene.reading],['limite','Límites',scene.limit]]
  const current=layers.find(item=>item[0]===layer)??layers[1]
  const song=defenseGuide.scope.examples.find(([title])=>title.startsWith('Esclavos del destino'))
  return <section className="art-expo-nach" aria-labelledby="nach-title">
    <p className="art-expo-eyebrow">Grabado industrial · Segundo ejemplo musical</p>
    <h2 id="nach-title">Esclavos del destino</h2>
    <p className="art-expo-nach-credit">Nach · Un día en suburbia · 2008</p>
    <p className="art-expo-nach-lead">La contradicción social expresada desde la indignación y la confrontación. El progreso y la libertad son puestos frente a sus propias promesas.</p>
    <ExhibitionArtwork work="nach"/>
    <div className="art-expo-nach-listen"><div><strong>Escuchar la obra</strong><p>Enlace externo a la canción, sin reproducción automática.</p></div>{song&&<a href={song[2]} target="_blank" rel="noreferrer">Abrir canción ↗</a>}</div>
    <figure className="art-expo-figure"><IndustrialEngraving active={active}/><figcaption>Grabado vectorial original: fábrica, marioneta, megáfono y puerta abierta. Las imágenes son alegorías interpretativas, no documentación de hechos ni reproducciones de la portada.</figcaption></figure>
    <div className="art-expo-nach-scenes" role="group" aria-label="Escenas de Esclavos del destino">{nachScenes.map(s=><button key={s.id} type="button" aria-pressed={active===s.id} onClick={()=>{setActive(s.id);setLayer('forma')}}><span>{s.roman}</span><strong>{s.title}</strong><small>{s.subtitle}</small></button>)}</div>
    <article className="art-expo-nach-detail" data-scene={scene.id}><p className="art-expo-eyebrow">{scene.roman} · {scene.subtitle}</p><h3>{scene.title}</h3>
      <div className="art-expo-nach-layers" role="group" aria-label="Capas de interpretación">{layers.map(([id,label])=><button key={id} type="button" aria-pressed={layer===id} onClick={()=>setLayer(id)}>{label}</button>)}</div>
      <div className="art-expo-nach-reading" data-layer={current[0]} aria-live="polite"><strong>{current[1]}</strong><p>{current[2]}</p></div>
    </article>
    <section className="art-expo-nach-contrast" aria-labelledby="nach-contrast"><p className="art-expo-eyebrow">Dos caras de una misma moneda</p><h3 id="nach-contrast">Melancolía e indignación</h3><p>Dos configuraciones expresivas diferentes de tensiones sociales. No son dos grados de una misma escala de criticidad.</p>
      <div className="art-expo-nach-compare-buttons" role="group" aria-label="Contrastar las dos canciones">{musicalContrast.map(c=><button key={c.id} type="button" onClick={()=>setCompare(c.id)} aria-pressed={compare===c.id}><span>{c.artist}</span><strong>{c.affect}</strong></button>)}</div>
      <article className="art-expo-nach-comparison" data-example={contrast.id} aria-live="polite"><h4>{contrast.title}</h4><div className="art-expo-nach-triptych"><article><h5>Mediación social</h5><p>{contrast.social}</p></article><article><h5>Forma</h5><p>{contrast.form}</p></article><article><h5>Lectura propuesta</h5><p>{contrast.reading}</p></article></div></article>
      <p className="art-expo-open-question">La forma importa: ni la tristeza ni la contundencia de la denuncia garantizan negatividad estética.</p><Link className="art-expo-text-link" to={exhibitionRoute('lechowski')}>Volver al nocturno de Lechowski ←</Link>
    </section>
    <section className="art-expo-nach-context" aria-labelledby="nach-context"><h3 id="nach-context">Chaplin: una memoria de la libertad</h3><p>La letra reelabora el discurso final de El gran dictador (1940) al inicio y al cierre. Esta relación intertextual conecta la crítica del progreso y de la dominación con una apelación a la libertad. No debe confundirse con Tiempos modernos (1936), que tendrá su propio capítulo.</p><a href="https://www.charliechaplin.com/en/articles/29-the-final-speech-from-the-great-dictator-ThislinkistheentirespeechthatChaplingavefrom" target="_blank" rel="noreferrer">Consultar el discurso de Chaplin ↗</a>
      <details className="art-expo-fold" open><summary>Precaución crítica: denuncia, verdad y forma</summary><div><p>Las afirmaciones conspirativas de la letra no se aceptan como hechos. En particular, la atribución intencional del origen del VIH contradice la evidencia científica sobre su origen zoonótico. Tampoco se toman las analogías históricas extremas como equivalencias verificadas.</p><p><a href="https://pubmed.ncbi.nlm.nih.gov/22229120/" target="_blank" rel="noreferrer">Sharp y Hahn (2011), Origins of HIV and the AIDS Pandemic ↗</a></p><p>Este límite no cancela de antemano una lectura estética: exige distinguir contenido, verdad de las afirmaciones y configuración formal.</p></div></details>
      <details className="art-expo-fold"><summary>Fundamento y alcance</summary><div><p>Lectura propia de la letra aportada y del planteamiento de la defensa, desde Adorno, la crítica inmanente reconstruida por Garrido de Anda (2025), y las lecturas de Flores Ledesma y Videira sobre compromiso y autonomía musical. No hay transcripción completa de la letra, cotejo independiente del audio, cronometraje ni demostración de efectos políticos.</p></div></details>
      <Link className="art-expo-text-link" to={exhibitionRoute('guernica')}>De la música a la pintura: Guernica →</Link>
    </section>
  </section>
}
