
import Link from "next/link";

export default async function CartBTN() {


    return (
        <Link href="/customer/vendor" className="py-0.5 px-2 pr-2 font-bold rounded-sm inset-shadow-sm inset-shadow-blue-300 bg-blue-400 shadow-lg text-white hover:inset-shadow-blue-400 hover:shadow-none">
            Vendor Account
        </Link>
    )
}