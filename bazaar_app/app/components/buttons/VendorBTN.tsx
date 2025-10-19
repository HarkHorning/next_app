
import Link from "next/link";

export default async function CartBTN() {


    return (
        <Link href="/customer/vendor" className="border rounded-sm px-2 font-semibold hover:text-gray-500 hover:border-gray-200">
            Vendor Account
        </Link>
    )
}