export interface BakeryItem {
  id: string;
  name: string;
  description: string;
  price: number;
  category: "bread" | "pastry" | "cake" | "special";
  available: number;
  capacity: number;
  badge?: string;
  co2SavedKg: number; // For sustainability calculator
}

export interface BreweryItem {
  id: string;
  name: string;
  style: string;
  abv: number;
  ibu: number;
  priceHalf: number;
  pricePint: number;
  description: string;
  tastingNotes: string[];
  kegPercentage: number; // Visual gauge for keg levels
  ratings: number; // Number of reviews
  avgStars: number;
}

export interface PreorderItem {
  item: BakeryItem;
  quantity: number;
}

export interface Reservation {
  id: string;
  customerName: string;
  phone: string;
  collectionTime: string; // "Today 10:00" etc.
  items: { itemId: string; name: string; quantity: number; price: number }[];
  total: number;
  confirmed: boolean;
}

export interface DogCheckIn {
  id: string;
  dogName: string;
  breed: string;
  favoriteSnack: string;
  message: string;
  timestamp: string;
  crustPreference: "Crispy Sourdough" | "Soft Crumb" | "No Crust please";
}
