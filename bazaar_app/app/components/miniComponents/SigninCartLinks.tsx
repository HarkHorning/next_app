
import CartBTN from "@/app/components/buttons/CartBTN";
import UserBTN from "@/app/components/buttons/UserBTN";
import Link from "next/link";

export default async function SigninCartLinks() {

    return (
        <div className="flex gap-6">

            <UserBTN />

            <Link href="/orders" className="flex items-center px-2 w-max py-1">
                <p className="text-sm text-background font-semibold  hover:underline">Orders</p>
            </Link>

            <CartBTN />
        </div>
    )
}