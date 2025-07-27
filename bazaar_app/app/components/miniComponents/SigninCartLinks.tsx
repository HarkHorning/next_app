
import { universalCustomerId } from "@/api/apiLib";
import { CartInterface } from "@/app/types/cartInterface";
import Link from "next/link";

import Cart from "../../../public/Cart.svg"


export default async function SigninCartLinks() {

    const uniCustId: string = universalCustomerId;
    const res = await fetch(`http://localhost:8080/api/cart/cartbyid?id=${uniCustId}`);
    const carts: CartInterface = await res.json();

    let total: number = 0;
    const getTotal = carts.cartItems?.forEach((item) => {
        total += 1;
    })

    return (
        <div className="flex gap-6">
            <Link href="/customer">Account</Link>
            <Link href="/customer/cart" className="relative w-8">
                <svg height="35" width="35" xmlns="http://www.w3.org/2000/svg" className="absolute">
                    <image height="35" width="35" href="Cart.svg" />
                </svg>
                <div className="absolute left-1/4 font-bold">
                    {total}
                </div>
                </Link>
        </div>
    )
}