import { Link } from 'react-router'
import SubjectTasksPanel from '../components/SubjectTasksPanel'

const readings = [
  {
    number: 'I',
    author: 'Dagfinn Føllesdal',
    title: 'Filosofía analítica: ¿qué es y por qué uno debería involucrarse?',
    note: 'El surgimiento de la filosofía analítica · pp. 19–42',
  },
  {
    number: 'II',
    author: 'Peter M. S. Hacker',
    title: 'El surgimiento de la filosofía analítica del siglo XX',
    note: 'El surgimiento de la filosofía analítica · pp. 95–132',
  },
  {
    number: 'III',
    author: 'Hans-Johann Glock',
    title: 'Breve panorama histórico',
    note: '¿Qué es la filosofía analítica? · capítulo II · texto cotejado: 40–86; atlas 2D: 40–86; capítulo completo (47 páginas)',
    route: '/semestre/5/filosofia-analitica/lectura/glock-capitulo-2',
  },
  {
    number: 'IV',
    author: 'P. F. Strawson',
    title: 'Sobre el referir',
    note: 'Ejemplo canónico de filosofía del lenguaje',
  },
  {
    number: 'V',
    author: 'W. V. O. Quine',
    title: 'Dos dogmas del empirismo',
    note: 'Desde un punto de vista lógico · capítulo II',
  },
  {
    number: 'VI',
    author: 'John Rawls',
    title: 'Justicia como equidad',
    note: 'Ejemplo de ética y filosofía política analítica',
  },
  {
    number: 'VII',
    author: 'Alonso Nava Amezcua',
    title: 'Tecnociencia, entorno y sujeto tecnocientífico',
    note: 'Recomendación complementaria del profesor · Eikasía, 134 (2026), 21–30 · no es tarea obligatoria',
    route: '/semestre/5/filosofia-analitica/lectura/nava-tecnociencia',
  },
]

const stages = [
  ['01', 'Logicismo'],
  ['02', 'Giro lingüístico'],
  ['03', 'Positivismo lógico'],
  ['04', 'Lenguaje natural'],
]

const marks = [
  ['p', '11%', '8%'],
  ['∴', '20%', '84%'],
  ['⊢', '48%', '6%'],
  ['q', '60%', '87%'],
  ['↔', '79%', '9%'],
  ['∀x', '86%', '78%'],
]

