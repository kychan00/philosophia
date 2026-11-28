import { Link } from 'react-router'
import { artProtocol as p } from '../data/criticalArtProtocol'
import { readingIntro, readingNext, readingEntries } from '../data/criticalArtReading'
import './CriticalTheoryClosure.css'

export default function CriticalArtProtocol() {
  return <main className="tcclose">
    <nav className="tcclose-nav"><Link to="/tareas/teoria-critica/proyecto-final">← Proyecto final</Link><span>FI265 · Protocolo 1.0</span></nav>
    <header className="tcclose-hero"><p className="tcclose-kicker">Estética filosófica · Investigación en formación</p><h1>{p.title}</h1><p>{p.subtitle}</p><small>Borrador de trabajo · corpus y conclusiones revisables</small></header>
    <section className="tcclose-panel"><h2>Delimitación metodológica</h2><p>Marlon: objeto, problemática y problema (2 y 14 de septiembre, 7 de octubre). Barceló (2018), pp. 24–31: tema, aspecto y cuestión; claridad, relevancia y tractabilidad. Primero el problema, después la herramienta (pp. 27–28).</p><div className="tcclose-diagram">{['Filosofía y estética','Arte y sociedad','Adorno','Potencia crítica','Autonomía y condicionamiento','Dos grabaciones'].map(t=><div key={t}>{t}</div>)}</div><p className="tcclose-note">Recorte editorial, no secuencia causal ni consigna docente.</p></section>
    <section className="tcclose-panel"><h2>01 · Objeto de estudio</h2><p>{p.object}</p><h2>02 · Problemática</h2><p>{p.problematic}</p><h2>03 · Problema</h2><p>{p.problem}</p><p className="tcclose-note"><strong>Pregunta rectora:</strong> {p.question}</p></section>
    <section className="tcclose-panel"><h2>Claridad conceptual</h2><div className="tcclose-grid">{p.definitions.map(([a,c])=><article key={a}><h3>{a}</h3><p>{c}</p></article>)}</div></section>
    <section className="tcclose-panel"><h2>Corpus provisional</h2><div className="tcclose-grid">{p.corpus.map(([a,t,c,u])=><article key={t}><small>{a}</small><h3>{t}</h3><p>{c}</p><a href={u}>Referencia ↗</a></article>)}</div><p>Dos casos contrastivos, no representativos. Fijar versión sonora; no se han analizado las grabaciones completas. No se miden efectos en oyentes ni se generaliza al género.</p></section>
    <section className="tcclose-panel"><h2>Hipótesis revisable</h2><p>{p.hypothesis}</p><h3>Alternativas y objeciones</h3><div className="tcclose-grid">{p.alternatives.map(([a,c])=><article key={a}><h4>{a}</h4><p>{c}</p></article>)}</div></section>
    <section className="tcclose-panel"><h2>Objetivo y método</h2><p>Examinar qué criterios permiten atribuir potencia crítica a las obras y evaluar los límites de aplicar Adorno a la música popular.</p><ol>{p.operations.map(s=><li key={s}>{s}</li>)}</ol><p>Relevancia: estética y sociedad; proyecto final. Claridad: definiciones revisables. Tractabilidad: dos grabaciones y pasajes seleccionados. Originalidad pendiente de estado de la cuestión.</p></section>
    <section className="tcclose-panel"><h2>Estado de la cuestión · cribado inicial</h2><p>{readingIntro}</p>{['Núcleo','Complementaria'].map(group=><div key={group}><h3>{group}</h3><div className="tcclose-grid">{readingEntries.filter(e=>e[0]===group).map(([,author,title,reference,url,purpose])=><article key={url}><small>{author}</small><h4>{title}</h4><p>{reference}</p><p>{purpose}</p><a href={url}>Consultar fuente ↗</a></article>)}</div></div>)}<p className="tcclose-note">{readingNext}</p></section>
    <section className="tcclose-panel"><h2>Fuentes</h2><ul>{p.refs.map(([a,u])=><li key={u}><a href={u}>{a}</a></li>)}</ul><p>Fuentes primarias de Adorno pendientes de fichaje, ediciones y páginas por fijar. La reconstrucción estética se apoya en fuentes secundarias, no citas textuales de Adorno.</p></section>
  </main>
}
