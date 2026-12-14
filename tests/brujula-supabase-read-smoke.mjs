import assert from 'node:assert/strict'
import { publicSupabaseUrl, publicSupabaseKey } from '../src/lib/brujulaPublicConfig.js'
const url=process.env.VITE_BRUJULA_SUPABASE_URL||publicSupabaseUrl
const key=process.env.VITE_BRUJULA_SUPABASE_PUBLISHABLE_KEY||publicSupabaseKey
assert.ok(key.startsWith('sb_publishable_'),'Only publishable keys are supported')
const params=new URLSearchParams({course_id:'eq."FI130:seminario sobre kant"',select:'id,course_id,display_name,body,recommendation,created_at',limit:'1'})
const res=await fetch(url+'/rest/v1/brujula_comments_2027a?'+params,{headers:{apikey:key},signal:AbortSignal.timeout(15000)})
assert.ok(res.ok,'Public comments read HTTP '+res.status)
assert.ok(Array.isArray(await res.json()),'Expected a JSON list')
console.log('OK anonymous read, no writes')
