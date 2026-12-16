import test from 'node:test'
import assert from 'node:assert/strict'
import {sections,courses,areas,searchCourses,related} from '../src/data/offer2027a.js'
test('NRC únicos y registros trazables',()=>{assert.equal(new Set(sections.map(s=>s.nrc)).size,sections.length);assert.ok(sections.length>130);for(const s of sections){assert.match(s.nrc,/^\d{4,6}$/);assert.match(s.time,/^\d{4}-\d{4}$/);assert.match(s.days,/^[.LMIJVS]{6}$/);assert.ok(s.name&&s.teacher&&s.page&&areas[s.area]);assert.ok(s.credits===null||[6,7,8].includes(s.credits))}})
test('grupos seleccionados y cambios departamentales',()=>{for(const [nrc,code,time,days] of [['55732','FI203','1900-2025','L.I...'],['55655','FI196','1100-1350','....V.'],['55141','FI130','1600-1825','....V.'],['55162','FI162','1830-2055','....V.']]){const s=sections.find(x=>x.nrc===nrc);assert.equal(s.code,code);assert.equal(s.time,time);assert.equal(s.days,days);assert.equal(s.credits,8)}assert.match(sections.find(s=>s.nrc==='55743').name,/FEMINISTA/);assert.equal(sections.find(s=>s.nrc==='55743').days,'.M.J..');assert.equal(sections.find(s=>s.nrc==='235311').credits,null)})
test('búsqueda por título, NRC, docente y día',()=>{assert.equal(searchCourses('55732').length,1);assert.equal(searchCourses('Dinora')[0].sections[0].nrc,'55743');assert.ok(searchCourses('estética').length>=4);assert.ok(searchCourses('', 'all','V').every(c=>c.sections.every(s=>s.days.includes('V'))));assert.equal(searchCourses('no-existe').length,0)})
test('conexiones distinguen clave compartida',()=>{const d=courses.find(c=>c.sections.some(s=>s.nrc==='55743'));assert.ok(related(d).some(r=>r.kind==='misma clave curricular'));for(const c of courses)for(const r of related(c)){assert.ok(courses.some(x=>x.id===r.id));assert.notEqual(r.id,c.id)}})

// Inventario de NRC cotejado directamente contra cada PDF oficial (sin grupos de la oferta anterior).
const officialNrcs = {
  "viernes": [
    "165864",
    "170417",
    "196226",
    "224979",
    "263448",
    "37349",
    "37354",
    "55110",
    "55141",
    "55158",
    "55162",
    "55171",
    "55176",
    "55577",
    "55655",
    "55656",
    "55657",
    "55726",
    "55734",
    "55735",
    "55741",
    "55742",
    "55745",
    "55824",
    "56097",
    "56178",
    "56222",
    "60363",
    "60418",
    "60592",
    "60636",
    "70991"
  ],
  "lunes-miércoles": [
    "132921",
    "141638",
    "153465",
    "153467",
    "170483",
    "170485",
    "183912",
    "235311",
    "263445",
    "55095",
    "55099",
    "55101",
    "55111",
    "55132",
    "55133",
    "55134",
    "55138",
    "55139",
    "55145",
    "55150",
    "55154",
    "55155",
    "55160",
    "55164",
    "55169",
    "55170",
    "55172",
    "55177",
    "55548",
    "55637",
    "55659",
    "55676",
    "55691",
    "55723",
    "55729",
    "55732",
    "55733",
    "55736",
    "55749",
    "55760",
    "55822",
    "55823",
    "55826",
    "55830",
    "55913",
    "55938",
    "55939",
    "56034",
    "56035",
    "56092",
    "56095",
    "56096",
    "56162",
    "56179",
    "56186",
    "56220",
    "56235",
    "56240",
    "60362",
    "60616",
    "60651",
    "60662",
    "60759",
    "7877",
    "7878",
    "89607",
    "97217"
  ],
  "martes-jueves": [
    "122426",
    "127602",
    "132924",
    "160617",
    "170423",
    "172772",
    "172796",
    "196224",
    "199388",
    "204537",
    "218494",
    "263345",
    "263390",
    "55096",
    "55097",
    "55103",
    "55104",
    "55107",
    "55109",
    "55140",
    "55142",
    "55146",
    "55151",
    "55152",
    "55156",
    "55159",
    "55161",
    "55167",
    "55547",
    "55550",
    "55551",
    "55552",
    "55556",
    "55558",
    "55636",
    "55639",
    "55654",
    "55670",
    "55671",
    "55673",
    "55674",
    "55704",
    "55719",
    "55722",
    "55731",
    "55737",
    "55740",
    "55743",
    "55747",
    "55748",
    "55799",
    "55820",
    "55821",
    "55825",
    "55908",
    "55919",
    "55941",
    "55965",
    "56094",
    "56113",
    "56174",
    "56176",
    "56183",
    "56184",
    "56185",
    "56187",
    "56188",
    "56189",
    "56221",
    "56223",
    "56239",
    "60348",
    "60366",
    "60402",
    "60407",
    "60414",
    "60594",
    "60632",
    "60714",
    "60724",
    "74175"
  ]
}
test('la oferta contiene exactamente los NRC de los tres PDF departamentales',()=>{for(const [source,nrcs] of Object.entries(officialNrcs)){assert.deepEqual(sections.filter(s=>s.source===source).map(s=>s.nrc).sort(),nrcs)}assert.equal(sections.length,Object.values(officialNrcs).flat().length)})

