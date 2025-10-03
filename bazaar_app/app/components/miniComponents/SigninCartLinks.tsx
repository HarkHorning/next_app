
import CartBTN from "@/app/components/buttons/CartBTN";
import UserBTN from "@/app/components/buttons/UserBTN";

export default async function SigninCartLinks() {

    return (
        <div className="flex gap-6">

            <UserBTN />

            <button className="text-gray-500">Orders</button>

            <CartBTN />
        </div>
    )
}