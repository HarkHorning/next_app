
import React from "react";

import { userCart, universalCustomerId } from "@/api/apiLib";
import Link from "next/link";
import { ProductInterface } from "@/app/types/modelInter/productInterface";
import RemoveProductBTN from "../../components/buttons/RemoveProductBTN";
import ChangeQuantity from "../buttons/ChangeQuantity";
import BuyCartBTN from "@/app/components/buttons/BuyCartBTN";
import { CartInterface } from "@/app/types/modelInter/cartInterface";

export default async function CartInfo() {

    const uniCustId: string = universalCustomerId;
    const cart: CartInterface = await userCart(uniCustId);

    let total: number = 0;
    let items: ProductInterface[] = [];

    if (cart.cartItems) {
        items = cart.cartItems;
        items?.forEach((item) => {
            total += item.product.productPrice;
        })
    }


    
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

                                    <RemoveProductBTN productId={item.product.id}/>

                                    <ChangeQuantity productId={item.product.id}/>

                                </div>
                            </div>

                            <img className="max-w-32 max-h-32" src={`${item.product?.productURL}`}  alt="" />
                        </Link>
                
                ))}</ul>

            </div>
        </div>
    )
}
