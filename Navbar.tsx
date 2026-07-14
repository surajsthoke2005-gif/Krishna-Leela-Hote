export interface MenuItem {
  id: string;
  name: string;
  nameMarathi?: string;
  price: number;
  description: string;
  category: 'Starters' | 'Chinese' | 'Punjabi' | 'South Indian' | 'Breakfast' | 'Beverages' | 'Desserts' | 'Main Course' | 'Rice' | 'Roti';
  image: string;
  isPopular?: boolean;
  isSpicy?: boolean;
  isGlutenFree?: boolean;
}

export interface Review {
  id: string;
  name: string;
  rating: number;
  comment: string;
  date: string;
  location: string;
  avatar: string;
}

export interface GalleryItem {
  id: string;
  url: string;
  title: string;
  category: 'restaurant' | 'food' | 'kitchen' | 'guests';
}

export interface SignatureExperience {
  id: string;
  title: string;
  description: string;
  iconName: string;
}

export interface BookingDetails {
  name: string;
  phone: string;
  guests: number;
  date: string;
  time: string;
  occasion: string;
  specialRequests?: string;
  tableType?: string;
}
