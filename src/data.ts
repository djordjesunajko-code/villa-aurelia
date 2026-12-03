export const photoLabels = {
  hero: 'A lakeside villa and infinity pool in the evening light',
  villa: 'An ochre villa framed by cypress trees and soft afternoon sun',
  garden: 'A four-poster bed and French doors opening to a garden',
  lakeview: 'A light-filled suite with open doors overlooking the lake',
  aurelia: 'A historic bedroom with ornate plaster and warm ochre walls',
  private: 'An elegant villa lounge with large arched windows',
  pool: 'An infinity pool on a terrace above Lake Como',
  dining: 'A candlelit dining terrace above the lake',
  spa: 'A quiet spa pool surrounded by warm stone arches',
  boat: 'A classic wooden motorboat on Lake Como',
  'boat-wide': 'A wooden motorboat crossing Lake Como near a village at dusk',
  gardens: 'A formal Italian garden with cypress trees and gravel walks',
  bath: 'An Italian marble bathroom with antique brass fixtures',
  dawn: 'The sun rising over the mountain silhouettes of Lake Como',
  cuisine: 'Handmade tortelli with sage on a white plate',
  sunset: 'Two glasses on a secluded terrace at dusk',
} as const

export type PhotoId = keyof typeof photoLabels

export interface Room {
  id: string
  name: string
  rate: number
  size: number
  capacity: number
  category: string
  short: string
  description: string
  photos: PhotoId[]
  amenities: string[]
}

export const rooms: Room[] = [
  {
    id: 'garden-suite', name: 'The Garden Suite', rate: 290, size: 42, capacity: 2, category: 'Garden view',
    short: 'A private retreat among the lemon trees.',
    description: 'French doors open onto a secluded terrace bordered by rosemary and lemon trees. Inside, terracotta floors, a carved oak bed and cool linen make it an easy place to spend a morning.',
    photos: ['garden', 'gardens', 'bath'], amenities: ['King bed', 'Private garden terrace', 'Rain shower', 'Linen robes', 'Breakfast included'],
  },
  {
    id: 'lakeview-suite', name: 'The Lakeview Suite', rate: 420, size: 56, capacity: 3, category: 'Lake view',
    short: 'Wake up to the changing light on Lake Como.',
    description: 'Open the shutters and the lake is there from the moment you wake. A deep window seat, an arched balcony and a separate reading corner make room for long afternoons indoors, too.',
    photos: ['lakeview', 'dawn', 'bath'], amenities: ['King bed and daybed', 'Lake-facing balcony', 'Marble bathroom', 'Reading corner', 'Breakfast included'],
  },
  {
    id: 'aurelia-suite', name: 'The Aurelia Suite', rate: 690, size: 84, capacity: 4, category: 'Signature suite',
    short: 'Frescoed ceilings and the villa’s finest view.',
    description: 'Restored frescoes and original plasterwork give the villa’s principal suite its character. Two tall windows frame the lake, and a separate sitting room leaves space to linger after dinner.',
    photos: ['aurelia', 'bath', 'sunset'], amenities: ['King bed and sofa bed', 'Separate sitting room', 'Freestanding bath', 'Panoramic lake view', 'Breakfast included'],
  },
  {
    id: 'private-villa', name: 'The Private Villa', rate: 1250, size: 180, capacity: 6, category: 'Entire residence',
    short: 'A house of your own on the shores of Como.',
    description: 'Set apart from the main house, the villa has three bedrooms and a living room that opens onto the lake. Take breakfast on your own terrace and follow the garden path down to the private dock.',
    photos: ['private', 'lakeview', 'gardens', 'bath'], amenities: ['Three bedrooms', 'Private terrace', 'Kitchen and dining room', 'Dedicated concierge', 'Breakfast included'],
  },
]

export interface Experience {
  id: string
  name: string
  category: string
  description: string
  image: PhotoId
  price: number
  link?: string
}

