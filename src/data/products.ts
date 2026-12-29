import { Image } from 'react-native';
import type { Product } from '../types/product';

function productImage(asset: number): string {
  return Image.resolveAssetSource(asset)?.uri ?? '';
}

export const mockProducts: Product[] = [
  {
    id: 'track-jacket',
    name: 'Track Jacket',
    category: 'Outerwear',
    description: 'Cobalt nylon shell with a stand collar and white piping.',
    pricePaisa: 450000,
    imageUrl: productImage(require('../assets/products/track-jacket.jpg')),
    reviews: [
      {
        id: 'track-jacket-1',
        rating: 5,
        text: 'Light enough for my evening runs.',
      },
    ],
  },
  {
    id: 'core-cap',
    name: 'Core Cap',
    category: 'Accessories',
    description: 'Black six-panel cap with a curved brim and adjustable back.',
    pricePaisa: 150000,
    imageUrl: productImage(require('../assets/products/core-cap.jpg')),
    reviews: [],
  },
  {
    id: 'relaxed-hoodie',
    name: 'Relaxed Hoodie',
    category: 'Tops',
    description: 'Charcoal pullover with dropped shoulders and a pouch pocket.',
    pricePaisa: 360000,
    imageUrl: productImage(require('../assets/products/relaxed-hoodie.jpg')),
    reviews: [
      {
        id: 'relaxed-hoodie-1',
        rating: 4,
        text: 'Soft inside, but the sleeves run long.',
      },
    ],
  },
  {
    id: 'everyday-tee',
    name: 'Everyday Tee',
    category: 'Tops',
    description: 'Boxy ivory cotton tee with a ribbed crew neck.',
    pricePaisa: 180000,
    imageUrl: productImage(require('../assets/products/everyday-tee.jpg')),
    reviews: [],
  },
  {
    id: 'utility-overshirt',
    name: 'Utility Overshirt',
    category: 'Outerwear',
    description: 'Olive button-up layer with two flap pockets.',
    pricePaisa: 520000,
    imageUrl: productImage(require('../assets/products/utility-overshirt.jpg')),
    reviews: [
      {
        id: 'utility-overshirt-1',
        rating: 5,
        text: 'Both chest pockets fit my phone.',
      },
    ],
  },
  {
    id: 'canvas-tote',
    name: 'Canvas Tote',
    category: 'Accessories',
    description: 'Natural canvas bag with wide straps and a reinforced base.',
    pricePaisa: 210000,
    imageUrl: productImage(require('../assets/products/canvas-tote.jpg')),
    reviews: [
      {
        id: 'canvas-tote-1',
        rating: 3,
        text: 'Sturdy handles. I wish it had a zip.',
      },
    ],
  },
  {
    id: 'stripe-polo',
    name: 'Stripe Polo',
    category: 'Tops',
    description: 'Navy and white striped polo with a two-button placket.',
    pricePaisa: 295000,
    imageUrl: productImage(require('../assets/products/stripe-polo.jpg')),
    reviews: [],
  },
  {
    id: 'rib-beanie',
    name: 'Rib Beanie',
    category: 'Accessories',
    description: 'Burgundy ribbed knit hat with a fold-over cuff.',
    pricePaisa: 125000,
    imageUrl: productImage(require('../assets/products/rib-beanie.jpg')),
    reviews: [],
  },
];

export function getProductById(id: string): Product | undefined {
  return mockProducts.find(product => product.id === id);
}
