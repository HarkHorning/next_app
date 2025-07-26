// import React, {useEffect, useState} from "react";

import FeatureBanner from "./components/FeatureBanner";
import Footer from "./components/Footer";
import Listings from "./components/Listings";
import NavBar from "./components/NavBar";
import SubNavBar from "./components/SubNavBar";
import { ListingsInterface } from "./types/listingsInterface";


export default async function Home() {  

  return (

    <div className="font-sans flex-col items-center justify-items-center min-h-screen sm:p-2">
      <main className="w-full flex flex-col items-center justify-between min-h-screen">

        <NavBar />

        <SubNavBar />

        <div className="w-11/12 mt-6">
        
          <FeatureBanner props={"temp"} />

          <div className="bg-background">

            <Listings />

            <Listings />

            <Listings />

          </div>

        </div>

        <Footer />

      </main>
    </div>
  );
}
