import React from "react";
import { StrPassInterface } from "../types/functionalInter/StrPassInterface";
import BasicImg from "./display/BasicImg";

const FeatureBanner: React.FC<StrPassInterface> = ({str}) => {

    return (
        <div className="flex bg-foreground justify-around items-start w-full h-64 px-6 py-6 rounded-2xl mt-2">

            <div className="h-min flex self-end ">

                <BasicImg url="/Lenses.png" style="" wid={200} hei={180} alt="" />
            </div>

            <div className="text-background">
                <h1 className="text-5xl font-semibold z-10">{str}</h1>

                <p className=" font-bold px-1"></p>
            </div>

            <div className="relative">

                <BasicImg url="/secondcam.png" style="absolute right-22 top-18" wid={200} hei={180} alt=""  />

                <BasicImg url="/cameras.png" style="" wid={200} hei={180} alt=""  />
            </div>

        </div>
    )
}

export default FeatureBanner;