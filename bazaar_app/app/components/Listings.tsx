// "use client"

// import React from "react";

// import { useRouter } from "next/navigation";

import { ListingsInterface } from "../types/listingsInterface";
import Link from "next/link";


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

                    <h1 className="text-xl py-0.5 px-2 shadow-sm bg-[var(--background_highlight)]">Most popular listings:</h1>

                    <a className="text-xl py-0.5 px-2 shadow-sm bg-[var(--background_highlight)]">View all</a>

                </div>

                <ul className="grid_custom p-4 bg-[var(--background)]">
                    {listings.map((prop: any) => (
                        <Link 
                            key={prop.id} 
                            href={`/product?id=${prop.id}`}
                            className="hover:shadow-lg shadow-sm rounded-md bg-white "
                        >
                            <div 
                            className="flex flex-col gap-2"
                            >
                                <img 
                                    src={`${prop?.productURL}`}
                                    alt="image"
                                    className=" object-cover w-full bg-gray-100 rounded-t-md" />
                                
                                <div className="flex justify-between pb-2">
                                    <h2 className="text-md font-semibold pl-4 ">{prop.productName}</h2>

                                    <p className="text-md font-semibold pr-3 text-green-800">${prop.productPrice}</p>
                                </div>
                            </div>
                        </Link>
                    ))}
                </ul>
            </div>
        </div>
    )
}
