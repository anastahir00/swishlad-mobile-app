export interface ProductReview {
  id: string;
  /** Whole stars from 1 to 5. */
  rating: number;
  text: string;
}

export interface Product {
  id: string;
  name: string;
  category: string;
  description: string;
  imageUrl: string;
  /** Integer PKR minor units (100 paisa = Rs 1). */
  pricePaisa: number;
  reviews: ProductReview[];
}
