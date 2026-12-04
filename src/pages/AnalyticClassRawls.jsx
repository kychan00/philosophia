import { Link } from 'react-router'
import AnimatedConceptSchema from '../components/philosophy/schema/AnimatedConceptSchema'
import { AnalyticEditorialHeading, AnalyticEditorialIndex } from '../components/analytic/AnalyticEditorialElements'
import { rawlsSections } from '../data/rawlsClass'
import '../components/analytic/AnalyticEditorialElements.css'
import './AnalyticClass09Sep.css'
import './AnalyticClass19Oct.css'
import './AnalyticClass21Oct.css'
import './AnalyticClass26Oct.css'
import './AnalyticClass28Oct.css'
import './AnalyticClassRawls.css'

const schema = {
  title: 'Dos condiciones acumulativas para una desigualdad permisible',
  layout: 'hierarchy', readingLayout: 'vertical-folio', minHeight: 690, hierarchyXGap: 160, hierarchyYGap: 155, rootId: 'igualdad',
  nodes: [
    { id: 'igualdad', label: 'Igual libertad', caption: 'Presunción inicial', role: 'concept' },
    { id: 'beneficio', label: 'Ventaja común', caption: 'Cada posición representativa', role: 'term' },
    { id: 'acceso', label: 'Cargos abiertos', caption: 'Competencia leal', role: 'term' },
    { id: 'juicio', label: 'Desigualdad permisible', caption: 'Ambas condiciones, no sólo una', role: 'result' },
  ],
  edges: [
    { from: 'igualdad', to: 'beneficio', relationKind: 'hierarchical', label: 'exige justificar' },
    { from: 'igualdad', to: 'acceso', relationKind: 'hierarchical', label: 'exige justificar' },
    { from: 'beneficio', to: 'juicio', relationKind: 'derives', label: 'junto con acceso' },
    { from: 'acceso', to: 'juicio', relationKind: 'derives', label: 'junto con beneficio' },
  ],
}
const goTo = id => document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' })
const sections = rawlsSections.map(([n,id,title]) => [n,id,title])
const questions = [
  ['¿Qué entiende Rawls por práctica?', 'Una actividad estructurada por reglas que asignan posiciones, responsabilidades, derechos y deberes.'],
  ['¿Puede ser justa cualquier desigualdad útil?', 'No: debe beneficiar a todas las posiciones y los cargos correspondientes deben ser accesibles a todos.'],
  ['¿Por qué no es suficiente maximizar el beneficio agregado?', 'Porque no justifica sacrificar la perspectiva de una posición a cambio de mayores ganancias de otras.'],
  ['¿Por qué deben aceptarse reglas para ocasiones futuras?', 'Para evitar diseñar un criterio a la medida de la ventaja presente y abandonarlo cuando deje de servir.'],
  ['¿Qué acuerdan las partes?', 'Principios generales para juzgar prácticas comunes, no un contrato histórico ni una estrategia particular.'],
  ['¿Qué hace analítico este texto?', 'La delimitación del concepto, sus distinciones, la reconstrucción de condiciones y la crítica argumentada de alternativas.'],
]
export default function AnalyticClassRawls() {
  return <main className="ac9-page ac1910-page ac2121-page ac2626-page ac28-page analytic-editorial-page rawls-class">
    <nav className="ac9-topbar"><Link to="/semestre/5/filosofia-analitica">← Filosofía Analítica</Link><Link to="/" className="ac9-brand">Φ Philosophia</Link><span>CIERRE · RAWLS · 2026-B</span></nav>
    <header className="ac9-hero ac1910-hero ac28-hero">
      <div className="ac9-grid" aria-hidden="true"/><div className="ac9-ghost ac1910-ghost" aria-hidden="true">≠</div>
      <div className="ac9-hero-inner"><div><p className="ac9-kicker">Filosofía Analítica · sesión de cierre · registro 3 de diciembre de 2026</p><h1>Justicia <em>como equidad</em></h1><p className="ac9-lead">John Rawls: libertad igual, desigualdades justificables y reconocimiento mutuo de principios.</p><div className="ac9-question ac1910-question"><span>Problema rector</span><strong>¿Cuándo puede ser justa una desigualdad institucional?</strong></div><div className="ac1910-actions"><button type="button" onClick={()=>goTo('objeto')}>INICIAR RECORRIDO ↓</button></div></div>
      <aside className="ac1910-source-card"><span>CONTROL DOCUMENTAL</span><div><b>01</b><strong>Fuente</strong><p>Rawls, Justicia como equidad, pp. 129–158 de la edición facilitada; escrito de 1958.</p></div><div><b>02</b><strong>Alcance de clase</strong><p>Recorrido acreditado de §§ 1–4 hasta pasajes de p. 141; cierre metodológico. Sin afirmar lectura integral de todas las páginas intermedias.</p></div><div><b>03</b><strong>Fecha</strong><p>Fecha de registro: 3 de diciembre. Día exacto de impartición no confirmado.</p></div></aside></div>
    </header>
    <section className="ac28-archivum"><div className="ac28-micro">ARCHIVUM ACADEMICUM · 90 SEGUNDOS</div><h2>No toda diferencia es una injusticia</h2><p>La igualdad de libertad es el punto de partida; una desigualdad sólo se admite si se justifica por la ventaja común y por el acceso abierto a los cargos.</p><div className="ac28-triad"><div><b>α · LIBERTAD</b><span>Igual para todas las partes</span></div><div><b>β · EQUIDAD</b><span>Ventaja común y acceso abierto</span></div><div><b>γ · RECIPROCIDAD</b><span>Reglas aceptables mutuamente</span></div></div>
    <figure><img src={`${import.meta.env.BASE_URL}images/filosofia-analitica/archivum-rawls-equidad.svg`} alt="Esquema original: libertad igual; dos condiciones acumulativas, ventaja para todas las partes y acceso abierto a cargos; si falta alguna, la desigualdad no se justifica."/><figcaption>Figura 1 · Lea de arriba abajo: una diferencia de cargos no justifica automáticamente sus beneficios. Ambas condiciones deben examinarse.</figcaption></figure><p className="ac28-credit">SVG original de PHILOSOPHIA · ORIGINAL-OWNED · reconstrucción editorial, no reproducción del artículo.</p></section>
    <div className="ac9-layout ac1910-layout"><AnalyticEditorialIndex sections={sections} onNavigate={goTo} className="ac1910-index"/><article className="ac9-article ac1910-article">
    {rawlsSections.map(([n,id,title,pages,source,lesson,precision,question])=><section key={id} id={id}><AnalyticEditorialHeading n={n} eyebrow={pages} className="ac1910-heading">{title}</AnalyticEditorialHeading><aside className="ac1910-provenance is-source"><span>RAWLS · FUENTE PRIMARIA</span><p>{source}</p></aside><aside className="ac1910-provenance is-class"><span>{id==='ampliacion'?'AMPLIACIÓN DE LECTURA':'EXPLICACIÓN DE CLASE'}</span><p>{lesson}</p></aside><div className="ac28-warning"><strong>Precisión editorial</strong>{precision}</div><div className="ac28-method"><strong>Pregunta para recordar</strong>{question}</div>
    {id==='desigualdad'&&<><div className="ac1910-schema-panel"><span>ESQUEMA 01 · RECONSTRUCCIÓN PEDAGÓGICA</span><AnimatedConceptSchema schema={schema}/></div><div className="ac28-formula"><small>ESTRUCTURA ARGUMENTAL · NO NOTACIÓN ORIGINAL</small><code>Permisible(d) → [Beneficio común(d) ∧ Acceso abierto(d)]</code><p>Si falta una condición necesaria, no se justifica la desigualdad mediante el segundo principio. No es una demostración de que todo cargo abierto sea justo.</p></div></>}
    {id==='utilidad'&&<div className="ac28-contrast"><div><b>UTILIDAD AGREGADA</b><p>Ejemplo editorial: A gana 10 unidades, B pierde 2. La suma mejora, pero B queda peor.</p></div><div><b>EQUIDAD</b><p>Se exige ventaja razonable para cada posición, no compensar la pérdida de B con la ganancia de A.</p></div></div>}
    </section>)}
    <section className="ac28-check"><h2>Autoevaluación decenal</h2>{questions.map(([q,a])=><details key={q}><summary>{q}</summary><p>{a}</p></details>)}</section>
    <section><h2>Fuente y continuidad</h2><p>Rawls, John. «Justicia como equidad». Revista Española de Control Externo, pp. 129–158 (versión española reproducida de Tecnos, 1999; texto de 1958). Paginación impresa del ejemplar de lectura.</p><Link to="/semestre/5/filosofia-analitica">Volver al índice de Filosofía Analítica ↗</Link></section>
    </article></div></main>
}
