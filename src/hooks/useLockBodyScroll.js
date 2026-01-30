import { useLayoutEffect } from 'react'

export default function useLockBodyScroll(lock) {
  useLayoutEffect(() => {
    const original = window.getComputedStyle(document.body).overflow
    if (lock) {
      document.body.style.overflow = 'hidden'
    }
    return () => {
      document.body.style.overflow = original
    }
  }, [lock])
}
