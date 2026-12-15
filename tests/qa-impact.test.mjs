import test from 'node:test'
import assert from 'node:assert/strict'
import {classifyImpact,detectImpact,horariosPaths} from '../scripts/qa-impact.mjs'
const sha='a'.repeat(40)
const input={event:'pull_request',baseRef:'main',baseSha:sha}
const classify=paths=>classifyImpact({...input,paths})
test('only audited Horarios paths qualify, including the standalone share entry',()=>{
 assert.equal(classify([...horariosPaths]),'horarios')
 assert.equal(classify(['src/pages/BrujulaQuestions.jsx','tests/offer2027a.test.mjs']),'horarios')
 assert.equal(classify(['p.html','public/preguntas-preview.png']),'horarios')
})
test('mixed, shared, unknown, migration, workflow and empty diffs fail closed',()=>{
 for(const path of ['src/App.jsx','src/index.css','src/components/philosophy/system2d/mobilePerformance.js','package-lock.json','vite.config.js','.github/workflows/quality.yml','scripts/qa-impact.mjs','supabase/brujula/07_new.sql','src/pages/BrujulaFuture.jsx','src/data/tasks.js','tests/brujula-supabase-read-smoke.mjs'])assert.equal(classify(['src/pages/BrujulaQuestions.jsx',path]),'full',path)
 assert.equal(classify([]),'full')
 assert.equal(classify(null),'full')
})
test('manual, weekly and release integration always run full',()=>{
 for(const event of ['workflow_dispatch','schedule','push'])assert.equal(classifyImpact({...input,event,paths:['p.html']}),'full')
 assert.equal(classifyImpact({...input,baseRef:'release/2026-12-14',paths:['p.html']}),'full')
})
test('exact base verification and NUL diff; no rename loophole',()=>{
 const git=(cmd,args)=>{assert.equal(cmd,'git');return args[0]==='rev-parse'?sha+'\n':'p.html\0src/pages/BrujulaQuestions.jsx\0'}
 assert.equal(detectImpact({...input,git}).scope,'horarios')
 assert.equal(detectImpact({...input,git:(cmd,args)=>args[0]==='rev-parse'?sha:'p.html\0src/shared.js\0'}).scope,'full')
 assert.equal(detectImpact({...input,git:()=> 'b'.repeat(40)}).scope,'full')
 assert.equal(detectImpact({...input,git:()=>{throw Error('git failed')}}).scope,'full')
 assert.equal(detectImpact({...input,baseSha:'bad',git}).scope,'full')
 assert.equal(detectImpact({...input,git:(cmd,args)=>args[0]==='rev-parse'?sha:'p.html'}).scope,'full')
})
