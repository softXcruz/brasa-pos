// Import libraries
import { MinusIcon, Plus, ShoppingBagIcon, TrashIcon } from "lucide-react"
import { Badge } from "./ui/badge"
import { Card, CardContent, CardHeader } from "./ui/card"
import { Empty, EmptyDescription, EmptyHeader, EmptyMedia, EmptyTitle } from "./ui/empty"
import type { OrderProduct } from "@/types/order"
import { formatCurrency } from "@/helpers"
import { Button } from "./ui/button"
import type { Product } from "@/types/products"
import OrderTotals from "./OrderTotals"

// Define the props
type OrderPanelProps = {
  order: OrderProduct[];
  removeProduct: (id: Product["id"]) => void;
  increaseQuantity: (id: Product["id"]) => void;
  decreaseQuantity: (id: Product["id"]) => void;
  createOrder: () => void;
}

// Define component
export default function OrderPanel({ order, removeProduct, increaseQuantity, decreaseQuantity, createOrder }: OrderPanelProps) {
  // Make plural the count
  const pluralizeText = order.length === 1 ? "product" : "products";
  return (
    <Card className="h-full gap-0 bg-accent pb-0">
      <CardHeader>
        <div className="flex items-center justify-between gap-2">
          <h2 className="text-lg font-medium">Current order</h2>
          <Badge variant="secondary">{`${order.length} ${pluralizeText}`}</Badge>
        </div>
      </CardHeader>
      <CardContent className="flex min-h-0 flex-1 flex-col overflow-y-auto px-0">
        {order.length <= 0 ? (
          <Empty>
            <EmptyHeader>
              <EmptyMedia variant="icon" className="size-12 rounded-full bg-accent-foreground/10">
                <ShoppingBagIcon />
              </EmptyMedia>
              <EmptyTitle>Your order is empty</EmptyTitle>
              <EmptyDescription>Tap a product to add it to the order.</EmptyDescription>
            </EmptyHeader>
          </Empty>
        ): (
          <>
            <div className="flex h-full min-h-0 flex-col">
              <div className="min-h-0 flex-1 overflow-y-auto divide-y divide-border px-3">
                {order.map(product => (
                  <div key={product.id} className="flex items-center gap-2 py-3">
                    <img
                      src={product.image}
                      alt={product.name}
                      className="size-12 shrink-0 rounded-lg bg-background object-contain"
                    />

                    <div className="min-w-0 flex-1">
                      <p className="truncate font-medium">{product.name}</p>
                      <p className="text-sm text-muted-foreground">
                        ${product.price.toFixed(2)} each ·{" "}
                        <span className="text-foreground">
                          {formatCurrency(product.price * product.quantity)}
                        </span>
                      </p>
                    </div>

                    <div className="flex shrink-0 items-center gap-1.5 rounded-lg bg-background border border-border p-0.5">
                      <Button
                        variant="ghost"
                        size="icon-sm"
                        onClick={product.quantity === 1 ? () => removeProduct(product.id) : () => decreaseQuantity(product.id)}
                        aria-label={product.quantity === 1 ? `Remove ${product.name}` : `Decrease ${product.name}`}
                        className="cursor-pointer"
                      >
                        {product.quantity === 1 ? <TrashIcon className="size-3"/> : <MinusIcon className="size-3"/>}
                      </Button>
                      <p className="w-auto text-center text-sm tabular-nums">{product.quantity}</p>
                      <Button
                        variant="ghost"
                        size="icon-sm"
                        aria-label={`Increase ${product.name}`}
                        className="cursor-pointer"
                        onClick={() => increaseQuantity(product.id)}
                      >
                        <Plus className="size-3" />
                      </Button>
                    </div>
                  </div>
                ))}
              </div>
              <OrderTotals
                order={order}
                createOrder={createOrder}
              />
            </div>
          </>
        )}
      </CardContent>
    </Card>
  )
}