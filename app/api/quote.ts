
export interface Product {
  id: string;
  name: string;
  description: string;
  image: string;
  category: 'lumber' | 'furniture' | 'firewood';
}

export interface QuoteRequest {
  name: string;
  email: string;
  phone: string;
  userType: 'contractor' | 'hobbyist' | 'homeowner';
  projectDetails: string;
  isCustomSize: boolean;
}

export enum ServiceType {
  MILLING = 'Custom Milling',
  FURNITURE = 'Handcrafted Furniture',
  FIREWOOD = 'Bulk Firewood',
  CONTRACTOR = 'Contractor Supply'
}
