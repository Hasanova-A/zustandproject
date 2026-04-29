

import { Product } from "@/types/productType";
import { create } from "zustand";



export const useCartStore = create((set) =>({
    cartItems : [],
    addToCart: (product: Product) => set((state) => {
        const existingItem = state.cartItems.find(
            (item) => item.title === product.title
        )
        if(existingItem) {
            return {
                cartItems: state.cartItems.map((item) =>
                    item.title === product.title
                ? {...item, quantity: item.quantity +1}
                : item
                ),
            }
        }
        else{
            return { cartItems: [...state.cartItems, { ...
                product, quantity: 1
            }]}
        }
    }),

}))