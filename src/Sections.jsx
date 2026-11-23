import { useEffect, useRef, useState } from 'react'
import { animate, createDraggable, createSpring, onScroll, stagger } from 'animejs'
import { Droplet, Send } from 'lucide-react'
import Spirit, { MOODS } from './Spirit'
import { Chars, reduced, useInView, useReveal, useMagnetic } from './lib'
import { track } from './config'

const HS = [
  { t: 'Soil moisture', x: 36, y: 26, d: 'A probe reads moisture at root level. When the soil is too dry, the built-in pump waters the plant, with a fixed maximum run time so it can never flood.' },
  { t: 'Bioelectrical signal (experimental)', x: 64, y: 26, d: 'Two electrodes and a separate ESP32 record tiny changes in the plant’s electrical potential. It’s a research experiment, clearly labelled as one, testing whether these signals add anything to the normal sensors. It does not read emotions, pain or thoughts.' },
  { t: 'Companion display', x: 50, y: 47, d: 'A round OLED display with five expressions and a touch sensor, so you can see how the plant is doing without opening the app.' },
  { t: 'Light intensity', x: 22, y: 60, d: 'Measures how much light reaches the plant. If it stays below the level set for your plant’s species, a small grow light switches on.' },
  { t: 'Temperature & humidity', x: 78, y: 60, d: 'Tracks the air around the plant and builds a timestamped history you can look back on in the app.' },
  { t: 'ESP32 hardware', x: 50, y: 78, d: 'An ESP32 board timestamps every reading and sends it to the cloud over Wi-Fi. Your Wi-Fi password stays on the device.' },
]
export function Meet() {
  const r = useReveal(), p = useRef(), [i, setI] = useState(2)
  useEffect(() => {
    if (reduced()) return
    const a = animate(p.current, { opacity: [0, 1], translateY: [16, 0], duration: 700, ease: 'outExpo' })
    const b = animate('.hs.on i', { scale: [1, 2.6], opacity: [.9, 0], duration: 1500, loop: true, ease: 'outQuad' })
    return () => { a.revert(); b.revert() }
  }, [i])
  return (
    <section id="meet" className="meet" data-bg="#080A0B" ref={r}>
      <h2 className="big" data-rv="left">Meet<br />SHIZU</h2>
      <div className="m-grid">
        <div className="m-stage" data-rv="zoom">
          <div className="m-k jp" aria-hidden="true">静</div>
          <div className="m-box"><Spirit />
            {HS.map((h, n) => <button key={h.t} className={'hs' + (n === i ? ' on' : '')} style={{ left: h.x + '%', top: h.y + '%' }} onMouseEnter={() => setI(n)} onFocus={() => setI(n)} onClick={() => setI(n)} aria-label={h.t}><i /></button>)}
          </div>
        </div>
        <div className="m-info" data-rv="right">
          <span className="mono">{String(i + 1).padStart(2, '0')} / 06</span>
          <div ref={p} aria-live="polite"><h3>{HS[i].t}</h3><p>{HS[i].d}</p></div>
          <ul>{HS.map((h, n) => <li key={h.t}><button className={n === i ? 'on' : ''} onClick={() => setI(n)}>{h.t}</button></li>)}</ul>
        </div>
      </div>
    </section>
  )
}

