import * as m from 'motion/react-m'
import { useEffect, useLayoutEffect, useRef } from 'react'
import { Route, Routes, useLocation, useNavigationType } from 'react-router-dom'
import { Header, Footer, asset, ease } from './components'
import Home from './Home'
import Booking from './Booking'
import { About, Contact, Dining, Experiences, GalleryPage, NotFound, Privacy, RoomDetail, Rooms, Spa } from './Pages'
import metadata from './page-meta.json'
import { photoLabels } from './data'
import type { PhotoId } from './data'

const fallback = ['Page unavailable | Villa Aurelia', 'The requested page could not be found.', 'villa']

export default function App() {
  const location = useLocation()
  const route = location.pathname.replace(/\/$/, '') || '/'
  const navigation = useNavigationType()
  const main = useRef<HTMLElement>(null)
  const previous = useRef({ pathname: route, hash: '' })
  const first = useRef(true)
  const plainHeader = ['/booking', '/privacy'].includes(route) || !(route in metadata)
  const [title, description, photo] = metadata[route as keyof typeof metadata] ?? fallback

  useEffect(() => {
    document.title = title
    const tags = {
      'name="description"': description,
      'property="og:title"': title,
      'property="og:description"': description,
      'property="og:image"': new URL(asset(`images/${photo}.webp`), window.location.origin).href,
      'property="og:image:alt"': photoLabels[photo as PhotoId],
    }
    for (const [selector, content] of Object.entries(tags)) {
      document.querySelector(`meta[${selector}]`)?.setAttribute('content', content)
    }
  }, [title, description, photo])

  useLayoutEffect(() => {
    const changedPage = previous.current.pathname !== route
    const changedHash = previous.current.hash !== location.hash
    previous.current = { pathname: route, hash: location.hash }
    if (location.hash && changedHash) {
      const target = document.getElementById(location.hash.slice(1))
      target?.scrollIntoView()
    } else if (changedPage || first.current) {
      window.scrollTo(0, 0)
      if (!first.current && navigation !== 'POP') main.current?.focus({ preventScroll: true })
    }
    first.current = false
  }, [route, location.hash, navigation])

  return <>
    <Header transparent={!plainHeader} />
    <main ref={main} id="main" tabIndex={-1}>
      <m.div key={route} initial={route === '/' ? false : { opacity: .72 }} animate={{ opacity: 1 }} transition={{ duration: .36, ease }}>
        <Routes location={location}>
          <Route path="/" element={<Home />} />
          <Route path="/rooms" element={<Rooms />} />
          <Route path="/rooms/:roomId" element={<RoomDetail />} />
          <Route path="/experiences" element={<Experiences />} />
          <Route path="/dining" element={<Dining />} />
          <Route path="/spa" element={<Spa />} />
          <Route path="/gallery" element={<GalleryPage />} />
          <Route path="/about" element={<About />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/booking" element={<Booking key={location.search} />} />
          <Route path="/privacy" element={<Privacy />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </m.div>
    </main>
    <Footer />
  </>
}