import {addSection,sanitizeSchedule,scheduleSummary,conflict,loadSchedule,saveSchedule,storageKey} from '../src/data/brujulaSchedule.js'
test('sin secuencias sugeridas; solo afinidades o clave curricular',()=>{for(const c of courses)for(const r of related(c))assert.ok(['afinidad temática','misma clave curricular'].includes(r.kind))})
test('horario de cuatro grupos y 32 créditos sin empalmes',()=>{const r=scheduleSummary(['55732','55655','55141','55162']);assert.equal(r.credits,32);assert.equal(r.groups.length,4);assert.deepEqual(r.pairs,[]);assert.equal(r.unknown,0)})
test('reemplaza otra sección de la misma clave y elimina datos inválidos',()=>{assert.deepEqual(addSection(['55654','55141'],'55655'),['55141','55655']);assert.deepEqual(sanitizeSchedule(['55742','55743','bogus',null]),['55742']);assert.equal(scheduleSummary(['235311']).unknown,1)})
test('conflictos: mismo día y solapamiento estricto',()=>{assert.equal(conflict({days:'....V.',time:'1100-1350'},{days:'....V.',time:'1300-1400'}),true);assert.equal(conflict({days:'....V.',time:'1100-1350'},{days:'....V.',time:'1350-1400'}),false);assert.equal(conflict({days:'....V.',time:'1100-1350'},{days:'L.I...',time:'1100-1350'}),false)})
test('persistencia local únicamente y recuperación segura',()=>{const values=new Map();const storage={getItem:k=>values.get(k),setItem:(k,v)=>values.set(k,v)};assert.equal(saveSchedule(storage,['55732','55655']),true);assert.deepEqual(loadSchedule(storage),['55732','55655']);values.set(storageKey,'broken');assert.deepEqual(loadSchedule(storage),[]);assert.equal(saveSchedule({setItem(){throw Error('blocked')}},[]),false)})

import {emptyFilters,filterCourses,activeFilters,summarizeOpinions,offeredGroups,groupForNrc,groupNrcs,communityNrcFilter,parseQuestionLink,questionLink,normalizeTeacher,compactQuestionId,expandQuestionId,shortQuestionLink,questionShareText} from '../src/data/brujulaFilters.js'
test('filtros combinables: pares de días, intervalos y turno',()=>{
 const run=(f,q='',ids=[],stats=null)=>filterCourses(q,{...emptyFilters,...f},ids,stats)
 assert.equal(run({day:'LI'}).reduce((n,c)=>n+c.sections.length,0),65)
 assert.equal(run({day:'MJ'}).reduce((n,c)=>n+c.sections.length,0),80)
 assert.equal(run({day:'V'}).reduce((n,c)=>n+c.sections.length,0),32)
 assert.ok(run({period:'night'}).every(c=>c.sections.every(s=>Number(s.time.slice(0,4))>=1900)))
 assert.ok(run({day:'V',start:'11:00',end:'14:00'}).some(c=>c.sections.some(s=>s.nrc==='55655')))
 assert.ok(run({day:'V',start:'11:00',end:'13:00'}).every(c=>c.sections.every(s=>s.nrc!=='55655')))
 assert.equal(run({day:'V'},'55732').length,0)
 assert.ok(run({},'mente 55732').some(c=>c.sections.some(s=>s.nrc==='55732')))
 assert.equal(run({day:'L'}).reduce((n,c)=>n+c.sections.length,0),66)
 assert.equal(run({day:'J'}).reduce((n,c)=>n+c.sections.length,0),81)
})
test('créditos, docente y filtros de horario personal permanecen locales',()=>{
 const run=(f,ids=[])=>filterCourses('',{...emptyFilters,...f},ids)
 const teacher=sections.find(s=>s.nrc==='55732').teacher
 assert.ok(run({teacher}).every(c=>c.sections.every(s=>normalizeTeacher(s.teacher)===normalizeTeacher(teacher))))
 assert.ok(run({credits:'unknown'}).every(c=>c.credits===null))
 assert.deepEqual(run({schedule:'selected'},['55732']).flatMap(c=>c.sections.map(s=>s.nrc)),['55732'])
 const compatible=run({schedule:'compatible'},['55732'])
 const chosen=sections.find(s=>s.nrc==='55732')
 assert.ok(compatible.every(c=>c.sections.every(s=>s.code===chosen.code||!conflict(s,chosen))))
 assert.equal(activeFilters({...emptyFilters,day:'V',credits:'8'}).length,2)
})
test('recuentos comunitarios reales y filtros sin falsos ceros',()=>{
 const c=offeredGroups[0], d=offeredGroups[1]
 const stats=summarizeOpinions([{nrc:c.id,recommendation:'yes'},{nrc:c.id,recommendation:'neutral'},{nrc:d.id,recommendation:'no'}])
 assert.equal(stats[c.id].total,2)
 assert.deepEqual(filterCourses('',{...emptyFilters,opinions:'recommended'},[],stats).map(x=>x.id),[c.id])
 assert.equal(filterCourses('',{...emptyFilters,opinions:'without'},[],stats).length,offeredGroups.length-2)
 assert.equal(filterCourses('',{...emptyFilters,opinions:'with'},[],null).length,offeredGroups.length)
 assert.equal(filterCourses('',{...emptyFilters,sort:'opinions'},[],stats)[0].id,c.id)
})

test('Liberalismo tiene dos tarjetas y opiniones independientes por NRC',()=>{
 const groups=filterCourses('liberalismo',emptyFilters)
 assert.deepEqual(groups.map(g=>g.id).sort(),['55176','55177'])
 assert.equal(groups.find(g=>g.id==='55176').sections[0].teacher,'LOPEZ PALOMINO, GUSTAVO')
 assert.equal(groups.find(g=>g.id==='55177').sections[0].teacher,'CARBAJAL RODRIGUEZ, ALDO')
 assert.deepEqual(filterCourses('liberalismo aldo',emptyFilters).map(g=>g.id),['55177'])
 const stats=summarizeOpinions([{nrc:'55176',recommendation:'yes'},{nrc:'55177',recommendation:'no'}])
 assert.deepEqual(filterCourses('liberalismo',{...emptyFilters,opinions:'recommended'},[],stats).map(g=>g.id),['55176'])
 assert.equal(stats['55176'].no,0)
 assert.equal(stats['55177'].yes,0)
 assert.equal(offeredGroups.length,175)
 assert.equal(new Set(offeredGroups.map(g=>g.id)).size,175)
 assert.equal(filterCourses('liberalismo',{...emptyFilters,schedule:'selected'},['55177']).length,1)
})

