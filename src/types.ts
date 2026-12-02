export interface Wish {
  id: string;
  title: string;
  url: string;
  image_url: string | null;
  price: string | null;
  store: string | null;
  note: string | null;
  created_at: string;
}

export interface ProductResult {
  title: string;
  url: string;
  image_url: string | null;
  price: string | null;
  store: string | null;
}

export type NewWish = ProductResult & { note?: string | null };
