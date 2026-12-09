import { useEffect, useRef, useState } from 'react'
import { animate, stagger } from 'animejs'
import { Box, Github, Mail, RotateCw, Send } from 'lucide-react'
import { MOODS } from './Spirit'
import { Chars, reduced, useInView, useReveal } from './lib'
import { SITE, track } from './config'

/* ---------- The problem (CS94 report §1.3 and §1.4, team survey §4.4.1) ---------- */
const STATS = [
  [53.7, 'say lack of time to check on their plants is the biggest challenge'],
  [47.6, 'struggle with poor light, temperature or humidity'],
  [41.5, 'forget to water on time'],
  [32.9, 'over- or under-water because they are not sure what the plant needs'],
]
function Stat({ v, t }) {
  const r = useRef()
  useInView(r, el => {
    const b = el.querySelector('b'), o = { n: 0 }
    if (reduced()) return
    return animate(o, { n: v, duration: 1800, ease: 'outExpo', onUpdate: () => { b.textContent = o.n.toFixed(1) + '%' } })
  }, .5)
  return <li ref={r}><b>{v}%</b><span>{t}</span></li>
}
export function Problem() {
  const r = useReveal()
  return (
    <section id="problem" className="problem" data-bg="#0c1210" ref={r}>
      <h2 className="mono" data-rv="up">The problem</h2>
      <p className="pb-lead" data-rv="left">Most houseplants aren’t killed by neglect. They’re killed by <em>guesswork.</em></p>
      <p className="pb-p" data-rv="up">
        Busy people water on a fixed day, check the leaves now and then, and hope. But a plant’s needs change with
        the soil, the light, the temperature and the season, and by the time the leaves droop, the damage is done.
        Fixed routines and a quick look don’t tell you what your plant is actually going through.
      </p>
      <ul className="stats" data-rv="up">{STATS.map(([v, t]) => <Stat key={t} v={v} t={t} />)}</ul>
      <p className="mono pb-src" data-rv="up">Shizu Labs survey of 82 indoor-plant owners in Sri Lanka, mostly desk workers and university students, 2026.</p>
      <p className="pb-sol" data-rv="up">
        <b>SHIZU fixes the guesswork.</b> It reads the soil and the air around the clock, compares them with what
        <i> your</i> plant needs, waters it when it’s dry, and shows you how things are going with a face you can read at a glance.
      </p>
    </section>
  )
}

/* ---------- The real prototype: 3D model (model-viewer) + gallery ---------- */
const MV_SRC = 'https://ajax.googleapis.com/ajax/libs/model-viewer/4.0.0/model-viewer.min.js'
let mvLoad
const loadMV = () => mvLoad || (mvLoad = new Promise((ok, no) => {
  if (customElements.get('model-viewer')) return ok()
  const s = document.createElement('script'); s.type = 'module'; s.src = MV_SRC
  s.onerror = no; document.head.appendChild(s)
  customElements.whenDefined('model-viewer').then(ok)
  setTimeout(() => no(new Error('timeout')), 15000)
}))

// App screens exported from Figma: drop PNG/JPG/WebP files into src/screens/ (e.g. 05_Home_dashboard.png)
// and they appear in the gallery automatically, sorted by file name.
const SCREENS = Object.entries(import.meta.glob('./screens/*.{png,jpg,jpeg,webp}', { eager: true, query: '?url', import: 'default' }))
  .sort(([a], [b]) => a.localeCompare(b))
  .map(([p, src]) => ({ src, alt: 'SHIZU app prototype: ' + p.split('/').pop().replace(/\.\w+$/, '').replace(/^\d+\w?_/, '').replace(/[_-]+/g, ' ') }))

const RENDERS = [
  ['render-studio', 'SHIZU-01 prototype, three-quarter view'],
  ['render-front', 'SHIZU-01 front view with the round OLED face'],
  ['render-side', 'SHIZU-01 side view showing the speaker grille'],
  ['render-back', 'SHIZU-01 back view with USB-C port and water-level window'],
]
const PARTS = [
  ['Round OLED face', 'Shows SHIZU’s five expressions and visual alerts.'],
  ['Touch pad', 'Left side. Tap it and SHIZU reacts.'],
  ['LED ring', 'Glows crimson when something needs you.'],
  ['Bio-signal electrodes', 'Two pins in the soil for the experimental plant-signal study.'],
  ['Water window + USB-C', 'Back panel: reservoir level and 5 V power.'],
  ['Weighted base', 'Holds the water reservoir and the pump.'],
]