import {createQuestionsClient,qaPageSize} from '../src/lib/brujulaQuestions.js'
test('preguntas y respuestas: endpoint, NRC, hilo, paginación y permisos de payload',async()=>{
 const calls=[]
 const qa=createQuestionsClient('https://example.invalid','public-test',async(url,opts)=>{calls.push({url:new URL(url),opts});return {ok:true,json:async()=>opts.method==='POST'?[{id:'aaaaaaaa-bbbb-cccc-dddd-eeeeeeeeeeee',nrc:JSON.parse(opts.body).nrc,display_name:'Ana',body:'Pregunta de prueba',question_id:JSON.parse(opts.body).question_id,created_at:'2026-12-14T00:00:00Z'}]:Array.from({length:qaPageSize+1},(_,i)=>({id:String(i)}))}})
 const id='aaaaaaaa-bbbb-cccc-dddd-eeeeeeeeeeee'
 const result=await qa.questions('55176',0)
 assert.equal(result.rows.length,qaPageSize);assert.equal(result.more,true)
 assert.equal(calls[0].url.pathname,'/rest/v1/brujula_questions_2027a')
 assert.equal(calls[0].url.searchParams.get('nrc'),'eq.55176')
 await qa.answers('55177',id,2)
 assert.equal(calls[1].url.searchParams.get('question_id'),'eq.'+id)
 assert.equal(calls[1].url.searchParams.get('nrc'),'eq.55177')
 assert.equal(calls[1].url.searchParams.get('offset'),String(2*qaPageSize))
 const input={name:' Ana ',body:' Pregunta de prueba ',accepted:true,status:'approved'}
 const published=await qa.ask('55176',input)
 assert.equal(published.id,id)
 assert.equal(calls[2].opts.headers.Prefer,'return=representation')
 assert.equal(calls[2].url.searchParams.get('select'),'id,nrc,display_name,body,created_at')
 assert.deepEqual(JSON.parse(calls[2].opts.body),{nrc:'55176',display_name:'Ana',body:'Pregunta de prueba',accepted_rules:true})
 const answer=await qa.answer('55176',id,input)
 assert.equal(answer.question_id,id)
 assert.equal(JSON.parse(calls[3].opts.body).question_id,id)
 assert.equal(calls[3].opts.headers.Prefer,'return=representation')
 assert.equal(calls[3].url.searchParams.get('select'),'id,nrc,question_id,display_name,body,created_at')
 await assert.rejects(qa.ask('bad',input));await assert.rejects(qa.answer('55176','bad',input));await assert.rejects(qa.ask('55176',{...input,accepted:false}))
 assert.equal(calls.length,4)
})

test('mismo docente y materia comparte conversación; NRC conserva horario',()=>{
 assert.equal(offeredGroups.length,175)
 assert.equal(offeredGroups.flatMap(g=>g.sections).length,180)
 assert.equal(new Set(offeredGroups.flatMap(g=>g.sections.map(s=>s.nrc))).size,180)
 const pairs=[['55941','170417'],['37349','37354'],['55548','55550'],['55691','55704'],['55558','60366']]
 for(const [a,b] of pairs){
  assert.equal(groupForNrc(a),groupForNrc(b))
  assert.deepEqual(groupNrcs(a),[a,b])
  assert.equal(communityNrcFilter(b),'in.('+a+','+b+')')
  assert.equal(filterCourses(b,emptyFilters)[0].id,a)
  assert.deepEqual(filterCourses(b,emptyFilters)[0].sections.map(s=>s.nrc),[b])
  const stats=summarizeOpinions([{nrc:a,recommendation:'yes'},{nrc:b,recommendation:'no'}])
  assert.deepEqual(stats[a],{total:2,yes:1,no:1,neutral:0})
 }
 assert.notEqual(groupForNrc('55176'),groupForNrc('55177'))
 assert.equal(communityNrcFilter('55177'),'eq.55177')
 const c=filterCourses('expresion oral y escrita torres',emptyFilters)
 assert.equal(c.length,1)
 assert.equal(c[0].sections.length,2)
 assert.deepEqual(filterCourses('expresion oral y escrita torres',{...emptyFilters,day:'MJ'})[0].sections.map(s=>s.nrc),['55704'])
})
test('pregunta compartida: URL canónica y lectura exacta sin depender de página del feed',async()=>{
 const id='aaaaaaaa-bbbb-cccc-dddd-eeeeeeeeeeee'
 const link=questionLink('https://example.invalid/philosophia/brujula.html?old=1#old','55704',id)
 assert.equal(link,'https://example.invalid/philosophia/brujula.html?grupo=55691&pregunta='+id)
 assert.deepEqual(parseQuestionLink(new URL(link).search),{nrc:'55691',id})
 assert.deepEqual(parseQuestionLink('?grupo=55704&pregunta='+id),{nrc:'55691',id})
 assert.equal(parseQuestionLink('?grupo=999999&pregunta='+id),null)
 assert.equal(parseQuestionLink('?grupo=55691&pregunta=wrong'),null)
 const calls=[]
 const qa=createQuestionsClient('https://example.invalid','public-test',async(url,opts)=>{calls.push({url:new URL(url),opts});return {ok:true,json:async()=>[{id,nrc:'55704'}]}})
 assert.equal((await qa.question('55691',id)).nrc,'55704')
 assert.equal(calls[0].url.searchParams.get('nrc'),'in.(55691,55704)')
 assert.equal(calls[0].url.searchParams.get('id'),'eq.'+id)
 await qa.questions('55704',0)
 assert.equal(calls[1].url.searchParams.get('nrc'),'in.(55691,55704)')
 await qa.ask('55704',{name:'Ana',body:'Pregunta de prueba',accepted:true})
 assert.equal(JSON.parse(calls[2].opts.body).nrc,'55691')
 await qa.answer('55704',id,{name:'Ana',body:'Respuesta de prueba',accepted:true})
 assert.equal(JSON.parse(calls[3].opts.body).nrc,'55704')
})

