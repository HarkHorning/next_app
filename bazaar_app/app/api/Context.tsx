'use client'

import { createContext, Dispatch, SetStateAction, useContext, useState } from "react";


export type MyContextType = {
  cartUpdate: boolean;
  setCartUpdate: Dispatch<SetStateAction<boolean>>;
};


const CartContext = createContext<MyContextType | undefined>(undefined);


export function CartProvider({ children }: { children: React.ReactNode }) {
  
    const [cartUpdate, setCartUpdate] = useState<boolean>(true);

    return (
        <CartContext.Provider value={{cartUpdate, setCartUpdate}} >
            {children}
        </CartContext.Provider>
    );
}


export function cartCustomContext() {

    const updateCart: MyContextType | undefined = useContext(CartContext);

    if (updateCart === undefined) {
        throw new Error("Update cart is used outside of context in app/page.tsx")
    }

    return updateCart;
}