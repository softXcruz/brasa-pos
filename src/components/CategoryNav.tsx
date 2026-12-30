// Import libraries
import { categories } from "@/data/categories";
import { Button } from "./ui/button";
import { products } from "@/data/products";
import { Badge } from "./ui/badge";

// Props
type CategoryNavProps = {
    selected: string;
    onSelect: (id: string) => void;
}

// Define component
export default function CategoryNav({selected, onSelect}: CategoryNavProps) {
  return (
    <nav className="flex shrink-0 gap-2 overflow-x-auto p-1" aria-label="Categories">
      {categories.map(({ id, name }) => (
        <Button
            key={id}
            onClick={() => onSelect(id)}
            aria-pressed={selected === id}
            className="rounded-full cursor-pointer flex items-center gap-2"
            variant={selected === id ? "default" : "outline"}
        >
            {name}
            <Badge variant="secondary">
                {id === "all" ? products.length : products.filter((p) => p.category === id).length}
            </Badge>
        </Button>
      ))}
    </nav>
  )
}