test('enlace corto reversible, compatible y mensaje listo para WhatsApp',()=>{
 const id='b09c2ef2-ca53-40d3-b4b6-72a3174afe08'
 const compact=compactQuestionId(id)
 assert.equal(compact.length,22)
 assert.equal(expandQuestionId(compact),id)
 assert.equal(expandQuestionId(compact.slice(0,-1)+'_'),null)
 assert.equal(expandQuestionId('invalid'),null)
 const link=shortQuestionLink('https://example.invalid/philosophia/p.html','55655',id)
 assert.equal(new URL(link).searchParams.get('q'),'55655.'+compact)
 assert.deepEqual(parseQuestionLink(new URL(link).search),{nrc:'55655',id})
 assert.deepEqual(parseQuestionLink('?grupo=55655&pregunta='+id),{nrc:'55655',id})
 assert.equal(parseQuestionLink('?q=55655.invalid'),null)
 assert.equal(parseQuestionLink('?q=999999.'+compact),null)
 const text=questionShareText('Estética I','Docente','Recomiendan esta clase?')
 assert.ok(text.includes('Recomiendan esta clase?')&&text.includes('Estética I')&&text.includes('Docente'))
 assert.ok(questionShareText('Estética I','Docente','a'.repeat(500)).includes('…'))
})

test('pregunta sin representación válida no se anuncia como publicada ni se inventa un enlace',async()=>{
 const qa=createQuestionsClient('https://example.invalid','public-test',async()=>({ok:true,json:async()=>[]}))
 assert.equal(await qa.ask('55655',{name:'Ana',body:'Pregunta de prueba',accepted:true}),null)
})

import {createCommentPublisher} from '../src/lib/brujulaComments.js'
import {confirmedPost,mergePublished,addOpinionCount} from '../src/lib/brujulaPublished.js'
test('opinión confirmada se devuelve, integra sin duplicar e incrementa el recuento',async()=>{
 const row={id:'aaaaaaaa-bbbb-cccc-dddd-eeeeeeeeeeee',nrc:'55691',display_name:'Ana',body:'Opinión de prueba',recommendation:'yes',created_at:'2026-12-14T00:00:00Z'}
 const calls=[]
 const publish=createCommentPublisher('https://example.invalid','test',async(url,opts)=>{calls.push({url:new URL(url),opts});return {ok:true,json:async()=>[row]}})
 assert.deepEqual(await publish('55704',{name:'Ana',body:'Opinión de prueba',recommendation:'yes',accepted:true}),row)
 assert.equal(calls[0].opts.headers.Prefer,'return=representation')
 assert.equal(JSON.parse(calls[0].opts.body).nrc,'55691')
 assert.equal(calls[0].url.searchParams.get('select'),'id,nrc,display_name,body,recommendation,created_at')
 assert.deepEqual(mergePublished([row],[row]),[row])
 const second={...row,id:'bbbbbbbb-bbbb-cccc-dddd-eeeeeeeeeeee',created_at:'2026-12-14T00:01:00Z'}
 assert.deepEqual(mergePublished([row],[second]),[second,row])
 assert.deepEqual(mergePublished([row],[second],true),[row,second])
 assert.deepEqual(addOpinionCount({},'55691','yes')['55691'],{total:1,yes:1,no:0,neutral:0})
 assert.equal(addOpinionCount(null,'55691','yes'),null)
 assert.equal(confirmedPost([row],{nrc:'55177'}),null)
 assert.equal(confirmedPost([{...row,id:'fake'}],{nrc:'55691'}),null)
 await assert.rejects(publish('invalid',{name:'Ana',body:'Opinión de prueba',recommendation:'yes',accepted:true}))
})

import {createActivityClient} from '../src/lib/brujulaComments.js'
import {activitySnapshot,advanceActivity,activityLabel} from '../src/lib/brujulaPublished.js'
test('actividad pública: consulta limitada, sin cuerpos ni nombres, resuelve horarios y preguntas',async()=>{
 const id='aaaaaaaa-bbbb-cccc-dddd-eeeeeeeeeeee',later='bbbbbbbb-bbbb-cccc-dddd-eeeeeeeeeeee'
 const calls=[]
 const client=createActivityClient('https://example.invalid','test',async(url,opts)=>{
  const u=new URL(url);calls.push({u,opts})
  const row={id,nrc:'55704',created_at:'2026-12-14T00:00:00Z',display_name:'No mostrar',body:'No mostrar'}
  return {ok:true,json:async()=>u.pathname.includes('answers')?[{...row,id:later,question_id:id,created_at:'2026-12-14T00:01:00Z'}]:u.pathname.includes('comments')?[{...row,recommendation:'yes'}]:[row]}
 })
 const events=await client()
 assert.equal(calls.length,3)
 for(const {u,opts} of calls){assert.equal(u.searchParams.get('limit'),'24');assert.equal(opts.cache,'no-store');assert.ok(!u.searchParams.get('select').includes('body'));assert.ok(!u.searchParams.get('select').includes('display_name'))}
 assert.equal(events[0].kind,'answer');assert.equal(events[0].questionId,id);assert.equal(events[0].nrc,'55691')
 assert.equal(events.length,3);assert.equal(new Set(events.map(e=>e.key)).size,3)
 assert.ok(events.every(e=>!('body' in e)&&!('display_name' in e)))
 assert.equal(activityLabel(events.find(e=>e.kind==='opinion')),'Nueva recomendación')
 assert.equal(activitySnapshot({question:[{id,nrc:'999999',created_at:'2026-12-14T00:00:00Z'}]},groupForNrc).length,0)
})
test('actividad: histórico inicial silencioso, novedades una sola vez y sin revivir publicaciones antiguas',()=>{
 const old={key:'question:a',created_at:'2026-12-14T00:00:00Z'},next={key:'opinion:b',created_at:'2026-12-14T00:01:00Z'},same={key:'answer:c',created_at:next.created_at}
 const initial=advanceActivity(null,[old]);assert.deepEqual(initial.fresh,[])
 const update=advanceActivity(initial.cursor,[next,old]);assert.deepEqual(update.fresh,[next])
 const repeated=advanceActivity(update.cursor,[next,old]);assert.deepEqual(repeated.fresh,[])
 const tie=advanceActivity(repeated.cursor,[same,next,old]);assert.deepEqual(tie.fresh,[same])
 const removed=advanceActivity(tie.cursor,[old]);assert.deepEqual(removed.fresh,[]);assert.equal(removed.cursor.watermark,tie.cursor.watermark)
 const returned=advanceActivity(removed.cursor,[same,next,old]);assert.deepEqual(returned.fresh,[])
})

