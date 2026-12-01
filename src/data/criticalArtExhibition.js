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
    "interactive": true
  },
  {
    "id": "doble-caracter",
    "sourceTitle": "El doble carácter del arte",
    "interactive": true
  },
  {
    "id": "lechowski",
    "sourceTitle": "Rafael Lechowski: Por amor al odio",
    "interactive": true
  },
  {
    "id": "nach",
    "sourceTitle": "Nach: Esclavos del destino",
    "interactive": true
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

// Reconstrucción secundaria: Garrido de Anda (2025), pp. 146–156. Ejemplos propios.
export const dialecticConcepts = [
  {
    "id": "no-identidad",
    "roman": "I",
    "title": "No-identidad",
    "question": "¿Qué escapa al concepto?",
    "pages": "146–148",
    "definition": "El concepto es necesario para conocer, pero no agota las determinaciones del objeto. La dialéctica negativa cuestiona la pretensión de identidad completa entre pensamiento y realidad: no elimina los conceptos, sino que los vuelve sensibles a aquello que excluyen.",
    "example": "Clasificar una canción como mercancía puede ser pertinente. Sin embargo, esa clasificación no explica por sí sola su arreglo, las tensiones de su letra ni su posible carácter crítico.",
    "limit": "No-identidad no significa renunciar a conocer ni que cualquier interpretación sea válida."
  },
  {
    "id": "mediacion",
    "roman": "II",
    "title": "Mediación",
    "question": "¿Cómo se constituye el objeto?",
    "pages": "149–151",
    "definition": "Las determinaciones históricas y sociales no son solamente factores externos que afectan una cosa ya formada. Participan en su constitución. La mediación es una relación dinámica y constitutiva, no un punto medio entre dos polos aislados.",
    "example": "La configuración de una canción presupone técnicas, géneros, prácticas de escucha y condiciones históricas. La obra reorganiza esos materiales; su relativa autonomía no equivale a una existencia fuera de la sociedad.",
    "limit": "La mediación social no permite deducir mecánicamente cada rasgo de una obra a partir de su contexto."
  },
  {
    "id": "critica-inmanente",
    "roman": "III",
    "title": "Crítica inmanente",
    "question": "¿Qué contradice sus propias premisas?",
    "pages": "152–153",
    "definition": "Procedimiento desarrollado por Adorno, con antecedentes en Hegel y Marx. En lugar de juzgar el objeto únicamente desde un criterio externo, reconstruye sus propias pretensiones, determinaciones y ley formal, para revelar las tensiones que las atraviesan.",
    "example": "Si una sociedad proclama la libertad mientras sus condiciones materiales restringen la libertad efectiva, la crítica confronta esa promesa con la realidad. En una obra, también cabe examinar si su organización contradice o complica lo que declara explícitamente.",
    "limit": "No basta detectar una incoherencia verbal: debe justificarse la relación entre la contradicción y las condiciones reales. La crítica no resuelve por sí sola el antagonismo material."
  },
  {
    "id": "constelaciones",
    "roman": "IV",
    "title": "Constelaciones",
    "question": "¿Cómo comprender sin reducir?",
    "pages": "154–156",
    "definition": "Adorno configura conceptos en torno al objeto, en diálogo con el pensamiento de Benjamin. Sus relaciones deben revelar las determinaciones históricas y singulares de lo estudiado, no imponerle una clasificación arbitraria. Una nueva determinación puede exigir reorganizar la configuración completa.",
    "example": "Para interpretar una canción, podemos vincular forma, expresión, historia, sufrimiento y mercancía. La cuestión no es sumar etiquetas: hay que justificar por qué una relación concreta ilumina la obra y revisar la configuración cuando la evidencia lo exige.",
    "limit": "Una constelación no es cualquier mapa de conceptos, ni una totalidad definitiva que agote al objeto."
  }
]
export const constellationRelations = [
  {
    "id": "forma",
    "label": "Forma",
    "x": 320,
    "y": 54,
    "description": "Examinar la organización poética y sonora.",
    "links": "Forma ↔ expresión: la organización artística configura cómo se experimenta el sufrimiento.",
    "connectsTo": "expresion"
  },
  {
    "id": "expresion",
    "label": "Expresión",
    "x": 525,
    "y": 140,
    "description": "Interpretar las tensiones expresivas de la obra.",
    "links": "Expresión ↔ sufrimiento: no todo dolor expresado implica una contradicción social; debe justificarse el nexo.",
    "connectsTo": "sufrimiento"
  },
  {
    "id": "sufrimiento",
    "label": "Sufrimiento",
    "x": 445,
    "y": 300,
    "description": "Preguntar por las condiciones que lo producen.",
    "links": "Sufrimiento ↔ historia: las experiencias afectivas pueden estar socialmente mediadas.",
    "connectsTo": "historia"
  },
  {
    "id": "mercancia",
    "label": "Mercancía",
    "x": 195,
    "y": 300,
    "description": "Investigar las condiciones de producción y circulación.",
    "links": "Mercancía ↔ forma: la circulación comercial no agota el sentido de la configuración artística.",
    "connectsTo": "forma"
  },
  {
    "id": "historia",
    "label": "Historia",
    "x": 115,
    "y": 140,
    "description": "Reconstruir las condiciones históricas del material.",
    "links": "Historia ↔ forma: las técnicas y géneros contienen determinaciones históricas sedimentadas.",
    "connectsTo": "forma"
  }
]

// Reconstrucción del guion vigente. Las aplicaciones son interpretaciones propias.
export const doubleCharacterPerspectives = [
  {
    "id": "social",
    "roman": "I",
    "label": "Hecho social",
    "question": "¿De qué mundo procede la obra?",
    "body": "Los materiales, las técnicas, los géneros y las condiciones de producción y circulación están históricamente determinados. La sociedad no es únicamente un escenario que rodea a la obra: interviene en su constitución.",
    "example": "Una canción presupone instrumentos, convenciones musicales, técnicas de grabación y condiciones de circulación. Su contenido puede expresar experiencias socialmente mediadas.",
    "limit": "La procedencia social de la obra no permite deducir mecánicamente cada rasgo de su forma."
  },
  {
    "id": "autonomia",
    "roman": "II",
    "label": "Autonomía estética",
    "question": "¿Qué hace la obra con esos materiales?",
    "body": "La obra posee una organización relativamente propia. Sus materiales adquieren relaciones formales que no se reducen a su función comercial, política o comunicativa inmediata. Incluso la posibilidad histórica de esa autonomía está socialmente mediada.",
    "example": "Un acompañamiento melancólico puede modificar el sentido expresivo de una letra áspera; la configuración musical no se agota en el mensaje verbal.",
    "limit": "Autonomía relativa no significa independencia económica ni ausencia de mediaciones sociales."
  },
  {
    "id": "tension",
    "roman": "III",
    "label": "Doble carácter",
    "question": "¿Cómo puede pertenecer y oponerse?",
    "body": "No hay dos obras distintas ni una separación absoluta entre un interior puro y un exterior social. La misma obra es socialmente constituida y relativamente autónoma. Sus antagonismos históricos pueden reaparecer como tensiones de su configuración formal; allí se abre una posibilidad de crítica.",
    "example": "La tensión entre una letra de resentimiento y una música melancólica puede permitir interpretar el odio como vulnerabilidad. La relación con las condiciones sociales requiere una argumentación adicional.",
    "limit": "No toda tensión formal representa un antagonismo social ni toda obra autónoma posee necesariamente potencia crítica."
  }
]
export const doubleCharacterExamples = [
  {
    "id": "lechowski",
    "label": "Lechowski",
    "social": "Desigualdad y conflictos afectivos; la vida íntima está socialmente mediada.",
    "form": "Contrastes poéticos, acompañamiento jazzístico melancólico y mayor relieve final del saxofón, según la escucha aportada.",
    "reading": "Lectura propuesta: la dureza verbal y la melancolía pueden expresar vulnerabilidad."
  },
  {
    "id": "nach",
    "label": "Nach",
    "social": "Tensión entre promesas de libertad y progreso y experiencias de precariedad y dominación.",
    "form": "Preguntas retóricas, reiteración del estribillo y tono confrontativo, según la escucha aportada.",
    "reading": "Lectura propuesta: la indignación confronta la normalización de la dominación; denunciar no garantiza la verdad de todas las afirmaciones."
  },
  {
    "id": "chaplin",
    "label": "Chaplin",
    "social": "Subordinación del trabajador al ritmo industrial en Tiempos modernos.",
    "form": "Repetición de gestos, exageración corporal y comedia.",
    "reading": "Lectura propuesta: el humor puede hacer perceptible la reducción del trabajador a una función mecánica."
  }
]

// Aplicaciones interpretativas del ejemplo musical; los hallazgos se consultan en criticalArtDefense.js.
export const lechowskiScenes = [
  {
    "id": "injusticia",
    "roman": "I",
    "title": "Adaptarse a lo injusto",
    "subtitle": "La vida social",
    "findings": [
      "Adaptación e injusticia",
      "Primacía del dinero",
      "Clase e intimidad"
    ],
    "form": "Juego verbal, contraste entre posiciones sociales y crítica de la primacía del dinero.",
    "reading": "La tensión entre adaptación e injusticia y la desigualdad en una relación amorosa permiten investigar cómo lo social atraviesa la experiencia íntima.",
    "limit": "La representación de diferencias de clase en una canción no demuestra una causalidad general."
  },
  {
    "id": "ambivalencia",
    "roman": "II",
    "title": "Amar y odiar",
    "subtitle": "El sujeto contradictorio",
    "findings": [
      "Sujeto contradictorio",
      "Reflexión sobre el arte"
    ],
    "form": "Inversiones verbales, oposición de afectos y metáfora del jardín hostil.",
    "reading": "La voz poética no es un sujeto emancipado ideal: sufre y también expresa rivalidad, sospecha y posesividad. La forma verbal mantiene abierta esa ambivalencia.",
    "limit": "No confundir la voz poética con la biografía o psicología del autor."
  },
  {
    "id": "melancolia",
    "roman": "III",
    "title": "El odio que suena triste",
    "subtitle": "La configuración musical",
    "findings": [
      "Escucha · atmósfera y contraste"
    ],
    "form": "Contraste entre dureza verbal y acompañamiento jazzístico melancólico, según la escucha aportada.",
    "reading": "La música puede alterar la experiencia del contenido verbal: el odio puede escucharse como vulnerabilidad, no únicamente como agresividad.",
    "limit": "La semejanza perceptiva con Chet Baker no establece una influencia histórica; el audio no se ha cotejado independientemente."
  },
  {
    "id": "apertura",
    "roman": "IV",
    "title": "Un final todavía abierto",
    "subtitle": "La esperanza sin garantía",
    "findings": [
      "Objeción y cierre",
      "Escucha · desenlace"
    ],
    "form": "Reiteración verbal de que aún es pronto y mayor presencia final del saxofón, según la escucha aportada.",
    "reading": "El desenlace permite proponer una apertura temporal sin presentar las contradicciones sociales como materialmente superadas.",
    "limit": "No afirmamos que exista una irresolución armónica ni que el saxofón aparezca sólo al final; faltan marcas temporales y cotejo sonoro."
  }
]

// Lectura interpretativa de la letra aportada y del guion vigente; no análisis sonoro independiente.
export const nachScenes = [
  {
    "id": "progreso",
    "roman": "I",
    "title": "¿Qué progreso?",
    "subtitle": "Razón y precariedad",
    "social": "La letra enfrenta la abundancia tecnológica con la indigencia y contrapone el progreso proclamado a la ansiedad, el trabajo y la precariedad cotidiana.",
    "form": "Preguntas retóricas, enumeración de situaciones y contraste entre ideales y experiencias.",
    "reading": "La confrontación permite leer una crítica inmanente de las promesas del progreso. La racionalización técnica no equivale necesariamente a emancipación humana.",
    "limit": "Es una interpretación del discurso poético, no una medición empírica del progreso ni una validación de todas sus generalizaciones."
  },
  {
    "id": "libertad",
    "roman": "II",
    "title": "Los hilos invisibles",
    "subtitle": "Libertad y dominación",
    "social": "La letra representa la subordinación laboral, la presión del consumo y la normalización de la vigilancia y el control.",
    "form": "Metáfora de las marionetas, interpelación al oyente y repetición del estribillo.",
    "reading": "La reiteración configura una experiencia de encierro y cuestiona la distancia entre libertad proclamada y libertad efectiva.",
    "limit": "No se deduce de esta representación la existencia de una conspiración coordinada ni se identifican metafóricamente instituciones distintas como equivalentes históricos."
  },
  {
    "id": "voz",
    "roman": "III",
    "title": "La indignación toma la palabra",
    "subtitle": "Forma confrontativa",
    "social": "La voz poética desplaza la atención de la intimidad individual a las condiciones colectivas de existencia, sin dejar de hablar del sufrimiento cotidiano.",
    "form": "Acumulación de ejemplos, preguntas dirigidas al oyente, reiteraciones y tono directo y brusco según la escucha aportada.",
    "reading": "En contraste con Lechowski, la forma confrontativa puede hacer perceptible la dominación a través de la indignación. La diferencia expresiva es relevante, no una jerarquía de criticidad.",
    "limit": "El audio no ha sido cotejado independientemente. Ni la intensidad ni la denuncia explícita garantizan verdad o negatividad estética."
  },
  {
    "id": "chaplin",
    "roman": "IV",
    "title": "Una voz contra la servidumbre",
    "subtitle": "Memoria y libertad",
    "social": "La composición recupera el discurso final de El gran dictador (1940), situando las preguntas por el progreso, la dignidad y la libertad en un nuevo contexto.",
    "form": "Reelaboración intertextual del discurso cinematográfico al comienzo y al final de la letra; encuadre de la denuncia mediante una apelación a la libertad.",
    "reading": "El vínculo entre lenguajes artísticos permite interpretar una apertura hacia la emancipación. La denuncia no se limita a una descripción de la dominación.",
    "limit": "La apelación a la libertad no demuestra una transformación real; no se afirma un procedimiento técnico de muestreo ni marcas temporales sin cotejo sonoro."
  }
]
export const musicalContrast = [
  {
    "id": "lechowski",
    "title": "Por amor al odio",
    "artist": "Lechowski y Glaç",
    "affect": "Melancolía",
    "social": "Desigualdad y conflictos afectivos.",
    "form": "Contrastes poéticos y jazz melancólico.",
    "reading": "Vulnerabilidad detrás de la dureza verbal."
  },
  {
    "id": "nach",
    "title": "Esclavos del destino",
    "artist": "Nach",
    "affect": "Indignación",
    "social": "Dominación, precariedad y promesas incumplidas.",
    "form": "Preguntas retóricas, reiteraciones y tono confrontativo.",
    "reading": "Cuestionamiento de la normalización de la dominación."
  }
]