export function Prototype() {
  const r = useReveal(), host = useRef(), mv = useRef(), [ok, setOk] = useState(null), [mood, setMood] = useState('happy'), tex = useRef({})
  useInView(host, () => { loadMV().then(() => setOk(true), () => setOk(false)) }, .05)
  useEffect(() => { // swap only the face texture; fall back to the per-mood GLB if that fails
    const el = mv.current; if (!ok || !el) return
    let dead = false
    const apply = async () => {
      try {
        const mat = el.model && el.model.getMaterialByName('glass_face')
        if (!mat) throw new Error('no material')
        tex.current[mood] = tex.current[mood] || await el.createTexture(`/model/face-${mood}.png`)
        if (!dead) mat.pbrMetallicRoughness.baseColorTexture.setTexture(tex.current[mood])
      } catch { if (!dead) el.src = `/model/shizu-01-${mood}.glb` }
    }
    if (el.loaded) apply(); else el.addEventListener('load', apply, { once: true })
    return () => { dead = true; el.removeEventListener('load', apply) }
  }, [mood, ok])
  return (
    <section id="prototype" className="proto" data-bg="#080A0B" ref={r}>
      <h2 className="big" data-rv="left">The real<br />SHIZU-01</h2>
      <p className="pr-p" data-rv="up">This is our working prototype design, modelled at full size: 128 mm wide and 181 mm tall. Drag to turn it, pinch or scroll to zoom, and switch its face.</p>
      <div className="pr-grid">
        <div className="pr-stage" ref={host} data-rv="zoom">
          {ok
            ? <model-viewer ref={mv} src="/model/shizu-01-happy.glb" poster="/model/poster.webp" alt="Interactive 3D model of the SHIZU-01 smart pot" camera-controls="" auto-rotate="" auto-rotate-delay="1500" rotation-per-second="18deg" interaction-prompt="auto" shadow-intensity="1" exposure="1.05" camera-orbit="25deg 78deg auto" ar="" ar-modes="webxr scene-viewer quick-look" touch-action="pan-y" loading="eager" style={{ width: '100%', height: '100%', background: 'transparent' }}>
                <button slot="ar-button" className="pr-ar"><Box size={16} aria-hidden="true" /> View in your room</button>
              </model-viewer>
            : <img src="/model/poster.webp" alt="SHIZU-01 smart pot prototype render" width="900" height="1100" />}
          <span className="mono pr-hint" aria-hidden="true"><RotateCw size={12} /> {ok === false ? 'Rendered view' : '3D · drag to rotate'}</span>
        </div>
        <div data-rv="right">
          <div className="pr-moods" role="radiogroup" aria-label="Prototype face">
            {MOODS.map(k => <button key={k} role="radio" aria-checked={mood === k} onClick={() => setMood(k)}>{k}</button>)}
          </div>
          <ul className="parts-l">{PARTS.map(([t, d]) => <li key={t}><b>{t}</b><span>{d}</span></li>)}</ul>
        </div>
      </div>
      <div className="gal" data-rv="up">
        {RENDERS.map(([f, a]) => <picture key={f}><source srcSet={`/img/${f}.webp`} type="image/webp" /><img src={`/img/${f}.jpg`} alt={a} loading="lazy" width="720" height="880" /></picture>)}
      </div>
      <picture className="moods-row" data-rv="up"><source srcSet="/img/render-moods.webp" type="image/webp" /><img src="/img/render-moods.jpg" alt="The five SHIZU expressions on the prototype: happy, curious, sleepy, concerned and excited" loading="lazy" width="1600" height="431" /></picture>
      {SCREENS.length > 0 && <>
        <h3 className="mono pr-app">The SHIZU app · Figma prototype</h3>
        <div className="screens">{SCREENS.map(s => <img key={s.src} src={s.src} alt={s.alt} loading="lazy" />)}</div>
      </>}
    </section>
  )
}

