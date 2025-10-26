"use client"


import { baseURL, universalCustomerId } from "@/api/apiLib";
import { cartCustomContext, signinCustomContext } from "@/app/context/Context";
// import { CartInterface } from "@/app/types/cartInterface";
import Link from "next/link";
import { useEffect, useState } from "react";
// import { useContext } from "react";

const CartBTN: React.FC = () => {

    const uniCustId: string = universalCustomerId;
    const url: string = baseURL;

    const [cartNum, setCartNum] = useState<number>(0);
    
    const [loading, setLoading] = useState<boolean>(true);
    const [error, setError] = useState<string | null>(null);
    const {signinInfo} = signinCustomContext();
    const {cartUpdate} = cartCustomContext();
    

    useEffect(() => {
        const fetchItems = async () => {
            try {

                if (typeof signinInfo === "number" || uniCustId === String(signinInfo) || signinInfo !== undefined) {
                
                    const res = await fetch(`${url}/cart/cartsizebyid?id=${uniCustId}`);
                
                    const data: string = await res.text()
                    
                    if (Number.isNaN(Number(data))) {
                        setCartNum(0)
                    } else {
                        setCartNum(Number(data));
                    }
                }
                                
            } catch (err: any) {
                setError(err.message);
            } finally {
                setLoading(false);
            }
        };
        fetchItems();
    }, [signinInfo, cartUpdate]);


    return (
        <Link href="/customer/cart" className="mx-2 flex items-center relative gap-1.5">
            <p className="text-sm text-foreground font-semibold hover:underline pr-6">Cart</p>
            {/* <div className="text-md font-bold text-white">
                {total}
            </div> */}
            <div className="bg-pink-500 text-white rounded-md w-5 h-5 flex justify-center items-center text-sm font-bold absolute right-0 top-0 ">{cartNum}</div>
        </Link>
    )
}

export default CartBTN;