import test from 'node:test'
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {exhibitionBase,exhibitionChapters,exhibitionChapter,exhibitionNeighbors,exhibitionRoute,introductionLenses} from '../src/data/criticalArtExhibition.js'
import {monologue} from '../src/data/criticalArtMonologue.js'
const read=path=>readFileSync(new URL('../'+path,import.meta.url),'utf8')
test('registro único, contenido y navegación inversa',()=>{
  assert.equal(exhibitionChapters.length,10)
  assert.equal(new Set(exhibitionChapters.map(c=>c.id)).size,10)
  assert.deepEqual(exhibitionChapters.filter(c=>c.interactive).map(c=>c.id),['introduccion','objeto-problematica-problema','hipotesis','dialectica-negativa','doble-caracter','lechowski','nach','guernica','tiempos-modernos','sintesis'])
  for(const [i,c] of exhibitionChapters.entries()){
    assert.equal(c.number,i+1)
    assert.equal(c.sourceTitle,monologue[i][0])
    assert.ok(!Object.hasOwn(c,'paragraphs')&&!Object.hasOwn(c,'time'),'la exposición no contiene el guion ni su cronometraje')
    assert.equal(exhibitionChapter(c.id),c)
    assert.equal(exhibitionRoute(c.id),exhibitionBase+'/'+c.id)
    const {previous,next}=exhibitionNeighbors(c.id)
    assert.equal(previous,exhibitionChapters[i-1]??null)
    assert.equal(next,exhibitionChapters[i+1]??null)
    if(next)assert.equal(exhibitionNeighbors(next.id).previous,c)
  }
  assert.equal(exhibitionChapter('no-existe'),undefined)
  assert.deepEqual(exhibitionNeighbors('no-existe'),{previous:null,next:null})
})
test('interacciones, entrada y estado de diseño',()=>{
  assert.deepEqual(introductionLenses.map(l=>l.id),['obra','sociedad','tension'])
  assert.ok(introductionLenses.every(l=>l.body&&l.prompt))
  const shell=read('src/pages/CriticalArtExhibition.jsx')
  const intro=read('src/components/critical/exhibition/ExhibitionIntroduction.jsx')
  const page=shell+'\n'+intro
  for(const c of exhibitionChapters.filter(c=>c.interactive))assert.ok(shell.includes(c.id+':lazy(')||shell.includes("'"+c.id+"':lazy("))
  assert.match(shell,/const InteractiveChapter=chapterViews\[chapter\.id\]/)
  assert.match(shell,/<Suspense/)
  for(const token of ['role="img"','aria-pressed=','Anterior y siguiente','Capítulo interactivo no disponible.','Capítulo no encontrado'])assert.ok(page.includes(token))
  assert.ok(read('src/App.jsx').includes(exhibitionBase+'/:chapterId'))
  assert.ok(read('src/pages/DialecticalArchive.jsx').includes(exhibitionRoute('introduccion')))
  assert.ok(read('src/pages/CriticalArtProtocol.jsx').includes(exhibitionRoute('introduccion')))
})

import { researchStations } from '../src/data/criticalArtExhibition.js'
import { defenseGuide } from '../src/data/criticalArtDefenseGuide.js'
test('capítulo II: estaciones y formulaciones',()=>{
  assert.deepEqual(researchStations.map(s=>s.id),['objeto','problematica','problema'])
  assert.ok(researchStations.every(s=>s.question&&s.body&&s.example))
  const module=read('src/components/critical/exhibition/ExhibitionResearchProblem.jsx')
  for(const field of ['object','problematic','question'])assert.ok(defenseGuide.scope[field]&&module.includes('defenseGuide.scope.'+field))
  for(const token of ['aria-pressed=','aria-live="polite"','role="img"','ExhibitionResearchProblem.css'])assert.ok(module.includes(token))
  assert.ok(module.includes("exhibitionRoute('hipotesis')"))
  assert.equal(exhibitionChapter('objeto-problematica-problema').title,'Objeto de estudio y sus problemas')
  assert.equal(researchStations[0].key,null)
  assert.ok(researchStations.slice(1).every(s=>s.key))
})

import { hypothesisCases } from '../src/data/criticalArtExhibition.js'
test('capítulo III: hipótesis vigente, contrastes y límites',()=>{
  assert.deepEqual(hypothesisCases.map(c=>c.id),['mensaje','forma','articulacion'])
  assert.ok(hypothesisCases.every(c=>c.scene&&c.reading&&c.limit))
  assert.ok(defenseGuide.scope.hypothesis.includes('puede surgir'))
  const module=read('src/components/critical/exhibition/ExhibitionHypothesis.jsx')
  for(const token of ['defenseGuide.scope.hypothesis','aria-pressed=','aria-live="polite"','role="img"','ExhibitionHypothesis.css',"exhibitionRoute('dialectica-negativa')"])assert.ok(module.includes(token))
})

