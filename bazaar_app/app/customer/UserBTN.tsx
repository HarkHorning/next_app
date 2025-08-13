
import { universalCustomerId, userInfo } from "@/api/apiLib";
import { CartInterface } from "@/app/types/cartInterface";
import Link from "next/link";
import { CustomersInterface } from "../types/customerInterface";

export default async function UserBTN() {

    const uniCustId: string = universalCustomerId;
    const customer: CustomersInterface = await userInfo(uniCustId);

    return (
        <Link href="/customer" className="hover:shadow-none hover:bg-blue-100 flex items-center border-1 border-gray-300 shadow-md px-2 rounded-md w-max py-1 hover:inset-shadow-md hover:shadow-blue-800">
            <p className="text-sm font-semibold">Hi, {customer.firstName}</p>
            <p className="ml-1 -mt-0.5 text-gray-400 font-bold hover:text-white"> ||| </p>
        </Link>
    )
}