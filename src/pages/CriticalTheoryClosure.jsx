import { useState } from 'react'
import { Link } from 'react-router'
import { closureSections, closureGroups, finalModalities, finalChecklist, finalIdeas } from '../data/criticalClosure'
import { imagesForCriticalTheoryClass } from '../data/criticalTheoryImages'
import './CriticalTheoryClosure.css'

const classRoute = '/semestre/5/teoria-critica/clase/cierre'
const taskRoute = '/tareas/teoria-critica/proyecto-final'
const jump = id => document.getElementById(id)?.scrollIntoView({block:'start'})

function ProjectBrief({ full = false }) {
  const [checked, setChecked] = useState([])
  return <section className="tcclose-panel" id="proyecto-final">
    <p className="tcclose-kicker">Evaluación · Consigna de cierre</p>
    <h2>Proyecto final de Teoría Crítica</h2>
    <p>Elija un tema de Teoría Crítica y expóngalo ante el grupo. Envíe la presentación o un resumen como parte de la evaluación. Ambas modalidades son válidas.</p>
    <div className="tcclose-grid">{finalModalities.map(([name, description, example],i)=><article key={name}><span className="tcclose-kicker">Modalidad {i===0?'A':'B'}</span><h3>{name}</h3><p>{description}</p><p>{example}</p></article>)}</div>
    <div className="tcclose-grid">
      <article><h3>Confirmado en clase</h3><ul><li>Elección de un tema.</li><li>Exposición oral.</li><li>Enviar presentación o resumen.</li></ul></article>
      <article><h3>Por confirmar</h3><ul><li>Fecha y hora de exposición y entrega.</li><li>Duración, extensión y formato del archivo.</li><li>Canal de envío exacto y rúbrica específica.</li><li>Si es individual o en equipo.</li></ul></article>
    </div>
    <p className="tcclose-note">Encuadre del curso: exposición y defensa, 40% de la evaluación general según el registro del programa. La sesión de cierre no precisa una nueva ponderación. No se exige aquí un ensayo adicional ni un número de diapositivas.</p>
    {!full && <Link className="tcclose-link" to={taskRoute}>Abrir guía de proyecto y lista de preparación →</Link>}
    {full && <><h3>Ruta sugerida de preparación (no rúbrica docente)</h3><p aria-live="polite">{checked.length} de {finalChecklist.length} pasos marcados · progreso de esta visita</p><div className="tcclose-check">{finalChecklist.map((step,i)=><label key={step}><input type="checkbox" checked={checked.includes(i)} onChange={()=>setChecked(old=>old.includes(i)?old.filter(n=>n!==i):[...old,i])}/><span>{step}</span></label>)}</div>
    <Link className="tcclose-link" to="/tareas/teoria-critica/proyecto-final/arte-contradiccion">Protocolo en formación: El arte de la contradicción ↗</Link><h3>Delimitar el tema: cinco opciones editoriales</h3><div className="tcclose-grid">{finalIdeas.map(([title,question,source])=><article key={title}><h4>{title}</h4><p>{question}</p><small>Lectura de partida: {source}</small></article>)}</div>
    <h3>Estructura sugerida de la exposición</h3><ol><li>Problema, pregunta y tesis.</li><li>Contexto del autor y definición de conceptos.</li><li>Reconstrucción argumental con apoyo de pasajes.</li><li>Ejemplo o análisis de caso si corresponde a la modalidad.</li><li>Conclusión y referencias consultadas.</li></ol>
    <p>Si elige explicación teórica, no necesita inventar un caso contemporáneo. Si elige crítica social, el caso debe estar delimitado y las afirmaciones fácticas respaldadas. Ninguna opción exige cubrir todo el semestre.</p></>}
  </section>
}

function Shell({children, project=false}) {
  return <main className="tcclose">
    <nav className="tcclose-nav"><Link to="/semestre/5/teoria-critica">← Cuaderno de cátedra</Link><span>FI265 · 2026-B</span><Link to={project?classRoute:taskRoute}>{project?'Última clase':'Proyecto final'} ↗</Link></nav>
    <header className="tcclose-hero"><p className="tcclose-kicker">Dialectical Review · Cierre del semestre</p><h1>{project?'Proyecto final':'Concepto de Ilustración'}</h1><p>{project?'Dos modalidades, una consigna y una ruta de preparación.':'Horkheimer y Adorno · progreso, barbarie y resistencia.'}</p><small>Profesora: Dinora Hernández López · fecha de sesión por confirmar</small></header>
    {children}
    <footer className="tcclose-footer"><Link to="/semestre/5/teoria-critica">Volver a Teoría Crítica</Link><span>PHILOSOPHIA · notas de estudio</span></footer>
  </main>
}

export function CriticalFinalProject(){return <Shell project><ProjectBrief full/><p className="tcclose-note">Fuente: indicaciones de la sesión de cierre y encuadre registrado del curso. Las opciones, estructura y lista de preparación son propuestas de PHILOSOPHIA.</p><Link className="tcclose-link" to={classRoute}>Estudiar la clase de cierre ↗</Link></Shell>}

