// Decorations for light mode only. They stay in the page and are faded in and out by light.css.

const clouds = [
  { left: '4%', top: '12%', width: 190, time: '14s' },
  { left: '44%', top: '8%', width: 130, time: '11s' },
  { left: '80%', top: '16%', width: 220, time: '17s' },
  { left: '-3%', top: '80%', width: 260, time: '19s' },
  { left: '62%', top: '84%', width: 200, time: '15s' },
]

export function Sky() {
  return (
    <div aria-hidden="true" className="light-fx intro-sky pointer-events-none absolute inset-0 overflow-hidden">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_75%_35%,rgba(253,224,130,.45),transparent_60%),radial-gradient(ellipse_at_10%_10%,rgba(147,205,250,.55),transparent_55%)]" />
      {clouds.map((c) => (
        <svg key={c.left} viewBox="0 0 200 100" fill="#fff" className="cloud absolute max-sm:scale-60" style={{ left: c.left, top: c.top, width: c.width, animationDuration: c.time }}>
          <path d="M40 85a28 28 0 0 1-2-56 40 40 0 0 1 74-8 32 32 0 0 1 48 22 22 22 0 0 1 0 42z" />
        </svg>
      ))}
    </div>
  )
}

// Glow and rings behind the photo.
export function Aura() {
  return (
    <div aria-hidden="true" className="light-fx intro-aura pointer-events-none absolute inset-0">
      <div className="absolute -inset-12 rounded-full bg-[radial-gradient(closest-side,rgba(253,224,130,.6),transparent)]" />
      {['0s', '1.6s', '3.2s'].map((delay) => <div key={delay} className="aura-ring absolute -inset-5 rounded-full" style={{ animationDelay: delay }} />)}
    </div>
  )
}

export function Halo() {
  return (
    <div aria-hidden="true" className="light-fx halo pointer-events-none absolute -top-12 left-[20%] z-10 w-3/5">
      <svg viewBox="0 0 200 50" fill="none" className="bob w-full">
        <ellipse cx="100" cy="25" rx="80" ry="15" stroke="#fde68a" strokeWidth="12" opacity=".6" />
        <ellipse cx="100" cy="25" rx="80" ry="15" stroke="#eab308" strokeWidth="4" />
      </svg>
    </div>
  )
}

const sparkles = [
  { left: '-10%', top: '5%', size: 22, delay: '0s', color: '#eab308' },
  { left: '104%', top: '15%', size: 16, delay: '.8s', color: '#38bdf8' },
  { left: '93%', top: '-5%', size: 14, delay: '1.6s', color: '#eab308' },
  { left: '-5%', top: '38%', size: 12, delay: '2.2s', color: '#38bdf8' },
  { left: '105%', top: '72%', size: 24, delay: '1.2s', color: '#eab308' },
  { left: '78%', top: '102%', size: 14, delay: '.4s', color: '#38bdf8' },
]

const feathers = [
  { left: '-18%', top: '-8%', time: '11s', delay: '0s' },
  { left: '105%', top: '-3%', time: '13s', delay: '3s' },
  { left: '82%', top: '-12%', time: '12s', delay: '6s' },
]

// Sparkles and falling feathers in front of the photo.
export function Sparkles() {
  return (
    <div aria-hidden="true" className="light-fx pointer-events-none absolute inset-0 z-10">
      {sparkles.map((s) => (
        <svg key={s.left + s.top} viewBox="0 0 24 24" width={s.size} height={s.size} fill={s.color} className="sparkle absolute" style={{ left: s.left, top: s.top, animationDelay: s.delay }}>
          <path d="M12 0c1.5 7.5 4.5 10.5 12 12-7.5 1.5-10.5 4.5-12 12-1.500-7.500-4.500-10.500-12-12C7.500 10.500 10.500 7.500 12 0z" />
        </svg>
      ))}
      {feathers.map((f) => (
        <svg key={f.left} viewBox="0 0 22 44" width="22" height="44" className="feather absolute" style={{ left: f.left, top: f.top, animationDuration: f.time, animationDelay: f.delay }}>
          <path d="M11 1C2 10 1 24 11 36 21 24 20 10 11 1z" fill="#fff" stroke="#b9d9f2" />
          <path d="M11 6v37" fill="none" stroke="#8fc0e8" />
        </svg>
      ))}
    </div>
  )
}
