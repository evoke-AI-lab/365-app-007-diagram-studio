// One moving parameter per comparison. The same solver powers the drawing,
// the numeric readout, the plotted samples and the optional pupil evidence.
import { tr } from '../../../lib/diagram-i18n.ts'
import {solve,critical,fmt,trim,validFigure} from '../../first-five/src/relations.js'
import {lesson,editValue,toCode} from './variations.js'
const axis={
  circle:['垂距','弦長','cm','cm','從圓心移向圓周，弦會怎樣變？'],
  graph:['虛線斜率','交點的 x 坐標','','','兩條直線的斜率相同時，還有唯一交點嗎？'],
  triangle:['頂點的 x 坐標','面積','','平方單位','頂點移至底邊外，面積會改變嗎？'],
  ray:['入射角','折射角','°','°','只改入射角，折射光會如何轉向？'],
  force:['夾角','合力大小','°','N','兩力的大小保持不變，轉動第二個力會怎樣？'],
}
const show=(v,unit)=>fmt(v,3)+(unit&&unit!=='°'?' ':'')+unit
export function scaleFor(fig) {
  if(!validFigure(fig))throw Error('Unknown diagram')
  const {kind:k,p}=fig, {key,min,max,chip,step}=lesson(fig)
  const [xName,yName,xUnit,yUnit,prompt]=axis[k].map(label => tr(label))
  const limit=critical(p)
  const positions=k==='circle'?[[tr('圓心'),0],[tr('半徑一半'),p.r/2],[tr('相切'),p.r],[tr('圓外'),p.r+1]]:
    k==='graph'?[[tr('較小'),Math.max(-4,p.m-1)],[tr('斜率相同'),p.m],[tr('較大'),Math.min(4,p.m+1)]]:
    k==='triangle'?[[tr('底邊中點'),p.b/2],[tr('頂點 B'),0],[tr('延長線'),-2]]:
    k==='ray'&&limit!==null&&limit<=89?[[tr('垂直射入'),0],[tr('臨界角'),limit],[tr('超過臨界角'),Math.min(89,limit+8)]]:
    k==='ray'?[[tr('垂直射入'),0],[tr('入射 30°'),30],[tr('入射 60°'),60]]:
    [[tr('同向'),0],[tr('垂直'),90],[tr('反向'),180]]
  return {
    key,lo:k==='circle'?0:min,hi:max,chip,xName,yName,xUnit,yUnit,prompt,
    step:k==='force'?1:k==='graph'?step:.1, code:toCode(k),
    fixed:k==='graph'?tr('{0}，虛線截距 {1}', chip, fmt(p.c)):chip,
    marks:positions.map(([label,v])=>[label,k==='ray'&&v===limit?v:trim(v,2)])
      .filter(([,v],i,list)=>list.findIndex(row=>row[1]===v)===i),
  }
}
export function valueIn(fig) {
  return fig.kind==='circle'?Math.abs(fig.p.d):fig.p[lesson(fig).key]
}
export function measure(fig,x=valueIn(fig),scale=scaleFor(fig)) {
  if(!Number.isFinite(x)||x<scale.lo-1e-7||x>scale.hi+1e-7)throw new RangeError('Outside measurement scale')
  const f=editValue(fig,{[scale.key]:fig.kind==='circle'&&fig.p.d<0?-x:x})
  const s=solve(f), k=f.kind, p=f.p
  const y=k==='circle'?s.count===2?s.half*2:null:k==='graph'?s.x:k==='triangle'?s.area:k==='ray'?s.t:s.mag
  const outcome=y===null?s.result:k==='graph'?s.result:k==='force'?show(y,scale.yUnit)+(y>1e-7?tr('，方向 {0}°', fmt(s.direction,2)):tr('，無方向')):
    k==='circle'?tr('弦長 {0}', show(y,scale.yUnit)):k==='triangle'?tr('面積 {0}', show(y,scale.yUnit)):
    s.edge?tr('折射角 90°（臨界角）'):tr('折射角 {0}', show(y,scale.yUnit))
  const value=show(x,scale.xUnit), note=tr('{0}，{1}',scale.xName+' '+value,outcome)
  return {f,x,y,value,outcome,note,sol:s}
}
export function traceOf(fig, scale=scaleFor(fig)){
  const {lo,hi}=scale
  const samples=new Set([lo,hi,...scale.marks.map(row=>row[1])])
  for(let i=0;i<=140;i++) samples.add(trim(lo+(hi-lo)*i/140,2))
  return [...samples].sort((x,y)=>x-y).map(x=>{
    const {y}=measure(fig,x,scale)
    return [x,y]
  })
}
export function pairEvidence(base,a,b) {
  const s=scaleFor(base)
  if(Math.abs(a.x-b.x)<1e-7)return ''
  return tr('{0}。甲：{1}。乙：{2}。', s.fixed, a.note, b.note)
}
