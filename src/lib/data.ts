
import type { ClothingItem, Sale, TailoredOrder } from './types';

export const initialClothingItems: ClothingItem[] = [
  {
    id: 'd1',
    name: 'Elegant Evening Gown',
    description: 'A stunning floor-length gown perfect for formal events. Features intricate lacework and a flowing silhouette.',
    category: 'ready-made',
    photoUrl: 'https://placehold.co/600x800.png',
    minPrice: 250,
    maxPrice: 400,
    colors: [
      { id: 'c1', color: 'Midnight Blue', quantity: 10 },
      { id: 'c2', color: 'Ruby Red', quantity: 5 },
    ],
    tags: ['evening wear', 'formal', 'lace', 'gown'],
  },
  {
    id: 'd2',
    name: 'Casual Sundress',
    description: 'A light and airy sundress with a floral pattern. Ideal for a day out or a casual get-together.',
    category: 'ready-made',
    photoUrl: 'https://placehold.co/600x800.png',
    minPrice: 60,
    maxPrice: 90,
    colors: [
      { id: 'c3', color: 'Sunny Yellow', quantity: 25 },
      { id: 'c4', color: 'Sky Blue', quantity: 20 },
    ],
    tags: ['casual', 'summer', 'floral', 'sundress'],
  },
  {
    id: 'd3',
    name: 'Bespoke Wedding Dress',
    description: 'A custom-tailored wedding dress designed to your specifications. Created with the finest silks and satins.',
    category: 'tailored',
    photoUrl: 'https://placehold.co/600x800.png',
    minPrice: 1500,
    maxPrice: 3000,
    colors: [{ id: 'c5', color: 'Ivory White', quantity: 1 }],
    tags: ['wedding', 'bespoke', 'silk', 'bridal'],
  },
];

export const initialSales: Sale[] = [
  {
    id: 's1',
    clothingItemId: 'd2',
    photoUrl: 'https://placehold.co/600x800.png',
    price: 75,
    date: new Date('2023-10-15T14:30:00Z'),
  },
];

export const initialTailoredOrders: TailoredOrder[] = [
  {
    id: 'to1',
    materialDetails: 'Imported French lace with silk lining and pearl beads.',
    designPhotoUrl: 'https://placehold.co/600x800.png',
    price: 2200,
    date: new Date('2023-10-20T10:00:00Z'),
  },
];
