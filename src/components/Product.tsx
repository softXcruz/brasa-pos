// Import libraries
import { useRef } from "react";
import type { Product } from "@/types/products";
import { Card, CardContent } from "./ui/card";
import { Button } from "./ui/button";
import { PlusIcon } from "lucide-react";
import { formatCurrency } from "@/helpers";

// Define props 
type ProductProps = {
    product: Product;
    addProduct: (item: Product) => void;
}

// Define the component
export default function Product({ product, addProduct }: ProductProps) {
    const imageRef = useRef<HTMLImageElement>(null);
    const badgeRef = useRef<HTMLSpanElement>(null);

    const handleAdd = () => {
        addProduct(product);

        // Respect users who prefer less motion
        if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

        imageRef.current?.animate(
            [
                { transform: "scale(1)" },
                { transform: "scale(0.88)" },
                { transform: "scale(1.08)" },
                { transform: "scale(1)" },
            ],
            { duration: 400, easing: "ease-out" }
        );

        badgeRef.current?.animate(
            [
                { opacity: 0, transform: "translateY(8px) scale(0.6)" },
                { opacity: 1, transform: "translateY(0) scale(1)", offset: 0.3 },
                { opacity: 0, transform: "translateY(-32px) scale(1)" },
            ],
            { duration: 700, easing: "ease-out" }
        );
    };

    return (
        <Card className="@container group gap-0 overflow-hidden bg-card py-0 transition-shadow hover:shadow-lg hover:ring-foreground/25">
            <div className="relative aspect-square bg-muted p-3">
                <img
                    ref={imageRef}
                    src={product.image}
                    alt={product.name}
                    className="size-full object-contain transition-transform duration-300 group-hover:scale-105 motion-reduce:transition-none"
                />
                <span
                    ref={badgeRef}
                    aria-hidden="true"
                    className="pointer-events-none absolute right-3 bottom-3 rounded-full bg-primary px-2.5 py-1 text-sm font-semibold text-primary-foreground opacity-0"
                >
                    +1
                </span>
            </div>
            <CardContent className="flex flex-1 flex-col justify-between gap-3 p-3 @[13rem]:flex-row @[13rem]:items-center">
                <div className="min-w-0">
                    <h3 className="truncate text-sm font-medium">{product.name}</h3>
                    <p className="text-sm font-semibold tabular-nums text-muted-foreground">
                        {formatCurrency(product.price)}
                    </p>
                </div>
                <Button
                    size="sm"
                    aria-label={`Add ${product.name}`}
                    className="shrink-0 cursor-pointer transition-transform active:scale-90"
                    onClick={handleAdd}
                >
                    <PlusIcon />
                    Add
                </Button>
            </CardContent>
        </Card>
    )
}