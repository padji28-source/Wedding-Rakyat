export type Package = {
  id: number;
  name: string;
  slug: string;
  description: string;
  facilities: string[];
  price: number;
  imageUrl: string;
};

export type Promo = {
  id: number;
  code: string;
  discountType: 'percentage' | 'fixed';
  discountValue: number;
  description: string;
};
