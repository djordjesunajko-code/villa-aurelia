import * as m from 'motion/react-m'
import { useEffect, useRef, useState } from 'react'
import type { ReactNode } from 'react'
import { Link, NavLink, useLocation } from 'react-router-dom'
import { AnimatePresence, useReducedMotion, useScroll, useTransform } from 'motion/react'
import { BedDouble, ChevronDown, ChevronLeft, ChevronRight, Expand, Mail, Menu, UsersRound, X } from 'lucide-react'
import { euros, photoLabels } from './data'
import type { PhotoId, Room } from './data'

export const asset = (path: string) => import.meta.env.BASE_URL + path
const imageUrl = (photo: PhotoId, small = false) => asset(`images/${photo}${small ? '-small' : ''}.webp`)
export const ease = [0.22, 1, 0.36, 1] as const

export function Photo({ photo, className, eager = false, decorative = false, sizes = '(max-width: 700px) 100vw, 50vw' }: {
  photo: PhotoId; className?: string; eager?: boolean; decorative?: boolean; sizes?: string
}) {
  const mobile = photo === 'hero'
  const isPanorama = photo === 'boat-wide'
  const isEstate = ['villa', 'pool', 'dining', 'spa', 'boat', 'gardens'].includes(photo)
  const smallWidth = mobile ? 960 : isPanorama ? 760 : 400
  const largeWidth = mobile ? 1672 : isPanorama ? 1500 : isEstate ? 506 : 762
  return <picture className={className}>
    {mobile && <source media="(max-width: 560px)" srcSet={asset('images/hero-portrait.webp')} />}
    <img src={imageUrl(photo)} srcSet={`${imageUrl(photo, true)} ${smallWidth}w, ${imageUrl(photo)} ${largeWidth}w`} sizes={sizes}
      alt={decorative ? '' : photoLabels[photo]} loading={eager ? 'eager' : 'lazy'} fetchPriority={eager ? 'high' : 'auto'} decoding={eager ? 'sync' : 'async'} />
  </picture>
}

export function Crest({ className }: { className?: string }) {
  return <svg className={className} aria-hidden="true" viewBox="0 0 56 64" fill="none" stroke="currentColor" strokeWidth="1.25" strokeLinecap="round" strokeLinejoin="round">
    <path d="M7 56V28a21 21 0 0 1 42 0v28ZM11 52V28a17 17 0 0 1 34 0v24Z"/>
    <path d="m15 25 9 21 9-21m-20 0h7m9 0h7m-14 21 9-21 10 21m-14-7h10m-19 7h7m13 0h5M25 18h6m-3-3v6"/>
  </svg>
}

const primaryNav = [
  ['/rooms', 'Suites'], ['/experiences', 'Experiences'], ['/dining', 'Dining'],
  ['/spa', 'Wellness'], ['/gallery', 'Gallery'], ['/about', 'About'], ['/contact', 'Contact'],
]

function Wordmark() {
  return <Link className="wordmark" to="/" aria-label="Villa Aurelia home">
    <Crest /><span>Villa Aurelia</span>
  </Link>
}