import {scheduleColor,schedulePalette,scheduleWeek} from '../src/data/brujulaSchedule.js'
test('calendario recurrente: orden cronológico, colores estables y sábado solo si corresponde',()=>{
 const groups=[{nrc:'2',code:'FI203',days:'L.I...',time:'1900-2025'},{nrc:'1',code:'FI196',days:'L...V.',time:'1100-1350'}]
 const week=scheduleWeek(groups)
 assert.deepEqual(week.map(d=>d.day),['L','M','I','J','V'])
 assert.deepEqual(week[0].groups.map(s=>s.nrc),['1','2'])
 assert.deepEqual(week[1].groups,[])
 assert.equal(week[2].groups[0].nrc,'2')
 assert.deepEqual(scheduleColor('FI203'),scheduleColor('FI203'))
 assert.ok(schedulePalette.includes(scheduleColor('FI203')))
 assert.equal(scheduleWeek([...groups,{nrc:'3',code:'FI1',days:'.....S',time:'0800-0900'}]).at(-1).day,'S')
 assert.equal(scheduleWeek([]).length,5)
})

import {createQuestionStatsClient} from '../src/lib/brujulaQuestions.js'
import {addQuestionToStats,questionCount} from '../src/lib/brujulaPublished.js'
test('preguntas: recuento público por comunidad, sin respuestas ni cuerpos y cero solo con lectura confirmada',async()=>{
 const id='aaaaaaaa-bbbb-cccc-dddd-eeeeeeeeeeee',second='bbbbbbbb-bbbb-cccc-dddd-eeeeeeeeeeee'
 const calls=[]
 const client=createQuestionStatsClient('https://example.invalid','test',async(url,opts)=>{
  calls.push({url:new URL(url),opts})
  return {ok:true,json:async()=>[{id,nrc:'55704'},{id,nrc:'55691'},{id:second,nrc:'55691'},{id:second,nrc:'999999'}]}
 })
 const stats=await client()
 assert.equal(calls.length,1)
 assert.ok(calls[0].url.pathname.endsWith('/brujula_questions_2027a'))
 assert.equal(calls[0].url.searchParams.get('select'),'id,nrc')
 assert.equal(calls[0].url.searchParams.get('limit'),'500')
 assert.equal(calls[0].opts.cache,'no-store')
 assert.equal(questionCount(stats,'55691'),2)
 assert.equal(questionCount(stats,'235311'),0)
 assert.equal(questionCount(null,'235311'),null)
 assert.equal(addQuestionToStats(stats,{id,nrc:'55704'},groupForNrc),stats)
 assert.equal(questionCount(addQuestionToStats(stats,{id:'cccccccc-bbbb-cccc-dddd-eeeeeeeeeeee',nrc:'235311'},groupForNrc),'235311'),1)
 const unavailable=createQuestionStatsClient('https://example.invalid','test',async()=>({ok:false}))
 await assert.rejects(unavailable(),/recuentos/)
})
test('recuento de preguntas pagina por lotes y rechaza resultados incompletos',async()=>{
 const id='aaaaaaaa-bbbb-cccc-dddd-eeeeeeeeeeee'
 const pages=[]
 const client=createQuestionStatsClient('https://example.invalid','test',async url=>{
  const offset=new URL(url).searchParams.get('offset');pages.push(offset)
  return {ok:true,json:async()=>offset==='0'?Array.from({length:500},()=>({id,nrc:'55691'})):[]}
 })
 assert.equal(questionCount(await client(),'55691'),1)
 assert.deepEqual(pages,['0','500'])
 const tooMany=createQuestionStatsClient('https://example.invalid','test',async()=>({ok:true,json:async()=>Array.from({length:500},()=>({id,nrc:'55691'}))}))
 await assert.rejects(tooMany(),/demasiado amplio/)
})

import {activityFilters,activityCategory,filterActivity,activityCounts} from '../src/lib/brujulaPublished.js'
test('actividad: filtros distinguen preguntas, respuestas, recomendaciones positivas/negativas y opiniones neutras',()=>{
 const events=[
  {key:'q',kind:'question'},
  {key:'no',kind:'opinion',recommendation:'no'},
  {key:'a',kind:'answer'},
  {key:'yes',kind:'opinion',recommendation:'yes'},
  {key:'neutral',kind:'opinion',recommendation:'neutral'}
 ]
 assert.deepEqual(activityFilters.map(f=>f.id),['all','question','recommendation','answer','opinion'])
 assert.equal(filterActivity(events,'all'),events)
 assert.deepEqual(filterActivity(events,'question').map(e=>e.key),['q'])
 assert.deepEqual(filterActivity(events,'recommendation').map(e=>e.key),['no','yes'])
 assert.deepEqual(filterActivity(events,'answer').map(e=>e.key),['a'])
 assert.deepEqual(filterActivity(events,'opinion').map(e=>e.key),['neutral'])
 assert.equal(activityCategory(events[1]),'recommendation')
 assert.deepEqual(activityCounts(events),{all:5,question:1,recommendation:2,answer:1,opinion:1})
 assert.deepEqual(activityCounts([]),{all:0,question:0,recommendation:0,answer:0,opinion:0})
})

