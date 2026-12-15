import { pathToFileURL } from 'node:url'
import { setTimeout as sleep } from 'node:timers/promises'

export async function waitForPagesArtifact({id,list,attempts=16,delayMs=5000,pause=sleep,log=console.log}){
  if(!/^\d+$/.test(String(id)))throw new Error('Pages upload did not return a valid artifact ID')
  let consecutive=0
  for(let attempt=1;attempt<=attempts;attempt++){
    try{
      const artifacts=await list()
      if(!Array.isArray(artifacts))throw new Error('Invalid artifact list')
      const named=artifacts.filter(a=>a.name==='github-pages'&&a.expired===false)
      const ready=named.length===1&&String(named[0].id)===String(id)
      consecutive=ready?consecutive+1:0
      log('Pages artifact visibility '+attempt+'/'+attempts+': '+(ready?'visible':'not yet visible')+' ('+consecutive+'/2)')
      if(consecutive>=2)return
    }catch{
      consecutive=0
      log('Pages artifact metadata unavailable on attempt '+attempt+'/'+attempts)
    }
    if(attempt<attempts)await pause(delayMs)
  }
  throw new Error('Pages artifact '+id+' not consistently visible in this workflow run; deployment stopped before publishing')
}

async function main(){
  const {GITHUB_REPOSITORY:repo,GITHUB_RUN_ID:run,GITHUB_API_URL:api='https://api.github.com',GH_TOKEN:token,PAGES_ARTIFACT_ID:id}=process.env
  if(!repo||!run||!token)throw new Error('Missing GitHub Actions environment')
  const url=new URL('/repos/'+repo+'/actions/runs/'+run+'/artifacts',api)
  url.searchParams.set('name','github-pages')
  await waitForPagesArtifact({id,list:async()=>{
    const response=await fetch(url,{headers:{Authorization:'Bearer '+token,Accept:'application/vnd.github+json','X-GitHub-Api-Version':'2022-11-28'},signal:AbortSignal.timeout(10000)})
    if(!response.ok)throw new Error('Artifact API HTTP '+response.status)
    return (await response.json()).artifacts
  }})
}

if(process.argv[1]&&import.meta.url===pathToFileURL(process.argv[1]).href){
  main().catch(error=>{console.error(error.message);process.exitCode=1})
}