export default function AnalyticPhilosophy() {
  return (
    <main className="analytic-page">
      <div className="analytic-paper" aria-hidden="true" />

      <div className="analytic-marks" aria-hidden="true">
        {marks.map(([char, top, left]) => (
          <span
            key={`${char}-${top}`}
            style={{ '--top': top, '--left': left }}
          >
            {char}
          </span>
        ))}
      </div>

      <nav className="analytic-nav">
        <Link to="/semestre/5">← Quinto semestre</Link>

        <Link to="/" className="analytic-brand">
          <span>Φ</span>
          Philosophia
        </Link>

        <span>FI264 · 2026-B</span>
      </nav>

      <header className="analytic-hero">
        <div className="analytic-formula" aria-hidden="true">
          p → q
        </div>

        <div className="analytic-hero-inner">
          <p className="analytic-kicker">
            Ratio · Analysis · Argumentum
          </p>

          <div className="analytic-seal">∴</div>

          <h1>
            Filosofía
            <em>Analítica</em>
          </h1>

          <p className="analytic-intro">
            Un curso sobre el problema de definir una tradición filosófica
            que no se deja reducir a una doctrina, un tema, una escuela
            ni un único método.
          </p>

          <div className="analytic-question">
            <span>Problema rector</span>
            <strong>
              ¿Qué es filosofía analítica y qué no es filosofía analítica?
            </strong>
          </div>
        </div>
      </header>

      <SubjectTasksPanel subjectCode="FI264" />

      <section className="analytic-classes">
        <div className="analytic-section-heading">
          <span>I</span>
          <div>
            <p>Archivum lectionum</p>
            <h2>Clases</h2>
          </div>
        </div>

        <Link
          to="/semestre/5/filosofia-analitica/clase/17-agosto"
          className="analytic-class-card"
        >
          <div className="analytic-date">
            <strong>XVII</strong>
            <span>VIII · MMXXVI</span>
          </div>

          <div className="analytic-class-copy">
            <span>Primera clase · Taxonomía</span>
            <h3>Clase del 17 de agosto</h3>
            <p>
              Mitos, filosofía analítica frente a filosofía continental,
              criterios de clasificación y el problema de la demarcación.
            </p>
          </div>

          <div className="analytic-enter">
            <span>Abrir análisis</span>
            <b>↗</b>
          </div>
        </Link>
      

        <Link
          to="/semestre/5/filosofia-analitica/clase/19-agosto"
          className="analytic-class-card"
        >
          <div className="analytic-date">
            <strong>XIX</strong>
            <span>VIII · MMXXVI</span>
          </div>

          <div className="analytic-class-copy">
            <span>Segunda clase · Análisis y lenguaje</span>
            <h3>Clase del 19 de agosto</h3>
            <p>
              Taxonomía filosófica, análisis lingüístico, etapas de la
              tradición, Waismann y formalización lógica.
            </p>
          </div>

          <div className="analytic-enter">
            <span>Abrir análisis</span>
            <b>↗</b>
          </div>
        </Link>
        <Link
          to="/semestre/5/filosofia-analitica/clase/24-agosto"
          className="analytic-class-card"
        >
          <div className="analytic-date">
            <strong>XXIV</strong>
            <span>VIII · MMXXVI</span>
          </div>

          <div className="analytic-class-copy">
            <span>Tercera clase · Frege, lenguaje y positivismo lógico</span>
            <h3>De la lógica al giro lingüístico</h3>
            <p>
              Logicismo, paradoja de Russell, sentido y referencia,
              Wittgenstein, positivismo lógico, verificacionismo y Popper.
            </p>
          </div>

          <div className="analytic-enter">
            <span>Abrir análisis</span>
            <b>↗</b>
          </div>
        </Link>

        <Link
          to="/semestre/5/filosofia-analitica/clase/26-agosto"
          className="analytic-class-card"
        >
          <div className="analytic-date">
            <strong>XXVI</strong>
            <span>VIII · MMXXVI</span>
          </div>

          <div className="analytic-class-copy">
            <span>Cuarta clase · Føllesdal, demarcación y justificación</span>
            <h3>Genealogía, argumento y análisis del lenguaje</h3>
            <p>
              Waismann, Moore y Quine; doctrinas, problemas, método y afiliación
              genética; Frege, Bolzano y el límite de la genealogía; argumento,
              justificación y análisis lingüístico como herramienta.
            </p>
          </div>

          <div className="analytic-enter">
            <span>Abrir análisis</span>
            <b>↗</b>
          </div>
        </Link>
        <Link
          to="/semestre/5/filosofia-analitica/clase/31-agosto"
          className="analytic-class-card"
        >
          <div className="analytic-date">
            <strong>XXXI</strong>
            <span>VIII · MMXXVI</span>
          </div>
          <div className="analytic-class-copy">
            <span>Quinta clase · Lenguaje, justificación y conocimiento</span>
            <h3>Wittgenstein contra Wittgenstein</h3>
            <p>
              Argumentación racional, equilibrio reflexivo, giro lingüístico,
              juegos de lenguaje, epistemología, intuición y retórica.
            </p>
          </div>
          <div className="analytic-enter">
            <span>Abrir análisis</span><b>↗</b>
          </div>
        </Link>
        <Link
          to="/semestre/5/filosofia-analitica/clase/2-septiembre"
          className="analytic-class-card"
        >
          <div className="analytic-date">
            <strong>II</strong>
            <span>IX · MMXXVI</span>
          </div>
          <div className="analytic-class-copy">
            <span>Sexta clase · Hermenéutica, positivismo y demarcación</span>
            <h3>¿Qué hace analítica a la filosofía analítica?</h3>
            <p>
              Ciencia unificada, Comte, positivismo lógico, realismo,
              dependencia teórica de las leyes, anacronismo y cuatro
              criterios provisionales de la tradición.
            </p>
          </div>
          <div className="analytic-enter">
            <span>Abrir análisis</span><b>↗</b>
          </div>
        </Link>
              <Link
          to="/semestre/5/filosofia-analitica/clase/7-septiembre"
          className="analytic-class-card"
        >
          <div className="analytic-date">
            <strong>VII</strong>
            <span>IX &middot; MMXXVI</span>
          </div>

          <div className="analytic-class-copy">
            <span>Séptima clase &middot; Hacker, Frege y el giro linguistico</span>
            <h3>Lenguaje, logica y tradicion analitica</h3>
            <p>
              Contexto historico de la filosofia analitica, giro linguistico,
              logica formal, referencia y sentido, los dos Wittgenstein,
              significado como uso y el problema de definir la tradicion.
            </p>
          </div>

          <div className="analytic-enter">
            <span>Abrir analisis</span>
            <b>&#8599;</b>
          </div>
        </Link>
        <Link
          to="/semestre/5/filosofia-analitica/clase/9-septiembre"
          className="analytic-class-card"
        >
          <div className="analytic-date">
            <strong>IX</strong>
            <span>IX · MMXXVI</span>
          </div>

          <div className="analytic-class-copy">
            <span>Octava clase · Frege, Kant y objetividad</span>
            <h3>Pensamiento, verdad y condiciones del conocer</h3>
            <p>
              Pensamiento frente a pensar, forma lógica, platonismo de Frege,
              concepto y criterio de verdad, fenómeno y noúmeno, correspondencia
              y adecuación, juicios sintéticos a priori y Frege frente a Kant.
            </p>
          </div>

          <div className="analytic-enter">
            <span>Abrir análisis</span>
            <b>↗</b>
          </div>
        </Link>

        <Link
          to="/semestre/5/filosofia-analitica/clase/14-septiembre"
          className="analytic-class-card"
        >
          <div className="analytic-date">
            <strong>XIV</strong>
            <span>IX · MMXXVI</span>
          </div>

          <div className="analytic-class-copy">
            <span>Novena clase · Frege, Russell y Wittgenstein</span>
            <h3>Pensamiento, lenguaje, representación y límites</h3>
            <p>
              Pensamiento objetivo y tercer reino, giro lingüístico,
              isomorfismo lógico, proposición y representación, decir y mostrar,
              límites del simbolismo, filosofía como clarificación y paso del
              primer al segundo Wittgenstein.
            </p>
          </div>

          <div className="analytic-enter">
            <span>Abrir análisis</span>
            <b>↗</b>
          </div>
        </Link>

        <Link
          to="/semestre/5/filosofia-analitica/clase/21-septiembre"
          className="analytic-class-card"
        >
          <div className="analytic-date">
            <strong>XXI</strong>
            <span>IX · MMXXVI</span>
          </div>

          <div className="analytic-class-copy">
            <span>Décima clase · G. E. Moore y los orígenes</span>
            <h3>Platonismo, análisis y sentido común</h3>
            <p>
              Idealismo británico, realismo pluralista, conceptos y proposiciones,
              tres sentidos de análisis, lenguaje, circularidad, paráfrasis,
              análisis conectivo y el problema del mundo exterior.
            </p>
          </div>

          <div className="analytic-enter">
            <span>Abrir análisis</span>
            <b>↗</b>
          </div>
        </Link>

        <Link
          to="/semestre/5/filosofia-analitica/clase/23-septiembre"
          className="analytic-class-card"
        >
          <div className="analytic-date">
            <strong>XXIII</strong>
            <span>IX · MMXXVI</span>
          </div>

          <div className="analytic-class-copy">
            <span>Undécima clase · Bertrand Russell</span>
            <h3>Relaciones, análisis y objetividad matemática</h3>
            <p>
              Relaciones externas, pluralidad, análisis contra síntesis,
              Leibniz, Kant y lo sintético a priori, Frege y logicismo,
              realismo platónico, análisis lógico y teoría referencial.
            </p>
          </div>

          <div className="analytic-enter">
            <span>Abrir análisis</span>
            <b>↗</b>
          </div>
        </Link>

        <Link
          to="/semestre/5/filosofia-analitica/clase/28-septiembre"
          className="analytic-class-card"
        >
          <div className="analytic-date">
            <strong>XXVIII</strong>
            <span>IX · MMXXVI</span>
          </div>

          <div className="analytic-class-copy">
            <span>Duodécima clase · Russell y teoría de las descripciones</span>
            <h3>Descripciones, referente y forma lógica</h3>
            <p>
              Del Russell ontológicamente abundante al giro de 1905:
              teoría de las descripciones, rey de Francia, forma gramatical
              frente a forma lógica, paráfrasis y bivalencia.
            </p>
          </div>

          <div className="analytic-enter">
            <span>Abrir análisis</span>
            <b>↗</b>
          </div>
        </Link>

        <Link
          to="/semestre/5/filosofia-analitica/clase/30-septiembre"
          className="analytic-class-card"
        >
          <div className="analytic-date">
            <strong>XXX</strong>
            <span>IX · MMXXVI</span>
          </div>

          <div className="analytic-class-copy">
            <span>Decimotercera clase · El giro lingüístico</span>
            <h3>Del origen de la analítica al Tractatus</h3>
            <p>
              Cierre de Moore y Russell como primera etapa, p. 117 de Hacker,
              Rorty, Tractatus, Frege 1884, principio contextual, Bentham y
              el problema de distinguir antecedentes de una transformación histórica.
            </p>
          </div>

          <div className="analytic-enter">
            <span>Abrir análisis</span>
            <b>↗</b>
          </div>
        </Link>

        <Link
          to="/semestre/5/filosofia-analitica/clase/7-octubre"
          className="analytic-class-card"
        >
          <div className="analytic-date">
            <strong>VII</strong>
            <span>X · MMXXVI</span>
          </div>

          <div className="analytic-class-copy">
            <span>Decimocuarta clase · Wittgenstein y positivismo lógico</span>
            <h3>Clarificación, metafísica, verificación y forma lógica</h3>
            <p>
              Hacker pp. 126–130: recepción del Tractatus en el Círculo de Viena,
              decir y mostrar, principio de verificación, empirismo consistente,
              Carnap y el problema de convertir lo inefable en inexistente.
            </p>
          </div>

          <div className="analytic-enter">
            <span>Abrir análisis</span>
            <b>↗</b>
          </div>
        </Link>


        <Link to="/semestre/5/filosofia-analitica/clase/14-octubre" className="analytic-class-card">
          <div className="analytic-date">
            <strong>XIV</strong>
            <span>X · MMXXVI</span>
          </div>
          <div className="analytic-class-copy">
            <span>Decimoquinta clase · Cierre de Peter Hacker</span>
            <h3>Las ocho críticas al positivismo lógico</h3>
            <p>Unidad de las ciencias; fenomenalismo y fisicalismo; significado y verdad; Popper,
              ciencias sociales y transición al análisis del lenguaje ordinario. Próxima lectura: Glock.</p>
          </div>
          <div className="analytic-enter"><span>Abrir análisis</span><b>↗</b></div>
        </Link>

        <Link to="/semestre/5/filosofia-analitica/clase/21-octubre" className="analytic-class-card">
          <div className="analytic-date"><strong>XXI</strong><span>X · MMXXVI</span></div>
          <div className="analytic-class-copy"><span>Decimoséptima clase · Glock pp. 46–49</span><h3>Fundamentos matemáticos, Bolzano, Boole y Frege</h3><p>Crisis de la matemática, formalización, lógica de funciones, antipsicologismo y cuantificación universal. La lectura concluyó en la página 49.</p></div>
          <div className="analytic-enter"><span>Abrir análisis</span><b>↗</b></div>
        </Link>

        <Link to="/semestre/5/filosofia-analitica/clase/19-octubre" className="analytic-class-card">
          <div className="analytic-date">
            <strong>XIX</strong>
            <span>X · MMXXVI</span>
          </div>
          <div className="analytic-class-copy">
            <span>Decimosexta clase · Hans-Johann Glock</span>
            <h3>Prehistoria del análisis y revolución copernicana</h3>
            <p>
              Dos sentidos del análisis; Descartes, Leibniz y empirismo; juicios analíticos
              y sintéticos, sintético a priori, Kant, idealismo, naturalismo y neokantismo.
            </p>
          </div>
          <div className="analytic-enter"><span>Abrir análisis</span><b>↗</b></div>
        </Link>

        <Link to="/semestre/5/filosofia-analitica/clase/26-octubre" className="analytic-class-card">
          <div className="analytic-date"><strong>XXVI</strong><span>X · MMXXVI</span></div>
          <div className="analytic-class-copy">
            <span>Decimoctava clase · Glock pp. 50–53</span>
            <h3>Frege, Russell y la rebelión contra el idealismo</h3>
            <p>
              Función y cuantificación; sentido, referencia y tercer reino; paradoja de Russell,
              teoría de tipos, idealismo británico, relaciones y crítica de Moore a la verdad como coherencia.
            </p>
          </div>
          <div className="analytic-enter"><span>Abrir análisis</span><b>↗</b></div>
        </Link>
        <Link to="/semestre/5/filosofia-analitica/clase/28-octubre" className="analytic-class-card">
          <div className="analytic-date"><strong>XXVIII</strong><span>X · MMXXVI</span></div>
          <div className="analytic-class-copy">
            <span>Decimonovena clase · Glock · teoría de las descripciones</span>
            <h3>Moore, Russell y la estructura lógica oculta</h3>
            <p>Monismo y análisis, lógica fregeana, rey de Francia, descripción definida, bivalencia, objeciones docentes y límites del decir.</p>
          </div>
          <div className="analytic-enter"><span>Abrir análisis</span><b>↗</b></div>
        </Link>
        <Link to="/semestre/5/filosofia-analitica/clase/rawls-justicia-como-equidad" className="analytic-class-card">
          <div className="analytic-date"><strong>RAWLS</strong><span>XII · MMXXVI</span></div>
          <div className="analytic-class-copy"><span>Sesión de cierre · registro 3 diciembre</span><h3>John Rawls · Justicia como equidad</h3><p>Libertad igual, desigualdades justificables, crítica al utilitarismo y análisis de instituciones.</p></div>
          <div className="analytic-enter"><span>Abrir análisis</span><b>↗</b></div>
        </Link>


</section>

      <section className="analytic-course-map">
        <div className="analytic-section-heading">
          <span>II</span>
          <div>
            <p>Ordo cursus</p>
            <h2>Cuatro etapas</h2>
          </div>
        </div>

        <div className="analytic-stages">
          {stages.map(([number, label]) => (
            <div key={number}>
              <span>{number}</span>
              <strong>{label}</strong>
            </div>
          ))}
        </div>
      </section>

      <section className="analytic-readings">
        <div className="analytic-section-heading">
          <span>III</span>
          <div>
            <p>Bibliotheca</p>
            <h2>Lecturas del curso</h2>
          </div>
        </div>

        <div className="analytic-reading-list">
          {readings.map((reading) => (
            <article key={reading.number}>
              <span>{reading.number}</span>
              <div>
                <p>{reading.author}</p>
                <h3>{reading.title}</h3>
                <small>{reading.note}</small>
                {reading.route && (
                  <Link to={reading.route} style={{
                    display: 'inline-block', marginTop: '12px',
                    padding: '9px 11px', border: '1px solid currentColor',
                    color: 'inherit', textDecoration: 'none',
                    font: '700 11px Arial, sans-serif', letterSpacing: '.08em',
                  }}>EXPLORAR SISTEMA 2D ↗</Link>
                )}
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="analytic-evaluation">
        <div>
          <p>Evaluatio</p>
          <h2>Evaluación</h2>
          <span>
            El curso se acumula mediante reportes de lectura;
            no habrá examen ni trabajo final.
          </span>
        </div>

        <div className="analytic-eval-grid">
          <div>
            <strong>80%</strong>
            <span>Reportes de lectura</span>
          </div>
          <div>
            <strong>20%</strong>
            <span>Participación y asistencia</span>
          </div>
        </div>
      </section>

      <footer className="analytic-footer">
        <Link to="/semestre/5">← Quinto semestre</Link>
        <span>p &nbsp; ∴ &nbsp; q</span>
        <span>Analytica · MMXXVI</span>
      </footer>
    </main>
  )
}
