import assert from 'node:assert/strict'
import { spawn, spawnSync } from 'node:child_process'
import { existsSync, mkdtempSync, readFileSync, rmSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { join } from 'node:path'

const chrome=['google-chrome','google-chrome-stable','chromium','chromium-browser'].find(bin=>spawnSync('which',[bin],{stdio:'ignore'}).status===0)
assert.ok(chrome,'Chromium requerido para revisar el cierre de Teoría Crítica')
const sleep=ms=>new Promise(r=>setTimeout(r,ms))
const server=spawn(process.execPath,['node_modules/vite/bin/vite.js','preview','--host','127.0.0.1','--port','4218','--strictPort'],{stdio:'ignore'})
const profile=mkdtempSync(join(tmpdir(),'philosophia-criticalclosure-'))
const url='http://127.0.0.1:4218/philosophia/#/semestre/5/teoria-critica/clase/cierre'
let browser,ws,seq=0
const pending=new Map()
function send(method,params={}){const id=++seq;return new Promise((resolve,reject)=>{pending.set(id,{resolve,reject});ws.send(JSON.stringify({id,method,params}))})}
async function evaluate(expression){const res=await send('Runtime.evaluate',{expression,returnByValue:true,awaitPromise:true});if(res.exceptionDetails)throw Error(JSON.stringify(res.exceptionDetails));return res.result?.result?.value}
async function until(fn,label,count=120){for(let i=0;i<count;i++){try{if(await fn())return}catch{}await sleep(150)}throw Error('Timeout '+label)}

async function viewport(width,height){
  await send('Emulation.setDeviceMetricsOverride',{width,height,deviceScaleFactor:2,mobile:width<769})
  await send('Page.navigate',{url:'about:blank'})
  await until(()=>evaluate("location.href==='about:blank'"),'reset')
  await send('Page.navigate',{url})
  await until(()=>evaluate("document.querySelectorAll('.tcclose-folio').length===13"),'clase de cierre')
  await until(()=>evaluate("document.querySelector('.tcclose-figure img').naturalWidth>0"),'imagen')
  const result=await evaluate(`(()=>{const root=document.querySelector('.tcclose');const atlas=document.querySelector('.tcclose-atlas');return {viewport:innerWidth,scroll:document.documentElement.scrollWidth,sections:document.querySelectorAll('.tcclose-folio').length,tabs:document.querySelectorAll('.tcclose-tabs button').length,grid:getComputedStyle(atlas).display,root:getComputedStyle(root).backgroundColor,overflows:[...document.querySelectorAll('.tcclose-folio,.tcclose-panel,.tcclose-diagram div')].some(el=>el.scrollWidth>el.clientWidth+3)}})()`)
  assert.ok(result.scroll<=result.viewport+3,'desborde '+width+': '+JSON.stringify(result))
  assert.equal(result.sections,13);assert.equal(result.tabs,5);assert.equal(result.grid,'grid')
  assert.notEqual(result.root,'rgba(0, 0, 0, 0)');assert.equal(result.overflows,false)
  console.log('OK cierre FI265',width,height,JSON.stringify(result))
}

try{
  await until(async()=>{try{return (await fetch('http://127.0.0.1:4218/philosophia/')).ok}catch{return false}},'Vite')
  browser=spawn(chrome,['--headless=new','--no-sandbox','--disable-setuid-sandbox','--disable-dev-shm-usage','--disable-gpu','--no-first-run','--disable-extensions','--remote-debugging-port=0','--user-data-dir='+profile,'about:blank'],{stdio:'ignore'})
  const portFile=join(profile,'DevToolsActivePort')
  await until(()=>existsSync(portFile),'Chromium',180)
  const port=Number(readFileSync(portFile,'utf8').split('\n')[0])
  const pages=await (await fetch('http://127.0.0.1:'+port+'/json/list')).json()
  ws=new WebSocket(pages.find(p=>p.type==='page').webSocketDebuggerUrl)
  await new Promise((resolve,reject)=>{ws.addEventListener('open',resolve,{once:true});ws.addEventListener('error',reject,{once:true})})
  ws.addEventListener('message',event=>{const obj=JSON.parse(event.data);if(obj.id&&pending.has(obj.id)){const item=pending.get(obj.id);pending.delete(obj.id);obj.error?item.reject(Error(obj.error.message)):item.resolve(obj)}})
  await send('Page.enable'); await send('Runtime.enable')
  for(const size of [[1440,900],[1024,768],[768,1024],[390,844],[320,740]]) await viewport(...size)

  await evaluate("document.querySelectorAll('.tcclose-tabs button')[3].click()")
  await until(()=>evaluate("document.querySelectorAll('.tcclose-nodes button').length===3"),'núcleo Odiseo')
  await evaluate("document.querySelectorAll('.tcclose-nodes button')[1].click()")
  await until(()=>evaluate("document.querySelector('.tcclose-inspector h3').textContent.includes('sirenas')"),'inspector sirenas')
  await evaluate("document.querySelector('.tcclose-inspector button').click()")
  assert.equal(await evaluate('location.hash'),'#/semestre/5/teoria-critica/clase/cierre')
  await evaluate("document.querySelector('#tcclose-sirenas details summary').click()")
  await until(()=>evaluate("document.querySelector('#tcclose-sirenas details').open"),'guía')
  await evaluate("document.querySelector('#proyecto-final .tcclose-link').click()")
  await until(()=>evaluate("document.querySelectorAll('.tcclose-check input').length===6"),'proyecto final')
  await evaluate("document.querySelector('.tcclose-check input').click()")
  await until(()=>evaluate("document.querySelector('#proyecto-final [aria-live]').textContent.includes('1 de 6')"),'checklist')
  assert.equal(await evaluate('location.hash'),'#/tareas/teoria-critica/proyecto-final')
  assert.ok(await evaluate("document.documentElement.scrollWidth<=innerWidth+3"))
  console.log('OK cierre y proyecto / interacciones')
} finally {
  ws?.close(); browser?.kill('SIGTERM'); server.kill('SIGTERM'); await sleep(180)
  try{rmSync(profile,{recursive:true,force:true,maxRetries:3,retryDelay:100})}catch{}
}
