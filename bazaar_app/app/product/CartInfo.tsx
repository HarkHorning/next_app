
import React from "react";

import { CartInterface } from "../types/cartInterface";
import Link from "next/link";

export default async function CartInfo() {

    const res = await fetch('http://localhost:8080/api/cart/cartbyid?id=1');
    const carts: CartInterface = await res.json();

    let total: number = 0;
    const getTotal = carts.cartItems?.forEach((item) => {
        total += 1;
    })
    
    return (
        <div className="w-max flex-col justify-items-center mt-8 pb-2">

            <p>{carts.orderTrackingNumber}</p>
            <p>{carts.status}</p>
            <p>Cart total price ${total}</p>

            <ul className="py-2">
                {carts.cartItems?.map((item) => (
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
