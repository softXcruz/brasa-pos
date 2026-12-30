// Import libraries
import { useState } from "react"
import type { OrderProduct } from "@/types/order";
import type { Product } from "@/types/products";
import { toast } from "@/components/ui/toast"

// Define hook
export default function useOrder() {
    // Define the state 
    const [order, setOrder] = useState<OrderProduct[]>([]);

    // Handle to add product
    const addProduct = (product: Product) => {
        const productExist = order.find(orderProduct => orderProduct.id === product.id);
        if(productExist) {
            const updatedOrder = order.map(orderProduct => orderProduct.id === product.id ? 
                {...orderProduct, quantity: orderProduct.quantity + 1 } 
                : orderProduct
            );
            setOrder(updatedOrder);
        } else {
            const newProduct = {...product, quantity: 1}
            setOrder([...order, newProduct]);
        }
    }

    // Handle to remove product
    const removeProduct = (id: Product["id"]) => {
        setOrder(order.filter(product => product.id !== id));
    }    

    // Handle to increase quantity
    const increaseQuantity = (id: Product["id"]) => {
        setOrder(prevOrder => prevOrder.map(product => product.id === id 
            ? {...product, quantity: product.quantity + 1 }
            : product
        ));
    }

    // Handle to decrease quantity
    const decreaseQuantity = (id: Product["id"]) => {
        setOrder(prevorder => prevorder.map(product => product.id === id
            ? {...product, quantity: product.quantity - 1 }
            : product
        ));
    }

    // Handle to create order
    const createOrder = () => {
        if (order.length === 0) return;
        setOrder([]);
        toast.add({
            title: "Order created",
            description: "Your order was created successfully.",
            type: "success",
        });
    }

    return {
        order,
        addProduct,
        removeProduct,
        increaseQuantity, 
        decreaseQuantity,
        createOrder
    }
}