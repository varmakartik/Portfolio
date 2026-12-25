import { useEffect, useState } from 'react'
import { Check, Minus, Play, Plus, Square } from 'lucide-react'
import './screens.css'

const rupees = value => `₹${Math.round(value).toLocaleString('en-IN')}`

function Choice({ label, options, value, onChange }) {
  return <div className="ds-choice" role="group" aria-label={label}>{options.map(option => <button key={option} type="button" aria-pressed={value === option} onClick={() => onChange(option)}>{option}</button>)}</div>
}

const trains = {
  Fast: [{ to: 'Virar', time: '6:42', wait: 3, platform: 4, seats: [5, 6] }, { to: 'Borivali', time: '6:49', wait: 10, platform: 4, seats: [2, 11] }, { to: 'Bhayandar', time: '6:55', wait: 16, platform: 5, seats: [8] }],
  Slow: [{ to: 'Andheri', time: '6:40', wait: 1, platform: 1, seats: [3, 9] }, { to: 'Goregaon', time: '6:44', wait: 5, platform: 1, seats: [1, 2, 12] }, { to: 'Borivali', time: '6:52', wait: 13, platform: 2, seats: [7] }],
}
function Platform() {
  const [speed, setSpeed] = useState('Fast')
  const [picked, setPicked] = useState(0)
  const train = trains[speed][picked]
  return <div className="ds ds-platform">
    <header><strong>Dadar</strong><span lang="hi">दादर</span></header>
    <Choice label="Train type" options={['Fast', 'Slow']} value={speed} onChange={value => { setSpeed(value); setPicked(0) }} />
    <div className="platform-next" aria-live="polite"><p><b>{train.wait}</b> min</p><div><strong>{train.to}</strong><span>Platform {train.platform}</span></div></div>
    <div className="platform-coaches"><p>Most space: coach {train.seats.join(' and ')}</p><div aria-hidden="true">{Array.from({ length: 12 }, (_, i) => <i key={i} className={train.seats.includes(i + 1) ? 'has-space' : ''}>{i + 1}</i>)}</div></div>
    <ul>{trains[speed].map((item, index) => <li key={item.time}><button type="button" aria-pressed={index === picked} onClick={() => setPicked(index)}><span>{item.time}</span><strong>{item.to}</strong><span>{item.wait} min</span></button></li>)}</ul>
  </div>
}

const stockItems = [['Cotton shirt', 1299], ['Linen kurta', 1850], ['Canvas belt', 449], ['Crew socks', 249], ['Denim jacket', 2799], ['Silk scarf', 899]]
function Counter() {
  const [cart, setCart] = useState({ 0: 1, 3: 2 })
  const [paid, setPaid] = useState(false)
  const change = (index, by) => setCart(current => ({ ...current, [index]: Math.max(0, (current[index] || 0) + by) }))
  const lines = stockItems.map(([name, price], index) => ({ name, price, index, count: cart[index] || 0 })).filter(line => line.count)
  const total = lines.reduce((sum, line) => sum + line.price * line.count, 0)
  return <div className="ds ds-counter">
    <div className="counter-items"><h4>Add items</h4><div>{stockItems.map(([name, price], index) => <button key={name} type="button" disabled={paid} onClick={() => change(index, 1)}><strong>{name}</strong><span>{rupees(price)}</span></button>)}</div></div>
    <div className="counter-bill">
      {paid ? <div className="counter-paid" role="status"><span><Check size={28} aria-hidden="true" /></span><strong>{rupees(total)} paid</strong><p>Receipt sent to the customer.</p><button type="button" onClick={() => { setCart({}); setPaid(false) }}>New bill</button></div> : <>
        <h4>Bill</h4>
        {lines.length ? <ul>{lines.map(line => <li key={line.name}><div><strong>{line.name}</strong><span>{rupees(line.price * line.count)}</span></div><div className="counter-qty"><button type="button" aria-label={`Remove one ${line.name}`} onClick={() => change(line.index, -1)}><Minus size={15} /></button><span>{line.count}</span><button type="button" aria-label={`Add one ${line.name}`} onClick={() => change(line.index, 1)}><Plus size={15} /></button></div></li>)}</ul> : <p className="counter-empty">Tap an item to start a bill.</p>}
        <button type="button" className="counter-charge" disabled={!total} onClick={() => setPaid(true)}>{total ? `Take ${rupees(total)}` : 'No items yet'}</button>
      </>}
    </div>
  </div>
}

