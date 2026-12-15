import assert from 'node:assert/strict'
import { spawn, spawnSync } from 'node:child_process'
import { existsSync, mkdtempSync, readFileSync, rmSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { join } from 'node:path'

const base='http://127.0.0.1:4193/philosophia/#'

const chrome=['google-chrome','google-chrome-stable','chromium','chromium-browser']
  .find(bin=>spawnSync('which',[bin],{stdio:'ignore'}).status===0)
assert.ok(chrome,'Chromium no disponible')

const preview=spawn(process.execPath,['node_modules/vite/bin/vite.js','preview','--host','127.0.0.1','--port','4193','--strictPort'],{stdio:'ignore'})
const profile=mkdtempSync(join(tmpdir(),'philosophia-offer-'))
let browser,ws
const pending=new Map()
let seq=0
const sleep=(ms)=>new Promise(resolve=>setTimeout(resolve,ms))

function send(method,params={}){
  const id=++seq
  return new Promise((resolve,reject)=>{
    pending.set(id,{resolve,reject})
    ws.send(JSON.stringify({id,method,params}))
  })
}
async function evaluate(expression){
  const out=await send('Runtime.evaluate',{expression,returnByValue:true,awaitPromise:true})
  if(out.exceptionDetails) throw new Error(out.exceptionDetails.text)
  return out.result?.result?.value
}
async function until(fn,label,tries=180){
  for(let i=0;i<tries;i++){
    try{if(await fn())return}catch{}
    await sleep(120)
  }
  throw new Error('Timeout: '+label)
}
async function open(width,height){
  await send('Emulation.setDeviceMetricsOverride',{width,height,deviceScaleFactor:1,mobile:width<=1194})
  await send('Page.navigate',{url:'about:blank'})
  await until(()=>evaluate("location.href==='about:blank'"),'reset')
  await send('Page.navigate',{url:base+'/oferta/2027-a'})
  await until(()=>evaluate("!!document.querySelector('.oa-shell')"),'offer')
}
async function click(selector){await evaluate('document.querySelector('+JSON.stringify(selector)+').click()')}
async function query(value){await evaluate("(()=>{const el=document.querySelector('.oa-search input');Object.getOwnPropertyDescriptor(HTMLInputElement.prototype,'value').set.call(el,"+JSON.stringify(value)+");el.dispatchEvent(new Event('input',{bubbles:true}));})()")}
async function noOverflow(){assert.ok(await evaluate('document.documentElement.scrollWidth<=innerWidth+2'),'overflow')}
async function named(selector,label){await evaluate('[...document.querySelectorAll('+JSON.stringify(selector)+')].find(b=>b.textContent.trim()==='+JSON.stringify(label)+').click()')}
try{
  await until(async()=>{try{return(await fetch('http://127.0.0.1:4193/philosophia/')).ok}catch{return false}},'Vite preview')
  browser=spawn(chrome,[
    '--headless=new','--no-sandbox','--disable-setuid-sandbox','--disable-dev-shm-usage',
    '--disable-gpu','--no-first-run','--disable-extensions','--remote-debugging-port=0',
    '--user-data-dir='+profile,'about:blank'
  ],{stdio:'ignore'})
  const portFile=join(profile,'DevToolsActivePort')
  await until(()=>existsSync(portFile),'CDP',220)
  const port=Number(readFileSync(portFile,'utf8').split('\n')[0])
  const tabs=await(await fetch('http://127.0.0.1:'+port+'/json/list')).json()
  ws=new WebSocket(tabs.find(tab=>tab.type==='page').webSocketDebuggerUrl)
  await new Promise((resolve,reject)=>{
    ws.addEventListener('open',resolve,{once:true})
    ws.addEventListener('error',reject,{once:true})
  })
  ws.addEventListener('message',event=>{
    const msg=JSON.parse(event.data)
    if(msg.id&&pending.has(msg.id)){
      const item=pending.get(msg.id)
      pending.delete(msg.id)
      msg.error?item.reject(new Error(msg.error.message)):item.resolve(msg)
    }
  })
  await send('Page.enable')
  await send('Runtime.enable')

  for(const [width,height] of [[390,844],[600,800],[768,1024],[834,1194],[1024,768],[1112,834],[1194,834]]){
    await open(width,height)
    await until(()=>evaluate("document.querySelectorAll('.oa-mobile-card').length===175"),'lista inicial')
    assert.equal(await evaluate("!!document.querySelector('.react-flow')"),false)
    await noOverflow()
    await click('.ba-activity-bell')
    await until(()=>evaluate("!!document.querySelector('.ba-activity-panel')"),'actividad móvil')
    await noOverflow()
    await click('.ba-activity-head .ba-activity-close')
    await until(()=>evaluate("!document.querySelector('.ba-activity-panel')"),'cerrar actividad')
    assert.ok(await evaluate("document.title.includes('Horarios FILOSOFIA 2027-A')"))
    assert.ok(await evaluate("document.querySelector('.ba-disclaimer').innerText.includes('No registra materias')"))
    await query('liberalismo')
    await until(()=>evaluate("document.querySelectorAll('.oa-mobile-card').length===2"),'dos grupos liberalismo')
    assert.ok(await evaluate("document.querySelector('.oa-course-cards').innerText.includes('LOPEZ PALOMINO') && document.querySelector('.oa-course-cards').innerText.includes('CARBAJAL RODRIGUEZ')"))
    await evaluate("[...document.querySelectorAll('.ba-course-tile')].find(el=>el.innerText.includes('55177')).querySelector('.ba-open-opinions').click()")
    await until(()=>evaluate("!!document.querySelector('dialog[open] .ba-comments') && document.querySelector('dialog[open] .ba-group-context').innerText.includes('CARBAJAL RODRIGUEZ')"),'opiniones NRC Aldo')
    await click('dialog [aria-label=\"Cerrar ficha\"]')
    await until(()=>evaluate("!document.querySelector('dialog[open]')"),'cerrar grupo')
    await evaluate("[...document.querySelectorAll('.ba-course-tile')].find(el=>el.innerText.includes('55176')).querySelector('.ba-open-questions').click()")
    await until(()=>evaluate("!!document.querySelector('dialog[open] .ba-questions[data-nrc=\"55176\"]')"),'preguntas NRC Palomino')
    assert.equal(await evaluate("!!document.querySelector('dialog[open] .ba-comments')"),false)
    await noOverflow()
    await click('dialog [aria-label="Cerrar ficha"]')
    await until(()=>evaluate("!document.querySelector('dialog[open]')"),'cerrar preguntas')
    await query('expresion oral y escrita torres')
    await until(()=>evaluate("document.querySelectorAll('.oa-mobile-card').length===1"),'docente repetido unificado')
    assert.ok(await evaluate("document.querySelector('.oa-course-cards').innerText.includes('55691') && document.querySelector('.oa-course-cards').innerText.includes('55704')"))
    await click('.oa-mobile-card')
    await until(()=>evaluate("document.querySelectorAll('dialog[open] .ba-add').length===2"),'dos horarios seleccionables')
    await click('dialog [aria-label=\"Cerrar ficha\"]')
    await until(()=>evaluate("!document.querySelector('dialog[open]')"),'cerrar horarios')
    await query('55732')
    await until(()=>evaluate("document.querySelectorAll('.oa-mobile-card').length===1"),'búsqueda NRC')
    await click('.ba-open-opinions')
    await until(()=>evaluate("!!document.querySelector('dialog[open] .ba-comments')"),'opiniones desde tarjeta')
    await click('dialog [aria-label="Cerrar ficha"]')
    await until(()=>evaluate("!document.querySelector('dialog[open]')"),'cerrar opiniones')
    await click('.oa-mobile-card')
    await until(()=>evaluate("!!document.querySelector('dialog[open]')"),'ficha')
    assert.ok(await evaluate("document.querySelector('dialog').innerText.includes('55732')"))
    await click('dialog [aria-label="Cerrar ficha"]')
    await until(()=>evaluate("!document.querySelector('dialog[open]')"),'cerrar ficha')
    assert.equal(await evaluate("document.querySelector('.oa-search input').value"),'55732')
    await query('')
    await until(()=>evaluate("document.querySelectorAll('.oa-mobile-card').length===175"),'restaurar lista')
    await click('.oa-filter-toggle')
    await until(()=>evaluate("!!document.querySelector('.ba-filter-dialog[open]')"),'panel filtros')
    await evaluate("(()=>{const el=document.querySelector('.ba-filter-dialog select[name=day]');el.value='LI';el.dispatchEvent(new Event('change',{bubbles:true}));})()")
    await until(()=>evaluate("document.querySelector('.ba-filter-footer button[type=submit]').textContent.includes('resultados')"),'vista previa')
    await click('.ba-filter-footer button[type=submit]')
    await until(()=>evaluate("document.querySelector('.oa-viewbar').innerText.includes('65 grupos')"),'lunes y miércoles')
    await click('.ba-active-filters button[aria-label]')
    await until(()=>evaluate("document.querySelectorAll('.oa-mobile-card').length===175"),'quitar filtro')
    await named('.oa-quick button','Viernes')
    await until(()=>evaluate("document.querySelector('.oa-viewbar').innerText.includes('32 grupos')"),'viernes')
    await named('.oa-quick button','Todos los días')
    await named('.oa-quick button','Desde 19:00')
    await until(()=>evaluate("document.querySelector('.oa-quick button:last-child').getAttribute('aria-pressed')==='true'"),'filtro noche')
    assert.ok(await evaluate("Array.from(document.querySelectorAll('.oa-card-preview')).every(e=>/19:00/.test(e.innerText))"))
    await named('.oa-quick button','Todos los días')
    await named('.oa-viewbar button','Mapa 2D')
    await until(()=>evaluate("document.querySelectorAll('.react-flow__node').length>0"),'mapa')
    assert.equal(await evaluate("!!document.querySelector('.react-flow__minimap')"),false)
    assert.ok(await evaluate("document.querySelectorAll('.react-flow__node').length<180"))
    await noOverflow()
    await evaluate("(()=>{const el=document.querySelector('.oa-map-picker select');el.value='all';el.dispatchEvent(new Event('change',{bubbles:true}));})()")
    await until(()=>evaluate("document.querySelector('.oa-graph')?.dataset.groupCount==='175' && Number(document.querySelector('.oa-graph')?.dataset.relationCount)>0"),'mapa global con relaciones')
    await noOverflow()
    await named('.oa-viewbar button','Lista')
    await until(()=>evaluate("document.querySelectorAll('.oa-mobile-card').length===175"),'volver a lista')
    console.log('OK offer compact',width,height)
  }
  await open(390,844)
  await query('55732')
  await until(()=>evaluate("document.querySelectorAll('.oa-mobile-card').length===1"),'buscar para horario')
  await click('.oa-mobile-card')
  await until(()=>evaluate("!!document.querySelector('dialog[open] .ba-add')"),'agregar')
  await click('dialog .ba-add')
  await until(()=>evaluate("JSON.parse(localStorage.getItem('brujula-academica:2027a:schedule:v1')||'[]').includes('55732')"),'persistencia')
  await click('dialog .ba-opinions-tab')
  await until(()=>evaluate("!!document.querySelector('dialog .ba-comments')"),'opiniones')
  await click('dialog [aria-label="Cerrar ficha"]')
  await click('.ba-top-schedule')
  await until(()=>evaluate("!!document.querySelector('.ba-planner')"),'planificador')
  assert.ok(await evaluate("document.querySelector('.ba-picked').innerText.includes('55732')"))
  await until(()=>evaluate("document.querySelectorAll('.ba-calendar-day').length===5 && document.querySelectorAll('.ba-calendar-chip').length===2"),'calendario semanal móvil')
  await click('.ba-calendar-chip')
  await until(()=>evaluate("!!document.querySelector('.ba-calendar-highlight') && document.querySelector('.ba-calendar-highlight').innerText.includes('55732')"),'detalle de materia desde calendario')
  await named('.ba-calendar-modes button','Agenda')
  await until(()=>evaluate("!!document.querySelector('.ba-calendar-full-agenda')"),'agenda semanal móvil')
  await named('.ba-calendar-modes button','Semana')
  await until(()=>evaluate("!!document.querySelector('.ba-calendar-week')"),'volver al calendario')
  await click('.ba-calendar-timeline summary')
  await until(()=>evaluate("!!document.querySelector('.ba-calendar-timeline[open] .ba-week')"),'distribución por horas móvil')
  await noOverflow()
  await noOverflow()
  await open(390,844)
  await until(()=>evaluate("document.querySelector('.ba-top-schedule').innerText.includes('(1)')"),'persistencia al recargar')
  await click('.ba-top-schedule')
  await until(()=>evaluate("!!document.querySelector('.ba-picked button')"),'horario recargado')
  await click('.ba-picked button')
  await until(()=>evaluate("JSON.parse(localStorage.getItem('brujula-academica:2027a:schedule:v1')||'[]').length===0"),'borrar')
  await open(1366,900)
  await evaluate("localStorage.setItem('brujula-academica:2027a:schedule:v1',JSON.stringify(['55732','55655']))")
  await open(1366,900)
  await click('.ba-top-schedule')
  await until(()=>evaluate("document.querySelectorAll('.ba-calendar-chip').length===3"),'calendario escritorio')
  await noOverflow()
  await evaluate("localStorage.removeItem('brujula-academica:2027a:schedule:v1')")
  await open(1366,900)
  await until(()=>evaluate("document.querySelectorAll('.oa-mobile-card').length===175"),'lista escritorio')
  assert.equal(await evaluate("!!document.querySelector('.react-flow')"),false)
  await click('.ba-activity-bell')
  await until(()=>evaluate("!!document.querySelector('.ba-activity-panel')"),'actividad escritorio')
  await noOverflow()
  await click('.ba-activity-head .ba-activity-close')
  await named('.oa-viewbar button','Mapa 2D')
  await until(()=>evaluate("!!document.querySelector('.react-flow')"),'mapa escritorio')
  assert.equal(await evaluate("!!document.querySelector('.oa-mobile-cards')"),false)
  await click('.oa-filter-toggle')
  await until(()=>evaluate("!!document.querySelector('.ba-filter-dialog[open]')"),'filtros escritorio')
  await click('.ba-filter-head button')
  await until(()=>evaluate("!document.querySelector('.ba-filter-dialog[open]')"),'cerrar filtros escritorio')
  await named('.oa-viewbar button','Lista')
  await until(()=>evaluate("!!document.querySelector('.ba-open-opinions')"),'opiniones escritorio')
  await click('.ba-open-opinions')
  await until(()=>evaluate("!!document.querySelector('.oa-inspector-anchor .ba-comments')"),'ficha opiniones escritorio')
  await noOverflow()
  await click('.ba-questions-tab')
  await until(()=>evaluate("!!document.querySelector('.oa-inspector-anchor .ba-questions')"),'preguntas escritorio')
  await noOverflow()
  console.log('OK offer desktop')
  await send('Emulation.setDeviceMetricsOverride',{width:390,height:844,deviceScaleFactor:1,mobile:true})
  await send('Page.navigate',{url:'http://127.0.0.1:4193/philosophia/brujula.html?grupo=55704&pregunta=aaaaaaaa-bbbb-cccc-dddd-eeeeeeeeeeee'})
  await until(()=>evaluate("!!document.querySelector('dialog[open] .ba-shared-question') && document.querySelector('dialog[open] .ba-questions').dataset.nrc==='55691'"),'enlace pregunta y docente canónico')
  await noOverflow()
  await click('dialog [aria-label=\"Cerrar ficha\"]')
  await until(()=>evaluate("!location.search.includes('pregunta')"),'cerrar enlace')
  await send('Page.navigate',{url:'http://127.0.0.1:4193/philosophia/brujula.html'})
  await until(()=>evaluate("!!document.querySelector('.oa-shell') && document.title.includes('Horarios FILOSOFIA 2027-A')"),'entrada independiente')
  assert.equal(await evaluate("!!document.querySelector('.academic-notifications') || !!document.querySelector('link[rel=manifest]')"),false)
  assert.equal(await evaluate("document.querySelector('.oa-top').innerText.includes('PHILOSOPHIA')"),false)
  await noOverflow()
  await send('Page.navigate',{url:'http://127.0.0.1:4193/philosophia/p.html?q=55655.sJwu8spTQNO0tnKjF0r-CA'})
  await until(()=>evaluate("!!document.querySelector('dialog[open] .ba-shared-question') && document.querySelector('dialog[open] .ba-questions').dataset.nrc==='55655'"),'enlace corto directo')
  assert.equal(await evaluate("document.querySelector('meta[property=\\\"og:title\\\"]').content"),'Una pregunta de Filosofía')
  assert.ok(await evaluate("document.querySelector('meta[property=\\\"og:image\\\"]').content.endsWith('preguntas-preview.png')"))
  await noOverflow()
  await click('dialog [aria-label="Cerrar ficha"]')
  await until(()=>evaluate("location.pathname.endsWith('/brujula.html')&&!location.search.includes('q=')"),'cerrar enlace corto')
} finally {
  ws?.close()
  browser?.kill('SIGTERM')
  preview.kill('SIGTERM')
  await sleep(250)
  try{rmSync(profile,{recursive:true,force:true,maxRetries:4,retryDelay:120})}catch{}
}
