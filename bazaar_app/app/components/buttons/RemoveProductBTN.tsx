'use client'

import { universalCustomerId } from "@/api/apiLib";
import React from "react";

interface Props {
    productId: string,
}

export default function RemoveProductBTN({ productId }: Props) {

    const uniCustId: string = universalCustomerId;
    let prId: string = productId;

    async function removeToCart() {
            
            try {
                
                const response = await fetch(`http://localhost:8080/api/cart/removeitem?ca_id=${uniCustId}&pr_id=${prId}`, {
                    method: 'POST',
                    headers: {
                        'Content-Type': 'application/json',
                    }
                });

                const data = await response.text();
                alert(data)
    
            } catch (error) {
                console.error('Error removeing product from cart:', error);
            }
        }
    
    return (
        <button        
            onClick={() => removeToCart()}
            className="mt-1 font-bold text-red-800 hover:text-white hover:shadow-none hover:bg-red-600  flex border-1 border-gray-300 shadow-md px-2 rounded-md">X

        </button>
    )
}
