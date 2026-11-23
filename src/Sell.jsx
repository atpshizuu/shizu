import { useReveal } from './lib'
import { Chars } from './lib'

const WHY = [
  ['It tells you before it’s too late', 'Soil moisture, light, temperature and humidity are read around the clock and checked against your plant’s own profile, not a fixed schedule. When something drifts, SHIZU’s face changes and the app sends you an alert.'],
  ['It looks after itself', 'A small pump waters the plant when the soil is too dry, and a grow light switches on when light stays too low. Pick your plant’s species once and the thresholds are set for you.'],
  ['It’s good company on your desk', 'Touch it and it reacts. It also runs study timers, break reminders, basic alarms and a clock, and nudges you to take a short break with your plant.'],
]
export function Why() {
  const h = useReveal()
  return (
    <section id="why" data-bg="#101B17">
      <header ref={h}><h2 className="big"><Chars text="A plant that talks back" /></h2></header>
      <div className="why">
        {WHY.map(([t, d], n) => <WhyRow key={t} n={n} t={t} d={d} />)}
      </div>
    </section>
  )
}
function WhyRow({ n, t, d }) {
  const r = useReveal()
  return <article ref={r}><h3 data-rv="left">{t}</h3><p data-rv="up">{d}</p></article>
}

const INC = [
  ['Self-watering', 'Pump, soil probe and thresholds you control.'],
  ['Grow light', 'Switches on when light stays below what your plant needs.'],
  ['Desk companion', 'Study timer, break reminders, alarms and a clock on the face.'],
  ['Mobile app', 'Live readings, alerts, history and settings for every plant.'],
  ['Four senses', 'Soil moisture, temperature, humidity and light, read by an ESP32.'],
  ['Expressive face', 'Round OLED display with five expressions, touch response and visual alerts.'],
  ['Plant profiles', 'Pick your species and get care ranges and reminders made for it.'],
  ['Journal & history', 'Readings, watering and milestones in one timeline in the app.'],
]
export function Includes() {
  const h = useReveal()
  return (
    <section id="inside" data-bg="#0a100d">
      <header ref={h}><h2 className="big"><Chars text="All of it, built in" /></h2></header>
      <div className="inc">{INC.map(([t, d]) => <div key={t}><h3>{t}</h3><p>{d}</p></div>)}</div>
    </section>
  )
}

const FAQ = [
  ['When can I buy one?', 'SHIZU is still being built. We’re developing and testing the prototype during 2026–27. The early access list gets first notice when pre-orders open, and we’re not promising a date until it’s real.'],
  ['How much will it cost?', 'The price isn’t set yet. Joining the list costs nothing and doesn’t commit you to buying.'],
  ['Does it need Wi-Fi?', 'The pot, sensors, pump and face work on the device itself. Wi-Fi adds the app, alerts, history and plant-specific advice. Your Wi-Fi password is stored only on the device, never in the cloud.'],
  ['Can it read my plant’s feelings?', 'No. The bioelectrical sensing is a research experiment, clearly labelled as experimental and treated as data only. SHIZU’s faces show sensor readings, not emotions, and it doesn’t detect pain, thoughts or diseases.'],
  ['Does it listen to me or watch me?', 'No. There is no camera and no microphone in SHIZU.'],
  ['What happens to my data?', 'We collect only what each feature needs. You can export or delete your plant history and account at any time, and we answer data requests within one month. Read the privacy notice for details.'],
  ['Which plants does it work with?', 'Common indoor plants. You pick the species in the app and SHIZU uses that profile’s care ranges. It won’t suit every plant or every growing setup.'],
]
export function Faq() {
  const h = useReveal()
  return (
    <section id="faq" data-bg="#080A0B">
      <header ref={h}><h2 className="big"><Chars text="Good to know" /></h2></header>
      <div className="faq">{FAQ.map(([q, a]) => <details key={q}><summary>{q}</summary><p>{a}{q.startsWith('What happens') && <> <a href="/privacy">Privacy notice</a></>}</p></details>)}</div>
    </section>
  )
}
