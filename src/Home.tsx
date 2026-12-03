import * as m from 'motion/react-m'
import { Link } from 'react-router-dom'
import { useReducedMotion } from 'motion/react'
import { ChevronDown } from 'lucide-react'
import { Crest, Disclosure, ParallaxPhoto, Photo, Reveal, RoomCard, StayCallout, ease } from './components'
import { faq, rooms } from './data'
import Explorer from './Explorer'

function Hero() {
  const reduced = useReducedMotion()
  const items = { initial: { opacity: 0, y: reduced ? 0 : 22 }, animate: { opacity: 1, y: 0 } }
  return <section className="hero" aria-labelledby="home-title">
    <m.div className="hero-photo" initial={reduced ? false : { scale: 1.055 }} animate={{ scale: 1 }}
      transition={{ duration: 5.2, ease }}><Photo photo="hero" eager decorative sizes="100vw" /></m.div>
    <div className="hero-shade" />
    <m.div className="wrap hero-copy" initial="initial" animate="animate" transition={{ staggerChildren: reduced ? 0 : .12, delayChildren: .10 }}>
      <m.p className="eyebrow hero-kicker" variants={items} transition={{ duration: .65, ease }}>Lake Como, Italy</m.p>
      <h1 id="home-title"><m.span variants={items} transition={{ duration: .85, ease }}>A slower way to</m.span>{' '}
        <m.em variants={items} transition={{ duration: .85, ease }}>experience luxury.</m.em></h1>
      <m.p className="hero-description" variants={items} transition={{ duration: .8, ease }}>An intimate villa on the shores of Lake Como.</m.p>
      <m.div className="hero-actions" variants={items} transition={{ duration: .8, ease }}>
        <Link to="/booking" className="button gold-button">Book your stay</Link>
        <a href="#discover" className="button hero-secondary">Discover Villa Aurelia</a>
      </m.div>
    </m.div>
    <div className="wrap hero-base">
      <a href="#discover" className="scroll-link"><ChevronDown aria-hidden="true" size={17} /><span>Scroll to explore</span></a>
      <span className="hero-note">The western shore <span aria-hidden="true">·</span> Lago di Como</span>
    </div>
  </section>
}

export default function Home() {
  return <>
    <Hero />
    <section className="introduction section-pad" id="discover">
      <div className="wrap intro-grid">
        <Reveal className="intro-copy"><Crest className="intro-crest" /><p className="eyebrow">Benvenuti a Villa Aurelia</p>
          <h2>At home <em>on Como.</em></h2>
          <p>The morning begins with light moving across the lake. From the terrace, you can watch it reach the gardens and the ochre walls of the villa.</p>
          <p>Set into the western shore of Lake Como, Villa Aurelia is a small estate with four distinct places to stay, a table above the water and a dock at the foot of the garden.</p>
          <Link to="/about" className="text-link">The story of the villa</Link>
        </Reveal>
        <Reveal className="intro-visual"><ParallaxPhoto photo="villa" /><span className="photo-note">The villa, from the garden</span></Reveal>
      </div>
    </section>
    <section className="home-rooms section-pad">
      <div className="wrap">
        <Reveal className="section-heading heading-split"><div><p className="eyebrow">Rooms &amp; suites</p><h2>Stay a <em>little longer.</em></h2></div>
          <Link to="/rooms" className="text-link">View all accommodation</Link></Reveal>
        <div className="room-grid">{rooms.slice(0, 3).map(room => <Reveal key={room.id}><RoomCard room={room} /></Reveal>)}</div>
      </div>
    </section>
    <section className="feature feature-wellness dark">
      <ParallaxPhoto photo="pool" />
      <Reveal className="feature-copy"><p className="eyebrow">Pool &amp; wellness</p><h2>Stillness<br/><em>above the lake.</em></h2>
        <p>Start with a swim in the open air. Below the terrace, stone arches shelter a warm pool and a spa room for slow, restorative treatments.</p>
        <Link to="/spa" className="text-link">Explore pool &amp; spa</Link></Reveal>
    </section>
    <section className="dining-home section-pad">
      <div className="wrap dining-grid">
        <Reveal className="dining-copy"><p className="eyebrow">La Terrazza</p><h2>A table <em>with a view.</em></h2>
          <p>Ricotta tortelli with crisp sage. Lake fish with wild fennel. At La Terrazza, the menu follows the seasons in Lombardy, and dinner stretches into the blue hour.</p>
          <Link to="/dining" className="text-link">Discover La Terrazza</Link></Reveal>
        <Reveal className="dining-visual"><ParallaxPhoto photo="dining" /><Photo photo="cuisine" className="dining-inset" /></Reveal>
      </div>
    </section>
    <section className="lake-feature dark">
      <Photo photo="boat-wide" decorative sizes="100vw" />
      <Reveal className="wrap lake-copy"><p className="eyebrow">Lake Como adventures</p><h2>Follow <em>the shoreline.</em></h2>
        <p>Leave from our private dock by wooden boat. Spend the day on the water, then return for an aperitivo as the mountains lose their light.</p>
        <Link to="/experiences" className="button gold-button">Explore experiences</Link></Reveal>
    </section>
    <Explorer />
    <section className="home-gallery section-pad">
      <div className="wrap">
        <Reveal className="section-heading heading-split"><div><p className="eyebrow">The gallery</p><h2>Postcards <em>from Como.</em></h2></div><Link to="/gallery" className="text-link">Open the gallery</Link></Reveal>
        <div className="postcards">{(['dawn', 'aurelia', 'gardens'] as const).map(photo => <Link key={photo} to={`/gallery?photo=${photo}`} className="image-link"><Photo photo={photo} sizes="(max-width: 600px) 100vw, 34vw" /></Link>)}</div>
      </div>
    </section>
    <section className="faq section-pad"><div className="wrap faq-grid">
      <Reveal><p className="eyebrow">Good to know</p><h2>Before <em>you arrive.</em></h2><Link to="/contact" className="text-link">Visit the contact page</Link></Reveal>
      <div>{faq.map(([question, answer]) => <Disclosure key={question} title={question}><p>{answer}</p></Disclosure>)}</div>
    </div></section>
    <StayCallout />
  </>
}
