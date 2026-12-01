import { useState } from 'react'
import { Link } from 'react-router'
import { exhibitionRoute, doubleCharacterPerspectives, doubleCharacterExamples } from '../../../data/criticalArtExhibition.js'
import './ExhibitionDoubleCharacter.css'

// Alegoría original: una misma obra, iluminada desde dos determinaciones inseparables.
function DoubleCharacterEngraving({active}){
  const social=active!=='autonomia'
  const formal=active!=='social'
  return <svg viewBox="0 0 680 400" role="img" aria-label="Una obra artística en el centro de un marco barroco. A la izquierda, fábrica, moneda y ciudad; a la derecha, partitura y composición. Ambos lados se entrelazan en la misma obra." className="art-expo-double-engraving">
    <rect width="680" height="400" fill="#1b1516"/>
    <g stroke="#b58b54" fill="none" strokeWidth="1.5">
      <rect x="8" y="8" width="664" height="384"/><rect x="15" y="15" width="650" height="370"/>
      {[0,1].map(i=><g key={i} transform={i?'translate(680 0) scale(-1 1)':undefined}><path d="M25 100Q25 31 101 25Q62 40 48 67Q74 44 98 48Q80 75 49 83Q75 79 87 104Q54 96 25 126Z" fill="#9c754b" fillOpacity=".28"/><path d="M25 300Q25 369 101 375Q62 360 48 333Q74 356 98 352Q80 325 49 317Q75 321 87 296Q54 304 25 274Z" fill="#9c754b" fillOpacity=".28"/></g>)}
      <path d="M53 315V145Q53 86 145 59Q237 86 237 145V315M443 315V145Q443 86 535 59Q627 86 627 145V315M47 322H242M438 322H633"/>
      <path d="M230 54Q340 4 450 54M230 346Q340 396 450 346"/>
      <circle cx="340" cy="41" r="8" fill="#795c43"/><circle cx="340" cy="359" r="8" fill="#795c43"/>
    </g>
    <g className="art-expo-double-side" data-active={social} stroke="#dfc497" strokeWidth="2" fill="none">
      <path d="M75 275V189L108 170V189L140 170V189L173 170V189H216V275Z" fill="#513535"/>
      <path d="M90 182V122H106V173M186 189V101H201V189" fill="#70483e"/>
      <path d="M97 114Q79 98 99 86M194 93Q177 78 194 66" strokeDasharray="3 5"/>
      {[90,122,154,186].map(x=><g key={x} fill="#b68a51"><rect x={x} y="207" width="15" height="17"/><rect x={x} y="237" width="15" height="17"/></g>)}
      <circle cx="145" cy="145" r="24" fill="#9d7746"/><circle cx="145" cy="145" r="18"/><path d="M145 132V158M155 136H141Q133 136 133 142Q133 145 145 145Q156 145 156 151Q156 155 143 155H134"/>
      <path d="M70 284H221M82 291H209"/>
    </g>
    <g className="art-expo-double-side" data-active={formal} stroke="#e3c28a" strokeWidth="2" fill="none">
      <path d="M460 150Q497 130 535 150V270Q497 247 460 266Z M535 150Q572 130 610 150V266Q572 247 535 270Z" fill="#9b7953"/>
      <g stroke="#f0d7aa" strokeWidth="1.2">{[176,188,200,212,224].map(y=><path key={y} d={'M470 '+y+'Q500 '+(y-10)+' 525 '+y+'M545 '+y+'Q575 '+(y-10)+' 600 '+y}/>)}</g>
      <path d="M490 209V173L510 169V202M565 223V188L585 184V217" strokeWidth="3"/>
      {[[486,212],[506,205],[561,226],[581,220]].map(([x,y])=><ellipse key={x} cx={x} cy={y} rx="6" ry="4" fill="#e3c28a"/>)}
      <path d="M490 124Q535 83 580 124M475 283H595M485 291H585"/>
      <circle cx="535" cy="108" r="13" fill="#704249"/>
    </g>
    <g fill="none" strokeLinecap="round">
      <path d="M217 185C260 130 283 256 340 190" stroke="#b78076" strokeWidth={social?8:2} opacity={social?1:.3}/>
      <path d="M463 185C420 130 397 256 340 190" stroke="#d4ad71" strokeWidth={formal?8:2} opacity={formal?1:.3}/>
      <path d="M217 225C260 280 283 154 340 220" stroke="#b78076" strokeWidth={social?5:1} opacity={social?1:.3}/>
      <path d="M463 225C420 280 397 154 340 220" stroke="#d4ad71" strokeWidth={formal?5:1} opacity={formal?1:.3}/>
    </g>
    <g>
      <circle cx="340" cy="205" r="78" fill="#43272c" stroke="#e3c28a" strokeWidth="2.5"/><circle cx="340" cy="205" r="68" stroke="#b59061" fill="none" strokeDasharray="3 4"/>
      <path d="M302 235L324 177L342 220L360 166L380 235Z" fill="#966f4b" stroke="#e3c28a" strokeWidth="1.5"/><path d="M340 151L331 173L347 185L334 203L351 217L340 253" stroke="#f0d7aa" strokeWidth="2.5" fill="none"/>
      <text x="340" y="263" fontSize="16" textAnchor="middle" fill="#f3e6ce">UNA OBRA</text>
    </g>
    <g fill="#dfc497" fontSize="15" fontFamily="Georgia,serif" textAnchor="middle"><text x="145" y="312">HECHO SOCIAL</text><text x="535" y="312">AUTONOMÍA</text><text x="340" y="330">{active==='tension'?'DOBLE CARÁCTER':'UNA PERSPECTIVA PARCIAL'}</text></g>
  </svg>
}

