import React from "react";

interface FeatureItem {
    props: any; // stand in
}

const FeatureBanner: React.FC<FeatureItem> = ({props}) => {

    return (
        <div className="flex flex-col justify-start items-start w-full h-64 px-6 py-8 border rounded-2xl mt-2">

            <h1 className="text-6xl font-semibold z-10">Feature Banner</h1>

            <p className=" font-bold px-1">Shopping</p>

        </div>
    )
}

export default FeatureBanner;