import React from "react";

interface FeatureItem {
    props: any; // stand in
}

const FeatureBanner: React.FC<FeatureItem> = ({props}) => {

    return (
        <div className="w-full h-44 px-6 py-4 rounded-2xl bg-[var(--banner_contrast)]">

            <h1 className="text-white text-5xl z-10 text-shadow-[0_0px_8px_rgba(0,0,0,0.25)] text-shadow-indigo-300">Feature Banner</h1>

        </div>
    )
}

export default FeatureBanner;