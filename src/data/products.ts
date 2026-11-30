import type { Product } from "../types/Product.ts";



export const products: Product[] = 
[ 
  {
    id: 101,
    name: "Soccer Ball",
    price: 29.99,
    image: "soccer-ball.jpg",
    rating: 4.5,
    reviews: 126,
    category: "Football"
  },
  {
    id: 102,
    name: "Rugby Ball",
    price: 32.99,
    image: "rugby-ball.jpg",
    rating: 4.0,
    reviews: 115,
    category: "Rugby"
  },
  {
    id: 103,
    name: "Cricket Ball",
    price: 19.99,
    image: "cricket-ball.jpg",
    rating: 3.5,
    reviews: 126,
    category: "Cricket"
  }
]