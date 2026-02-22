export interface Painting {
  id: string;
  title: string;
  artist: string;
  year: number;
  price: number;
  medium: string;
  dimensions: string;
  description: string;
  imageUrl: string;
  category: 'Abstract' | 'Landscape' | 'Portrait' | 'Still Life' | 'Modern';
}

export interface CartItem extends Painting {
  quantity: number;
}
