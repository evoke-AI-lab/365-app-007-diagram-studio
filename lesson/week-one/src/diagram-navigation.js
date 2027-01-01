import { questionURL } from '../../room/model.mjs'
import publication from '../../release.json' with { type: 'json' }

// Keep the current exercise available on this device.
let pending
export function replaceHash(code, moving = false) {
  clearTimeout(pending)
  if (moving) {
    // A pointer drag can produce hundreds of events. Coalesce them without
    // overwriting a link opened while the pointer was moving.
    const before = location.href
    pending = setTimeout(() => {
      if (location.href === before) replaceHash(code)
    }, 100)
    return
  }
  try {
    const url = questionURL(location.href, code)
    if (url && url.href !== location.href) history.replaceState(history.state, '', url)
  } catch {
    // A local viewer can disallow history changes. The lesson still works.
  }
}

export function titleFor(code, topic) {
  document.title = [code, topic, 'Open Starling 365 ' + publication.day].filter(Boolean).join(' · ')
}
