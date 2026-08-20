export interface Pet {
  id: string;
  userId: string;
  name: string;
  species: 'Dog' | 'Cat' | 'Bird' | 'Small Pet' | 'Reptile' | 'Other';
  breed?: string;
  weightInKg: number;
  birthDate: string; // YYYY-MM-DD
  allergies: string[];
  activityLevel: 'Low' | 'Moderate' | 'High';
  createdAt: number;
}

export interface Product {
  id: string;
  name: string;
  description: string;
  price: number; // in cents (e.g., 1050 for $10.50)
  imageUrl: string;
  category: 'Food' | 'Treats' | 'Toys' | 'Accessories' | 'Health';
  speciesTarget: ('Dog' | 'Cat' | 'Bird' | 'Small Pet' | 'Reptile' | 'Other')[];
  ingredients?: string[]; // for the safe-cart logic
  weightInKg?: number;
}

export interface CartItem {
  product: Product;
  quantity: number;
}

export type UserRole = 'CUSTOMER' | 'ADMIN';

export interface UserDocument {
  uid: string;
  role: UserRole;
  createdAt: number;
}

export type Province = 'AB' | 'BC' | 'MB' | 'NB' | 'NL' | 'NS' | 'NT' | 'NU' | 'ON' | 'PE' | 'QC' | 'SK' | 'YT';

export interface Address {
  firstName: string;
  lastName: string;
  street: string;
  city: string;
  province: Province;
  postalCode: string;
}

export interface Order {
  id: string;
  userId: string;
  items: CartItem[];
  shippingAddress: Address;
  status: 'PENDING' | 'PAID' | 'SHIPPED' | 'DELIVERED';
  subtotal: number;
  taxAmount: number;
  shippingCost: number;
  total: number;
  createdAt: number;
}
