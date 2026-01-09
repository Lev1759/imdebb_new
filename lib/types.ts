export interface Product {
  id: string;
  name: string;
  slug: string;
  description: string;
  price: number;
  photoUrls: string[];
  category: string;
}

export interface CartItem {
  id: string;
  name: string;
  slug: string;
  photoUrl: string;
  price: number;
  quantity: number;
}
