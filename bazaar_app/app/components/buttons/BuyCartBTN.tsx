'use client'

import { universalCustomerId } from "@/api/apiLib";
import { cartCustomContext } from "@/app/context/Context";
import React from "react";


export default function BuyCartBTN() {

    const uniCustId: string = universalCustomerId;
    const {setCartUpdate} = cartCustomContext();

    async function buyCart() {
            
            try {
                
                const response = await fetch(`http://localhost:8080/api/cart/buycart?ca_id=${uniCustId}`, {
                    method: 'POST',
                    headers: {
                        'Content-Type': 'application/json',
                    }
                });

                const data = await response.text();
                alert(data)

                setCartUpdate(prevState => !prevState)
    
            } catch (error) {
                console.error('Error removeing product from cart:', error);
            }
        }
    
    return (
        <button        
            onClick={() => buyCart()}
            className="bg-green-900 rounded-md px-2 py-0.5 text-white">Buy Now

        </button>
    )
}
