import { lazy, Suspense, useEffect, useRef, useState } from 'react'
import { Link, Navigate, useParams } from 'react-router'
import { exhibitionChapters, exhibitionChapter, exhibitionCourse, exhibitionNeighbors, exhibitionRoute } from '../data/criticalArtExhibition.js'
import { selectedReadingGroups } from '../data/criticalArtReading.js'
import { artProtocol } from '../data/criticalArtProtocol.js'
import { defenseGuide } from '../data/criticalArtDefenseGuide.js'
import './CriticalArtExhibition.css'

const roman=['I','II','III','IV','V','VI','VII','VIII','IX','X']
const protocolPath='/tareas/teoria-critica/proyecto-final/arte-contradiccion'

// Los capítulos interactivos se incorporan como módulos independientes.
const chapterViews={
  introduccion:lazy(()=>import('../components/critical/exhibition/ExhibitionIntroduction.jsx')),
  'objeto-problematica-problema':lazy(()=>import('../components/critical/exhibition/ExhibitionResearchProblem.jsx')),
  hipotesis:lazy(()=>import('../components/critical/exhibition/ExhibitionHypothesis.jsx')),
  'dialectica-negativa':lazy(()=>import('../components/critical/exhibition/ExhibitionNegativeDialectics.jsx')),
  'doble-caracter':lazy(()=>import('../components/critical/exhibition/ExhibitionDoubleCharacter.jsx')),
  lechowski:lazy(()=>import('../components/critical/exhibition/ExhibitionLechowski.jsx')),
  nach:lazy(()=>import('../components/critical/exhibition/ExhibitionNach.jsx')),
  guernica:lazy(()=>import('../components/critical/exhibition/ExhibitionGuernica.jsx')),
  'tiempos-modernos':lazy(()=>import('../components/critical/exhibition/ExhibitionModernTimes.jsx')),
  sintesis:lazy(()=>import('../components/critical/exhibition/ExhibitionSynthesis.jsx')),
}

