import assert from 'node:assert/strict'
import { spawn, spawnSync } from 'node:child_process'
import { existsSync, mkdtempSync, readFileSync, rmSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { join } from 'node:path'

const chrome=['google-chrome','google-chrome-stable','chromium','chromium-browser'].find(bin=>spawnSync('which',[bin],{stdio:'ignore'}).status===0)
assert.ok(chrome,'Chromium requerido para revisar el cierre de Teoría Crítica')
const sleep=ms=>new Promise(r=>setTimeout(r,ms))
const base=process.argv[2]||'http://127.0.0.1:4239/philosophia/'
const server=process.argv[2]?null:spawn(process.execPath,['node_modules/vite/bin/vite.js','preview','--host','127.0.0.1','--port','4239','--strictPort'],{stdio:'ignore'})
const profile=mkdtempSync(join(tmpdir(),'philosophia-artexpo-'))
const url=base.replace(/\/?$/,'/')+'#/semestre/5/teoria-critica/exposicion/arte-contradiccion/introduccion'
let browser,ws,seq=0
const pending=new Map()
function send(method,params={}){const id=++seq;return new Promise((resolve,reject)=>{pending.set(id,{resolve,reject});ws.send(JSON.stringify({id,method,params}))})}
async function evaluate(expression){const res=await send('Runtime.evaluate',{expression,returnByValue:true,awaitPromise:true});if(res.exceptionDetails)throw Error(JSON.stringify(res.exceptionDetails));return res.result?.result?.value}
async function until(fn,label,count=120){for(let i=0;i<count;i++){try{if(await fn())return}catch{}await sleep(150)}throw Error('Timeout '+label)}

async function viewport(width,height){
  await send('Emulation.setDeviceMetricsOverride',{width,height,deviceScaleFactor:1,mobile:width<769})
  await send('Page.navigate',{url:'about:blank'})
  await until(()=>evaluate("location.href==='about:blank'"),'reset')
  await send('Page.navigate',{url})
  await until(()=>evaluate("document.querySelector('.art-expo[data-chapter=introduccion]') && document.querySelectorAll('.art-expo-lenses button').length===3"),'introducción')
  assert.ok(await evaluate("document.querySelectorAll('.art-expo-work').length===1 && document.querySelector('.art-expo-cover').textContent.includes('Exposición de tema y defensa') && !document.querySelector('.art-expo-script') && !document.body.textContent.includes('Teatro de la contradicción') && !document.body.textContent.includes('Grabado vectorial original · La partitura')"))
  assert.ok(await evaluate("!document.querySelector('.academic-bell,.academic-notifications-backdrop')"),'sin campana en introducción directa')
  assert.ok(await evaluate("!document.querySelector('.art-expo-prev') && !document.querySelector('.art-expo a[href=\"#/semestre/5/teoria-critica\"]') && Boolean(document.querySelector('.art-expo-next'))"),'introducción sin retorno a la materia')
  const result=await evaluate(`(()=>({viewport:innerWidth,scroll:document.documentElement.scrollWidth,overflows:[...document.querySelectorAll('.art-expo-cover,.art-expo-overture,.art-expo-theatre,.art-expo-lenses button,.art-expo-pagination a')].filter(el=>el.scrollWidth>el.clientWidth+3).map(el=>el.className)}))()`)
  assert.ok(result.scroll<=result.viewport+3,JSON.stringify(result))
  assert.deepEqual(result.overflows,[])
  await evaluate("document.querySelector('.art-expo-lenses button').click()")
  await until(()=>evaluate("document.querySelector('.art-expo-lenses button').getAttribute('aria-pressed')==='true' && document.querySelector('.art-expo-lens-detail h3').textContent.includes('precio')"),'perspectiva')
  await evaluate("document.querySelector('.art-expo-index summary').click()")
  assert.equal(await evaluate("document.querySelectorAll('.art-expo-index nav a').length"),10)
  assert.ok(await evaluate("document.documentElement.scrollWidth<=innerWidth+3"))
  console.log('OK exposición',width,height)
}
try{
  await until(async()=>{try{return (await fetch(base,{cache:'no-store'})).ok}catch{return false}},'Vite')
  browser=spawn(chrome,['--headless=new','--no-sandbox','--disable-setuid-sandbox','--disable-dev-shm-usage','--disable-gpu','--no-first-run','--disable-extensions','--remote-debugging-port=0','--user-data-dir='+profile,'about:blank'],{stdio:'ignore'})
  const portFile=join(profile,'DevToolsActivePort')
  await until(()=>existsSync(portFile),'Chromium',180)
  const port=Number(readFileSync(portFile,'utf8').split('\n')[0])
  const pages=await (await fetch('http://127.0.0.1:'+port+'/json/list')).json()
  ws=new WebSocket(pages.find(p=>p.type==='page').webSocketDebuggerUrl)
  await new Promise((resolve,reject)=>{ws.addEventListener('open',resolve,{once:true});ws.addEventListener('error',reject,{once:true})})
  ws.addEventListener('message',event=>{const obj=JSON.parse(event.data);if(obj.id&&pending.has(obj.id)){const item=pending.get(obj.id);pending.delete(obj.id);obj.error?item.reject(Error(obj.error.message)):item.resolve(obj)}})
  await send('Page.enable'); await send('Runtime.enable')
  for(const size of [[1440,900],[1024,768],[768,1024],[390,844],[320,740]])await viewport(...size)
  const chapterReady=async id=>{
    const ready=await evaluate('location.hash.endsWith("/'+id+'") && document.querySelector(".art-expo")?.dataset.chapter === "'+id+'"')
    if(!ready)return false
    assert.ok(await evaluate("!document.querySelector('.academic-bell,.academic-notifications-backdrop')"),'sin campana en '+id)
    assert.ok(await evaluate("![...document.querySelectorAll('.art-expo a')].some(a=>a.getAttribute('href')==='#/semestre/5/teoria-critica')"),'sin retorno a la materia en '+id)
    return evaluate('(()=>{const intro='+JSON.stringify(id==='introduccion')+';const cover=document.querySelector(".art-expo-cover");return !!cover && !!cover.querySelector("h1") && Boolean(cover.querySelector(".art-expo-work"))===intro && Boolean(cover.querySelector(".art-expo-subtitle"))===intro && !document.querySelector(".art-expo-script")})()')
  }
  const click=async selector=>{
    const href=await evaluate('(()=>{const el=document.querySelector('+JSON.stringify(selector)+');if(!el)throw Error("Control ausente");el.scrollIntoView({block:"center",behavior:"instant"});el.click();return el.getAttribute("href")})()')
    console.log('Click',selector,href)
  }
  await click('.art-expo-next')
  await until(()=>chapterReady('objeto-problematica-problema'),'siguiente')
  await until(()=>evaluate("Boolean(document.querySelector('.art-expo-research-stations'))"),'capítulo II')
  assert.ok(await evaluate("document.querySelector('.art-expo-cover h1').textContent==='Objeto de estudio y sus problemas' && !document.querySelector('.art-expo-research-head figcaption') && !document.body.textContent.includes('Gabinete de investigación') && !document.body.textContent.includes('Delimitar el objeto no significa anticipar la respuesta.')"))
  for(const [width,height] of [[1440,900],[1024,768],[768,1024],[390,844],[320,740]]){
    await send('Emulation.setDeviceMetricsOverride',{width,height,deviceScaleFactor:1,mobile:width<769})
    await until(()=>evaluate('innerWidth==='+width),'viewport II')
    assert.ok(await evaluate("document.documentElement.scrollWidth<=innerWidth+3 && [...document.querySelectorAll('.art-expo-research,.art-expo-research-stations button,.art-expo-research-detail,.art-expo-research-formulation')].every(el=>el.scrollWidth<=el.clientWidth+3)"),'desborde capítulo II '+width)
    for(const [i,word] of [[0,'autonomía estética'],[1,'organización relativamente autónoma'],[2,'¿Cómo puede el arte']]){
      await evaluate("document.querySelectorAll('.art-expo-research-stations button')["+i+"].click()")
      await until(()=>evaluate("document.querySelectorAll('.art-expo-research-stations button')["+i+"].getAttribute('aria-pressed')==='true' && document.querySelector('.art-expo-research-formulation').textContent.includes("+JSON.stringify(word)+")"),'estación '+i)
    }
    console.log('OK capítulo II',width,height)
  }
  await click('.art-expo-next')
  await until(()=>chapterReady('hipotesis'),'hipótesis')
  await until(()=>evaluate("Boolean(document.querySelector('.art-expo-hypothesis-choices'))"),'capítulo III')
  for(const [width,height] of [[1440,900],[1024,768],[768,1024],[390,844],[320,740]]){
    await send('Emulation.setDeviceMetricsOverride',{width,height,deviceScaleFactor:1,mobile:width<769})
    await until(()=>evaluate('innerWidth==='+width),'viewport III')
    for(const [i,id] of [[0,'mensaje'],[1,'forma'],[2,'articulacion']]){
      await evaluate("document.querySelectorAll('.art-expo-hypothesis-choices button')["+i+"].click()")
      await until(()=>evaluate("document.querySelectorAll('.art-expo-hypothesis-choices button')["+i+"].getAttribute('aria-pressed')==='true' && document.querySelector('.art-expo-hypothesis-detail').dataset.case==="+JSON.stringify(id)),'contraste '+id)
      assert.ok(await evaluate("document.documentElement.scrollWidth<=innerWidth+3 && [...document.querySelectorAll('.art-expo-hypothesis,.art-expo-hypothesis-choices button,.art-expo-hypothesis-detail,.art-expo-hypothesis-thesis,.art-expo-hypothesis-terms article')].every(el=>el.scrollWidth<=el.clientWidth+3)"),'desborde III '+width+' '+id)
    }
    console.log('OK capítulo III',width,height)
  }
  await click('.art-expo-next')
  await until(()=>chapterReady('dialectica-negativa'),'capítulo IV')
  await until(()=>evaluate("Boolean(document.querySelector('.art-expo-dialectic-choices'))"),'capítulo IV interactivo')
  for(const [width,height] of [[1440,900],[1024,768],[768,1024],[390,844],[320,740]]){
    await send('Emulation.setDeviceMetricsOverride',{width,height,deviceScaleFactor:1,mobile:width<769})
    await until(()=>evaluate('innerWidth==='+width),'viewport IV')
    for(const [i,id] of [[0,'no-identidad'],[1,'mediacion'],[2,'critica-inmanente'],[3,'constelaciones']]){
      await evaluate("document.querySelectorAll('.art-expo-dialectic-choices button')["+i+"].click()")
      await until(()=>evaluate("document.querySelector('.art-expo-dialectic-detail').dataset.concept==="+JSON.stringify(id)),'concepto '+id)
      await evaluate("document.querySelector('.art-expo-dialectic-action').click()")
      await until(()=>evaluate("document.querySelector('.art-expo-dialectic-action').getAttribute('aria-pressed')==='true'"),'escena '+id)
      if(id==='constelaciones'){
        await until(()=>evaluate("document.querySelectorAll('.art-expo-constellation-buttons button').length===5"),'constelación')
        for(const [j,key] of [[0,'forma'],[1,'expresion'],[2,'sufrimiento'],[3,'mercancia'],[4,'historia']]){
          await evaluate("document.querySelectorAll('.art-expo-constellation-buttons button')["+j+"].click()")
          await until(()=>evaluate("document.querySelector('.art-expo-constellation-reading').dataset.relation==="+JSON.stringify(key)),'mediación '+key)
        }
      }
      assert.ok(await evaluate("document.documentElement.scrollWidth<=innerWidth+3 && [...document.querySelectorAll('.art-expo-dialectic,.art-expo-dialectic-choices button,.art-expo-dialectic-detail,.art-expo-constellation,.art-expo-constellation-buttons button')].every(el=>el.scrollWidth<=el.clientWidth+3)"),'desborde IV '+width+' '+id)
    }
    console.log('OK capítulo IV',width,height)
  }
  await click('.art-expo-next')
  await until(()=>chapterReady('doble-caracter'),'capítulo V')
  await until(()=>evaluate("Boolean(document.querySelector('.art-expo-double-choices'))"),'capítulo V interactivo')
  for(const [width,height] of [[1440,900],[1024,768],[768,1024],[390,844],[320,740]]){
    await send('Emulation.setDeviceMetricsOverride',{width,height,deviceScaleFactor:1,mobile:width<769})
    await until(()=>evaluate('innerWidth==='+width),'viewport V')
    for(const [i,id] of [[0,'social'],[1,'autonomia'],[2,'tension']]){
      await evaluate("document.querySelectorAll('.art-expo-double-choices button')["+i+"].click()")
      await until(()=>evaluate("document.querySelector('.art-expo-double-detail').dataset.perspective==="+JSON.stringify(id)),'perspectiva '+id)
      assert.ok(await evaluate("document.documentElement.scrollWidth<=innerWidth+3 && [...document.querySelectorAll('.art-expo-double,.art-expo-double-detail,.art-expo-double-choices button')].every(el=>el.scrollWidth<=el.clientWidth+3)"),'desborde V '+width+' '+id)
    }
    for(const [i,id] of [[0,'lechowski'],[1,'nach'],[2,'chaplin']]){
      await evaluate("document.querySelectorAll('.art-expo-double-example-buttons button')["+i+"].click()")
      await until(()=>evaluate("document.querySelector('.art-expo-double-example').dataset.example==="+JSON.stringify(id)),'ejemplo '+id)
      assert.ok(await evaluate("document.documentElement.scrollWidth<=innerWidth+3 && [...document.querySelectorAll('.art-expo-double-example article,.art-expo-double-example-buttons button,.art-expo-double-result')].every(el=>el.scrollWidth<=el.clientWidth+3)"),'desborde ejemplo V '+width+' '+id)
    }
    console.log('OK capítulo V',width,height)
  }
  await click('.art-expo-next')
  await until(()=>chapterReady('lechowski'),'capítulo VI')
  await until(()=>evaluate("Boolean(document.querySelector('.art-expo-jazz-scenes'))"),'capítulo VI interactivo')
  assert.ok(await evaluate("Boolean(document.querySelector('.art-expo-artwork[data-work=lechowski] figcaption a')) && Boolean(document.querySelector('.art-expo-artwork img, .art-expo-artwork-fallback'))"))
  assert.ok(await evaluate("document.querySelector('.art-expo-artwork').scrollWidth<=document.querySelector('.art-expo-artwork').clientWidth+3"))
  assert.ok(await evaluate("document.querySelector('.art-expo-jazz-listen a').href.includes('9stvXyonnd8') && !document.querySelector('.art-expo-jazz iframe,.art-expo-jazz audio,.art-expo-jazz video')"))
  for(const [width,height] of [[1440,900],[1024,768],[768,1024],[390,844],[320,740]]){
    await send('Emulation.setDeviceMetricsOverride',{width,height,deviceScaleFactor:1,mobile:width<769})
    await until(()=>evaluate('innerWidth==='+width),'viewport VI')
    for(const [i,id] of [[0,'injusticia'],[1,'ambivalencia'],[2,'melancolia'],[3,'apertura']]){
      await evaluate("document.querySelectorAll('.art-expo-jazz-scenes button')["+i+"].click()")
      await until(()=>evaluate("document.querySelector('.art-expo-jazz-detail').dataset.scene==="+JSON.stringify(id)),'escena '+id)
      for(const [j,key] of [[0,'forma'],[1,'lectura'],[2,'limite']]){
        await evaluate("document.querySelectorAll('.art-expo-jazz-layers button')["+j+"].click()")
        await until(()=>evaluate("document.querySelector('.art-expo-jazz-reading').dataset.layer==="+JSON.stringify(key)),'capa '+key)
        assert.ok(await evaluate("document.documentElement.scrollWidth<=innerWidth+3 && [...document.querySelectorAll('.art-expo-jazz,.art-expo-jazz-listen,.art-expo-jazz-scenes button,.art-expo-jazz-detail,.art-expo-jazz-layers button,.art-expo-jazz-reading,.art-expo-jazz-triptych article')].every(el=>el.scrollWidth<=el.clientWidth+3)"),'desborde VI '+width+' '+id+' '+key)
      }
      await evaluate("document.querySelector('.art-expo-jazz-detail details summary').click()")
      assert.ok(await evaluate("document.querySelector('.art-expo-jazz-detail details').open && document.documentElement.scrollWidth<=innerWidth+3"))
      await evaluate("document.querySelector('.art-expo-jazz-detail details summary').click()")
    }
    console.log('OK capítulo VI',width,height)
  }
  await click('.art-expo-next')
  await until(()=>chapterReady('nach'),'capítulo VII')
  await until(()=>evaluate("Boolean(document.querySelector('.art-expo-nach-scenes'))"),'capítulo VII interactivo')
  assert.ok(await evaluate("Boolean(document.querySelector('.art-expo-artwork[data-work=nach] figcaption a')) && Boolean(document.querySelector('.art-expo-artwork img, .art-expo-artwork-fallback'))"))
  assert.ok(await evaluate("document.querySelector('.art-expo-artwork').scrollWidth<=document.querySelector('.art-expo-artwork').clientWidth+3"))
  assert.ok(await evaluate("document.querySelector('.art-expo-nach-listen a').href.includes('1464505206') && !document.querySelector('.art-expo-nach iframe,.art-expo-nach audio,.art-expo-nach video')"))
  for(const [width,height] of [[1440,900],[1024,768],[768,1024],[390,844],[320,740]]){
    await send('Emulation.setDeviceMetricsOverride',{width,height,deviceScaleFactor:1,mobile:width<769})
    await until(()=>evaluate('innerWidth==='+width),'viewport VII')
    for(const [i,id] of [[0,'progreso'],[1,'libertad'],[2,'voz'],[3,'chaplin']]){
      await evaluate("document.querySelectorAll('.art-expo-nach-scenes button')["+i+"].click()")
      await until(()=>evaluate("document.querySelector('.art-expo-nach-detail').dataset.scene==="+JSON.stringify(id)),'escena '+id)
      for(const [j,key] of [[0,'social'],[1,'forma'],[2,'lectura'],[3,'limite']]){
        await evaluate("document.querySelectorAll('.art-expo-nach-layers button')["+j+"].click()")
        await until(()=>evaluate("document.querySelector('.art-expo-nach-reading').dataset.layer==="+JSON.stringify(key)),'capa '+key)
        assert.ok(await evaluate("document.documentElement.scrollWidth<=innerWidth+3 && [...document.querySelectorAll('.art-expo-nach,.art-expo-nach-listen,.art-expo-nach-scenes button,.art-expo-nach-detail,.art-expo-nach-layers button,.art-expo-nach-reading,.art-expo-nach-triptych article')].every(el=>el.scrollWidth<=el.clientWidth+3)"),'desborde VII '+width+' '+id+' '+key)
      }
    }
    for(const [i,id] of [[0,'lechowski'],[1,'nach']]){
      await evaluate("document.querySelectorAll('.art-expo-nach-compare-buttons button')["+i+"].click()")
      await until(()=>evaluate("document.querySelector('.art-expo-nach-comparison').dataset.example==="+JSON.stringify(id)),'contraste '+id)
      assert.ok(await evaluate("document.documentElement.scrollWidth<=innerWidth+3 && [...document.querySelectorAll('.art-expo-nach-comparison,.art-expo-nach-triptych article,.art-expo-nach-compare-buttons button')].every(el=>el.scrollWidth<=el.clientWidth+3)"))
    }
    console.log('OK capítulo VII',width,height)
  }
  await click('.art-expo-next')
  await until(()=>chapterReady('guernica'),'capítulo VIII')
  await until(()=>evaluate("Boolean(document.querySelector('.art-expo-guernica-scenes'))"),'capítulo VIII interactivo')
  assert.ok(await evaluate("Boolean(document.querySelector('.art-expo-artwork[data-work=guernica] figcaption a')) && Boolean(document.querySelector('.art-expo-artwork img, .art-expo-artwork-fallback'))"))
  assert.ok(await evaluate("document.querySelector('.art-expo-artwork').scrollWidth<=document.querySelector('.art-expo-artwork').clientWidth+3"))
  for(const [width,height] of [[1440,900],[1024,768],[768,1024],[390,844],[320,740]]){
    await send('Emulation.setDeviceMetricsOverride',{width,height,deviceScaleFactor:1,mobile:width<769})
    await until(()=>evaluate('innerWidth==='+width),'viewport VIII')
    for(const [i,id] of [[0,'historia'],[1,'grisalla'],[2,'fragmentacion'],[3,'composicion']]){
      await evaluate("document.querySelectorAll('.art-expo-guernica-scenes button')["+i+"].click()")
      await until(()=>evaluate("document.querySelector('.art-expo-guernica-detail').dataset.scene==="+JSON.stringify(id)),'perspectiva VIII '+id)
      for(const [j,key] of [[0,'forma'],[1,'lectura'],[2,'limite']]){
        await evaluate("document.querySelectorAll('.art-expo-guernica-layers button')["+j+"].click()")
        await until(()=>evaluate("document.querySelector('.art-expo-guernica-reading').dataset.layer==="+JSON.stringify(key)),'capa VIII '+key)
        assert.ok(await evaluate("document.documentElement.scrollWidth<=innerWidth+3 && [...document.querySelectorAll('.art-expo-guernica,.art-expo-guernica-source,.art-expo-guernica-scenes button,.art-expo-guernica-detail,.art-expo-guernica-layers button,.art-expo-guernica-reading,.art-expo-guernica-triptych article')].every(el=>el.scrollWidth<=el.clientWidth+3)"),'desborde VIII '+width+' '+id+' '+key)
      }
    }
    console.log('OK capítulo VIII',width,height)
  }
  await click('.art-expo-next')
  await until(()=>chapterReady('tiempos-modernos'),'capítulo IX')
  await click('.art-expo-prev')
  await until(()=>chapterReady('guernica'),'volver a capítulo VIII')
  await click('.art-expo-prev')
  await until(()=>chapterReady('nach'),'volver a capítulo VII')
  await click('.art-expo-prev')
  await until(()=>chapterReady('lechowski'),'volver a capítulo VI')
  await click('.art-expo-prev')
  await until(()=>chapterReady('doble-caracter'),'volver a capítulo V')
  await click('.art-expo-prev')
  await until(()=>chapterReady('dialectica-negativa'),'volver a capítulo IV')
  await click('.art-expo-prev')
  await until(()=>chapterReady('hipotesis'),'volver a capítulo III')
  await click('.art-expo-prev')
  await until(()=>chapterReady('objeto-problematica-problema'),'volver a capítulo II')
  await click('.art-expo-prev')
  await until(()=>chapterReady('introduccion'),'anterior')
  await send('Page.navigate',{url:url.replace('/introduccion','/tiempos-modernos')})
  await until(()=>chapterReady('tiempos-modernos'),'capítulo IX')
  await until(()=>evaluate("Boolean(document.querySelector('.art-expo-modern-scenes'))"),'capítulo IX interactivo')
  assert.ok(await evaluate("Boolean(document.querySelector('.art-expo-artwork[data-work=tiempos-modernos] figcaption a')) && Boolean(document.querySelector('.art-expo-artwork img, .art-expo-artwork-fallback'))"))
  assert.ok(await evaluate("document.querySelector('.art-expo-artwork').scrollWidth<=document.querySelector('.art-expo-artwork').clientWidth+3"))
  for(const [width,height] of [[1440,900],[1024,768],[768,1024],[390,844],[320,740]]){
    await send('Emulation.setDeviceMetricsOverride',{width,height,deviceScaleFactor:1,mobile:width<769})
    await until(()=>evaluate('innerWidth==='+width),'viewport IX')
    for(const [i,id] of [[0,'cadena'],[1,'comida'],[2,'engranajes'],[3,'camino']]){
      await evaluate("document.querySelectorAll('.art-expo-modern-scenes button')["+i+"].click()")
      await until(()=>evaluate("document.querySelector('.art-expo-modern-detail').dataset.scene==="+JSON.stringify(id)),'escena IX '+id)
      for(const [j,key] of [[0,'forma'],[1,'lectura'],[2,'limite']]){
        await evaluate("document.querySelectorAll('.art-expo-modern-layers button')["+j+"].click()")
        await until(()=>evaluate("document.querySelector('.art-expo-modern-reading').dataset.layer==="+JSON.stringify(key)),'capa IX '+key)
        assert.ok(await evaluate("document.documentElement.scrollWidth<=innerWidth+3 && [...document.querySelectorAll('.art-expo-modern,.art-expo-modern-scenes button,.art-expo-modern-detail,.art-expo-modern-layers button,.art-expo-modern-reading,.art-expo-modern-triptych article')].every(el=>el.scrollWidth<=el.clientWidth+3)"),'desborde IX '+width+' '+id+' '+key)
      }
    }
    console.log('OK capítulo IX',width,height)
  }
  await click('.art-expo-prev')
  await until(()=>chapterReady('guernica'),'IX a VIII')
  await click('.art-expo-next')
  await until(()=>chapterReady('tiempos-modernos'),'VIII a IX')
  await click('.art-expo-next')
  await until(()=>chapterReady('sintesis'),'IX a X')
  await click('.art-expo-prev')
  await until(()=>chapterReady('tiempos-modernos'),'X a IX')
  await send('Page.navigate',{url:url.replace('/introduccion','/no-existe')})
  await until(()=>evaluate("document.querySelector('.art-expo h1')?.textContent==='Capítulo no encontrado'"),'ruta desconocida')
  await send('Page.navigate',{url:url.split('#')[0]+'#/semestre/5/teoria-critica'})
  await until(()=>evaluate("Boolean(document.querySelector('.da-art-expo-entry a'))"),'entrada de materia')
  await click('.da-art-expo-entry a')
  await until(()=>chapterReady('introduccion'),'entrada de materia a introducción')
  // La síntesis se prueba por ruta directa para no depender del diseño de otros chats.
  await send('Page.navigate',{url:url.replace('/introduccion','/sintesis')})
  await until(()=>chapterReady('sintesis'),'capítulo X')
  await until(()=>evaluate("Boolean(document.querySelector('.art-expo-synthesis-choices'))"),'síntesis interactiva')
  for(const [width,height] of [[1440,900],[1024,768],[768,1024],[390,844],[320,740]]){
    await send('Emulation.setDeviceMetricsOverride',{width,height,deviceScaleFactor:1,mobile:width<769})
    await until(()=>evaluate('innerWidth==='+width),'viewport X')
    for(const [i,id] of [[0,'lechowski'],[1,'nach'],[2,'guernica'],[3,'tiempos-modernos']]){
      await evaluate("document.querySelectorAll('.art-expo-synthesis-choices button')["+i+"].click()")
      await until(()=>evaluate("document.querySelector('.art-expo-synthesis-focus').dataset.work==="+JSON.stringify(id)),'obra '+id)
      assert.ok(await evaluate("document.documentElement.scrollWidth<=innerWidth+3 && [...document.querySelectorAll('.art-expo-synthesis,.art-expo-synthesis-choices button,.art-expo-synthesis-focus-grid>div')].every(el=>el.scrollWidth<=el.clientWidth+3)"),'desborde X '+width+' '+id)
    }
    for(const [i,id] of [[0,'social'],[1,'form'],[2,'reading'],[3,'limit']]){
      await evaluate("document.querySelectorAll('.art-expo-synthesis-lenses button')["+i+"].click()")
      await until(()=>evaluate("document.querySelector('.art-expo-synthesis-matrix').dataset.lens==="+JSON.stringify(id)),'criterio '+id)
      assert.equal(await evaluate("document.querySelectorAll('.art-expo-synthesis-matrix article').length"),4)
      assert.ok(await evaluate("document.documentElement.scrollWidth<=innerWidth+3 && [...document.querySelectorAll('.art-expo-synthesis-matrix,.art-expo-synthesis-matrix article,.art-expo-synthesis-lenses button')].every(el=>el.scrollWidth<=el.clientWidth+3)"),'desborde comparación '+width+' '+id)
    }
    console.log('OK capítulo X',width,height)
  }
  await click('.art-expo-prev')
  await until(()=>chapterReady('tiempos-modernos'),'anterior X')
  await click('.art-expo-next')
  await until(()=>chapterReady('sintesis'),'retorno X')
  assert.ok(await evaluate("document.querySelector('.art-expo-progress').getAttribute('aria-valuenow')==='10' && document.querySelector('.art-expo-progress').getAttribute('aria-valuemax')==='10' && document.querySelector('.art-expo-pagecount').textContent.trim()==='X / X' && document.querySelector('.art-expo-next').textContent.includes('Bibliografía') && !document.querySelector('.art-expo-next').hasAttribute('href')"))
  await evaluate("document.querySelector('.art-expo-index').open=true")
  assert.equal(await evaluate("document.querySelectorAll('.art-expo-index nav a').length"),10)
  assert.ok(await evaluate("![...document.querySelectorAll('.art-expo a')].some(a=>a.getAttribute('href')?.endsWith('/conclusion'))"))
  assert.ok(await evaluate("document.querySelector('#art-expo-bibliography').hidden"))
  for(const [width,height] of [[1440,900],[1024,768],[768,1024],[390,844],[320,740]]){
    await send('Emulation.setDeviceMetricsOverride',{width,height,deviceScaleFactor:1,mobile:width<769})
    await until(()=>evaluate('innerWidth==='+width),'viewport bibliografía')
    await evaluate("document.querySelector('.art-expo-bibliography-toggle').click()")
    await until(()=>evaluate("!document.querySelector('#art-expo-bibliography').hidden && document.querySelector('.art-expo-bibliography-toggle').getAttribute('aria-expanded')==='true'"),'abrir bibliografía')
    assert.equal(await evaluate("document.querySelectorAll('.art-expo-bibliography-entry').length"),8)
    assert.ok(await evaluate("!['Castillo Fadic','Brito de Almeida','Henry Burnett','Christian Miranda','Florian Homann'].some(name=>document.querySelector('#art-expo-bibliography').textContent.includes(name))"))
    assert.ok(await evaluate("document.querySelector('main.art-expo').dataset.chapter==='sintesis' && document.documentElement.scrollWidth<=innerWidth+3 && document.querySelector('#art-expo-bibliography').scrollWidth<=document.querySelector('#art-expo-bibliography').clientWidth+3"))
    await evaluate("document.querySelector('.art-expo-bibliography-toggle').click()")
    await until(()=>evaluate("document.querySelector('#art-expo-bibliography').hidden"),'cerrar bibliografía')
  }
  await send('Page.navigate',{url:url.replace('/introduccion','/conclusion')})
  await until(()=>chapterReady('sintesis'),'ruta antigua XI redirigida a X')
  // Verificar navegación SPA en ambos sentidos, sin recargar.
  await evaluate("location.hash='#/semestre/5/teoria-critica'")
  await until(()=>evaluate("Boolean(document.querySelector('.da-art-expo-entry a')) && Boolean(document.querySelector('.academic-bell'))"),'campana restaurada fuera de exposición')
  await evaluate("document.querySelector('.academic-bell').click()")
  await until(()=>evaluate("Boolean(document.querySelector('.academic-notifications-backdrop'))"),'panel académico abierto')
  await evaluate("location.hash='#/semestre/5/teoria-critica/exposicion/arte-contradiccion/introduccion'")
  await until(()=>chapterReady('introduccion'),'entrada sin campana ni panel')
  assert.ok(await evaluate("!document.querySelector('.academic-bell,.academic-notifications-backdrop')"))
  await evaluate("location.hash='#/tareas/teoria-critica/proyecto-final/arte-contradiccion'")
  await until(()=>evaluate("Boolean(document.querySelector('.tcclose-hero'))"),'protocolo sin bibliografía duplicada')
  assert.ok(await evaluate("![...document.querySelectorAll('.tcclose h2,.tcclose summary')].some(el=>/Biblioteca de trabajo|Historial y reserva|^Fuentes$/.test(el.textContent.trim())) && Boolean(document.querySelector('.tcclose-link'))"))
  console.log('OK fin de exposición en capítulo X, campana por ruta y bibliografía única')
  console.log('OK navegación, índice, estado y recuperación')
} finally {
  ws?.close(); browser?.kill('SIGTERM'); server?.kill('SIGTERM'); await sleep(180)
  try{rmSync(profile,{recursive:true,force:true,maxRetries:3,retryDelay:100})}catch{}
}
