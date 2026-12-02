'use client'
import { useEffect, useRef } from 'react'

/** The "back to top" button that appears after scrolling down a page. */
export default function ScrollTopButton() {
  const ref = useRef(null)
  useEffect(() => {
    const onScroll = () => ref.current?.classList.toggle('visible', window.scrollY > 400)
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])
  return <a ref={ref} href="#" className="scroll-top" aria-label="Back to top">↑</a>
}
