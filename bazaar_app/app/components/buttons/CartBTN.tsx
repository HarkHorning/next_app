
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
        <Link href="/customer/cart" className="mx-2 flex items-center gap-1.5">
            <p className="text-sm text-background font-semibold hover:underline">Cart</p>
            {/* <div className="text-md font-bold text-white">
                {total}
            </div> */}
        </Link>
    )
}