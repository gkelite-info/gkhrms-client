import { useEffect } from 'react'

export function useModalScrollLock(isOpen: boolean) {
  useEffect(() => {
    if (!isOpen || typeof document === 'undefined') return

    const html = document.documentElement
    const body = document.body
    const prevHtmlOverflow = html.style.overflow
    const prevBodyOverflow = body.style.overflow

    html.style.overflow = 'hidden'
    body.style.overflow = 'hidden'

    const lockedElements: { el: HTMLElement; prevOverflowY: string }[] = []
    const candidates = document.querySelectorAll<HTMLElement>('main, [class*="overflow-y-auto"]')

    candidates.forEach((el) => {
      if (el.closest('[role="dialog"]')) return
      const computed = window.getComputedStyle(el)
      if (computed.overflowY === 'auto' || computed.overflowY === 'scroll') {
        lockedElements.push({ el, prevOverflowY: el.style.overflowY })
        el.style.overflowY = 'hidden'
      }
    })

    return () => {
      html.style.overflow = prevHtmlOverflow
      body.style.overflow = prevBodyOverflow
      lockedElements.forEach(({ el, prevOverflowY }) => {
        el.style.overflowY = prevOverflowY
      })
    }
  }, [isOpen])
}
