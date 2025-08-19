

export type ColorQuantity = {
  id: string;
  color: string;
  quantity: number;
};

export type ClothingItem = {
  id: string;
  name: string;
  description: string;
  category: 'ready-made' | 'tailored';
  photoUrl: string;
  minPrice: number;
  maxPrice: number;
  colors: ColorQuantity[];
  tags: string[];
  totalStock?: number;
};

export type Sale = {
  id: string;
  clothingItemId: string;
  colorId: string;
  quantity: number;
  price: number;
  date: Date;
  status: 'completed' | 'deposit';
  depositAmount?: number;
};

export type TailoredOrder = {
  id: string;
  materialDetails: string;
  designPhotoUrl: string;
  price: number;
  date: Date;
};

export type UserRole = 'admin' | 'sales-manager' | 'tailor';

export type UserProfile = {
    id: string; // This will be the Firebase Auth UID
    role: UserRole;
    displayName: string;
    photoUrl: string | null;
    email: string | null;
    createdAt: Date;
    status: 'pending' | 'active' | 'inactive';
}
