// Import libraries
import { Utensils } from "lucide-react";
import { Button } from "./ui/button";
import type { OrderProduct } from "@/types/order";
import { useMemo } from "react";
import { formatCurrency } from "@/helpers";

const TAX_RATE = 0.05;

// Define props 
type OrderTotalsProps = {
    order: OrderProduct[];
    createOrder: () => void;
}

// Define component
export default function OrderTotals({ order, createOrder }: OrderTotalsProps) {
    // Calculate subtotal 
    const subtotal = useMemo(() => order.reduce((total, product) => total + (product.quantity * product.price), 0), [order]);
    // Calculate tax
    const tax = Math.round(subtotal * TAX_RATE * 100) / 100;
    // Calculate total
    const total = subtotal + tax;

    // Calculate total products
    const totalItems = order.reduce((sum, p) => sum + p.quantity, 0);
    return (
        <div className="border-t border-border bg-muted/50 p-4">
            <dl className="space-y-2 text-sm text-muted-foreground">
                <div className="flex justify-between">
                    <dt>Subtotal ({totalItems} {totalItems === 1 ? "item" : "items"})</dt>
                    <dd className="tabular-nums text-foreground">{formatCurrency(subtotal)}</dd>
                </div>
                <div className="flex justify-between">
                    <dt>Tax ({TAX_RATE * 100}%)</dt>
                    <dd className="tabular-nums text-foreground">{formatCurrency(tax)}</dd>
                </div>
            </dl>
            <div className="mt-3 flex items-center justify-between border-t border-border pt-3 text-foreground">
                <span className="font-medium">Total</span>
                <span className="text-xl font-semibold tabular-nums">{formatCurrency(total)}</span>
            </div>
            <Button
                className="mt-4 w-full cursor-pointer"
                onClick={createOrder}
            >
                <Utensils className="size-4" />
                Create order
            </Button>
        </div>
    )
}
