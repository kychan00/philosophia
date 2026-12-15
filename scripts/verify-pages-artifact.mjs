import {readFile} from 'node:fs/promises'
import {createHash} from 'node:crypto'
import {pathToFileURL} from 'node:url'
const digest=data=>createHash('sha256').update(data).digest('hex')
export const publicArtifacts=['index.html','brujula.html','p.html','preguntas-preview.png']
export async function verifyPublicArtifacts({pageUrl,sha,request=fetch,read=readFile,wait=ms=>new Promise(resolve=>setTimeout(resolve,ms)),attempts=6}){
 const root=new URL(pageUrl.endsWith('/')?pageUrl:pageUrl+'/')
 if(root.protocol!=='https:')throw Error('HTTPS Pages URL required')
 if(!/^[0-9a-f]{40}$/.test(sha||''))throw Error('Missing deployment SHA')
 for(const path of publicArtifacts){
  const expected=digest(await read('dist/'+path))
  let matched=false
  for(let i=0;i<attempts;i++){
   const url=new URL(path,root)
   url.searchParams.set('qa',sha)
   try{
    const response=await request(url,{cache:'no-store',signal:AbortSignal.timeout(10000),headers:{'Cache-Control':'no-cache'}})
    if(response.ok&&digest(Buffer.from(await response.arrayBuffer()))===expected){matched=true;break}
   }catch{/* bounded retries for propagation */}
   if(i<attempts-1)await wait(4000)
  }
  if(!matched)throw Error('Published artifact differs from build: '+path)
  console.log('Verified public artifact:',path)
 }
}
if(process.argv[1]&&import.meta.url===pathToFileURL(process.argv[1]).href)await verifyPublicArtifacts({pageUrl:process.env.PAGE_URL,sha:process.env.GITHUB_SHA})