const CAPS = [
  ['Sensing', 'SHIZU observes its environment through connected sensors, monitoring soil moisture, temperature, humidity and light intensity.'],
  ['Listening', 'Our research experiment: do the plant’s own electrical signals add anything measurable to normal environmental sensors? We compare sensors alone against sensors plus bio-signals, and publish what we find. It does not detect emotions, pain or thoughts.'],
  ['Understanding', 'The cloud compares each reading with your plant’s profile and recent history, then sends a care reminder only when something actually needs you.'],
  ['Remembering', 'SHIZU records care activities, milestones and interactions, creating a personalised growth journal.'],
]
const LISTS = {
  2: ['> read     soil · temperature · humidity · light', '> compare  against recent history', '> remind   “The soil is drying. Check on me soon.”'],
  3: ['Watered', 'New growth noticed', 'You said hello'],
}
const WAVE = Array.from({ length: 60 }, (_, k) => `${k * 10},${50 + Math.sin(k * .7) * 14 * Math.sin(k * .13) + Math.sin(k * 2.1) * 6}`).join(' ')
function Viz({ n }) {
  const r = useRef()
  useInView(r, el => {
    if (reduced()) return
    const as = []
    if (n === 0) el.querySelectorAll('i').forEach(i => as.push(animate(i, { width: ['0%', i.dataset.w + '%'], duration: 1800, ease: 'outExpo' })))
    if (n === 1) as.push(animate(el.querySelector('polyline'), { strokeDashoffset: [1, 0], duration: 3200, ease: 'inOutSine' }))
    if (n > 1) as.push(animate(el.querySelectorAll('li'), { opacity: [0, 1], translateX: [-24, 0], delay: stagger(500), duration: 900, ease: 'outExpo' }))
    return { revert: () => as.forEach(a => a.revert()) }
  }, .4)
  return (
    <div ref={r} className="viz">
      {n === 0 && <><div className="v-bars">{[['Soil moisture', 62], ['Temperature', 48], ['Humidity', 71], ['Light', 35]].map(([l, v]) => <div key={l}><span className="mono">{l}</span><b><i data-w={v} style={{ width: v + '%' }} /></b></div>)}</div><p className="mono">Illustrative values</p></>}
      {n === 1 && <><svg viewBox="0 0 600 100" className="v-wave" role="img" aria-label="Illustrative signal trace"><polyline pathLength="1" points={WAVE} /></svg><p className="mono">Simulated trace · experimental</p></>}
      {n > 1 && <ul className={'v-log' + (n === 3 ? ' jr' : '')}>{LISTS[n].map(l => <li key={l}>{l}</li>)}</ul>}
    </div>
  )
}
function Row({ n, t, d }) {
  const r = useReveal()
  return (
    <article className={'cap' + (n % 2 ? ' alt' : '')} ref={r}>
      <div className="cap-n" data-rv="zoom" aria-hidden="true">0{n + 1}</div>
      <div><h3 data-rv="left">{t}</h3><p data-rv="up">{d}</p></div>
      <div data-rv="right"><Viz n={n} /></div>
    </article>
  )
}
export function Caps() {
  const h = useReveal()
  return (
    <section id="beyond" data-bg="#0c1210">
      <header ref={h}><h2 className="big"><Chars text="Beyond what you see" /></h2></header>
      {CAPS.map(([t, d], n) => <Row key={t} n={n} t={t} d={d} />)}
    </section>
  )
}

const MD = {
  happy: 'Every reading is inside the range set for your plant. Nothing to do.',
  curious: 'You touched it, or something new happened, like a fresh reading or a new plant profile.',
  sleepy: 'Idle or night mode. SHIZU dims down and waits for morning.',
  concerned: 'A reading is outside your plant’s range, like dry soil or too little light. Your phone gets an alert too.',
  excited: 'You just looked after your plant: watered it, moved it into the light or logged a milestone.',
}
const ROT = { happy: 0, curious: 5, sleepy: -3, concerned: -5, excited: 3 }
export function Companion() {
  const [m, setM] = useState('happy'), r = useReveal(), s = useRef(), dr = useRef(), tm = useRef()
  useEffect(() => { // water drop you can drag onto SHIZU
    const hit = () => {
      const a = dr.current.getBoundingClientRect(), b = s.current.getBoundingClientRect()
      if (a.right > b.left + b.width * .25 && a.left < b.right - b.width * .25 && a.bottom > b.top + b.height * .2 && a.top < b.bottom - b.height * .3) {
        setM('excited'); clearTimeout(tm.current); tm.current = setTimeout(() => setM('happy'), 2800)
      } else setM('happy')
    }
    const d = createDraggable(dr.current, { container: '#companion', releaseEase: createSpring({ stiffness: 110, damping: 7 }), onGrab: () => setM('curious'), onRelease: hit })
    return () => { d.revert(); clearTimeout(tm.current) }
  }, [])
  useEffect(() => {
    if (reduced()) return
    const a = animate(s.current, { rotate: ROT[m], translateY: m === 'excited' ? [0, -14, 0] : 0, duration: 1000, ease: 'outExpo' })
    const b = animate('.cm-d', { opacity: [0, 1], translateY: [10, 0], duration: 700, ease: 'outExpo' })
    return () => { a.revert(); b.revert() }
  }, [m])
  return (
    <section id="companion" data-bg="#080A0B" ref={r}>
      <div className="comp-g">
        <div className="cm-s" data-rv="zoom"><div ref={s} style={{ height: '100%' }}><Spirit mood={m} /></div></div>
        <div data-rv="right">
          <h2 className="mono">A living companion</h2>
          <p className="cm-n">Each face is a status light with personality. It shows what the sensors say, not what the plant feels.</p>
          <div className="moods" role="radiogroup" aria-label="SHIZU expression">
            {MOODS.map((k, n) => <button key={k} role="radio" aria-checked={m === k} onClick={() => setM(k)}>{k}<span>0{n + 1}</span></button>)}
          </div>
          <p className="cm-d" aria-live="polite">{MD[m]}</p>
          <div className="drop-z"><div ref={dr} className="drop" aria-label="Water drop. Drag it onto SHIZU."><Droplet size={30} aria-hidden="true" /></div><span className="mono">Give it a drink. Drag the drop onto SHIZU.</span></div>
        </div>
      </div>
    </section>
  )
}

