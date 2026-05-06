export interface SanityProduct {
  _id: string;
  name: string;
  description: string;
  image: { asset: { _ref: string } };
  stock: number; // 0 = sin stock, -1 = por pedido, >0 = en stock
  colors: string[]; // array of hex color strings like ["#ff0000", "#00ff00"]
  category?: string;
}

export interface SanityContact {
  address: string;
  description: string;
  googleMapsEmbedUrl: string;
}