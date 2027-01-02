import { tr } from '../../../lib/diagram-i18n.ts'
import { isKept, keptState, onKept } from '../../kept.mjs'

// Browsers can ask for permission after a click, or silently refuse a file.
// The caller owns its change history. Only confirm for the matching revision.
export function downloadReceipt(channel) {
  let generation=0, fallback, isDirty=false, isAsking=false
  const unsaved=()=>isDirty&&!isKept()
  // Kept work is written a second after each change. The toolbar does not blink for that, and leaving still asks.
  const shown=()=>unsaved()&&keptState()!=='saving'
  function report(dirty,confirm){
    fallback?.remove()
    fallback=null
    const notice=new CustomEvent('dd365:project',{detail:{channel,dirty,confirm},cancelable:true})
    if(!window.dispatchEvent(notice)||!confirm)return
    // When the activity runs without the common desk it still needs a receipt.
    const el=document.createElement('aside')
    el.setAttribute('role','status')
    el.style.cssText='position:fixed;z-index:99999;inset:auto 12px max(12px,env(safe-area-inset-bottom)) auto;max-width:min(400px,calc(100vw - 24px));padding:14px;background:white;color:#142c46;border-radius:12px;box-shadow:0 4px 28px #05234530;font:15px/1.55 system-ui;box-sizing:border-box'
    el.textContent=tr('請在「下載項目」確認已取得作品檔。若已取消，請重新儲存。')
    const button=document.createElement('button')
    button.type='button'
    button.textContent=tr('已找到作品檔')
    button.style.cssText='display:block;padding:10px 16px;color:white;background:#00675f;border:0;border-radius:8px;margin:8px 0 0'
    button.addEventListener('click',()=>{if(confirm())el.remove()})
    el.append(button)
    document.body.append(el)
    fallback=el
  }
  onKept(()=>{
    // A file is waiting for its answer, and the browser has tried to keep the work and could not: the question stays.
    if(isAsking&&unsaved())return
    isAsking=false
    if(isDirty)report(shown(),null)
  })
  return {
    unsaved,
    change(dirty){generation++;isAsking=false;isDirty=dirty;report(shown(),null)},
    /** False when nobody has to confirm the file, because this browser has the work too. */
    request(commit){
      if(!shown())return false
      const current=++generation
      isAsking=true
      report(true,()=>{
        if(generation!==current)return false
        generation++
        isAsking=false
        commit()
        return true
      })
      return true
    }
  }
}
