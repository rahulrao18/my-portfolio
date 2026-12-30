import { useEffect } from 'react'

function mark(rail) {
  const box = rail.getBoundingClientRect()
  const middle = box.left + box.width / 2
  const distance = (card) => {
    const r = card.getBoundingClientRect()
    return Math.abs(r.left + r.width / 2 - middle)
  }
  const cards = [...rail.children]
  const nearest = cards.reduce((a, b) => (distance(b) < distance(a) ? b : a))
  cards.forEach((card) => card.toggleAttribute('data-center', card === nearest))
}

// Marks the card nearest the middle of each swipe row with data-center,
// so touch screens can show the hover look without a mouse. The styling is in index.css.
export default function useCenterCard() {
  useEffect(() => {
    const markAll = () => document.querySelectorAll('.rail').forEach(mark)
    // One listener on the page, so rows that are opened or redrawn later are covered too.
    // Scroll events do not bubble, hence the capture phase.
    const onScroll = (e) => { if (e.target.classList?.contains('rail')) mark(e.target) }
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
