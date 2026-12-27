import { $, $$, esc, panel } from './dom.js'
import { fmt, trim } from '../../first-five/src/relations.js'
import { scaleFor, measure, traceOf, pairEvidence } from './measure-pair.js'
const sea='#006a71', amber='#b34516', ink='#183953'
const line=([a,b],[c,d],color=ink,stroke=2,more='')=>`<line x1="${a}" y1="${b}" x2="${c}" y2="${d}" stroke="${color}" stroke-width="${stroke}" stroke-linecap="round" ${more}/>`
const dot=([x,y],fill,r=5)=>`<circle cx="${x}" cy="${y}" r="${r}" fill="${fill}" stroke="white" stroke-width="2"/>`
const label=([x,y],text,color=ink,size=14,anchor='middle')=>`<text x="${x}" y="${y}" font-size="${size}" fill="${color}" text-anchor="${anchor}" font-family="system-ui,sans-serif" font-weight="650">${esc(text)}</text>`
const dash='stroke-dasharray="5 6"'
const ray=(from,to,c,w=3)=>{
  const theta=Math.atan2(to[1]-from[1],to[0]-from[0])
  const end=a=>[to[0]-11*Math.cos(theta+a),to[1]-11*Math.sin(theta+a)]
  return Math.hypot(to[0]-from[0],to[1]-from[1])<2?'':line(from,to,c,w)+line(end(.45),to,c,w)+line(end(-.45),to,c,w)
}
// Both trials use the same drawing space. The model never replaces a
// non-existent chord, intersection or refracted ray with a value of zero.
function overlay(first,now,scale) {
  const {kind:k,p}=first.f
  let bg='', drawing=''
  const cx=188,cy=122, origin=[cx,cy], muted='#7791a3'
  const grid=(x,y)=>line([8,y],[368,y],muted,1.5)+line([x,8],[x,236],muted,1.5)
  const both=fn=>[first,now].map((s,i)=>fn(s,i?amber:sea,i)).join('')
  if(k==='circle'){
    const u=102/scale.hi, r=p.r*u
    bg=`<circle cx="${cx}" cy="${cy}" r="${r}" stroke="${ink}" stroke-width="2.6" fill="#e6f5f7"/>`+
      line([cx,12],[cx,232],muted,1.5,dash)+dot(origin,ink,4)+label([cx+12,cy+18],'O')
    drawing=both(({sol:s,f},c,i)=>{
      const y=cy-u*f.p.d,h=u*s.half
      let segment=line([31,y],[345,y],c,1.8,dash)
      if(s.count===2)segment+=line([cx-h,y],[cx+h,y],c,4)+line(origin,[cx+h,y],c,2)+dot([cx-h,y],c)+dot([cx+h,y],c)
      if(s.count===1)segment+=dot([cx,y],c,6)
      return segment+label([i?358:18,y+5],i?'乙':'甲',c,16)
    })
  }else if(k==='triangle'){
    const u=Math.min(310/(scale.hi-scale.lo),176/p.h), start=(376-(scale.hi+scale.lo)*u)/2, y=211
    const l=[start,y],r=[start+u*p.b,y]
    bg=line([12,y],[364,y],muted,2,dash)+line(l,r,ink,4)+label([l[0],y+21],'B')+label([r[0],y+21],'C')+line([10,y-u*p.h],[366,y-u*p.h],muted,1.5,dash)
    drawing=both(({x},c,i)=>{
      const v=[start+u*x,y-u*p.h]
      return `<polygon points="${l} ${v} ${r}" fill="${c}" fill-opacity=".1" stroke="${c}" stroke-width="2.6"/>`+line([v[0],y],v,c,2,dash)+dot(v,c)+label([v[0]+(i?8:-8),v[1]-11],i?'乙':'甲',c,15)
    })
  }else if(k==='graph'){
    const u=17, pt=(x,y)=>[cx+x*u,cy-y*u]
    bg=grid(cx,cy)+line(pt(-12,p.b-12*p.m),pt(12,p.b+12*p.m),ink,2.6)+label([354,cy+20],'x')+label([cx-12,18],'y')
    drawing=both(({x,sol:s},c,i)=>{
      const target=s.x!==null&&Math.abs(s.x)<10.6&&Math.abs(s.y)<6.8?dot(pt(s.x,s.y),c,6):''
      return line(pt(-13,p.c-13*x),pt(13,p.c+13*x),c,3,i?'stroke-dasharray="8 5"':dash)+target
    })
  }else if(k==='ray'){
    bg=`<rect x="0" y="122" width="376" height="122" fill="#dcedf4"/>`+grid(cx,cy)+label([18,22],'n₁ = '+fmt(p.n1),ink,14,'start')+label([18,227],'n₂ = '+fmt(p.n2),ink,14,'start')+label([cx+7,19],'法線',ink,13,'start')
    const pt=(a,r,h=1)=>[cx+r*Math.sin(a*Math.PI/180),cy+h*r*Math.cos(a*Math.PI/180)]
    drawing=both(({x,sol:s},c,i)=>ray(pt(-x,i?98:110,-1),origin,c,2.8)+ray(origin,pt(s.tir?x:s.t,i?98:110,s.tir?-1:1),c,3.2))
  }else{
    const u=Math.min(174/(p.a+p.b),167/p.b),o=[cx,207],end=[cx+p.a*u,207]
    bg=line([8,207],[368,207],muted,1.4,dash)+label([end[0],230],'F₁')
    drawing=both(({sol:s},c)=>{
      const v=[cx+u*s.dx,207-u*s.dy],t=[cx+u*s.x,207-u*s.y]
      return line(v,t,c,1.7,dash)+line(end,t,c,1.7,dash)+ray(o,v,c,2)+ray(o,t,c,4)+dot(t,c)
    })+ray(o,end,ink,3)+dot(o,ink,4)
  }
  return `<svg viewBox="0 0 376 244" role="img" aria-label="甲乙疊圖。${esc(first.note)}。${esc(now.note)}">${bg}${drawing}</svg>`
}
function chart(base,a,b,rows,scale) {
  const {lo,hi,xName,yName,xUnit,yUnit}=scale
  const x=u=>60+294*(u-lo)/(hi-lo)
  const finite=rows.map(r=>r[1]).filter(Number.isFinite).sort((l,r)=>l-r)
  const n=finite.length,adjust=base.kind==='graph'?Math.floor(n*.07):0
  let bottom=Math.min(0,finite[adjust]??0),top=Math.max(0,finite[n-1-adjust]??0)
  if(top===bottom)top+=1
  const y=v=>186-(v-bottom)*137/(top-bottom)
  const inside=v=>v!==null&&v<=top+1e-7&&v>=bottom-1e-7
  const unit=u=>u?' ('+u+')':''
  let grid=label([15,21],yName+unit(yUnit),ink,14,'start')+label([207,233],xName+unit(xUnit))
  for(let i=0;i<=2;i++){
    const v=bottom+(top-bottom)*i/2
    grid+=line([60,y(v)],[354,y(v)],'#d0dfe5',1.4,dash)+label([53,y(v)+5],fmt(v,2),ink,12,'end')
    const z=lo+(hi-lo)*i/2
    grid+=label([x(z),207],fmt(z,1),ink,12)
  }
  grid+=line([60,45],[60,186],'#859dac',1.5)+line([60,186],[354,186],'#859dac',1.5)
  // Draw unjoined samples. In particular never join the two arms either side
  // of the parallel-line asymptote or an angle with total internal reflection.
  const samples=rows.filter(r=>inside(r[1])).map(([z,v])=>`<circle cx="${x(z)}" cy="${y(v)}" r="1.9" fill="#52768d"/>`).join('')
  const marker=(r,c,letter)=>{
    const X=x(r.x),Y=inside(r.y)?y(r.y):r.y===null?186:r.y>top?49:186
    return line([X,43],[X,186],c,1.6,dash)+label([X,39],letter,c)+
      (inside(r.y)?dot([X,Y],c,6.5):label([X,Y-5],r.y===null?'×':r.y>top?'↑':'↓',c,20))
  }
  return `<svg viewBox="0 0 376 244" role="img" aria-label="${yName}與${xName}的關係">${grid}${samples}${marker(a,sea,'甲')}${marker(b,amber,'乙')}</svg>`
}

