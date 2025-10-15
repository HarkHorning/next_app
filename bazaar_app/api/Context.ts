import { createContext, useContext } from "react";

export const CartContext = createContext<boolean | undefined>(undefined);

export function cartCustomContext() {
    const updateCart = useContext(CartContext);

    if (updateCart === undefined) {
        throw new Error("Update cart is used outside of context in app/page.tsx")
    }

    return updateCart;
}