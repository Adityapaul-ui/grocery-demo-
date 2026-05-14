import { Product, Farmer, Recipe, Review } from './types';

export const PRODUCTS: Product[] = [
  {
    id: '1',
    name: 'Heirloom Rainbow Carrots',
    price: 4.50,
    unit: 'bunch',
    category: 'Vegetables',
    image: 'https://images.unsplash.com/photo-1590865107675-40ca561f8598?q=80&w=600&auto=format&fit=crop',
    farm: {
      name: 'Sunnyside Organic Farm',
      distance: 3.2,
      location: 'Oak Valley'
    },
    tags: ['Organic', 'Fresh Today']
  },
  {
    id: '2',
    name: 'Organic Strawberries',
    price: 6.00,
    unit: 'pt',
    category: 'Fruit',
    image: 'https://images.unsplash.com/photo-1464965911861-746a04b4bca6?q=80&w=600&auto=format&fit=crop',
    farm: {
      name: 'Berry Lane Acres',
      distance: 5.4,
      location: 'West Hills'
    },
    tags: ['Seasonal']
  },
  {
    id: '3',
    name: 'Raw Jersey Whole Milk',
    price: 5.25,
    unit: 'qt',
    category: 'Dairy',
    image: 'https://images.unsplash.com/photo-1550583724-125581fe218d?q=80&w=600&auto=format&fit=crop',
    farm: {
      name: 'Artisan Dairy Co.',
      distance: 4.1,
      location: 'Green Pastures'
    },
    tags: ['Local']
  },
  {
    id: '4',
    name: 'Winter Greens Mix',
    price: 3.75,
    unit: 'bag',
    category: 'Vegetables',
    image: 'https://images.unsplash.com/photo-1540420773420-3366772f4999?q=80&w=600&auto=format&fit=crop',
    farm: {
      name: 'Roots & Shoots',
      distance: 2.8,
      location: 'Downtown Gardens'
    },
    tags: ['Hydroponic']
  }
];

export const FARMERS: Farmer[] = [
  {
    id: 'f1',
    name: 'Sarah Millstone',
    farmName: 'Green Valley Acres',
    distance: 4.2,
    bio: 'Sarah has been practicing regenerative agriculture for over a decade. Every bunch of Swiss chard you buy supports soil health.',
    image: 'https://images.unsplash.com/photo-1595981267035-7b04ec823350?q=80&w=800&auto=format&fit=crop'
  },
  {
    id: 'f2',
    name: 'John Rivers',
    farmName: 'Riverbed Orchards',
    distance: 6.8,
    bio: 'Specializing in forgotten apple varieties, John ensures that history stays delicious in our community hub.',
    image: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?q=80&w=800&auto=format&fit=crop'
  }
];

export const RECIPES: Recipe[] = [
  {
    id: 'r1',
    title: 'Seasonal Root Roast with Maple Glaze',
    image: 'https://images.unsplash.com/photo-1604328698692-f76ea9498e76?q=80&w=800&auto=format&fit=crop',
    ingredients: ['Rainbow Carrots', 'Parsnips', 'Maple Syrup', 'Thyme'],
    duration: '45 mins',
    difficulty: 'Easy'
  },
  {
    id: 'r2',
    title: 'Winter Harvest Power Bowl',
    image: 'https://images.unsplash.com/photo-1512621776951-a57141f2eefd?q=80&w=800&auto=format&fit=crop',
    ingredients: ['Winter Greens', 'Quinoa', 'Roasted Beets', 'Tahini'],
    duration: '20 mins',
    difficulty: 'Medium'
  }
];

export const REVIEWS: Review[] = [
  {
    id: 'rev1',
    userName: 'Marcus R.',
    rating: 5,
    comment: "I haven't set foot in a supermarket for months. The quality of produce from Adis is significantly better.",
    location: 'Downtown Resident'
  },
  {
    id: 'rev2',
    userName: 'Elena S.',
    rating: 5,
    comment: "The 60-minute delivery is a lifesaver. As a busy working parent, having fresh organic kale show up is game-changing.",
    location: 'Oak Park Parent'
  }
];

export const FAQ = [
  {
    question: 'Which areas do you deliver to?',
    answer: 'We currently deliver to the greater metro area within a 15-mile radius of our central hub to guarantee freshness.'
  },
  {
    question: 'What are your organic standards?',
    answer: 'All our produce partners are certified USDA Organic or practice regenerative agricultural methods that exceed those standards.'
  }
];