import {createReadingsClient,readingDisclaimer} from '../src/lib/brujulaReadings.js'
test('lecturas compartidas por materia, sin mezclar títulos con misma clave y confirmación real',async()=>{
 const calls=[]
 const row={id:'aaaaaaaa-bbbb-cccc-dddd-eeeeeeeeeeee',course_id:'FI179:el liberalismo',display_name:'Alumno',title:'Obra de prueba',author:'Autor de prueba',body:'Motivo de prueba válido',created_at:'2026-12-15T00:00:00Z'}
 const api=createReadingsClient('https://example.invalid','public-test',async(url,opts)=>{calls.push({url:new URL(url),opts});return {ok:true,json:async()=>[row]}})
 const first=groupForNrc('55176'),second=groupForNrc('55177')
 assert.equal(first.courseId,second.courseId)
 assert.notEqual(groupForNrc('55742').courseId,groupForNrc('55743').courseId)
 assert.equal((await api.read(first.courseId)).rows.length,1)
 assert.equal(calls[0].url.searchParams.get('course_id'),'eq.'+second.courseId)
 assert.equal(calls[0].url.searchParams.get('limit'),'21')
 assert.deepEqual(await api.publish(second.courseId,{name:' Alumno ',title:row.title,author:row.author,body:row.body,accepted:true}),row)
 assert.equal(calls[1].opts.headers.Prefer,'return=representation')
 assert.equal(JSON.parse(calls[1].opts.body).course_id,first.courseId)
 assert.equal(JSON.parse(calls[1].opts.body).display_name,'Alumno')
 await assert.rejects(api.publish(first.courseId,{name:'Alumno',title:'',author:'A',body:row.body,accepted:true}))
 await assert.rejects(api.publish(first.courseId,{name:'Alumno',title:'Obra',author:'A',body:row.body,accepted:false}))
 await assert.rejects(api.read('inventada'))
 assert.match(readingDisclaimer,/no reemplazan las lecturas que los profesores/)
})

import {addReadingToStats,readingCount} from '../src/lib/brujulaReadings.js'
test('lecturas: recuento por materia compartida entre docentes, cero confirmado y UUID único',async()=>{
 const first='aaaaaaaa-bbbb-cccc-dddd-eeeeeeeeeeee',second='bbbbbbbb-bbbb-cccc-dddd-eeeeeeeeeeee',third='cccccccc-bbbb-cccc-dddd-eeeeeeeeeeee'
 const courseId=groupForNrc('55176').courseId,other=groupForNrc('55655').courseId
 const calls=[]
 const api=createReadingsClient('https://example.invalid','public-test',async(url,opts)=>{
  calls.push({url:new URL(url),opts})
  return {ok:true,json:async()=>[{id:first,course_id:courseId},{id:first,course_id:courseId},{id:second,course_id:courseId},{id:third,course_id:'inventada'}]}
 })
 const stats=await api.stats()
 assert.equal(calls.length,1)
 assert.ok(calls[0].url.pathname.endsWith('/brujula_readings_2027a'))
 assert.equal(calls[0].url.searchParams.get('select'),'id,course_id')
 assert.equal(calls[0].url.searchParams.get('limit'),'500')
 assert.equal(calls[0].opts.cache,'no-store')
 assert.equal(readingCount(stats,courseId),2)
 assert.equal(readingCount(stats,groupForNrc('55177').courseId),2)
 assert.equal(readingCount(stats,other),0)
 assert.equal(readingCount(null,other),null)
 assert.equal(addReadingToStats(stats,{id:first,course_id:courseId}),stats)
 assert.equal(readingCount(addReadingToStats(stats,{id:third,course_id:courseId}),courseId),3)
 assert.equal(addReadingToStats(null,{id:third,course_id:courseId}),null)
 const unavailable=createReadingsClient('https://example.invalid','test',async()=>({ok:false}))
 await assert.rejects(unavailable.stats(),/recuentos/)
})
test('recuento de lecturas pagina y falla cerrado si la consulta queda incompleta',async()=>{
 const id='aaaaaaaa-bbbb-cccc-dddd-eeeeeeeeeeee',courseId=groupForNrc('55176').courseId,pages=[]
 const batch=Array.from({length:500},()=>({id,course_id:courseId}))
 const api=createReadingsClient('https://example.invalid','test',async url=>{
  const offset=new URL(url).searchParams.get('offset');pages.push(offset)
  return {ok:true,json:async()=>offset==='0'?batch:[]}
 })
 assert.equal(readingCount(await api.stats(),courseId),1)
 assert.deepEqual(pages,['0','500'])
 const incomplete=createReadingsClient('https://example.invalid','test',async()=>({ok:true,json:async()=>batch}))
 await assert.rejects(incomplete.stats(),/demasiado amplio/)
})

import {opinionQuestions,composeOpinionBody,opinionBodyLimit,toggleOpinionMethod} from '../src/lib/brujulaComments.js'
test('opiniones guiadas: ocho preguntas opcionales, sin respuestas automáticas ni alteración de opiniones anteriores',()=>{
 assert.equal(opinionQuestions.length,8)
 assert.equal(new Set(opinionQuestions.map(q=>q.id)).size,8)
 assert.equal(composeOpinionBody(' Mi experiencia. '),'Mi experiencia.')
 assert.equal(composeOpinionBody('Mi experiencia.',{retake:'',readings:'   '}),'Mi experiencia.')
 const result=composeOpinionBody('Explicaciones claras.',{retake:'yes',readings:'Kant, Prolegómenos',method:['lecture'],debates:'sometimes',respect:'yes',attendance:'notified',syllabus:'partial',assessment:'yes'})
 for(const q of opinionQuestions)assert.ok(result.includes(q.label+':'))
 assert.match(result,/Cátedra o exposición/)
 assert.match(result,/avisa con anticipación/)
 assert.ok(result.length<=opinionBodyLimit)
 assert.throws(()=>composeOpinionBody('Motivo válido',{retake:'inventado'}),/Respuesta no válida/)
 assert.throws(()=>composeOpinionBody('Motivo válido',{unknown:'yes'}),/Pregunta no válida/)
 assert.throws(()=>composeOpinionBody('Motivo válido',{readings:'x'.repeat(241)}),/extensa/)
})
test('opinión guiada exige elección explícita y motivo propio; opcionales no sustituyen el motivo ni exceden el límite',async()=>{
 const calls=[]
 const publish=createCommentPublisher('https://example.invalid','test',async(url,opts)=>{
  const payload=JSON.parse(opts.body);calls.push(payload)
  return {ok:true,json:async()=>[{...payload,id:'aaaaaaaa-bbbb-cccc-dddd-eeeeeeeeeeee',created_at:'2026-12-15T00:00:00Z'}]}
 })
 const base={name:'Ana',body:'Me ayudó a comprender el tema.',accepted:true,recommendation:'neutral'}
 const row=await publish('55655',{...base,answers:{retake:'maybe',method:['guided','workshop']}})
 assert.equal(row.recommendation,'neutral')
 assert.equal(row.body,composeOpinionBody(base.body,{retake:'maybe',method:['guided','workshop']}))
 assert.equal(calls[0].accepted_rules,true)
 assert.ok(!Object.hasOwn(calls[0],'answers'))
 await publish('55655',{...base,recommendation:'no'})
 assert.equal(calls[1].body,base.body)
 await assert.rejects(publish('55655',{...base,recommendation:''}))
 await assert.rejects(publish('55655',{...base,body:'corto',answers:{readings:'Una lectura bastante extensa'}}))
 await assert.rejects(publish('55655',{...base,body:'x'.repeat(1000),answers:{retake:'yes'}}))
 assert.equal(calls.length,2)
})

