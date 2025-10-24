"use client"

import React, {useState, useEffect} from "react";

// import { useRouter } from "next/navigation";

import { ListingsInterface } from "../types/modelInter/listingsInterface";
import Link from "next/link";
import ProductCard from "./display/ProductCard";
import ItemsFilter from "./miniComponents/ItemsFilter";
import { baseURL } from "@/api/apiLib";


const Listings: React.FC = () => {

    // const { innerWidth : scrWidth } = window;
    const cols = 5;

    const listingBlank: ListingsInterface = {
        id: 1,
        productName: "",
        productPrice: 1,
        description: "",
        productRating: 1,
        productURL: "/SingleCamera.jpg"
    }

    const url: string = baseURL;

    const [displayQuantity, setDisplayQuantity] = useState<number>(5 * 2 - 1);
    const [listings, setListings] = useState<ListingsInterface[]>([listingBlank])
    const [loading, setLoading] = useState<boolean>(true);
    const [error, setError] = useState<string | null>(null);

    useEffect(() => {
        const fetchItems = async () => {
            try {
                const response = await fetch(`${url}/product/getproductsbyquantity?quantity=${displayQuantity}`);
                
                if (!response.ok) {
                    throw new Error(`HTTP error! status: ${response.status}`);
                }
                const data: ListingsInterface[] = await response.json();

                console.log(data)
                setListings(data);

            } catch (err: any) {
                console.log(err.message);
            } finally {
                setLoading(false);
            }

        }
        fetchItems();
    }, [displayQuantity]);

    if (loading) return <p>Loading items...</p>;

    return (
        <div className="w-full flex justify-center">
            <div className="w-full flex-col mt-6">

                <div className="w-full flex justify-end gap-1 mb-1">

                    <h1 className="text-xl py-0.5 px-2 shadow-sm bg-white">Most popular listings:</h1>

                    <a className="text-xl py-0.5 px-2 shadow-sm bg-white">View all</a>

                </div>

                <ul className="grid_custom p-4 bg-[var(--background)]">
                    <ItemsFilter />
                    {listings.map((prop: ListingsInterface) => (
                        <ProductCard key={prop.id}  id={prop.id} productURL={prop?.productURL} productName={prop.productName} productPrice={prop.productPrice} />
                    ))}
                </ul>

                <button 
                    className="bg-white ml-4 h-min w-full rounded-b-md flex justify-center py-1 px-4 mt-4 shadow-sm hover:text-gray-400"
                    onClick={() => {
                        setDisplayQuantity(displayQuantity + cols)
                    }}
                    >{loading ? "Loading..." : "More"}</button>
            </div>
        </div>
    )
}


export default Listings;