import test from 'node:test'
import assert from 'node:assert/strict'
import { waitForPagesArtifact } from '../scripts/wait-for-pages-artifact.mjs'

const good={id:42,name:'github-pages',expired:false}
async function simulate(results){
  let calls=0,pauses=0
  const promise=waitForPagesArtifact({id:'42',attempts:results.length,delayMs:1,log:()=>{},pause:async()=>{pauses++},list:async()=>{
    const result=results[calls++]
    if(result instanceof Error)throw result
    return result
  }})
  return {promise,counts:()=>({calls,pauses})}
}

test('waits for the exact uploaded artifact to become visible twice',async()=>{
  const {promise,counts}=await simulate([[],[good],[good]])
  await promise
  assert.deepEqual(counts(),{calls:3,pauses:2})
})
test('transient API errors reset the visibility check',async()=>{
  const {promise,counts}=await simulate([[good],new Error('temporary API error'),[good],[good]])
  await promise
  assert.deepEqual(counts(),{calls:4,pauses:3})
})
test('wrong ID, expired artifact and ambiguous results cannot permit deployment',async()=>{
  const {promise,counts}=await simulate([[{...good,id:99}],[{...good,expired:true}],[good,{...good,id:99}],[]])
  await assert.rejects(promise,/not consistently visible/)
  assert.deepEqual(counts(),{calls:4,pauses:3})
})
test('missing upload output fails without querying the API',async()=>{
  await assert.rejects(waitForPagesArtifact({id:'',list:async()=>assert.fail('unexpected API call')}),/valid artifact ID/)
})