const meals = [['Mon', 'Rajma, jeera rice'], ['Tue', 'Bhindi, two rotis'], ['Wed', 'Chole, kulcha'], ['Thu', 'Aloo gobi, dal'], ['Fri', 'Veg pulao, raita']]
function Dabba() {
  const [skipped, setSkipped] = useState(['Wed'])
  const price = 120
  return <div className="ds ds-dabba">
    <header><p>This week</p><strong aria-live="polite">{rupees((meals.length - skipped.length) * price)}</strong><span>{skipped.length ? `${rupees(skipped.length * price)} credited for ${skipped.length} skipped ${skipped.length === 1 ? 'day' : 'days'}` : 'Lunch every weekday'}</span></header>
    <ul>{meals.map(([day, meal]) => { const on = !skipped.includes(day); return <li key={day} className={on ? '' : 'is-skipped'}><b>{day}</b><span>{on ? meal : 'Skipped'}</span><button type="button" role="switch" aria-checked={on} aria-label={`Lunch on ${day}`} onClick={() => setSkipped(on ? [...skipped, day] : skipped.filter(item => item !== day))}><i /></button></li> })}</ul>
    <p className="dabba-note">Change any day until 9 pm the night before.</p>
  </div>
}

function Token() {
  const [size, setSize] = useState('Standard')
  const [out, setOut] = useState(false)
  return <div className={`ds ds-token ${size === 'Larger' ? 'is-larger' : ''}`}>
    <Choice label="Text size" options={['Standard', 'Larger']} value={size} onChange={setSize} />
    <div className="token-number"><p>Your token</p><strong>27</strong></div>
    <div className="token-status" role="status">{out ? <><h4>Your place is held</h4><p>We’ll message you when two people are left.</p></> : <><h4>4 people before you</h4><p>About 20 minutes. Dr. Rao is seeing token 23.</p></>}</div>
    <button type="button" onClick={() => setOut(!out)}>{out ? 'I’m back' : 'Step out for a while'}</button>
  </div>
}

const godown = [['Basmati rice, 25 kg', 14, 3], ['Sunflower oil, 15 L', 62, 21], ['Toor dal, 30 kg', 9, 2], ['Sugar, 50 kg', 48, 18], ['Tea, 5 kg', 11, 5], ['Wheat flour, 25 kg', 95, 26]]
function Godown() {
  const [view, setView] = useState('All stock')
  const [ordered, setOrdered] = useState([])
  const rows = godown.filter(row => view === 'All stock' || row[2] <= 5)
  return <div className="ds ds-godown">
    <header><h4>{godown.filter(row => row[2] <= 5 && !ordered.includes(row[0])).length} items need reordering</h4><Choice label="Show" options={['All stock', 'Low stock']} value={view} onChange={setView} /></header>
    <table><thead><tr><th scope="col">Item</th><th scope="col">Units</th><th scope="col">Days left</th><th scope="col"><span className="sr-only">Action</span></th></tr></thead>
      <tbody>{rows.map(([name, units, days]) => <tr key={name} className={days <= 5 ? 'is-low' : ''}><th scope="row">{name}</th><td>{units}</td><td><span className="godown-days"><b>{days}</b><i style={{ '--days': days / 30 }} aria-hidden="true" /></span></td><td>{ordered.includes(name) ? <span className="godown-done"><Check size={14} aria-hidden="true" />Ordered</span> : days <= 5 ? <button type="button" aria-label={`Reorder ${name}`} onClick={() => setOrdered([...ordered, name])}>Reorder</button> : null}</td></tr>)}</tbody></table>
  </div>
}

