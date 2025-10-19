"use client"

import { endSession } from "@/app/customer/login/page";
import DefaultBTN from "./DefaultBTN";
import React from "react";
import { setUniversalCustomerId } from "@/api/apiLib";
import { useRouter } from "next/navigation";
import { signinCustomContext } from "@/app/context/Context";

const LogoutBTN: React.FC = () => {

    const router = useRouter();
    const {setSigninInfo} = signinCustomContext();

    async function signout(event: React.MouseEvent<HTMLButtonElement>) {

        event.preventDefault
        endSession();
        setUniversalCustomerId("2");
        setSigninInfo(2)
        router.push("/")

    }

    return (
        <DefaultBTN btnText="Signout" clickedFun={signout} style="" />
    )
}

export default LogoutBTN;