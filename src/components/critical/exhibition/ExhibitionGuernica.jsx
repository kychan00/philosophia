import { useState } from 'react'
import ExhibitionArtwork from './ExhibitionArtwork.jsx'
import { Link } from 'react-router'
import { exhibitionRoute } from '../../../data/criticalArtExhibition.js'
import { guernicaScenes, guernicaSources } from '../../../data/criticalArtGuernica.js'
import './ExhibitionGuernica.css'

// Alegorías geométricas originales, no una copia, calco o reconstrucción de Guernica.
function FracturedGallery({active}){
  const frames=[['historia',36],['grisalla',204],['fragmentacion',372],['composicion',540]]
  return <svg viewBox="0 0 720 340" role="img" aria-label="Cuatro grabados originales: un pliego histórico, una escala de grises, un mosaico fracturado y un marco con tensiones diagonales" className="art-expo-guernica-engraving">
    <rect width="720" height="340" fill="#141414"/>
    <g fill="none" stroke="#b1a389"><rect x="9" y="9" width="702" height="322"/><rect x="15" y="15" width="690" height="310"/><path d="M25 72Q25 25 72 25M648 25Q695 25 695 72M25 268Q25 315 72 315M648 315Q695 315 695 268"/><path d="M230 32H490M230 308H490"/></g>
    {frames.map(([id,x],i)=><g key={id} transform={'translate('+x+' 70)'} className="art-expo-guernica-symbol" data-active={id===active}>
      <rect width="144" height="200" fill="#252525" stroke={id===active?'#f0d7ad':'#999'} strokeWidth={id===active?3:1}/>
      <rect x="7" y="7" width="130" height="186" fill="none" stroke="#777"/>
      <circle cx="72" cy="25" r="12" fill="#363636" stroke="#b1a389"/>
      <text x="72" y="29" textAnchor="middle" fontSize="12" fill="#fff" fontFamily="Georgia,serif">{['I','II','III','IV'][i]}</text>
      {id==='historia'&&<g stroke="#d5d5d5" strokeWidth="2"><path d="M34 63H110V161H34Z" fill="#999"/><path d="M42 75H100M42 83H100M42 126H100M42 137H100M42 148H85" fill="none"/><rect x="43" y="94" width="57" height="22" fill="#292929"/><path d="M48 111L62 100L73 109L91 98" fill="none"/></g>}
      {id==='grisalla'&&<g>{['#eee','#bcbcbc','#888','#515151','#222'].map((fill,j)=><rect key={fill} x={24+j*19} y="67" width="18" height="94" fill={fill} stroke="#aaa" strokeWidth=".5"/>)}<path d="M24 175H120" stroke="#ddd"/></g>}
      {id==='fragmentacion'&&<g stroke="#161616" strokeWidth="3"><path d="M22 66L75 57L58 108L23 100Z" fill="#ddd"/><path d="M82 60L120 83L104 119L63 108Z" fill="#777"/><path d="M22 112L53 116L78 168L23 155Z" fill="#999"/><path d="M64 119L103 126L119 166L87 174Z" fill="#e3e3e3"/></g>}
      {id==='composicion'&&<g stroke="#bdbdbd" fill="none" strokeWidth="2"><rect x="23" y="62" width="98" height="109"/><path d="M23 62L121 171M121 62L23 171M23 119H121M72 62V171"/><circle cx="72" cy="119" r="18" fill="#777"/><path d="M48 86L65 103M96 151L80 135" strokeWidth="5"/></g>}
      <text x="72" y="220" fill="#e6ddcd" fontSize="12" textAnchor="middle" fontFamily="Georgia,serif">{['HISTORIA','GRISALLA','FRACTURA','TENSIÓN'][i]}</text>
    </g>)}
  </svg>
}