test('dinámica de clase: varias modalidades, orden estable, sin duplicados y no puedo valorarlo exclusivo',()=>{
 const method=opinionQuestions.find(q=>q.id==='method')
 assert.equal(method.multiple,true)
 assert.equal(composeOpinionBody('Motivo válido',{method:[]}), 'Motivo válido')
 const selections=['workshop','lecture','guided','lecture']
 assert.match(composeOpinionBody('Motivo válido',{method:selections}),/Dinámica de clase: Explicaciones didácticas y actividades guiadas; Cátedra o exposición; Taller o práctica$/)
 assert.deepEqual(toggleOpinionMethod(['guided'],'lecture',true),['guided','lecture'])
 assert.deepEqual(toggleOpinionMethod(['guided','lecture'],'guided',false),['lecture'])
 assert.deepEqual(toggleOpinionMethod(['lecture'],'unknown',true),['unknown'])
 assert.deepEqual(toggleOpinionMethod(['unknown'],'workshop',true),['workshop'])
 assert.throws(()=>composeOpinionBody('Motivo válido',{method:['unknown','lecture']}),/Respuesta no válida/)
 assert.throws(()=>composeOpinionBody('Motivo válido',{method:['inventado']}),/Respuesta no válida/)
})

import {searchPreparation,resolvePreparation,movePreparation,parseOpinionPreparation,preparationLimit} from '../src/lib/brujulaComments.js'
test('ruta de preparación: busca por título, código, NRC y docente con acentos y números romanos',()=>{
 const target='55655'
 const results=searchPreparation('Filosofía de',target)
 assert.ok(results.length>0&&results.length<=8)
 assert.ok(results.every(s=>s.name&&s.teacher&&s.days&&s.time))
 assert.ok(searchPreparation('lógica 2',target).some(s=>s.nrc==='60407'||s.nrc==='55107'))
 assert.ok(searchPreparation('55732',target).some(s=>s.nrc==='55732'))
 assert.ok(searchPreparation('Grajeda',target).every(s=>s.teacher.includes('GRAJEDA')))
 assert.equal(searchPreparation('estética i','55655').some(s=>s.nrc==='55655'),false)
 assert.equal(searchPreparation('lógica 1',target,['55101']).some(s=>s.code==='FI107'),false)
 assert.deepEqual(searchPreparation('f',target),[])
})
test('ruta de preparación: orden, reordenamiento, integridad y compatibilidad textual',()=>{
 const target='56035',ids=['55101','60407']
 const route=resolvePreparation(ids,target)
 assert.deepEqual(route.map(s=>s.nrc),ids)
 assert.deepEqual(movePreparation(ids,1,-1),['60407','55101'])
 assert.deepEqual(movePreparation(ids,0,-1),ids)
 assert.throws(()=>resolvePreparation(['55101','60402'],target),/repetida/)
 assert.throws(()=>resolvePreparation(['56034'],target),/repetida/)
 assert.throws(()=>resolvePreparation(['999999'],target),/inválida/)
 assert.throws(()=>resolvePreparation(Array(preparationLimit+1).fill('55101'),target),/inválida/)
 const reason='Una opinión anterior.'
 assert.equal(composeOpinionBody(reason),reason)
 const body=composeOpinionBody(reason,{retake:'yes'},ids,target)
 const parsed=parseOpinionPreparation(body,target)
 assert.equal(parsed.text,composeOpinionBody(reason,{retake:'yes'}))
 assert.deepEqual(parsed.route.map(s=>s.nrc),ids)
 const tampered=body.replace('NRC 55101','NRC 999999')
 assert.deepEqual(parseOpinionPreparation(tampered,target),{text:tampered,route:[]})
 assert.deepEqual(parseOpinionPreparation(reason,target),{text:reason,route:[]})
})
test('publicación de ruta preserva cuerpo legible y no escribe columnas nuevas',async()=>{
 let payload
 const publish=createCommentPublisher('https://example.invalid','test',async(url,opts)=>{
  payload=JSON.parse(opts.body)
  return {ok:true,json:async()=>[{...payload,id:'aaaaaaaa-bbbb-cccc-dddd-eeeeeeeeeeee',created_at:'2026-12-15T00:00:00Z'}]}
 })
 const base={name:'Ana',body:'Recomiendo conocer lógica antes.',recommendation:'yes',accepted:true,preparation:['55101','60407']}
 const row=await publish('56035',base)
 assert.deepEqual(parseOpinionPreparation(row.body,'56035').route.map(s=>s.nrc),base.preparation)
 assert.equal(Object.hasOwn(payload,'preparation'),false)
 await assert.rejects(publish('56035',{...base,preparation:['56034']}))
 await assert.rejects(publish('56035',{...base,body:'x'.repeat(1000)}))
})

