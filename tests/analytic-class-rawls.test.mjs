import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import test from 'node:test'
import { rawlsSections } from '../src/data/rawlsClass.js'
const read = path => readFileSync(new URL('../'+path,import.meta.url),'utf8')
test('Rawls: ruta, índice, ocho secciones y límites de la fuente',()=>{
  assert.match(read('src/App.jsx'),/clase\/rawls-justicia-como-equidad/)
  assert.match(read('src/pages/AnalyticPhilosophy.jsx'),/clase\/rawls-justicia-como-equidad/)
  assert.equal(new Set(rawlsSections.map(s=>s[1])).size,8)
  assert.match(rawlsSections[7][3],/fuera del recorrido docente/)
  const p=read('src/pages/AnalyticClassRawls.jsx')
  assert.match(p,/EXPLICACIÓN DE CLASE/)
  assert.match(p,/ORIGINAL-OWNED/)
  assert.match(p,/AnimatedConceptSchema/)
  assert.match(p,/figcaption/)
  assert.doesNotMatch(p,/grabaci[oó]n|transcripci[oó]n/i)
  assert.match(read('public/images/filosofia-analitica/archivum-rawls-equidad.svg'),/<desc/)
})
