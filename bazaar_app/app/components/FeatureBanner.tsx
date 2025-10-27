import React from "react";
import { StrPassInterface } from "../types/functionalInter/StrPassInterface";
import BasicImg from "./display/BasicImg";
import Link from "next/link";

const FeatureBanner: React.FC<StrPassInterface> = ({str}) => {

    return (
        <div className="flex bg-foreground justify-around items-start w-full min-h-64 px-6 py-6 rounded-2xl mt-2 change_display_padding">

            <div className="h-min flex self-center change_display_class_sec">

                <BasicImg url="/secondcam.png" style="" wid={280} hei={220} alt="" />
            </div>

            <div className="text-background max-w-1/2 flex flex-col gap-2 change_display_class_width">

                <h1 className="text-2xl font-semibold z-10 bg-gradient-to-r from-blue-500 via-green-500 to-red-400 inline-block text-transparent bg-clip-text">{str}</h1>

                <h1 className="text-5xl font-light z-10">UP TO 30% OFF PROFESSIONAL GEAR</h1>

                <p className=" font-light px-1">From over three industry leaders.</p>

                <Link href={"/search?filter=camera"} className="bg-cyan-700 font-medium px-8 py-2 w-max" >Start Shopping</Link>

            </div>

            <div className="relative change_display_class">

                <BasicImg url="/Lenses.png" style="absolute right-22 top-18" wid={200} hei={180} alt=""  />

                <BasicImg url="/cameras.png" style="" wid={200} hei={180} alt=""  />
            </div>

        </div>
    )
}

export default FeatureBanner;