import Link from "next/link";
import VendorBTN from "../buttons/VendorBTN";
import DefaultBTN from "../buttons/DefaultBTN";
import LogoutBTN from "../buttons/LogOutBtn";


export default function CustomerNav() {

    return (
        
        <div className="w-full flex justify-end gap-2">

            <VendorBTN />

            <Link 
                href="/customer/editcustomer" 
                className="border rounded-sm px-2 font-semibold hover:text-gray-500 hover:border-gray-200">
                    Edit profile</Link>

            <Link 
                href="/customer/login" 
                className="border rounded-sm px-2 font-semibold hover:text-gray-500 hover:border-gray-200">
                    Login</Link>

            <LogoutBTN />

            <Link 
                href="/customer/signup" 
                className="border rounded-sm px-2 font-semibold hover:text-gray-500 hover:border-gray-200">
                    Sign up</Link>

        </div>
    )
}