import { dialecticConcepts, constellationRelations } from '../src/data/criticalArtExhibition.js'
test('capítulo IV: conceptos, fuente secundaria y constelación',()=>{
  assert.deepEqual(dialecticConcepts.map(c=>c.id),['no-identidad','mediacion','critica-inmanente','constelaciones'])
  assert.ok(dialecticConcepts.every(c=>c.definition&&c.example&&c.limit&&c.pages))
  assert.equal(constellationRelations.length,5)
  assert.equal(new Set(constellationRelations.map(n=>n.id)).size,5)
  assert.deepEqual(Object.fromEntries(constellationRelations.map(n=>[n.id,n.connectsTo])),{forma:'expresion',expresion:'sufrimiento',sufrimiento:'historia',mercancia:'forma',historia:'forma'})
  assert.ok(constellationRelations.every(n=>n.links&&n.description&&n.x>=59&&n.x<=581&&n.y>=18&&n.y<=342))
  const module=read('src/components/critical/exhibition/ExhibitionNegativeDialectics.jsx')
  for(const token of ['Adorno: fundamento filosófico','fuente secundaria','aria-pressed=','aria-live="polite"','role="img"','ExhibitionNegativeDialectics.css',"exhibitionRoute('doble-caracter')"])assert.ok(module.includes(token))
})

import { doubleCharacterPerspectives, doubleCharacterExamples } from '../src/data/criticalArtExhibition.js'
test('capítulo V: doble carácter y ejemplos',()=>{
  assert.deepEqual(doubleCharacterPerspectives.map(c=>c.id),['social','autonomia','tension'])
  assert.ok(doubleCharacterPerspectives.every(c=>c.body&&c.example&&c.limit))
  assert.deepEqual(doubleCharacterExamples.map(c=>c.id),['lechowski','nach','chaplin'])
  assert.ok(doubleCharacterExamples.every(c=>c.social&&c.form&&c.reading))
  const module=read('src/components/critical/exhibition/ExhibitionDoubleCharacter.jsx')
  for(const token of ['aria-pressed=','aria-live="polite"','role="img"','ExhibitionDoubleCharacter.css',"exhibitionRoute('lechowski')",'Prestifilippo','Arroyo'])assert.ok(module.includes(token))
})

import { lechowskiScenes } from '../src/data/criticalArtExhibition.js'
import { artDefense } from '../src/data/criticalArtDefense.js'
test('capítulo VI: escenas, ocho hallazgos y límites de la escucha',()=>{
  assert.deepEqual(lechowskiScenes.map(s=>s.id),['injusticia','ambivalencia','melancolia','apertura'])
  assert.ok(lechowskiScenes.every(s=>s.form&&s.reading&&s.limit))
  assert.deepEqual(lechowskiScenes.flatMap(s=>s.findings).sort(),artDefense.findings.map(([title])=>title).sort())
  const module=read('src/components/critical/exhibition/ExhibitionLechowski.jsx')
  for(const token of ['aria-pressed=','aria-live="polite"','role="img"','ExhibitionLechowski.css',"exhibitionRoute('nach')",'artDefense.findings','artDefense.sources','Sin reproducción automática'])assert.ok(module.includes(token))
  assert.doesNotMatch(module,/<(?:audio|iframe|video)\b/)
})

import { nachScenes, musicalContrast } from '../src/data/criticalArtExhibition.js'
test('capítulo VII: escenas, contraste musical y precaución crítica',()=>{
  assert.deepEqual(nachScenes.map(s=>s.id),['progreso','libertad','voz','chaplin'])
  assert.ok(nachScenes.every(s=>s.social&&s.form&&s.reading&&s.limit))
  assert.deepEqual(musicalContrast.map(c=>c.id),['lechowski','nach'])
  assert.ok(musicalContrast.every(c=>c.social&&c.form&&c.reading))
  const module=read('src/components/critical/exhibition/ExhibitionNach.jsx')
  for(const token of ['aria-pressed=','aria-live="polite"','role="img"','ExhibitionNach.css',"exhibitionRoute('guernica')","exhibitionRoute('lechowski')",'22229120','El gran dictador','origen zoonótico','sin reproducción automática'])assert.ok(module.includes(token))
  assert.doesNotMatch(module,/<(?:audio|iframe|video)\b/)
})

