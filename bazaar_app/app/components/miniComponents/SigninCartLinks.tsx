
import CartBTN from "@/app/customer/cart/CartBTN";
import UserBTN from "@/app/customer/UserBTN";

export default async function SigninCartLinks() {

    return (
        <div className="flex gap-6">

            <UserBTN />

            <CartBTN />
        </div>
    )
}