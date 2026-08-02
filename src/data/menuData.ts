import { IMAGES } from './images'

export interface MenuItem {
  id: string
  name: string
  description: string
  category: string
  image: string
  popular?: boolean
  priceOnRequest?: boolean
  featured?: boolean
}

export interface MenuCategory {
  id: string
  label: string
  icon: string
}

export const menuCategories: MenuCategory[] = [
  { id: 'all', label: 'All', icon: '🍽' },
  { id: 'popular', label: 'Popular', icon: '⭐' },
  { id: 'karahi', label: 'Karahi', icon: '🥘' },
  { id: 'bbq', label: 'BBQ', icon: '🔥' },
  { id: 'mutton', label: 'Mutton', icon: '🍖' },
  { id: 'chicken', label: 'Chicken', icon: '🍗' },
  { id: 'rice', label: 'Rice', icon: '🍚' },
  { id: 'breads', label: 'Breads', icon: '🫓' },
  { id: 'drinks', label: 'Drinks', icon: '🥤' },
  { id: 'desserts', label: 'Desserts', icon: '🍮' },
]

export const menuItems: MenuItem[] = [
  // Popular / Featured
  {
    id: 'dumba-karahi',
    name: 'Dumba Karahi',
    description: 'Whole lamb cooked in traditional karahi with rich, aromatic spices. A house specialty.',
    category: 'popular',
    image: IMAGES.dumbaKarahi,
    popular: true,
    featured: true,
    priceOnRequest: true,
  },
  {
    id: 'mutton-rosh',
    name: 'Mutton Rosh',
    description: 'Slow-cooked mutton in a deeply flavorful, traditional preparation.',
    category: 'popular',
    image: IMAGES.muttonRosh,
    popular: true,
    featured: true,
    priceOnRequest: true,
  },
  // Karahi
  {
    id: 'chicken-karahi',
    name: 'Chicken Karahi',
    description: 'Tender chicken cooked in a wok with tomatoes, ginger, and green chilies.',
    category: 'karahi',
    image: IMAGES.chickenKarahi,
    popular: true,
    priceOnRequest: true,
  },
  {
    id: 'mutton-karahi',
    name: 'Mutton Karahi',
    description: 'Mutton simmered in a classic karahi with fragrant spices and fresh coriander.',
    category: 'karahi',
    image: IMAGES.muttonKarahi,
    priceOnRequest: true,
  },
  // BBQ
  {
    id: 'seekh-kebab',
    name: 'Seekh Kebab',
    description: 'Minced meat skewers grilled over open flame with herbs and spices.',
    category: 'bbq',
    image: IMAGES.seekhKebab,
    popular: true,
    priceOnRequest: true,
  },
  {
    id: 'chicken-tikka',
    name: 'Chicken Tikka',
    description: 'Marinated chicken pieces char-grilled to perfection.',
    category: 'bbq',
    image: IMAGES.chickenTikka,
    priceOnRequest: true,
  },
  {
    id: 'malai-boti',
    name: 'Malai Boti',
    description: 'Creamy, marinated chicken cubes grilled with a smoky finish.',
    category: 'bbq',
    image: IMAGES.malaiBoti,
    priceOnRequest: true,
  },
  // Mutton
  {
    id: 'mutton-curry',
    name: 'Mutton Curry',
    description: 'Classic mutton curry slow-cooked in a rich, spiced gravy.',
    category: 'mutton',
    image: IMAGES.muttonCurry,
    priceOnRequest: true,
  },
  {
    id: 'mutton-paya',
    name: 'Mutton Paya',
    description: 'Traditional trotter stew, rich and hearty.',
    category: 'mutton',
    image: IMAGES.muttonPaya,
    priceOnRequest: true,
  },
  // Chicken
  {
    id: 'chicken-curry',
    name: 'Chicken Curry',
    description: 'Home-style chicken curry with a comforting, spiced gravy.',
    category: 'chicken',
    image: IMAGES.chickenCurry,
    priceOnRequest: true,
  },
  {
    id: 'chicken-handi',
    name: 'Chicken Handi',
    description: 'Chicken slow-cooked in a clay pot with yogurt and aromatic spices.',
    category: 'chicken',
    image: IMAGES.chickenHandi,
    priceOnRequest: true,
  },
  // Rice
  {
    id: 'biryani',
    name: 'Biryani',
    description: 'Fragrant basmati rice layered with spiced meat and saffron.',
    category: 'rice',
    image: IMAGES.biryani,
    popular: true,
    priceOnRequest: true,
  },
  {
    id: 'pulao',
    name: 'Pulao',
    description: 'Aromatic rice cooked with tender meat and whole spices.',
    category: 'rice',
    image: IMAGES.pulao,
    priceOnRequest: true,
  },
  // Breads
  {
    id: 'naan',
    name: 'Naan',
    description: 'Freshly baked in tandoor — plain, butter, or garlic.',
    category: 'breads',
    image: IMAGES.naan,
    priceOnRequest: true,
  },
  {
    id: 'tandoori-roti',
    name: 'Tandoori Roti',
    description: 'Whole wheat bread baked in traditional clay tandoor.',
    category: 'breads',
    image: IMAGES.tandooriRoti,
    priceOnRequest: true,
  },
  // Drinks
  {
    id: 'chai',
    name: 'Doodh Pati Chai',
    description: 'Rich, creamy Pakistani-style milk tea.',
    category: 'drinks',
    image: IMAGES.chai,
    popular: true,
    priceOnRequest: true,
  },
  {
    id: 'lassi',
    name: 'Lassi',
    description: 'Refreshing yogurt drink — sweet or salty.',
    category: 'drinks',
    image: IMAGES.lassi,
    priceOnRequest: true,
  },
  // Desserts
  {
    id: 'gulab-jamun',
    name: 'Gulab Jamun',
    description: 'Soft, warm milk dumplings soaked in cardamom syrup.',
    category: 'desserts',
    image: IMAGES.gulabJamun,
    priceOnRequest: true,
  },
  {
    id: 'kheer',
    name: 'Kheer',
    description: 'Traditional rice pudding with cardamom and nuts.',
    category: 'desserts',
    image: IMAGES.kheer,
    priceOnRequest: true,
  },
]
