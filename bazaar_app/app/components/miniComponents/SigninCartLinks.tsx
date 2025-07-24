import Link from "next/link";


export default function SigninCartLinks() {

    return (
        <div className="flex gap-6">
            <Link href="/customer">Account</Link>
            <Link href="/customer/cart" className="">Cart 0</Link>
        </div>
    )
}