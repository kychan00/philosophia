import assert from 'node:assert/strict'
import test from 'node:test'
import { readFileSync } from 'node:fs'
import { closureSections, closureGroups, finalModalities, finalChecklist } from '../src/data/criticalClosure.js'
import { tasks } from '../src/data/tasks.js'
import { imagesForCriticalTheoryClass } from '../src/data/criticalTheoryImages.js'
const read=p=>readFileSync(new URL('../'+p,import.meta.url),'utf8')
test('cierre conserva trece apartados y sus cinco núcleos sin huecos',()=>{assert.equal(closureSections.length,13);assert.equal(closureGroups.length,5);assert.deepEqual(closureGroups.flatMap(g=>g[1]).sort(),closureSections.map(s=>s[0]).sort());assert.ok(closureSections.every(s=>s.length===7&&s.every(Boolean)&&s[5].split('|').length===3));assert.equal(finalModalities.length,2);assert.equal(finalChecklist.length,6)})
test('consigna sin fechas inventadas, ruta e imagen original',()=>{const task=tasks.find(t=>t.id==='teoria-critica-proyecto-final-2026b');assert.equal(task.assignedDate,null);assert.equal(task.dueDate,null);assert.equal(task.weight,null);assert.ok(task.description.includes('presentación o un resumen'));const app=read('src/App.jsx');assert.ok(app.includes(task.sourceRoute)&&app.includes(task.studyRoute));assert.equal(imagesForCriticalTheoryClass(task.sourceRoute)[0].imageLicense,'ORIGINAL-OWNED');const page=read('src/pages/CriticalTheoryClosure.jsx');assert.match(page,/En palabras simples/);assert.match(page,/no rúbrica docente/);assert.match(page,/scrollIntoView/);assert.doesNotMatch(page,/href="#/);assert.match(read('src/pages/CriticalTheoryClosure.css'),/@media\(max-width:700px\)/)})
