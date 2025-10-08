import Link from "next/link";
import VendorBTN from "../buttons/VendorBTN";


export default function CustomerNav() {

    return (
        
        <div className="w-full flex justify-end gap-2">

            <VendorBTN />

            <Link 
                href="/customer/editcustomer" 
                className="py-0.5 px-2 pr-2 font-bold rounded-sm inset-shadow-sm inset-shadow-blue-300 bg-blue-400 shadow-lg text-white hover:inset-shadow-blue-400 hover:shadow-none">
                    Edit profile</Link>

            <Link 
                href="/customer/login" 
                className="py-0.5 px-2 pr-2 font-bold rounded-sm inset-shadow-sm inset-shadow-blue-300 bg-blue-400 shadow-lg text-white hover:inset-shadow-blue-400 hover:shadow-none">
                    Login</Link>

            <Link 
                href="/customer/signup" 
                className="py-0.5 px-2 font-bold rounded-sm inset-shadow-sm inset-shadow-blue-300 bg-blue-400 shadow-lg text-white hover:inset-shadow-blue-400 hover:shadow-none">
                    Sign up</Link>

        </div>
    )
}