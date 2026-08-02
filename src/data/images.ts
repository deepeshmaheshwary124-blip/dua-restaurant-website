// Centralized image map — uses local images from public/images/
// import.meta.env.BASE_URL handles both dev (/) and production (/dua-restaurant-website/) paths

const base = import.meta.env.BASE_URL
const img = (name: string) => `${base}images/${name}`

export const IMAGES = {
  // Hero
  heroBg: img('hero-bg.jpg'),
  
  // About
  about1: img('about-1.jpg'),
  about2: img('about-2.jpg'),
  
  // Popular Dishes
  dumbaKarahi: img('dumba-karahi.jpg'),
  muttonRosh: img('mutton-rosh.jpg'),
  
  // Menu items
  chickenKarahi: img('chicken-karahi.jpg'),
  muttonKarahi: img('mutton-karahi.jpg'),
  seekhKebab: img('seekh-kebab.jpg'),
  bbqSkewers: img('bbq-skewers.jpg'),
  chickenTikka: img('chicken-tikka.jpg'),
  malaiBoti: img('malai-boti.jpg'),
  muttonCurry: img('mutton-curry.jpg'),
  muttonPaya: img('mutton-paya.jpg'),
  chickenCurry: img('chicken-curry.jpg'),
  chickenHandi: img('chicken-handi.jpg'),
  biryani: img('biryani.jpg'),
  pulao: img('pulao.jpg'),
  naan: img('naan.jpg'),
  tandooriRoti: img('tandoori-roti.jpg'),
  chai: img('chai.jpg'),
  lassi: img('lassi.jpg'),
  gulabJamun: img('gulab-jamun.jpg'),
  kheer: img('kheer.jpg'),
  
  // Gallery
  gallery1: img('gallery-1.jpg'),
  gallery2: img('gallery-2.jpg'),
  gallery3: img('about-1.jpg'), // restaurant interior
  gallery4: img('chicken-tikka.jpg'),
  gallery5: img('about-2.jpg'), // restaurant exterior
  gallery6: img('chai.jpg'),
  gallery7: img('naan.jpg'),
  gallery8: img('gulab-jamun.jpg'),
  gallery9: img('chicken-curry.jpg'),
} as const
