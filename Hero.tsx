import { MenuItem, Review, GalleryItem, SignatureExperience } from './types';

export const SIGNATURE_EXPERIENCES: SignatureExperience[] = [
  {
    id: 'exp-1',
    title: 'Fine Dining',
    description: 'Immerse in an ambient, luxury setting with warm lighting, wood-paneled walls, and premium cutlery designed for upscale family get-togethers.',
    iconName: 'UtensilsCrossed'
  },
  {
    id: 'exp-2',
    title: 'Live Kitchen',
    description: 'Watch our master culinary chefs cook your delicacies right in front of you, bringing fire, aroma, and absolute transparency to your plate.',
    iconName: 'Flame'
  },
  {
    id: 'exp-3',
    title: 'Fresh Ingredients',
    description: 'We source 100% pure vegetarian, farm-fresh ingredients daily. Absolutely zero artificial preservatives or food stabilizers are used.',
    iconName: 'Salad'
  },
  {
    id: 'exp-4',
    title: 'Family Seating',
    description: 'Exclusive private and semi-private comfortable seating arrangements designed to give families a warm, memorable dining experience.',
    iconName: 'Users'
  },
  {
    id: 'exp-5',
    title: 'Easy Parking',
    description: 'Spacious, secure, and easily accessible valet and self-parking spaces directly in front of the premium brick-architecture façade.',
    iconName: 'Car'
  },
  {
    id: 'exp-6',
    title: 'Prime Location',
    description: 'Conveniently situated in the heart of Bhusawal, offering an upscale sanctuary for locals and travelers near the main junction.',
    iconName: 'MapPin'
  }
];

export const MENU_ITEMS: MenuItem[] = [
  // Starters
  {
    id: 'menu-1',
    name: 'Cheese Balls',
    nameMarathi: 'चीज बॉल्स',
    price: 180,
    description: 'Gooey mozzarella and cheddar core wrapped in a golden crispy herb crust. Served with house-special garlic-aioli dip.',
    category: 'Starters',
    image: 'https://images.unsplash.com/photo-1541532713592-79a0317b6b77?auto=format&fit=crop&q=80&w=600',
    isPopular: true
  },
  {
    id: 'menu-2',
    name: 'Paneer 65',
    nameMarathi: 'पनीर ६५',
    price: 210,
    description: 'Crispy cubed cottage cheese tossed in a fiery Southern curry leaf tempering, crushed black pepper, and yogurt glaze.',
    category: 'Starters',
    image: 'https://images.unsplash.com/photo-1601050690597-df056fb4ce78?auto=format&fit=crop&q=80&w=600',
    isSpicy: true
  },
  {
    id: 'menu-3',
    name: 'Veg Manchurian',
    nameMarathi: 'व्हेज मंचुरियन',
    price: 190,
    description: 'Deep-fried vegetable dumplings tossed in a rich, tangy ginger-garlic sauce with green onions and premium dark soy.',
    category: 'Chinese',
    image: 'https://images.unsplash.com/photo-1534422298391-e4f8c172dddb?auto=format&fit=crop&q=80&w=600',
    isPopular: true
  },
  
  // Chinese
  {
    id: 'menu-4',
    name: 'Veg Hakka Noodles',
    nameMarathi: 'व्हेज हक्का नुडल्स',
    price: 220,
    description: 'Wok-tossed artisan wheat noodles with julienned colorful bell peppers, purple cabbage, and crunch carrots, infused with sesame oil.',
    category: 'Chinese',
    image: 'https://images.unsplash.com/photo-1585032226651-759b368d7246?auto=format&fit=crop&q=80&w=600'
  },
  {
    id: 'menu-5',
    name: 'Triple Fried Rice',
    nameMarathi: 'ट्रिपल फ्राईड राईस',
    price: 260,
    description: 'A stellar combination of crispy noodles, vegetable fried rice, and a sizzling savory Chinese gravy loaded with fresh herbs.',
    category: 'Rice',
    image: 'https://images.unsplash.com/photo-1603133872878-685f5888c3cf?auto=format&fit=crop&q=80&w=600',
    isPopular: true,
    isSpicy: true
  },

  // South Indian & Breakfast
  {
    id: 'menu-6',
    name: 'Masala Dosa',
    nameMarathi: 'मसाला डोसा',
    price: 130,
    description: 'A crisp, golden golden-rice crêpe smeared with dynamic gunpowder chutney, stuffed with tempered spiced potato smash.',
    category: 'South Indian',
    image: 'https://images.unsplash.com/photo-1668236543090-82eba5ee5976?auto=format&fit=crop&q=80&w=600',
    isPopular: true
  },
  {
    id: 'menu-7',
    name: 'Medu Vada Sambar',
    nameMarathi: 'मेदू वडा सांबार',
    price: 110,
    description: 'Two crispy yet fluffy black-lentil doughnuts served with rich vegetable sambar stew and freshly grated coconut dip.',
    category: 'Breakfast',
    image: 'https://images.unsplash.com/photo-1589301760014-d929f3979dbc?auto=format&fit=crop&q=80&w=600'
  },

  // Punjabi & Main Course
  {
    id: 'menu-8',
    name: 'Paneer Tikka Masala',
    nameMarathi: 'पनीर टिक्का मसाला',
    price: 280,
    description: 'Clay-oven charred paneer cubes simmered in a velvet-smooth, spiced tomato-butter emulsion, accented with dry fenugreek.',
    category: 'Punjabi',
    image: 'https://images.unsplash.com/photo-1631452180519-c014fe946bc7?auto=format&fit=crop&q=80&w=600',
    isPopular: true
  },
  {
    id: 'menu-9',
    name: 'Dal Makhani Gold',
    nameMarathi: 'डाळ मखनी गोल्ड',
    price: 240,
    description: 'Slow-simmered black lentils and red kidney beans cooked overnight on glowing embers with cream, pure butter, and spices.',
    category: 'Main Course',
    image: 'https://images.unsplash.com/photo-1546833999-b9f581a1996d?auto=format&fit=crop&q=80&w=600'
  },
  
  // Roti
  {
    id: 'menu-10',
    name: 'Butter Garlic Naan',
    nameMarathi: 'बटर गार्लिक नान',
    price: 65,
    description: 'Leavened clay-oven flatbread flavored with minced roasted garlic, fresh cilantro, and a lavish brush of organic butter.',
    category: 'Roti',
    image: 'https://images.unsplash.com/photo-1601050690597-df056fb4ce78?auto=format&fit=crop&q=80&w=600'
  },

  // Beverages & Desserts
  {
    id: 'menu-11',
    name: 'Chocolate Milkshake',
    nameMarathi: 'चॉकलेट मिल्कशेक',
    price: 140,
    description: 'Creamy blend of single-origin cocoa, whole milk, and Belgian dark chocolate gelato, finished with dynamic whipped cream peaks.',
    category: 'Beverages',
    image: 'https://images.unsplash.com/photo-1572490122747-3968b75cc699?auto=format&fit=crop&q=80&w=600'
  },
  {
    id: 'menu-12',
    name: 'Gulab Jamun with Rabri',
    nameMarathi: 'गुलाब जामून रबडी',
    price: 150,
    description: 'Warm, golden khoya dumplings soaked in rose-cardamom syrup, layered beautifully on slow-reduced condensed milk rabri.',
    category: 'Desserts',
    image: 'https://images.unsplash.com/photo-1589301760014-d929f3979dbc?auto=format&fit=crop&q=80&w=600',
    isPopular: true
  }
];

