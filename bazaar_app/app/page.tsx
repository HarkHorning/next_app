// import React, {useEffect, useState} from "react";

import FeatureBanner from "./components/FeatureBanner";
import Footer from "./components/header_footer/Footer";
import Listings from "./components/Listings";
import NavBar from "./components/navigation/NavBar";
import SubNavBar from "./components/navigation/SubNavBar";
import { ListingsInterface } from "./types/modelInter/listingsInterface";


export default async function Home() {  

  return (

    <div className="font-sans">
          
      <div className="sm:p-2 flex-col items-center justify-items-center min-h-screen
        bg-[var(--background)] to-35%">

        <main className="w-full flex flex-col items-center justify-between min-h-screen ">

          <NavBar />

          <div className="w-11/12 mt-6">
          
            <FeatureBanner props={"temp"} />

            <div className="">

              <Listings />

              <Listings />

              <Listings />

            </div>

          </div>

          <Footer />

        </main>
      </div>
    </div>
  );
}
