import { useState } from 'react'
import { Link, useParams, useSearchParams } from 'react-router-dom'
import { BedDouble, Check, Clock3, Expand, MapPin, UsersRound } from 'lucide-react'
import { Lightbox, PageHero, Photo, Reveal, RoomCard, RoomGallery, StayCallout } from './components'
import { euros, experiences, gallery, menu, photoLabels, rooms } from './data'
import type { Experience } from './data'

export function Rooms() {
  return <>
    <PageHero photo="lakeview" eyebrow="Rooms & suites" title="A room of your own." description="Four places to stay, each with a different view of life on the lake." />
    <section className="section-pad wrap">
      <div className="room-grid room-grid-all">{rooms.map(room => <Reveal key={room.id}><RoomCard room={room} /></Reveal>)}</div>
    </section>
    <StayCallout />
  </>
}

export function RoomDetail() {
  const { roomId } = useParams()
  const room = rooms.find(item => item.id === roomId)
  if (!room) return <NotFound />
  return <div className="room-detail" key={room.id}>
    <PageHero photo={room.photos[0]} eyebrow={room.category} title={room.name} description={room.short} />
    <section className="section-pad wrap detail-layout">
      <div>
        <Link to="/rooms" className="text-link">All rooms &amp; suites</Link>
        <h2>Inside <em>your stay.</em></h2><p>{room.description}</p>
        <div className="room-meta"><span><BedDouble /> {room.size} m²</span><span><UsersRound /> Up to {room.capacity} guests</span></div>
        <h3>In your room</h3>
        <ul className="amenities">{room.amenities.map(item => <li key={item}><Check size={16} aria-hidden="true" /> {item}</li>)}</ul>
        <div className="detail-book"><span><strong>{euros(room.rate)}</strong> per night</span><Link to={`/booking?room=${room.id}`} className="button forest-button">Book this room</Link></div>
      </div>
      <RoomGallery photos={room.photos} />
    </section>
    <StayCallout />
  </div>
}

function ExperiencePanel({ experience }: { experience: Experience }) {
  return <article className="experience-panel" id={experience.id}>
    <Photo photo={experience.image} sizes="(max-width: 760px) 100vw, 52vw" />
    <Reveal className="experience-copy"><p className="eyebrow">{experience.category}</p><h2>{experience.name}</h2>
      <p>{experience.description}</p><p className="experience-price">{experience.price ? `${euros(experience.price)} per reservation` : 'Included with your stay'}</p>
      <div className="line-actions"><Link className="button forest-button" to={`/booking?experience=${experience.id}`}>Add to a stay</Link>
        {experience.link && <Link className="text-link" to={experience.link}>Explore more</Link>}</div>
    </Reveal>
  </article>
}

export function Experiences() {
  return <>
    <PageHero photo="boat-wide" eyebrow="Experiences" title="Unhurried days on Como." description="From early swims to the last aperitivo, choose how you spend your time here." />
    <section className="section-pad wrap experience-list">{experiences.map(experience => <ExperiencePanel key={experience.id} experience={experience} />)}</section>
    <StayCallout />
  </>
}

export function Dining() {
  return <>
    <PageHero photo="dining" eyebrow="Dining at Villa Aurelia" title="La Terrazza." description="Seasonal Italian cooking on a terrace above the lake." />
    <section className="section-pad dining-page"><div className="wrap dining-menu-layout">
      <div className="menu-aside"><Reveal><p className="eyebrow">From the kitchen</p><h2>In season <em>in Lombardy.</em></h2>
        <p>Our sample menu moves from the lake to the hills, with handmade pasta and produce from the region.</p>
        <p className="hours"><Clock3 size={18} /> Dinner · 7–10 pm</p><Link to="/booking?experience=dining" className="button forest-button">Add dinner to a stay</Link></Reveal>
        <Photo photo="cuisine" />
      </div>
      <div className="restaurant-menu"><p className="eyebrow">La Terrazza</p><h2>Dinner menu</h2>
        {menu.map(course => <section key={course.name}><h3>{course.name} <em>{course.label}</em></h3>
          <ul>{course.dishes.map(dish => <li key={dish.name}><div><strong>{dish.name}</strong><p>{dish.notes}</p></div><span>{euros(dish.price)}</span></li>)}</ul>
        </section>)}
      </div>
    </div></section>
    <StayCallout />
  </>
}

export function Spa() {
  return <>
    <PageHero photo="spa" eyebrow="Pool & wellness" title="Aurelia Wellness Spa." description="Warm stone, botanical oils and time to yourself." />
    <section className="section-pad wrap experience-list">
      <article className="experience-panel" id="treatments"><Photo photo="spa" /><Reveal className="experience-copy"><p className="eyebrow">The spa</p><h2>Room <em>to rest.</em></h2>
        <p>Our signature 60-minute massage uses warmed botanical oils. Afterward, stay for tea and a quiet swim under the stone arches.</p>
        <p className="hours"><Clock3 size={18} /> Daily · 9 am–7 pm</p><Link className="button forest-button" to="/booking?experience=spa">Add a spa treatment</Link></Reveal></article>
      <article className="experience-panel" id="pool"><Photo photo="pool" /><Reveal className="experience-copy"><p className="eyebrow">The outdoor pool</p><h2>Where water <em>meets water.</em></h2>
        <p>The infinity pool looks across the lake from the upper terrace. Towels and loungers are available for overnight guests.</p>
        <p className="hours"><Clock3 size={18} /> Daily in season · 8 am–8 pm</p><Link className="button forest-button" to="/booking?experience=pool">Plan a poolside stay</Link></Reveal></article>
    </section>
    <StayCallout />
  </>
}

