import { question, readCode } from './dse-maths.js'
import { diagramCode, diagramFrom } from './preset.js'
import { spaceMeasure } from './dse-space.js'

// The suffix is the index of a tick on a printed question's own ruler.
// Only a canonical public question code plus a permitted tick may travel.
export function examCode(q) {
  return q.live?q.id+'-T'+Math.round((q.start-q.min)/q.tick):q.id
}
export function exerciseFor(raw,lang='zh-HK'){
  const match=/^#?(E\d{2}B?)(?:-T(0|[1-9]\d{0,2}))?$/i.exec(String(raw))
  if(!match||!readCode(match[1]))return null
  const base=question(match[1],lang)
  if(!match[2])return base
  const value=base.min+Number(match[2])*base.tick
  if(value>base.max+1e-7)return null
  const q=question(base.id,lang,value)
  return examCode(q)===match[1].toUpperCase()+'-T'+match[2]?q:null
}
const wording=q=>[...q.lines,...q.tasks].join(q.lang==='en'?' ':'').replace(/[[\]]/g,'')
export function diagramTask(raw){
  if(typeof raw!=='string'||raw.length>25||!raw.includes('-'))return null
  const code=raw.toUpperCase()
  const q=exerciseFor(code)
  if(q){
    const english=exerciseFor(code,'en')
    const cue=q.cues[0],eng=english.cues[0]
    return {code, base:q.id, ask:{'zh-HK':wording(q),en:wording(english)},...(q.code==='E20'?{}:{
      doIt:{'zh-HK':'在圖中找出「'+cue.text+'」。先列式或畫輔助線，再作答。',en:'Find “'+eng.text+'” on the diagram. Write an equation or draw a guide before answering.'},
      teacher:[{'zh-HK':cue.note,en:eng.note},{'zh-HK':q.steps[0].why,en:english.steps[0].why}]
    })}
  }
  const fig=diagramFrom(code)
  if(!fig||code!==diagramCode(fig))return null
  const p=fig.p
  const constants=({
    circle:'r = '+p.r+', d = '+Math.abs(p.d),
    graph:'m = '+p.m+', b = '+p.b+', k = '+p.k+', c = '+p.c,
    triangle:'b = '+p.b+', h = '+p.h+', x = '+p.x,
    ray:'n₁ = '+p.n1+', n₂ = '+p.n2+', i = '+Number(p.i?.toFixed(3))+'°',
    force:'F₁ = '+p.a+' N, F₂ = '+p.b+' N, θ = '+p.θ+'°',
  })[fig.kind]
  return {code,base:code.slice(0,3),data:constants}
}
export function practiceKey(q){return q.live?q.id+'@'+q.start:q.id}
function fromKey(key){
  if(typeof key!=='string'||key.length>28)return null
  const [id,value]=key.split('@')
  const q=question(id,'zh-HK',value===undefined?undefined:Number(value))
  return q&&practiceKey(q)===key?q:null
}
export function serialisePractice(answers){
  const rows=[]
  for(const [key,a] of answers){
    if(a.selected===null&&!a.answer.some(s=>s))continue
    rows.push([key,a.selected,Array.from(a.answer,s=>s||'')])
  }
  return JSON.stringify(rows)
}
export function restorePractice(data){
  if(typeof data!=='string'||data.length>2e6)throw Error('Size')
  const input=JSON.parse(data)
  const current=exerciseFor(input?.current)
  if(input?.format!=='DD365-007-Practice'||input.version!==1||!current||!Array.isArray(input.items)||input.items.length>8000)throw Error('Notebook')
  const answers=new Map()
  for(const item of input.items){
    if(!Array.isArray(item)||item.length!==3)throw Error('Row')
    const [key,selected,answer]=item,q=fromKey(key)
    if(!q||answers.has(key)||!Array.isArray(answer))throw Error('Question')
    if(q.choices){
      if(answer.length||!Number.isInteger(selected)||selected<0||selected>=q.choices.length)throw Error('Option')
    }else if(selected!==null||answer.length>q.labels.length||!answer.every(v=>typeof v==='string'&&v.length<=18&&!/[\u0000-\u001f\u202a-\u202e\u2066-\u2069]/.test(v)))throw Error('Value')
    answers.set(key,{answer,selected,seen:false,solved:false,reply:null})
  }
  return {answers,current:examCode(current)}
}
// Never include hints, marking, personal identifiers or the diagram book in a submission.
export function practiceEvidence(q,response) {
  if(q.choices)return response.selected===null?'':q.id+'　'+String.fromCharCode(65+response.selected)+'　'+q.choices[response.selected]
  const lines=q.labels.flatMap((label,i)=>{
    const v=String(response.answer[i]||'').trim()
    return v?[label+' = '+v+' '+q.units[i]]:[]
  })
  return lines.length?q.id+'　'+lines.join('，'):''
}
export function stringTrial(q,ratio){
  if(q.code!=='E20'||!Number.isFinite(ratio)||ratio<0||ratio>1)throw Error('Path')
  const {w,d,z}=spaceMeasure(q,q.start)
  const rise=z*ratio
  const ideal=w/(w+d)
  const shortest=Math.hypot(w+d,z)
  const total=Math.hypot(w,rise)+Math.hypot(d,z-rise)
  return {ratio,rise,ideal,shortest,total,extra:Math.max(0,total-shortest),w,d,z}
}
