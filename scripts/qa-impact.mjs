import {execFileSync} from 'node:child_process'
import {appendFileSync} from 'node:fs'
import {pathToFileURL} from 'node:url'

// Deliberately exact allowlist: a newly added/unclassified path must run full QA.
// SQL migrations and shared infrastructure are not eligible for the short lane.
export const horariosPaths=new Set([
 'brujula.html','p.html','public/brujula.svg','public/preguntas-preview.png',
 'src/brujula.jsx','src/data/brujulaFilters.js','src/data/brujulaSchedule.js','src/data/offer2027a.js',
 'src/lib/brujulaComments.js','src/lib/brujulaPublicConfig.js','src/lib/brujulaPublished.js','src/lib/brujulaQuestions.js','src/lib/brujulaReadings.js',
 'src/pages/BrujulaComments.jsx','src/pages/BrujulaFilters.jsx','src/pages/BrujulaPlanner.jsx','src/pages/BrujulaQuestions.jsx','src/pages/BrujulaReadings.jsx',
 'src/pages/CarbonIcon.jsx','src/pages/Offer2027A.css','src/pages/Offer2027A.jsx',
 'tests/offer2027a.test.mjs','tests/offer2027a-browser-smoke.mjs','docs/brujula-academica.md',
])
export function classifyImpact({event,baseRef,paths}){
 if(!['pull_request','push'].includes(event))return 'full'
 if(baseRef!=='main')return 'full'
 if(!Array.isArray(paths)||!paths.length)return 'full'
 return paths.every(path=>horariosPaths.has(path))?'horarios':'full'
}
export function detectImpact({event,baseRef,baseSha,previousVerified=false,git=execFileSync}){
 if(!['pull_request','push'].includes(event)||baseRef!=='main'||event==='push'&&!previousVerified||!/^[0-9a-f]{40}$/.test(baseSha||''))return {scope:'full',reason:'manual, scheduled, integration or unknown base',paths:[]}
 try{
  // Compare the exact tree under test with its verified base parent. No API
  // truncation and no rename detection (both old and new paths are considered).
  const parent=git('git',['rev-parse','HEAD^1'],{encoding:'utf8'}).trim()
  if(parent!==baseSha)return {scope:'full',reason:'checkout base mismatch',paths:[]}
  const diff=git('git',['diff','--name-only','--no-renames','-z',baseSha,'HEAD','--'],{encoding:'utf8',maxBuffer:16*1024*1024})
  if(diff&&!diff.endsWith('\0'))return {scope:'full',reason:'incomplete diff',paths:[]}
  const paths=diff.split('\0').filter(Boolean)
  return {scope:classifyImpact({event,baseRef,paths}),reason:'verified base and changed paths',paths}
 }catch{return {scope:'full',reason:'unable to determine complete impact',paths:[]}}
}
if(process.argv[1]&&import.meta.url===pathToFileURL(process.argv[1]).href){
 const result=detectImpact({event:process.env.GITHUB_EVENT_NAME,baseRef:process.env.GITHUB_EVENT_NAME==='push'?process.env.GITHUB_REF_NAME:process.env.GITHUB_BASE_REF,baseSha:process.env.QA_BASE_SHA,previousVerified:process.env.QA_PREVIOUS_VERIFIED==='true'})
 console.log(JSON.stringify(result,null,2))
 if(!process.env.GITHUB_OUTPUT)throw Error('GITHUB_OUTPUT missing')
 appendFileSync(process.env.GITHUB_OUTPUT,'scope='+result.scope+'\n')
 if(process.env.GITHUB_STEP_SUMMARY)appendFileSync(process.env.GITHUB_STEP_SUMMARY,'## QA scope: '+result.scope+'\n\n'+result.reason+'; '+result.paths.length+' changed paths.\n')
}
