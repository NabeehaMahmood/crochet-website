export interface Product {
  id: string;
  name: string;
  description: string;
  price: number;
  category: string;
  imageUrl: string;
  inStock: boolean;
}

export interface CartItem extends Product {
  quantity: number;
}

export interface CustomRequest {
  id: string;
  name: string;
  email: string;
  phone: string;
  description: string;
  budget: string;
  imageUrls?: string[];
  status: 'pending' | 'in-progress' | 'completed';
  createdAt: Date;
}

export interface Order {
  id: string;
  items: CartItem[];
  total: number;
  customerName: string;
  customerEmail: string;
  customerPhone: string;
  shippingAddress: string;
  status: 'pending' | 'processing' | 'shipped' | 'delivered';
  createdAt: Date;
  stripePaymentId?: string;
}
