
'use client'

import { universalCustomerId } from "@/api/apiLib";
import React from "react";

interface Props {
    productId: string,
}

export default function ChangeQuantity({ productId }: Props) {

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
        <form action="">

            <input type="number" name="" id="" placeholder="Quantity"/>
        </form>
    )
}
