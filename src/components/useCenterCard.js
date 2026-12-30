import { useEffect } from 'react'

function mark(rail) {
  const box = rail.getBoundingClientRect()
  const middle = box.left + box.width / 2
  const cards = [...rail.children]
  const distances = cards.map((card) => {
    const r = card.getBoundingClientRect()
    return Math.abs(r.left + r.width / 2 - middle)
  })
  const nearest = distances.indexOf(Math.min(...distances))
  cards.forEach((card, i) => card.toggleAttribute('data-center', i === nearest))
}

// Marks the card nearest the middle of each swipe row with data-center,
// so touch screens can show the hover look without a mouse. The styling is in index.css.
export default function useCenterCard() {
  useEffect(() => {
    const markAll = () => document.querySelectorAll('.rail').forEach(mark)
    // One listener on the page, so rows that are opened or redrawn later are covered too.
    // Scroll events do not bubble, hence the capture phase.
    // Scroll can fire several times per frame, so each row is measured once per frame.
    const pending = new Set()
    const onScroll = (e) => {
      const rail = e.target
      if (!rail.classList?.contains('rail') || pending.has(rail)) return
      pending.add(rail)
      requestAnimationFrame(() => {
        pending.delete(rail)
        mark(rail)
      })
    }
    // After a tap, a row may have just opened.
    const onClick = () => requestAnimationFrame(markAll)
    markAll()
    document.addEventListener('scroll', onScroll, { capture: true, passive: true })
    document.addEventListener('click', onClick)
    window.addEventListener('resize', markAll)
    return () => {
      document.removeEventListener('scroll', onScroll, { capture: true })
      document.removeEventListener('click', onClick)
      window.removeEventListener('resize', markAll)
    }
  }, [])
}
