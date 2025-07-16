import React from "react";

interface FeatureItem {
    props: any; // stand in
}

const FeatureBanner: React.FC<FeatureItem> = ({props}) => {

    return (
        <div className="w-full flex justify-center">
            <div className="w-full my-6  h-44 rounded-2xl bg-linear-65 from-purple-500 to-pink-500">

            </div>
        </div>
    )
}

export default FeatureBanner;