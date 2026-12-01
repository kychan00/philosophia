import { useEffect, useRef, useState } from 'react'
import { Link, useParams } from 'react-router'
import { exhibitionChapters, exhibitionChapter, exhibitionCourse, exhibitionNeighbors, exhibitionRoute, introductionLenses } from '../data/criticalArtExhibition.js'
import './CriticalArtExhibition.css'

const roman=['I','II','III','IV','V','VI','VII','VIII','IX','X','XI']
const protocolPath='/tareas/teoria-critica/proyecto-final/arte-contradiccion'

// Alegoría vectorial propia: obra, sociedad y una tensión que permanece abierta.
function Engraving({selected}){
  return <svg className="art-expo-engraving" viewBox="0 0 640 430" role="img" aria-label="Partitura y micrófono frente a fábrica y moneda, unidos por un medallón fracturado">
    <rect width="640" height="430" fill="#1b1516"/>
    <g stroke="#b58b54" fill="none" strokeWidth="1.4">
      <rect x="10" y="10" width="620" height="410"/><rect x="17" y="17" width="606" height="396"/>
      {[0,1].map(i=><g key={i} transform={i?'translate(640 0) scale(-1 1)':undefined}>
        <path d="M27 101Q23 35 101 26Q58 43 48 80Q76 54 112 51Q93 73 64 85Q85 85 100 103Q63 99 43 126Q52 91 27 101Z" fill="#b58b54" fillOpacity=".2"/>
        <path d="M27 329Q23 395 101 404Q58 387 48 350Q76 376 112 379Q93 357 64 345Q85 345 100 327Q63 331 43 304Q52 339 27 329Z" fill="#b58b54" fillOpacity=".2"/>
        <path d="M51 134V298M56 134V298M45 134H63M45 298H63"/>
      </g>)}
      <path d="M84 350V147Q84 67 178 67Q272 67 272 147V350M368 350V147Q368 67 462 67Q556 67 556 147V350"/>
      <path d="M76 354H280M360 354H564M89 360H267M373 360H551"/>
      <path d="M130 48Q320 1 510 48M130 382Q320 429 510 382"/>
      <path d="M290 40Q320 16 350 40Q320 63 290 40Z M290 390Q320 366 350 390Q320 413 290 390Z" fill="#b58b54" fillOpacity=".25"/>
    </g>
    <g className="art-expo-engraving-side" data-active={selected!=='sociedad'} stroke="#ebc98a" fill="none" strokeLinecap="round" strokeLinejoin="round">
      <path d="M103 306Q172 283 251 306V320Q169 299 103 320Z" fill="#806345" strokeWidth="2"/>
      <path d="M112 162Q150 146 178 159V268Q145 249 112 261Z M178 159Q209 143 246 159V261Q212 249 178 268Z" fill="#d9c19a" strokeWidth="2"/>
      <g stroke="#60412e" strokeWidth="1.5">
        {[180,188,196,204,212].map(y=><path key={y} d={'M122 '+y+'Q147 '+(y-8)+' 168 '+y+'M189 '+y+'Q214 '+(y-8)+' 236 '+y}/>)}
        <path d="M145 200V177L161 173V194M204 221V193L223 189V215" strokeWidth="3"/>
        {[ [141,202],[157,196],[200,224],[219,218] ].map(([x,y])=><ellipse key={x} cx={x} cy={y} rx="5" ry="3" fill="#60412e"/>)}
      </g>
      <path d="M187 119Q187 105 200 105Q213 105 213 119V145Q213 160 200 160Q187 160 187 145Z" fill="#432c2b" strokeWidth="2"/>
      {[116,123,130,137,144].map(y=><path key={y} d={'M191 '+y+'H209'}/>)}
      <path d="M179 140V145Q179 168 200 168Q221 168 221 145V140M200 168V187M185 187H215" strokeWidth="2"/>
    </g>
    <g className="art-expo-engraving-side" data-active={selected!=='obra'} stroke="#bba88c" fill="none" strokeLinecap="round" strokeLinejoin="round">
      <path d="M391 292V208L424 190V208L458 190V208L492 190V208H529V292Z" fill="#513535" strokeWidth="2"/>
      <path d="M408 203V128H423V190M499 208V107H514V208" fill="#62413a" strokeWidth="2"/>
      <path d="M410 120Q395 98 416 88Q435 77 418 66M506 100Q485 79 507 67" strokeDasharray="3 5"/>
      {[400,432,464,496].map(x=><g key={x} fill="#bc8d4b"><rect x={x} y="230" width="15" height="18"/><rect x={x} y="257" width="15" height="18"/></g>)}
      <circle cx="465" cy="151" r="28" fill="#8d693b" stroke="#ebc98a" strokeWidth="2"/><circle cx="465" cy="151" r="22" stroke="#ebc98a"/>
      <path d="M465 134V168M476 138H461Q451 138 451 145Q451 151 465 151Q479 151 479 158Q479 165 466 165H452" stroke="#ebc98a" strokeWidth="2.5"/>
      <path d="M387 307H537M393 314H531" stroke="#ebc98a"/>
    </g>
    <g stroke="#c9a56b" fill="none" strokeWidth="1.5"><path d="M254 211H281M359 211H386"/><path d="M278 207L285 211L278 215M362 207L355 211L362 215"/></g>
    <g className="art-expo-engraving-seal" data-active={selected==='tension'}>
      <circle cx="320" cy="211" r="52" fill="#351c20" stroke="#dcb67a" strokeWidth="2"/>
      <circle cx="320" cy="211" r="44" fill="none" stroke="#dcb67a" strokeDasharray="2 4"/>
      <path d="M320 171L309 196L324 205L313 222L329 237L320 251" fill="none" stroke="#f4d39c" strokeWidth="3"/>
      <path d="M294 195L305 211L294 228M346 195L335 211L346 228" fill="none" stroke="#e2b677" strokeWidth="2"/>
    </g>
    <g fill="#d8bb8e" fontFamily="Georgia, serif" fontSize="16" textAnchor="middle"><text x="178" y="338">OBRA</text><text x="462" y="338">SOCIEDAD</text></g>
  </svg>
}

