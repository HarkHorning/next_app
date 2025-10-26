"use client"

import { baseURL, universalCustomerId } from "@/api/apiLib";
import { cartCustomContext, signinCustomContext } from "@/app/context/Context";
import { useRouter } from "next/navigation";

interface prodId {
    data: string
}

const addToCart: React.FC<prodId> = ({ data }) => {

    const prodId: string = data;

    const { setCartUpdate } = cartCustomContext();
    const {signinInfo} = signinCustomContext();
    const router = useRouter();
    const url: string = baseURL;


    async function add() {

        const uniCustId: string = universalCustomerId;
        let productId: string = "1";
        if (prodId) {productId = prodId}

        try {

            if (typeof signinInfo !== "number" || uniCustId !== String(signinInfo)) {

                alert("You need to sign in to add an item to your cart.")

                router.push("/customer/login")
            } else {
            
                const response = await fetch(`${url}/cart/additem?ca_id=${String(signinInfo)}&pr_id=${productId}`, {
                    method: 'POST',
                    headers: {
                        'Content-Type': 'application/json',
                    }
                });

                const data = await response.text();
                alert(data);

                setCartUpdate(prevState => !prevState)

            }

        } catch (error) {
            console.error('Error adding to cart:', error);
        }

    }

    return (
        <button 
            onClick={() => add()} className="rounded-md px-2 py-1 bg-amber-600 hover:bg-amber-700 text-white font-medium text-md flex justify-center items-center">
                Add to cart
        </button>
    )
}

export default addToCart;