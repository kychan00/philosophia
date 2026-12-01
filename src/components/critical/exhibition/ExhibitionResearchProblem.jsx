import { useState } from 'react'
import { Link } from 'react-router'
import { exhibitionRoute, researchStations } from '../../../data/criticalArtExhibition.js'
import { defenseGuide } from '../../../data/criticalArtDefenseGuide.js'
import './ExhibitionResearchProblem.css'

const formulations={objeto:defenseGuide.scope.object,problematica:defenseGuide.scope.problematic,problema:defenseGuide.scope.question}

// Grabado vectorial original: lente, nudo y pluma.
function ResearchEngraving({active}){
  return <svg className="art-expo-research-engraving" viewBox="0 0 720 252" role="img" aria-label="Tres arcos: lente que delimita el objeto, nudo que representa la problemática y pluma que formula la pregunta">
    <rect width="720" height="252" fill="#201719"/>
    <g fill="none" stroke="#b59061" strokeWidth="1.4">
      <rect x="9" y="9" width="702" height="234"/><rect x="16" y="16" width="688" height="220"/>
      <path d="M28 55Q35 24 68 28Q49 40 48 53Q66 39 86 38Q76 54 54 61M692 55Q685 24 652 28Q671 40 672 53Q654 39 634 38Q644 54 666 61"/>
      <path d="M28 197Q35 228 68 224Q49 212 48 199Q66 213 86 214M692 197Q685 228 652 224Q671 212 672 199Q654 213 634 214"/>
      {[132,360,588].map(x=><g key={x} transform={'translate('+x+' 0)'}><path d="M-84 213V102Q-84 45 0 30Q84 45 84 102V213M-90 218H90M-78 208H78"/><path d="M-91 99V207M91 99V207M-97 97H-85M85 97H97"/><circle cy="49" r="5" fill="#b59061"/></g>)}
      <path d="M229 126H260M251 118L261 126L251 134M459 126H490M481 118L491 126L481 134"/>
    </g>
    <g className="art-expo-research-symbol" data-active={active==='objeto'} stroke="#e1c28e" fill="none" strokeWidth="2.5" transform="translate(132 128)">
      <circle cx="-8" cy="-9" r="39" fill="#4c3033"/><circle cx="-8" cy="-9" r="29" strokeDasharray="3 4"/><path d="M20 19L51 50M25 14L56 45" strokeWidth="7"/><rect x="-20" y="-21" width="24" height="24" rx="2"/><path d="M-39 -9H-26M10 -9H23M-8 -40V-27M-8 9V22"/>
    </g>
    <g className="art-expo-research-symbol" data-active={active==='problematica'} stroke="#e1c28e" fill="none" strokeWidth="5" strokeLinecap="round" transform="translate(360 128)">
      <path d="M-57 -23C-25 -57 13 -56 31 -24C49 9 12 48 -17 28C-48 7 -22 -29 10 -20C43 -11 51 18 57 34"/>
      <path d="M-57 34C-51 18 -43 -11 -10 -20C22 -29 48 7 17 28C-12 48 -49 9 -31 -24C-13 -56 25 -57 57 -23" stroke="#bd796e"/>
    </g>
    <g className="art-expo-research-symbol" data-active={active==='problema'} stroke="#e1c28e" fill="none" strokeWidth="2.4" strokeLinejoin="round" transform="translate(588 128)">
      <path d="M-40 -42H26L42 -25V46H-40Z" fill="#4c3033"/><path d="M26 -42V-25H42M-27 -10H18M-27 4H14M-27 18H5"/>
      <path d="M-5 35Q11 -17 57 -51Q55 -2 20 19Z" fill="#98764c"/><path d="M-14 48L45 -36M18 8L42 0M28 -8L29 -25" strokeWidth="2"/>
    </g>
  </svg>
}
export default function ExhibitionResearchProblem(){
  const [active,setActive]=useState('objeto')
  const station=researchStations.find(s=>s.id===active)??researchStations[0]
  return <section className="art-expo-research" aria-labelledby="research-title">
    <div className="art-expo-research-head">
      <p className="art-expo-eyebrow">Gabinete de investigación · Tres operaciones</p>
      <h2 id="research-title">De la curiosidad a una pregunta filosófica</h2>
      <p>No es lo mismo aquello que investigamos, la dificultad que encontramos y la pregunta que debemos responder. Explore las tres estaciones.</p>
      <figure className="art-expo-figure"><ResearchEngraving active={active}/><figcaption>Alegoría vectorial original: la lente delimita, el nudo representa una tensión y la pluma formula la cuestión. No es una secuencia causal.</figcaption></figure>
    </div>
    <div className="art-expo-research-stations" role="group" aria-label="Estaciones de delimitación">
      {researchStations.map(s=><button key={s.id} type="button" aria-pressed={s.id===active} onClick={()=>setActive(s.id)}><span aria-hidden="true">{s.number}</span><strong>{s.label}</strong><small>{s.question}</small></button>)}
    </div>
    <article className="art-expo-research-detail" aria-live="polite">
      <p className="art-expo-eyebrow">{station.number} · {station.label}</p>
      <h3>{station.question}</h3><p>{station.body}</p>
      <div className="art-expo-research-formulation"><span>Formulación vigente</span><p>{formulations[station.id]}</p></div>
      <details className="art-expo-fold" key={station.id}><summary>Un ejemplo sencillo</summary><div><p>{station.example}</p></div></details>
      <p className="art-expo-open-question">{station.key}</p>
    </article>
    <div className="art-expo-research-boundary"><p className="art-expo-eyebrow">El recorte de la investigación</p><h3>Lo que estudiamos y lo que no</h3>
      <div><article><h4>Dentro del objeto</h4><p>La relación entre autonomía estética y mediación social en el arte, desde Adorno. Investigación teórico-conceptual.</p></article><article><h4>Ejemplos, no objeto</h4><p>Lechowski, Nach, Picasso y Chaplin ilustran la relación; no constituyen una muestra representativa ni un estudio comparativo exhaustivo.</p></article></div>
      <p className="art-expo-caption">Base: protocolo vigente y clase de Métodos de Investigación del 14 de septiembre de 2026. Los ejemplos y el grabado son elaboraciones didácticas propias, no citas de Barceló o Adorno.</p>
      <Link className="art-expo-text-link" to={exhibitionRoute('hipotesis')}>De la pregunta a la hipótesis →</Link>
    </div>
  </section>
}
