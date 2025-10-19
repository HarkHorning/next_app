import React from "react";

import CustomerNav from "../navigation/CustomerNav";
import { universalCustomerId, userInfo } from "@/api/apiLib";
import { CustomersInterface } from "@/app/types/modelInter/customerInterface";
import { getCookieId } from "@/app/api/ExportFunctions";


export default async function UserInfo() {

    let uniCustId: string = universalCustomerId;
    const sessId = await getCookieId();
    if (sessId !== null || sessId == undefined) {
        uniCustId = String(sessId)
    }
    const customer: CustomersInterface = await userInfo(uniCustId);

    return (
        
        
        <div className="w-full flex-col justify-items-center mt-8">

            <CustomerNav />

            <div className="w-full m-8 p-8 border-white border-2 rounded-md bg-[var(--background)] shadow-sm">

                <div className="w-max py-8 px-6 bg-[var(--background_highlight)] shadow-md">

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
        </div>
    )
}