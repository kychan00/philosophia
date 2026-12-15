import assert from 'node:assert/strict'
import { publicSupabaseUrl, publicSupabaseKey } from '../src/lib/brujulaPublicConfig.js'
const url=process.env.VITE_BRUJULA_SUPABASE_URL||publicSupabaseUrl
const key=process.env.VITE_BRUJULA_SUPABASE_PUBLISHABLE_KEY||publicSupabaseKey
assert.ok(key.startsWith('sb_publishable_'),'Only publishable keys are supported')
const params=new URLSearchParams({nrc:'eq."55176"',select:'id,nrc,display_name,body,recommendation,created_at',limit:'1'})
const res=await fetch(url+'/rest/v1/brujula_group_comments_2027a?'+params,{headers:{apikey:key},signal:AbortSignal.timeout(15000)})
assert.ok(res.ok,'Public comments read HTTP '+res.status)
assert.ok(Array.isArray(await res.json()),'Expected a JSON list')
console.log('OK anonymous read, no writes')

for(const [table,select] of [['brujula_questions_2027a','id,nrc,display_name,body,created_at'],['brujula_answers_2027a','id,nrc,question_id,display_name,body,created_at']]){
 const q=new URLSearchParams({nrc:'eq.55176',select,limit:'1'})
 const r=await fetch(url+'/rest/v1/'+table+'?'+q,{headers:{apikey:key},signal:AbortSignal.timeout(15000)})
 assert.ok(r.ok,table+' read HTTP '+r.status)
 assert.ok(Array.isArray(await r.json()))
}
console.log('OK Q&A anonymous read, no writes')

const readingQuery=new URLSearchParams({course_id:'eq.FI179:el liberalismo',select:'id,course_id,display_name,title,author,body,created_at',limit:'1'})
const readingResponse=await fetch(url+'/rest/v1/brujula_readings_2027a?'+readingQuery,{headers:{apikey:key},signal:AbortSignal.timeout(15000)})
assert.ok(readingResponse.ok,'Public readings read HTTP '+readingResponse.status)
assert.ok(Array.isArray(await readingResponse.json()))
console.log('OK readings anonymous read, no writes')
