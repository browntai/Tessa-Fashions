
import type { ClothingItem, Sale, TailoredOrder } from './types';

export const initialClothingItems: ClothingItem[] = [
  {
    id: 'd1',
    name: 'Classic A-Line Dress',
    description: 'A timeless A-line dress, perfect for any occasion. Made with high-quality cotton.',
    category: 'ready-made',
    photoUrl: 'https://placehold.co/400x400.png',
    minPrice: 3500,
    maxPrice: 4500,
    colors: [
      { id: 'c1-1', color: 'Navy Blue', quantity: 5 },
      { id: 'c1-2', color: 'Burgundy', quantity: 3 },
    ],
    tags: ['classic', 'formal', 'workwear'],
  },
  {
    id: 'd2',
    name: 'Floral Maxi Dress',
    description: 'A beautiful and breezy floral maxi dress for sunny days. Features a lightweight fabric and vibrant print.',
    category: 'ready-made',
    photoUrl: 'https://placehold.co/400x400.png',
    minPrice: 4000,
    maxPrice: 5000,
    colors: [
        { id: 'c2-1', color: 'Sunset Orange', quantity: 4 },
        { id: 'c2-2', color: 'Ocean Blue', quantity: 6 },
    ],
    tags: ['summer', 'floral', 'casual', 'vacation'],
  },
  {
    id: 'd3',
    name: 'Tailored Sheath Dress',
    description: 'A sophisticated and elegant sheath dress, custom-tailored for a perfect fit. Ideal for formal events.',
    category: 'tailored',
    photoUrl: 'https://placehold.co/400x400.png',
    minPrice: 7000,
    maxPrice: 9000,
    colors: [],
    tags: ['elegant', 'formal', 'custom', 'eveningwear'],
  },
  {
    id: 'd4',
    name: 'Casual Shirt Dress',
    description: 'A comfortable and stylish shirt dress for a relaxed, chic look. Comes with a matching belt.',
    category: 'ready-made',
    photoUrl: 'https://placehold.co/400x400.png',
    minPrice: 3000,
    maxPrice: 3800,
    colors: [
        { id: 'c4-1', color: 'Khaki', quantity: 8 },
        { id: 'c4-2', color: 'White', quantity: 7 },
    ],
    tags: ['casual', 'chic', 'weekend'],
    },
];

export const initialSales: Sale[] = [
    {
        id: 's1',
        clothingItemId: 'd2',
        photoUrl: 'https://placehold.co/400x400.png',
        price: 4200,
        date: new Date('2024-05-15T14:30:00'),
    },
    {
        id: 's2',
        clothingItemId: 'd1',
        photoUrl: 'https://placehold.co/400x400.png',
        price: 3800,
        date: new Date('2024-05-20T11:00:00'),
    },
];

export const initialTailoredOrders: TailoredOrder[] = [
    {
        id: 'to1',
        materialDetails: 'Champagne silk with hand-stitched pearl beading.',
        designPhotoUrl: 'https://placehold.co/400x400.png',
        price: 8500,
        date: new Date('2024-06-01T16:00:00'),
    },
];
