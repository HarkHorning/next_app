"use client"

import { universalCustomerId } from "@/api/apiLib";
import { cartCustomContext } from "@/app/api/Context";

interface prodId {
    data: string
}

const addToCart: React.FC<prodId> = ({ data }) => {

    const prodId: string = data;

    const { setCartUpdate } = cartCustomContext();

    async function add() {

        const uniCustId: string = universalCustomerId;
        let productId: string = "1";
        if (prodId) {productId = prodId}

        try {
            
            const response = await fetch(`http://localhost:8080/api/cart/additem?ca_id=${uniCustId}&pr_id=${productId}`, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                }
            });

            const data = await response.text();
            alert(data);

            setCartUpdate(prevState => !prevState)

        } catch (error) {
            console.error('Error adding to cart:', error);
        }

    }

    return (
        <button 
            onClick={() => add()} className="rounded-md px-2 py-0.5 bg-amber-600 hover:bg-amber-700 text-white font-semibold">
                Add to cart
        </button>
    )
}

export default addToCart;