import React from "react";

import CustomerNav from "../navigation/CustomerNav";
import { universalCustomerId, userInfo } from "@/api/apiLib";
import { CustomersInterface } from "@/app/types/modelInter/customerInterface";
import { getCookieId } from "@/app/api/ExportFunctions";
import CustomerInfoComp from "./CustomerInfoComp";


export default async function UserInfo() {

    return (
        
        
        <div className="w-full flex-col justify-items-center mt-8">

            <CustomerNav />

            <div className="w-full m-8 p-8 border-white border-2 rounded-md bg-[var(--background)] shadow-sm">

                <CustomerInfoComp />
            </div>
        </div>
    )
}