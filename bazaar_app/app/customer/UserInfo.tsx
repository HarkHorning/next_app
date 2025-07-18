import React from "react";
import { CustomersInterface } from "../types/customerInterface";

interface Props {
  customer: CustomersInterface;
}

const UserInfo: React.FC<Props> = ({ customer }) => {

    return (
        <div className="w-full flex-col justify-items-center mt-8">

            <div className="w-max py-2">

                <h1 className="py-2 text-2xl">Account Info:</h1>

                <ul className="flex gap-2">

                    <div className="w-32 h-32 rounded-full bg-amber-500"></div>
                    
                    <div className="grid px-4">
                        <p className="px-1"></p>
                        <h2 >Username: {customer.username}</h2>
                        <p className="">First name: {customer.firstName}</p>
                        <p className="">Last name: {customer.lastName}</p>
                    </div>
                </ul>

                <p className="py-2">Phone number: {customer.phone}</p>
                <p className="py-2">Address: {customer.address}</p>
            </div>
        </div>
    )
}

export default UserInfo;