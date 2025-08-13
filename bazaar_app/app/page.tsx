// import React, {useEffect, useState} from "react";

import FeatureBanner from "./components/FeatureBanner";
import Footer from "./components/Footer";
import Listings from "./components/Listings";
import NavBar from "./components/NavBar";
import SubNavBar from "./components/SubNavBar";
import { ListingsInterface } from "./types/listingsInterface";


export default async function Home() {  

  return (

    <div className="font-sans 
      bg-[url('../public/women-beach.png')] bg-no-repeat bg-top bg-contain ">
          
      <div className="sm:p-2 flex-col items-center justify-items-center min-h-screen
        bg-gradient-to-b from-gray-900/15 from-20% to-[var(--background)] to-35%">

        <main className="w-full flex flex-col items-center justify-between min-h-screen ">

          <NavBar />

          <SubNavBar />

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
