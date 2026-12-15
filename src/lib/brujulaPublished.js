// Only render rows actually confirmed by the server. Never synthesize IDs.
export function confirmedPost(rows,expected){
 const row=Array.isArray(rows)&&rows.length===1?rows[0]:null
 if(!row||typeof row.id!=='string'||!/^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i.test(row.id)||typeof row.display_name!=='string'||typeof row.body!=='string'||!Number.isFinite(Date.parse(row.created_at)))return null
 return Object.entries(expected).every(([key,value])=>row[key]===value)?row:null
}
export function mergePublished(rows,added,ascending=false){
 const byId=new Map(rows.map(row=>[row.id,row]))
 for(const row of added)if(row)byId.set(row.id,row)
 return [...byId.values()].sort((a,b)=>{
  const order=Date.parse(a.created_at)-Date.parse(b.created_at)||a.id.localeCompare(b.id)
  return ascending?order:-order
 })
}
export function addOpinionCount(stats,groupId,recommendation){
 if(!stats||!['yes','no','neutral'].includes(recommendation))return stats
 const previous=stats[groupId]||{total:0,yes:0,no:0,neutral:0}
 return {...stats,[groupId]:{...previous,total:previous.total+1,[recommendation]:previous[recommendation]+1}}
}

export const activityLimit=24
export function activitySnapshot(batches,resolveGroup){
 const events=[]
 const seen=new Set()
 for(const [kind,rows] of Object.entries(batches)){
  if(!['opinion','question','answer'].includes(kind)||!Array.isArray(rows))continue
  for(const row of rows){
   const group=resolveGroup(row.nrc)
   const uuid=id=>typeof id==='string'&&/^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i.test(id)
   if(!group||!uuid(row.id)||!Number.isFinite(Date.parse(row.created_at))||kind==='answer'&&!uuid(row.question_id)||kind==='opinion'&&!['yes','no','neutral'].includes(row.recommendation))continue
   const key=kind+':'+row.id
   if(seen.has(key))continue
   seen.add(key)
   events.push({key,kind,id:row.id,nrc:group.id,course:group.name,teacher:group.sections[0].teacher,created_at:row.created_at,questionId:kind==='question'?row.id:kind==='answer'?row.question_id:null,recommendation:kind==='opinion'?row.recommendation:null})
  }
 }
 return events.sort((a,b)=>Date.parse(b.created_at)-Date.parse(a.created_at)||b.key.localeCompare(a.key)).slice(0,activityLimit)
}
// Initial load is history, not a notification burst; an older row revealed by
// moderation must not become "new". The watermark never moves backwards.
export function advanceActivity(previous,events){
 const watermark=Math.max(previous?.watermark??-Infinity,...events.map(e=>Date.parse(e.created_at)))
 const atWatermark=events.filter(e=>Date.parse(e.created_at)===watermark).map(e=>e.key)
 const keys=previous?.watermark===watermark?[...new Set([...previous.keys,...atWatermark])]:atWatermark
 const fresh=previous?events.filter(e=>Date.parse(e.created_at)>previous.watermark||Date.parse(e.created_at)===previous.watermark&&!previous.keys.includes(e.key)):[]
 return {cursor:{watermark,keys},fresh}
}
export function activityLabel(event){
 return event.kind==='question'?'Nueva pregunta':event.kind==='answer'?'Nueva respuesta':event.recommendation==='yes'?'Nueva recomendación':event.recommendation==='no'?'Nueva opinión · No recomienda':'Nueva opinión'
}

/* Keep confirmed question IDs, not just counters, so a POST and a concurrent
   refresh cannot count the same question twice. */
export function addQuestionToStats(stats,row,resolveGroup){
 if(!stats||!row||typeof row.id!=='string'||!/^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i.test(row.id))return stats
 const group=resolveGroup(row.nrc)
 if(!group)return stats
 const previous=stats[group.id]||[]
 if(previous.includes(row.id))return stats
 return {...stats,[group.id]:[...previous,row.id]}
}
export function questionCount(stats,groupId){
 return stats===null||stats===undefined?null:(stats[groupId]?.length||0)
}

/* A recommendation has an explicit yes/no; a neutral opinion is distinct.
   The filters describe the existing recent snapshot, not lifetime totals. */
export const activityFilters=[
 {id:'all',label:'Todo'},
 {id:'question',label:'Preguntas'},
 {id:'recommendation',label:'Recomendaciones'},
 {id:'answer',label:'Respuestas'},
 {id:'opinion',label:'Opiniones'},
]
export function activityCategory(event){
 return event.kind==='opinion'&&['yes','no'].includes(event.recommendation)?'recommendation':event.kind
}
export function filterActivity(events,filter='all'){
 return filter==='all'?events:events.filter(event=>activityCategory(event)===filter)
}
export function activityCounts(events){
 const counts={all:events.length,question:0,recommendation:0,answer:0,opinion:0}
 for(const event of events){const category=activityCategory(event);if(Object.hasOwn(counts,category)&&category!=='all')counts[category]++}
 return counts
}


// Unknown or empty counts do not create a bubble. Opinion counts are not grades.
export function communityBubbles(opinions,questions,readings){
 return [
  {tab:'comments',label:'Opiniones',icon:'chat',count:opinions},
  {tab:'questions',label:'Preguntas',icon:'question',count:questions},
  {tab:'readings',label:'Lecturas',icon:'book',count:readings},
 ].filter(b=>Number.isSafeInteger(b.count)&&b.count>0)
}
