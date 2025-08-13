
import { universalCustomerId } from "@/api/apiLib";
import { CartInterface } from "@/app/types/cartInterface";
import Link from "next/link";

export default async function CartBTN() {

    const uniCustId: string = universalCustomerId;
    const res = await fetch(`http://localhost:8080/api/cart/cartbyid?id=${uniCustId}`);
    const carts: CartInterface = await res.json();

    let total: number = 0;
    const getTotal = carts.cartItems?.forEach((item) => {
        total += 1;
    })

    return (
        <Link href="/customer/cart" className="mx-2 relative hover:shadow-none hover:bg-amber-50 border-1 border-gray-300 shadow-md px-2 rounded-md hover:border-gray-300">
            <div className="">
                <svg height="35" width="35" xmlns="http://www.w3.org/2000/svg" className="">
                    <image height="35" width="35" href="Cart.svg" />
                </svg>
            </div>
            <div className="absolute left-1/2 -translate-x-1/2 -top-0.75 text-xl font-bold text-amber-600 hover:font-extrabold hover:text-black">
                {total}
            </div>
        </Link>
    )
}