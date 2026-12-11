export type Language = 'en' | 'am';

export type VehicleCategory =
  | 'Sedans'
  | 'SUVs'
  | 'Pickup Trucks'
  | 'Luxury Vehicles'
  | 'Electric Vehicles'
  | 'Hybrid Vehicles'
  | 'Family Vehicles'
  | 'Commercial Vehicles';

export type FuelType = 'Petrol' | 'Diesel' | 'Electric' | 'Hybrid';

export type TransmissionType = 'Automatic' | 'Manual';

export type VehicleCondition = 'Brand New' | 'Showroom Certified' | 'Low Mileage';

export type ListingStatus = 'Available' | 'Reserved' | 'Sold';

export type EthiopianLocation =
  | 'Addis Ababa'
  | 'Bole'
  | 'CMC'
  | 'Kazanchis'
  | 'Megenagna'
  | 'Sar Bet'
  | 'Dire Dawa'
  | 'Hawassa'
  | 'Bahir Dar'
  | 'Adama'
  | 'Gondar'
  | 'Jimma';

export interface VehicleGalleryItem {
  url: string;
  labelEn: string;
  labelAm: string;
  focalClass?: string;
}

export interface Vehicle {
  id: string;
  brand: string;
  model: string;
  year: number;
  priceEtb: number;
  category: VehicleCategory;
  transmission: TransmissionType;
  fuelType: FuelType;
  mileageKm: number;
  engineSpec: string;
  exteriorColor: string;
  exteriorColorAm: string;
  location: EthiopianLocation;
  condition: VehicleCondition;
  status: ListingStatus;
  featured: boolean;
  popularityScore: number;
  addedAt: string;
  descriptionEn: string;
  descriptionAm: string;
  featuresEn: string[];
  featuresAm: string[];
  image: string;
  gallery: VehicleGalleryItem[];
}

export interface InquiryRecord {
  id: string;
  type: 'viewing' | 'test-drive' | 'general';
  fullName: string;
  phone: string;
  email: string;
  preferredVehicle: string;
  preferredDate: string;
  preferredLocation: EthiopianLocation;
  message: string;
  createdAt: string;
}

export interface VehicleFilters {
  search: string;
  brand: string;
  category: string;
  minPrice: string;
  maxPrice: string;
  year: string;
  fuelType: string;
  transmission: string;
  condition: string;
  location: string;
  sortBy: 'newest' | 'price-asc' | 'price-desc' | 'popularity';
}
