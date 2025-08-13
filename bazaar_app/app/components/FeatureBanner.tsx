import React from "react";

interface FeatureItem {
    props: any; // stand in
}

const FeatureBanner: React.FC<FeatureItem> = ({props}) => {

    return (
        <div className="flex flex-col justify-start items-start w-full h-64 px-6 py-4 ">

            <h1 className="text-white text-5xl font-bold z-10 text-shadow-[0_0px_8px_rgba(0,0,0,0.25)] text-shadow-indigo-300">Feature Banner</h1>

            <p className="text-white">Shopping</p>

        </div>
    )
}

export default FeatureBanner;