import { guernicaScenes, guernicaSources } from '../src/data/criticalArtGuernica.js'
test('capítulo VIII: cuatro perspectivas, capas y fuentes museísticas',()=>{
  assert.deepEqual(guernicaScenes.map(s=>s.id),['historia','grisalla','fragmentacion','composicion'])
  assert.ok(guernicaScenes.every(s=>s.observation&&s.form&&s.reading&&s.limit))
  assert.ok(guernicaSources.every(s=>new URL(s.url).hostname.endsWith('museoreinasofia.es')))
  assert.equal(exhibitionNeighbors('guernica').previous.id,'nach')
  assert.equal(exhibitionNeighbors('guernica').next.id,'tiempos-modernos')
  const module=read('src/components/critical/exhibition/ExhibitionGuernica.jsx')
  for(const token of ['aria-pressed=','aria-live="polite"','role="img"','ExhibitionGuernica.css',"exhibitionRoute('tiempos-modernos')",'guernicaSources','Punto de partida documentado'])assert.ok(module.includes(token))
  assert.doesNotMatch(module,/<(?:img|iframe|video|audio)\b/)
})

import { modernTimesScenes, modernTimesSources } from '../src/data/criticalArtModernTimes.js'
test('capítulo IX: cine, forma, interpretación y límite',()=>{
  assert.deepEqual(modernTimesScenes.map(s=>s.id),['cadena','comida','engranajes','camino'])
  assert.ok(modernTimesScenes.every(s=>s.observation&&s.form&&s.reading&&s.limit))
  assert.equal(modernTimesSources.length,4)
  assert.ok(modernTimesSources.every(s=>s.url.startsWith('https://')&&s.role))
  assert.equal(exhibitionNeighbors('tiempos-modernos').previous.id,'guernica')
  assert.equal(exhibitionNeighbors('tiempos-modernos').next.id,'sintesis')
  const module=read('src/components/critical/exhibition/ExhibitionModernTimes.jsx')
  for(const token of ['aria-pressed=','aria-live="polite"','role="img"','ExhibitionModernTimes.css',"exhibitionRoute('sintesis')",'Descripción narrativa cotejada'])assert.ok(module.includes(token))
  assert.doesNotMatch(module,/<(?:audio|iframe|video)\b/)
})

import { synthesisExamples, synthesisLenses, synthesisThreads } from '../src/data/criticalArtSynthesis.js'
test('capítulo X: cuatro ejemplos, cuatro perspectivas y retorno a hipótesis',()=>{
  assert.deepEqual(synthesisExamples.map(e=>e.id),['lechowski','nach','guernica','tiempos-modernos'])
  assert.deepEqual(synthesisLenses.map(l=>l.id),['social','form','reading','limit'])
  for(const e of synthesisExamples){
    assert.ok(exhibitionChapter(e.id))
    for(const l of synthesisLenses)assert.ok(e[l.id])
  }
  assert.equal(synthesisThreads.length,3)
  assert.equal(exhibitionNeighbors('sintesis').previous.id,'tiempos-modernos')
  assert.equal(exhibitionNeighbors('sintesis').next,null)
  const module=read('src/components/critical/exhibition/ExhibitionSynthesis.jsx')
  for(const token of ['aria-pressed=','aria-live="polite"','role="img"','ExhibitionSynthesis.css','defenseGuide.scope.hypothesis'])assert.ok(module.includes(token))
})

test('Síntesis es el capítulo final y la antigua ruta XI redirige a X',()=>{
  assert.equal(exhibitionChapters.at(-1).id,'sintesis')
  assert.equal(exhibitionChapter('conclusion'),undefined)
  assert.deepEqual(exhibitionNeighbors('conclusion'),{previous:null,next:null})
  assert.ok(exhibitionChapters.every(c=>c.interactive))
  const shell=read('src/pages/CriticalArtExhibition.jsx')
  assert.ok(shell.includes("if(chapterId==='conclusion')return <Navigate to={exhibitionRoute('sintesis')} replace/>"))
  assert.ok(shell.includes('roman[exhibitionChapters.length-1]'))
  assert.doesNotMatch(shell,/ExhibitionConclusion/)
  assert.doesNotMatch(read('src/components/critical/exhibition/ExhibitionSynthesis.jsx'),/exhibitionRoute\('conclusion'\)/)
})

