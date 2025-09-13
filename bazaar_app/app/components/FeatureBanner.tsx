import React from "react";

interface FeatureItem {
    props: any; // stand in
}

const FeatureBanner: React.FC<FeatureItem> = ({props}) => {

    return (
        <div className="flex flex-col justify-start items-start w-full h-64 px-6 py-8 ">

            <h1 className="text-black text-6xl font-bold z-10">Feature Banner</h1>

            <p className="text-black font-bold px-1">Shopping</p>

        </div>
    )
}

export default FeatureBanner;