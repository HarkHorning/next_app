import Link from "next/link";


export default function Footer() {

    const currentYear = new Date().getFullYear();

    return (
        <div className="w-full text-background border-white border-2 py-12 mt-8 bg-[var(--foreground)] rounded-lg">

            <div className="grid grid-cols-3 place-items-center gap-2">

                <Link href={"/"} className="text-3xl font-bold hover:underline bg-gradient-to-r from-blue-500 via-green-500 to-red-400 inline-block text-transparent bg-clip-text">Bazaar.</Link>

                <div></div>

                <div></div>

                <div></div>

                <Link href={"/customer"} className="text-sm hover:underline">Customer Account</Link>

                <Link href={"/customer/vendor"} className="text-sm hover:underline">Vendor Account</Link>

                <div></div>

                <Link href={"/orders"} className="text-sm hover:underline">Orders</Link>

                <Link href={"/customer/login"} className="text-sm hover:underline">Signin</Link>

                <div></div>

                <Link href={"/customer/signup"} className="text-sm hover:underline">Create Account</Link>

                <Link href={"/customer/cart"} className="text-sm hover:underline">Cart</Link>

                {/* <div></div>

                <Link href={"/customer"}>Account</Link> */}

            </div>

            <p className="place-self-center mt-6">&copy; {currentYear} Bazaar.com. All rights reserved.</p>

        </div>
    )
}