import React from "react";
import { CustomersInterface } from "../types/customerInterface";
import Link from "next/link";

interface Props {
  customer: CustomersInterface;
}

const UserInfo: React.FC<Props> = ({ customer }) => {

    return (
        <div className="w-full flex-col justify-items-center mt-8">

            <div className="w-max py-2">

                <h1 className="py-2 text-2xl">Account Info:</h1>

                <ul className="flex gap-2">

                    <img 
                    src={`${customer.avatar_URL}`} 
                    alt="  Avatar"
                    className="w-32 h-32 rounded-full bg-amber-100" />
                    
                    <div className="grid px-4">
                        <p className="px-1"></p>
                        <h2 >Username: {customer.username}</h2>
                        <p className="">First name: {customer.firstName}</p>
                        <p className="">Last name: {customer.lastName}</p>
                    </div>
                </ul>

                <p className="py-2">Phone number: {customer.phone}</p>
                <p className="py-2">Address: {customer.address}</p>

                <Link href="/customer/login" className="py-2 pr-2 font-bold">Login</Link>
                <Link href="/customer/signup" className="py-2 font-bold">Sign up</Link>
            </div>
        </div>
    )
}

export default UserInfo;