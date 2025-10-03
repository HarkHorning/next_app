// "use client"

// import React from "react";

// import { useRouter } from "next/navigation";

import { ListingsInterface } from "../types/modelInter/listingsInterface";
import Link from "next/link";
import ProductCard from "./display/ProductCard";


export default async function Listings() {

    const response = await fetch('http://localhost:8080/api/products');
      
    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }
    const data: ListingsInterface[] = await response.json();

    const listings = data._embedded.products;

    return (
        <div className="w-full flex justify-center">
            <div className="w-full flex-col pt-8">

                <div className="w-full flex justify-end gap-1 mb-1">

                    <h1 className="text-xl py-0.5 px-2 shadow-sm bg-white">Most popular listings:</h1>

                    <a className="text-xl py-0.5 px-2 shadow-sm bg-white">View all</a>

                </div>

                <ul className="grid_custom p-4 bg-[var(--background)]">
                    {listings.map((prop: any) => (
                        <ProductCard key={prop.id}  id={prop.id} productURL={prop?.productURL} productName={prop.productName} productPrice={prop.productPrice} />
                    ))}
                </ul>
            </div>
        </div>
    )
}
