// Import librarie
import type { Product } from "./products";

// Define the Order product type 
export type OrderProduct = Product & {
    quantity: number;
}