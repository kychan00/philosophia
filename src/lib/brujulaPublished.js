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
