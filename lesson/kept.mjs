// What a user has made here, for their next visit: the workbook and the practice together, in this browser only (lib/kept-work.ts).
// Nothing is kept before the user has asked for it, and nothing is sent anywhere. Each project says itself how it is read and put back.
import { isSafe, keepWork } from '../lib/kept-work.ts'
import { storageKey } from '../lib/storage.ts'

const FORMAT = 'DD365-007-Kept'
const projects = new Map()
const watchers = new Set()
let work = null
/** The kept text, as this page has written or read it last. */
let last = null

/**
 * A project of this page. `data` gives what its file would have. `read` checks that as strictly as a file, gives what `put` takes, and
 * throws. `begun`: the user has made something since the page opened.
 */
export const keeps = (name, project) => projects.set(name, project)

function read(text) {
  const input = JSON.parse(text)
  if (input?.format !== FORMAT || input.version !== 1) throw Error('Kept by something else')
  return [...projects].map(([name, project]) => [project, project.read(input.work[name])])
}

function text() {
  const data = [...projects].map(([name, project]) => [name, project.data()])
  const kept = JSON.stringify({ format: FORMAT, version: 1, work: Object.fromEntries(data) })
  read(kept) // what could not be opened again must not take the place of what can
  return (last = kept)
}

/**
 * Another tab can replace or delete what this page has kept, and this page would go on saying that it is kept. So the tabs tell each other,
 * and look. A page finds out by trying to write: what another tab has put there stays, and the state becomes `elsewhere`.
 */
function watchOtherTabs(shelf) {
  const tabs = new BroadcastChannel(storageKey('work'))
  tabs.onmessage = async () => {
    if (!isKept()) return
    const there = await shelf.read().catch(() => null)
    if (there?.text !== last) keptChanged()
  }
  onKept((state) => {
    if (state === 'kept' || state === 'off') tabs.postMessage(null)
  })
}

/**
 * Once, when every project is there. Gives whether work of an earlier visit is on the page now. `isFresh`: the user wants a new page
 * beside the work they have, so nothing is brought back, and what is kept stays as it is.
 */
export async function openKept(shelf, isFresh = false) {
  let isBack = false
  work = keepWork(shelf, text, (state) => watchers.forEach((watcher) => watcher(state)))
  watchOtherTabs(shelf)
  if (isFresh) return false
  await work.open((kept) => {
    const found = read(kept)
    if (found.some(([project]) => project.begun())) return false
    for (const [project, value] of found) project.put(value)
    last = kept
    return (isBack = true)
  })
  return isBack
}

export const keptState = () => work?.state() ?? 'off'
/** The last change will be here at the next visit, so nobody has to save a file before they leave. */
export const isKept = () => isSafe(keptState())
/** What can be pressed: `keep` or `forget`. */
export const keptButton = () => work?.button() ?? 'keep'
export const pressKept = (asked) => work?.press(asked)
/** After every change of a project. */
export const keptChanged = () => work?.change()
/** `watcher` is called with the state whenever that, or the button, is another. */
export const onKept = (watcher) => watchers.add(watcher)