const rain = [2, 1, 3, 9, 16, 22, 18, 8, 3, 1, 5, 14, 20, 12]
function Baarish() {
  const [hour, setHour] = useState(3)
  const amount = rain[hour]
  const clock = value => `${(value + 7) % 12 || 12} ${value + 7 < 12 ? 'am' : 'pm'}`
  const next = rain.findIndex((value, index) => index > hour && value <= 3)
  const advice = amount <= 3 ? 'Good time to leave' : amount <= 12 ? 'Take the umbrella' : 'Stay in if you can'
  return <div className="ds ds-baarish">
    <header><span>Andheri</span><span>{clock(hour)}</span></header>
    <div className="baarish-advice" aria-live="polite"><strong>{advice}</strong><p>{amount} mm of rain this hour.{amount > 3 && next > 0 ? ` It eases around ${clock(next)}.` : ''}</p></div>
    <div className="baarish-strip"><div aria-hidden="true">{rain.map((value, index) => <i key={index} className={index === hour ? 'is-now' : ''} style={{ height: `${8 + value * 4}%` }} />)}</div>
      <input type="range" min="0" max={rain.length - 1} value={hour} aria-label="Hour of the day" aria-valuetext={clock(hour)} onChange={event => setHour(Number(event.target.value))} /><p><span>7 am</span><span>8 pm</span></p></div>
  </div>
}

const friends = ['Asha', 'Dev', 'Meera', 'Zoya']
const dishes = [['Paneer tikka', 420], ['Biryani', 680], ['Gulab jamun', 240]]
function Hisaab() {
  const [shares, setShares] = useState([[0, 1, 2, 3], [0, 1, 3], [1, 2]])
  const toggle = (dish, person) => setShares(current => current.map((people, index) => index !== dish ? people : people.includes(person) ? (people.length > 1 ? people.filter(item => item !== person) : people) : [...people, person]))
  const owes = friends.map((_, person) => dishes.reduce((sum, [, price], dish) => sum + (shares[dish].includes(person) ? price / shares[dish].length : 0), 0))
  return <div className="ds ds-hisaab">
    <header><h4>Friday dinner</h4><span>{rupees(1340)}</span></header>
    <ul className="hisaab-dishes">{dishes.map(([name, price], dish) => <li key={name}><p><strong>{name}</strong><span>{rupees(price)}</span></p><div role="group" aria-label={`Who had ${name}`}>{friends.map((friend, person) => <button key={friend} type="button" aria-pressed={shares[dish].includes(person)} aria-label={friend} onClick={() => toggle(dish, person)}>{friend[0]}</button>)}</div></li>)}</ul>
    <dl aria-live="polite">{friends.map((friend, person) => <div key={friend}><dt>{friend}</dt><dd>{rupees(owes[person])}</dd></div>)}</dl>
  </div>
}

function Chutti() {
  const [days, setDays] = useState([4, 5])
  const [sent, setSent] = useState(false)
  const holiday = 15, away = [11, 12], balance = 9
  const toggle = day => {
    setSent(false)
    setDays(current => current.includes(day) ? current.filter(item => item !== day) : current.length < balance ? [...current, day].sort((a, b) => a - b) : current)
  }
  const clash = days.filter(day => away.includes(day))
  return <div className="ds ds-chutti">
    <div className="chutti-month"><h4>March</h4><div className="chutti-week" aria-hidden="true">{['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'].map(day => <span key={day}>{day}</span>)}</div>
      <div className="chutti-days">{Array.from({ length: 31 }, (_, i) => i + 1).map(day => <button key={day} type="button" disabled={day % 7 === 6 || day % 7 === 0 || day === holiday} aria-pressed={days.includes(day)} aria-label={`${day} March${away.includes(day) ? ', Nikhil is away' : day === holiday ? ', public holiday' : ''}`} onClick={() => toggle(day)}>{day}{away.includes(day) && <i aria-hidden="true" />}</button>)}</div>
      <p className="chutti-key"><i aria-hidden="true" /> A teammate is away. The 15th is a public holiday.</p></div>
    <div className="chutti-request" aria-live="polite"><p><strong>{days.length}</strong> {days.length === 1 ? 'day' : 'days'} selected</p><p>{balance - days.length} of {balance} days left after this</p>
      {clash.length > 0 && <p className="chutti-clash">Nikhil is also away on {clash.join(' and ')} March. Your manager will be asked to check cover.</p>}
      <button type="button" disabled={!days.length || sent} onClick={() => setSent(true)}>{sent ? 'Request sent' : 'Send request'}</button></div>
  </div>
}

