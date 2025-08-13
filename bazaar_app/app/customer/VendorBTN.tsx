
import Link from "next/link";

export default async function CartBTN() {


    return (
        <Link href="/customer/vendor" className="mx-2 relative hover:shadow-none hover:bg-amber-50 border-1 border-gray-300 shadow-md px-2 rounded-md hover:border-gray-300">
            Vendor Account
        </Link>
    )
}