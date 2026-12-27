import {$,panel} from './dom.js'
import {examCode,stringTrial} from './dse-practice.js'

// P moves on the actual shared edge of the assigned solid. The shortest
// length is withheld until the learner commits to a crossing.
export function compareString(q,ratio,move,closeExpanded){
  const english=q.lang==='en'
  const t=(zh,en)=>english?en:zh
  let trial=stringTrial(q,ratio),reveal=false
  const cm=n=>n.toFixed(2)+' cm'
  const d=panel(t('量一量繩子','Measure the string'),
    `<div class="mtPrompt">${t('繩子只可沿這兩個側面走。把 P 移到你認為最短的位置。','Use only the two side faces. Put P where you think the string is shortest.')}</div>
    <div class="mtNet"></div>
    <div class="mtMove"><label for="mtPoint">BP</label><input id="mtPoint" aria-label="${t('移動 P 的高度','Move point P')}" type="range" min="0" max="${trial.z}" step="0.01" value="${trial.rise}"><output></output></div>
    <div class="mtTally"><div><span>${t('我的路線','My path')} AP + PG</span><b></b></div><div><span>${t('拉直後','Straight line')} AG</span><b>?</b></div></div>
    <div class="mtResult" role="status"></div>
    <div class="mtButtons"><button data-string="back">${t('回到立體圖','Return to 3D')}</button><button data-string="check">${t('核對最短路線','Check my route')}</button><button data-string="use" hidden>${t('放入我的回答','Add to response')}</button></div>`,
    'mtString')
  const range=$('#mtPoint',d),net=$('.mtNet',d)
  const W=trial.w+trial.d,H=trial.z
  const factor=Math.min(412/W,246/H)
  const left=264-W*factor/2, top=158-H*factor/2, right=528-left, bottom=316-top, mid=left+factor*trial.w
  function draw(){
    const {w,z,d:depth,ideal,ratio,rise,total,shortest,extra}=trial
    const py=bottom-ratio*z*factor
    net.innerHTML=`<svg role="img" viewBox="0 0 528 316" aria-label="BP ${cm(rise)}, AP + PG ${cm(total)}">
     <rect x="${left}" y="${top}" width="${mid-left}" height="${bottom-top}" rx="2" fill="#dceef8"/>
     <rect x="${mid}" y="${top}" width="${right-mid}" height="${bottom-top}" rx="2" fill="#d5f2e8"/>
     <g stroke="#52708c" stroke-width="2" fill="none"><rect x="${left}" y="${top}" width="${right-left}" height="${bottom-top}"/><path d="M${mid},${bottom} V${top}" stroke-width="3" stroke-dasharray="7 5"/></g>
     <g fill="#153853" font-family="system-ui" font-size="19" font-weight="650" text-anchor="middle">
     <text x="${left-14}" y="${bottom+6}">A</text><text x="${mid}" y="${bottom+25}">B</text><text x="${mid}" y="${top-10}">F</text>
     <text x="${right+14}" y="${top+6}">G</text><text x="${left+factor*w/2}" y="${bottom+25}">${w} cm</text>
     <text x="${right-factor*depth/2}" y="${bottom+25}">${depth} cm</text>
     <text transform="translate(${right+24} 158)rotate(-90)">${z} cm</text>
     <text x="${mid+23}" y="${py+(py<140?22:-12)}" fill="#a43c11">P</text></g>
     <path d="M${left} ${bottom} L${mid} ${py} L${right} ${top}" stroke="#ba4916" stroke-width="5" stroke-linejoin="round" fill="none"/>
     ${reveal?`<path d="M${left} ${bottom}L${right} ${top}" stroke="#006660" stroke-dasharray="9 6" stroke-width="4.5"/><circle cx="${mid}" cy="${bottom-ideal*H*factor}" r="6" fill="#006660"/>`:''}
     <circle cx="${mid}" cy="${py}" r="10" fill="#f6822c" stroke="#fff" stroke-width="3"/>
     </svg>`
    range.value=String(rise)
    range.setAttribute('aria-valuetext',cm(rise))
    $('.mtMove output',d).textContent=cm(rise)
    $('.mtTally div:first-child b',d).textContent=cm(total)
    $('.mtTally div:last-child b',d).textContent=reveal?cm(shortest):'?'
    const difference=extra<1e-8?t('你已找到最短路線。','You found the shortest route.'):
      extra<.005?t('兩條路線相差不足 0.005 cm。','The paths differ by less than 0.005 cm.'):
      t('比直線長約 ','About ')+cm(extra)+t('。',' longer.')
    $('.mtResult',d).textContent=reveal?difference+' '+t('拉直時 BP ≈ ','Straight line at BP ≈ ')+cm(H*ideal)+t('。為甚麼水平距離是 ','. Why is the horizontal span ')+w+' + '+depth+t(' cm？',' cm?'):t('拖動橙點或下方滑桿，看看 AP 和 PG 合起來的長度。','Move the orange point or use the slider. Watch the combined length.')
    $('[data-string=use]',d).hidden=!reveal
    $('[data-string=check]',d).textContent=reveal?t('再試一次','Try again'):t('核對最短路線','Check my route')
  }
  function slide(height){
    if(reveal)reveal=false
    trial=stringTrial(q,Math.max(0,Math.min(1,height/H)))
    draw()
    move(trial.ratio)
  }
  let dragging=false
  function point(e){
    const r=$('svg',net).getBoundingClientRect()
    const y=(e.clientY-r.top)*316/r.height
    const h=(bottom-y)/factor
    slide(Math.round(h*100)/100)
  }
  net.onpointerdown=e=>{
    if(!e.isPrimary||e.button!==0)return
    const r=$('svg',net).getBoundingClientRect()
    if(Math.abs(e.clientX-r.left-mid*r.width/528)>32)return
    dragging=true
    net.setPointerCapture(e.pointerId)
    point(e)
  }
  net.onpointermove=e=>{if(dragging&&net.hasPointerCapture(e.pointerId))point(e)}
  net.onpointerup=net.onpointercancel=net.onlostpointercapture=()=>{dragging=false}
  range.oninput=()=>slide(+range.value)
  $('[data-string=check]',d).onclick=()=>{reveal=!reveal;draw()}
  $('[data-string=back]',d).onclick=()=>d.close()
  $('[data-string=use]',d).onclick=()=>{
    const text=q.id+'　BP ≈ '+cm(trial.rise)+'，AP + PG ≈ '+cm(trial.total)+'。'+
      t('在展開圖上拉直後，長度約為 ','The straight path on the net is about ')+cm(trial.shortest)+t('。','.')
    d.close()
    closeExpanded()
    window.dispatchEvent(new CustomEvent('dd365:add-evidence',{detail:{code:examCode(q),text}}))
  }
  draw()
}
