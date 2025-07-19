"use client"

import React from "react";

import { useRouter } from "next/navigation";

import { ListingsInterface } from "../types/listingsInterface";
import Link from "next/link";

interface Props {
  props: ListingsInterface[];
}

const Listings: React.FC<Props> = ({ props }) => {

    const router = useRouter();

    return (
        <div className="w-full flex justify-center">
            <div className="w-full flex-col pt-6">

                <div className="w-full flex justify-between mb-3">

                    <h1 className="text-xl py-0.5 px-2 shadow-sm bg-[var(--background_highlight)]">Most popular listings:</h1>

                    <a className="text-xl py-0.5 px-2 shadow-sm bg-[var(--background_highlight)]">View all</a>

                </div>

                <ul className="grid_custom p-4 bg-[var(--background_highlight)] shadow-sm">
                    {props.map((prop) => (
                        <a 
                            key={prop.id} 
                            onClick={() => router.push(`/product?id=${prop.id}`)}
                            className="hover:shadow-md pb-1 rounded-md bg-[var(--background_highlight)] "
                        >
                            <div 
                            className="flex flex-col gap-2"
                            >
                                <img 
                                    src={`https://picsum.photos/seed/picsum/200/300`}
                                    alt="image"
                                    className="h-56 object-cover w-full bg-gray-100 rounded-md" />
                                
                                <h2 className="text-xl px-2">{prop.productName}</h2>

                                <div className="flex w-full justify-between mb-3">
                                    <p className="px-2">${prop.productPrice}</p>
                                </div>
                            </div>
                        </a>
                    ))}
                </ul>
            </div>
        </div>
    )
}

export default Listings;