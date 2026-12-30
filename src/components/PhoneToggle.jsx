import { useState } from 'react'

// On phones the content stays closed until the button is tapped. Wider screens always show it.
export default function PhoneToggle({ label, children }) {
  const [open, setOpen] = useState(false)
  return (
    <>
      <button type="button" onClick={() => setOpen(!open)} aria-expanded={open} className="flex w-full cursor-pointer items-center justify-center gap-2 rounded-xl border border-red-400/30 bg-red-900/20 px-4 py-3 text-sm font-semibold text-red-100 sm:hidden">
        {open ? 'Hide' : label}
        <span aria-hidden="true">{open ? '▴' : '▾'}</span>
      </button>
      <div className={open ? 'mt-3 sm:mt-0' : 'max-sm:hidden'}>{children}</div>
    </>
  )
}
