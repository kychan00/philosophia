import { useState } from 'react'
import { Link } from 'react-router'
import { exhibitionRoute, exhibitionCourse } from '../../../data/criticalArtExhibition.js'
import { defenseGuide } from '../../../data/criticalArtDefenseGuide.js'
import { conclusionMoments, conclusionObjections } from '../../../data/criticalArtConclusion.js'
import './ExhibitionConclusion.css'

// Grabado original: tres umbrales y una grieta que no se cierra.
function ClosingEngraving({active}){
  return <svg className="art-expo-conclusion-engraving" viewBox="0 0 680 360" role="img" aria-label="Tres arcos barrocos con un oído, una lente y una puerta abierta; una grieta atraviesa el pavimento y permanece sin cerrar.">
    <rect width="680" height="360" fill="#1d1719"/>
    <g stroke="#b59162" fill="none" strokeWidth="1.4">
      <rect x="8" y="8" width="664" height="344"/><rect x="16" y="16" width="648" height="328"/>
      {[0,1].map(i=><g key={i} transform={i?'translate(680 0) scale(-1 1)':undefined}><path d="M27 104Q24 31 111 26Q62 43 51 71Q76 50 100 50Q80 76 52 86Q77 81 91 107Q55 99 27 131Z" fill="#b59162" fillOpacity=".24"/><path d="M27 256Q24 329 111 334Q62 317 51 289Q76 310 100 310Q80 284 52 274Q77 279 91 253Q55 261 27 229Z" fill="#b59162" fillOpacity=".24"/></g>)}
      <path d="M201 40Q340 1 479 40M201 322Q340 359 479 322"/>
      {[130,340,550].map(x=><g key={x} transform={'translate('+x+' 0)'}><path d="M-84 271V126Q-84 76 0 44Q84 76 84 126V271M-76 264V127Q-76 82 0 54Q76 82 76 127V264M-94 276H94M-85 283H85"/><path d="M-92 131V264M92 131V264M-98 129H-83M83 129H98"/><circle cy="72" r="7" fill="#76563f"/></g>)}
    </g>
    <g opacity={active==='experiencia'?1:.44} transform="translate(130 177)" fill="none" stroke="#e4c79a" strokeWidth="3" strokeLinecap="round">
      <path d="M-35 12Q-55 -19 -35 -42Q-15 -66 14 -49Q42 -33 35 -7Q32 9 13 20Q-2 28 -5 43Q-8 56 -21 52Q-37 47 -29 29" fill="#57353b"/><path d="M-23 3Q-37 -17 -20 -30Q0 -45 16 -23Q24 -9 7 4Q-9 17 -11 32"/><path d="M-49 -24Q-65 -8 -49 9M46 -24Q64 -8 46 9" stroke="#b38e66"/>
    </g>
    <g opacity={active==='reconocimiento'?1:.44} transform="translate(340 177)" fill="none" stroke="#e4c79a" strokeWidth="2.8">
      <circle cx="-9" cy="-11" r="43" fill="#483239"/><circle cx="-9" cy="-11" r="35" strokeDasharray="3 4"/><path d="M20 20L51 52" strokeWidth="12" strokeLinecap="round"/><path d="M-37 -12Q-9 -34 19 -12Q-9 10 -37 -12Z"/><circle cx="-9" cy="-12" r="9" fill="#b59061"/><path d="M-9 -37V-29M-9 5V14"/>
    </g>
    <g opacity={active==='cuestionamiento'?1:.44} transform="translate(550 177)" fill="none" stroke="#e4c79a" strokeWidth="2">
      <path d="M-43 77V-26Q-43 -63 0 -75Q43 -63 43 -26V77Z" fill="#4c3339"/><path d="M-31 70V-23Q-31 -49 0 -59Q31 -49 31 -23V70Z" fill="#b59061" fillOpacity=".28"/><path d="M-31 -23L-57 -7V63L-31 70Z" fill="#755343"/><circle cx="-46" cy="27" r="3" fill="#e4c79a"/><path d="M0 -38V37M-25 0H25M-17 -22L17 22M17 -22L-17 22" stroke="#edd4a8"/><path d="M-30 72L-60 91M30 72L60 91"/>
    </g>
    <path d="M52 306L125 299L188 310L254 289L313 310L340 291L377 313L444 298L503 310L563 299L628 306" fill="none" stroke="#d5b280" strokeWidth="2.5"/>
    <g fill="#d7bb91" fontSize="13" textAnchor="middle" fontFamily="Georgia,serif"><text x="130" y="253">EXPERIMENTAR</text><text x="340" y="253">RECONOCER</text><text x="550" y="253">CUESTIONAR</text></g>
  </svg>
}
export default function ExhibitionConclusion(){
  const [active,setActive]=useState('experiencia')
  const moment=conclusionMoments.find(m=>m.id===active)??conclusionMoments[0]
  return <section className="art-expo-conclusion" aria-labelledby="conclusion-title">
    <p className="art-expo-eyebrow">Epílogo · Una posibilidad crítica, no una garantía</p>
    <h2 id="conclusion-title">La contradicción permanece abierta</h2>
    <div className="art-expo-conclusion-question"><p className="art-expo-eyebrow">Regreso a la pregunta de investigación</p><p>{defenseGuide.scope.question}</p></div>
    <p>La autonomía estética y la mediación social no son absolutamente excluyentes. La obra puede oponerse a la sociedad precisamente porque, estando constituida dentro de ella, es capaz de reorganizar sus materiales mediante una lógica relativamente propia.</p>
    <figure className="art-expo-figure"><ClosingEngraving active={active}/><figcaption>Grabado original: oído, lente y puerta abierta. Tres posibilidades de la experiencia estética; la grieta del pavimento recuerda que no equivalen a una reconciliación material.</figcaption></figure>
    <div className="art-expo-conclusion-moments" role="group" aria-label="Momentos de la reflexión crítica">{conclusionMoments.map(m=><button type="button" key={m.id} aria-pressed={active===m.id} onClick={()=>setActive(m.id)}><span>{m.roman}</span><strong>{m.title}</strong><small>{m.question}</small></button>)}</div>
    <article className="art-expo-conclusion-detail" data-moment={moment.id} aria-live="polite"><p className="art-expo-eyebrow">{moment.roman} · {moment.title}</p><h3>{moment.question}</h3><p>{moment.body}</p><p className="art-expo-open-question">{moment.limit}</p><Link className="art-expo-text-link" to={exhibitionRoute(moment.back)}>Revisar el argumento →</Link></article>
    <section className="art-expo-conclusion-defense" aria-labelledby="conclusion-defense-title">
      <p className="art-expo-eyebrow">Defensa · Objeciones y alcance</p><h3 id="conclusion-defense-title">Lo que podemos sostener y lo que no</h3>
      {conclusionObjections.map(o=><details key={o.id} className="art-expo-fold"><summary>{o.question}</summary><div><p>{o.answer}</p></div></details>)}
      <p className="art-expo-caption">Conclusión propia a partir del guion y protocolo vigentes. En diálogo con Vilar, Arte y negatividad: releyendo a Adorno (2018), <a href="https://doi.org/10.14393/artc-v20n36-2018-1-02" target="_blank" rel="noreferrer">consultar artículo</a>. Los tres momentos son un recurso didáctico, no etapas necesarias ni una clasificación de Vilar o Adorno.</p>
    </section>
    <div className="art-expo-conclusion-finale"><div aria-hidden="true" className="art-expo-conclusion-ornament">❦</div><p className="art-expo-eyebrow">Conclusión de la investigación</p><p>El arte no necesita resolver las contradicciones sociales para contribuir a su conocimiento crítico. Puede darles una forma mediante la cual sea posible experimentarlas, reconocerlas y cuestionarlas.</p><blockquote>El arte pertenece a la sociedad, pero no se agota en ella.</blockquote><p className="art-expo-conclusion-thanks">Muchas gracias.</p><div className="art-expo-conclusion-links"><Link to={exhibitionRoute('introduccion')}>Volver al inicio</Link><Link to={exhibitionCourse}>Teoría Crítica</Link></div></div>
  </section>
}
