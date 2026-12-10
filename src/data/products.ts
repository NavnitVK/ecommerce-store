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
    category: "Football",
    description: "A durable soccer ball suitable for training and recreational matches."

  },
  {
    id: 102,
    name: "Rugby Ball",
    price: 32.99,
    image: "rugby-ball.jpg",
    rating: 4.0,
    reviews: 115,
    category: "Rugby",
    description: "A quality rugby ball designed for training and recreational play."
  },
  {
    id: 103,
    name: "Cricket Ball",
    price: 19.99,
    image: "cricket-ball.jpg",
    rating: 3.5,
    reviews: 126,
    category: "Cricket",
    description: "A durable cricket ball suitable for practice and recreational cricket."
  }
]