"use client"

import { universalCustomerId } from "@/api/apiLib";
import { cartCustomContext, signinCustomContext } from "@/app/context/Context";
import Image from "next/image";
import { useRouter } from "next/navigation";

interface prodId {
    data: string
}

const AddToCartSml: React.FC<prodId> = ({ data }) => {

    const prodId: string = data;

    const { setCartUpdate } = cartCustomContext();
    const { signinInfo } = signinCustomContext();
    const router = useRouter()

    async function add(event: React.MouseEvent<HTMLButtonElement>) {

        event.stopPropagation();
        event.preventDefault();

        const uniCustId: string = universalCustomerId;
        let productId: string = "1";
        if (prodId) {productId = prodId}

        try {

            if (signinInfo === null || signinInfo === undefined) {
                alert("You need to sign in.")

                router.push("/customer/login")
            } else {
            
                const response = await fetch(`http://localhost:8080/api/cart/additem?ca_id=${uniCustId}&pr_id=${productId}`, {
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
            onClick={add} className=" bg-white text-white font-medium flex justify-center align-middle mr-1 hover:opacity-70">
                <Image height={28} width={36} src={`/AddtoCart.png`} alt="" />
        </button>
    )
}

export default AddToCartSml;