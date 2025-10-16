"use client"


import { setUniversalCustomerId, universalCustomerId, userInfo } from "@/api/apiLib";
// import { CartInterface } from "@/app/types/cartInterface";
import Link from "next/link";
import { CustomersInterface } from "../../types/modelInter/customerInterface";
import { cartCustomContext, signinCustomContext } from "@/app/context/Context";
import { useEffect, useState } from "react";
import { getCookie } from "@/app/customer/login/page";

const UserBTN: React.FC = () => {

    const {signinInfo, setSigninInfo} = signinCustomContext();
    const {cartUpdate} = cartCustomContext();
    
    const [customer, setCustomer] = useState<CustomersInterface>()

    useEffect(() => {
        const fetchItems = async () => {
            try {
                // const session = await formAction();
                const cook = await getCookie();
                let id = signinInfo
                if (cook !== null) {
                    id = cook?.user.id
                    setSigninInfo(id);
                    setUniversalCustomerId(String(id))
                }
                // console.log( cook?.user.id, "TE")
                const response: CustomersInterface = await userInfo(String(id) || "2");
                setCustomer(response);
            } catch (err: any) {
            //   setError(err.message);
            } finally {
                //   setLoading(false);
            }
        };
        fetchItems();
    }, [cartUpdate]);

    console.log(customer)


    return (
        <Link href="/customer" className="flex items-center px-2 w-max py-1">
            <p className="text-sm text-foreground font-semibold  hover:underline">Hi, {customer?.firstName}</p>
        </Link>
    )
}

export default UserBTN