export const experiences: Experience[] = [
  { id: 'pool', name: 'Infinity Pool', category: 'Lakeside', description: 'Swim above the shoreline, then spend the afternoon beneath a linen parasol. The terrace has an uninterrupted view across the water.', image: 'pool', price: 0, link: '/spa#pool' },
  { id: 'spa', name: 'Aurelia Wellness Spa', category: 'Wellness', description: 'An hour of unhurried massage with warm botanical oils, followed by time in the quiet of the indoor pool.', image: 'spa', price: 145, link: '/spa' },
  { id: 'dining', name: 'Dinner at La Terrazza', category: 'Dining', description: 'A seasonal tasting menu served by candlelight, with produce from Lombardy and a table overlooking the lake.', image: 'dining', price: 110, link: '/dining' },
  { id: 'boat', name: 'Private Boat Excursion', category: 'On the lake', description: 'Set out from our dock in a classic wooden boat. Your skipper will guide you past lakeside villages and into small coves below the mountains.', image: 'boat', price: 280 },
  { id: 'sunset', name: 'Sunset Aperitivo', category: 'For two', description: 'A secluded terrace, two glasses of Franciacorta and a few small plates while the last light crosses the lake.', image: 'sunset', price: 85 },
  { id: 'gardens', name: 'Mediterranean Garden Walk', category: 'The estate', description: 'Follow the gravel paths past lemon trees, fragrant herbs and the cypress allée. The estate gardener will point out what is in season.', image: 'gardens', price: 0, link: '/about#gardens' },
]

export const faq = [
  ['When can I check in and check out?', 'Check-in starts at 3 pm. Check-out is by 11 am. The terrace is open if you arrive early, and luggage can be left at reception.'],
  ['Is breakfast included?', 'Yes. All four rates include breakfast. Choose a table on La Terrazza or order breakfast to your suite.'],
  ['Can children stay at Villa Aurelia?', 'Yes. The booking form shows the total occupancy for each accommodation, including children. At least one adult must be included in every reservation.'],
  ['How do I add a boat excursion or spa treatment?', 'Select your experiences when you plan your stay. Each add-on is priced once per reservation in the demonstration.'],
  ['Will a reservation be sent to a hotel?', 'Villa Aurelia is a fictional estate. Availability and reservations are simulated, and the demonstration uses only the current browser session.'],
]

export const menu = [
  { name: 'Da Cominciare', label: 'To Start', dishes: [
    { name: 'Burrata e Pomodori', notes: 'Puglian burrata, heirloom tomatoes, basil oil', price: 24 },
    { name: 'Trota del Lario', notes: 'Lake trout, cucumber, lemon and wild fennel', price: 28 },
  ] },
  { name: 'Dalla Cucina', label: 'From the Kitchen', dishes: [
    { name: 'Tortelli di Ricotta', notes: 'Handmade ricotta tortelli, brown butter and crisp sage', price: 31 },
    { name: 'Risotto al Lavarello', notes: 'Carnaroli rice, lake whitefish and buttered herbs', price: 36 },
    { name: 'Filetto di Manzo', notes: 'Beef fillet, Barolo jus, seasonal greens', price: 48 },
  ] },
  { name: 'Dolci', label: 'Dessert', dishes: [
    { name: 'Tiramisù della Casa', notes: 'Espresso, mascarpone and dark cocoa', price: 15 },
    { name: 'Panna Cotta al Limone', notes: 'Lemon panna cotta and candied peel', price: 14 },
  ] },
]

export const gallery = [
  { photo: 'villa', category: 'The estate' }, { photo: 'dawn', category: 'Lake Como' },
  { photo: 'garden', category: 'Interiors' }, { photo: 'dining', category: 'The estate' },
  { photo: 'boat', category: 'Lake Como' }, { photo: 'spa', category: 'The estate' },
  { photo: 'aurelia', category: 'Interiors' }, { photo: 'gardens', category: 'The estate' },
  { photo: 'bath', category: 'Interiors' }, { photo: 'sunset', category: 'Lake Como' },
  { photo: 'cuisine', category: 'The estate' }, { photo: 'lakeview', category: 'Interiors' },
] as const

const currency = new Intl.NumberFormat('en-IE', { style: 'currency', currency: 'EUR', maximumFractionDigits: 0 })
export const euros = (amount: number) => currency.format(amount)