const categories = ['All photos', 'The estate', 'Lake Como', 'Interiors']
export function GalleryPage() {
  const [params, setParams] = useSearchParams()
  const [category, setCategory] = useState(categories[0])
  const filtered = gallery.filter(item => category === categories[0] || category === item.category)
  const photos = filtered.map(item => item.photo)
  const active = photos.findIndex(photo => photo === params.get('photo'))
  return <>
    <PageHero photo="dawn" eyebrow="The gallery" title="Postcards from Como." description="The estate, its rooms and the lake in changing light." />
    <section className="section-pad wrap">
      <div className="gallery-filters" aria-label="Filter photographs">{categories.map(item => <button key={item} type="button" aria-pressed={item === category} onClick={() => setCategory(item)}>{item}</button>)}</div>
      <div className="gallery-grid">{filtered.map(({ photo }) => <button key={photo} className="image-link gallery-photo" onClick={() => setParams({ photo }, { replace: true, preventScrollReset: true })}
        aria-label={`Open photo: ${photoLabels[photo]}`}><Photo photo={photo} sizes="(max-width: 500px) 100vw, (max-width: 800px) 50vw, 33vw" /><span className="expand"><Expand size={18} /></span></button>)}</div>
      <Lightbox photos={photos} index={active < 0 ? null : active}
        onIndex={index => setParams({ photo: photos[index] }, { replace: true, preventScrollReset: true })}
        onClose={() => { if (params.has('photo')) setParams({}, { replace: true, preventScrollReset: true }) }} />
    </section>
  </>
}

export function About() {
  return <>
    <PageHero photo="villa" eyebrow="The story of the villa" title="Life on the western shore." description="A historic Italian villa imagined as an intimate lakeside retreat." />
    <section className="section-pad wrap experience-list">
      <article className="experience-panel"><Photo photo="villa" /><Reveal className="experience-copy"><p className="eyebrow">The main house</p><h2>Built around <em>the view.</em></h2><p>Villa Aurelia takes its cues from the old lakeside houses of Lombardy. Deep shutters keep the rooms cool, terracotta softens with age, and the windows turn towards the water.</p><p>In this fictional estate, four accommodations make the most of the original rooms and terraces.</p><Link to="/rooms" className="text-link">Explore rooms &amp; suites</Link></Reveal></article>
      <article className="experience-panel" id="gardens"><Photo photo="gardens" /><Reveal className="experience-copy"><p className="eyebrow">The gardens</p><h2>From cypress <em>to shoreline.</em></h2><p>Gravel paths descend from the cypress allée to terraces planted with rosemary and lemon trees. At the foot of the garden, a small private dock opens straight onto the lake.</p><Link to="/#estate" className="text-link">See the estate map</Link></Reveal></article>
    </section>
    <StayCallout />
  </>
}

export function Contact() {
  return <>
    <PageHero photo="villa" eyebrow="Contact" title="Find us on Lake Como." description="Visitor information for the Villa Aurelia portfolio concept." />
    <section className="section-pad wrap contact-layout">
      <div><p className="eyebrow">The location</p><h2>On the <em>western shore.</em></h2><p>Villa Aurelia is a fictional hotel set on Lake Como, in Lombardy, Italy.</p>
        <p className="hours"><MapPin size={19} /> Lake Como · Lombardy · Italy</p><Link to="/#estate" className="text-link">Open the illustrated estate map</Link></div>
      <div className="contact-panel"><h3>Reservations</h3><dl><dt>Fictional email</dt><dd>estates@villaaurelia.example</dd><dt>Reception hours in this concept</dt><dd>Daily, 8 am–10 pm</dd></dl>
        <p>Use the booking demonstration to explore dates, rooms and experiences.</p><Link to="/booking" className="button forest-button">Try a reservation</Link></div>
    </section>
  </>
}

export function Privacy() {
  return <section className="section-pad wrap prose-page"><p className="eyebrow">Villa Aurelia</p><h1>Privacy</h1>
    <p>This portfolio demonstration uses your dates, guest counts and selections in the current page. Refreshing or leaving the booking page clears the form. A link may preselect a room or an experience.</p>
    <p>The site collects no names, contact details or payment information and sends no reservation data to a hotel. There is no analytics or advertising code in the application. The hosting provider may process routine connection logs to serve the site.</p>
    <Link to="/contact" className="text-link">Contact information</Link></section>
}

export function NotFound() {
  return <section className="section-pad wrap prose-page"><p className="eyebrow">Page unavailable</p><h1>Off the garden path.</h1>
    <p>The page you requested could not be found.</p><Link to="/" className="button forest-button">Return to Villa Aurelia</Link></section>
}
