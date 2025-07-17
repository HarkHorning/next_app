"use client"

import React, {useEffect, useState} from "react";
import NavBar from "./NavBar";
import Listings from "./Listings";
import { ListingsInterface } from "../types/listingsInterface";
import FeatureBanner from "./FeatureBanner";


// const getListings = async () => {

//     const baseURL = 'localhost:8080/api'
//     const res = await fetch('localhost:8080/api/products');

//     if (!res.ok) {
//         throw new Error('Your error, sir');
//     }

//     return res.json;
// }


const DefaultLayout: React.FC = () => {

    const [listings, setListings] = useState<ListingsInterface[]>([]);
    const [loading, setLoading] = useState<boolean>(true);
    const [error, setError] = useState<string | null>(null);
    
    useEffect(() => {
        const fetchItems = async () => {
        try {
            const response = await fetch('http://localhost:8080/api/products');
            if (!response.ok) {
                throw new Error(`HTTP error! status: ${response.status}`);
            }
            const data: ListingsInterface[] = await response.json();
            setListings(data);
        } catch (err: any) {
            setError(err.message);
        } finally {
            setLoading(false);
        }
        };

        fetchItems();
    }, []);

    // setListings(listings)

    if (Array.isArray(listings)) {
        listings.forEach(listing => {
            // Process each listing
            console.log(listing.productName);
    });
    } else {
        console.error("listings is not an array:", listings);
    }

    // listings.keys.forEach((listing: ListingsInterface) => {
    //     console.log(listing.productName)
    // })

    const tempList: ListingsInterface[] = [
        {id: 1, productName: "Cup", description: "Bill Johnson", productPrice: 32.27}, 
        {id: 2, productName: "Candle", description: "Bill Billson", productPrice: 12.78}, 
        {id: 3, productName: "Sword", description: "Larry David", productPrice: 894.32},
        {id: 4, productName: "Spear", description: "Larry David", productPrice: 426.11},
        {id: 5, productName: "Wagon", description: "Larry David", productPrice: 1230.76},
        {id: 6, productName: "Egg", description: "Larry David", productPrice: 211.30}
    ];

    
    if (loading) return <p>Loading items...</p>;
    if (error) return <p>Error: {error}</p>;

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