const poems = [
  { hi: ['बुरा जो देखन मैं चला,', 'बुरा न मिलिया कोय।', 'जो दिल खोजा आपना,', 'मुझसे बुरा न कोय॥'], en: ['I went to look for the wicked', 'and found no one to blame.', 'Then I searched my own heart', 'and none was worse than me.'] },
  { hi: ['काल करे सो आज कर,', 'आज करे सो अब।', 'पल में प्रलय होएगी,', 'बहुरि करेगा कब॥'], en: ['Do tomorrow’s work today,', 'and today’s work now.', 'The end could come in a moment.', 'When will you do it then?'] },
]
function Padho() {
  const [language, setLanguage] = useState('Both')
  const [page, setPage] = useState(0)
  return <div className="ds ds-padho">
    <header><span>Kabir</span><Choice label="Language" options={['हिन्दी', 'Both', 'English']} value={language} onChange={setLanguage} /></header>
    <div className={`padho-poem ${language === 'Both' ? 'is-both' : ''}`}>
      {language !== 'English' && <p lang="hi">{poems[page].hi.map(line => <span key={line}>{line}</span>)}</p>}
      {language !== 'हिन्दी' && <p>{poems[page].en.map(line => <span key={line}>{line}</span>)}</p>}
    </div>
    <footer><span>{page + 1} of {poems.length}</span><button type="button" onClick={() => setPage((page + 1) % poems.length)}>Turn the page</button></footer>
  </div>
}

const bols = ['Dha', 'Dhin', 'Dhin', 'Dha', 'Dha', 'Dhin', 'Dhin', 'Dha', 'Dha', 'Tin', 'Tin', 'Ta', 'Ta', 'Dhin', 'Dhin', 'Dha']
function Riyaz() {
  const [playing, setPlaying] = useState(false)
  const [beat, setBeat] = useState(0)
  const [tempo, setTempo] = useState(90)
  useEffect(() => {
    if (!playing) return
    const timer = setInterval(() => setBeat(current => (current + 1) % 16), 60000 / tempo)
    return () => clearInterval(timer)
  }, [playing, tempo])
  return <div className="ds ds-riyaz">
    <h4>Teental</h4>
    <div className="riyaz-circle"><div aria-hidden="true">{bols.map((_, index) => <i key={index} className={`${index === beat ? 'is-now' : ''} ${index % 4 === 0 ? 'is-strong' : ''}`} style={{ '--turn': `${index * 22.5}deg` }} />)}</div><p><strong>{bols[beat]}</strong><span>{beat === 0 ? 'Sam' : `Beat ${beat + 1}`}</span></p></div>
    <label><span>Tempo</span><span>{tempo} beats a minute</span><input type="range" min="40" max="200" step="5" value={tempo} onChange={event => setTempo(Number(event.target.value))} /></label>
    <button type="button" onClick={() => { setPlaying(!playing); if (!playing) setBeat(0) }}>{playing ? <Square size={16} aria-hidden="true" /> : <Play size={16} aria-hidden="true" />}{playing ? 'Stop' : 'Start practice'}</button>
  </div>
}

const screens = { platform: Platform, counter: Counter, dabba: Dabba, token: Token, godown: Godown, baarish: Baarish, hisaab: Hisaab, chutti: Chutti, padho: Padho, riyaz: Riyaz }

export default function DesignScreen({ slug }) {
  const Screen = screens[slug]
  return <Screen />
}