export default function CriticalTheoryClosure(){
  const [theme,setTheme]=useState(0)
  const [active,setActive]=useState(closureGroups[0][1][0])
  const selected=closureSections.find(s=>s[0]===active)
  const image=imagesForCriticalTheoryClass(classRoute)[0]
  return <Shell>
    <ProjectBrief/>
    <section className="tcclose-panel"><p className="tcclose-kicker">Folio I · Atlas temático</p><h2>La dialéctica de la Ilustración</h2>
      <figure className="tcclose-figure"><img src={import.meta.env.BASE_URL+image.imagePath} alt={image.alt}/><figcaption>{image.pedagogicalPurpose} {image.imageAttribution}. {image.sourceBoundary}</figcaption></figure>
      <p>Seleccione un núcleo y un apartado. Las conexiones son relaciones editoriales de estudio, no una secuencia causal.</p>
      <div className="tcclose-tabs" role="group" aria-label="Núcleos del atlas">{closureGroups.map(([label,ids],i)=><button key={label} type="button" aria-pressed={theme===i} onClick={()=>{setTheme(i);setActive(ids[0])}}>{label}</button>)}</div>
      <div className="tcclose-atlas"><div className="tcclose-nodes" role="group" aria-label="Apartados del núcleo">{closureGroups[theme][1].map(id=><button key={id} type="button" aria-pressed={id===active} onClick={()=>setActive(id)}>{closureSections.find(s=>s[0]===id)[1]}</button>)}</div><article className="tcclose-inspector"><p className="tcclose-kicker">Inspector · síntesis de estudio</p><h3>{selected[1]}</h3><p>{selected[2]}</p><p><strong>En palabras simples:</strong> {selected[4]}</p><button type="button" onClick={()=>jump('tcclose-'+active)}>Ir al desarrollo ↓</button></article></div>
    </section>
    <section className="tcclose-panel"><p className="tcclose-kicker">Folio II · Desarrollo de clase</p><h2>Cuaderno de estudio</h2><p>Paráfrasis de las explicaciones docentes; preguntas, diagramas y contrastes son ayudas editoriales. No se atribuyen citas literales ni páginas no cotejadas.</p>
      <div className="tcclose-index">{closureSections.map(([id,title],i)=><button type="button" key={id} onClick={()=>jump('tcclose-'+id)}>{String(i+1).padStart(2,'0')} · {title}</button>)}</div>
      {closureSections.map(([id,title,question,body,simple,diagram,review],i)=><article className="tcclose-folio" key={id} id={'tcclose-'+id}>
        <p className="tcclose-kicker">Apartado {String(i+1).padStart(2,'0')} · Explicación de clase</p><h3>{title}</h3><p className="tcclose-question">{question}</p><p>{body}</p>
        <div className="tcclose-diagram" role="group" aria-label="Relaciones de estudio">{diagram.split('|').map((node,n)=><div key={node}><span>{n+1}</span>{node}</div>)}</div>
        <p className="tcclose-simple"><strong>En palabras simples:</strong> {simple}</p>
        <details><summary>Guía de lectura de la figura</summary><p><strong>Qué representa:</strong> tres aspectos de {title.toLowerCase()}.</p><p><strong>Cómo leerla:</strong> compare los elementos; no hay una flecha causal ni una identidad automática.</p><p><strong>Por qué está aquí:</strong> permite recuperar la pregunta del apartado: {question}</p><p><strong>Qué debe quedar claro:</strong> {simple}</p></details>
        <details><summary>Pregunta de recuperación editorial</summary><p>{review}</p><p>Vuelva a la explicación y justifique la respuesta con los contrastes del apartado.</p></details>
        <div className="tcclose-prevnext">{i>0&&<button type="button" onClick={()=>jump('tcclose-'+closureSections[i-1][0])}>← Anterior</button>}{i<closureSections.length-1&&<button type="button" onClick={()=>jump('tcclose-'+closureSections[i+1][0])}>Siguiente →</button>}</div>
      </article>)}
    </section>
    <section className="tcclose-panel"><h2>Lecturas y límites documentales</h2><p>Horkheimer y Adorno, <em>Dialéctica de la Ilustración</em>: Concepto de Ilustración y los dos excursos. Horkheimer, <em>Medios y fines</em>; Freud, <em>El malestar en la cultura</em>; Lukács, <em>La cosificación y la conciencia de clase del proletariado</em>; Homero, <em>Odisea</em>; Sófocles, <em>Edipo rey</em>. La clase menciona además a Pierre Hadot y a Levinas.</p><p>La edición, páginas, título del documental y título del libro de la docente no se fijan sin cotejo. La memoria crítica se menciona pero no se desarrolla suficientemente. Se conserva el carácter interpretativo de las analogías.</p><Link className="tcclose-link" to={taskRoute}>Preparar la exposición final →</Link></section>
  </Shell>
}
