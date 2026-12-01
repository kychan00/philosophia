import { useState } from 'react'
import { Link } from 'react-router'
import { exhibitionRoute } from '../../../data/criticalArtExhibition.js'
import { defenseGuide } from '../../../data/criticalArtDefenseGuide.js'
import { synthesisExamples, synthesisLenses, synthesisThreads } from '../../../data/criticalArtSynthesis.js'
import './ExhibitionSynthesis.css'

// Cuatro símbolos propios. No se reproducen portadas, cuadros ni fotogramas.
function MedallionSymbol({id}){
  if(id==='lechowski')return <g stroke="#c2d2dc" strokeWidth="2" fill="none"><path d="M-24 -24Q-39 -42 -19 -47Q-4 -49 5 -34L-3 -28Q-17 -43 -21 -36L-9 -8V25Q-9 43 7 43Q24 43 24 25V4H40V25Q40 58 7 58Q-25 58 -25 26V-7Z" fill="#8f7756"/><path d="M22 4L44 -8L49 6L27 17Z" fill="#bfa475"/>{[1,13,25].map(y=><circle key={y} cx="-17" cy={y} r="3" fill="#263441"/>)}</g>
  if(id==='nach')return <g stroke="#e0b397" strokeWidth="2.5" fill="none"><path d="M-42 -12H-12L37 -42V39L-12 12H-42Z" fill="#8b453e"/><path d="M-29 12L-21 49H-6L-12 12Z" fill="#a67655"/><path d="M43 -23L55 -33M44 -1H59M43 21L55 31M-12 -12V12"/></g>
  if(id==='guernica')return <g stroke="#d5d1c5" strokeWidth="2" fill="none"><path d="M-49 42L-48 -35L-10 -45L8 -10L-20 7L5 42Z" fill="#686966"/><path d="M8 -10L31 -42L49 -18L36 11L49 42L5 42L-20 7Z" fill="#a9a8a2"/><path d="M-48 -35L-20 7L-49 42M-10 -45L5 42M31 -42L36 11L5 42M8 -10L49 -18" stroke="#f0ede5"/></g>
  return <g stroke="#dbc18d" strokeWidth="2" fill="none"><circle r="32" fill="#7e6444"/>{Array.from({length:8},(_,i)=><rect key={i} x="-6" y="-43" width="12" height="14" fill="#7e6444" transform={'rotate('+(i*45)+')'}/>)}<circle r="19" fill="#2e2625"/><circle cy="-6" r="7"/><path d="M0 1V14M0 5L-12 -4M0 5L12 -4M0 14L-8 23M0 14L8 23"/></g>
}
function Gallery({active}){
  const positions=[[145,108],[535,108],[145,300],[535,300]]
  return <svg viewBox="0 0 680 408" className="art-expo-synthesis-engraving" role="img" aria-label="Cuatro medallones: saxofón, megáfono, fragmentos geométricos y engranaje. Se relacionan con el doble carácter del arte; no representan una jerarquía.">
    <rect width="680" height="408" fill="#1b1517"/>
    <g fill="none" stroke="#b28c5b"><rect x="8" y="8" width="664" height="392"/><rect x="16" y="16" width="648" height="376"/>{[0,1].map(i=><g key={i} transform={i?'translate(680 0) scale(-1 1)':undefined}><path d="M26 92Q28 29 102 26Q60 42 48 66Q72 48 94 48Q78 74 47 82Q71 82 87 101Q48 92 26 122Z" fill="#b28c5b" fillOpacity=".2"/><path d="M26 316Q28 379 102 382Q60 366 48 342Q72 360 94 360Q78 334 47 326Q71 326 87 307Q48 316 26 286Z" fill="#b28c5b" fillOpacity=".2"/></g>)}<path d="M235 28Q340 4 445 28M235 380Q340 404 445 380"/></g>
    {synthesisExamples.map((e,i)=>{const [x,y]=positions[i];return <g key={e.id} opacity={active===e.id?1:.52}><path d={'M'+x+' '+y+'Q340 '+y+' 340 204'} fill="none" stroke={e.accent} strokeDasharray={active===e.id?undefined:'3 5'} strokeWidth={active===e.id?3:1.4}/><g transform={'translate('+x+' '+y+')'}><circle r="75" fill="#322325" stroke={e.accent} strokeWidth="2"/><circle r="67" fill="none" stroke="#b28c5b" strokeDasharray="2 5"/><MedallionSymbol id={e.id}/></g></g>})}
    <g><circle cx="340" cy="204" r="76" fill="#42272d" stroke="#e0be87" strokeWidth="2"/><circle cx="340" cy="204" r="68" fill="none" stroke="#b28c5b" strokeDasharray="2 4"/><path d="M340 153L333 175L350 191L329 209L347 227L340 255" stroke="#e0be87" strokeWidth="3" fill="none"/><text x="340" y="139" fill="#e0be87" fontSize="12" textAnchor="middle">FORMA Y SOCIEDAD</text><text x="340" y="283" fill="#e0be87" fontSize="12" textAnchor="middle">TENSIÓN ABIERTA</text></g>
  </svg>
}
export default function ExhibitionSynthesis(){
  const [active,setActive]=useState('lechowski')
  const [lensId,setLensId]=useState('form')
  const example=synthesisExamples.find(e=>e.id===active)??synthesisExamples[0]
  const lens=synthesisLenses.find(l=>l.id===lensId)??synthesisLenses[1]
  return <section className="art-expo-synthesis" aria-labelledby="synthesis-title">
    <p className="art-expo-eyebrow">Galería de las correspondencias · Cuatro obras, una pregunta</p>
    <h2 id="synthesis-title">La contradicción no tiene una sola forma</h2>
    <p className="art-expo-synthesis-lead">Melancolía, confrontación, fragmentación y comedia: modos distintos de elaborar estéticamente tensiones sociales. No son cuatro grados de criticidad, sino cuatro posibilidades que nos permiten volver a la hipótesis.</p>
    <figure className="art-expo-figure"><Gallery active={active}/><figcaption>Grabado vectorial original: saxofón, megáfono, figuras geométricas y engranaje. Los símbolos remiten a los ejemplos; no reproducen las obras ni forman una constelación exhaustiva de Adorno.</figcaption></figure>
    <div className="art-expo-synthesis-choices" role="group" aria-label="Seleccionar obra">{synthesisExamples.map(e=><button key={e.id} type="button" aria-pressed={active===e.id} onClick={()=>setActive(e.id)} style={{'--work-accent':e.accent}}><small>{e.medium}</small><strong>{e.title}</strong><span>{e.affect}</span></button>)}</div>
    <article className="art-expo-synthesis-focus" data-work={example.id} aria-live="polite"><p className="art-expo-eyebrow">{example.author}</p><h3>{example.title}</h3><div className="art-expo-synthesis-focus-grid">{synthesisLenses.map(l=><div key={l.id}><h4>{l.label}</h4><p>{example[l.id]}</p></div>)}</div><Link className="art-expo-text-link" to={exhibitionRoute(example.id)}>Volver al ejemplo →</Link></article>
    <section className="art-expo-synthesis-section" aria-labelledby="synthesis-comparison"><p className="art-expo-eyebrow">Mesa de comparación</p><h3 id="synthesis-comparison">La misma pregunta en cuatro obras</h3>
      <div className="art-expo-synthesis-lenses" role="group" aria-label="Criterios de comparación">{synthesisLenses.map(l=><button key={l.id} type="button" aria-pressed={lensId===l.id} onClick={()=>setLensId(l.id)}>{l.label}</button>)}</div>
      <div className="art-expo-synthesis-matrix" data-lens={lens.id} aria-live="polite"><h4>{lens.question}</h4><p>{lens.description}</p><div>{synthesisExamples.map(e=><article key={e.id} style={{'--work-accent':e.accent}}><h5>{e.title}</h5><p>{e[lens.id]}</p></article>)}</div></div>
    </section>
    <section className="art-expo-synthesis-section" aria-labelledby="synthesis-argument"><p className="art-expo-eyebrow">Retorno a la hipótesis</p><h3 id="synthesis-argument">¿Qué nos permiten pensar los ejemplos?</h3>
      <blockquote className="art-expo-synthesis-thesis"><span>Hipótesis vigente · no conclusión demostrada</span><p>{defenseGuide.scope.hypothesis}</p></blockquote>
      {synthesisThreads.map(t=><details className="art-expo-fold" key={t.title}><summary>{t.title}</summary><div><p className="art-expo-caption">{t.authors}</p><p>{t.body}</p></div></details>)}
      <p className="art-expo-open-question">La comparación permite sostener la pertinencia de preguntar por la forma artística y sus mediaciones. No prueba que toda obra sea crítica ni que una forma de expresión sea superior a otra.</p>
      <p className="art-expo-caption">Base: planteamiento de la defensa y fuentes, con las lecturas de Flores Ledesma, Videira, Godoy y Hernández López. Las aplicaciones son interpretaciones propias. Las observaciones sonoras proceden de la escucha aportada, sin cotejo independiente. Los ejemplos de Picasso y Chaplin son ilustraciones, no análisis exhaustivos.</p>
      <Link className="art-expo-text-link" to={exhibitionRoute('conclusion')}>De la síntesis a la conclusión →</Link>
    </section>
  </section>
}