export const GALLERY_ITEMS: GalleryItem[] = [
  {
    id: 'gal-1',
    url: 'https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&q=80&w=800',
    title: 'Luxury Family Dining Setup',
    category: 'restaurant'
  },
  {
    id: 'gal-2',
    url: 'https://images.unsplash.com/photo-1552566626-52f8b828add9?auto=format&fit=crop&q=80&w=800',
    title: 'Modern Wood Interiors & Terracotta Facade',
    category: 'restaurant'
  },
  {
    id: 'gal-3',
    url: 'https://images.unsplash.com/photo-1556910103-1c02745aae4d?auto=format&fit=crop&q=80&w=800',
    title: 'Master Chef Tossing Live Noodles',
    category: 'kitchen'
  },
  {
    id: 'gal-4',
    url: 'https://images.unsplash.com/photo-1631452180519-c014fe946bc7?auto=format&fit=crop&q=80&w=800',
    title: 'Plating our Signature Paneer Tikka Masala',
    category: 'food'
  },
  {
    id: 'gal-5',
    url: 'https://images.unsplash.com/photo-1529156069898-49953e39b3ac?auto=format&fit=crop&q=80&w=800',
    title: 'Families Enjoying Celebratory Dining',
    category: 'guests'
  },
  {
    id: 'gal-6',
    url: 'https://images.unsplash.com/photo-1414235077428-338989a2e8c0?auto=format&fit=crop&q=80&w=800',
    title: 'Fine Ambient Dining Vignette',
    category: 'restaurant'
  },
  {
    id: 'gal-7',
    url: 'https://images.unsplash.com/photo-1543007630-9710e4a00a20?auto=format&fit=crop&q=80&w=800',
    title: 'Exquisite Plating Detail',
    category: 'food'
  },
  {
    id: 'gal-8',
    url: 'https://images.unsplash.com/photo-1577219491135-ce391730fb2c?auto=format&fit=crop&q=80&w=800',
    title: 'Interactive Live Grill Experience',
    category: 'kitchen'
  }
];

export const REVIEWS: Review[] = [
  {
    id: 'rev-1',
    name: 'Aniket Kulkarni',
    rating: 5,
    comment: 'The interior is absolutely luxurious. It feels like eating at a premium restaurant in Mumbai. The Paneer Tikka Masala is rich, aromatic, and cooked to perfection. The live kitchen is a stellar touch!',
    date: '2026-06-28',
    location: 'Bhusawal, MH',
    avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=150'
  },
  {
    id: 'rev-2',
    name: 'Priyanka Patil',
    rating: 5,
    comment: 'Finally a modern, stylish family dining spot in Bhusawal! We celebrated my parent\'s anniversary here. The staff was incredibly welcoming, and the Triple Fried Rice was absolutely delicious. 100% recommended!',
    date: '2026-07-04',
    location: 'Jalgaon, MH',
    avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&q=80&w=150'
  },
  {
    id: 'rev-3',
    name: 'Ramesh Sharma',
    rating: 5,
    comment: 'Excellent hygiene and gorgeous ambient lighting. I am very particular about vegetarian cleanliness, and Krishna Leela is pristine. The Cheese Balls are a kids\' favorite, and South Indian options are authentic.',
    date: '2026-07-10',
    location: 'Bhusawal Junction',
    avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&q=80&w=150'
  },
  {
    id: 'rev-4',
    name: 'Sneha Deshmukh',
    rating: 5,
    comment: 'Loved the live kitchen experience! You can literally see the purity of oil and ingredients used. Their chocolate milkshake is so thick and creamy, and the Marathi hospitality is heartwarming.',
    date: '2026-07-12',
    location: 'Pune, MH',
    avatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?auto=format&fit=crop&q=80&w=150'
  }
];
