import { lazy, Suspense, useEffect, useRef } from 'react'
import { Link, useParams } from 'react-router'
import { exhibitionChapters, exhibitionChapter, exhibitionCourse, exhibitionNeighbors, exhibitionRoute } from '../data/criticalArtExhibition.js'
import './CriticalArtExhibition.css'

const roman=['I','II','III','IV','V','VI','VII','VIII','IX','X','XI']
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
  conclusion:lazy(()=>import('../components/critical/exhibition/ExhibitionConclusion.jsx')),
}

function ChapterIndex({current}){
  return <details className="art-expo-index"><summary><span>Índice de la exposición</span><span>{exhibitionChapters.length} capítulos</span></summary><nav aria-label="Capítulos de la exposición"><ol>{exhibitionChapters.map(c=><li key={c.id}><Link to={exhibitionRoute(c.id)} aria-current={current.id===c.id?'page':undefined}><span>{roman[c.number-1]}</span><span>{c.title}<small>{c.interactive?'Capítulo interactivo':'Lectura base'}</small></span></Link></li>)}</ol></nav></details>
}
function Chapter({chapter}){
  const title=useRef(null)
  const InteractiveChapter=chapterViews[chapter.id]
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
    {InteractiveChapter?<Suspense fallback={<section className="art-expo-reading" role="status">Cargando capítulo…</section>}><InteractiveChapter/></Suspense>:<section className="art-expo-reading"><p className="art-expo-eyebrow">Lectura base · diseño individual pendiente</p><h2>El argumento de este capítulo</h2>{chapter.paragraphs.map((p,i)=><p key={i}>{p}</p>)}<p className="art-expo-caption">Contenido del guion de defensa; recursos interactivos pendientes de incorporar capítulo a capítulo.</p></section>}
    {InteractiveChapter&&<details className="art-expo-fold art-expo-script"><summary>Guion oral · {chapter.time}</summary><div>{chapter.paragraphs.map((p,i)=><p key={i}>{p}</p>)}</div></details>}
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
