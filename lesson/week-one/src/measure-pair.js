// One moving parameter per comparison. The same solver powers the drawing,
// the numeric readout, the plotted samples and the optional pupil evidence.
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
  const {kind:k,p}=fig, {key,min,max,chip}=lesson(fig)
  const [xName,yName,xUnit,yUnit,prompt]=axis[k]
  const limit=critical(p)
  const positions=k==='circle'?[['圓心',0],['半徑一半',p.r/2],['相切',p.r],['圓外',p.r+1]]:
    k==='graph'?[['較小',Math.max(-4,p.m-1)],['斜率相同',p.m],['較大',Math.min(4,p.m+1)]]:
    k==='triangle'?[['底邊中點',p.b/2],['頂點 B',0],['延長線',-2]]:
    k==='ray'&&limit!==null&&limit<=89?[['垂直射入',0],['臨界角',limit],['超過臨界角',Math.min(89,limit+8)]]:
    k==='ray'?[['垂直射入',0],['入射 30°',30],['入射 60°',60]]:
    [['同向',0],['垂直',90],['反向',180]]
  return {
    key,lo:k==='circle'?0:min,hi:max,chip,xName,yName,xUnit,yUnit,prompt,
    step:k==='force'?1:k==='graph'?.05:.1, code:toCode(k),
    fixed:k==='graph'?chip+'，虛線截距 '+fmt(p.c):chip,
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
  const outcome=y===null?s.result:k==='graph'?s.result:k==='force'?show(y,scale.yUnit)+(y>1e-7?'，方向 '+fmt(s.direction,2)+'°':'，無方向'):
    k==='circle'?'弦長 '+show(y,scale.yUnit):k==='triangle'?'面積 '+show(y,scale.yUnit):
    s.edge?'折射角 90°（臨界角）':'折射角 '+show(y,scale.yUnit)
  const value=show(x,scale.xUnit), note=scale.xName+' '+value+'，'+outcome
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
  return s.fixed+'。甲：'+a.note+'。乙：'+b.note+'。'
}
