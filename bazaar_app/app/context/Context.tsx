'use client'

import { createContext, Dispatch, SetStateAction, useContext, useMemo, useState } from "react";
import { getSession } from "../api/Cookies";

// types

export type MyCartContextType = {
    cartUpdate: boolean;
    setCartUpdate: Dispatch<SetStateAction<boolean>>;
}; // 1

export type MySigninContextType = {
    signinInfo: number;
    setSigninInfo: Dispatch<SetStateAction<number>>;
}; // 2


// contexts
const CartContext = createContext<MyCartContextType | undefined>(undefined);

export function cartCustomContext() {

    const updateCart: MyCartContextType | undefined = useContext(CartContext);

    if (updateCart === undefined) {
        throw new Error("Update cart is used outside of context in app/page.tsx")
    }

    return updateCart;
} // 1


const SigninContext = createContext<MySigninContextType | undefined>(undefined);

export function signinCustomContext() {

    const signinUpdate: MySigninContextType | undefined = useContext(SigninContext);

    if (signinUpdate === undefined) {
        throw new Error("Update cart is used outside of sigin in app/page.tsx")
    }

    return signinUpdate;
} // 2


// all context provider


export function ContextProvider({ children }: { children: React.ReactNode }) {
  
    const [cartUpdate, setCartUpdate] = useState<boolean>(true); // 1
    const [signinInfo, setSigninInfo] = useState<number>(2); // 2

    const contextCart = useMemo(() => ({ cartUpdate, setCartUpdate }), [cartUpdate, setCartUpdate]); // 1 
    const contextSignin = useMemo(() => ({ signinInfo, setSigninInfo }), [signinInfo, setSigninInfo]); // 2

    return (
        <CartContext.Provider value={contextCart} >

            <SigninContext.Provider value={contextSignin}>
                {children}
            </SigninContext.Provider>
        </CartContext.Provider>
    );
}