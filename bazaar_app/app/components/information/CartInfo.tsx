'use client'

import React, { useEffect, useState } from "react";

import { userCart, universalCustomerId } from "@/api/apiLib";
import Link from "next/link";
import { ProductInterface } from "@/app/types/modelInter/productInterface";
import RemoveProductBTN from "../../components/buttons/RemoveProductBTN";
import ChangeQuantity from "../buttons/ChangeQuantity";
import BuyCartBTN from "@/app/components/buttons/BuyCartBTN";
import { CartInterface } from "@/app/types/modelInter/cartInterface";
import { cartCustomContext, signinCustomContext } from "@/app/context/Context";
import { useRouter } from "next/navigation";
import { CartItemInterface } from "@/app/types/modelInter/cartItemInterface";

const CartInfo: React.FC = () => {

    const uniCustId: string = universalCustomerId;
    const [cart, setCart] = useState<CartInterface>({});
    const [loading, setLoading] = useState<boolean>(true);
    const [error, setError] = useState<string | null>(null);
    const {cartUpdate} = cartCustomContext();
    const { signinInfo } = signinCustomContext();
    const router = useRouter();


    useEffect(() => {
        const fetchItems = async () => {
            try {

                console.log(signinInfo, "")
                
                if (signinInfo === null || signinInfo === undefined || signinInfo === -1 || signinInfo === 2 || uniCustId == "2") {

                    router.push("/customer/login")
                } else {

                    const cart: CartInterface = await userCart(uniCustId);

                    setCart(cart);
                
                }

            } catch (err: any) {
                setError(err.message);
            } finally {
                setLoading(false);
            }
        };
        fetchItems();
    }, [cartUpdate]);

    let total: number = 0;
    let items: CartItemInterface[] = [];

    function roundToDecimalPlace(num: number, decimalPlaces: number): number {
        const factor = Math.pow(10, decimalPlaces);
        return Math.round(num * factor) / factor;
    }

    if (cart.cartItems) {
        console.log(cart.cartItems)
        items = cart.cartItems;
        items?.forEach((item) => {
            console.log(item.product)
            total += item?.product?.productPrice;
        })
        total = roundToDecimalPlace(total, 2)
    }

    if (loading) return <p>Loading items...</p>;
    if (error) return <p>Error: {error}</p>;
    
    return (
        <div className="w-full p-4">

            <h1 className="text-lg font-bold">Cart items</h1>

            <div className="max-w-3/5 flex-col justify-items-start pb-2 shadow-md p-4">

                <div className="w-full flex justify-between items-center">
                    <p>Total price: ${total}</p>
                    <BuyCartBTN />
                </div>

                <ul className="py-2">
                    {items.map((item) => (

                        <Link 
                            key={item.id}
                            href={`/product?id=${item.id}`}
                            className="flex p-2 pr-4">

                            <div className="w-full rounded-l-sm py-2 px-2 my-1 border-1 border-gray-300">

                                <h1 className="text-lg font-bold">{item.product.productName}</h1>
                                <p>{item.product.description}</p>

                                <div className="flex items-center gap-2">

                                    <RemoveProductBTN productId={String(item.product.id)}/>

                                    {/* <ChangeQuantity productId={item.product.id}/> */}

                                </div>
                            </div>

                            <img className="max-w-32 max-h-32" src={`${item.product?.productURL}`}  alt="" />
                        </Link>
                
                ))}</ul>

            </div>
        </div>
    )
}

export default CartInfo;