export function Wishlist() {
  const r = useReveal(), btn = useMagnetic(), t0 = useRef(Date.now()), w = useRef()
  const [st, setSt] = useState('idle'), [msg, setMsg] = useState(''), [who, setWho] = useState(''), [count, setCount] = useState(null)
  useEffect(() => { // live sign-up counter
    fetch('/api/wishlist').then(r => r.ok ? r.json() : null).then(j => j && typeof j.count === 'number' && setCount(j.count)).catch(() => {})
  }, [])
  useEffect(() => { // the red sun rises up through the page into the signup
    if (reduced()) return
    const a = animate(w.current, { clipPath: ['circle(0% at 50% 100%)', 'circle(145% at 50% 100%)'], ease: 'inOutQuad', autoplay: onScroll({ target: w.current, enter: { target: 'top', container: 'bottom' }, leave: { target: 'top', container: '20%' }, sync: true }) })
    return () => a.revert()
  }, [])
  useEffect(() => {
    if (st !== 'done' || reduced()) return
    const a = animate('.stamp', { scale: [3, 1], opacity: [0, 1], rotate: [-14, -6], duration: 1400, ease: 'outExpo' })
    return () => a.revert()
  }, [st])
  async function submit(e) {
    e.preventDefault(); setSt('sending'); setMsg('')
    const f = Object.fromEntries(new FormData(e.target))
    try {
      const res = await fetch('/api/wishlist', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ ...f, consent: f.consent === 'on', elapsed: Date.now() - t0.current }) })
      const j = await res.json().catch(() => ({}))
      if (res.ok) { setWho(f.name); setSt('done'); setCount(c => c == null ? c : c + 1); track('early_access_signup') } else { setSt('error'); setMsg(j.error || 'Something went wrong. Please try again.') }
    } catch { setSt('error'); setMsg('Could not reach the server. Please try again.') }
  }
  return (
    <section id="wishlist" className="wl" ref={e => { r.current = e; w.current = e }}>
      <h2 className="big" data-rv="left">Bring SHIZU<br />home first.</h2>
      <p className="wl-p" data-rv="up">Join the early access list and you’ll hear first when pre-orders open. No payment, no spam, just one email when it’s your turn.</p>
      {count > 0 && <p className="wl-c mono" data-rv="up" aria-live="polite"><b>{count.toLocaleString()}</b> {count === 1 ? 'person has' : 'people have'} already joined</p>}
      {st === 'done' ? (
        <div className="done" role="status"><div className="stamp jp" aria-hidden="true">静</div><p>You’re on the list, {who}. We’ll email you first.</p></div>
      ) : (
        <form onSubmit={submit} data-rv="up">
          <label className="fld"><span className="mono">Name</span><input name="name" required maxLength={80} autoComplete="name" /></label>
          <label className="fld"><span className="mono">Email</span><input name="email" type="email" required maxLength={254} autoComplete="email" /></label>
          <label className="fld"><span className="mono">What would you grow with it? (optional)</span><textarea name="reason" rows={2} maxLength={500} /></label>
          <input className="hp" name="company" tabIndex={-1} autoComplete="off" aria-hidden="true" />
          <label className="consent"><input type="checkbox" name="consent" required /><span>I agree that Shizu Labs can store my name and email to tell me when pre-orders open. I can ask for them to be deleted at any time. <a href="/privacy">Privacy notice</a></span></label>
          <button ref={btn} className="send" disabled={st === 'sending'}>{st === 'sending' ? 'Saving your spot…' : 'Get early access'} <Send size={16} aria-hidden="true" /></button>
          {st === 'error' && <p className="err" role="alert">{msg}</p>}
        </form>
      )}
    </section>
  )
}
