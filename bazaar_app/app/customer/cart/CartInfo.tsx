
import React from "react";

import { userCart, universalCustomerId } from "@/api/apiLib";
import { CartInterface } from "../../types/cartInterface";
import Link from "next/link";
import { ProductInterface } from "@/app/types/productInterface";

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
        <div className="w-max flex-col justify-items-center mt-8 pb-2">

            <p>Cart items</p>
            <p>Cart total price ${total}</p>

            <ul className="py-2">
                {items.map((item) => (
                <Link 
                    key={item.id}
                    href={`/product?id=${item.id}`}
                    >
                        <div className="py-2 px-2 my-1 border-1 border-gray-300">
                            <p>{item.product.productName}</p>
                            <p>{item.product.description}</p>
            </div></Link>))}</ul>

            <button className="border rounded-md px-2 py-0.5">Buy now</button>

        </div>
    )
}