export function Header({ transparent }: { transparent: boolean }) {
  const [scrolled, setScrolled] = useState(() => window.scrollY > 28)
  const menu = useRef<HTMLDialogElement>(null)
  const menuButton = useRef<HTMLButtonElement>(null)
  const [open, setOpen] = useState(false)
  const location = useLocation()
  useEffect(() => {
    const update = () => setScrolled(window.scrollY > 28)
    window.addEventListener('scroll', update, { passive: true })
    return () => window.removeEventListener('scroll', update)
  }, [])
  useEffect(() => { menu.current?.close() }, [location.key])
  useEffect(() => {
    if (!open) return
    document.body.classList.add('dialog-open')
    return () => document.body.classList.remove('dialog-open')
  }, [open])
  const solid = !transparent || scrolled
  return <>
    <a className="skip" href="#main">Skip to content</a>
    <header className={`header ${solid ? 'header-solid' : ''}`}>
      <div className="header-inner">
        <button className="icon-button mobile-toggle" ref={menuButton} aria-label="Open menu" aria-controls="mobile-menu" aria-expanded={open}
          onClick={() => { menu.current?.showModal(); setOpen(true) }}><Menu size={23} /></button>
        <nav className="desktop-nav nav-left" aria-label="Explore"><NavLinks items={primaryNav.slice(0, 3)} /></nav>
        <Wordmark />
        <nav className="desktop-nav nav-right" aria-label="Visitor information"><NavLinks items={primaryNav.slice(3, 6)} /></nav>
        <Link className="button header-book" to="/booking"><span className="long-book">Book your stay</span><span className="short-book">Book</span></Link>
      </div>
    </header>
    <dialog className="mobile-dialog" id="mobile-menu" ref={menu} aria-labelledby="mobile-menu-heading" onClose={() => {
      setOpen(false)
      if (document.activeElement === document.body) menuButton.current?.focus()
    }}>
      <div className="mobile-dialog-head"><Wordmark /><button className="icon-button" aria-label="Close menu" onClick={() => menu.current?.close()}><X /></button></div>
      <p className="eyebrow" id="mobile-menu-heading">Explore Villa Aurelia</p>
      <nav aria-label="Mobile"><NavLinks items={primaryNav} /></nav>
      <Link className="button gold-button" to="/booking">Book your stay</Link>
    </dialog>
  </>
}

function NavLinks({ items }: { items: string[][] }) {
  return items.map(([to, label]) => <NavLink key={to} to={to}>{label}</NavLink>)
}

export function Footer() {
  return <footer className="footer dark">
    <div className="wrap footer-main">
      <div className="footer-identity"><Wordmark /><p>Lake Como, Italy</p></div>
      <div><h2>Discover</h2><NavLinks items={primaryNav.slice(0, 4)} /></div>
      <div><h2>Villa Aurelia</h2><NavLinks items={primaryNav.slice(4)} /><Link to="/privacy">Privacy</Link></div>
      <div><h2>Reservations</h2><Link to="/booking">Plan your stay</Link><Link className="footer-contact" to="/contact"><Mail size={15} aria-hidden="true" /> Fictional contact details</Link></div>
    </div>
    <div className="wrap footer-bottom"><span>© {new Date().getFullYear()} Villa Aurelia</span><span>A fictional hospitality concept · Portfolio project</span></div>
  </footer>
}

export function Reveal({ children, className }: { children: ReactNode; className?: string }) {
  const reduced = useReducedMotion()
  return <m.div className={className} initial={false}
    whileInView={reduced ? undefined : { opacity: [0.72, 1], y: [16, 0] }}
    viewport={{ once: true, amount: 0.15 }} transition={{ duration: 0.75, ease }}>{children}</m.div>
}

export function ParallaxPhoto({ photo, className }: { photo: PhotoId; className?: string }) {
  const ref = useRef<HTMLDivElement>(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] })
  const y = useTransform(scrollYProgress, [0, 1], ['-4%', '4%'])
  return <div ref={ref} className={`parallax ${className ?? ''}`}><m.div style={{ y: useReducedMotion() ? 0 : y }} className="parallax-layer">
    <Photo photo={photo} sizes="(max-width: 760px) 100vw, 55vw" />
  </m.div></div>
}

export function PageHero({ photo, eyebrow, title, description }: { photo: PhotoId; eyebrow: string; title: string; description: string }) {
  return <section className="page-hero">
    <Photo photo={photo} eager decorative sizes="100vw" />
    <m.div className="wrap page-hero-copy" initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: .65, ease }}>
      <p className="eyebrow">{eyebrow}</p><h1>{title}</h1><p>{description}</p>
    </m.div>
  </section>
}

