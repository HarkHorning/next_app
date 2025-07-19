import React from "react";
import { CustomersInterface } from "../types/customerInterface";
import Link from "next/link";
import CustomerNav from "./CustomerNav";

interface Props {
  customer: CustomersInterface;
}

const UserInfo: React.FC<Props> = ({ customer }) => {

    return (
        <div className="w-full flex-col justify-items-center mt-8">

            <CustomerNav />

            <div className="w-max py-8 px-6 bg-[var(--background_highlight)] shadow-sm">

                <div className="flex gap-2">

                    <img 
                    src={`https://picsum.photos/200/300?grayscale`} 
                    alt="  Avatar"
                    className="w-42 h-42 rounded-full bg-amber-200" />
                    
                    <div className="grid px-4">
                        <p className="px-1"></p>

                    </div>
                </div>

                <h1 className="py-2 text-2xl">Account Info:</h1>

                <h2 className="py-2">Username: {customer.username}</h2>
                <p className="py-2">First name: {customer.firstName}</p>
                <p className="py-2">Last name: {customer.lastName}</p>
                <p className="py-2">Phone number: {customer.phone}</p>
                <p className="py-2">Address: {customer.address}</p>

            </div>
        </div>
    )
}

export default UserInfo;