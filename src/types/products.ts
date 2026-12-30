// Import libraries
import type { CategoryId } from "./categories"; 

// Define the Product type
export type Product = {
    id: number;
    name: string;
    price: number;
    category: Exclude<CategoryId, "all">
    image: string;
}

