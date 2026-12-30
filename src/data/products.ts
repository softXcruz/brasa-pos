// Import libraries
import type { Product } from "@/types/products";

const img = (file: string) => `/images/${file}.webp`;

// Define the Products
export const products: Product[] = [
        // Snack
    { id: 1, name: "French Fries", price: 65, category: "snack", image: img("french-fries") },
    { id: 2, name: "Chicken Nuggets", price: 85, category: "snack", image: img("chicken-nuggets") },
    { id: 3, name: "Onion Rings", price: 75, category: "snack", image: img("onion-rings") },
    { id: 4, name: "BBQ Wings", price: 129, category: "snack", image: img("bbq-chicken-wings") },
    { id: 5, name: "Bruschetta", price: 90, category: "snack", image: img("tomato-bruschetta") },

    // Pizza
    { id: 6, name: "Margherita", price: 160, category: "pizza", image: img("margherita-pizza") },
    { id: 7, name: "Pepperoni", price: 185, category: "pizza", image: img("pepperoni-pizza") },
    { id: 8, name: "Hawaiian", price: 180, category: "pizza", image: img("hawaiian-pizza") },
    { id: 9, name: "Diavola", price: 195, category: "pizza", image: img("diavola-pizza") },
    { id: 10, name: "Four Cheese", price: 200, category: "pizza", image: img("four-cheese-pizza") },

    // Burgers
    { id: 11, name: "Classic Cheeseburger", price: 135, category: "burgers", image: img("cheeseburger") },
    { id: 12, name: "BBQ Burger", price: 155, category: "burgers", image: img("bbq-burger") },
    { id: 13, name: "Bacon Burger", price: 160, category: "burgers", image: img("bacon-burger") },
    { id: 14, name: "Crispy Chicken Burger", price: 140, category: "burgers", image: img("crispy-chicken-burger") },
    { id: 15, name: "Veggie Burger", price: 145, category: "burgers", image: img("veggie-burger") },

    // Coffee
    { id: 16, name: "Espresso", price: 40, category: "coffee", image: img("espresso-cup") },
    { id: 17, name: "Americano", price: 45, category: "coffee", image: img("americano-coffee") },
    { id: 18, name: "Cappuccino", price: 60, category: "coffee", image: img("cappuccino") },
    { id: 19, name: "Latte", price: 65, category: "coffee", image: img("latte-art") },
    { id: 20, name: "Café Mocha", price: 70, category: "coffee", image: img("mocha-coffee") },

    // Drink
    { id: 21, name: "Cola", price: 35, category: "drink", image: img("cola-glass-ice") },
    { id: 22, name: "Lemonade", price: 45, category: "drink", image: img("lemonade-glass") },
    { id: 23, name: "Hibiscus Iced Tea", price: 40, category: "drink", image: img("hibiscus-iced-tea") },
    { id: 24, name: "Chocolate Milkshake", price: 80, category: "drink", image: img("chocolate-milkshake") },

    // Pasta
    { id: 25, name: "Spaghetti Bolognese", price: 145, category: "pasta", image: img("spaghetti-bolognese") },
    { id: 26, name: "Fettuccine Alfredo", price: 150, category: "pasta", image: img("fettuccine-alfredo") },
    { id: 27, name: "Penne Arrabbiata", price: 135, category: "pasta", image: img("penne-arrabbiata") },
    { id: 28, name: "Lasagna", price: 165, category: "pasta", image: img("lasagna") },

    // Sauces
    { id: 29, name: "BBQ Sauce", price: 20, category: "sauces", image: img("bbq-sauce-bowl") },
    { id: 30, name: "Ranch Dressing", price: 20, category: "sauces", image: img("ranch-dressing") },
    { id: 31, name: "Buffalo Sauce", price: 20, category: "sauces", image: img("buffalo-sauce") },
    { id: 32, name: "Cheese Sauce", price: 25, category: "sauces", image: img("cheese-sauce-dip") },
]