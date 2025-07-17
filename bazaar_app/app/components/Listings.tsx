import React from "react";

import { ListingsInterface } from "../types/listingsInterface";

interface Props {
  props: ListingsInterface[];
}

const Listings: React.FC<Props> = ({ props }) => {

    const goToProduct = (id: number) => {
        alert(`Product id: ${id}`) // temporary
    }

    return (
        <div className="w-full flex justify-center">
            <div className="w-full flex-col pt-4">

                <h1 className="py-2 text-2xl">Listings:</h1>
                <ul className="grid_custom gap-2">
                    {props.map((prop) => (
                        <a 
                        key={prop.id} 
                        onClick={() => goToProduct(prop.id!)}
                        className="hover:shadow-sm pb-1 border border-gray-100 rounded-sm"
                        >
                            <div 
                            className="flex-col gap-4"
                            >
                                <div className="h-44 bg-gray-100 pb-4"></div>
                                <h2 className="text-xl px-2">{prop.productName}</h2>
                                <p className="px-2">${prop.productPrice}</p>
                            </div>
                        </a>
                    ))}
                </ul>
            </div>
        </div>
    )
}

export default Listings;