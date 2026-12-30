// Define the category id type
export type CategoryId = | "all" | "snack" | "pizza" | "burgers" | "coffee" | "drink" | "pasta" | "sauces";

// Define the category type
export type Category =  {
    id: CategoryId,
    name: string,
}