export default function ExhibitionDoubleCharacter(){
  const [active,setActive]=useState('tension')
  const [exampleId,setExampleId]=useState('lechowski')
  const lens=doubleCharacterPerspectives.find(item=>item.id===active)??doubleCharacterPerspectives[2]
  const example=doubleCharacterExamples.find(item=>item.id===exampleId)??doubleCharacterExamples[0]
  return <section className="art-expo-double" aria-labelledby="double-title">
    <p className="art-expo-eyebrow">Galería del doble carácter · Núcleo de la investigación</p>
    <h2 id="double-title">Una obra, dos determinaciones inseparables</h2>
    <p className="art-expo-double-lead">El arte pertenece a la sociedad, pero no se agota en ella. Su autonomía relativa es también una posibilidad históricamente constituida.</p>
    <figure className="art-expo-figure"><DoubleCharacterEngraving active={active}/><figcaption>Alegoría vectorial original. La fábrica y la partitura iluminan dimensiones de una misma obra; las cintas señalan sus relaciones. La fractura permanece abierta.</figcaption></figure>
    <div className="art-expo-double-choices" role="group" aria-label="Perspectivas del doble carácter">
      {doubleCharacterPerspectives.map(item=><button key={item.id} type="button" onClick={()=>setActive(item.id)} aria-pressed={active===item.id}><span>{item.roman}</span><strong>{item.label}</strong><small>{item.question}</small></button>)}
    </div>
    <article className="art-expo-double-detail" data-perspective={lens.id} aria-live="polite">
      <p className="art-expo-eyebrow">{lens.roman} · {lens.label}</p><h3>{lens.question}</h3><p>{lens.body}</p>
      <details key={lens.id} className="art-expo-fold"><summary>Un ejemplo para entenderlo</summary><div><p>{lens.example}</p></div></details>
      <p className="art-expo-open-question">{lens.limit}</p>
    </article>
    <section className="art-expo-double-argument" aria-labelledby="double-form-title">
      <p className="art-expo-eyebrow">De la realidad a la forma</p><h3 id="double-form-title">Los antagonismos no son solamente temas</h3>
      <p>En nuestra reconstrucción de Teoría estética, las contradicciones de la realidad pueden reaparecer como problemas internos de la forma artística. Esto no significa que la obra sea un espejo de la sociedad ni que la contradicción quede resuelta por expresarse estéticamente.</p>
      <div className="art-expo-double-flow"><article><strong>Mediaciones sociales</strong><p>Condiciones históricas y antagonismos.</p></article><span aria-hidden="true">↔</span><article><strong>Configuración formal</strong><p>Relaciones expresivas internas.</p></article></div>
      <p className="art-expo-double-result">Posibilidad de conocimiento y crítica, no garantía de transformación social.</p>
    </section>
    <section className="art-expo-double-examples" aria-labelledby="double-examples-title">
      <p className="art-expo-eyebrow">Antesala de los ejemplos</p><h3 id="double-examples-title">La misma pregunta en distintas formas artísticas</h3>
      <div className="art-expo-double-example-buttons" role="group" aria-label="Ejemplos de la relación entre forma y sociedad">{doubleCharacterExamples.map(item=><button key={item.id} type="button" aria-pressed={exampleId===item.id} onClick={()=>setExampleId(item.id)}>{item.label}</button>)}</div>
      <div className="art-expo-double-example" data-example={example.id} aria-live="polite"><div><article><h4>Mediación social</h4><p>{example.social}</p></article><article><h4>Forma expresiva</h4><p>{example.form}</p></article></div><p className="art-expo-double-result">{example.reading}</p></div>
      <p className="art-expo-caption">Ejemplos ilustrativos de la investigación, no un corpus representativo. La descripción sonora se basa en la escucha del estudiante; no es un análisis musicológico verificado. Guernica se desarrolla en su capítulo propio.</p>
    </section>
    <details className="art-expo-fold"><summary>Fuentes y alcance de la interpretación</summary><div><p>Fundamento: Adorno, Teoría estética (1970), reconstrucción conceptual según el guion vigente. Lecturas secundarias: <a href="https://doi.org/10.5565/rev/enrahonar.1234" target="_blank" rel="noreferrer">Prestifilippo (2019), Sistema de incompatibilidad</a>, pp. 105–119; <a href="https://ojs.unsj.edu.ar/index.php/trazos/article/view/714" target="_blank" rel="noreferrer">Arroyo (2021), Hacer hablar a la naturaleza</a>, pp. 9–23. Las paginaciones son rangos de los artículos, no páginas de citas literales. Las escenas y aplicaciones son elaboraciones propias.</p></div></details>
    <Link className="art-expo-text-link" to={exhibitionRoute('lechowski')}>De la teoría a la escucha →</Link>
  </section>
}
