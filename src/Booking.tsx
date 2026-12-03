import * as m from 'motion/react-m'
import { useCallback, useRef, useState } from 'react'
import type { FormEvent } from 'react'
import { Link, useSearchParams } from 'react-router-dom'
import { AnimatePresence } from 'motion/react'
import { Check, CircleCheck, UsersRound } from 'lucide-react'
import { Crest, Photo, ease } from './components'
import { euros, experiences, rooms } from './data'
import type { Room } from './data'

const day = 86_400_000
const dateFormat = new Intl.DateTimeFormat('en-GB', { day: 'numeric', month: 'short', year: 'numeric', timeZone: 'UTC' })
const today = () => {
  const now = new Date()
  return `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, '0')}-${String(now.getDate()).padStart(2, '0')}`
}
const dateValue = (value: string) => /^\d{4}-\d{2}-\d{2}$/.test(value) ? Date.parse(`${value}T00:00:00Z`) : NaN
const followingDay = (value: string) => new Date(dateValue(value) + day).toISOString().slice(0, 10)
const formatDate = (value: string) => value ? dateFormat.format(dateValue(value)) : 'Choose a date'
const counts = [0, 1, 2, 3, 4, 5, 6]
const steps = ['Your stay', 'Review', 'Confirmation']
type RequiredField = 'checkIn' | 'checkOut' | 'room'