export function scan(base,apply) {
  const s=scaleFor(base)
  const rows=traceOf(base,s)
  let a=measure(base),b=measure(base,s.marks.find(([,v])=>Math.abs(a.x-v)>.001)[1],s)
  let frame=0, lastTime=0
  function stop(){
    cancelAnimationFrame(frame)
    frame=0
    play.textContent='自動移動'
    play.setAttribute('aria-pressed','false')
  }
  const readout=letter=>`<section><b>${letter}</b><div><span></span><strong></strong></div></section>`
  const d=panel('疊圖實驗',
    `<div class="msTop"><span>固定　${esc(s.fixed)}</span><strong>${esc(s.prompt)}</strong></div>
    <div class="msImages"><div class="msPair"></div><div class="msTrace"></div></div>
    <div class="msRead">${readout('甲')}${readout('乙')}</div>
    <div class="msControl">
      <div class="msRange"><label for="msSlider">移動乙圖的${s.xName}</label><input type="range" id="msSlider" min="${s.lo}" max="${s.hi}" step="any"><button data-scan="run" aria-pressed="false">自動移動</button></div>
      <div class="msPresets">${s.marks.map(([label],i)=>`<button data-mark="${i}">${label}</button>`).join('')}<button data-scan="pin">固定乙為新甲</button></div>
    </div>
    <div class="msKey"><b>甲圖固定，乙圖可移動。</b> 點線圖是模型推算。× 表示沒有該數值。${base.kind==='graph'?'箭嘴表示數值在圖外。':base.kind==='circle'?'相切時只有一個切點，沒有弦。':''}</div>
    <div class="msAction"><button data-scan="apply">返回乙圖的位置</button><button data-scan="note">放入我的回答</button></div>`,
    'msLab','',()=>{stop();document.removeEventListener('visibilitychange',stop)})
  const slider=$('#msSlider',d), play=$('[data-scan=run]',d), pin=$('[data-scan=pin]',d)
  const note=$('[data-scan=note]',d)
  function draw() {
    $('.msPair',d).innerHTML=overlay(a,b,s)
    $('.msTrace',d).innerHTML=chart(base,a,b,rows,s)
    for(const [i,el] of $$('.msRead section',d).entries()){
      const value=i?b:a
      $('span',el).textContent=s.xName+' '+value.value
      $('strong',el).textContent=value.outcome
    }
    slider.value=String(b.x)
    slider.setAttribute('aria-valuetext',b.note)
    for(const el of $$('[data-mark]',d))el.setAttribute('aria-pressed',String(s.marks[+el.dataset.mark][1]===b.x))
    pin.disabled=note.disabled=Math.abs(a.x-b.x)<1e-7
  }
  function move(x,exact=false) {
    const normalized=exact?x:trim(Math.max(s.lo,Math.min(s.hi,Math.round(x/s.step)*s.step)),2)
    b=measure(base,normalized,s)
    draw()
  }
  slider.oninput=()=>{stop();move(+slider.value)}
  slider.onkeydown=e=>{
    if(!/^Arrow/.test(e.key))return
    e.preventDefault();stop()
    move(b.x+(/Up|Right/.test(e.key)?1:-1)*s.step)
  }
  for(const el of $$('[data-mark]',d))el.onclick=()=>{stop();move(s.marks[+el.dataset.mark][1],true)}
  pin.onclick=()=>{stop();a=b;draw()}
  play.onclick=()=>{
    if(frame)return stop()
    play.textContent='暫停'
    play.setAttribute('aria-pressed','true')
    const began=performance.now()
    function tick(time){
      if(!d.open)return stop()
      const progress=Math.min(1,Math.max(0,(time-began)/6500))
      if(time-lastTime>60||progress===1){
        lastTime=time
        move(s.lo+(s.hi-s.lo)*progress,progress===1)
      }
      if(progress===1)return stop()
      frame=requestAnimationFrame(tick)
    }
    frame=requestAnimationFrame(tick)
  }
  document.addEventListener('visibilitychange',stop)
  $('[data-scan=apply]',d).onclick=()=>{stop();d.close();apply(b.f)}
  note.onclick=()=>{
    const text=pairEvidence(base,a,b)
    if(!text)return
    stop()
    d.close()
    window.dispatchEvent(new CustomEvent('dd365:add-evidence',{detail:{code:s.code,text}}))
  }
  draw()
}
