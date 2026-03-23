export interface ServiceCategory {
  id: string;
  name: string;
  icon: string;
  description: string;
  image: string;
}

export interface ServiceProvider {
  id: string;
  name: string;
  categoryId: string;
  categoryName: string;
  rating: number;
  reviewsCount: number;
  priceRange: string;
  image: string;
  phone: string;
  experience: number;
  location: string;
  description: string;
  servicesOffered: ServiceItem[];
  reviews: Review[];
  available: boolean;
}

export interface ServiceItem {
  name: string;
  price: number;
  duration: string;
}

export interface Booking {
  id: string;
  providerId: string;
  providerName: string;
  providerImage: string;
  serviceName: string;
  categoryName: string;
  date: string;
  time: string;
  address: string;
  phone: string;
  status: 'Pending' | 'Confirmed' | 'Completed' | 'Cancelled';
  notes: string;
  totalPrice: number;
}

export interface Review {
  id: string;
  userName: string;
  rating: number;
  comment: string;
  date: string;
}

export interface User {
  id: string;
  name: string;
  email: string;
  phone: string;
}