import {communityBubbles} from '../src/lib/brujulaPublished.js'
test('burbujas del mapa: solo recuentos positivos confirmados y destino correcto',()=>{
 assert.deepEqual(communityBubbles(null,undefined,0),[])
 assert.deepEqual(communityBubbles(-1,NaN,'3'),[])
 assert.deepEqual(communityBubbles(4,2,1).map(({tab,count})=>[tab,count]),[['comments',4],['questions',2],['readings',1]])
 assert.deepEqual(communityBubbles(undefined,3,0).map(b=>b.tab),['questions'])
 const first=groupForNrc('55176'),second=groupForNrc('55177')
 const opinions=summarizeOpinions([{nrc:first.id,recommendation:'yes'}])
 const questions=addQuestionToStats({}, {id:'aaaaaaaa-bbbb-cccc-dddd-eeeeeeeeeeee',nrc:first.id},groupForNrc)
 const readings=addReadingToStats({}, {id:'bbbbbbbb-bbbb-cccc-dddd-eeeeeeeeeeee',course_id:first.courseId})
 const bubbles=group=>communityBubbles(opinions[group.id]?.total,questionCount(questions,group.id),readingCount(readings,group.courseId)).map(b=>b.tab)
 assert.deepEqual(bubbles(first),['comments','questions','readings'])
 assert.deepEqual(bubbles(second),['readings'])
})

import {createOpinionLikesClient,opinionBrowserToken,opinionLikeStorageKey} from '../src/lib/brujulaComments.js'
const likeId='aaaaaaaa-bbbb-4ccc-8ddd-eeeeeeeeeeee',likeId2='bbbbbbbb-bbbb-4ccc-8ddd-eeeeeeeeeeee',browserId='cccccccc-cccc-4ccc-8ddd-eeeeeeeeeeee'
test('Me gusta: token aleatorio persistente, aislado de la identidad pública, sin fallback débil',()=>{
 const data=new Map(),storage={getItem:key=>data.get(key)??null,setItem:(key,value)=>data.set(key,value)}
 assert.equal(opinionBrowserToken(storage,()=>browserId),browserId)
 assert.equal(data.get(opinionLikeStorageKey),browserId)
 assert.equal(opinionBrowserToken(storage,()=>{throw Error('no debe regenerar')}),browserId)
 assert.equal(opinionBrowserToken({getItem(){throw Error('bloqueado')}}),null)
 assert.equal(opinionBrowserToken({getItem:()=>null,setItem:()=>{}},()=>browserId),null)
 assert.equal(opinionBrowserToken({getItem:()=>null,setItem:()=>{}},()=> 'invalid'),null)
})
test('Me gusta: consulta única, ceros confirmados, ausentes desconocidos, sin identificar otros votantes',async()=>{
 const requests=[],signal=new AbortController().signal
 const client=createOpinionLikesClient('https://example.invalid','public',async(url,opts)=>{
  requests.push({url,opts})
  return {ok:true,json:async()=>[{comment_id:likeId,like_count:0,liked:false}]}
 })
 assert.deepEqual(await client.read([likeId,likeId2,likeId],browserId,signal),{[likeId]:{count:0,liked:false}})
 assert.equal(requests.length,1)
 assert.ok(requests[0].url.endsWith('/rpc/brujula_opinion_like_stats_2027a'))
 assert.deepEqual(JSON.parse(requests[0].opts.body),{p_comment_ids:[likeId,likeId2],p_browser:browserId})
 assert.equal(requests[0].opts.signal,signal)
 assert.deepEqual(await client.read([],null),{})
 assert.equal(requests.length,1)
 await client.read([likeId],null)
 assert.equal(JSON.parse(requests[1].opts.body).p_browser,null)
})
test('Me gusta: confirmar estado absoluto (idempotente), quitar y conservar recuento del servidor',async()=>{
 const payloads=[]
 const client=createOpinionLikesClient('https://example.invalid','public',async(url,opts)=>{
  assert.ok(url.endsWith('/rpc/brujula_set_opinion_like_2027a'))
  const p=JSON.parse(opts.body);payloads.push(p)
  return {ok:true,json:async()=>[{comment_id:p.p_comment_id,like_count:p.p_liked?7:6,liked:p.p_liked}]}
 })
 assert.deepEqual(await client.set(likeId,browserId,true),{count:7,liked:true})
 assert.deepEqual(await client.set(likeId,browserId,true),{count:7,liked:true})
 assert.deepEqual(await client.set(likeId,browserId,false),{count:6,liked:false})
 assert.deepEqual(payloads,[true,true,false].map(p_liked=>({p_comment_id:likeId,p_browser:browserId,p_liked})))
})
test('Me gusta: entradas, respuestas falsas y fallos no producen confirmación',async()=>{
 let calls=0,rows=[]
 const client=createOpinionLikesClient('https://example.invalid','public',async()=>{
  calls++;return {ok:true,json:async()=>rows}
 })
 await assert.rejects(client.read(Array(101).fill(likeId),browserId))
 await assert.rejects(client.read(['not-a-uuid'],browserId))
 await assert.rejects(client.set(likeId,null,true))
 await assert.rejects(client.set(likeId,browserId,'true'))
 assert.equal(calls,0)
 for(const value of [{comment_id:likeId2,like_count:0,liked:false},{comment_id:likeId,like_count:-1,liked:false},{comment_id:likeId,like_count:0,liked:true},{comment_id:likeId,like_count:'9',liked:false}]){
  rows=[value];await assert.rejects(client.read([likeId],browserId))
 }
 rows=[{comment_id:likeId,like_count:2,liked:false},{comment_id:likeId,like_count:2,liked:false}]
 await assert.rejects(client.read([likeId],browserId))
 rows=[];await assert.rejects(client.set(likeId,browserId,true))
 rows=[{comment_id:likeId,like_count:2,liked:false}];await assert.rejects(client.set(likeId,browserId,true))
 const offline=createOpinionLikesClient('https://example.invalid','public',async()=>({ok:false}))
 await assert.rejects(offline.read([likeId],browserId))
 await assert.rejects(offline.set(likeId,browserId,true))
})
