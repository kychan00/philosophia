import { monologue } from './criticalArtMonologue.js'
export const exhibitionBase = "/semestre/5/teoria-critica/exposicion/arte-contradiccion"
export const exhibitionCourse = '/semestre/5/teoria-critica'
const registry = [
  {
    "id": "introduccion",
    "sourceTitle": "Introducción",
    "interactive": true
  },
  {
    "id": "objeto-problematica-problema",
    "sourceTitle": "Objeto, problemática y problema",
    "interactive": true
  },
  {
    "id": "hipotesis",
    "sourceTitle": "Hipótesis",
    "interactive": true
  },
  {
    "id": "dialectica-negativa",
    "sourceTitle": "La dialéctica negativa",
    "interactive": false
  },
  {
    "id": "doble-caracter",
    "sourceTitle": "El doble carácter del arte",
    "interactive": false
  },
  {
    "id": "lechowski",
    "sourceTitle": "Rafael Lechowski: Por amor al odio",
    "interactive": false
  },
  {
    "id": "nach",
    "sourceTitle": "Nach: Esclavos del destino",
    "interactive": false
  },
  {
    "id": "guernica",
    "sourceTitle": "Guernica: Pablo Picasso",
    "interactive": false
  },
  {
    "id": "tiempos-modernos",
    "sourceTitle": "Tiempos modernos: Charles Chaplin",
    "interactive": false
  },
  {
    "id": "sintesis",
    "sourceTitle": "Síntesis",
    "interactive": false
  },
  {
    "id": "conclusion",
    "sourceTitle": "Conclusión",
    "interactive": false
  }
]
export const exhibitionChapters = registry.map((entry,index)=>{
  const source=monologue.find(([title])=>title===entry.sourceTitle)
  if(!source)throw new Error('Falta el guion del capítulo: '+entry.id)
  return {...entry,number:index+1,title:source[0],time:source[1],paragraphs:source[2].split('\n\n')}
})
export const exhibitionRoute=id=>exhibitionBase+'/'+id
export const exhibitionChapter=id=>exhibitionChapters.find(c=>c.id===id)
export function exhibitionNeighbors(id){
  const index=exhibitionChapters.findIndex(c=>c.id===id)
  return index<0?{previous:null,next:null}:{previous:exhibitionChapters[index-1]??null,next:exhibitionChapters[index+1]??null}
}
export const introductionLenses=[
  {
    "id": "obra",
    "label": "La obra",
    "number": "I",
    "title": "Una forma que no se agota en su precio",
    "body": "Una canción no es únicamente lo que se compra o se reproduce. Su letra, ritmo y configuración expresiva pueden abrir otros modos de experimentar la realidad.",
    "prompt": "¿Qué se pierde si reducimos una obra a su valor de cambio?"
  },
  {
    "id": "sociedad",
    "label": "La sociedad",
    "number": "II",
    "title": "Las condiciones de su existencia",
    "body": "La obra utiliza materiales, géneros, técnicas y circuitos de producción y circulación históricamente constituidos. Incluso una canción que cuestiona el capitalismo puede circular en el mercado.",
    "prompt": "¿Su condición mercantil anula necesariamente su carácter crítico?"
  },
  {
    "id": "tension",
    "label": "La contradicción",
    "number": "III",
    "title": "Pertenecer sin agotarse",
    "body": "No se trata de escoger un polo. La investigación examina cómo una obra relativamente autónoma y socialmente constituida puede cuestionar las contradicciones de esa sociedad.",
    "prompt": "¿Cómo puede el arte cuestionar a la misma sociedad que lo produce?"
  }
]

// Elaboración didáctica basada en el protocolo y la clase de Métodos del 14 de septiembre.
export const researchStations = [
  {
    "id": "objeto",
    "label": "Objeto de estudio",
    "number": "I",
    "question": "¿Qué relación quiero conocer?",
    "body": "El objeto no es una canción, un artista ni el arte en su totalidad. Es una relación filosófica delimitada: cómo se articulan la autonomía estética y la mediación social en el arte.",
    "example": "Una canción puede poseer una configuración poética y sonora propia, aunque sus materiales y su circulación sean históricos y sociales.",
    "key": "Delimitar el objeto no significa anticipar la respuesta."
  },
  {
    "id": "problematica",
    "label": "Problemática",
    "number": "II",
    "question": "¿Qué dificultad aparece en esa relación?",
    "body": "La obra recibe de la sociedad sus materiales y condiciones de existencia, pero no se reduce a ellos. Si su autonomía está socialmente constituida, ¿cómo puede oponerse a lo existente? ¿La circulación mercantil cancela necesariamente esa posibilidad?",
    "example": "Una canción que critica el capitalismo circula como mercancía. Esta tensión no demuestra que su crítica sea imposible.",
    "key": "La problemática es un conjunto de dificultades relacionadas."
  },
  {
    "id": "problema",
    "label": "Problema de investigación",
    "number": "III",
    "question": "¿Qué pregunta organiza la investigación?",
    "body": "De esa tensión surge una cuestión rectora que exige una respuesta argumentada. No presupone que toda obra sea crítica ni que la autonomía garantice resistencia.",
    "example": "La pregunta permite interpretar obras musicales, pictóricas y cinematográficas sin convertir ninguna en el objeto central.",
    "key": "El problema organiza el argumento; la hipótesis propone una respuesta provisional."
  }
]

// Casos hipotéticos de contraste; elaboraciones propias, no ejemplos atribuidos a Adorno.
export const hypothesisCases = [
  {
    "id": "mensaje",
    "roman": "I",
    "label": "Denuncia explícita",
    "subtitle": "¿Basta lo que se dice?",
    "scene": "Una canción afirma que la sociedad es injusta.",
    "reading": "La denuncia proporciona un contenido que puede ser relevante, pero no demuestra por sí misma su verdad ni su negatividad estética. Es necesario examinar cómo está configurado ese contenido y qué contradicciones revela u oculta.",
    "limit": "Protestar no equivale necesariamente a ejercer una crítica estética."
  },
  {
    "id": "forma",
    "roman": "II",
    "label": "Innovación formal",
    "subtitle": "¿Basta la novedad?",
    "scene": "Una obra altera las convenciones de su género.",
    "reading": "La innovación puede abrir posibilidades expresivas, pero no garantiza resistencia social. Una novedad también puede convertirse en una fórmula de consumo. Importa la relación concreta entre la organización de la obra y sus mediaciones.",
    "limit": "Lo novedoso no es automáticamente crítico."
  },
  {
    "id": "articulacion",
    "roman": "III",
    "label": "Forma y contradicción",
    "subtitle": "¿Qué relación importa?",
    "scene": "Una obra reelabora el sufrimiento y las tensiones sociales mediante su organización expresiva.",
    "reading": "Nuestra hipótesis examina si la configuración formal de la obra hace perceptibles antagonismos sociales sin reducirse a repetirlos, justificarlos o encubrirlos. Forma y contenido se determinan mutuamente; no son ingredientes independientes.",
    "limit": "Es una posibilidad que exige argumentación, no una prueba automática de criticidad."
  }
]
