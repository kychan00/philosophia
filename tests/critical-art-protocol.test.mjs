import test from 'node:test'
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {artProtocol as p} from '../src/data/criticalArtProtocol.js'
const read=path=>readFileSync(new URL('../'+path,import.meta.url),'utf8')
test('delimitación y ruta de borrador',()=>{assert.ok(p.object&&p.problematic&&p.problem&&p.hypothesis);assert.match(p.question,/^¿Bajo qué condiciones/);assert.equal(p.corpus.length,2);assert.equal(p.alternatives.length,4);assert.ok(read('src/App.jsx').includes('/tareas/teoria-critica/proyecto-final/arte-contradiccion'));assert.ok(read('src/pages/CriticalTheoryClosure.jsx').includes('/tareas/teoria-critica/proyecto-final/arte-contradiccion'));assert.match(read('src/pages/CriticalArtProtocol.jsx'),/Borrador de trabajo/)})