export default function Booking() {
  const [params] = useSearchParams()
  const initialRoom = rooms.find(room => room.id === params.get('room'))
  const initialExperience = experiences.find(item => item.id === params.get('experience'))
  const [roomId, setRoomId] = useState(initialRoom?.id ?? '')
  const [checkIn, setCheckIn] = useState('')
  const [checkOut, setCheckOut] = useState('')
  const [adults, setAdults] = useState(2)
  const [children, setChildren] = useState(0)
  const [extras, setExtras] = useState<string[]>(initialExperience ? [initialExperience.id] : [])
  const [touched, setTouched] = useState<RequiredField[]>([])
  const [step, setStep] = useState(0)
  const [reference, setReference] = useState('')
  const [cancelled, setCancelled] = useState(false)
  const stepHeading = useRef<HTMLHeadingElement>(null)
  const dateInRef = useRef<HTMLInputElement>(null)
  const dateOutRef = useRef<HTMLInputElement>(null)
  const roomRef = useRef<HTMLSelectElement>(null)
  const focusNextStep = useRef(false)

  const earliest = today()
  const hasValidCheckIn = Number.isFinite(dateValue(checkIn)) && checkIn >= earliest
  const earliestOut = hasValidCheckIn ? followingDay(checkIn) : followingDay(earliest)
  const nights = hasValidCheckIn && Number.isFinite(dateValue(checkOut)) && checkOut >= earliestOut
    ? (dateValue(checkOut) - dateValue(checkIn)) / day : 0
  const guests = adults + children
  const room = rooms.find(item => item.id === roomId)
  const selectedExtras = experiences.filter(item => extras.includes(item.id))
  const extrasTotal = selectedExtras.reduce((total, item) => total + item.price, 0)
  const roomTotal = (room?.rate ?? 0) * nights
  const complete = Boolean(room && nights && guests <= room.capacity)
  const total = roomTotal + extrasTotal
  const errors = {
    checkIn: hasValidCheckIn ? '' : checkIn ? 'Check-in must be today or later.' : 'Choose a check-in date.',
    checkOut: nights ? '' : checkOut ? 'Check-out must be after check-in.' : 'Choose a check-out date.',
    room: room ? guests > room.capacity ? `${room.name} sleeps up to ${room.capacity}. Choose a larger room or reduce the number of guests.` : '' : 'Choose an accommodation.',
  }

  const assignStepHeading = useCallback((heading: HTMLHeadingElement | null) => {
    stepHeading.current = heading
    if (heading && focusNextStep.current) {
      focusNextStep.current = false
      heading.focus({ preventScroll: true })
      heading.scrollIntoView({ block: 'start' })
    }
  }, [])

  function goToStep(next: number) {
    focusNextStep.current = true
    setStep(next)
  }

  function markTouched(field: RequiredField) {
    setTouched(fields => fields.includes(field) ? fields : [...fields, field])
  }

  function review(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    if (!complete) {
      setTouched(['checkIn', 'checkOut', 'room'])
      if (errors.checkIn) dateInRef.current?.focus()
      else if (errors.checkOut) dateOutRef.current?.focus()
      else roomRef.current?.focus()
      return
    }
    goToStep(1)
  }

  function reset(wasCancelled: boolean) {
    setRoomId('')
    setCheckIn('')
    setCheckOut('')
    setAdults(2)
    setChildren(0)
    setExtras([])
    setTouched([])
    setReference('')
    if (step !== 0) goToStep(0)
    setCancelled(wasCancelled)
    if (step === 0) {
      stepHeading.current?.focus()
      stepHeading.current?.scrollIntoView({ block: 'start' })
    }
  }

  function confirm() {
    if (!complete) { goToStep(0); return }
    const id = new Uint32Array(1)
    crypto.getRandomValues(id)
    setReference(`VA-${id[0].toString(36).toUpperCase().padStart(7, '0')}`)
    goToStep(2)
  }

  const errorsShown = {
    checkIn: touched.includes('checkIn') && Boolean(errors.checkIn),
    checkOut: (touched.includes('checkOut') || Boolean(checkOut)) && Boolean(errors.checkOut),
    room: (touched.includes('room') || Boolean(room)) && Boolean(errors.room),
  }

  return <section className="booking">
    <div className="booking-top dark"><div className="wrap"><Crest />
      <p className="eyebrow">Simulated reservations &amp; availability</p><h1>Plan <em>your stay.</em></h1>
      <p>Choose your dates, a place to stay and how you’d like to spend your time on Como.</p></div></div>
    <div className="wrap booking-body">
      <ol className="booking-steps" aria-label="Reservation progress">{steps.map((name, index) => <li key={name} aria-current={index === step ? 'step' : undefined} data-completed={index < step}>
        <span>{index < step ? <Check size={15} aria-label="Completed" /> : index + 1}</span>{name}</li>)}</ol>
      {cancelled && <p className="booking-notice" role="status">Your demonstration reservation was cancelled. You can plan a new stay below.</p>}
      <div className="booking-grid">
        <div className="booking-form">
          <AnimatePresence mode="wait" initial={false}>
            <m.div key={step} initial={{ opacity: 0, y: 7 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} transition={{ duration: .22, ease }}>
              {step === 0 && <form onSubmit={review} noValidate>
                <h2 tabIndex={-1} ref={assignStepHeading}>Your dates &amp; guests</h2>
                <div className="fields">
                  <div className="field"><label htmlFor="checkIn">Check-in</label><input id="checkIn" type="date" value={checkIn} min={earliest} required ref={dateInRef}
                    onChange={event => { setCheckIn(event.target.value); setCancelled(false) }} onBlur={event => { if (event.target.value) markTouched('checkIn') }}
                    aria-invalid={errorsShown.checkIn || undefined} aria-describedby={errorsShown.checkIn ? 'check-in-error' : undefined} />
                    {errorsShown.checkIn && <span id="check-in-error" className="field-error">{errors.checkIn}</span>}</div>
                  <div className="field"><label htmlFor="checkOut">Check-out</label><input id="checkOut" type="date" value={checkOut} min={earliestOut} required ref={dateOutRef}
                    onChange={event => setCheckOut(event.target.value)} onBlur={event => { if (event.target.value) markTouched('checkOut') }}
                    aria-invalid={errorsShown.checkOut || undefined} aria-describedby={errorsShown.checkOut ? 'check-out-error' : undefined} />
                    {errorsShown.checkOut && <span id="check-out-error" className="field-error">{errors.checkOut}</span>}</div>
                  <label htmlFor="adults">Adults<select id="adults" value={adults} onChange={event => {
                    const next = Number(event.target.value)
                    setAdults(next)
                    setChildren(Math.min(children, 6 - next))
                  }}>{counts.slice(1).map(count => <option key={count}>{count}</option>)}</select></label>
                  <label htmlFor="children">Children<select id="children" value={children} onChange={event => setChildren(Number(event.target.value))}>
                    {counts.slice(0, 7 - adults).map(count => <option key={count}>{count}</option>)}</select></label>
                </div>
                <div className="room-select field"><label htmlFor="room">Accommodation</label><select id="room" required ref={roomRef} value={roomId} onChange={event => setRoomId(event.target.value)}
                  aria-invalid={errorsShown.room || undefined} aria-describedby={errorsShown.room ? 'room-error' : 'room-capacity'}>
                  <option value="">Choose a room or villa</option>
                  {rooms.map(item => <option key={item.id} value={item.id}>{item.name} · up to {item.capacity} · {euros(item.rate)}/night</option>)}
                </select>
                  {errorsShown.room ? <span id="room-error" className="field-error" role="status">{errors.room}</span> :
                    <span id="room-capacity" className="field-hint">{room ? `Maximum occupancy: ${room.capacity} guests, including children.` : 'Room capacities include adults and children.'}</span>}
                </div>
                <fieldset className="extras"><legend>Make it your own</legend><p>Optional experiences are priced once per reservation.</p>
                  {experiences.map(item => <label className="extra-option" key={item.id}><input type="checkbox" checked={extras.includes(item.id)} onChange={event => {
                    setExtras(current => event.target.checked ? [...current, item.id] : current.filter(id => id !== item.id))
                  }} /><span>{item.name}</span><span>{item.price ? euros(item.price) : 'Included'}</span></label>)}
                </fieldset>
                <p className="mobile-total">Total (simulated) <strong aria-live="polite">{complete ? euros(total) : '—'}</strong></p>
                <div className="line-actions"><button type="submit" className="button forest-button">Review reservation</button><button type="button" className="text-link" onClick={() => reset(false)}>Start over</button></div>
              </form>}
              {step === 1 && <div>
                <h2 tabIndex={-1} ref={assignStepHeading}>Review your reservation</h2>
                <p>Check your dates, accommodation and experiences. This reservation is a demonstration.</p>
                <dl className="review-details"><dt>Accommodation</dt><dd>{room?.name}</dd>
                  <dt>Check-in</dt><dd>{formatDate(checkIn)}</dd><dt>Check-out</dt><dd>{formatDate(checkOut)}</dd>
                  <dt>Guests</dt><dd>{adults} {adults === 1 ? 'adult' : 'adults'}, {children} {children === 1 ? 'child' : 'children'}</dd>
                  <dt>Experiences</dt><dd>{selectedExtras.length ? selectedExtras.map(item => item.name).join(', ') : 'None selected'}</dd>
                </dl>
                <div className="line-actions"><button className="button forest-button" onClick={confirm}>Confirm demo reservation</button><button className="text-link" onClick={() => goToStep(0)}>Edit your stay</button><button className="text-link" onClick={() => reset(true)}>Cancel</button></div>
              </div>}
              {step === 2 && <div className="confirmation">
                <CircleCheck aria-hidden="true" size={38} strokeWidth={1.3} />
                <h2 tabIndex={-1} ref={assignStepHeading}>Demonstration confirmed.</h2>
                <p>Reservation reference <strong>{reference}</strong></p>
                <p>{room?.name} · {formatDate(checkIn)} – {formatDate(checkOut)}</p>
                <p>This confirmation was created in your browser for demonstration purposes. No booking or payment was sent.</p>
                <div className="line-actions"><button className="button forest-button" onClick={() => reset(false)}>Plan another stay</button><button className="text-link" onClick={() => reset(true)}>Cancel demo reservation</button><Link to="/" className="text-link">Return home</Link></div>
              </div>}
            </m.div>
          </AnimatePresence>
        </div>
        <BookingSummary room={room} guests={guests} nights={nights} total={total} roomTotal={roomTotal}
          complete={complete} extras={selectedExtras} checkIn={checkIn} checkOut={checkOut} />
      </div>
    </div>
  </section>
}

function BookingSummary({ room, guests, nights, total, roomTotal, complete, extras, checkIn, checkOut }: {
  room: Room | undefined; guests: number; nights: number; total: number; roomTotal: number;
  complete: boolean; extras: typeof experiences; checkIn: string; checkOut: string
}) {
  return <aside className="booking-summary" aria-labelledby="summary-title">
    <Photo photo={room?.photos[0] ?? 'villa'} sizes="(max-width: 760px) 100vw, 33vw" />
    <div className="booking-summary-copy">
      <p className="eyebrow">Villa Aurelia</p><h2 id="summary-title">Your stay</h2>
      <p>{room?.name ?? 'Choose your accommodation'}</p>
      <p className="summary-guests"><UsersRound size={16} /> {guests} {guests === 1 ? 'guest' : 'guests'}{room ? ` · sleeps ${room.capacity}` : ''}</p>
      {nights > 0 && <p className="summary-dates">{formatDate(checkIn)} – {formatDate(checkOut)}</p>}
      <dl className="costs">
        {room && nights > 0 && <div><dt>{euros(room.rate)} × {nights} {nights === 1 ? 'night' : 'nights'}</dt><dd>{euros(roomTotal)}</dd></div>}
        {extras.map(extra => <div key={extra.id}><dt>{extra.name}</dt><dd>{extra.price ? euros(extra.price) : 'Included'}</dd></div>)}
        <div className="cost-total"><dt>Total <span>(simulated)</span></dt><dd aria-live="polite">{complete ? euros(total) : '—'}</dd></div>
      </dl>
    </div>
  </aside>
}
