import test from 'node:test'
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {exhibitionBase,exhibitionChapters,exhibitionChapter,exhibitionNeighbors,exhibitionRoute,introductionLenses} from '../src/data/criticalArtExhibition.js'
import {monologue} from '../src/data/criticalArtMonologue.js'
const read=path=>readFileSync(new URL('../'+path,import.meta.url),'utf8')
test('registro único, contenido y navegación inversa',()=>{
  assert.equal(exhibitionChapters.length,11)
  assert.equal(new Set(exhibitionChapters.map(c=>c.id)).size,11)
  for(const id of ['introduccion','objeto-problematica-problema','hipotesis','dialectica-negativa','doble-caracter','lechowski','nach','sintesis'])assert.equal(exhibitionChapter(id)?.interactive,true,id)
  for(const [i,c] of exhibitionChapters.entries()){
    assert.equal(c.number,i+1)
    assert.equal(c.paragraphs.join('\n\n'),monologue[i][2])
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
  for(const token of ['role="img"','aria-pressed=','Anterior y siguiente','Lectura base · diseño individual pendiente','Capítulo no encontrado'])assert.ok(page.includes(token))
  assert.ok(read('src/App.jsx').includes(exhibitionBase+'/:chapterId'))
  assert.ok(read('src/pages/DialecticalArchive.jsx').includes(exhibitionRoute('introduccion')))
  assert.ok(read('src/pages/CriticalArtProtocol.jsx').includes(exhibitionRoute('introduccion')))
})

import { researchStations } from '../src/data/criticalArtExhibition.js'
import { defenseGuide } from '../src/data/criticalArtDefenseGuide.js'
test('capítulo II: estaciones y formulaciones',()=>{
  assert.deepEqual(researchStations.map(s=>s.id),['objeto','problematica','problema'])
  assert.ok(researchStations.every(s=>s.question&&s.body&&s.example&&s.key))
  const module=read('src/components/critical/exhibition/ExhibitionResearchProblem.jsx')
  for(const field of ['object','problematic','question'])assert.ok(defenseGuide.scope[field]&&module.includes('defenseGuide.scope.'+field))
  for(const token of ['aria-pressed=','aria-live="polite"','role="img"','ExhibitionResearchProblem.css'])assert.ok(module.includes(token))
  assert.ok(module.includes("exhibitionRoute('hipotesis')"))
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
  assert.equal(exhibitionNeighbors('sintesis').next.id,'conclusion')
  const module=read('src/components/critical/exhibition/ExhibitionSynthesis.jsx')
  for(const token of ['aria-pressed=','aria-live="polite"','role="img"','ExhibitionSynthesis.css','defenseGuide.scope.hypothesis',"exhibitionRoute('conclusion')"])assert.ok(module.includes(token))
})