function Introduction(){
  const [active,setActive]=useState('tension')
  const lens=introductionLenses.find(l=>l.id===active)??introductionLenses[2]
  return <>
    <section className="art-expo-overture" aria-labelledby="art-expo-question">
      <div>
        <p className="art-expo-eyebrow">Prólogo · Una pregunta abierta</p>
        <h2 id="art-expo-question">¿Cómo puede el arte cuestionar a la misma sociedad que lo produce?</h2>
        <p className="art-expo-dropcap">Pensemos en una canción que critica el capitalismo y, sin embargo, circula en el mercado. ¿Ser una mercancía invalida necesariamente su carácter crítico?</p>
        <p>Esta tensión abre una investigación filosófica sobre la autonomía estética y la mediación social, no un juicio anticipado sobre una canción.</p>
        <Link className="art-expo-text-link" to={exhibitionRoute('objeto-problematica-problema')}>Delimitar la investigación →</Link>
      </div>
      <figure className="art-expo-figure"><Engraving selected={active}/><figcaption>Grabado vectorial original · La partitura y el micrófono representan la obra; la fábrica y la moneda, sus mediaciones sociales. La fractura no equivale a una síntesis.</figcaption></figure>
    </section>
    <section className="art-expo-theatre" aria-labelledby="art-expo-theatre-title">
      <p className="art-expo-eyebrow">Teatro de la contradicción</p>
      <h2 id="art-expo-theatre-title">Tres entradas al mismo problema</h2>
      <p>Seleccione una perspectiva para iluminar sus relaciones. No hay una respuesta automática.</p>
      <div className="art-expo-lenses" role="group" aria-label="Perspectivas de la introducción">{introductionLenses.map(item=><button type="button" key={item.id} aria-pressed={active===item.id} onClick={()=>setActive(item.id)}><span aria-hidden="true">{item.number}</span><strong>{item.label}</strong><small>{active===item.id?'Perspectiva activa':'Explorar perspectiva'}</small></button>)}</div>
      <article className="art-expo-lens-detail" aria-live="polite"><p className="art-expo-eyebrow">{lens.number} · {lens.label}</p><h3>{lens.title}</h3><p>{lens.body}</p><p className="art-expo-open-question">{lens.prompt}</p></article>
      <details className="art-expo-fold"><summary>¿Debemos escoger entre autonomía y sociedad?</summary><div><p>No es necesario decidir de antemano que una obra es pura autonomía o puro reflejo social. La hipótesis que investigaremos es precisamente su relación. La potencia crítica es una posibilidad que debe argumentarse, no una garantía.</p></div></details>
    </section>
  </>
}
function ChapterIndex({current}){
  return <details className="art-expo-index"><summary><span>Índice de la exposición</span><span>{exhibitionChapters.length} capítulos</span></summary><nav aria-label="Capítulos de la exposición"><ol>{exhibitionChapters.map(c=><li key={c.id}><Link to={exhibitionRoute(c.id)} aria-current={current.id===c.id?'page':undefined}><span>{roman[c.number-1]}</span><span>{c.title}<small>{c.interactive?'Capítulo interactivo':'Lectura base'}</small></span></Link></li>)}</ol></nav></details>
}
function Chapter({chapter}){
  const title=useRef(null)
  const {previous,next}=exhibitionNeighbors(chapter.id)
  useEffect(()=>{window.scrollTo({top:0,left:0,behavior:'instant'});title.current?.focus({preventScroll:true})},[chapter.id])
  return <main className="art-expo" data-chapter={chapter.id}><div className="art-expo-shell">
    <nav className="art-expo-masthead" aria-label="Ruta académica"><Link to={exhibitionCourse}>← Teoría Crítica</Link><span>PHILOSOPHIA · FI265</span><Link to={protocolPath}>Protocolo ↗</Link></nav>
    <header className="art-expo-cover">
      <div className="art-expo-ornament" aria-hidden="true"><span/>❦<span/></div>
      <p className="art-expo-eyebrow">Exposición de investigación · Teoría Crítica</p>
      <p className="art-expo-work">El arte de la contradicción</p>
      <p className="art-expo-subtitle">Autonomía estética, mediación social y negatividad en Theodor W. Adorno</p>
      <div className="art-expo-chapter-medal" aria-hidden="true">{roman[chapter.number-1]}</div>
      <h1 ref={title} tabIndex={-1}>{chapter.title}</h1>
      <p className="art-expo-meta">Capítulo {String(chapter.number).padStart(2,'0')} de {exhibitionChapters.length} · {chapter.time}</p>
      <div className="art-expo-progress" role="progressbar" aria-label="Posición en la exposición" aria-valuemin={1} aria-valuemax={exhibitionChapters.length} aria-valuenow={chapter.number}><span style={{width:100*chapter.number/exhibitionChapters.length+'%'}}/></div>
    </header>
    <ChapterIndex current={chapter}/>
    {chapter.interactive?<Introduction/>:<section className="art-expo-reading"><p className="art-expo-eyebrow">Lectura base · diseño individual pendiente</p><h2>El argumento de este capítulo</h2>{chapter.paragraphs.map((p,i)=><p key={i}>{p}</p>)}<p className="art-expo-caption">Contenido del guion de defensa; recursos interactivos pendientes de incorporar capítulo a capítulo.</p></section>}
    {chapter.interactive&&<details className="art-expo-fold art-expo-script"><summary>Guion oral · {chapter.time}</summary><div>{chapter.paragraphs.map((p,i)=><p key={i}>{p}</p>)}</div></details>}
    <aside className="art-expo-source"><strong>Nota editorial</strong><p>Investigación propia en formación. El guion y los ejemplos no son citas de Adorno. <Link to={protocolPath}>Consultar protocolo y fuentes.</Link></p></aside>
    <nav className="art-expo-pagination" aria-label="Anterior y siguiente">
      <Link className="art-expo-prev" to={previous?exhibitionRoute(previous.id):exhibitionCourse}><small>← Anterior</small><strong>{previous?.title??'Teoría Crítica'}</strong></Link>
      <span className="art-expo-pagecount" aria-label={'Capítulo '+chapter.number+' de '+exhibitionChapters.length}>{roman[chapter.number-1]} / XI</span>
      <Link className="art-expo-next" to={next?exhibitionRoute(next.id):exhibitionCourse}><small>Siguiente →</small><strong>{next?.title??'Volver a la materia'}</strong></Link>
    </nav>
  </div></main>
}
export default function CriticalArtExhibition(){
  const {chapterId}=useParams()
  const chapter=exhibitionChapter(chapterId??'introduccion')
  if(!chapter)return <main className="art-expo"><div className="art-expo-shell"><section className="art-expo-reading"><h1>Capítulo no encontrado</h1><p>El capítulo solicitado no existe en el índice.</p><Link className="art-expo-text-link" to={exhibitionRoute('introduccion')}>Volver a la introducción →</Link></section></div></main>
  return <Chapter key={chapter.id} chapter={chapter}/>
}
