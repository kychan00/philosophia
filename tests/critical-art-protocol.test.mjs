import test from 'node:test'
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {artProtocol as p} from '../src/data/criticalArtProtocol.js'
const read=path=>readFileSync(new URL('../'+path,import.meta.url),'utf8')
test('delimitación y ruta de borrador',()=>{assert.ok(p.object&&p.problematic&&p.problem&&p.hypothesis);assert.match(p.question,/^¿Bajo qué condiciones/);assert.equal(p.corpus.length,2);assert.equal(p.alternatives.length,4);assert.ok(read('src/App.jsx').includes('/tareas/teoria-critica/proyecto-final/arte-contradiccion'));assert.ok(read('src/pages/CriticalTheoryClosure.jsx').includes('/tareas/teoria-critica/proyecto-final/arte-contradiccion'));assert.match(read('src/pages/CriticalArtProtocol.jsx'),/Borrador de trabajo/)})

import { selectedReadingGroups, defenseReadingGroups } from '../src/data/criticalArtReading.js'
test('bibliografía reservada a la exposición; enlace directo a tesis conservado en datos',()=>{
  const page=read('src/pages/CriticalArtProtocol.jsx')
  assert.doesNotMatch(page,/Biblioteca de trabajo|Historial y reserva|<h2>Fuentes<\/h2>|selectedReadingGroups|p\.refs\.map|defense\.sources\.map/)
  assert.ok(page.includes('Entrar a la exposición interactiva'))
  const thesis=selectedReadingGroups.flatMap(([,entries])=>entries).find(e=>e[0]==='Jorge Mattos Brito de Almeida')
  assert.equal(thesis[3],'https://teses.usp.br/teses/disponiveis/8/8133/tde-31082022-110137/publico/2000_JorgeMattosBritoDeAlmeida.pdf')
  assert.ok(!defenseReadingGroups.flatMap(([,entries])=>entries).some(e=>e[0]===thesis[0]))
})
