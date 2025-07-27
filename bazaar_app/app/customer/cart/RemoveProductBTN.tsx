'use client'

import { universalCustomerId } from "@/api/apiLib";
import React from "react";

interface Props {
    productId: string,
}

export default function RemoveProductBTN({ productId }: Props) {

    const uniCustId: string = universalCustomerId;
    let prId: string = productId;

    async function addToCart() {
            
            try {
                
                const response = await fetch(`http://localhost:8080/api/cart/removeitem?ca_id=${uniCustId}&pr_id=${prId}`, {
                    method: 'POST',
                    headers: {
                        'Content-Type': 'application/json',
                    }
                });

                const data = await response.json();
                console.log(data)
    
            } catch (error) {
                console.error('Error removeing product from cart:', error);
            }
        }
    
    return (
        <button        
            onClick={() => addToCart()}
            className="text-red-800">X

        </button>
    )
}

// export default RemoveProductBTN;