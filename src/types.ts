export interface Product {
  id: string;
  name: string;
  price: number;
  unit: string;
  category: string;
  image: string;
  farm: {
    name: string;
    distance: number;
    location: string;
  };
  tags: string[];
}

export interface Farmer {
  id: string;
  name: string;
  farmName: string;
  bio: string;
  image: string;
  distance: number;
}

export interface Recipe {
  id: string;
  title: string;
  image: string;
  ingredients: string[];
  duration: string;
  difficulty: string;
}

export interface Review {
  id: string;
  userName: string;
  rating: number;
  comment: string;
  location: string;
  avatar?: string;
}