export default function ExhibitionGuernica(){
  const [active,setActive]=useState('historia')
  const [layer,setLayer]=useState('forma')
  const scene=guernicaScenes.find(s=>s.id===active)??guernicaScenes[0]
  const layers=[['forma','Configuración formal',scene.form],['lectura','Lectura filosófica',scene.reading],['limite','Límite de la interpretación',scene.limit]]
  const current=layers.find(item=>item[0]===layer)??layers[0]
  return <section className="art-expo-guernica" aria-labelledby="guernica-title">
    <p className="art-expo-eyebrow">Galería de la fractura · Tercer ejemplo artístico</p>
    <h2 id="guernica-title">Guernica</h2>
    <p className="art-expo-guernica-credit">Pablo Picasso · 1937 · pintura al óleo</p>
    <p className="art-expo-guernica-lead">De la violencia histórica a una forma pictórica que no se reduce a narrarla. ¿Cómo se hace visible el sufrimiento sin convertirlo en una explicación que lo agote?</p>
    <ExhibitionArtwork work="guernica"/>
    <aside className="art-expo-guernica-source"><div><strong>Mirar la obra antes de interpretarla</strong><p>La ficha del museo permite ampliar la consulta. Los grabados siguientes explican operaciones formales.</p></div><a href={guernicaSources[0].url} target="_blank" rel="noreferrer">Ver obra original ↗</a></aside>
    <figure className="art-expo-figure"><FracturedGallery active={active}/><figcaption>Políptico vectorial original: cuatro operaciones de lectura, no cuatro partes del cuadro. La selección destaca una alegoría sin ocultar el resto.</figcaption></figure>
    <div className="art-expo-guernica-scenes" role="group" aria-label="Perspectivas de análisis">{guernicaScenes.map(s=><button key={s.id} type="button" aria-pressed={active===s.id} onClick={()=>{setActive(s.id);setLayer('forma')}}><span>{s.roman}</span><strong>{s.title}</strong><small>{s.subtitle}</small></button>)}</div>
    <article className="art-expo-guernica-detail" data-scene={scene.id}>
      <p className="art-expo-eyebrow">{scene.roman} · {scene.subtitle}</p><h3>{scene.title}</h3>
      <div className="art-expo-guernica-observation" aria-live="polite"><strong>Punto de partida documentado u observable</strong><p>{scene.observation}</p></div>
      <div className="art-expo-guernica-layers" role="group" aria-label="Capas del análisis">{layers.map(([id,label])=><button key={id} type="button" aria-pressed={layer===id} onClick={()=>setLayer(id)}>{label}</button>)}</div>
      <div className="art-expo-guernica-reading" data-layer={current[0]} aria-live="polite"><strong>{current[1]}</strong><p>{current[2]}</p></div>
    </article>
    <section className="art-expo-guernica-synthesis" aria-labelledby="guernica-synthesis">
      <p className="art-expo-eyebrow">Aplicación del doble carácter</p><h3 id="guernica-synthesis">La historia no se limita a estar representada: se configura</h3>
      <div className="art-expo-guernica-triptych"><article><h4>Mediación social</h4><p>Guerra, encargo republicano y circulación pública.</p></article><article><h4>Autonomía relativa</h4><p>Grisalla, fragmentación y composición articulan una experiencia específicamente pictórica.</p></article><article><h4>Potencia crítica posible</h4><p>La forma hace perceptible el sufrimiento sin presentar el antagonismo como resuelto.</p></article></div>
      <p className="art-expo-open-question">En pocas palabras: conocer la historia explica por qué surge la obra; mirar cómo está hecha permite investigar qué experiencia produce. Ninguna de las dos perspectivas basta sola.</p>
      <details className="art-expo-fold"><summary>Fuentes y límites de la lectura</summary><div><p>Base: planteamiento de la defensa, protocolo y reconstrucción del doble carácter en Teoría estética de Adorno; Prestifilippo y Arroyo, según la bibliografía del proyecto. Los comentarios filosóficos son aplicaciones propias, no citas ni intenciones atribuidas a Picasso. El caso ilustra la hipótesis: no prueba efectos políticos ni sustituye una investigación de recepción.</p><ul>{guernicaSources.map(s=><li key={s.url}><a href={s.url} target="_blank" rel="noreferrer">{s.label} ↗</a></li>)}</ul></div></details>
      <Link className="art-expo-text-link" to={exhibitionRoute('tiempos-modernos')}>De la fragmentación a la comedia: Tiempos modernos →</Link>
    </section>
  </section>
}
