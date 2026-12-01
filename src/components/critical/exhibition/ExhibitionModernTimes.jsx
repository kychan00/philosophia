import { useState } from 'react'
import ExhibitionArtwork from './ExhibitionArtwork.jsx'
import { Link } from 'react-router'
import { exhibitionRoute } from '../../../data/criticalArtExhibition.js'
import { modernTimesScenes, modernTimesSources } from '../../../data/criticalArtModernTimes.js'
import './ExhibitionModernTimes.css'

// Alegoría original: no reproduce fotogramas, carteles ni el retrato de Chaplin.
function Gear({x,y,r}){
  return <g transform={'translate('+x+' '+y+')'} stroke="#cfb783" fill="#373b3d" strokeWidth="2">
    {Array.from({length:12},(_,i)=><rect key={i} x={-r*.14} y={-r-8} width={r*.28} height="12" transform={'rotate('+i*30+')'}/>)}
    <circle r={r}/><circle r={r*.64} fill="#171c20"/><circle r={r*.16} fill="#b8a170"/>
    {[0,90,180,270].map(a=><path key={a} d={'M0 '+(-r*.64)+'V'+(-r*.16)} transform={'rotate('+a+')'} strokeWidth="5"/>)}
  </g>
}
function Worker({x,y}){
  return <g transform={'translate('+x+' '+y+')'} stroke="#e3d6ba" strokeWidth="5" strokeLinecap="round" fill="none"><circle cy="-43" r="12" fill="#b6a58b" strokeWidth="2"/><path d="M0 -30V5M0 -19L-21 -1M0 -19L24 -9M0 5L-14 32M0 5L18 32"/></g>
}
function IndustrialEngraving({active}){
  const ids=['cadena','comida','engranajes','camino']
  return <svg className="art-expo-modern-engraving" viewBox="0 0 640 336" role="img" aria-label="Alegoría original en cuatro cuadros: cadena de producción, alimentación mecánica, engranajes y dos personas ante un camino abierto">
    <rect width="640" height="336" fill="#14181b"/>
    <g stroke="#bda574" fill="none"><rect x="9" y="9" width="622" height="318"/><rect x="16" y="16" width="608" height="304"/><path d="M25 30Q50 55 82 30M615 30Q590 55 558 30M25 306Q50 281 82 306M615 306Q590 281 558 306"/></g>
    {Array.from({length:18},(_,i)=><g key={i} fill="#a28e66" opacity=".55"><rect x={39+i*32} y="20" width="14" height="6" rx="1"/><rect x={39+i*32} y="310" width="14" height="6" rx="1"/></g>)}
    {ids.map((id,i)=><g key={id} data-active={active===id} className="art-expo-modern-panel" transform={'translate('+(34+(i%2)*292)+' '+(38+Math.floor(i/2)*133)+')'}>
      <rect width="280" height="124" rx="3" fill="#252a2e" stroke={active===id?'#f3d99d':'#806f54'} strokeWidth={active===id?3:1}/>
      {i===0&&<g><path d="M10 83H269V103H10Z" fill="#454b4e" stroke="#aa9670"/>{[35,80,125,170,215,255].map(x=><circle key={x} cx={x} cy="93" r="6" fill="#14181b" stroke="#bbab88"/>)}<Worker x={130} y={52}/>{[47,90,188,231].map(x=><rect key={x} x={x} y="69" width="24" height="12" fill="#bdac8c"/>)}<path d="M190 35H245L233 26M245 35L233 44" stroke="#e2c58a" fill="none" strokeWidth="2"/></g>}
      {i===1&&<g><Worker x={88} y={70}/><path d="M123 95H258M135 95V112M246 95V112" stroke="#c2ae86" strokeWidth="4"/><rect x="194" y="27" width="55" height="65" fill="#454b4e" stroke="#c2ae86"/><path d="M220 38L160 37L126 58" stroke="#d9bf86" strokeWidth="7" fill="none"/><circle cx="157" cy="69" r="12" fill="none" stroke="#e0d0af" strokeWidth="3"/><path d="M120 29L129 12M135 37L152 28" stroke="#b77964" strokeWidth="2"/></g>}
      {i===2&&<g><Gear x={74} y={62} r={40}/><Gear x={199} y={59} r={47}/><Worker x={137} y={77}/></g>}
      {i===3&&<g><circle cx="220" cy="30" r="13" fill="#e6cb8d"/><path d="M10 66L67 36L110 65L165 29L216 64L270 48V116H10Z" fill="#465055"/><path d="M135 61L98 116H211L149 61Z" fill="#ad9979"/><Worker x={134} y={79}/><g transform="translate(28 8) scale(.9)"><Worker x={145} y={79}/></g></g>}
    </g>)}
  </svg>
}
const layers=[['forma','Configuración formal'],['lectura','Lectura filosófica'],['limite','Límite de la interpretación']]
const layerFields={forma:'form',lectura:'reading',limite:'limit'}
export default function ExhibitionModernTimes(){
  const [active,setActive]=useState('cadena')
  const [layer,setLayer]=useState('forma')
  const scene=modernTimesScenes.find(s=>s.id===active)??modernTimesScenes[0]
  return <section className="art-expo-modern" aria-labelledby="modern-title">
    <p className="art-expo-eyebrow">Cine industrial · Cuarto ejemplo artístico</p>
    <h2 id="modern-title">Tiempos modernos</h2>
    <p className="art-expo-modern-credit">Charles Chaplin · 1936 · Modern Times</p>
    <p className="art-expo-modern-lead">Cuando el ritmo de la producción se impone al cuerpo, la risa puede volver visible una contradicción que parecía normal.</p>
    <ExhibitionArtwork work="tiempos-modernos"/>
    <figure className="art-expo-figure"><IndustrialEngraving active={active}/><figcaption>Grabado vectorial original: cuatro alegorías de las escenas. No son fotogramas ni una reproducción de la imagen del actor. Seleccione un cuadro para estudiar su configuración.</figcaption></figure>
    <div className="art-expo-modern-scenes" role="group" aria-label="Escenas de Tiempos modernos">{modernTimesScenes.map(s=><button key={s.id} type="button" aria-pressed={active===s.id} onClick={()=>{setActive(s.id);setLayer('forma')}}><span>{s.roman}</span><strong>{s.title}</strong><small>{s.subtitle}</small></button>)}</div>
    <article className="art-expo-modern-detail" data-scene={scene.id}>
      <p className="art-expo-eyebrow">{scene.roman} · {scene.subtitle}</p><h3>{scene.title}</h3>
      <div className="art-expo-modern-observation"><strong>Descripción narrativa cotejada</strong><p>{scene.observation}</p></div>
      <div className="art-expo-modern-layers" role="group" aria-label="Capas del análisis">{layers.map(([id,label])=><button key={id} type="button" aria-pressed={layer===id} onClick={()=>setLayer(id)}>{label}</button>)}</div>
      <div className="art-expo-modern-reading" data-layer={layer} aria-live="polite"><strong>{layers.find(([id])=>id===layer)?.[1]}</strong><p>{scene[layerFields[layer]]}</p></div>
    </article>
    <section className="art-expo-modern-synthesis" aria-labelledby="modern-synthesis"><p className="art-expo-eyebrow">Aplicación del doble carácter</p><h3 id="modern-synthesis">La comedia no borra la contradicción</h3>
      <div className="art-expo-modern-triptych"><article><h4>Mediación social</h4><p>Trabajo industrial, desempleo y precariedad en el contexto de los años treinta.</p></article><article><h4>Autonomía estética</h4><p>Pantomima, repetición, montaje y exageración corporal reorganizan esos materiales en una forma cinematográfica.</p></article><article><h4>Potencia crítica posible</h4><p>El gag permite experimentar como absurda la subordinación que la eficiencia presenta como normal. La risa no equivale por sí sola a resistencia.</p></article></div>
      <p className="art-expo-open-question">Guernica configura el sufrimiento mediante la fragmentación y el dramatismo; Chaplin, mediante la comedia corporal. No se jerarquizan las obras por la emoción que suscitan.</p>
      <details className="art-expo-fold"><summary>Fuentes, método y límites</summary><div><p>Fuente primaria: Chaplin, C. (Director). (1936). <em>Modern Times</em> [Película]. Descripciones cotejadas con fichas y comentarios externos; falta visionado sistemático con minutaje. Lectura filosófica propia a partir de la defensa del tema, Adorno (Teoría estética), Garrido de Anda y Prestifilippo. No se atribuye a Chaplin una teoría adorniana ni se presupone que Adorno analizara estas escenas.</p>{modernTimesSources.map(s=><p key={s.url}><a href={s.url} target="_blank" rel="noreferrer">{s.label} ↗</a> — {s.role}</p>)}</div></details>
      <Link className="art-expo-text-link" to={exhibitionRoute('sintesis')}>De la comedia a la síntesis de los cuatro ejemplos →</Link>
    </section>
  </section>
}
