import React from "react";

interface FeatureItem {
    props: any; // stand in
}

const FeatureBanner: React.FC<FeatureItem> = ({props}) => {

    return (
        <div className="w-full flex justify-center">
            <div className="w-full my-6 relative h-44 rounded-2xl bg-linear-to-tl from-amber-500 from-15% via-pink-500 to-indigo-900 px-6 py-4">
                <h1 className="text-white text-6xl z-10">Feature Banner</h1>

                <div className="absolute h-16 w-16 bg-white rounded-full bottom-0 right-10"></div>
            </div>
        </div>
    )
}

export default FeatureBanner;