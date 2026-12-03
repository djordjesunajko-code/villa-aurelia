import * as m from 'motion/react-m'
import { useState } from 'react'
import { Link } from 'react-router-dom'
import { AnimatePresence } from 'motion/react'
import { MapPin } from 'lucide-react'
import { Photo, Reveal } from './components'
import type { PhotoId } from './data'

const locations: { name: string; at: [number, number]; photo: PhotoId; description: string; path: string }[] = [
  { name: 'Main villa', at: [39, 31], photo: 'villa', description: 'The heart of the estate, home to the original reception rooms and our signature suites.', path: '/about' },
  { name: 'Infinity pool', at: [66, 56], photo: 'pool', description: 'A terrace for long afternoons, with an infinity edge that looks straight across the lake.', path: '/spa#pool' },
  { name: 'Restaurant', at: [55, 30], photo: 'dining', description: 'La Terrazza serves breakfast above the water and dinner by candlelight.', path: '/dining' },
  { name: 'Spa', at: [28, 48], photo: 'spa', description: 'Warm stone, an indoor pool and treatment rooms tucked under the main terrace.', path: '/spa' },
  { name: 'Gardens', at: [44, 63], photo: 'gardens', description: 'Cypresses, rosemary and lemon trees line the paths between the villa and the lake.', path: '/about#gardens' },
  { name: 'Private dock', at: [74, 76], photo: 'boat', description: 'A quiet landing for arrivals by water and private trips on the lake.', path: '/experiences#boat' },
]

const trees = [
  [78, 140], [102, 148], [121, 156], [140, 165], [162, 173], [185, 183], [203, 195],
  [292, 78], [331, 88], [365, 104], [401, 120], [438, 133], [475, 145], [518, 161],
  [89, 272], [112, 285], [136, 297], [162, 309], [187, 322], [212, 335], [239, 347],
  [263, 266], [304, 286], [343, 306], [383, 326], [421, 348], [489, 359],
  [488, 220], [523, 236], [553, 251], [578, 266], [608, 281], [584, 309],
]