/* ---------- Team (CS94 report §3.4) ---------- */
const TEAM = [
  ['Dulansa Manamperi', 'Product Owner', 'Backend, database and cloud APIs', 'DM', '/team/dulansa.webp'],
  ['Rashmi Kalpage', 'Scrum Master', 'ESP32 firmware, sensors and hardware testing', 'RK', '/team/rashmi.webp'],
  ['Nethnu Bulathsinghala', 'Technical Lead', 'System architecture and IoT integration', 'NB', '/team/nethnu.webp'],
  ['Gayathmi Udanya', 'Data, ML & Bio-signal Lead', 'Plant bioelectrical signals and experiments', 'GU', '/team/gayathmi.webp'],
  ['Kulith Silva', 'UI/UX & Companion Lead', 'Flutter app, Figma prototype and SHIZU’s faces', 'KS', '/team/kulith.webp'],
]
export function Team() {
  const r = useRef()
  useInView(r, el => reduced() ? null : animate(el.querySelectorAll('.tm'), { opacity: [0, 1], translateY: [40, 0], delay: stagger(120), duration: 1200, ease: 'outExpo' }), .2)
  return (
    <section id="team" className="team" data-bg="#101B17" ref={r}>
      <header><h2 className="big"><Chars text="The team" /></h2>
        <p className="tm-p">We’re Shizu Labs (team CS94), five computing students at IIT Sri Lanka building SHIZU as our Agile Team Project with the University of Westminster.</p></header>
      <ul className="tm-g">{TEAM.map(([n, role, d, i, img]) => (
        <li className="tm" key={n}><div className="tm-a"><span aria-hidden="true">{i}</span>{img && <img src={img} alt={`Portrait of ${n}`} width="480" height="480" loading="lazy" decoding="async" onError={e => e.currentTarget.remove()} />}</div><h3>{n}</h3><p className="tm-r">{role}</p><p className="tm-d">{d}</p></li>
      ))}</ul>
    </section>
  )
}

/* ---------- Contact ---------- */
export function Contact() {
  const r = useReveal(), [st, setSt] = useState('idle'), [msg, setMsg] = useState('')

  //runs when the customer clicks the button 
  function submit(e) {
    e.preventDefault() //stops the page from reloading 
    setMsg('') //clears any old error message

    //collect what the customer typed: f.name, f.email and f.message
    const f = Object.fromEntries(new FormData(e.target))

    //spam detection - to check for bots, who filled the hidden "company" box 
    if (f.company) return 

    //safety check - if no email is set up in config.js, an error will pop up 
    if (!SITE.email){
      setSt('error')
      setMsg('Our email address is not set up yet. Please try again later.')
      return
    }

    //tidying up the entered values 
    const name= String(f.name || '').trim()
    const email = String (f.email || '').trim()
    const message = String (f.message || '').trim()

    //makes the text safe to  be put inside a link 
    const subject = encodeURIComponent (`Website message from ${name}`)
    const body = encodeURIComponent(`Name: ${name}\nEmail: ${email}\n\n${message}`)

    //opening the customer's email app
    //with TO:, SUBJECT: and MESSAGE filled in 
    window.location.href = `mailto:${SITE.email}?subject=${subject}&body=${body}`

    setSt('done') //switches the form to a thank you message 
    track('contact')
  }

  const socials = Object.entries(SITE.social).filter(([, u]) => u)
  return (
    <section id="contact" className="contact" data-bg="#080A0B" ref={r}>
      <h2 className="big" data-rv="left">Say hello</h2>
      <div className="ct-g">
        <div data-rv="up">
          <p className="ct-p">Questions, feedback, want to test the prototype or work with us? Send us a message and the team will get back to you.</p>
          <ul className="ct-l">
            {SITE.email && <li><a href={`mailto:${SITE.email}`}><Mail size={18} aria-hidden="true" /> {SITE.email}</a></li>}
            {socials.map(([k, u]) => <li key={k}><a href={u} target="_blank" rel="noopener">{k[0].toUpperCase() + k.slice(1)}</a></li>)}
          </ul>
        </div>
        {st === 'done'
          ? <p className="done-m" role="status">Your email app should have opened with your message ready. Press send there to reach the team. If nothing opened, email us directly at {SITE.email}.</p> //making sure they know to click SEND 

          : <form onSubmit={submit} data-rv="up">
              <label className="fld"><span className="mono">Name</span><input name="name" required maxLength={80} autoComplete="name" /></label>
              <label className="fld"><span className="mono">Email</span><input name="email" type="email" required maxLength={254} autoComplete="email" /></label>
              <label className="fld"><span className="mono">Message</span><textarea name="message" rows={3} required maxLength={2000} /></label>
              <input className="hp" name="company" tabIndex={-1} autoComplete="off" aria-hidden="true" />

              <p className="fine">This opens your email app with your message ready to send. See our <a href="/privacy">privacy notice</a>.</p>

              <button className="send">Open email <Send size={16} aria-hidden="true" /></button>

              {st === 'error' && <p className="err" role="alert">{msg}</p>}
            </form>}
      </div>
    </section>
  )
}