function ChapterIndex({current}){
  return <details className="art-expo-index"><summary><span>Índice de la exposición</span><span>{exhibitionChapters.length} capítulos</span></summary><nav aria-label="Capítulos de la exposición"><ol>{exhibitionChapters.map(c=><li key={c.id}><Link to={exhibitionRoute(c.id)} aria-current={current.id===c.id?'page':undefined}><span>{roman[c.number-1]}</span><span>{c.title}<small>{c.interactive?'Capítulo interactivo':'Lectura base'}</small></span></Link></li>)}</ol></nav></details>
}
function Bibliography({panelRef,open}){
  return <section id="art-expo-bibliography" className="art-expo-reading art-expo-bibliography" aria-labelledby="art-expo-bibliography-title" hidden={!open} ref={panelRef}>
    <p className="art-expo-eyebrow">Fuentes de la exposición</p>
    <h2 id="art-expo-bibliography-title" tabIndex={-1}>Bibliografía</h2>
    <h3>Fuente primaria</h3>
    <p>Theodor W. Adorno. <a href={defenseGuide.src} target="_blank" rel="noreferrer">Teoría estética</a> · Edición digital consultada, sin paginación.</p>
    {selectedReadingGroups.map(([group,entries])=><section key={group}><h3>{group}</h3><ul>{entries.map(([author,title,reference,url])=><li key={url} className="art-expo-bibliography-entry"><strong>{author}.</strong> <cite>{title}.</cite> {reference}. <a href={url} target="_blank" rel="noreferrer">Consultar referencia ↗</a></li>)}</ul></section>)}
    <h3>Fuentes complementarias</h3>
    <ul>{artProtocol.refs.map(([label,url])=><li key={url}><a href={url} target="_blank" rel="noreferrer">{label} ↗</a></li>)}</ul>
    <p className="art-expo-caption">Biblioteca de trabajo: 13 referencias seleccionadas, de las cuales ocho sustentan la defensa. Se mantienen las reservas bibliográficas de las fichas originales.</p>
  </section>
}
function Chapter({chapter}){
  const title=useRef(null)
  const bibliographyRef=useRef(null)
  const [bibliographyOpen,setBibliographyOpen]=useState(false)
  useEffect(()=>{if(bibliographyOpen){bibliographyRef.current?.scrollIntoView({block:'start',behavior:'instant'});bibliographyRef.current?.querySelector('h2')?.focus({preventScroll:true})}},[bibliographyOpen])
  const InteractiveChapter=chapterViews[chapter.id]
  const {previous,next}=exhibitionNeighbors(chapter.id)
  useEffect(()=>{window.scrollTo({top:0,left:0,behavior:'instant'});title.current?.focus({preventScroll:true})},[chapter.id])
  return <main className="art-expo" data-chapter={chapter.id}><div className="art-expo-shell">
    <nav className="art-expo-masthead" aria-label="Ruta académica"><Link to={exhibitionCourse}>← Teoría Crítica</Link><span>PHILOSOPHIA · FI265</span><Link to={protocolPath}>Protocolo ↗</Link></nav>
    <header className={chapter.id==='introduccion'?'art-expo-cover':'art-expo-cover art-expo-cover--chapter'}>
      {chapter.id==='introduccion'&&<>
        <div className="art-expo-ornament" aria-hidden="true"><span/>❦<span/></div>
        <p className="art-expo-eyebrow">Exposición de tema y defensa · Teoría Crítica</p>
        <p className="art-expo-work">El arte de la contradicción</p>
        <p className="art-expo-subtitle">Autonomía estética, mediación social y negatividad en Theodor W. Adorno</p>
      </>}
      <div className="art-expo-chapter-medal" aria-hidden="true">{roman[chapter.number-1]}</div>
      <h1 ref={title} tabIndex={-1}>{chapter.title}</h1>
      <p className="art-expo-meta">Capítulo {String(chapter.number).padStart(2,'0')} de {exhibitionChapters.length}</p>
      <div className="art-expo-progress" role="progressbar" aria-label="Posición en la exposición" aria-valuemin={1} aria-valuemax={exhibitionChapters.length} aria-valuenow={chapter.number}><span style={{width:100*chapter.number/exhibitionChapters.length+'%'}}/></div>
    </header>
    <ChapterIndex current={chapter}/>
    {InteractiveChapter?<Suspense fallback={<section className="art-expo-reading" role="status">Cargando capítulo…</section>}><InteractiveChapter/></Suspense>:<section className="art-expo-reading" role="status"><p>Capítulo interactivo no disponible.</p><Link to={exhibitionRoute('introduccion')}>Volver a la introducción</Link></section>}
    <aside className="art-expo-source"><strong>Nota editorial</strong><p>Exposición de tema y defensa. Los ejemplos son interpretaciones propias, no citas de Adorno. <Link to={protocolPath}>Consultar protocolo y fuentes.</Link></p></aside>
    <nav className="art-expo-pagination" aria-label="Anterior y siguiente">
      <Link className="art-expo-prev" to={previous?exhibitionRoute(previous.id):exhibitionCourse}><small>← Anterior</small><strong>{previous?.title??'Teoría Crítica'}</strong></Link>
      <span className="art-expo-pagecount" aria-label={'Capítulo '+chapter.number+' de '+exhibitionChapters.length}>{roman[chapter.number-1]} / {roman[exhibitionChapters.length-1]}</span>
      {next?<Link className="art-expo-next" to={exhibitionRoute(next.id)}><small>Siguiente →</small><strong>{next.title}</strong></Link>:<button type="button" className="art-expo-next art-expo-bibliography-toggle" aria-expanded={bibliographyOpen} aria-controls="art-expo-bibliography" onClick={()=>setBibliographyOpen(open=>!open)}><strong>Bibliografía</strong><small>{bibliographyOpen?'Ocultar referencias ↑':'Consultar referencias ↓'}</small></button>}
    </nav>
    {!next&&<Bibliography panelRef={bibliographyRef} open={bibliographyOpen}/>}
  </div></main>
}
export default function CriticalArtExhibition(){
  const {chapterId}=useParams()
  if(chapterId==='conclusion')return <Navigate to={exhibitionRoute('sintesis')} replace/>
  const chapter=exhibitionChapter(chapterId??'introduccion')
  if(!chapter)return <main className="art-expo"><div className="art-expo-shell"><section className="art-expo-reading"><h1>Capítulo no encontrado</h1><p>El capítulo solicitado no existe en el índice.</p><Link className="art-expo-text-link" to={exhibitionRoute('introduccion')}>Volver a la introducción →</Link></section></div></main>
  return <Chapter key={chapter.id} chapter={chapter}/>
}