export function RoomCard({ room }: { room: Room }) {
  return <article className="room-card">
    <Link className="room-image image-link" to={`/rooms/${room.id}`} aria-label={`Explore ${room.name}`}><Photo photo={room.photos[0]} /></Link>
    <div className="room-card-top"><span className="eyebrow">{room.category}</span><span className="room-price">From {euros(room.rate)} <span>/ night</span></span></div>
    <h3><Link to={`/rooms/${room.id}`}>{room.name}</Link></h3>
    <p>{room.short}</p>
    <div className="room-meta"><span><BedDouble /> {room.size} m²</span><span><UsersRound /> Up to {room.capacity} guests</span></div>
  </article>
}

export function StayCallout() {
  return <section className="stay-callout dark">
    <Photo photo="sunset" decorative sizes="100vw" />
    <Reveal className="stay-content">
      <p className="eyebrow">Your Lake Como escape</p>
      <h2>Meet us <em>by the lake.</em></h2>
      <Link to="/booking" className="button gold-button">Book your stay</Link>
    </Reveal>
  </section>
}

export function Lightbox({ photos, index, onIndex, onClose }: {
  photos: readonly PhotoId[]; index: number | null; onIndex: (index: number) => void; onClose: () => void
}) {
  const ref = useRef<HTMLDialogElement>(null)
  const isOpen = index !== null
  useEffect(() => {
    const dialog = ref.current
    if (isOpen && !dialog?.open) dialog?.showModal()
    if (!isOpen && dialog?.open) dialog.close()
    if (!isOpen) return
    document.body.classList.add('dialog-open')
    return () => document.body.classList.remove('dialog-open')
  }, [isOpen])
  function move(step: number) {
    if (index !== null) onIndex((index + step + photos.length) % photos.length)
  }
  return <dialog ref={ref} className="lightbox" aria-label="Full-screen photo gallery"
    onClose={onClose} onKeyDown={event => {
      if (event.key === 'ArrowLeft' || event.key === 'ArrowRight') {
        event.preventDefault()
        move(event.key === 'ArrowLeft' ? -1 : 1)
      }
    }}>
    {index !== null && <div className="lightbox-inner">
      <button className="icon-button lightbox-close" aria-label="Close photo gallery" onClick={() => ref.current?.close()}><X /></button>
      <button className="icon-button lightbox-prev" aria-label="Previous photo" onClick={() => move(-1)}><ChevronLeft /></button>
      <AnimatePresence mode="wait" initial={false}>
        <m.figure key={photos[index]} initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: .16 }}>
          <Photo photo={photos[index]} eager sizes="90vw" />
          <figcaption aria-live="polite">{photoLabels[photos[index]]} <span>{index + 1} / {photos.length}</span></figcaption>
        </m.figure>
      </AnimatePresence>
      <button className="icon-button lightbox-next" aria-label="Next photo" onClick={() => move(1)}><ChevronRight /></button>
    </div>}
  </dialog>
}

export function RoomGallery({ photos }: { photos: PhotoId[] }) {
  const [active, setActive] = useState(0)
  const [zoom, setZoom] = useState<number | null>(null)
  return <div className="room-gallery">
    <button className="room-gallery-image image-link" onClick={() => setZoom(active)} aria-label="View room photo full screen">
      <Photo photo={photos[active]} /><span className="expand"><Expand size={19} /></span>
    </button>
    <div className="thumbnails" aria-label="Choose a room photo">
      {photos.map((photo, index) => <button key={photo} className="thumbnail" aria-label={photoLabels[photo]} aria-pressed={active === index} onClick={() => setActive(index)}>
        <Photo photo={photo} decorative sizes="110px" />
      </button>)}
    </div>
    <Lightbox photos={photos} index={zoom} onIndex={setZoom} onClose={() => setZoom(null)} />
  </div>
}

export function Disclosure({ title, children }: { title: string; children: ReactNode }) {
  return <details className="disclosure"><summary>{title}<ChevronDown size={18} aria-hidden="true" /></summary><div>{children}</div></details>
}
