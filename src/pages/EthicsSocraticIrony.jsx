import { Link } from 'react-router'
import './EthicsClass10Sep.css'
import './EthicsClass29Oct.css'
import './EthicsClass10Nov.css'
import './EthicsSocraticIrony.css'
const examples = [
  [
    "La justicia y las leyes",
    [
      "Una persona justa es aquella que siempre obedece las leyes.",
      "Tú que sabes qué es la justicia, ¿podrías explicarme algo? ¿Todas las leyes son necesariamente justas?",
      "No, también pueden existir leyes injustas.",
      "Entonces, si una ley ordenara castigar a una persona inocente, ¿sería justo obedecerla?",
      "No, porque estaría perjudicando a un inocente.",
      "¿Cómo puede ser justa una persona por obedecer siempre las leyes, si al hacerlo también puede cometer injusticias?",
      "Supongo que obedecer las leyes no es suficiente para ser justo."
    ],
    "La contradicción aparece al identificar la justicia con la obediencia absoluta a la ley."
  ],
  [
    "La riqueza y la felicidad",
    [
      "Todas las personas que tienen mucho dinero son felices.",
      "Me gustaría aprender de ti. ¿Puede una persona rica sentirse sola o vivir angustiada?",
      "Sí, por supuesto.",
      "¿Y considerarías feliz a una persona que vive constantemente angustiada y se siente profundamente sola?",
      "No necesariamente.",
      "Entonces, ¿cómo puedes afirmar que todas las personas ricas son felices?",
      "Parece que el dinero no garantiza la felicidad."
    ],
    "Se cuestiona la identificación de la riqueza material con la felicidad."
  ],
  [
    "La amistad y la lealtad",
    [
      "Un verdadero amigo siempre está de acuerdo conmigo.",
      "Como pareces conocer bien la amistad, quisiera preguntarte algo. Si estuvieras a punto de cometer una injusticia, ¿preferirías que tu amigo te apoyara o que te advirtiera?",
      "Que me advirtiera.",
      "Pero, al advertirte, ¿no estaría manifestando su desacuerdo contigo?",
      "Sí.",
      "Entonces, ¿dejaría de ser tu amigo precisamente por intentar evitar que cometieras una injusticia?",
      "No. Ahora veo que un amigo también puede estar en desacuerdo conmigo."
    ],
    "La amistad no consiste necesariamente en aprobar todas las acciones del otro, sino que también puede implicar una corrección honesta."
  ],
  [
    "La educación y la sabiduría",
    [
      "Toda persona que tiene un título universitario es sabia.",
      "Yo, que todavía tengo tanto por aprender, quisiera saber si una persona con un título puede equivocarse y negarse a reconocer sus errores.",
      "Claro que puede.",
      "¿Consideras sabio a quien se niega a reconocer aquello que desconoce?",
      "No, sería una persona arrogante.",
      "Entonces, ¿es suficiente tener un título universitario para poseer sabiduría?",
      "No. También es necesario reconocer los límites del propio conocimiento."
    ],
    "La sabiduría no se reduce a la posesión de conocimientos acreditados, sino que también implica reconocer la propia ignorancia."
  ],
  [
    "La bondad y el reconocimiento",
    [
      "Cualquier persona que dona dinero a los pobres es moralmente buena.",
      "Tú que conoces la bondad, ¿podrías aclararme si alguien puede donar dinero únicamente para mejorar su reputación?",
      "Sí, hay personas que hacen eso.",
      "¿Podría esa misma persona perjudicar deliberadamente a otras cuando nadie la observa?",
      "Sí.",
      "¿Dirías entonces que una donación basta para considerar moralmente buena a alguien que también comete injusticias deliberadamente?",
      "No. Tendría que considerar también sus demás acciones y sus intenciones."
    ],
    "Una acción aparentemente buena no es suficiente para determinar el carácter moral de una persona."
  ]
]
const intro = "La ironía socrática consiste en adoptar una posición de aparente ignorancia ante alguien que afirma poseer un conocimiento. Mediante preguntas, Sócrates conduce a su interlocutor a examinar sus propias afirmaciones, reconocer sus contradicciones y cuestionar aquello que consideraba verdadero."
const conclusion = "En estos ejemplos, la ironía socrática permite que el interlocutor reconozca los límites de su conocimiento mediante sus propias respuestas. Sócrates no impone inicialmente una definición, sino que examina las afirmaciones del otro hasta mostrar sus contradicciones. De esta manera, la ironía constituye un recurso para la reflexión filosófica y el examen racional de nuestras creencias."
export default function EthicsSocraticIrony(){
  return <main className="ethicsx-page eth10-page eth29-page ethnov-page socir-page">
    <div className="ethicsx-meander" aria-hidden="true"/>
    <nav className="ethicsx-nav eth10-nav"><Link to="/tareas">← Tareas</Link><Link to="/" className="ethicsx-brand"><span>Φ</span>Philosophia</Link><span>FI194 · ETHOS</span></nav>
    <header className="ethicsx-hero eth10-hero eth29-hero ethnov-hero"><div className="ethnov-cover">
      <div className="ethnov-cover-copy"><p className="ethicsx-kicker">ETHOS · DIALOGUS · 2026-B</p><span className="ethnov-seal" aria-hidden="true">Σ</span><h1>Ironía socrática</h1><p className="ethnov-deck">Cinco diálogos para examinar lo que creemos saber</p><p>Consigna del 30 de septiembre · 100 puntos · entrega sin fecha visible.</p></div>
      <div className="ethnov-cover-art"><svg className="socir-figure" viewBox="0 0 400 200" role="img" aria-label="Dos interlocutores dialogan bajo un pórtico; una pregunta abre la conversación"><rect width="400" height="200" rx="8" fill="#edf3fa"/><path d="M0 116L80 40l90 76 84-94 146 94V200H0Z" fill="#c8dce8"/><path d="M0 160Q160 118 400 156V200H0Z" fill="#c0d2bf"/><path d="M70 60h260L200 15Z" fill="#e9d9b7" stroke="#1a365d" strokeWidth="2"/><path d="M80 60v100m240-100v100" stroke="#1a365d" strokeWidth="7"/>{[140,260].map(x=><g key={x} transform={`translate(${x} 174)`} stroke="#1a365d" strokeWidth="3" strokeLinecap="round" fill="none"><circle cy="-65" r="13" fill="#f4e6ca"/><path d="M0-52v25l-15 27M0-27l15 27M0-43l-18 14M0-43l18 14"/></g>)}<rect x="167" y="65" width="66" height="41" rx="9" fill="#faf8f5" stroke="#1a365d"/><text x="200" y="95" textAnchor="middle" fontSize="27" fill="#1a365d">?</text></svg><div className="ethnov-cover-quote"><small>Quaestio</small><strong>¿Sé realmente lo que afirmo saber?</strong></div></div></div></header>
    <div className="ethnov-layout"><aside className="ethnov-index" aria-label="Índice"><p>Index dialogorum</p><div className="ethnov-index-items">{examples.map(([title],i)=><button key={title} type="button" onClick={()=>document.getElementById('socir-'+i)?.scrollIntoView({block:'start'})}><span>{i+1}</span><b>{title}</b></button>)}</div></aside>
    <article className="ethnov-article"><section><h2>Introducción</h2><p className="ethnov-body">{intro}</p><p className="ethnov-body">La ironía (aparente ignorancia) abre el diálogo; la refutación o elenchos examina las consecuencias. Los ejemplos son originales, no citas de Platón ni diálogos históricos.</p><div className="socir-process" aria-label="Secuencia del examen socrático">{['Afirmación','Pregunta','Contraejemplo','Revisión'].map((x,i)=><span key={x}>{i>0?'→ ':''}{x}</span>)}</div></section>
    {examples.map(([title,dialogue,reflection],i)=><section key={title} id={'socir-'+i}><header className="ethnov-heading"><span>{String(i+1).padStart(2,'0')}</span><div><p>Dialogus</p><h2>{title}</h2></div></header><div className="socir-dialogue">{dialogue.map((line,j)=><div key={j} className={j%2?'socir-socrates':'socir-interlocutor'}><small>{j%2?'Sócrates':'Interlocutor'}</small><p>{line}</p></div>)}</div><div className="ethnov-simple"><span className="ethnov-label">Reflexión</span><p>{reflection}</p></div></section>)}
    <section><h2>Conclusión</h2><p className="ethnov-body">{conclusion}</p><Link className="ethnov-system-link" to="/semestre/5/etica/clase/8-octubre">Relacionar con la dialéctica socrática →</Link></section><footer className="ethnov-footer">Ilustración vectorial y diálogos originales de PHILOSOPHIA · 1 de diciembre de 2026. <Link to="/semestre/5/etica">Volver a Ética</Link></footer></article></div><div className="ethicsx-meander" aria-hidden="true"/>
  </main>
}
