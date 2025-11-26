export interface User {
  id: string;
  name: string;
  email: string;
  role: 'admin' | 'vendedor';
  password: string;
}

export interface Product {
  id: string;
  name: string;
  price: number;
  stock: number;
}

export interface Client {
  id: string;
  name: string;
  contact: string;
}

export interface Order {
  id: string;
  vendorId: string;
  clientId: string;
  products: { productId: string; quantity: number }[];
  total: number;
  status: 'pending' | 'approved' | 'delivered';
  createdAt: Date;
}

export interface JWTPayload {
  userId: string;
  role: string;
}