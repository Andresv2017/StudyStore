export interface Category {
  id: number;
  name: string;
  description: string;
  slug: string;
  parent?: number | null;
}

export interface Product {
  id: number;
  name: string;
  description: string;
  price: number;
  image: string;
  categoryId?: number | null;
  categorySlug?: string;
  featured?: boolean;
  tags?: string[];
}

export interface CartItem {
  product: Product;
  quantity: number;
}

export interface ShippingDetails {
  fullName: string;
  email: string;
  address: string;
  city: string;
  postalCode: string;
  notes?: string;
}

export interface UserProfile {
  id: number;
  name: string;
  email: string;
  phone: string;
  role: 'customer' | 'admin' | 'support';
  address?: string;
  avatar?: string;
}
