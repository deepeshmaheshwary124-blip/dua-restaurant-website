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

const img = (id: string, w = 600) =>
  `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&w=${w}&q=80`

export const menuItems: MenuItem[] = [
  // Popular / Featured
  {
    id: 'dumba-karahi',
    name: 'Dumba Karahi',
    description: 'Whole lamb cooked in traditional karahi with rich, aromatic spices. A house specialty.',
    category: 'popular',
    image: img('1610057099443-fde8c4d50f91'),
    popular: true,
    featured: true,
    priceOnRequest: true,
  },
  {
    id: 'mutton-rosh',
    name: 'Mutton Rosh',
    description: 'Slow-cooked mutton in a deeply flavorful, traditional preparation.',
    category: 'popular',
    image: img('1606755962773-d324e0a13086'),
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
    image: img('1565557623262-b51c2513a641'),
    popular: true,
    priceOnRequest: true,
  },
  {
    id: 'mutton-karahi',
    name: 'Mutton Karahi',
    description: 'Mutton simmered in a classic karahi with fragrant spices and fresh coriander.',
    category: 'karahi',
    image: img('1631452180519-c014fe946bc7'),
    priceOnRequest: true,
  },
  // BBQ
  {
    id: 'seekh-kebab',
    name: 'Seekh Kebab',
    description: 'Minced meat skewers grilled over open flame with herbs and spices.',
    category: 'bbq',
    image: img('1551218808-94e220e084d2'),
    popular: true,
    priceOnRequest: true,
  },
  {
    id: 'chicken-tikka',
    name: 'Chicken Tikka',
    description: 'Marinated chicken pieces char-grilled to perfection.',
    category: 'bbq',
    image: img('1599487488170-d11ec9c172f0'),
    priceOnRequest: true,
  },
  {
    id: 'malai-boti',
    name: 'Malai Boti',
    description: 'Creamy, marinated chicken cubes grilled with a smoky finish.',
    category: 'bbq',
    image: img('1555939594-58d7cb561ad1'),
    priceOnRequest: true,
  },
  // Mutton
  {
    id: 'mutton-curry',
    name: 'Mutton Curry',
    description: 'Classic mutton curry slow-cooked in a rich, spiced gravy.',
    category: 'mutton',
    image: img('1589302168068-964664d93dc0'),
    priceOnRequest: true,
  },
  {
    id: 'mutton-paya',
    name: 'Mutton Paya',
    description: 'Traditional trotter stew, rich and hearty.',
    category: 'mutton',
    image: img('1535732759880-bbd5c7265e3f'),
    priceOnRequest: true,
  },
  // Chicken
  {
    id: 'chicken-curry',
    name: 'Chicken Curry',
    description: 'Home-style chicken curry with a comforting, spiced gravy.',
    category: 'chicken',
    image: img('1569058242253-92a9c755a0ec'),
    priceOnRequest: true,
  },
  {
    id: 'chicken-handi',
    name: 'Chicken Handi',
    description: 'Chicken slow-cooked in a clay pot with yogurt and aromatic spices.',
    category: 'chicken',
    image: img('1473093226795-af9932fe5856'),
    priceOnRequest: true,
  },
  // Rice
  {
    id: 'biryani',
    name: 'Biryani',
    description: 'Fragrant basmati rice layered with spiced meat and saffron.',
    category: 'rice',
    image: img('1551183053-bf91a1d81141'),
    popular: true,
    priceOnRequest: true,
  },
  {
    id: 'pulao',
    name: 'Pulao',
    description: 'Aromatic rice cooked with tender meat and whole spices.',
    category: 'rice',
    image: img('1604908176997-125f25cc6f3d'),
    priceOnRequest: true,
  },
  // Breads
  {
    id: 'naan',
    name: 'Naan',
    description: 'Freshly baked in tandoor — plain, butter, or garlic.',
    category: 'breads',
    image: img('1601050690597-df0568f70950'),
    priceOnRequest: true,
  },
  {
    id: 'tandoori-roti',
    name: 'Tandoori Roti',
    description: 'Whole wheat bread baked in traditional clay tandoor.',
    category: 'breads',
    image: img('1540189549336-e6e99c3679fe'),
    priceOnRequest: true,
  },
  // Drinks
  {
    id: 'chai',
    name: 'Doodh Pati Chai',
    description: 'Rich, creamy Pakistani-style milk tea.',
    category: 'drinks',
    image: img('1571934811356-5cc061b6821f'),
    popular: true,
    priceOnRequest: true,
  },
  {
    id: 'lassi',
    name: 'Lassi',
    description: 'Refreshing yogurt drink — sweet or salty.',
    category: 'drinks',
    image: img('1481931098730-318b6f776db0'),
    priceOnRequest: true,
  },
  // Desserts
  {
    id: 'gulab-jamun',
    name: 'Gulab Jamun',
    description: 'Soft, warm milk dumplings soaked in cardamom syrup.',
    category: 'desserts',
    image: img('1467003909585-2f8a72700288'),
    priceOnRequest: true,
  },
  {
    id: 'kheer',
    name: 'Kheer',
    description: 'Traditional rice pudding with cardamom and nuts.',
    category: 'desserts',
    image: img('1455619452474-d2be8b1e70cd'),
    priceOnRequest: true,
  },
]
