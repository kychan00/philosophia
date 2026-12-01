import { useState } from 'react'
import { Link } from 'react-router'
import { exhibitionRoute, hypothesisCases } from '../../../data/criticalArtExhibition.js'
import { defenseGuide } from '../../../data/criticalArtDefenseGuide.js'
import './ExhibitionHypothesis.css'

function HypothesisEngraving({active}){
  return <svg className="art-expo-hypothesis-engraving" viewBox="0 0 680 340" role="img" aria-label="Tríptico original: un pergamino simboliza el mensaje; una figura geométrica, la innovación formal; dos cintas entrelazadas rodean una fractura, la relación entre forma y contradicción social">
    <rect width="680" height="340" fill="#1d1517"/>
    <g stroke="#b58b54" fill="none" strokeWidth="1.4">
      <rect x="8" y="8" width="664" height="324"/><rect x="15" y="15" width="650" height="310"/>
      {[0,1].map(i=><g key={i} transform={i?'translate(680 0) scale(-1 1)':undefined}><path d="M25 90Q26 30 89 25Q54 40 47 63Q66 47 87 45Q71 71 47 79Q66 80 78 97Q44 91 25 111Z" fill="#b58b54" fillOpacity=".2"/><path d="M25 250Q26 310 89 315Q54 300 47 277Q66 293 87 295Q71 269 47 261Q66 260 78 243Q44 249 25 229Z" fill="#b58b54" fillOpacity=".2"/></g>)}
      {[125,340,555].map(x=><g key={x} transform={'translate('+x+' 0)'}><path d="M-91 283V125Q-91 58 0 35Q91 58 91 125V283M-85 278H85M-96 289H96"/><path d="M-83 270V126Q-83 65 0 44Q83 65 83 126V270"/><circle cy="67" r="7" fill="#644132"/></g>)}
      <path d="M215 169H248M239 162L248 169L239 176M432 169H465M456 162L465 169L456 176"/>
    </g>
    <g className="art-expo-hypothesis-symbol" data-active={active==='mensaje'} transform="translate(125 170)" stroke="#e3c28a" strokeWidth="2" strokeLinejoin="round" fill="none">
      <path d="M-46 -66H39Q60 -66 60 -47Q60 -34 43 -34H36V59H-45Q-62 59 -62 42Q-62 28 -46 28Z" fill="#6e5140"/><path d="M36 -47Q36 -34 43 -34M-46 28H24Q38 28 38 42Q38 59 20 59"/>
      {[-34,-18,-2,14].map(y=><path key={y} d={'M-29 '+y+'H20'}/>)}
      <path d="M-20 -48H9" strokeWidth="4"/>
    </g>
    <g className="art-expo-hypothesis-symbol" data-active={active==='forma'} transform="translate(340 170)" stroke="#e3c28a" strokeWidth="2" fill="none">
      <circle r="66" strokeDasharray="3 6"/><path d="M0 -58L51 30H-51Z" fill="#63383d"/><path d="M0 58L-51 -30H51Z" fill="#a98250" fillOpacity=".32"/><circle r="25" fill="#392428"/><path d="M-45 -45L45 45M45 -45L-45 45" stroke="#c3897f" strokeWidth="1.2"/><circle r="9" fill="#d9b67c"/>
    </g>
    <g className="art-expo-hypothesis-symbol" data-active={active==='articulacion'} transform="translate(555 170)" stroke="#e3c28a" strokeWidth="2" fill="none">
      <circle r="67" strokeDasharray="2 5"/><path d="M-61 -28C-15 -78 11 16 60 -26M-61 28C-12 78 12 -16 60 26" stroke="#e0b675" strokeWidth="11" strokeLinecap="round"/><path d="M-60 -30C-22 12 22 -12 60 30M-60 30C-22 -12 22 12 60 -30" stroke="#b67771" strokeWidth="7" strokeLinecap="round"/>
      <circle r="31" fill="#352125" stroke="#e3c28a"/><path d="M0 -25L-8 -11L5 -2L-5 8L9 17L0 26" strokeWidth="3"/>
    </g>
    <g fontFamily="Georgia,serif" fontSize="15" fill="#dfc497" textAnchor="middle"><text x="125" y="267">MENSAJE</text><text x="340" y="267">NOVEDAD</text><text x="555" y="267">RELACIÓN</text></g>
  </svg>
}

export default function ExhibitionHypothesis(){
  const [active,setActive]=useState('articulacion')
  const selected=hypothesisCases.find(c=>c.id===active)??hypothesisCases[2]
  return <section className="art-expo-hypothesis" aria-labelledby="hypothesis-title">
    <p className="art-expo-eyebrow">Cámara de la hipótesis · Una respuesta provisional</p>
    <h2 id="hypothesis-title">La contradicción adquiere una forma</h2>
    <blockquote className="art-expo-hypothesis-thesis"><span>Hipótesis de la investigación</span><p>{defenseGuide.scope.hypothesis}</p></blockquote>
    <p>El problema no se resuelve eligiendo entre forma y contenido. Se trata de examinar su relación y las condiciones sociales que constituyen la obra.</p>
    <figure className="art-expo-figure"><HypothesisEngraving active={active}/><figcaption>Tríptico vectorial original. Pergamino: mensaje; geometría: innovación; cintas entrelazadas y fractura: articulación formal de tensiones. Las figuras no representan niveles de criticidad.</figcaption></figure>
    <div className="art-expo-hypothesis-choices" role="group" aria-label="Contrastes de la hipótesis">
      {hypothesisCases.map(c=><button type="button" key={c.id} onClick={()=>setActive(c.id)} aria-pressed={c.id===active}><span aria-hidden="true">{c.roman}</span><strong>{c.label}</strong><small>{c.subtitle}</small></button>)}
    </div>
    <article className="art-expo-hypothesis-detail" data-case={selected.id} aria-live="polite">
      <p className="art-expo-eyebrow">Experimento conceptual · {selected.roman}</p><h3>{selected.label}</h3>
      <p className="art-expo-hypothesis-scene">{selected.scene}</p><p>{selected.reading}</p><p className="art-expo-open-question">{selected.limit}</p>
    </article>
    <div className="art-expo-hypothesis-relation"><p className="art-expo-eyebrow">El argumento que habrá que defender</p><h3>Una relación, no una fórmula</h3>
      <div className="art-expo-hypothesis-terms"><article><h4>Mediación social</h4><p>Materiales, condiciones históricas y antagonismos.</p></article><span aria-hidden="true">↔</span><article><h4>Autonomía estética</h4><p>Organización relativamente propia de esos materiales.</p></article></div>
      <p className="art-expo-hypothesis-result">Posibilidad de hacer perceptibles y cuestionables las contradicciones sociales.</p>
      <details className="art-expo-fold"><summary>¿Qué no demuestra la hipótesis?</summary><div><p>Ni que toda obra sea crítica, ni que la autonomía baste para garantizar resistencia, ni que una experiencia estética transforme por sí sola las condiciones materiales. Los ejemplos ilustran la pregunta; no constituyen una comprobación universal.</p></div></details>
      <p className="art-expo-caption">Formulación del protocolo vigente. Los tres casos son contrastes hipotéticos propios, no citas ni ejemplos de Adorno. Fundamento conceptual: la dialéctica negativa y el doble carácter del arte, desarrollados en los capítulos siguientes.</p>
      <Link className="art-expo-text-link" to={exhibitionRoute('dialectica-negativa')}>Fundamentar la hipótesis →</Link>
    </div>
  </section>
}
