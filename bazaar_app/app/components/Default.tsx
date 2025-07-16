import React from "react";
import NavBar from "./NavBar";
import Listings from "./Listings";
import { ListingsInterface } from "../types/listingsInterface";
import FeatureBanner from "./FeatureBanner";



const DefaultLayout: React.FC = () => {

    const tempList: ListingsInterface[] = [
        {id: 1, name: "Cup", vendorName: "Bill Johnson", price: 32.27}, 
        {id: 2, name: "Candle", vendorName: "Bill Billson", price: 12.78}, 
        {id: 3, name: "Sword", vendorName: "Larry David", price: 894.32},
        {id: 3, name: "Spear", vendorName: "Larry David", price: 426.11},
        {id: 3, name: "Wagon", vendorName: "Larry David", price: 1230.76},
        {id: 3, name: "Egg", vendorName: "Larry David", price: 211.30}
    ];

    return (
        <div className="flex-col justify-items-center">

            <NavBar />

            <div className="w-11/12">

            <FeatureBanner props={"temp"} />

            <Listings props={tempList}/>

            </div>
        </div>
    )
}

export default DefaultLayout;