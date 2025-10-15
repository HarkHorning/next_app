
import { universalCustomerId, userInfo } from "@/api/apiLib";
import { CartInterface } from "@/app/types/cartInterface";
import Link from "next/link";
import { CustomersInterface } from "../../types/modelInter/customerInterface";

export default async function UserBTN() {

    const uniCustId: string = universalCustomerId;
    const customer: CustomersInterface = await userInfo(uniCustId);

    return (
        <Link href="/customer" className="flex items-center px-2 w-max py-1">
            <p className="text-sm text-foreground font-semibold  hover:underline">Hi, {customer.firstName}</p>
        </Link>
    )
}