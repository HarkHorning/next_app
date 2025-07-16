import React from "react";
import NavBar from "./NavBar";
import Listings from "./Listings";
import { ListingsInterface } from "../types/listingsInterface";



const DefaultLayout: React.FC = () => {

    const tempList: ListingsInterface[] = [
        {id: 1, name: "Cup", vendorName: "Bill Johnson", price: 32.27}, 
        {id: 2, name: "Candle", vendorName: "Bill Billson", price: 12.78}, 
        {id: 3, name: "Sword", vendorName: "Larry David", price: 894.32}
    ];

    return (
        <div>

            <NavBar />

            <Listings props={tempList}/>

        </div>
    )
}

export default DefaultLayout;