test('tema y defensa: portada exclusiva de I, sin guion oral ni textos retirados',()=>{
  const shell=read('src/pages/CriticalArtExhibition.jsx')
  const intro=read('src/components/critical/exhibition/ExhibitionIntroduction.jsx')
  const object=read('src/components/critical/exhibition/ExhibitionResearchProblem.jsx')
  assert.ok(shell.includes("{chapter.id==='introduccion'&&<>"))
  assert.ok(shell.includes('Exposición de tema y defensa · Teoría Crítica'))
  assert.doesNotMatch(shell,/art-expo-script|Guion oral|chapter\.paragraphs|chapter\.time|Exposición de investigación/)
  assert.doesNotMatch(intro,/Teatro de la contradicción|Grabado vectorial original · La partitura/)
  assert.doesNotMatch(object,/Gabinete de investigación|No es lo mismo aquello|Alegoría vectorial original: la lente/)
  assert.ok(object.includes('aria-label="Objeto de estudio y sus problemas"'))
  assert.ok(!read('src/data/criticalArtExhibition.js').includes('Delimitar el objeto no significa anticipar la respuesta.'))
})

import { criticalArtVisuals } from '../src/data/criticalArtVisuals.js'
test('referencias visuales auténticas: cuatro obras, fuentes y alternativa accesible',()=>{
  assert.deepEqual(Object.keys(criticalArtVisuals),['lechowski','nach','guernica','tiempos-modernos'])
  for(const [id,name] of [['lechowski','Lechowski'],['nach','Nach'],['guernica','Guernica'],['tiempos-modernos','ModernTimes']]){
    const item=criticalArtVisuals[id]
    assert.ok(item.alt&&item.credit&&item.title&&item.creator)
    assert.equal(new URL(item.src).protocol,'https:')
    assert.equal(new URL(item.source).protocol,'https:')
    assert.ok(read('src/components/critical/exhibition/Exhibition'+name+'.jsx').includes('<ExhibitionArtwork work="'+id+'"/>'))
  }
  const component=read('src/components/critical/exhibition/ExhibitionArtwork.jsx')
  for(const token of ['<img src={item.src}','alt={item.alt}','onError=','item.source','art-expo-artwork-fallback'])assert.ok(component.includes(token))
})

import { selectedReadingGroups, defenseReadingGroups } from '../src/data/criticalArtReading.js'
test('bibliografía final: ocho lecturas utilizadas sin capítulo adicional ni retorno a la materia',()=>{
  assert.equal(selectedReadingGroups.flatMap(([,entries])=>entries).length,13)
  const used=defenseReadingGroups.flatMap(([,entries])=>entries)
  assert.deepEqual(used.map(e=>e[0]).sort(),["Agustín Lucas Prestifilippo","Antonio Flores Ledesma","Dinora Hernández López","Enrique Tonathiu Garrido de Anda","Gerard Vilar","María Jesús Godoy Domínguez","Mário Videira","Álvaro Arroyo"])
  const all=selectedReadingGroups.flatMap(([,entries])=>entries)
  for(const url of ["http://protrepsis.cucsh.udg.mx/index.php/prot/article/view/504","https://revistasincronia.cucsh.udg.mx/index.php/sincronia/article/view/242/266","https://dialnet.unirioja.es/descarga/articulo/8227130.pdf","https://dialnet.unirioja.es/descarga/articulo/6794923.pdf","https://revistaaisthesis.uc.cl/index.php/RAIT/article/view/9732/9076"]) assert.ok(all.some(e=>e[3]===url),url)
  assert.ok(!used.some(e=>e[0].includes('Castillo Fadic')))
  assert.equal(exhibitionChapters.length,10)
  assert.equal(exhibitionNeighbors('sintesis').next,null)
  const shell=read('src/pages/CriticalArtExhibition.jsx')
  for(const token of ['defenseReadingGroups.map','defenseGuide.src','aria-controls="art-expo-bibliography"','aria-expanded={bibliographyOpen}','<strong>Bibliografía</strong>','{!next&&<Bibliography'])assert.ok(shell.includes(token),token)
  assert.doesNotMatch(shell,/Finalizar →|Volver a la materia|artProtocol\.refs\.map|Fuentes complementarias/)
})

test('navegación sin retorno a Teoría Crítica en todos los capítulos',()=>{
  const shell=read('src/pages/CriticalArtExhibition.jsx')
  assert.doesNotMatch(shell,/exhibitionCourse|← Teoría Crítica/)
  assert.ok(shell.includes('{previous&&<Link className="art-expo-prev" to={exhibitionRoute(previous.id)}>'))
  assert.ok(shell.includes('art-expo-pagination--first'))
  assert.ok(read('src/pages/CriticalArtExhibition.css').includes('.art-expo-pagination--first'))
  assert.equal(exhibitionNeighbors('introduccion').previous,null)
})
