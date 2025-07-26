
import { universalCustomerId } from "@/api/apiLib";
import { CartInterface } from "@/app/types/cartInterface";
import Link from "next/link";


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
            <Link href="/customer/cart" className="">Cart {total}</Link>
        </div>
    )
}