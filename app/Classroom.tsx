'use client'

import { useEffect, useRef } from 'react'
import { t, type Locale } from '@/lib/i18n'

type Props = {
  lesson: string
  bodyClass: string
  markup: string
  title: string
  locale: Locale
  css: string
  script: string
  /** The user's own place in the browser's storage (lib/place.ts). It does not say who they are. */
  place: string
}

// React owns the shell. Each studio owns one DOM island for its canvases, forms and focus.
// "markup" is authored in lesson/course.json. No request or user data enters it.
export function Classroom({ lesson, bodyClass, markup, title, locale, css, script, place }: Props) {
  const root = useRef<HTMLDivElement>(null)
  const pending = useRef<HTMLDivElement>(null)
  const retry = useRef<(() => void) | null>(null)
  useEffect(() => {
    const surface = root.current
    const state = pending.current
    if (!surface || !state || surface.dataset.started) return
    surface.dataset.started = lesson
    // WebKit can reuse a failed preload even after a page reload. Retry the
    // failed asset under a fresh URL, keeping the original task and base path.
    let attempt = 0
    const asset = (url: string) => attempt ? url + '?retry=' + attempt : url
    const fail = (resume: () => void) => {
      state.dataset.failed = 'true'
      state.hidden = false
      state.querySelector('p')!.textContent = t(locale, 'loadFailed')
      retry.current = () => {
        retry.current = null
        delete state.dataset.failed
        state.querySelector('p')!.textContent = t(locale, 'loading')
        attempt++
        resume()
      }
    }
    const run = () => {
      if (surface.dataset.booting || !surface.isConnected) return
      surface.dataset.booting = 'true'
      document.body.classList.add(...bodyClass.split(/\s+/).filter(Boolean))
      surface.innerHTML = markup
      const bundle = document.createElement('script')
      bundle.src = asset(script)
      const crash = (error: ErrorEvent) => {
        // A script that already ran may have installed event listeners.
        // Only a failed fetch can safely be repeated in the same document.
        if (error.filename === bundle.src && !surface.dataset.ready) fail(() => location.reload())
      }
      bundle.onerror = () => {
        window.removeEventListener('error', crash)
        bundle.remove()
        delete surface.dataset.booting
        fail(run)
      }
      bundle.onload = () => {
        window.removeEventListener('error', crash)
        if (state.dataset.failed) return
        state.hidden = true
        surface.setAttribute('aria-busy','false')
        surface.dataset.ready = lesson
      }
      window.addEventListener('error', crash)
      document.body.append(bundle)
    }
    const loadStyles = () => {
      const sheet = document.createElement('link')
      sheet.rel = 'stylesheet'
      sheet.href = asset(css)
      sheet.onload = run
      sheet.onerror = () => {
        sheet.remove()
        fail(loadStyles)
      }
      document.head.append(sheet)
    }
    loadStyles()
  }, [lesson, bodyClass, markup, script, css, locale])

  return <>
    <link rel="preload" href={css} as="style" />
    <link rel="preload" href={script} as="script" />
    <div data-dd365-wait="" role="status" ref={pending}>
      <img alt="" width="72" height="72" src={(process.env.NEXT_PUBLIC_BASE_PATH ?? '') + '/work/resources/app-icon.svg'} />
      <strong>{title}</strong><p>{t(locale, 'loading')}</p>
      <button type="button" onClick={() => retry.current?.()}>{t(locale, 'retry')}</button>
    </div>
    <noscript>{t(locale, 'needsJs')}</noscript>
    <div ref={root} data-dd365-work="" data-place={place} aria-busy="true" lang="zh-HK" />
  </>
}