function EstateDrawing() {
  return <svg className="estate-drawing" viewBox="0 0 760 490" aria-hidden="true">
    <defs>
      <pattern id="lake-hatch" width="46" height="23" patternUnits="userSpaceOnUse">
        <path d="M2 8h22m6 9h11" stroke="#507369" strokeWidth="1" opacity=".28" />
      </pattern>
      <pattern id="garden-hatch" width="6" height="6" patternUnits="userSpaceOnUse" patternTransform="rotate(32)">
        <path d="M0 0v6" stroke="#536b48" strokeWidth="2" opacity=".46" />
      </pattern>
      <g id="cypress"><path d="M0 4v-17" stroke="#54462b" strokeWidth="2" /><path d="M0-35C-3-28-8-17-6-8Q0 0 6-8c2-9-3-20-6-27Z" fill="#526449" stroke="#334f3d" strokeWidth=".8" /><path d="M0-32 2-11" stroke="#a7ab77" opacity=".55"/></g>
      <g id="window"><path d="M0 0v-8q3-6 6 0v8Z" fill="#4a5f4d" stroke="#e7d6ae" strokeWidth=".8"/></g>
    </defs>
    <rect width="760" height="490" fill="#b8c9ba" />
    <rect width="760" height="490" fill="url(#lake-hatch)" />
    <path d="M0 0h663l65 127-45 97-24 81-84 78-137 49-173-8L0 335Z" fill="#d0cdb1" stroke="#668273" strokeWidth="5" />
    <g fill="none" stroke="#989b75" opacity=".67">
      <path d="M0 59 132 35l206 8 205 57 123 54 20 54M0 87l139-32 199 8 188 62 128 48 12 58M0 112l148-35 183 8 201 64 99 46 16 113M0 304l222 85 220 19 131-42 62-71"/>
      <path d="M0 283l219 83 223 28 108-35m-550-98 228 85 221 27 97-31"/>
    </g>
    <path d="m55 195 217-83 205 53 127 94-65 83-93 41-121-15-203-88Z" fill="#aeb494" stroke="#7c8969" strokeWidth="2"/>
    <path d="m56 193 103 30 149-66 146 27 99 61-83 85-164-36-142-35-45 14" fill="none" stroke="#e5d6b1" strokeWidth="15" />
    <path d="m276 232 117 18 69 46-73 35-124-36-40-36Z" fill="url(#garden-hatch)" stroke="#697954" />
    <path d="m252 261 139 51 45-17-130-52Zm25-7-13 33m53-24-15 37m56-26-16 37m57-30-19 38" fill="none" stroke="#e3d1a4" strokeWidth="4" />
    <path d="m525 331 15-12 75 53-16 18Z" fill="#876b48" stroke="#554333" />
    <path d="m539 328 63 49m-54-51-13 13m30 0-13 13m31 0-13 13m31 0-13 12" stroke="#c5a277" strokeWidth="1.4" />
    <path d="m455 246 72-39 55 41-72 42Z" fill="#d6c39a" stroke="#756d55"/>
    <path d="m468 246 58-31 43 32-59 32Z" fill="#527f73" stroke="#ecdfc2" strokeWidth="2.5"/>
    <path d="m485 250 36-21m-11 38 44-26" fill="none" stroke="#9bb4a6" opacity=".7" />
    <path d="m173 204 44-24 37 23v27l-44 20-37-20Z" fill="#c2a67d" stroke="#715f49"/>
    <path d="m166 205 50-34 44 32-49 26Z" fill="#795c47" stroke="#644a37"/>
    <path d="m249 134 53-30 67 35v47l-53 32-67-35Z" fill="#caaa7d" stroke="#746050"/>
    <path d="m316 170 53-31v47l-53 32Z" fill="#b78d62" stroke="#746050"/>
    <path d="m245 138 56-46 74 44-59 39Z" fill="#8c664e" stroke="#634d3c" strokeWidth="2"/>
    <path d="m268 129 33-27 36 22-31 22Z" fill="#a47c56" /><path d="m301 96 15 76m-56-34 41-34m18 57 47-27" fill="none" stroke="#b18968" strokeWidth="2"/>
    <use href="#window" x="263" y="174"/><use href="#window" x="278" y="183"/><use href="#window" x="294" y="192"/>
    <use href="#window" x="331" y="195"/><use href="#window" x="345" y="187"/><use href="#window" x="356" y="181"/>
    <path d="m373 164 48-26 49 27v28l-54 25-43-25Z" fill="#d3b790" stroke="#81694f" />
    <path d="m368 163 52-32 55 33-56 26Z" fill="#ae805d" stroke="#745841"/>
    <path d="m421 192 49-25m-39 32v12m13-20v13m13-19v13m-66-19v17m13-10v16" stroke="#766147" strokeWidth="2"/>
    {trees.map(([x, y]) => <use key={x} href="#cypress" x={x} y={y} />)}
    <g fill="none" stroke="#425c52"><path d="M692 406v37m-18-18h36m-18-31 5 23-5-4-5 4Z" /><circle cx="692" cy="425" r="15" /></g>
    <text x="692" y="391" textAnchor="middle" fill="#354d43" fontSize="12" fontFamily="serif">N</text>
    <text x="145" y="428" fill="#40594f" fontSize="26" fontStyle="italic" fontFamily="Georgia, serif" letterSpacing="2">Lago di Como</text>
  </svg>
}

export default function Explorer() {
  const [active, setActive] = useState(0)
  const place = locations[active]
  return <section className="estate section-pad" id="estate">
    <div className="wrap">
      <Reveal className="section-heading"><p className="eyebrow">The grounds</p><h2>Find your way <em>around.</em></h2><p>Choose a place on the map to explore the estate.</p></Reveal>
      <div className="estate-layout">
        <div className="map">
          <EstateDrawing />
          {locations.map(({ name, at }, index) => <button type="button" className="map-marker icon-button" key={name}
            style={{ left: at[0] + '%', top: at[1] + '%' }} aria-label={name} aria-pressed={active === index} aria-controls="estate-location"
            onClick={() => setActive(index)}><MapPin size={20} /></button>)}
        </div>
        <div id="estate-location" className="estate-info" aria-live="polite">
          <AnimatePresence mode="wait" initial={false}>
            <m.div key={place.name} initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: .15 }}>
              <Photo photo={place.photo} sizes="(max-width: 760px) 100vw, 28vw" />
              <div className="estate-info-copy"><h3>{place.name}</h3><p>{place.description}</p><Link className="text-link" to={place.path}>Explore {place.name.toLowerCase()}</Link></div>
            </m.div>
          </AnimatePresence>
        </div>
      </div>
      <div className="map-legend" aria-label="Estate locations">{locations.map(({ name }, index) => <button key={name} aria-pressed={active === index} onClick={() => setActive(index)}>{name}</button>)}</div>
    </div>
  </section>
}
