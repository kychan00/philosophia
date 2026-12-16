import { Link } from 'react-router'
import './EthicsClass10Sep.css'
import './EthicsClass29Oct.css'
import './EthicsClass10Nov.css'
import './EthicsContingentCases.css'
const cases=[
  [
    "Devolver un objeto prestado",
    "Un amigo me presta una herramienta para realizar un trabajo. Una vez terminado, se la devuelvo porque considero justo respetar aquello que le pertenece.",
    "El mismo amigo me pide que le devuelva la herramienta mientras se encuentra sumamente enojado y manifiesta su intención de agredir a otra persona con ella.",
    "En la primera situación, devolver lo prestado constituye una acción justa. En la segunda, devolverlo inmediatamente podría contribuir a una injusticia, por lo que sería razonable buscar una manera segura de evitar el daño y devolverlo posteriormente.",
    "Cumplir una obligación no garantiza que nuestra actuación sea justa en todas las circunstancias. Debemos examinar racionalmente aquello que hacemos."
  ],
  [
    "Ayudar económicamente a un amigo",
    "Un amigo me solicita dinero porque no tiene suficiente para comprar alimentos. Tengo la posibilidad de ayudarlo sin comprometer mis propias necesidades.",
    "El mismo amigo me solicita dinero para sobornar a una persona y obtener un beneficio injusto.",
    "En el primer caso, ayudarlo constituye una acción solidaria. En el segundo, negarme a entregarle dinero sería una forma de evitar participar en una injusticia.",
    "Ayudar a alguien no es necesariamente bueno por sí mismo. Es necesario examinar la finalidad de la ayuda. La amistad no justifica actuar injustamente."
  ],
  [
    "Decir la verdad sobre otra persona",
    "Un compañero es acusado injustamente de haber cometido un robo. Conozco los hechos y puedo declarar la verdad para demostrar su inocencia.",
    "Una persona me solicita información verdadera sobre la vida privada de ese mismo compañero con la intención de humillarlo públicamente.",
    "En el primer caso, debo comunicar aquello que sé para contribuir a la justicia. En el segundo, puedo negarme a proporcionar información privada que no existe una razón legítima para divulgar.",
    "No se trata de justificar la mentira, sino de reconocer que comunicar una información verdadera no siempre constituye una acción moralmente buena."
  ],
  [
    "Obedecer a una autoridad",
    "Un superior me solicita que distribuya equitativamente los recursos entre mis compañeros de trabajo.",
    "El mismo superior me ordena excluir injustamente a uno de ellos por motivos personales.",
    "En la primera situación, obedecer es compatible con la justicia. En la segunda, debería rechazar la orden injusta, incluso si hacerlo implica perder algún beneficio personal.",
    "La autoridad de quien ordena una acción no determina necesariamente su valor moral. Desde una perspectiva socrática, debemos examinar si aquello que se nos exige es justo."
  ],
  [
    "Defender a un amigo",
    "Un amigo está siendo acusado de una falta que no cometió. Tengo conocimiento de su inocencia y puedo defenderlo mediante argumentos y pruebas.",
    "Mi amigo realmente cometió la falta, pero me pide que lo defienda mintiendo para evitar las consecuencias.",
    "En el primer caso, defenderlo constituye una acción justa. En el segundo, actuar virtuosamente implica negarme a mentir y procurar que reconozca su responsabilidad y repare el daño.",
    "La verdadera amistad no consiste en justificar cualquier conducta, sino en contribuir a que el otro actúe correctamente."
  ]
]
const intro="Desde la perspectiva socrática, actuar virtuosamente implica examinar racionalmente nuestras acciones y orientar nuestra conducta hacia el bien y la justicia. Sin embargo, las circunstancias en las que actuamos no siempre son iguales. Por ello, es necesario analizar cada situación concreta antes de emitir un juicio moral."
const conclusion="Estos casos muestran que las circunstancias particulares de una acción deben ser examinadas antes de determinar su valor moral. Devolver un objeto, ayudar, comunicar la verdad, obedecer o defender a un amigo pueden ser acciones buenas, pero también pueden contribuir a una injusticia dependiendo de la situación.\n\nDesde la perspectiva socrática, la virtud exige que nuestras decisiones estén fundamentadas en el conocimiento y la búsqueda racional del bien, y no únicamente en la costumbre, la obediencia, los afectos o el beneficio personal."
const provenance="El primer ejemplo está inspirado en Platón, República I, 331c–d (la devolución de lo prestado cuando hacerlo puede causar daño); es una adaptación, no una cita. Los demás son ejercicios originales. El enfoque socrático es una inferencia a partir de las dos consignas del 30 de septiembre y de las notas del 17 de septiembre y 8 de octubre; no consta la sesión exacta del 29 de septiembre. La noción de contingencia se relaciona con la clase del 3 de septiembre, sin atribuir a Sócrates una teoría aristotélica de la prudencia."
export default function EthicsContingentCases(){
  return <main className="ethicsx-page eth10-page eth29-page ethnov-page ethcont-page">
    <div className="ethicsx-meander" aria-hidden="true"/>
    <nav className="ethicsx-nav eth10-nav"><Link to="/tareas">← Calendario y tareas</Link><Link to="/" className="ethicsx-brand"><span>Φ</span>Philosophia</Link><span>FI194 · ETHOS</span></nav>
    <header className="ethicsx-hero eth10-hero eth29-hero ethnov-hero"><div className="ethnov-cover"><div className="ethnov-cover-copy"><p className="ethicsx-kicker">ETHOS · PRAXIS · 2026-B</p><span className="ethnov-seal" aria-hidden="true">Σ</span><h1>Virtud y bien</h1><p className="ethnov-deck">Cinco casos contingentes de la actuación</p><p>Consigna del 30 de septiembre · 100 puntos · sin plazo visible.</p></div><div className="ethnov-cover-art"><figure className="ethcont-figure"><svg viewBox="0 0 400 200" role="img" aria-label="Una persona ante dos caminos, cada uno con circunstancias diferentes"><rect width="400" height="200" rx="8" fill="#edf3fa"/><circle cx="335" cy="30" r="18" fill="#e6c779"/><path d="M0 110L75 45 145 112 222 30 306 108 400 65V200H0Z" fill="#c8dce8"/><path d="M0 143Q90 100 200 142T400 130V200H0Z" fill="#b9ccb9"/><path d="M200 200Q200 151 105 102M200 200Q200 151 295 102" stroke="#f7e9c8" strokeWidth="20" strokeLinecap="round" fill="none"/>{[55,345].map(x=><g key={x}><path d={`M${x} 165v-32`} stroke="#78664a" strokeWidth="5"/><circle cx={x} cy="122" r="17" fill="#7c8f7e"/></g>)}<g stroke="#1a365d" strokeWidth="3" fill="none" strokeLinecap="round"><circle cx="200" cy="123" r="13" fill="#f3e5c9"/><path d="M200 136v25l-13 24m13-24 13 24M200 144l-17 12m17-12 17 12"/></g>{[[105,"A"],[295,"B"]].map(([x,label])=><g key={label}><rect x={x-19} y="70" width="38" height="30" rx="6" fill="#faf8f5" stroke="#1a365d"/><text x={x} y="90" fontSize="16" fontWeight="bold" textAnchor="middle" fill="#1a365d">{label}</text></g>)}</svg><figcaption>Una misma acción debe examinarse en circunstancias distintas. Ilustración original.</figcaption></figure><div className="ethnov-cover-quote"><small>Quaestio</small><strong>¿Qué hace justa una acción en esta situación concreta?</strong></div></div></div></header>
    <div className="ethnov-layout"><aside className="ethnov-index" aria-label="Índice"><p>Index casuum</p><div className="ethnov-index-items">{cases.map(([title],i)=><button key={title} type="button" onClick={()=>document.getElementById('ethcont-'+i)?.scrollIntoView({block:'start'})}><span>{i+1}</span><b>{title}</b></button>)}</div></aside>
    <article className="ethnov-article"><section><h2>Introducción</h2><p className="ethnov-body">{intro}</p><div className="ethcont-sequence" aria-label="Esquema de deliberación">{['Acción','Circunstancias','Examen racional','Bien y justicia'].map((item,i)=><span key={item}>{i>0?'→ ':''}{item}</span>)}</div></section>
    {cases.map(([title,a,b,judgment,reflection],i)=><section key={title} id={'ethcont-'+i}><header className="ethnov-heading"><span>{String(i+1).padStart(2,'0')}</span><div><p>Casus contingens</p><h2>{title}</h2></div></header><div className="ethcont-pair"><div><small>Situación A</small><p>{a}</p></div><div><small>Situación B</small><p>{b}</p></div></div><h3>Actuación conforme a la virtud y el bien</h3><p className="ethnov-body">{judgment}</p><div className="ethnov-simple"><span className="ethnov-label">Reflexión</span><p>{reflection}</p></div></section>)}
    <section><h2>Conclusión</h2>{conclusion.split('\n\n').map(p=><p className="ethnov-body" key={p}>{p}</p>)}<p className="ethnov-body">{provenance}</p><Link className="ethnov-system-link" to="/semestre/5/etica/clase/3-septiembre">Relacionar con la clase del 3 de septiembre →</Link><Link className="ethnov-system-link" to="/tareas/etica/ironia-socratica">Tarea de ironía socrática →</Link></section><footer className="ethnov-footer">Ejercicios e ilustración originales · 1 de diciembre de 2026. <Link to="/semestre/5/etica">Volver a Ética</Link></footer></article></div><div className="ethicsx-meander" aria-hidden="true"/>
  </main>
}
